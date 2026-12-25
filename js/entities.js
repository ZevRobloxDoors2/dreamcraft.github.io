import * as THREE from 'three';
import { ITEM } from './recipes.js';
import { BLOCK } from './world.js';

function mkBox(w, h, d, color, x = 0, y = 0, z = 0) {
    const mesh = new THREE.Mesh(
        new THREE.BoxGeometry(w, h, d),
        new THREE.MeshLambertMaterial({ color })
    );
    mesh.position.set(x, y, z);
    return mesh;
}

function buildMobModel(type) {
    const g = new THREE.Group();
    const legs = [];
    const arms = [];
    let head = null;
    let collar = null;
    let tail = null;

    if (type === 'sheep') {
        g.add(mkBox(0.76, 0.56, 1.02, 0xf2f2f2, 0, 0.72, 0));
        head = new THREE.Group(); head.position.set(0, 0.88, 0.58);
        head.add(mkBox(0.42, 0.42, 0.44, 0xf2f2f2, 0, 0, 0));
        head.add(mkBox(0.32, 0.28, 0.16, 0xc49c7e, 0, -0.02, 0.18));
        head.add(mkBox(0.06, 0.06, 0.05, 0x1a1a1a, -0.09, 0.04, 0.27));
        head.add(mkBox(0.06, 0.06, 0.05, 0x1a1a1a, 0.09, 0.04, 0.27));
        g.add(head);
        for (const [lx, lz] of [[-0.22,0.34],[0.22,0.34],[-0.22,-0.34],[0.22,-0.34]]) {
            const leg = mkBox(0.20, 0.46, 0.20, 0xc49c7e, lx, 0.23, lz);
            g.add(leg); legs.push(leg);
        }
    } else if (type === 'pig') {
        g.add(mkBox(0.68, 0.52, 0.96, 0xf2a2a8, 0, 0.56, 0));
        head = new THREE.Group(); head.position.set(0, 0.68, 0.56);
        head.add(mkBox(0.46, 0.44, 0.44, 0xf5acb1, 0, 0, 0));
        head.add(mkBox(0.24, 0.16, 0.10, 0xe07e87, 0, -0.06, 0.24));
        head.add(mkBox(0.07, 0.07, 0.04, 0x1a1a1a, -0.14, 0.06, 0.22));
        head.add(mkBox(0.07, 0.07, 0.04, 0x1a1a1a, 0.14, 0.06, 0.22));
        g.add(head);
        for (const [lx, lz] of [[-0.20,0.30],[0.20,0.30],[-0.20,-0.30],[0.20,-0.30]]) {
            const leg = mkBox(0.18, 0.34, 0.18, 0xe69299, lx, 0.17, lz);
            g.add(leg); legs.push(leg);
        }
    } else if (type === 'cow') {
        g.add(mkBox(0.78, 0.64, 1.12, 0x5c4033, 0, 0.84, 0));
        g.add(mkBox(0.80, 0.26, 0.36, 0xe8e4dc, 0, 0.90, -0.12));
        head = new THREE.Group(); head.position.set(0, 1.02, 0.66);
        head.add(mkBox(0.46, 0.44, 0.42, 0x5c4033, 0, 0, 0));
        head.add(mkBox(0.08, 0.16, 0.08, 0xd8d2c5, -0.24, 0.24, 0));
        head.add(mkBox(0.08, 0.16, 0.08, 0xd8d2c5, 0.24, 0.24, 0));
        head.add(mkBox(0.32, 0.16, 0.10, 0xd9c2b4, 0, -0.10, 0.22));
        head.add(mkBox(0.07, 0.07, 0.04, 0x111111, -0.14, 0.05, 0.22));
        head.add(mkBox(0.07, 0.07, 0.04, 0x111111, 0.14, 0.05, 0.22));
        g.add(head);
        for (const [lx, lz] of [[-0.24,0.38],[0.24,0.38],[-0.24,-0.38],[0.24,-0.38]]) {
            const leg = mkBox(0.22, 0.54, 0.22, 0x4b3328, lx, 0.27, lz);
            g.add(leg); legs.push(leg);
        }
    } else if (type === 'wolf') {
        g.add(mkBox(0.48, 0.42, 0.78, 0xbababa, 0, 0.56, 0));
        collar = mkBox(0.50, 0.12, 0.18, 0xd92626, 0, 0.62, 0.34);
        collar.visible = false;
        g.add(collar);
        head = new THREE.Group(); head.position.set(0, 0.66, 0.46);
        head.add(mkBox(0.38, 0.36, 0.34, 0xcccccc, 0, 0, 0));
        head.add(mkBox(0.18, 0.16, 0.22, 0xc2c2c2, 0, -0.06, 0.22));
        head.add(mkBox(0.10, 0.12, 0.08, 0xa8a8a8, -0.14, 0.22, 0.02));
        head.add(mkBox(0.10, 0.12, 0.08, 0xa8a8a8, 0.14, 0.22, 0.02));
        head.add(mkBox(0.06, 0.06, 0.04, 0x1a1a1a, -0.10, 0.04, 0.18));
        head.add(mkBox(0.06, 0.06, 0.04, 0x1a1a1a, 0.10, 0.04, 0.18));
        head.add(mkBox(0.08, 0.06, 0.05, 0x1a1a1a, 0, -0.02, 0.32));
        g.add(head);
        tail = mkBox(0.12, 0.12, 0.44, 0xb0b0b0, 0, 0.64, -0.52);
        tail.rotation.x = 0.45;
        g.add(tail);
        for (const [lx, lz] of [[-0.14,0.26],[0.14,0.26],[-0.14,-0.26],[0.14,-0.26]]) {
            const leg = mkBox(0.14, 0.38, 0.14, 0xa8a8a8, lx, 0.19, lz);
            g.add(leg); legs.push(leg);
        }
    } else if (type === 'zombie') {
        g.add(mkBox(0.52, 0.72, 0.28, 0x2d8a8a, 0, 1.04, 0));
        head = new THREE.Group(); head.position.set(0, 1.62, 0);
        head.add(mkBox(0.46, 0.46, 0.46, 0x5d8f4e, 0, 0, 0));
        head.add(mkBox(0.09, 0.07, 0.04, 0x1a1a1a, -0.11, 0.04, 0.24));
        head.add(mkBox(0.09, 0.07, 0.04, 0x1a1a1a, 0.11, 0.04, 0.24));
        g.add(head);
        for (const ax of [-0.38, 0.38]) {
            const arm = mkBox(0.22, 0.64, 0.22, 0x5d8f4e, ax, 1.24, 0.24);
            arm.rotation.x = -Math.PI * 0.45;
            g.add(arm); arms.push(arm);
        }
        for (const lx of [-0.14, 0.14]) {
            const leg = mkBox(0.22, 0.68, 0.22, 0x3b4880, lx, 0.34, 0);
            g.add(leg); legs.push(leg);
        }
    } else if (type === 'skeleton') {
        g.add(mkBox(0.42, 0.66, 0.22, 0xd9d5cc, 0, 1.02, 0));
        g.add(mkBox(0.44, 0.08, 0.24, 0x3d3b37, 0, 1.12, 0));
        g.add(mkBox(0.44, 0.08, 0.24, 0x3d3b37, 0, 0.94, 0));
        head = new THREE.Group(); head.position.set(0, 1.58, 0);
        head.add(mkBox(0.44, 0.44, 0.44, 0xe6e2d8, 0, 0, 0));
        head.add(mkBox(0.10, 0.09, 0.04, 0x1a1a1a, -0.11, 0.02, 0.23));
        head.add(mkBox(0.10, 0.09, 0.04, 0x1a1a1a, 0.11, 0.02, 0.23));
        head.add(mkBox(0.22, 0.06, 0.04, 0x1a1a1a, 0, -0.12, 0.23));
        g.add(head);
        for (const ax of [-0.30, 0.30]) {
            const arm = mkBox(0.14, 0.62, 0.14, 0xd9d5cc, ax, 1.18, 0.22);
            arm.rotation.x = -Math.PI * 0.42;
            g.add(arm); arms.push(arm);
        }

        g.add(mkBox(0.06, 0.56, 0.14, 0x6b4722, 0.30, 1.18, 0.52));
        for (const lx of [-0.13, 0.13]) {
            const leg = mkBox(0.14, 0.68, 0.14, 0xd9d5cc, lx, 0.34, 0);
            g.add(leg); legs.push(leg);
        }
    } else if (type === 'creeper') {
        g.add(mkBox(0.48, 0.96, 0.30, 0x4db346, 0, 0.96, 0));
        head = new THREE.Group(); head.position.set(0, 1.66, 0);
        head.add(mkBox(0.48, 0.48, 0.48, 0x58c450, 0, 0, 0));
        head.add(mkBox(0.10, 0.10, 0.04, 0x111111, -0.11, 0.06, 0.25));
        head.add(mkBox(0.10, 0.10, 0.04, 0x111111, 0.11, 0.06, 0.25));
        head.add(mkBox(0.14, 0.18, 0.04, 0x111111, 0, -0.09, 0.25));
        head.add(mkBox(0.06, 0.14, 0.04, 0x111111, -0.10, -0.14, 0.25));
        head.add(mkBox(0.06, 0.14, 0.04, 0x111111, 0.10, -0.14, 0.25));
        g.add(head);
        for (const [lx, lz] of [[-0.18,0.16],[0.18,0.16],[-0.18,-0.16],[0.18,-0.16]]) {
            const leg = mkBox(0.22, 0.48, 0.22, 0x3b9635, lx, 0.24, lz);
            g.add(leg); legs.push(leg);
        }
    }

    return { group: g, legs, arms, head, collar, tail };
}

