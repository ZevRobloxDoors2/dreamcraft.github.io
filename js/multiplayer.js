import * as THREE from 'three';
import { initializeApp, getApps, getApp } from 'https://www.gstatic.com/firebasejs/11.4.0/firebase-app.js';
import {
    getAuth,
    onAuthStateChanged,
    signInAnonymously,
    updateProfile,
    signOut
} from 'https://www.gstatic.com/firebasejs/11.4.0/firebase-auth.js';
import {
    getFirestore,
    collection,
    doc,
    getDoc,
    getDocs,
    getDocFromServer,
    setDoc,
    updateDoc,
    deleteDoc,
    addDoc,
    onSnapshot,
    query,
    where,
    orderBy,
    limit,
    serverTimestamp
} from 'https://www.gstatic.com/firebasejs/11.4.0/firebase-firestore.js';

export const OperationType = Object.freeze({
    CREATE: 'create',
    UPDATE: 'update',
    DELETE: 'delete',
    LIST: 'list',
    GET: 'get',
    WRITE: 'write'
});

const PLAYER_COLORS = ['#28a6b8', '#e05a47', '#67b848', '#d9a441', '#8d6bd6', '#e07da6', '#4a90d9', '#d67d3b'];
const USERNAME_STORAGE_KEY = 'dreamcraft_username_v1';
export const USERNAME_REGEX = /^[a-zA-Z0-9_\-]{3,16}$/;

const RESERVED_USERNAMES = new Set([
    'admin', 'administrator', 'moderator', 'mod', 'owner', 'staff',
    'system', 'server', 'official', 'support', 'dreamcraft', 'developer',
    'helper', 'founder', 'root', 'security', 'bot', 'console'
]);

const BLOCKED_COMPACT_TERMS = [
    'fuck', 'fucker', 'fucking', 'fuk', 'fck', 'phuck', 'shit', 'shitty',
    'bullshit', 'bitch', 'biatch', 'bastard', 'asshole', 'arsehole', 'dumbass',
    'jackass', 'motherfucker', 'mofo', 'cunt', 'nigger', 'nigga', 'faggot',
    'retard', 'retarded', 'whore', 'slut', 'skank', 'pussy', 'dickhead',
    'cocksucker', 'blowjob', 'handjob', 'boobs', 'boobies', 'titties',
    'porn', 'porno', 'hentai', 'nude', 'nudes', 'naked', 'penis', 'vagina',
    'dildo', 'rapist', 'rape', 'molest', 'pedophile', 'pedo', 'kys',
    'killurself', 'killyourself', 'suicide', 'nazi', 'hitler', 'kkk',
    'chink', 'spic', 'kike', 'tranny', 'dyke', 'scrotum', 'testicle',
    'cumshot', 'jizz', 'orgasm', 'anal', 'douchbag', 'douchebag', 'wanker',
    'twat', 'prick', 'bellend', 'bollocks', 'craphead', 'shithead'
];

const BLOCKED_EXACT_TOKENS = new Set([
    'ass', 'arse', 'cum', 'fag', 'hoe', 'sex', 'tit', 'tits', 'dick', 'cock',
    'crap', 'damn', 'hell', 'piss', 'slut', 'thot', 'wtf', 'stfu', 'gtfo',
    'porn', 'nsfw', 'nazi', 'isis', 'meth', 'coke', 'weed', 'heroin', 'fap'
]);

function normalizeForFilter(str) {
    return String(str || '')
        .toLowerCase()
        .replace(/0/g, 'o')
        .replace(/1/g, 'i')
        .replace(/3/g, 'e')
        .replace(/4/g, 'a')
        .replace(/5/g, 's')
        .replace(/7/g, 't')
        .replace(/8/g, 'b')
        .replace(/9/g, 'g')
        .replace(/@/g, 'a')
        .replace(/\$/g, 's');
}

