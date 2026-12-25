import * as THREE from 'three';
import { World, BLOCK, BLOCK_INFO, getItemName, isPlaceableBlock } from './world.js';
import { Player } from './player.js';
import { EntityManager } from './entities.js';
import { ITEM, ITEM_META, RECIPES } from './recipes.js';
import { MultiplayerManager } from './multiplayer.js';

const isSoftwareGl = (() => {
    try {
        const gl = document.createElement('canvas').getContext('webgl2');
        if (!gl) return true;
        const ext = gl.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
        const gpu = String(gl.getParameter(param));
        gl.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    } catch {
        return false;
    }
})();

class SoundFX {
    constructor() {
        this.ctx = null;
        this.muted = false;
    }

    _ensure() {
        if (this.muted) return null;
        if (!this.ctx) {
            const AudioCtx = window.AudioContext || window.webkitAudioContext;
            if (!AudioCtx) return null;
            this.ctx = new AudioCtx();
        }
        if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
        return this.ctx;
    }

    _noise(duration, freq, gainVal, type = 'bandpass') {
        const ctx = this._ensure();
        if (!ctx) return;
        const bufferSize = Math.floor(ctx.sampleRate * duration);
        const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;

        const src = ctx.createBufferSource();
        src.buffer = buffer;

        const filter = ctx.createBiquadFilter();
        filter.type = type;
        filter.frequency.value = freq;
        filter.Q.value = 1.2;

        const gain = ctx.createGain();
        gain.gain.setValueAtTime(gainVal, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

        src.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);
        src.start();
    }

    _tone(freqStart, freqEnd, duration, gainVal, wave = 'triangle') {
        const ctx = this._ensure();
        if (!ctx) return;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = wave;
        osc.frequency.setValueAtTime(freqStart, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), ctx.currentTime + duration);

        gain.gain.setValueAtTime(gainVal, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + duration);
    }

    step(soundType) {
        const jitter = 0.88 + Math.random() * 0.24;
        switch (soundType) {
            case 'grass': this._noise(0.06, 950 * jitter, 0.045); break;
            case 'sand':  this._noise(0.07, 1600 * jitter, 0.038); break;
            case 'wood':  this._tone(210 * jitter, 110, 0.06, 0.06, 'triangle'); break;
            case 'stone': this._tone(340 * jitter, 150, 0.045, 0.04, 'square'); break;
            case 'water': this._noise(0.11, 520 * jitter, 0.055, 'lowpass'); break;
            default:      this._noise(0.06, 620 * jitter, 0.045); break;
        }
    }

    unlock() {
        this._ensure();
    }

    hitBlock(soundType) {
        const jitter = 0.9 + Math.random() * 0.22;
        if (soundType === 'glass') {
            this._noise(0.05, 3200 * jitter, 0.06, 'highpass');
            this._tone(1100 * jitter, 760, 0.045, 0.04, 'sine');
        } else if (soundType === 'stone') {
            this._noise(0.055, 860 * jitter, 0.08);
            this._tone(230 * jitter, 120, 0.05, 0.07, 'square');
        } else if (soundType === 'wood') {
            this._tone(220 * jitter, 130, 0.06, 0.09, 'triangle');
            this._noise(0.045, 580 * jitter, 0.05);
        } else if (soundType === 'sand') {
            this._noise(0.06, 1350 * jitter, 0.065);
        } else {
            this._noise(0.06, 620 * jitter, 0.08);
            this._tone(140 * jitter, 85, 0.045, 0.05, 'triangle');
        }
    }

    breakBlock(soundType) {
        const jitter = 0.88 + Math.random() * 0.24;
        if (soundType === 'glass') {
            this._noise(0.18, 3600 * jitter, 0.14, 'highpass');
            this._tone(1750, 820, 0.12, 0.06, 'sine');
        } else if (soundType === 'stone') {
            this._noise(0.16, 680 * jitter, 0.14);
            this._tone(195 * jitter, 78, 0.12, 0.11, 'square');
        } else if (soundType === 'wood') {
            this._tone(260 * jitter, 90, 0.14, 0.13, 'triangle');
            this._noise(0.12, 540 * jitter, 0.10);
        } else if (soundType === 'sand') {
            this._noise(0.16, 1450 * jitter, 0.12);
        } else {
            this._noise(0.16, 480 * jitter, 0.14);
            this._tone(130 * jitter, 65, 0.10, 0.08, 'triangle');
        }
    }

    placeBlock(soundType) {
        const jitter = 0.92 + Math.random() * 0.16;
        if (soundType === 'stone') {
            this._tone(290 * jitter, 430 * jitter, 0.085, 0.11, 'square');
            this._noise(0.05, 820 * jitter, 0.06);
        } else if (soundType === 'glass') {
            this._tone(960 * jitter, 1320 * jitter, 0.08, 0.08, 'sine');
        } else if (soundType === 'wood') {
            this._tone(210 * jitter, 310 * jitter, 0.09, 0.12, 'triangle');
        } else if (soundType === 'sand') {
            this._noise(0.08, 1200 * jitter, 0.09);
        } else {
            this._tone(170 * jitter, 265 * jitter, 0.085, 0.12, 'triangle');
            this._noise(0.06, 540 * jitter, 0.065);
        }
    }

    jump() {
        this._tone(190, 320, 0.08, 0.035, 'sine');
    }

    land() {
        this._noise(0.09, 280, 0.07, 'lowpass');
    }

    damage() {
        this._tone(160, 62, 0.18, 0.12, 'sawtooth');
        this._noise(0.1, 320, 0.08, 'lowpass');
    }

    attack() {
        this._noise(0.08, 520, 0.09, 'lowpass');
        this._tone(240, 110, 0.09, 0.09, 'triangle');
    }

    eat() {
        this._noise(0.07, 1150, 0.075, 'bandpass');
        setTimeout(() => this._noise(0.07, 980, 0.07, 'bandpass'), 90);
        setTimeout(() => this._tone(420, 560, 0.08, 0.04, 'sine'), 170);
    }

    bubblePop() {
        this._tone(520, 960, 0.055, 0.035, 'sine');
    }

    wolfTame() {
        this._tone(440, 660, 0.10, 0.06, 'triangle');
        setTimeout(() => this._tone(660, 880, 0.12, 0.06, 'triangle'), 95);
    }

    explosion() {
        this._noise(0.45, 220, 0.24, 'lowpass');
        this._tone(95, 36, 0.42, 0.18, 'sawtooth');
    }

    deepCave() {
        this._tone(78, 42, 0.65, 0.14, 'sawtooth');
        this._noise(0.55, 190, 0.12, 'lowpass');
    }

    pickup() {
        this._tone(680, 1080, 0.075, 0.045, 'sine');
    }

    craft() {
        this._tone(520, 780, 0.08, 0.05, 'triangle');
        setTimeout(() => this._tone(780, 1040, 0.1, 0.045, 'triangle'), 65);
    }

    bowShoot() {
        this._noise(0.08, 1650, 0.11, 'bandpass');
        this._tone(360, 140, 0.12, 0.08, 'triangle');
    }
}

const SMELT_RECIPES = {
    [BLOCK.IRON_ORE]: ITEM.IRON_INGOT,
    [BLOCK.GOLD_ORE]: ITEM.GOLD_INGOT,
    [BLOCK.COBBLESTONE]: BLOCK.STONE,
    [BLOCK.SAND]: BLOCK.GLASS,
    [BLOCK.OAK_LOG]: ITEM.CHARCOAL,
    [BLOCK.DEEPSLATE]: BLOCK.STONE,
    [BLOCK.COAL_ORE]: ITEM.COAL,
    [BLOCK.REDSTONE_ORE]: ITEM.REDSTONE,
    [BLOCK.DIAMOND_ORE]: ITEM.DIAMOND,
    [BLOCK.EMERALD_ORE]: ITEM.EMERALD,
    [ITEM.RAW_PORK]: ITEM.COOKED_PORK,
    [ITEM.RAW_BEEF]: ITEM.COOKED_BEEF,
    [ITEM.RAW_MUTTON]: ITEM.COOKED_MUTTON,
    [ITEM.CLAY_BALL]: ITEM.BRICK_ITEM
};

const FUEL_TIMES = {
    [ITEM.COAL]: 80,
    [ITEM.CHARCOAL]: 80,
    [BLOCK.OAK_PLANKS]: 15,
    [BLOCK.OAK_LOG]: 15,
    [BLOCK.CRAFTING_TABLE]: 15,
    [BLOCK.CHEST]: 15,
    [ITEM.STICK]: 5,
    [ITEM.WOOD_SWORD]: 10,
    [ITEM.WOOD_PICKAXE]: 10,
    [ITEM.WOOD_AXE]: 10,
    [ITEM.WOOD_SHOVEL]: 10,
    [ITEM.WOOD_HOE]: 10,
    [ITEM.BOWL]: 5,
    [ITEM.FENCE]: 15,
    [ITEM.WOOD_SLAB]: 8,
    [ITEM.WOOD_STAIRS]: 15
};