const MOB_STATS = {
    sheep:    { hp: 8,  speed: 1.5, hostile: false, radius: 0.45, height: 1.2, drops: [[ITEM.WOOL_WHITE, 1], [ITEM.RAW_MUTTON, 2]] },
    pig:      { hp: 10, speed: 1.7, hostile: false, radius: 0.45, height: 1.0, drops: [[ITEM.RAW_PORK, 2]] },
    cow:      { hp: 12, speed: 1.4, hostile: false, radius: 0.52, height: 1.35, drops: [[ITEM.RAW_BEEF, 2], [ITEM.LEATHER, 1]] },
    wolf:     { hp: 16, speed: 3.1, hostile: false, radius: 0.40, height: 0.95, drops: [] },
    zombie:   { hp: 20, speed: 2.3, hostile: true,  radius: 0.40, height: 1.85, damage: 3, drops: [[ITEM.ROTTEN_FLESH, 2]] },
    skeleton: { hp: 18, speed: 2.2, hostile: true,  radius: 0.38, height: 1.80, damage: 3, ranged: true, drops: [[ITEM.BONE, 2], [ITEM.ARROW, 2]] },
    creeper:  { hp: 18, speed: 2.0, hostile: true,  radius: 0.40, height: 1.78, damage: 8, explodes: true, drops: [[ITEM.GUNPOWDER, 2]] }
};