export function validateUsername(raw) {
    const clean = String(raw ?? '').trim();
    if (!clean) {
        return { ok: false, name: '', error: 'Enter a username to continue.' };
    }
    if (clean.length < 3) {
        return { ok: false, name: '', error: 'Username must be at least 3 characters.' };
    }
    if (clean.length > 16) {
        return { ok: false, name: '', error: 'Username must be 16 characters or fewer.' };
    }
    if (!USERNAME_REGEX.test(clean)) {
        return { ok: false, name: '', error: 'Use only letters, numbers, underscores, or hyphens.' };
    }
    if (!/[a-zA-Z]/.test(clean)) {
        return { ok: false, name: '', error: 'Username must include at least one letter.' };
    }

    const leetNorm = normalizeForFilter(clean);
    const compact = leetNorm.replace(/[_\-]/g, '');
    const collapsed = compact.replace(/(.)\1+/g, '$1');
    const tokens = leetNorm.split(/[_\-]+/).filter(Boolean);

    for (const tok of tokens) {
        const tokCollapsed = tok.replace(/(.)\1+/g, '$1');
        if (RESERVED_USERNAMES.has(tok) || RESERVED_USERNAMES.has(tokCollapsed)) {
            return { ok: false, name: '', error: 'That username is reserved. Please pick another.' };
        }
        if (BLOCKED_EXACT_TOKENS.has(tok) || BLOCKED_EXACT_TOKENS.has(tokCollapsed)) {
            return { ok: false, name: '', error: 'Please choose a family-friendly username.' };
        }
    }
    if (RESERVED_USERNAMES.has(compact) || RESERVED_USERNAMES.has(collapsed)) {
        return { ok: false, name: '', error: 'That username is reserved. Please pick another.' };
    }
    for (const term of BLOCKED_COMPACT_TERMS) {
        if (compact.includes(term) || collapsed.includes(term)) {
            return { ok: false, name: '', error: 'Please choose a family-friendly username.' };
        }
    }
    return { ok: true, name: clean, error: '' };
}

function readStoredUsername() {
    try {
        const saved = localStorage.getItem(USERNAME_STORAGE_KEY) || '';
        const res = validateUsername(saved);
        return res.ok ? res.name : '';
    } catch {
        return '';
    }
}

function writeStoredUsername(name) {
    try {
        if (name) localStorage.setItem(USERNAME_STORAGE_KEY, name);
        else localStorage.removeItem(USERNAME_STORAGE_KEY);
    } catch {}
}

function safeNickname(user, preferredName = '') {
    const first = validateUsername(preferredName);
    if (first.ok) return first.name;
    const fromDisplay = validateUsername(user?.displayName || '');
    if (fromDisplay.ok) return fromDisplay.name;
    const suffix = String(user?.uid || '0000').replace(/[^a-zA-Z0-9]/g, '').slice(0, 4) || '0000';
    return `Player_${suffix}`;
}

function pickColor(uid) {
    let h = 0;
    const s = String(uid || 'p');
    for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
    return PLAYER_COLORS[h % PLAYER_COLORS.length];
}

function makeRoomCode() {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let out = '';
    for (let i = 0; i < 6; i++) out += chars[Math.floor(Math.random() * chars.length)];
    return out;
}

function makeNameTagSprite(name, color) {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 64;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = 'rgba(0, 0, 0, 0.62)';
    ctx.fillRect(8, 12, 240, 40);
    ctx.strokeStyle = color || '#ffffff';
    ctx.lineWidth = 3;
    ctx.strokeRect(8, 12, 240, 40);
    ctx.font = 'bold 28px monospace';
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(name.slice(0, 18), 128, 33);
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false });
    const sprite = new THREE.Sprite(mat);
    sprite.scale.set(1.8, 0.45, 1);
    sprite.position.set(0, 2.25, 0);
    sprite.renderOrder = 10;
    return sprite;
}