const LOCAL_WORLDS_KEY = 'dreamcraft_worlds_v1';

const _rayDir = new THREE.Vector3();
const _skyDay = new THREE.Color(0x7cc4fa);
const _skySunset = new THREE.Color(0xff9259);
const _skyNight = new THREE.Color(0x0d152a);
const _skyWork = new THREE.Color();
const _sunColorDay = new THREE.Color(0xfff5dc);
const _sunColorSunset = new THREE.Color(0xffa663);
const _sunColorNight = new THREE.Color(0x7ea6ff);
const _lightWork = new THREE.Color();

export class Game {
    constructor(uiCallbacks = {}) {
        this.uiCallbacks = uiCallbacks;
        this.gameState = 'menu';
        this.clock = new THREE.Clock();
        this.sfx = new SoundFX();

        this.slots = new Array(36).fill(null);

        this.armorSlots = new Array(4).fill(null);
        this.offhandSlot = null;

        this.craftMode = '2x2';
        this.craftSlots = new Array(9).fill(null);
        this.cursorItem = null;
        this.selectedSlot = 0;
        this.discoveredItems = new Set();

        this.settings = {
            sensitivity: 0.0022,
            fov: 75,
            fogDensity: 0.017,
            timeMode: 'auto',
            muted: false
        };

        this.target = null;
        this.isBreaking = false;
        this.isPlacing = false;
        this.breakProgress = 0;
        this.breakKey = null;
        this.hitSoundTimer = 0;
        this.placeCooldown = 0;
        this.attackCooldown = 0;

        this.isSwinging = false;
        this.swingProgress = 0;
        this.heldItemId = null;

        this.pointerLocked = false;
        this.isDraggingLook = false;
        this.lastMouseX = 0;
        this.lastMouseY = 0;

        this.dayTime = 0.22;
        this.isNight = false;
        this.frameCount = 0;
        this.fpsTimer = 0;
        this.fps = 60;
        this.frameId = 0;
        this.chatOpen = false;
        this.mp = null;

        this.chests = new Map();
        this.furnaces = new Map();
        this.activeBlockKey = null;
        this.furnaceUiTick = 0;

        this.bowDrawing = false;
        this.bowCharge = 0;

        this.currentWorldId = null;
        this.currentWorldName = 'Meadow World';
        this.autoSaveTimer = 0;
    }

    init() {
        this.scene = new THREE.Scene();
        this.scene.background = _skySunset.clone();
        this.scene.fog = new THREE.FogExp2(0xff9259, this.settings.fogDensity);

        const canvas = document.getElementById('gameCanvas');
        this.renderer = new THREE.WebGLRenderer({
            canvas,
            antialias: !isSoftwareGl,
            powerPreference: 'high-performance'
        });
        this.renderer.outputColorSpace = THREE.SRGBColorSpace;
        this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
        this.renderer.toneMappingExposure = 1.05;
        this.renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
        this.renderer.setSize(window.innerWidth, window.innerHeight);

        this.camera = new THREE.PerspectiveCamera(
            this.settings.fov,
            window.innerWidth / window.innerHeight,
            0.08,
            180
        );

        this.hemiLight = new THREE.HemisphereLight(0xaed8ff, 0x5d4b37, 0.95);
        this.scene.add(this.hemiLight);

        this.sunLight = new THREE.DirectionalLight(0xfff5dc, 1.15);
        this.sunLight.position.set(28, 38, 18);
        this.scene.add(this.sunLight);

        this.ambientLight = new THREE.AmbientLight(0xffffff, 0.20);
        this.scene.add(this.ambientLight);

        this.torchLight = new THREE.PointLight(0xffb866, 0, 14, 1.5);
        this.scene.add(this.torchLight);

        const maxAniso = this.renderer.capabilities.getMaxAnisotropy?.() || 1;
        this.world = new World(this.scene, maxAniso);
        this.world.generate();

        this._buildSky();

        this.player = new Player(this.camera, this.world, {
            onStep: (groundId) => {
                const s = BLOCK_INFO[groundId]?.sound || 'dirt';
                this.sfx.step(s);
            },
            onJump: () => this.sfx.jump(),
            onLand: () => this.sfx.land(),
            onDamage: () => this.sfx.damage(),
            onBubblePop: () => this.sfx.bubblePop(),
            onDeath: () => this._handleDeath()
        });
        this.player.baseFov = this.settings.fov;

        this.entities = new EntityManager(this.scene, this.world, {
            onMobKill: (type) => {
                if (type === 'skeleton') this._toast('Bones from Skeletons are useful.', 'Hint', ITEM.BONE);
            },
            onTame: () => {
                this.sfx.wolfTame();
                this._toast('It seems to trust you now.', 'Companion', ITEM.BONE);
            },
            onToast: (msg, title, iconId) => this._toast(msg, title, iconId),
            onExplosion: () => this.sfx.explosion()
        });
        this.entities.spawnInitialMobs();

        this.mp = new MultiplayerManager(this.scene, this.world, {
            onRemoteBlockEdit: (x, y, z, blockId) => {
                this.world.setBlockSilent(x, y, z, blockId, false);
            },
            onRoomUpdate: (room, count) => {
                if (this.uiCallbacks.onRoomUpdate) this.uiCallbacks.onRoomUpdate(room, count);
            },
            onRoomTime: (dayTime) => {
                if (this.settings.timeMode === 'auto') {
                    this.dayTime = Math.max(0, Math.min(1, Number(dayTime) || 0));
                }
            },
            onAuthChange: (user, username) => {
                if (this.uiCallbacks.onAuthChange) this.uiCallbacks.onAuthChange(user, username);
            },
            onUsernameChanged: () => {
                if (this.mp?.isInRoom()) {
                    const held = this.slots[this.selectedSlot]?.id || 0;
                    this.mp.syncLocalPlayer(this.player, held, true);
                }
            },
            onChat: (messages) => {
                if (this.uiCallbacks.onChat) this.uiCallbacks.onChat(messages);
            }
        });
        this.mp.init();

        this.handGroup = new THREE.Group();
        this.handGroup.position.set(0.56, -0.46, -0.78);
        this.camera.add(this.handGroup);
        this.scene.add(this.camera);

        this.handBoxGeom = new THREE.BoxGeometry(0.32, 0.32, 0.32);
        this.handItemGeom = new THREE.BoxGeometry(0.24, 0.24, 0.05);
        this.handArmGeom = new THREE.BoxGeometry(0.16, 0.44, 0.16);
        this.handArmMat = new THREE.MeshLambertMaterial({ color: 0xd9a781 });
        this.handItemMatCache = {};
        this.handMesh = new THREE.Mesh(this.handArmGeom, this.handArmMat);
        this.handMesh.rotation.set(0.45, 0.25, -0.25);
        this.handGroup.add(this.handMesh);

        const selEdges = new THREE.EdgesGeometry(new THREE.BoxGeometry(1.006, 1.006, 1.006));
        this.selectionBox = new THREE.LineSegments(
            selEdges,
            new THREE.LineBasicMaterial({ color: 0x111111, transparent: true, opacity: 0.72 })
        );
        this.selectionBox.visible = false;
        this.scene.add(this.selectionBox);

        this.crackMaterials = this.world.crackTextures.map((tex) => new THREE.MeshBasicMaterial({
            map: tex,
            transparent: true,
            depthWrite: false,
            side: THREE.DoubleSide,
            polygonOffset: true,
            polygonOffsetFactor: -4,
            polygonOffsetUnits: -4
        }));
        this.crackMesh = new THREE.Mesh(new THREE.BoxGeometry(1.014, 1.014, 1.014), this.crackMaterials[0]);
        this.crackMesh.renderOrder = 5;
        this.crackMesh.visible = false;
        this.scene.add(this.crackMesh);

        const worldScreen = document.getElementById('worldScreen');
        if (worldScreen && this.world.assets.dirtTileDataUrl) {
            worldScreen.style.backgroundImage = `url(${this.world.assets.dirtTileDataUrl})`;
        }

        this._resetInventory();

        this._bindEvents();

        this._updateSky(0);
        this.clock.start();
        this._loop();
    }

    _toast(msg, title = 'Notice', iconId = null) {
        if (this.uiCallbacks.onToast) this.uiCallbacks.onToast(msg, title, iconId);
    }

    _buildSky() {
        this.skyGroup = new THREE.Group();
        this.scene.add(this.skyGroup);

        this.sunMesh = new THREE.Mesh(
            new THREE.BoxGeometry(6, 6, 6),
            new THREE.MeshBasicMaterial({ color: 0xfff3a8, fog: false })
        );
        this.skyGroup.add(this.sunMesh);

        this.moonMesh = new THREE.Mesh(
            new THREE.BoxGeometry(4.5, 4.5, 4.5),
            new THREE.MeshBasicMaterial({ color: 0xdce6ff, fog: false })
        );
        this.skyGroup.add(this.moonMesh);

        this.cloudsGroup = new THREE.Group();
        const cloudMat = new THREE.MeshBasicMaterial({
            color: 0xffffff,
            transparent: true,
            opacity: 0.78,
            fog: true
        });
        for (let i = 0; i < 16; i++) {
            const w = 6 + (i % 4) * 3;
            const d = 5 + ((i * 3) % 4) * 2.5;
            const cloud = new THREE.Mesh(new THREE.BoxGeometry(w, 1.2, d), cloudMat);
            cloud.position.set(
                ((i * 19) % 110) - 55,
                28 + (i % 3) * 2.2,
                ((i * 29) % 110) - 55
            );
            this.cloudsGroup.add(cloud);
        }
        this.scene.add(this.cloudsGroup);
    }