export class EntityManager {
    constructor(scene, world, callbacks = {}) {
        this.scene = scene;
        this.world = world;
        this.callbacks = callbacks;
        this.mobs = [];
        this.projectiles = [];
        this.spawnTimer = 0;
        this.caveSpawnTimer = 0;
    }

    clear() {
        for (const m of this.mobs) this.scene.remove(m.model.group);
        for (const p of this.projectiles) this.scene.remove(p.mesh);
        this.mobs = [];
        this.projectiles = [];
    }

    spawnInitialMobs() {
        this.clear();
        const passive = ['sheep', 'sheep', 'sheep', 'pig', 'pig', 'pig', 'cow', 'cow', 'wolf', 'wolf'];
        for (const type of passive) {
            const angle = Math.random() * Math.PI * 2;
            const dist = 7 + Math.random() * 20;
            const x = Math.round(Math.cos(angle) * dist);
            const z = Math.round(Math.sin(angle) * dist);
            const y = this.world.getSurfaceY(x, z);
            if (y > this.world.waterLevel) {
                this.spawnMob(type, x, y + 0.55, z);
            }
        }

        for (const type of ['skeleton', 'skeleton', 'zombie']) {
            const angle = Math.random() * Math.PI * 2;
            const dist = 16 + Math.random() * 14;
            const x = Math.round(Math.cos(angle) * dist);
            const z = Math.round(Math.sin(angle) * dist);
            const y = this.world.getSurfaceY(x, z);
            if (y > this.world.waterLevel) {
                this.spawnMob(type, x, y + 0.55, z);
            }
        }
    }