function buildRemoteAvatar(name, colorHex) {
    const group = new THREE.Group();
    const shirtMat = new THREE.MeshLambertMaterial({ color: colorHex || '#28a6b8' });
    const skinMat = new THREE.MeshLambertMaterial({ color: 0xd9a781 });
    const hairMat = new THREE.MeshLambertMaterial({ color: 0x4d321c });
    const pantMat = new THREE.MeshLambertMaterial({ color: 0x3b4880 });

    const body = new THREE.Mesh(new THREE.BoxGeometry(0.50, 0.72, 0.26), shirtMat);
    body.position.set(0, 1.04, 0);
    group.add(body);

    const head = new THREE.Group();
    head.position.set(0, 1.62, 0);
    const skull = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.46, 0.46), skinMat);
    head.add(skull);
    const hair = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.14, 0.48), hairMat);
    hair.position.set(0, 0.18, 0);
    head.add(hair);
    const eyeMat = new THREE.MeshBasicMaterial({ color: 0x1a1a1a });
    const eyeL = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.06, 0.04), eyeMat);
    eyeL.position.set(-0.10, 0.02, -0.23);
    const eyeR = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.06, 0.04), eyeMat);
    eyeR.position.set(0.10, 0.02, -0.23);
    head.add(eyeL, eyeR);
    group.add(head);

    const armGeom = new THREE.BoxGeometry(0.22, 0.68, 0.22);
    const armL = new THREE.Mesh(armGeom, shirtMat);
    armL.position.set(-0.36, 1.04, 0);
    const armR = new THREE.Group();
    armR.position.set(0.36, 1.28, 0);
    const armRMesh = new THREE.Mesh(armGeom, shirtMat);
    armRMesh.position.set(0, -0.24, 0);
    armR.add(armRMesh);
    const heldHolder = new THREE.Group();
    heldHolder.position.set(0, -0.52, -0.26);
    armR.add(heldHolder);
    group.add(armL, armR);

    const legGeom = new THREE.BoxGeometry(0.22, 0.68, 0.22);
    const legL = new THREE.Mesh(legGeom, pantMat);
    legL.position.set(-0.13, 0.34, 0);
    const legR = new THREE.Mesh(legGeom, pantMat);
    legR.position.set(0.13, 0.34, 0);
    group.add(legL, legR);

    const tag = makeNameTagSprite(name, colorHex);
    group.add(tag);

    return { group, head, armL, armR, legL, legR, tag, heldHolder };
}

export class MultiplayerManager {
    constructor(scene, world, callbacks = {}) {
        this.scene = scene;
        this.world = world;
        this.callbacks = callbacks;

        this.app = null;
        this.auth = null;
        this.db = null;

        this.ready = false;
        this.authReady = false;
        this.initError = '';
        this.user = null;
        this.username = readStoredUsername();
        this.roomId = null;
        this.roomData = null;

        this.remotePlayers = new Map();
        this.unsubs = [];
        this.lastSyncAt = 0;
        this.lastTimeSyncAt = 0;
        this.lastSent = { x: 0, y: 0, z: 0, yaw: 0, heldId: -1 };
        this.appliedEdits = new Map();
        this.messages = [];
        this.remoteBlockGeom = new THREE.BoxGeometry(0.30, 0.30, 0.30);
        this.remoteItemGeom = new THREE.BoxGeometry(0.32, 0.32, 0.05);
        this.remoteItemMatCache = {};
    }

    _applyRemoteHeldItem(entry, heldId) {
        const nextId = Math.max(0, Math.floor(Number(heldId) || 0));
        if (entry.heldId === nextId) return;
        entry.heldId = nextId;
        const holder = entry.avatar.heldHolder;
        while (holder.children.length > 0) holder.remove(holder.children[0]);
        if (!nextId) return;

        if (this.world?.blockCubeMaterials?.[nextId]) {
            const m = new THREE.Mesh(this.remoteBlockGeom, this.world.blockCubeMaterials[nextId]);
            m.rotation.set(0.25, Math.PI * 0.25, 0);
            holder.add(m);
        } else if (this.world?.icons?.[nextId]) {
            if (!this.remoteItemMatCache[nextId]) {
                const tex = new THREE.TextureLoader().load(this.world.icons[nextId]);
                tex.magFilter = THREE.NearestFilter;
                tex.minFilter = THREE.NearestFilter;
                tex.colorSpace = THREE.SRGBColorSpace;
                this.remoteItemMatCache[nextId] = new THREE.MeshBasicMaterial({
                    map: tex,
                    transparent: true,
                    alphaTest: 0.2
                });
            }
            const m = new THREE.Mesh(this.remoteItemGeom, this.remoteItemMatCache[nextId]);
            m.rotation.set(-0.2, Math.PI * 0.5, 0.35);
            holder.add(m);
        }
    }