    _resetInventory() {
        this.slots.fill(null);
        this.armorSlots.fill(null);
        this.offhandSlot = null;
        this.craftSlots.fill(null);
        this.cursorItem = null;
        this.selectedSlot = 0;
        this.discoveredItems.clear();
        this._updateArmorDefense();
        this._syncHeldItemMesh();
        if (this.uiCallbacks.onInventoryChange) this.uiCallbacks.onInventoryChange();
    }

    _updateArmorDefense() {
        let def = 0;
        for (const s of this.armorSlots) {
            if (s && ITEM_META[s.id]?.defense) def += ITEM_META[s.id].defense;
        }
        if (this.offhandSlot && ITEM_META[this.offhandSlot.id]?.defense) {
            def += ITEM_META[this.offhandSlot.id].defense;
        }
        if (this.player) this.player.setArmorDefense(def);
    }

    _bindEvents() {
        window.addEventListener('resize', () => {
            this.camera.aspect = window.innerWidth / window.innerHeight;
            this.camera.updateProjectionMatrix();
            this.renderer.setSize(window.innerWidth, window.innerHeight);
        });

        const canvas = this.renderer.domElement;
        canvas.addEventListener('contextmenu', (e) => e.preventDefault());
        document.addEventListener('contextmenu', (e) => {
            if (this.gameState === 'playing') e.preventDefault();
        });

        document.addEventListener('pointerlockchange', () => {
            const locked = document.pointerLockElement === canvas || document.pointerLockElement === document.body;
            this.pointerLocked = locked;
            if (!locked && this.gameState === 'playing' && !this.chatOpen) {
                this.pauseGame();
                if (this.uiCallbacks.onAutoPause) this.uiCallbacks.onAutoPause();
            }
        });

        let dragStarted = false;
        document.addEventListener('mousemove', (e) => {
            if (this.gameState !== 'playing') return;
            if (this.pointerLocked) {
                this.player.applyLookDelta(e.movementX, e.movementY, this.settings.sensitivity);
            } else if (this.isDraggingLook) {
                const dx = e.clientX - this.lastMouseX;
                const dy = e.clientY - this.lastMouseY;
                if (!dragStarted && Math.hypot(dx, dy) < 4) return;
                dragStarted = true;
                this.lastMouseX = e.clientX;
                this.lastMouseY = e.clientY;
                this.player.applyLookDelta(dx, dy, this.settings.sensitivity * 1.4);
            }
        });

        document.addEventListener('pointerdown', () => this.sfx.unlock(), { once: false });

        document.addEventListener('mousedown', (e) => {
            if (this.gameState !== 'playing' || this.chatOpen) return;
            if (e.target && e.target.closest && (e.target.closest('#hotbar') || e.target.closest('#uiContainer') || e.target.closest('#mpChatBox'))) {
                return;
            }
            this.sfx.unlock();
            this.lastMouseX = e.clientX;
            this.lastMouseY = e.clientY;
            dragStarted = false;

            if (e.button === 0) {

                const hitMob = this._tryAttackMob();
                this.triggerSwing();
                if (!hitMob) {
                    this.isBreaking = true;
                    this.hitSoundTimer = 0;
                    if (!this.pointerLocked) {
                        this.isDraggingLook = true;
                    }
                }
            } else if (e.button === 2) {
                e.preventDefault();
                this.isPlacing = true;
                this.tryInteractOrPlace();
            } else if (e.button === 1) {
                e.preventDefault();
                this.pickTargetedBlock();
            }
        });

        window.addEventListener('mouseup', (e) => {
            if (e.button === 0) {
                this.isBreaking = false;
                this.breakProgress = 0;
                this.breakKey = null;
                this.hitSoundTimer = 0;
                this.crackMesh.visible = false;
                this.isDraggingLook = false;
                dragStarted = false;
            } else if (e.button === 2) {
                if (this.bowDrawing) this._releaseBow();
                this.isPlacing = false;
            }
        });

        window.addEventListener('blur', () => {
            this.isBreaking = false;
            this.isPlacing = false;
            this.isDraggingLook = false;
            this.bowDrawing = false;
            this.bowCharge = 0;
            if (this.uiCallbacks.onBowCharge) this.uiCallbacks.onBowCharge(0);
            this.breakProgress = 0;
            this.breakKey = null;
            this.crackMesh.visible = false;
        });

        document.addEventListener('wheel', (e) => {
            if (this.gameState !== 'playing') return;
            const dir = Math.sign(e.deltaY);
            if (dir === 0) return;
            this.selectSlot((this.selectedSlot + dir + 9) % 9);
        }, { passive: true });

        document.addEventListener('keydown', (e) => {
            if (this.gameState !== 'playing' || this.chatOpen) return;
            if (document.activeElement && document.activeElement.tagName === 'INPUT') return;
            this.sfx.unlock();
            if (e.key >= '1' && e.key <= '9') {
                this.selectSlot(parseInt(e.key, 10) - 1);
            } else if (e.code === 'KeyQ') {
                this.pickTargetedBlock();
            } else if (e.code === 'KeyF') {
                this.tryInteractOrPlace();
            }
        });

        document.addEventListener('keyup', (e) => {
            if (e.code === 'KeyF' && this.bowDrawing) {
                this._releaseBow();
            }
        });
    }

    requestLock() {
        try {
            const target = this.renderer?.domElement || document.body;
            const p = target.requestPointerLock?.();
            if (p && typeof p.catch === 'function') p.catch(() => {});
        } catch {

        }
    }

    startNewGame(newSeed = false) {
        if (newSeed) {
            this.world.generate();
            this.entities.spawnInitialMobs();
            this.chests.clear();
            this.furnaces.clear();
            this.currentWorldId = `w_${this.world.seed}`;
            this.currentWorldName = 'Meadow World';
            this._resetInventory();
        }
        this.player.spawn();
        this.resumeGame();
    }

    async enterMultiplayerRoom(room) {
        if (!this.mp || !room) return false;
        return this.mp.joinRoom(room, this.player);
    }

    async leaveMultiplayerRoom() {
        if (!this.mp) return;
        await this.mp.leaveRoom();
    }

    setChatOpen(open) {
        this.chatOpen = Boolean(open);
        if (this.chatOpen) {
            this.player.enabled = false;
            this.player.resetInputs();
            this.isBreaking = false;
            this.isPlacing = false;
            this.breakProgress = 0;
            this.crackMesh.visible = false;
            try { if (document.pointerLockElement) document.exitPointerLock(); } catch {}
        } else if (this.gameState === 'playing') {
            this.player.enabled = true;
            this.requestLock();
        }
    }

    resumeGame() {
        this.gameState = 'playing';
        this.player.enabled = true;
        this.isBreaking = false;
        this.isPlacing = false;
        this.breakProgress = 0;
        this.hitSoundTimer = 0;
        this.crackMesh.visible = false;
        this.requestLock();
        if (this.uiCallbacks.onStateChange) this.uiCallbacks.onStateChange('playing');
    }

    pauseGame() {
        this.gameState = 'paused';
        this.player.enabled = false;
        this.player.resetInputs();
        this.isBreaking = false;
        this.isPlacing = false;
        this.breakProgress = 0;
        this.hitSoundTimer = 0;
        this.isDraggingLook = false;
        this.crackMesh.visible = false;
        if (this.uiCallbacks.onStateChange) this.uiCallbacks.onStateChange('paused');
    }

    openInventory() {
        this.craftMode = '2x2';
        this.gameState = 'inventory';
        this.player.enabled = false;
        this.player.resetInputs();
        this.isBreaking = false;
        this.isPlacing = false;
        this.breakProgress = 0;
        this.hitSoundTimer = 0;
        this.isDraggingLook = false;
        this.crackMesh.visible = false;
        try { if (document.pointerLockElement) document.exitPointerLock(); } catch {}
        if (this.uiCallbacks.onStateChange) this.uiCallbacks.onStateChange('inventory');
        if (this.uiCallbacks.onInventoryChange) this.uiCallbacks.onInventoryChange();
    }

    openCraftingTable() {
        this.craftMode = '3x3';
        this.gameState = 'crafting';
        this.player.enabled = false;
        this.player.resetInputs();
        this.isBreaking = false;
        this.isPlacing = false;
        this.breakProgress = 0;
        this.hitSoundTimer = 0;
        this.isDraggingLook = false;
        this.crackMesh.visible = false;
        try { if (document.pointerLockElement) document.exitPointerLock(); } catch {}
        if (this.uiCallbacks.onStateChange) this.uiCallbacks.onStateChange('crafting');
        if (this.uiCallbacks.onInventoryChange) this.uiCallbacks.onInventoryChange();
    }