    spawnMob(type, x, y, z) {
        const stats = MOB_STATS[type];
        if (!stats) return null;
        const model = buildMobModel(type);
        model.group.position.set(x, y, z);
        this.scene.add(model.group);

        const mob = {
            type,
            stats,
            model,
            x, y, z,
            vx: 0, vy: 0, vz: 0,
            yaw: Math.random() * Math.PI * 2,
            hp: stats.hp,
            maxHp: stats.hp,
            grounded: false,
            walkPhase: Math.random() * 6,
            wanderTimer: 1 + Math.random() * 3,
            attackCooldown: 0,
            hitFlash: 0,
            tamed: false,
            sitting: false,
            fuse: 0,
            dead: false
        };
        this.mobs.push(mob);
        return mob;
    }

    findTargetedMob(origin, dir, maxDist = 4.6) {
        let best = null;
        let bestDist = maxDist;
        for (const m of this.mobs) {
            if (m.dead) continue;
            const cx = m.x;
            const cy = m.y + m.stats.height * 0.55;
            const cz = m.z;
            const dx = cx - origin.x;
            const dy = cy - origin.y;
            const dz = cz - origin.z;
            const dist = Math.hypot(dx, dy, dz);
            if (dist > bestDist) continue;
            const proj = dx * dir.x + dy * dir.y + dz * dir.z;
            if (proj <= 0) continue;
            const perpSq = dist * dist - proj * proj;
            const hitRad = m.stats.radius + 0.32;
            if (perpSq <= hitRad * hitRad && dist < bestDist) {
                bestDist = dist;
                best = m;
            }
        }
        return best;
    }

    damageMob(mob, amount, knockX = 0, knockZ = 0, knockPower = 1.0) {
        if (!mob || mob.dead) return;
        mob.hp -= amount;
        mob.hitFlash = 0.18;
        if (knockPower > 0) {
            mob.vx = knockX * 8.6 * knockPower;
            mob.vz = knockZ * 8.6 * knockPower;
            mob.vy = Math.max(mob.vy, 5.2 + Math.min(2.0, knockPower * 0.9));
            mob.grounded = false;
            mob.knockTimer = 0.24;
        }

        this.world.spawnBurst(mob.x, mob.y + mob.stats.height * 0.5, mob.z, 0xd92626, 6);
        this.modelFlash(mob, true);

        if (mob.hp <= 0) {
            mob.dead = true;
            this.scene.remove(mob.model.group);
            for (const [id, count] of mob.stats.drops) {
                this.world.spawnDrop(mob.x, mob.y + 0.5, mob.z, id, count);
            }
            if (this.callbacks.onMobKill) this.callbacks.onMobKill(mob.type);
        }
    }

    tameWolf(mob) {
        if (mob.type !== 'wolf') return false;
        if (!mob.tamed) {
            mob.tamed = true;
            mob.sitting = false;
            mob.hp = 24;
            mob.maxHp = 24;
            if (mob.model.collar) mob.model.collar.visible = true;
            this.world.spawnBurst(mob.x, mob.y + 0.9, mob.z, 0xff4d6d, 10);
            if (this.callbacks.onTame) this.callbacks.onTame(mob);
            return true;
        }
        mob.sitting = !mob.sitting;
        if (this.callbacks.onToast) this.callbacks.onToast(mob.sitting ? 'Sitting' : 'Following', 'Companion', ITEM.BONE);
        return false;
    }