    async init() {
        try {
            const configUrl = new URL('../firebase-applet-config.json', import.meta.url);
            const resp = await fetch(configUrl, { cache: 'no-store' });
            if (!resp.ok) {
                throw new Error(`Missing Firebase config (${resp.status}) at ${configUrl.pathname}`);
            }
            const cfg = await resp.json();
            if (!cfg || !cfg.apiKey || !cfg.projectId || !cfg.firestoreDatabaseId) {
                throw new Error('Invalid Firebase config file.');
            }
            this.app = getApps().length ? getApp() : initializeApp(cfg);
            this.auth = getAuth(this.app);
            this.db = getFirestore(this.app, cfg.firestoreDatabaseId);
            this.initError = '';
            this.ready = true;

            onAuthStateChanged(this.auth, async (user) => {
                this.user = user || null;
                if (user) {
                    const stored = readStoredUsername();
                    if (stored) {
                        this.username = stored;
                        if (user.displayName !== stored) {
                            try {
                                await updateProfile(user, { displayName: stored });
                            } catch {}
                        }
                    } else {
                        const existingCheck = validateUsername(user.displayName || '');
                        if (existingCheck.ok) {
                            this.username = existingCheck.name;
                            writeStoredUsername(this.username);
                        } else {
                            this.username = '';
                        }
                    }
                } else {
                    this.username = readStoredUsername();
                }
                this.authReady = true;
                if (this.callbacks.onAuthChange) this.callbacks.onAuthChange(this.user, this.username);
            });

            this.testConnection();
        } catch (err) {
            this.ready = false;
            this.authReady = true;
            this.initError = err instanceof Error ? err.message : 'Missing Firebase config';
            if (this.callbacks.onAuthChange) this.callbacks.onAuthChange(null, this.username);
            console.error('Multiplayer init error:', err);
        }
    }

    async testConnection() {
        if (!this.db) return;
        try {
            await getDocFromServer(doc(this.db, 'test', 'connection'));
        } catch (error) {
            if (error instanceof Error && error.message.includes('the client is offline')) {
                console.error('Please check your Firebase configuration.');
            }
        }
    }

    handleFirestoreError(error, operationType, path) {
        const errInfo = {
            error: error instanceof Error ? error.message : String(error),
            authInfo: {
                userId: this.auth?.currentUser?.uid,
                isAnonymous: this.auth?.currentUser?.isAnonymous,
                tenantId: this.auth?.currentUser?.tenantId,
                providerInfo: this.auth?.currentUser?.providerData?.map((p) => ({
                    providerId: p.providerId
                })) || []
            },
            operationType,
            path
        };
        console.error('Firestore Error:', JSON.stringify(errInfo));
        throw new Error(JSON.stringify(errInfo));
    }

    getUsername() {
        return this.username || safeNickname(this.user);
    }

    hasProfile() {
        return Boolean(this.user && this.username);
    }

    async setUsername(rawName) {
        const check = validateUsername(rawName);
        if (!check.ok) {
            const err = new Error(check.error);
            err.code = 'invalid-username';
            throw err;
        }
        if (!this.auth) {
            throw new Error('Multiplayer is still initializing. Please try again.');
        }

        let current = this.auth.currentUser;
        if (!current) {
            try {
                const cred = await signInAnonymously(this.auth);
                current = cred.user;
            } catch (err) {
                const code = String(err?.code || '');
                if (code === 'auth/operation-not-allowed' || code === 'auth/admin-restricted-operation') {
                    const friendly = new Error('Enable Anonymous sign-in in Firebase Console (Authentication -> Sign-in method) to use username accounts.');
                    friendly.code = code;
                    throw friendly;
                }
                throw err;
            }
        }

        try {
            await updateProfile(current, { displayName: check.name });
        } catch {}

        this.user = current;
        this.username = check.name;
        writeStoredUsername(check.name);
        if (this.callbacks.onAuthChange) this.callbacks.onAuthChange(this.user, this.username);
        if (this.isInRoom() && this.callbacks.onUsernameChanged) {
            this.callbacks.onUsernameChanged(this.username);
        }
        return this.username;
    }

    async signOutUser() {
        await this.leaveRoom();
        this.username = '';
        writeStoredUsername('');
        if (this.auth) await signOut(this.auth);
        if (this.callbacks.onAuthChange) this.callbacks.onAuthChange(null, '');
    }

    isInRoom() {
        return Boolean(this.roomId && this.user && this.db);
    }