    returnCraftGridToInventory() {
        for (let i = 0; i < this.craftSlots.length; i++) {
            const s = this.craftSlots[i];
            if (s) {
                this.addItem(s.id, s.count);
                this.craftSlots[i] = null;
            }
        }
    }

    _ensureChest(key) {
        if (!this.chests.has(key)) {
            this.chests.set(key, new Array(27).fill(null));
        }
        return this.chests.get(key);
    }

    _ensureFurnace(key) {
        if (!this.furnaces.has(key)) {
            this.furnaces.set(key, {
                input: null,
                fuel: null,
                output: null,
                burnTime: 0,
                burnMax: 1,
                progress: 0
            });
        }
        return this.furnaces.get(key);
    }

    openChest(x, y, z) {
        this.activeBlockKey = `${x},${y},${z}`;
        this._ensureChest(this.activeBlockKey);
        this.gameState = 'chest';
        this.player.enabled = false;
        this.player.resetInputs();
        this.isBreaking = false;
        this.isPlacing = false;
        this.bowDrawing = false;
        this.bowCharge = 0;
        if (this.uiCallbacks.onBowCharge) this.uiCallbacks.onBowCharge(0);
        this.crackMesh.visible = false;
        try { if (document.pointerLockElement) document.exitPointerLock(); } catch {}
        if (this.uiCallbacks.onStateChange) this.uiCallbacks.onStateChange('chest');
        if (this.uiCallbacks.onInventoryChange) this.uiCallbacks.onInventoryChange();
    }

    openFurnace(x, y, z) {
        this.activeBlockKey = `${x},${y},${z}`;
        this._ensureFurnace(this.activeBlockKey);
        this.gameState = 'furnace';
        this.player.enabled = false;
        this.player.resetInputs();
        this.isBreaking = false;
        this.isPlacing = false;
        this.bowDrawing = false;
        this.bowCharge = 0;
        if (this.uiCallbacks.onBowCharge) this.uiCallbacks.onBowCharge(0);
        this.crackMesh.visible = false;
        try { if (document.pointerLockElement) document.exitPointerLock(); } catch {}
        if (this.uiCallbacks.onStateChange) this.uiCallbacks.onStateChange('furnace');
        if (this.uiCallbacks.onInventoryChange) this.uiCallbacks.onInventoryChange();
    }

    getActiveChestSlots() {
        return this.activeBlockKey ? this._ensureChest(this.activeBlockKey) : [];
    }

    getActiveFurnace() {
        return this.activeBlockKey ? this._ensureFurnace(this.activeBlockKey) : null;
    }

    interactWithChestSlot(index, rightClick = false) {
        const chest = this.getActiveChestSlots();
        if (!chest || index < 0 || index >= 27) return;
        const slot = chest[index];
        if (!this.cursorItem) {
            if (!slot) return;
            if (rightClick && slot.count > 1) {
                const take = Math.ceil(slot.count / 2);
                this.cursorItem = { id: slot.id, count: take };
                slot.count -= take;
                if (slot.count <= 0) chest[index] = null;
            } else {
                this.cursorItem = slot;
                chest[index] = null;
            }
        } else {
            if (!slot) {
                if (rightClick && this.cursorItem.count > 1) {
                    chest[index] = { id: this.cursorItem.id, count: 1 };
                    this.cursorItem.count -= 1;
                } else {
                    chest[index] = this.cursorItem;
                    this.cursorItem = null;
                }
            } else if (slot.id === this.cursorItem.id) {
                const space = 64 - slot.count;
                if (space > 0) {
                    const put = rightClick ? 1 : Math.min(space, this.cursorItem.count);
                    slot.count += put;
                    this.cursorItem.count -= put;
                    if (this.cursorItem.count <= 0) this.cursorItem = null;
                }
            } else {
                chest[index] = this.cursorItem;
                this.cursorItem = slot;
            }
        }
        if (this.uiCallbacks.onInventoryChange) this.uiCallbacks.onInventoryChange();
    }

    interactWithFurnaceSlot(kind, rightClick = false) {
        const f = this.getActiveFurnace();
        if (!f) return;
        if (kind === 'output') {
            const out = f.output;
            if (!out) return;
            if (!this.cursorItem) {
                this.cursorItem = out;
                f.output = null;
                this.sfx.pickup();
            } else if (this.cursorItem.id === out.id && this.cursorItem.count < 64) {
                const add = Math.min(64 - this.cursorItem.count, out.count);
                this.cursorItem.count += add;
                out.count -= add;
                if (out.count <= 0) f.output = null;
                this.sfx.pickup();
            }
            if (this.uiCallbacks.onInventoryChange) this.uiCallbacks.onInventoryChange();
            return;
        }
        const slot = f[kind];
        if (!this.cursorItem) {
            if (!slot) return;
            if (rightClick && slot.count > 1) {
                const take = Math.ceil(slot.count / 2);
                this.cursorItem = { id: slot.id, count: take };
                slot.count -= take;
                if (slot.count <= 0) f[kind] = null;
            } else {
                this.cursorItem = slot;
                f[kind] = null;
            }
        } else {
            if (!slot) {
                if (rightClick && this.cursorItem.count > 1) {
                    f[kind] = { id: this.cursorItem.id, count: 1 };
                    this.cursorItem.count -= 1;
                } else {
                    f[kind] = this.cursorItem;
                    this.cursorItem = null;
                }
            } else if (slot.id === this.cursorItem.id) {
                const space = 64 - slot.count;
                if (space > 0) {
                    const put = rightClick ? 1 : Math.min(space, this.cursorItem.count);
                    slot.count += put;
                    this.cursorItem.count -= put;
                    if (this.cursorItem.count <= 0) this.cursorItem = null;
                }
            } else {
                f[kind] = this.cursorItem;
                this.cursorItem = slot;
            }
        }
        if (this.uiCallbacks.onInventoryChange) this.uiCallbacks.onInventoryChange();
    }

    _updateFurnaces(delta) {
        let changedActive = false;
        const smeltDuration = 4.0;
        for (const [key, f] of this.furnaces.entries()) {
            const wasLit = f.burnTime > 0;
            if (f.burnTime > 0) {
                f.burnTime = Math.max(0, f.burnTime - delta);
            }
            const resultId = f.input ? SMELT_RECIPES[f.input.id] : null;
            const canOutput = resultId && (!f.output || (f.output.id === resultId && f.output.count < 64));

            if (canOutput && f.burnTime <= 0 && f.fuel) {
                const fuelDur = FUEL_TIMES[f.fuel.id] || 0;
                if (fuelDur > 0) {
                    f.burnTime = fuelDur;
                    f.burnMax = fuelDur;
                    f.fuel.count -= 1;
                    if (f.fuel.count <= 0) f.fuel = null;
                    if (key === this.activeBlockKey) changedActive = true;
                }
            }

            if (canOutput && f.burnTime > 0) {
                f.progress += delta / smeltDuration;
                if (f.progress >= 1) {
                    f.progress = 0;
                    f.input.count -= 1;
                    if (f.input.count <= 0) f.input = null;
                    if (f.output) f.output.count += 1;
                    else f.output = { id: resultId, count: 1 };
                    if (key === this.activeBlockKey) changedActive = true;
                }
            } else if (f.progress > 0) {
                f.progress = Math.max(0, f.progress - delta * 0.5);
            }

            if (key === this.activeBlockKey && (wasLit || f.burnTime > 0 || f.progress > 0)) {
                changedActive = true;
            }
        }
        if (this.gameState === 'furnace' && changedActive) {
            this.furnaceUiTick += delta;
            if (this.furnaceUiTick >= 0.1) {
                this.furnaceUiTick = 0;
                if (this.uiCallbacks.onFurnaceTick) this.uiCallbacks.onFurnaceTick(this.getActiveFurnace());
                if (this.uiCallbacks.onInventoryChange) this.uiCallbacks.onInventoryChange();
            }
        }
    }

    _dropBlockStorage(key, x, y, z) {
        if (this.chests.has(key)) {
            const arr = this.chests.get(key);
            for (const s of arr) {
                if (s && s.count > 0) this.world.spawnDrop(x, y + 0.3, z, s.id, s.count, true);
            }
            this.chests.delete(key);
        }
        if (this.furnaces.has(key)) {
            const f = this.furnaces.get(key);
            for (const s of [f.input, f.fuel, f.output]) {
                if (s && s.count > 0) this.world.spawnDrop(x, y + 0.3, z, s.id, s.count, true);
            }
            this.furnaces.delete(key);
        }
    }

    _hasItem(itemId) {
        for (const s of this.slots) {
            if (s && s.id === itemId && s.count > 0) return true;
        }
        return false;
    }