    modelFlash(mob, red) {
        mob.model.group.traverse((child) => {
            if (child.isMesh && child.material && child.material.emissive) {
                child.material.emissive.setHex(red ? 0xaa1111 : 0x000000);
            }
        });
    }

    update(delta, player, isNight) {

        this.spawnTimer += delta;
        if (this.spawnTimer > 6.5 && this.mobs.length < 24) {
            this.spawnTimer = 0;
            const angle = Math.random() * Math.PI * 2;
            const dist = 16 + Math.random() * 18;
            const x = Math.round(player.position.x + Math.cos(angle) * dist);
            const z = Math.round(player.position.z + Math.sin(angle) * dist);
            const y = this.world.getSurfaceY(x, z);
            if (y > this.world.waterLevel) {
                const pool = isNight
                    ? ['zombie', 'skeleton', 'creeper', 'zombie', 'skeleton']
                    : ['sheep', 'pig', 'cow', 'wolf'];
                this.spawnMob(pool[Math.floor(Math.random() * pool.length)], x, y + 0.55, z);
            }
        }

        this.caveSpawnTimer += delta;
        if (this.world.deepCavesUnlocked && this.caveSpawnTimer > 5.0 && this.mobs.length < 30) {
            this.caveSpawnTimer = 0;
            const spot = this.world.findCaveSpawnSpot(player.position.x, player.position.z);
            if (spot) {
                const hostiles = ['zombie', 'skeleton', 'creeper'];
                this.spawnMob(hostiles[Math.floor(Math.random() * hostiles.length)], spot.x, spot.y, spot.z);
            }
        }

        for (let i = this.projectiles.length - 1; i >= 0; i--) {
            const pr = this.projectiles[i];
            pr.life -= delta;
            pr.vy -= (pr.fromPlayer ? 12.0 : 10.0) * delta;
            pr.mesh.position.x += pr.vx * delta;
            pr.mesh.position.y += pr.vy * delta;
            pr.mesh.position.z += pr.vz * delta;
            pr.mesh.lookAt(
                pr.mesh.position.x + pr.vx,
                pr.mesh.position.y + pr.vy,
                pr.mesh.position.z + pr.vz
            );

            if (pr.fromPlayer) {
                let hit = false;
                for (const m of this.mobs) {
                    if (m.dead) continue;
                    const dx = pr.mesh.position.x - m.x;
                    const dy = pr.mesh.position.y - (m.y + m.stats.height * 0.55);
                    const dz = pr.mesh.position.z - m.z;
                    const r = m.stats.radius + 0.34;
                    if (Math.hypot(dx, dz) < r && Math.abs(dy) < m.stats.height * 0.62 + 0.18) {
                        const aLen = Math.max(0.01, Math.hypot(pr.vx, pr.vz));
                        this.damageMob(m, pr.damage || 4, pr.vx / aLen, pr.vz / aLen, pr.knockPower || 1.0);
                        this.world.spawnBurst(pr.mesh.position.x, pr.mesh.position.y, pr.mesh.position.z, 0xffe6a3, 5);
                        hit = true;
                        break;
                    }
                }
                if (hit) {
                    this.scene.remove(pr.mesh);
                    this.projectiles.splice(i, 1);
                    continue;
                }
            } else {
                const distP = Math.hypot(
                    pr.mesh.position.x - player.position.x,
                    pr.mesh.position.y - (player.position.y + 1.0),
                    pr.mesh.position.z - player.position.z
                );
                if (distP < 0.72) {
                    const aLen = Math.max(0.01, Math.hypot(pr.vx, pr.vz));
                    player.takeDamage(2, false, {
                        x: (pr.vx / aLen) * 6.4,
                        y: 3.8,
                        z: (pr.vz / aLen) * 6.4
                    });
                    this.scene.remove(pr.mesh);
                    this.projectiles.splice(i, 1);
                    continue;
                }
            }

            if (this.world.isSolid(pr.mesh.position.x, pr.mesh.position.y, pr.mesh.position.z) || pr.life <= 0) {
                this.scene.remove(pr.mesh);
                this.projectiles.splice(i, 1);
            }
        }

        for (let i = this.mobs.length - 1; i >= 0; i--) {
            const m = this.mobs[i];
            if (m.dead) { this.mobs.splice(i, 1); continue; }

            if (m.hitFlash > 0) {
                m.hitFlash -= delta;
                if (m.hitFlash <= 0) this.modelFlash(m, false);
            }
            m.attackCooldown = Math.max(0, m.attackCooldown - delta);

            const dxP = player.position.x - m.x;
            const dyP = player.position.y - m.y;
            const dzP = player.position.z - m.z;
            const distP = Math.hypot(dxP, dyP, dzP);

            if (distP > 64 && !m.tamed) {
                this.scene.remove(m.model.group);
                this.mobs.splice(i, 1);
                continue;
            }

            let moveX = 0, moveZ = 0;
            let wantSpeed = 0;

            if (m.tamed) {

                let targetHostile = null;
                let bestD = 11;
                for (const other of this.mobs) {
                    if (other.dead || !other.stats.hostile) continue;
                    const d = Math.hypot(other.x - m.x, other.y - m.y, other.z - m.z);
                    if (d < bestD) { bestD = d; targetHostile = other; }
                }
                if (targetHostile && !m.sitting) {
                    const tx = targetHostile.x - m.x;
                    const tz = targetHostile.z - m.z;
                    const d = Math.max(0.01, Math.hypot(tx, tz));
                    moveX = tx / d; moveZ = tz / d;
                    m.yaw = Math.atan2(moveX, moveZ);
                    wantSpeed = m.stats.speed * 1.15;
                    if (d < 1.35 && m.attackCooldown <= 0) {
                        this.damageMob(targetHostile, 5, moveX, moveZ, 0.85);
                        m.attackCooldown = 0.75;
                    }
                } else if (!m.sitting && distP > 3.2) {
                    const d = Math.max(0.01, Math.hypot(dxP, dzP));
                    moveX = dxP / d; moveZ = dzP / d;
                    m.yaw = Math.atan2(moveX, moveZ);
                    wantSpeed = distP > 9 ? m.stats.speed * 1.35 : m.stats.speed;
                }
            } else if (m.stats.hostile && distP < 18 && !player.isDead) {
                const d = Math.max(0.01, Math.hypot(dxP, dzP));
                moveX = dxP / d; moveZ = dzP / d;
                m.yaw = Math.atan2(moveX, moveZ);

                if (m.stats.ranged) {
                    if (distP > 6.5) wantSpeed = m.stats.speed;
                    if (distP < 14 && m.attackCooldown <= 0) {
                        this._shootArrow(m, player);
                        m.attackCooldown = 2.4;
                    }
                } else if (m.stats.explodes) {
                    if (distP < 2.8) {
                        m.fuse += delta;
                        const flash = Math.floor(m.fuse * 10) % 2 === 0;
                        m.model.group.traverse((c) => {
                            if (c.isMesh && c.material.emissive) c.material.emissive.setHex(flash ? 0xcccccc : 0x000000);
                        });
                        if (m.fuse >= 1.3) {
                            this._explodeCreeper(m, player);
                            continue;
                        }
                    } else {
                        m.fuse = Math.max(0, m.fuse - delta * 1.5);
                        wantSpeed = m.stats.speed;
                    }
                } else {
                    wantSpeed = m.stats.speed;
                    if (distP < 1.35 && Math.abs(dyP) < 1.6 && m.attackCooldown <= 0) {
                        player.takeDamage(m.stats.damage, false, {
                            x: moveX * 7.8,
                            y: 4.9,
                            z: moveZ * 7.8
                        });
                        m.attackCooldown = 1.05;
                    }
                }
            } else {
                m.wanderTimer -= delta;
                if (m.wanderTimer <= 0) {
                    m.wanderTimer = 2 + Math.random() * 4;
                    if (Math.random() < 0.65) {
                        m.yaw = Math.random() * Math.PI * 2;
                        m.wandering = true;
                    } else {
                        m.wandering = false;
                    }
                }
                if (m.wandering) {
                    moveX = Math.sin(m.yaw);
                    moveZ = Math.cos(m.yaw);
                    wantSpeed = m.stats.speed * 0.65;
                }
            }

            if (m.knockTimer > 0) {
                m.knockTimer = Math.max(0, m.knockTimer - delta);
                m.vx *= Math.exp(-2.2 * delta);
                m.vz *= Math.exp(-2.2 * delta);
            } else {
                m.vx += (moveX * wantSpeed - m.vx) * Math.min(1, 8 * delta);
                m.vz += (moveZ * wantSpeed - m.vz) * Math.min(1, 8 * delta);
            }

            const inWater = this.world.isWater(m.x, m.y + 0.4, m.z);
            if (inWater) {
                m.vy = Math.min(2.2, m.vy + 12 * delta);
            } else {
                m.vy = Math.max(-28, m.vy - 24 * delta);
            }

            if (this.world.isLava(m.x, m.y + 0.3, m.z)) {
                this.damageMob(m, 4 * delta, 0, 0, 0);
            }

            const nx = m.x + m.vx * delta;
            const nz = m.z + m.vz * delta;
            const blocked = this.world.isSolid(nx, m.y + 0.45, m.z) || this.world.isSolid(m.x, m.y + 0.45, nz);
            if (blocked && m.grounded && !this.world.isSolid(nx, m.y + 1.45, nz)) {
                m.vy = 7.4;
                m.grounded = false;
            }
            if (!this.world.isSolid(nx, m.y + 0.55, m.z)) m.x = nx; else m.vx = 0;
            if (!this.world.isSolid(m.x, m.y + 0.55, nz)) m.z = nz; else m.vz = 0;

            const ny = m.y + m.vy * delta;
            if (m.vy <= 0 && this.world.isSolid(m.x, ny, m.z)) {
                m.y = Math.round(ny) + 0.5;
                m.vy = 0;
                m.grounded = true;
            } else if (m.vy > 0 && this.world.isSolid(m.x, ny + m.stats.height, m.z)) {
                m.vy = 0;
            } else {
                m.y = ny;
                m.grounded = false;
            }

            if (m.y < this.world.minY - 6) {
                m.dead = true;
                this.scene.remove(m.model.group);
                this.mobs.splice(i, 1);
                continue;
            }

            const speed = Math.hypot(m.vx, m.vz);
            if (speed > 0.2) {
                m.walkPhase += speed * delta * 2.8;
                const swing = Math.sin(m.walkPhase) * 0.55;
                m.model.legs.forEach((leg, idx) => { leg.rotation.x = idx % 2 === 0 ? swing : -swing; });
            } else {
                m.model.legs.forEach((leg) => { leg.rotation.x *= 0.85; });
            }
            if (m.model.tail && m.tamed) {
                m.model.tail.rotation.y = Math.sin(performance.now() * 0.01) * 0.35;
            }

            m.model.group.position.set(m.x, m.y + (m.sitting ? -0.14 : 0), m.z);
            m.model.group.rotation.y = m.yaw;
        }
    }