    isRoomHost() {
        return Boolean(this.isInRoom() && this.roomData?.ownerId === this.user?.uid);
    }

    getPlayerCount() {
        return this.isInRoom() ? 1 + this.remotePlayers.size : 1;
    }

    async listOpenRooms() {
        if (!this.db || !this.user) return [];
        const path = 'rooms';
        try {
            const q = query(
                collection(this.db, path),
                where('status', '==', 'open'),
                limit(20)
            );
            const snap = await getDocs(q);
            return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
        } catch (err) {
            this.handleFirestoreError(err, OperationType.LIST, path);
        }
    }

    async createRoom(roomName, seed) {
        if (!this.db || !this.user) throw new Error('Sign in required');
        const safeName = String(roomName || 'Dreamcraft Room').trim().slice(0, 40) || 'Dreamcraft Room';
        const safeSeed = Math.max(0, Math.min(999999, Math.floor(Number(seed) || 0)));
        const code = makeRoomCode();
        const path = `rooms/${code}`;
        const payload = {
            ownerId: this.user.uid,
            name: safeName,
            seed: safeSeed,
            status: 'open',
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp()
        };
        try {
            await setDoc(doc(this.db, 'rooms', code), payload);
            return { id: code, ...payload, seed: safeSeed, name: safeName, status: 'open' };
        } catch (err) {
            this.handleFirestoreError(err, OperationType.CREATE, path);
        }
    }

    async fetchRoom(roomCode) {
        if (!this.db || !this.user) throw new Error('Sign in required');
        const cleanCode = String(roomCode || '').trim().toUpperCase().replace(/[^A-Z0-9_\-]/g, '').slice(0, 20);
        if (!cleanCode) throw new Error('Invalid room code');
        const path = `rooms/${cleanCode}`;
        try {
            const snap = await getDoc(doc(this.db, 'rooms', cleanCode));
            if (!snap.exists()) return null;
            return { id: snap.id, ...snap.data() };
        } catch (err) {
            this.handleFirestoreError(err, OperationType.GET, path);
        }
    }