    _consumeItem(itemId, amount = 1) {
        let remaining = amount;
        for (let i = 0; i < this.slots.length && remaining > 0; i++) {
            const s = this.slots[i];
            if (s && s.id === itemId) {
                const take = Math.min(remaining, s.count);
                s.count -= take;
                remaining -= take;
                if (s.count <= 0) this.slots[i] = null;
            }
        }
        if (remaining < amount) {
            this._syncHeldItemMesh();
            if (this.uiCallbacks.onInventoryChange) this.uiCallbacks.onInventoryChange();
            return true;
        }
        return false;
    }

    _releaseBow() {
        if (!this.bowDrawing) return;
        const charge = this.bowCharge;
        this.bowDrawing = false;
        this.bowCharge = 0;
        if (this.uiCallbacks.onBowCharge) this.uiCallbacks.onBowCharge(0);
        if (charge < 0.15) return;
        const held = this.slots[this.selectedSlot];
        if (!held || held.id !== ITEM.BOW) return;
        if (!this._consumeItem(ITEM.ARROW, 1)) return;
        this.camera.getWorldDirection(_rayDir);
        this.entities.spawnPlayerArrow(this.camera.position, _rayDir, charge);
        this.sfx.bowShoot();
        this.triggerSwing();
        this.placeCooldown = 0.24;
    }

    returnCursorAndCloseInventory() {
        if (this.cursorItem) {
            this.addItem(this.cursorItem.id, this.cursorItem.count);
            this.cursorItem = null;
        }
        this.returnCraftGridToInventory();
        this.craftMode = '2x2';
        this.activeBlockKey = null;
        this.resumeGame();
    }

    _handleDeath() {
        const px = this.player.position.x;
        const py = this.player.position.y + 0.8;
        const pz = this.player.position.z;
        for (let i = 0; i < this.slots.length; i++) {
            const s = this.slots[i];
            if (s && s.count > 0) this.world.spawnDrop(px, py, pz, s.id, s.count, true);
            this.slots[i] = null;
        }
        for (let i = 0; i < this.armorSlots.length; i++) {
            const s = this.armorSlots[i];
            if (s && s.count > 0) this.world.spawnDrop(px, py, pz, s.id, s.count, true);
            this.armorSlots[i] = null;
        }
        if (this.offhandSlot && this.offhandSlot.count > 0) {
            this.world.spawnDrop(px, py, pz, this.offhandSlot.id, this.offhandSlot.count, true);
        }
        this.offhandSlot = null;
        this.cursorItem = null;
        this.bowDrawing = false;
        this.bowCharge = 0;
        if (this.uiCallbacks.onBowCharge) this.uiCallbacks.onBowCharge(0);
        this._updateArmorDefense();
        this._syncHeldItemMesh();
        if (this.uiCallbacks.onInventoryChange) this.uiCallbacks.onInventoryChange();

        this.gameState = 'dead';
        this.player.enabled = false;
        this.isBreaking = false;
        this.crackMesh.visible = false;
        try { if (document.pointerLockElement) document.exitPointerLock(); } catch {}
        if (this.uiCallbacks.onStateChange) this.uiCallbacks.onStateChange('dead');
    }

    exportWorldSave() {
        const chestsObj = {};
        for (const [k, v] of this.chests.entries()) {
            if (v.some((s) => Boolean(s))) chestsObj[k] = v;
        }
        const furnacesObj = {};
        for (const [k, f] of this.furnaces.entries()) {
            if (f.input || f.fuel || f.output || f.burnTime > 0) furnacesObj[k] = f;
        }
        return {
            id: this.currentWorldId || `w_${this.world.seed}`,
            name: this.currentWorldName || 'Meadow World',
            seed: this.world.seed,
            dayTime: Math.max(0, Math.min(1, this.dayTime)),
            deepCaves: Boolean(this.world.deepCavesUnlocked),
            x: this.player.position.x,
            y: this.player.position.y,
            z: this.player.position.z,
            yaw: this.player.yaw,
            pitch: this.player.pitch,
            health: this.player.health,
            hunger: this.player.hunger,
            editsJson: JSON.stringify(this.world.exportEdits()),
            inventoryJson: JSON.stringify(this.slots),
            armorJson: JSON.stringify(this.armorSlots),
            offhandJson: JSON.stringify(this.offhandSlot),
            chestsJson: JSON.stringify(chestsObj),
            furnacesJson: JSON.stringify(furnacesObj),
            updatedAtMs: Date.now()
        };
    }

    loadWorldSave(saveObj) {
        if (!saveObj) return;
        this.currentWorldId = saveObj.id || `w_${saveObj.seed || this.world.seed}`;
        this.currentWorldName = saveObj.name || 'Meadow World';
        this.world.generate(Number(saveObj.seed) || 0);
        if (saveObj.deepCaves) this.world.unlockDeepCaves();
        try {
            const editsObj = JSON.parse(saveObj.editsJson || '{}');
            this.world.applySavedEdits(editsObj);
        } catch {}

        this.chests.clear();
        try {
            const cObj = JSON.parse(saveObj.chestsJson || '{}');
            for (const [k, arr] of Object.entries(cObj)) {
                if (Array.isArray(arr) && arr.length === 27) this.chests.set(k, arr);
            }
        } catch {}

        this.furnaces.clear();
        try {
            const fObj = JSON.parse(saveObj.furnacesJson || '{}');
            for (const [k, f] of Object.entries(fObj)) {
                if (f && typeof f === 'object') this.furnaces.set(k, f);
            }
        } catch {}

        this.slots.fill(null);
        try {
            const inv = JSON.parse(saveObj.inventoryJson || '[]');
            if (Array.isArray(inv)) {
                for (let i = 0; i < Math.min(36, inv.length); i++) this.slots[i] = inv[i] || null;
            }
        } catch {}

        this.armorSlots.fill(null);
        try {
            const arm = JSON.parse(saveObj.armorJson || '[]');
            if (Array.isArray(arm)) {
                for (let i = 0; i < Math.min(4, arm.length); i++) this.armorSlots[i] = arm[i] || null;
            }
        } catch {}

        try {
            this.offhandSlot = JSON.parse(saveObj.offhandJson || 'null') || null;
        } catch {
            this.offhandSlot = null;
        }

        this.dayTime = typeof saveObj.dayTime === 'number' ? Math.max(0, Math.min(1, saveObj.dayTime)) : 0.22;
        this.entities.spawnInitialMobs();
        this.player.spawn();
        if (typeof saveObj.x === 'number' && typeof saveObj.y === 'number' && typeof saveObj.z === 'number') {
            this.player.position.set(saveObj.x, saveObj.y, saveObj.z);
            this.player.yaw = Number(saveObj.yaw) || 0;
            this.player.pitch = Number(saveObj.pitch) || -0.05;
            this.player.health = typeof saveObj.health === 'number' ? Math.max(1, Math.min(20, saveObj.health)) : 20;
            this.player.hunger = typeof saveObj.hunger === 'number' ? Math.max(0, Math.min(20, saveObj.hunger)) : 20;
            this.player.syncCamera();
        }
        this._updateArmorDefense();
        this._syncHeldItemMesh();
        if (this.uiCallbacks.onInventoryChange) this.uiCallbacks.onInventoryChange();
    }

    listLocalWorlds() {
        try {
            const raw = localStorage.getItem(LOCAL_WORLDS_KEY);
            const list = raw ? JSON.parse(raw) : [];
            return Array.isArray(list) ? list : [];
        } catch {
            return [];
        }
    }

    saveLocalWorld(saveObj) {
        try {
            const list = this.listLocalWorlds().filter((w) => w.id !== saveObj.id);
            list.unshift(saveObj);
            localStorage.setItem(LOCAL_WORLDS_KEY, JSON.stringify(list.slice(0, 12)));
        } catch {}
    }

    deleteLocalWorld(worldId) {
        try {
            const list = this.listLocalWorlds().filter((w) => w.id !== worldId);
            localStorage.setItem(LOCAL_WORLDS_KEY, JSON.stringify(list));
        } catch {}
    }

    async saveActiveWorld() {
        if (this.mp?.isInRoom()) return false;
        if (!this.currentWorldId) {
            this.currentWorldId = `w_${this.world.seed}`;
        }
        const saveObj = this.exportWorldSave();
        this.saveLocalWorld(saveObj);
        if (this.mp?.user && this.mp?.ready) {
            try {
                await this.mp.saveUserWorld(saveObj);
                return 'cloud';
            } catch (err) {
                console.error('Cloud save failed, kept local copy:', err);
                return 'local';
            }
        }
        return 'local';
    }

    respawn() {
        this.player.spawn();
        this.resumeGame();
    }

    selectSlot(idx) {
        this.selectedSlot = Math.max(0, Math.min(8, idx));
        this._syncHeldItemMesh();
        if (this.uiCallbacks.onSlotSelect) this.uiCallbacks.onSlotSelect(this.selectedSlot);
    }