    _shootArrow(mob, player) {
        const mesh = new THREE.Mesh(
            new THREE.BoxGeometry(0.08, 0.08, 0.52),
            new THREE.MeshBasicMaterial({ color: 0xe6d8b5 })
        );
        mesh.position.set(mob.x, mob.y + 1.3, mob.z);
        const dx = player.position.x - mob.x;
        const dy = (player.position.y + 1.1) - (mob.y + 1.3);
        const dz = player.position.z - mob.z;
        const d = Math.max(0.1, Math.hypot(dx, dy, dz));
        const spd = 14;
        mesh.lookAt(player.position.x, player.position.y + 1.1, player.position.z);
        this.scene.add(mesh);
        this.projectiles.push({ mesh, vx: (dx / d) * spd, vy: (dy / d) * spd + 1.6, vz: (dz / d) * spd, life: 3.0, fromPlayer: false });
    }

    spawnPlayerArrow(origin, dir, power = 1.0) {
        const clamped = Math.max(0.2, Math.min(1.0, power));
        const arrowGroup = new THREE.Group();
        const shaft = new THREE.Mesh(
            new THREE.BoxGeometry(0.06, 0.06, 0.62),
            new THREE.MeshBasicMaterial({ color: 0x9b7042 })
        );
        const tip = new THREE.Mesh(
            new THREE.BoxGeometry(0.09, 0.09, 0.14),
            new THREE.MeshBasicMaterial({ color: 0xd9e0e6 })
        );
        tip.position.z = 0.34;
        const fletch = new THREE.Mesh(
            new THREE.BoxGeometry(0.14, 0.14, 0.12),
            new THREE.MeshBasicMaterial({ color: 0xf4f4f4 })
        );
        fletch.position.z = -0.28;
        arrowGroup.add(shaft, tip, fletch);
        arrowGroup.position.set(
            origin.x + dir.x * 0.6,
            origin.y + dir.y * 0.6 - 0.08,
            origin.z + dir.z * 0.6
        );
        const spd = 11 + clamped * 20;
        arrowGroup.lookAt(
            arrowGroup.position.x + dir.x,
            arrowGroup.position.y + dir.y,
            arrowGroup.position.z + dir.z
        );
        this.scene.add(arrowGroup);
        this.projectiles.push({
            mesh: arrowGroup,
            vx: dir.x * spd,
            vy: dir.y * spd + 1.0,
            vz: dir.z * spd,
            life: 4.0,
            fromPlayer: true,
            damage: Math.max(2, Math.round(2 + clamped * 7)),
            knockPower: 0.75 + clamped * 0.9
        });
    }