    async joinRoom(roomObj, localPlayer) {
        if (!this.db || !this.user || !roomObj?.id) return false;
        await this.leaveRoom();
        this.roomId = roomObj.id;
        this.roomData = roomObj;
        this.appliedEdits.clear();
        this.messages = [];
        this.lastSyncAt = 0;
        this.lastSent = { x: 99999, y: 99999, z: 99999, yaw: 0, heldId: -1 };

        const roomId = this.roomId;

        const roomDocPath = `rooms/${roomId}`;
        const unsubRoom = onSnapshot(
            doc(this.db, 'rooms', roomId),
            (snap) => {
                if (!snap.exists()) return;
                const data = snap.data();
                this.roomData = { id: snap.id, ...data };
                if (!this.isRoomHost() && typeof data.dayTime === 'number' && this.callbacks.onRoomTime) {
                    this.callbacks.onRoomTime(data.dayTime);
                }
                if (this.callbacks.onRoomUpdate) this.callbacks.onRoomUpdate(this.roomData, this.getPlayerCount());
            },
            (err) => {
                this.handleFirestoreError(err, OperationType.GET, roomDocPath);
            }
        );

        const playersPath = `rooms/${roomId}/players`;
        const unsubPlayers = onSnapshot(
            query(collection(this.db, 'rooms', roomId, 'players'), limit(16)),
            (snap) => {
                const seen = new Set();
                for (const d of snap.docs) {
                    if (d.id === this.user?.uid) continue;
                    seen.add(d.id);
                    const data = d.data();
                    let entry = this.remotePlayers.get(d.id);
                    if (!entry) {
                        const avatar = buildRemoteAvatar(data.name || 'Player', data.color || '#28a6b8');
                        avatar.group.position.set(data.x || 0, data.y || 10, data.z || 0);
                        this.scene.add(avatar.group);
                        entry = {
                            uid: d.id,
                            name: data.name || 'Player',
                            color: data.color || '#28a6b8',
                            avatar,
                            targetX: data.x || 0,
                            targetY: data.y || 10,
                            targetZ: data.z || 0,
                            targetYaw: data.yaw || 0,
                            targetPitch: data.pitch || 0,
                            curX: data.x || 0,
                            curY: data.y || 10,
                            curZ: data.z || 0,
                            curYaw: data.yaw || 0,
                            heldId: -1,
                            walkPhase: 0
                        };
                        this._applyRemoteHeldItem(entry, data.heldId || 0);
                        this.remotePlayers.set(d.id, entry);
                    } else {
                        entry.targetX = Number(data.x) || 0;
                        entry.targetY = Number(data.y) || 0;
                        entry.targetZ = Number(data.z) || 0;
                        entry.targetYaw = Number(data.yaw) || 0;
                        entry.targetPitch = Number(data.pitch) || 0;
                        this._applyRemoteHeldItem(entry, data.heldId || 0);
                    }
                }
                for (const [id, entry] of this.remotePlayers.entries()) {
                    if (!seen.has(id)) {
                        this.scene.remove(entry.avatar.group);
                        this.remotePlayers.delete(id);
                    }
                }
                if (this.callbacks.onRoomUpdate) this.callbacks.onRoomUpdate(this.roomData, this.getPlayerCount());
            },
            (err) => {
                this.handleFirestoreError(err, OperationType.LIST, playersPath);
            }
        );

        const editsPath = `rooms/${roomId}/blockEdits`;
        const unsubEdits = onSnapshot(
            query(collection(this.db, 'rooms', roomId, 'blockEdits'), limit(2000)),
            (snap) => {
                for (const d of snap.docs) {
                    const data = d.data();
                    const key = `${data.x},${data.y},${data.z}`;
                    const prev = this.appliedEdits.get(key);
                    if (prev === data.blockId) continue;
                    this.appliedEdits.set(key, data.blockId);
                    if (this.callbacks.onRemoteBlockEdit) {
                        this.callbacks.onRemoteBlockEdit(data.x, data.y, data.z, data.blockId);
                    }
                }
            },
            (err) => {
                this.handleFirestoreError(err, OperationType.LIST, editsPath);
            }
        );

        const msgPath = `rooms/${roomId}/messages`;
        const unsubMsgs = onSnapshot(
            query(collection(this.db, 'rooms', roomId, 'messages'), orderBy('createdAt', 'desc'), limit(30)),
            (snap) => {
                this.messages = snap.docs
                    .map((d) => ({ id: d.id, ...d.data() }))
                    .reverse();
                if (this.callbacks.onChat) this.callbacks.onChat(this.messages);
            },
            (err) => {
                this.handleFirestoreError(err, OperationType.LIST, msgPath);
            }
        );

        this.unsubs = [unsubRoom, unsubPlayers, unsubEdits, unsubMsgs];

        if (localPlayer) {
            await this.syncLocalPlayer(localPlayer, 0, true);
        }
        if (this.callbacks.onRoomUpdate) this.callbacks.onRoomUpdate(this.roomData, this.getPlayerCount());
        return true;
    }

    async leaveRoom() {
        for (const u of this.unsubs) {
            try { u(); } catch {}
        }
        this.unsubs = [];

        for (const entry of this.remotePlayers.values()) {
            this.scene.remove(entry.avatar.group);
        }
        this.remotePlayers.clear();

        if (this.db && this.roomId && this.user) {
            const path = `rooms/${this.roomId}/players/${this.user.uid}`;
            try {
                await deleteDoc(doc(this.db, 'rooms', this.roomId, 'players', this.user.uid));
            } catch (err) {
                console.error('Leave room cleanup:', err);
            }
        }
        this.roomId = null;
        this.roomData = null;
        this.messages = [];
        this.appliedEdits.clear();
        if (this.callbacks.onRoomUpdate) this.callbacks.onRoomUpdate(null, 1);
    }