    _syncHeldItemMesh() {
        const slot = this.slots[this.selectedSlot];
        const nextId = slot ? slot.id : null;
        if (nextId === this.heldItemId) return;
        this.heldItemId = nextId;

        if (nextId && this.world.blockCubeMaterials[nextId]) {
            this.handMesh.geometry = this.handBoxGeom;
            this.handMesh.material = this.world.blockCubeMaterials[nextId];
            this.handMesh.rotation.set(0.18, Math.PI * 0.25, 0);
            this.handGroup.position.set(0.56, -0.46, -0.78);
        } else if (nextId && this.world.icons[nextId]) {
            if (!this.handItemMatCache[nextId]) {
                const tex = new THREE.TextureLoader().load(this.world.icons[nextId]);
                tex.magFilter = THREE.NearestFilter;
                tex.minFilter = THREE.NearestFilter;
                tex.colorSpace = THREE.SRGBColorSpace;
                this.handItemMatCache[nextId] = new THREE.MeshBasicMaterial({
                    map: tex,
                    transparent: true,
                    alphaTest: 0.2
                });
            }
            this.handMesh.geometry = this.handItemGeom;
            this.handMesh.material = this.handItemMatCache[nextId];
            this.handMesh.rotation.set(0.1, -0.45, 0.22);
            this.handGroup.position.set(0.54, -0.40, -0.74);
        } else {
            this.handMesh.geometry = this.handArmGeom;
            this.handMesh.material = this.handArmMat;
            this.handMesh.rotation.set(0.45, 0.25, -0.25);
            this.handGroup.position.set(0.54, -0.44, -0.66);
        }
    }

    addItem(itemId, count = 1) {
        let remaining = count;
        for (let i = 0; i < this.slots.length && remaining > 0; i++) {
            const s = this.slots[i];
            if (s && s.id === itemId && s.count < 64) {
                const add = Math.min(remaining, 64 - s.count);
                s.count += add;
                remaining -= add;
            }
        }
        for (let i = 0; i < this.slots.length && remaining > 0; i++) {
            if (!this.slots[i]) {
                const add = Math.min(remaining, 64);
                this.slots[i] = { id: itemId, count: add };
                remaining -= add;
            }
        }
        this._syncHeldItemMesh();
        if (remaining < count && !this.discoveredItems.has(itemId)) {
            this.discoveredItems.add(itemId);
            if (this.gameState === 'playing') {
                this._toast('Check your recipe book', 'New Recipes Unlocked!', itemId);
            }
        }
        if (this.uiCallbacks.onInventoryChange) this.uiCallbacks.onInventoryChange();
        return remaining < count;
    }

    consumeSelected() {
        const s = this.slots[this.selectedSlot];
        if (!s) return null;
        const id = s.id;
        s.count -= 1;
        if (s.count <= 0) this.slots[this.selectedSlot] = null;
        this._syncHeldItemMesh();
        if (this.uiCallbacks.onInventoryChange) this.uiCallbacks.onInventoryChange();
        return id;
    }

    pickTargetedBlock() {
        if (!this.target) return;
        const id = this.target.type;
        if (id === BLOCK.BEDROCK) return;
        for (let i = 0; i < 9; i++) {
            if (this.slots[i]?.id === id) {
                this.selectSlot(i);
                return;
            }
        }
        for (let i = 9; i < 36; i++) {
            if (this.slots[i]?.id === id) {
                const tmp = this.slots[this.selectedSlot];
                this.slots[this.selectedSlot] = this.slots[i];
                this.slots[i] = tmp;
                this._syncHeldItemMesh();
                if (this.uiCallbacks.onInventoryChange) this.uiCallbacks.onInventoryChange();
                if (this.uiCallbacks.onSlotSelect) this.uiCallbacks.onSlotSelect(this.selectedSlot);
                return;
            }
        }
    }

    triggerSwing() {
        this.isSwinging = true;
        this.swingProgress = 0;
    }

    _tryAttackMob() {
        if (this.attackCooldown > 0) return false;
        this.camera.getWorldDirection(_rayDir);
        const mob = this.entities.findTargetedMob(this.camera.position, _rayDir, 4.6);
        if (!mob) return false;
        const held = this.slots[this.selectedSlot];
        const meta = held ? ITEM_META[held.id] : null;
        const dmg = meta?.damage || 2;
        let knockPower = 1.0;
        if (this.player.isSprinting) knockPower += 0.45;
        if (meta?.damage >= 5) knockPower += 0.25;
        const dx = mob.x - this.player.position.x;
        const dz = mob.z - this.player.position.z;
        const len = Math.max(0.01, Math.hypot(dx, dz));
        this.entities.damageMob(mob, dmg, dx / len, dz / len, knockPower);
        this.player.addExhaustion(0.3);
        this.sfx.attack();
        this.attackCooldown = 0.25;
        return true;
    }

    tryInteractOrPlace() {
        if (this.placeCooldown > 0) return;
        this.camera.getWorldDirection(_rayDir);
        const held = this.slots[this.selectedSlot];

        const mob = this.entities.findTargetedMob(this.camera.position, _rayDir, 4.6);
        if (mob && mob.type === 'wolf') {
            if (!mob.tamed && held?.id === ITEM.BONE) {
                if (this.entities.tameWolf(mob)) {
                    this.consumeSelected();
                    this.triggerSwing();
                    this.placeCooldown = 0.28;
                    return;
                }
            } else if (mob.tamed) {
                this.entities.tameWolf(mob);
                this.placeCooldown = 0.28;
                return;
            } else if (!mob.tamed) {
                this._toast('Bones from Skeletons are useful.', 'Wild Wolf', ITEM.BONE);
                this.placeCooldown = 0.4;
                return;
            }
        }

        if (this.target && this.target.type === BLOCK.CRAFTING_TABLE) {
            this.openCraftingTable();
            this.placeCooldown = 0.25;
            return;
        }

        if (this.target && this.target.type === BLOCK.CHEST) {
            this.openChest(this.target.x, this.target.y, this.target.z);
            this.placeCooldown = 0.25;
            return;
        }

        if (this.target && this.target.type === BLOCK.FURNACE) {
            this.openFurnace(this.target.x, this.target.y, this.target.z);
            this.placeCooldown = 0.25;
            return;
        }

        if (held && held.id === ITEM.BOW) {
            if (!this._hasItem(ITEM.ARROW)) {
                this._toast('No arrows left!', 'Bow', ITEM.ARROW);
                this.placeCooldown = 0.35;
                return;
            }
            if (!this.bowDrawing) {
                this.bowDrawing = true;
                this.bowCharge = 0;
            }
            return;
        }

        if (held && ITEM_META[held.id]?.food) {
            if (this.player.eat(ITEM_META[held.id].food)) {
                this.consumeSelected();
                this.sfx.eat();
                this.triggerSwing();
                this.placeCooldown = 0.28;
                return;
            }
        }

        this.tryPlaceBlock();
    }

    tryPlaceBlock() {
        if (this.placeCooldown > 0 || !this.target) return;
        const held = this.slots[this.selectedSlot];
        if (!held || !isPlaceableBlock(held.id)) return;

        const px = this.target.x + this.target.nx;
        const py = this.target.y + this.target.ny;
        const pz = this.target.z + this.target.nz;
        if (this.target.nx === 0 && this.target.ny === 0 && this.target.nz === 0) return;

        if (this.player.intersectsBlock(px, py, pz)) return;

        if (this.world.placeBlock(px, py, pz, held.id)) {
            if (this.mp?.isInRoom()) this.mp.syncBlockEdit(px, py, pz, held.id);
            const soundType = BLOCK_INFO[held.id]?.sound || 'dirt';
            this.sfx.placeBlock(soundType);
            this.consumeSelected();
            this.triggerSwing();
            this.placeCooldown = 0.16;
        }
    }

    getActiveCraftSize() {
        return this.craftMode === '3x3' ? 9 : 4;
    }

    getCraftCounts() {
        const limit = this.getActiveCraftSize();
        const counts = {};
        let distinct = 0;
        for (let i = 0; i < limit; i++) {
            const s = this.craftSlots[i];
            if (!s) continue;
            if (!counts[s.id]) distinct++;
            counts[s.id] = (counts[s.id] || 0) + s.count;
        }
        return { counts, distinct };
    }

    getInventoryCounts() {
        const counts = {};
        for (const s of this.slots) {
            if (!s) continue;
            counts[s.id] = (counts[s.id] || 0) + s.count;
        }
        const limit = this.getActiveCraftSize();
        for (let i = 0; i < limit; i++) {
            const s = this.craftSlots[i];
            if (!s) continue;
            counts[s.id] = (counts[s.id] || 0) + s.count;
        }
        return counts;
    }

    canCraftRecipe(recipe) {
        const maxSize = this.craftMode === '3x3' ? 3 : 2;
        if (recipe.size > maxSize) return false;
        const counts = this.getInventoryCounts();
        for (const [id, needed] of recipe.ingredients) {
            if ((counts[id] || 0) < needed) return false;
        }
        return true;
    }