    _explodeCreeper(mob, player) {
        mob.dead = true;
        this.scene.remove(mob.model.group);
        this.world.spawnBurst(mob.x, mob.y + 1.0, mob.z, 0xffaa33, 24);
        this.world.spawnBurst(mob.x, mob.y + 1.0, mob.z, 0xeeeeee, 14);
        const dx = player.position.x - mob.x;
        const dy = player.position.y - mob.y;
        const dz = player.position.z - mob.z;
        const d = Math.hypot(dx, dy, dz);
        if (d < 4.5) {
            const falloff = Math.max(0.25, 1 - d / 4.5);
            const hLen = Math.max(0.01, Math.hypot(dx, dz));
            player.takeDamage(Math.max(2, Math.round(falloff * mob.stats.damage)), false, {
                x: (dx / hLen) * 14 * falloff,
                y: 7.4 * falloff,
                z: (dz / hLen) * 14 * falloff
            });
        }
        for (const other of this.mobs) {
            if (other.dead || other === mob) continue;
            const odx = other.x - mob.x;
            const odz = other.z - mob.z;
            const od = Math.hypot(odx, other.y - mob.y, odz);
            if (od < 4.5) {
                const len = Math.max(0.01, Math.hypot(odx, odz));
                this.damageMob(other, Math.round((1 - od / 4.5) * 6), odx / len, odz / len, 1.4);
            }
        }
        const rx = Math.round(mob.x), ry = Math.round(mob.y + 0.5), rz = Math.round(mob.z);
        for (let dx2 = -1; dx2 <= 1; dx2++) for (let dy2 = -1; dy2 <= 1; dy2++) for (let dz2 = -1; dz2 <= 1; dz2++) {
            const id = this.world.getBlock(rx + dx2, ry + dy2, rz + dz2);
            if (id !== BLOCK.AIR && id !== BLOCK.BEDROCK && id !== BLOCK.WATER && id !== BLOCK.LAVA) {
                this.world.breakBlock(rx + dx2, ry + dy2, rz + dz2, Math.random() < 0.4);
            }
        }
        if (this.callbacks.onExplosion) this.callbacks.onExplosion();
    }
}