    async syncLocalPlayer(player, heldId = 0, force = false) {
        if (!this.isInRoom() || !player) return;
        const now = performance.now();
        if (!force && now - this.lastSyncAt < 1200) return;

        const x = Math.round(player.position.x * 100) / 100;
        const y = Math.round(player.position.y * 100) / 100;
        const z = Math.round(player.position.z * 100) / 100;
        const yaw = Math.round(player.yaw * 100) / 100;
        const pitch = Math.round(player.pitch * 100) / 100;
        const held = Math.max(0, Math.min(300, Math.floor(Number(heldId) || 0)));

        const moved = Math.hypot(x - this.lastSent.x, y - this.lastSent.y, z - this.lastSent.z);
        if (!force && moved < 0.15 && Math.abs(yaw - this.lastSent.yaw) < 0.08 && held === this.lastSent.heldId) {
            return;
        }
        this.lastSyncAt = now;
        this.lastSent = { x, y, z, yaw, heldId: held };

        const path = `rooms/${this.roomId}/players/${this.user.uid}`;
        const payload = {
            uid: this.user.uid,
            name: safeNickname(this.user, this.username),
            color: pickColor(this.user.uid),
            x: Math.max(-100000, Math.min(100000, x)),
            y: Math.max(-100, Math.min(256, y)),
            z: Math.max(-100000, Math.min(100000, z)),
            yaw: Math.max(-1000, Math.min(1000, yaw)),
            pitch: Math.max(-3.2, Math.min(3.2, pitch)),
            heldId: held,
            updatedAt: serverTimestamp()
        };
        try {
            await setDoc(doc(this.db, 'rooms', this.roomId, 'players', this.user.uid), payload);
        } catch (err) {
            this.handleFirestoreError(err, OperationType.WRITE, path);
        }
    }

    async syncBlockEdit(wx, wy, wz, blockId) {
        if (!this.isInRoom()) return;
        const ix = Math.round(wx);
        const iy = Math.round(wy);
        const iz = Math.round(wz);
        const ib = Math.max(0, Math.min(30, Math.floor(Number(blockId) || 0)));
        const key = `${ix},${iy},${iz}`;
        this.appliedEdits.set(key, ib);
        const editId = `${ix}_${iy}_${iz}`;
        const path = `rooms/${this.roomId}/blockEdits/${editId}`;
        try {
            await setDoc(doc(this.db, 'rooms', this.roomId, 'blockEdits', editId), {
                authorId: this.user.uid,
                x: ix,
                y: iy,
                z: iz,
                blockId: ib,
                updatedAt: serverTimestamp()
            });
        } catch (err) {
            this.handleFirestoreError(err, OperationType.WRITE, path);
        }
    }

    async syncRoomTime(dayTime) {
        if (!this.isRoomHost()) return;
        const now = performance.now();
        if (now - this.lastTimeSyncAt < 6000) return;
        this.lastTimeSyncAt = now;
        const normalized = Math.max(0, Math.min(1, Number(dayTime) || 0));
        const path = `rooms/${this.roomId}`;
        try {
            await updateDoc(doc(this.db, 'rooms', this.roomId), {
                dayTime: Math.round(normalized * 10000) / 10000,
                updatedAt: serverTimestamp()
            });
        } catch (err) {
            console.error('Time sync skipped:', err);
        }
    }

    async listUserWorlds() {
        if (!this.db || !this.user) return [];
        const path = `users/${this.user.uid}/worlds`;
        try {
            const q = query(collection(this.db, 'users', this.user.uid, 'worlds'), limit(20));
            const snap = await getDocs(q);
            return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
        } catch (err) {
            this.handleFirestoreError(err, OperationType.LIST, path);
        }
    }