    autoFillRecipe(recipe) {
        const maxSize = this.craftMode === '3x3' ? 3 : 2;
        if (recipe.size > maxSize) {
            this._toast('Needs a larger crafting grid.', 'Recipe Book', BLOCK.CRAFTING_TABLE);
            return false;
        }
        if (!this.canCraftRecipe(recipe)) return false;

        this.returnCraftGridToInventory();

        const limit = this.getActiveCraftSize();
        let slotIdx = 0;
        for (const [id, needed] of recipe.ingredients) {
            if (slotIdx >= limit) break;
            let remaining = needed;
            for (let i = 0; i < this.slots.length && remaining > 0; i++) {
                const s = this.slots[i];
                if (s && s.id === id) {
                    const take = Math.min(remaining, s.count);
                    s.count -= take;
                    if (s.count <= 0) this.slots[i] = null;
                    remaining -= take;
                }
            }
            this.craftSlots[slotIdx++] = { id, count: needed - remaining };
        }
        this._syncHeldItemMesh();
        if (this.uiCallbacks.onInventoryChange) this.uiCallbacks.onInventoryChange();
        return true;
    }

    getCraftResult() {
        const maxSize = this.craftMode === '3x3' ? 3 : 2;
        const { counts, distinct } = this.getCraftCounts();
        if (distinct === 0) return null;

        let best = null;
        for (const r of RECIPES) {
            if (r.size > maxSize) continue;
            if (r.ingredients.length !== distinct) continue;
            let ok = true;
            for (const [id, needed] of r.ingredients) {
                if ((counts[id] || 0) < needed) { ok = false; break; }
            }
            if (ok) {

                const exact = r.ingredients.every(([id, needed]) => counts[id] === needed);
                if (exact) return r;
                if (!best) best = r;
            }
        }
        return best;
    }

    craftTakeResult() {
        const recipe = this.getCraftResult();
        if (!recipe) return;
        const res = recipe.result;
        if (!this.cursorItem) {
            this.cursorItem = { id: res.id, count: res.count };
        } else if (this.cursorItem.id === res.id && this.cursorItem.count + res.count <= 64) {
            this.cursorItem.count += res.count;
        } else {
            return;
        }

        const limit = this.getActiveCraftSize();
        for (const [id, needed] of recipe.ingredients) {
            let remaining = needed;
            for (let i = 0; i < limit && remaining > 0; i++) {
                const s = this.craftSlots[i];
                if (s && s.id === id) {
                    const take = Math.min(remaining, s.count);
                    s.count -= take;
                    if (s.count <= 0) this.craftSlots[i] = null;
                    remaining -= take;
                }
            }
        }
        this.sfx.craft();
        if (this.uiCallbacks.onInventoryChange) this.uiCallbacks.onInventoryChange();
    }

    interactWithSlot(kind, index, rightClick = false) {
        const arr = kind === 'craft' ? this.craftSlots : this.slots;
        const slot = arr[index];

        if (!this.cursorItem) {
            if (!slot) return;
            if (rightClick && slot.count > 1) {
                const take = Math.ceil(slot.count / 2);
                this.cursorItem = { id: slot.id, count: take };
                slot.count -= take;
                if (slot.count <= 0) arr[index] = null;
            } else {
                this.cursorItem = slot;
                arr[index] = null;
            }
        } else {
            if (!slot) {
                if (rightClick && this.cursorItem.count > 1) {
                    arr[index] = { id: this.cursorItem.id, count: 1 };
                    this.cursorItem.count -= 1;
                } else {
                    arr[index] = this.cursorItem;
                    this.cursorItem = null;
                }
            } else if (slot.id === this.cursorItem.id) {
                const space = 64 - slot.count;
                if (space > 0) {
                    const put = rightClick ? 1 : Math.min(space, this.cursorItem.count);
                    slot.count += put;
                    this.cursorItem.count -= put;
                    if (this.cursorItem.count <= 0) this.cursorItem = null;
                }
            } else {
                arr[index] = this.cursorItem;
                this.cursorItem = slot;
            }
        }
        this._syncHeldItemMesh();
        if (this.uiCallbacks.onInventoryChange) this.uiCallbacks.onInventoryChange();
    }

    interactWithArmorSlot(index) {
        const expected = ['helmet', 'chest', 'legs', 'boots'][index];
        const current = this.armorSlots[index];
        if (!this.cursorItem) {
            if (!current) return;
            this.cursorItem = current;
            this.armorSlots[index] = null;
        } else {
            const meta = ITEM_META[this.cursorItem.id];
            if (meta?.armorSlot !== expected) return;
            this.armorSlots[index] = { id: this.cursorItem.id, count: 1 };
            if (this.cursorItem.count > 1) {
                if (!current) this.cursorItem.count -= 1;
                else return;
            } else {
                this.cursorItem = current || null;
            }
        }
        this._updateArmorDefense();
        if (this.uiCallbacks.onInventoryChange) this.uiCallbacks.onInventoryChange();
    }

    interactWithOffhandSlot() {
        const current = this.offhandSlot;
        if (!this.cursorItem) {
            if (!current) return;
            this.cursorItem = current;
            this.offhandSlot = null;
        } else {
            this.offhandSlot = this.cursorItem;
            this.cursorItem = current || null;
        }
        this._updateArmorDefense();
        if (this.uiCallbacks.onInventoryChange) this.uiCallbacks.onInventoryChange();
    }

    applySettings(partial) {
        Object.assign(this.settings, partial);
        if (partial.fov !== undefined) {
            this.player.baseFov = this.settings.fov;
        }
        if (partial.fogDensity !== undefined) {
            this.scene.fog.density = this.settings.fogDensity;
        }
        if (partial.muted !== undefined) {
            this.sfx.muted = this.settings.muted;
        }
        this._updateSky(0);
    }

    _updateSky(delta) {

        if (this.settings.timeMode === 'auto' && this.gameState === 'playing') {
            this.dayTime = (this.dayTime + delta * 0.00083) % 1;
        } else if (this.settings.timeMode === 'day') {
            this.dayTime = 0.25;
        } else if (this.settings.timeMode === 'sunset' || this.gameState === 'menu') {
            this.dayTime = 0.51;
        } else if (this.settings.timeMode === 'night') {
            this.dayTime = 0.78;
        }

        const angle = this.dayTime * Math.PI * 2;
        const sunElev = Math.sin(angle);
        this.isNight = sunElev < -0.05;
        const dist = 95;

        this.skyGroup.position.set(this.camera.position.x, 0, this.camera.position.z);
        this.sunMesh.position.set(Math.cos(angle) * dist, sunElev * dist, -20);
        this.moonMesh.position.set(-Math.cos(angle) * dist, -sunElev * dist, 20);

        this.sunLight.position.set(
            this.camera.position.x + Math.cos(angle) * 40,
            Math.max(8, sunElev * 45),
            this.camera.position.z - 15
        );

        const inDeepCave = this.gameState === 'playing' && this.player.position.y < -10;

        if (sunElev > 0.25) {
            const t = Math.min(1, (sunElev - 0.25) / 0.35);
            _skyWork.copy(_skySunset).lerp(_skyDay, t);
            _lightWork.copy(_sunColorSunset).lerp(_sunColorDay, t);
            this.sunLight.intensity = inDeepCave ? 0.22 : (1.0 + t * 0.25);
            this.hemiLight.intensity = inDeepCave ? 0.26 : (0.75 + t * 0.28);
        } else if (sunElev > -0.15) {
            const t = (sunElev + 0.15) / 0.4;
            _skyWork.copy(_skyNight).lerp(_skySunset, t);
            _lightWork.copy(_sunColorNight).lerp(_sunColorSunset, t);
            this.sunLight.intensity = inDeepCave ? 0.18 : (0.35 + t * 0.65);
            this.hemiLight.intensity = inDeepCave ? 0.24 : (0.32 + t * 0.43);
        } else {
            _skyWork.copy(_skyNight);
            _lightWork.copy(_sunColorNight);
            this.sunLight.intensity = inDeepCave ? 0.16 : 0.32;
            this.hemiLight.intensity = inDeepCave ? 0.24 : 0.28;
        }

        if (this.gameState === 'playing') {
            const held = this.slots[this.selectedSlot]?.id;
            const holdingLight = held === BLOCK.TORCH || held === BLOCK.GLOWSTONE;
            this.torchLight.position.copy(this.camera.position);
            if (holdingLight) {
                this.torchLight.intensity = 2.6;
                this.torchLight.distance = 16;
                this.torchLight.color.setHex(0xffc978);
            } else if (inDeepCave) {
                this.torchLight.intensity = 1.05;
                this.torchLight.distance = 12;
                this.torchLight.color.setHex(this.player.position.y < -28 ? 0xff9458 : 0xc8d8ff);
            } else {
                this.torchLight.intensity = 0;
            }
        } else {
            this.torchLight.intensity = 0;
        }

        if (this.gameState === 'playing' && this.player.inLava) {
            this.scene.background.setHex(0xc93b0b);
            this.scene.fog.color.setHex(0xc93b0b);
            this.scene.fog.density = 0.22;
        } else if (this.gameState === 'playing' && this.player.headInWater) {
            this.scene.background.setHex(0x1f55a6);
            this.scene.fog.color.setHex(0x1f55a6);
            this.scene.fog.density = 0.12;
        } else if (inDeepCave) {
            this.scene.background.setHex(0x141219);
            this.scene.fog.color.setHex(0x141219);
            this.scene.fog.density = Math.max(this.settings.fogDensity, 0.032);
        } else {
            this.scene.background.copy(_skyWork);
            this.scene.fog.color.copy(_skyWork);
            this.scene.fog.density = this.settings.fogDensity;
        }
        this.sunLight.color.copy(_lightWork);

        if (this.gameState === 'playing') {
            this.cloudsGroup.position.x = (this.cloudsGroup.position.x + delta * 0.45) % 40;
        }
    }

    _updateBlockInteraction(delta) {
        this.placeCooldown = Math.max(0, this.placeCooldown - delta);
        this.attackCooldown = Math.max(0, this.attackCooldown - delta);
        this.camera.getWorldDirection(_rayDir);
        this.target = this.world.raycast(this.camera.position, _rayDir, 5.5);

        if (this.target) {
            this.selectionBox.visible = true;
            this.selectionBox.position.set(this.target.x, this.target.y, this.target.z);

            if (this.isPlacing && this.placeCooldown <= 0) {
                this.tryInteractOrPlace();
            }

            if (this.isBreaking) {
                const key = `${this.target.x},${this.target.y},${this.target.z}`;
                if (key !== this.breakKey) {
                    this.breakKey = key;
                    this.breakProgress = 0;
                    this.hitSoundTimer = 0;
                }
                const info = BLOCK_INFO[this.target.type];
                if (info && info.hardness < Infinity) {
                    const held = this.slots[this.selectedSlot];
                    const mult = (held && ITEM_META[held.id]?.miningMult) || 1;
                    this.breakProgress += (delta * mult) / Math.max(0.18, info.hardness);
                    const stageCount = this.crackMaterials.length;
                    const stage = Math.min(stageCount - 1, Math.floor(this.breakProgress * stageCount));
                    this.crackMesh.material = this.crackMaterials[stage];
                    this.crackMesh.position.set(this.target.x, this.target.y, this.target.z);
                    this.crackMesh.visible = true;

                    this.hitSoundTimer -= delta;
                    if (this.hitSoundTimer <= 0) {
                        this.sfx.hitBlock(info.sound || 'dirt');
                        this.world.spawnHitChip(
                            this.target.x, this.target.y, this.target.z,
                            this.target.nx, this.target.ny, this.target.nz,
                            this.target.type
                        );
                        this.hitSoundTimer = 0.2;
                    }

                    if (!this.isSwinging) this.triggerSwing();

                    if (this.breakProgress >= 1) {
                        const soundType = info.sound || 'dirt';
                        const bx = this.target.x;
                        const by = this.target.y;
                        const bz = this.target.z;
                        this._dropBlockStorage(`${bx},${by},${bz}`, bx, by, bz);
                        this.world.breakBlock(bx, by, bz, true);
                        if (this.mp?.isInRoom()) this.mp.syncBlockEdit(bx, by, bz, 0);
                        this.player.addExhaustion(0.05);
                        this.sfx.breakBlock(soundType);
                        this.breakProgress = 0;
                        this.breakKey = null;
                        this.hitSoundTimer = 0;
                        this.crackMesh.visible = false;
                        this.target = null;
                    }
                }
            } else {
                this.crackMesh.visible = false;
                this.hitSoundTimer = 0;
            }
        } else {
            this.selectionBox.visible = false;
            this.crackMesh.visible = false;
            this.breakProgress = 0;
            this.breakKey = null;
            this.hitSoundTimer = 0;
        }
    }

    _updateHand(delta) {
        const time = performance.now() * 0.002;
        if (this.bowDrawing) {
            const pull = Math.min(1, this.bowCharge);
            this.handGroup.rotation.x = 0.22 * pull;
            this.handMesh.position.set(-0.08 * pull, 0.05 * pull, 0.14 * pull);
            return;
        }
        if (this.isSwinging) {
            this.swingProgress += delta * 14;
            const s = Math.sin(Math.min(Math.PI, this.swingProgress));
            this.handMesh.position.set(0, -s * 0.14, -s * 0.18);
            this.handGroup.rotation.x = -s * 0.85;
            if (this.swingProgress >= Math.PI) {
                this.isSwinging = false;
                this.handMesh.position.set(0, 0, 0);
                this.handGroup.rotation.x = 0;
            }
        } else {
            const bob = this.player.bobAmount;
            this.handGroup.rotation.x = 0;
            this.handMesh.position.set(
                Math.sin(this.player.bobPhase) * 0.025 * bob,
                Math.sin(time * 1.1) * 0.012 + Math.abs(Math.cos(this.player.bobPhase)) * -0.028 * bob,
                0
            );
        }
    }

    _afterDraw(cb) {
        const gl = this.renderer.getContext();
        if (!gl || !gl.fenceSync) {
            this.frameId = window.setTimeout(cb, 80);
            return;
        }
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
            const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
            if (state === gl.UNSIGNALED) {
                this.frameId = window.setTimeout(poll, 5);
            } else {
                if (sync) gl.deleteSync(sync);
                this.frameId = window.setTimeout(cb, 80);
            }
        };
        this.frameId = window.setTimeout(poll, 5);
    }

    _loop() {
        const delta = Math.min(this.clock.getDelta(), 0.05);

        this.frameCount++;
        this.fpsTimer += delta;
        if (this.fpsTimer >= 0.5) {
            this.fps = Math.round(this.frameCount / this.fpsTimer);
            this.frameCount = 0;
            this.fpsTimer = 0;
        }

        const uw = document.getElementById('underwaterTint');
        if (uw) {
            uw.style.display = (this.gameState === 'playing' && this.player.headInWater) ? 'block' : 'none';
        }
        const lv = document.getElementById('lavaTint');
        if (lv) {
            lv.style.display = (this.gameState === 'playing' && this.player.inLava) ? 'block' : 'none';
        }

        if (this.gameState === 'menu') {
            const t = performance.now() * 0.00018;
            this.camera.position.set(Math.sin(t) * 28, 16 + Math.sin(t * 1.7) * 2, Math.cos(t) * 28);
            this.camera.lookAt(0, 2, 0);
            this.handGroup.visible = false;
            this.selectionBox.visible = false;
            this._updateSky(0);
        } else {
            this.handGroup.visible = this.gameState === 'playing';
            if (this.gameState === 'playing') {
                this.player.update(delta);
                this.world.updateChunks(this.player.position.x, this.player.position.z, 2);

                if (this.bowDrawing) {
                    const held = this.slots[this.selectedSlot];
                    if (!held || held.id !== ITEM.BOW || !this._hasItem(ITEM.ARROW)) {
                        this.bowDrawing = false;
                        this.bowCharge = 0;
                        if (this.uiCallbacks.onBowCharge) this.uiCallbacks.onBowCharge(0);
                    } else {
                        this.bowCharge = Math.min(1, this.bowCharge + delta * 1.25);
                        if (this.uiCallbacks.onBowCharge) this.uiCallbacks.onBowCharge(this.bowCharge);
                    }
                }

                if (this.player.position.y <= -7 && !this.world.deepCavesUnlocked) {
                    if (this.world.unlockDeepCaves()) {
                        this.sfx.deepCave();
                        this._toast('Something stirs far below...', 'Deep Caverns', BLOCK.DEEPSLATE);
                    }
                }

                this._updateBlockInteraction(delta);
                this._updateHand(delta);
                this.entities.update(delta, this.player, this.isNight);
                this.world.updateEntities(delta, this.camera.position, (id, count = 1) => {
                    const ok = this.addItem(id, count);
                    if (ok) this.sfx.pickup();
                    return ok;
                });
                if (this.mp?.isInRoom()) {
                    this.mp.syncLocalPlayer(this.player, this.heldItemId || 0);
                    if (this.mp.isRoomHost()) this.mp.syncRoomTime(this.dayTime);
                } else {
                    this.autoSaveTimer += delta;
                    if (this.autoSaveTimer >= 45) {
                        this.autoSaveTimer = 0;
                        this.saveActiveWorld();
                    }
                }
            }
            if (this.gameState === 'playing' || this.gameState === 'furnace' || this.gameState === 'chest' || this.gameState === 'inventory' || this.gameState === 'crafting') {
                this._updateFurnaces(delta);
            }
            if (this.mp?.isInRoom()) {
                this.mp.update(delta);
            }
            this._updateSky(delta);
        }

        if (this.uiCallbacks.onDebugTick) {
            this.uiCallbacks.onDebugTick({
                fps: this.fps,
                ...this.player.getDebugInfo(),
                chunks: this.world.getLoadedChunkCount(),
                mobs: this.entities.mobs.length,
                deepCaves: this.world.deepCavesUnlocked,
                target: this.target ? `${getItemName(this.target.type)} (${this.target.x},${this.target.y},${this.target.z})` : 'None',
                seed: this.world.seed
            });
        }

        this.renderer.render(this.scene, this.camera);

        if (isSoftwareGl) {
            this._afterDraw(() => this._loop());
        } else {
            this.frameId = requestAnimationFrame(() => this._loop());
        }
    }
}