    async saveUserWorld(worldData) {
        if (!this.db || !this.user || !worldData?.id) throw new Error('Sign in required');
        const wid = String(worldData.id).replace(/[^a-zA-Z0-9_\-]/g, '').slice(0, 64);
        if (!wid) throw new Error('Invalid world ID');
        const path = `users/${this.user.uid}/worlds/${wid}`;
        const editsStr = String(worldData.editsJson || '{}');
        if (editsStr.length > 200000) {
            throw new Error('World edit data is too large for one cloud save.');
        }
        const toNum = (v, fallback) => {
            if (v === null || v === undefined || v === '') return fallback;
            const n = Number(v);
            return Number.isFinite(n) ? n : fallback;
        };
        const safePayload = {
            ownerId: this.user.uid,
            name: String(worldData.name || 'My World').trim().slice(0, 40) || 'My World',
            seed: Math.max(0, Math.min(999999, Math.floor(toNum(worldData.seed, 0)))),
            dayTime: Math.max(0, Math.min(1, toNum(worldData.dayTime, 0.22))),
            deepCaves: Boolean(worldData.deepCaves),
            x: Math.max(-100000, Math.min(100000, Math.round(toNum(worldData.x, 0) * 100) / 100)),
            y: Math.max(-100, Math.min(256, Math.round(toNum(worldData.y, 10) * 100) / 100)),
            z: Math.max(-100000, Math.min(100000, Math.round(toNum(worldData.z, 0) * 100) / 100)),
            yaw: Math.max(-1000, Math.min(1000, Math.round(toNum(worldData.yaw, 0) * 100) / 100)),
            pitch: Math.max(-3.2, Math.min(3.2, Math.round(toNum(worldData.pitch, 0) * 100) / 100)),
            health: Math.max(0, Math.min(20, toNum(worldData.health, 20))),
            hunger: Math.max(0, Math.min(20, toNum(worldData.hunger, 20))),
            editsJson: editsStr,
            inventoryJson: String(worldData.inventoryJson || '[]').slice(0, 16000),
            armorJson: String(worldData.armorJson || '[]').slice(0, 4000),
            offhandJson: String(worldData.offhandJson || 'null').slice(0, 1000),
            chestsJson: String(worldData.chestsJson || '{}').slice(0, 60000),
            furnacesJson: String(worldData.furnacesJson || '{}').slice(0, 30000),
            updatedAt: serverTimestamp()
        };
        try {
            const ref = doc(this.db, 'users', this.user.uid, 'worlds', wid);
            const existing = await getDoc(ref);
            if (existing.exists()) {
                safePayload.createdAt = existing.data().createdAt;
                safePayload.seed = existing.data().seed;
            } else {
                safePayload.createdAt = serverTimestamp();
            }
            await setDoc(ref, safePayload);
            return { id: wid, ...safePayload };
        } catch (err) {
            this.handleFirestoreError(err, OperationType.WRITE, path);
        }
    }

    async deleteUserWorld(worldId) {
        if (!this.db || !this.user || !worldId) return;
        const wid = String(worldId).replace(/[^a-zA-Z0-9_\-]/g, '').slice(0, 64);
        const path = `users/${this.user.uid}/worlds/${wid}`;
        try {
            await deleteDoc(doc(this.db, 'users', this.user.uid, 'worlds', wid));
        } catch (err) {
            this.handleFirestoreError(err, OperationType.DELETE, path);
        }
    }

    async sendChat(text) {
        if (!this.isInRoom()) return false;
        const trimmed = String(text || '').trim().slice(0, 160);
        if (!trimmed) return false;
        const path = `rooms/${this.roomId}/messages`;
        try {
            await addDoc(collection(this.db, 'rooms', this.roomId, 'messages'), {
                uid: this.user.uid,
                name: safeNickname(this.user, this.username),
                text: trimmed,
                createdAt: serverTimestamp()
            });
            return true;
        } catch (err) {
            this.handleFirestoreError(err, OperationType.CREATE, path);
        }
    }

    update(delta) {
        const t = Math.min(1, delta * 8);
        for (const entry of this.remotePlayers.values()) {
            const dx = entry.targetX - entry.curX;
            const dy = entry.targetY - entry.curY;
            const dz = entry.targetZ - entry.curZ;
            entry.curX += dx * t;
            entry.curY += dy * t;
            entry.curZ += dz * t;
            entry.curYaw += (entry.targetYaw - entry.curYaw) * t;

            const moveDist = Math.hypot(dx, dz);
            const av = entry.avatar;
            av.group.position.set(entry.curX, entry.curY, entry.curZ);
            av.group.rotation.y = entry.curYaw;
            av.head.rotation.x = Math.max(-1.1, Math.min(1.1, entry.targetPitch));

            if (moveDist > 0.05) {
                entry.walkPhase += Math.min(12, moveDist * 14) * delta;
                const swing = Math.sin(entry.walkPhase) * 0.55;
                av.legL.rotation.x = swing;
                av.legR.rotation.x = -swing;
                av.armL.rotation.x = -swing * 0.8;
                av.armR.rotation.x = swing * 0.8;
            } else {
                av.legL.rotation.x *= 0.82;
                av.legR.rotation.x *= 0.82;
                av.armL.rotation.x *= 0.82;
                av.armR.rotation.x *= 0.82;
            }
        }
    }
}
