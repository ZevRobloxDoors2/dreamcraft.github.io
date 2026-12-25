import * as THREE from 'three';

const _forward = new THREE.Vector3();
const _right = new THREE.Vector3();
const _wishDir = new THREE.Vector3();
const _up = new THREE.Vector3(0, 1, 0);

export class Player {
    constructor(camera, world, callbacks = {}) {
        this.camera = camera;
        this.world = world;
        this.callbacks = callbacks;

        this.radius = 0.30;
        this.standHeight = 1.80;
        this.crouchHeight = 1.45;
        this.standEyeHeight = 1.62;
        this.crouchEyeHeight = 1.28;
        this.currentEyeHeight = this.standEyeHeight;
        this.height = this.standHeight;

        this.position = new THREE.Vector3(0, 10, 0);
        this.velocity = new THREE.Vector3(0, 0, 0);

        this.walkSpeed = 4.6;
        this.sprintSpeed = 6.9;
        this.crouchSpeed = 2.0;
        this.swimSpeed = 3.1;
        this.gravity = 28.0;
        this.waterGravity = 6.5;
        this.jumpSpeed = 9.0;
        this.swimUpSpeed = 4.2;
        this.terminalVelocity = -42.0;
        this.fixedDt = 1 / 120;
        this.accumulator = 0;

        this.grounded = false;
        this.isSprinting = false;
        this.inWater = false;
        this.headInWater = false;
        this.inLava = false;
        this.coyoteTimer = 0;
        this.jumpBufferTimer = 0;
        this.fallStartY = null;
        this.stepDistance = 0;
        this.bobPhase = 0;
        this.bobAmount = 0;
        this.damageShake = 0;

        this.maxHealth = 20;
        this.health = 20;
        this.maxHunger = 20;
        this.hunger = 20;
        this.exhaustion = 0;
        this.regenTimer = 0;
        this.starveTimer = 0;

        this.maxAir = 10;
        this.air = 10;
        this.drownTimer = 0;
        this.lavaTimer = 0;
        this.armorDefense = 0;

        this.isDead = false;
        this.invulnTimer = 0;

        this.keys = {
            forward: false, backward: false, left: false, right: false,
            jump: false, crouch: false, sprint: false,
            turnLeft: false, turnRight: false, turnUp: false, turnDown: false
        };
        this.lastWPressTime = 0;
        this.doubleTapSprint = false;
        this.enabled = false;
        this.baseFov = 75;
        this.currentFov = 75;
        this.yaw = 0;
        this.pitch = 0;

        this.healthBar = document.getElementById('healthBar');
        this.armorBar = document.getElementById('armorBar');
        this.hungerBar = document.getElementById('hungerBar');
        this.bubbleBar = document.getElementById('bubbleBar');
        this.damageOverlay = document.getElementById('damageFlash');
        this.setupInputs();
        this.updateStatusUI();
    }

    spawn() {
        const groundY = this.world.getSurfaceY(0, 0);
        this.position.set(0, groundY + 0.55, 0);
        this.velocity.set(0, 0, 0);
        this.grounded = false;
        this.inWater = false;
        this.headInWater = false;
        this.inLava = false;
        this.fallStartY = this.position.y;
        this.health = this.maxHealth;
        this.hunger = this.maxHunger;
        this.exhaustion = 0;
        this.air = this.maxAir;
        this.drownTimer = 0;
        this.starveTimer = 0;
        this.regenTimer = 0;
        this.lavaTimer = 0;
        this.isDead = false;
        this.invulnTimer = 0.5;
        this.currentEyeHeight = this.standEyeHeight;
        this.yaw = 0;
        this.pitch = -0.05;
        this.syncCamera();
        this.updateStatusUI();
    }

    resetInputs() {
        for (const k of Object.keys(this.keys)) this.keys[k] = false;
        this.doubleTapSprint = false;
        this.jumpBufferTimer = 0;
    }

    setupInputs() {
        document.addEventListener('keydown', (e) => {
            if (!this.enabled || this.isDead) return;
            switch (e.code) {
                case 'KeyW':
                    if (!this.keys.forward) {
                        const now = performance.now();
                        if (now - this.lastWPressTime < 280) this.doubleTapSprint = true;
                        this.lastWPressTime = now;
                    }
                    this.keys.forward = true;
                    break;
                case 'KeyS': this.keys.backward = true; break;
                case 'KeyA': this.keys.left = true; break;
                case 'KeyD': this.keys.right = true; break;
                case 'ShiftLeft':
                case 'ShiftRight': this.keys.crouch = true; break;
                case 'ControlLeft':
                case 'ControlRight':
                case 'KeyR': this.keys.sprint = true; break;
                case 'Space':
                    e.preventDefault();
                    if (!this.keys.jump) this.jumpBufferTimer = 0.14;
                    this.keys.jump = true;
                    break;
                case 'ArrowLeft': this.keys.turnLeft = true; break;
                case 'ArrowRight': this.keys.turnRight = true; break;
                case 'ArrowUp': this.keys.turnUp = true; break;
                case 'ArrowDown': this.keys.turnDown = true; break;
            }
        });

        document.addEventListener('keyup', (e) => {
            switch (e.code) {
                case 'KeyW': this.keys.forward = false; this.doubleTapSprint = false; break;
                case 'KeyS': this.keys.backward = false; break;
                case 'KeyA': this.keys.left = false; break;
                case 'KeyD': this.keys.right = false; break;
                case 'ShiftLeft':
                case 'ShiftRight': this.keys.crouch = false; break;
                case 'ControlLeft':
                case 'ControlRight':
                case 'KeyR': this.keys.sprint = false; break;
                case 'Space': this.keys.jump = false; break;
                case 'ArrowLeft': this.keys.turnLeft = false; break;
                case 'ArrowRight': this.keys.turnRight = false; break;
                case 'ArrowUp': this.keys.turnUp = false; break;
                case 'ArrowDown': this.keys.turnDown = false; break;
            }
        });
    }

    applyLookDelta(dx, dy, sensitivity = 0.0022) {
        this.yaw -= dx * sensitivity;
        this.pitch = Math.max(-Math.PI / 2 + 0.02, Math.min(Math.PI / 2 - 0.02, this.pitch - dy * sensitivity));
    }

    addExhaustion(amount) {
        this.exhaustion += amount;
        while (this.exhaustion >= 4.0) {
            this.exhaustion -= 4.0;
            if (this.hunger > 0) {
                this.hunger = Math.max(0, this.hunger - 1);
                this.updateStatusUI();
            }
        }
    }

    eat(foodPoints) {
        if (this.hunger >= this.maxHunger) return false;
        this.hunger = Math.min(this.maxHunger, this.hunger + foodPoints);
        this.updateStatusUI();
        return true;
    }

    setArmorDefense(val) {
        this.armorDefense = Math.max(0, Math.min(20, Math.round(val || 0)));
        this.updateStatusUI();
    }

    getAABB(pos = this.position, h = this.height) {
        return {
            minX: pos.x - this.radius, maxX: pos.x + this.radius,
            minY: pos.y,               maxY: pos.y + h,
            minZ: pos.z - this.radius, maxZ: pos.z + this.radius
        };
    }

    collidesAt(x, y, z, h = this.height) {
        const minX = Math.round(x - this.radius), maxX = Math.round(x + this.radius);
        const minY = Math.round(y + 0.001), maxY = Math.round(y + h - 0.001);
        const minZ = Math.round(z - this.radius), maxZ = Math.round(z + this.radius);
        for (let bx = minX; bx <= maxX; bx++) {
            for (let by = minY; by <= maxY; by++) {
                for (let bz = minZ; bz <= maxZ; bz++) {
                    if (this.world.isSolid(bx, by, bz) &&
                        x + this.radius > bx - 0.5 && x - this.radius < bx + 0.5 &&
                        y + h > by - 0.5 && y < by + 0.5 &&
                        z + this.radius > bz - 0.5 && z - this.radius < bz + 0.5) {
                        return true;
                    }
                }
            }
        }
        return false;
    }

    getCollidingYBounds(x, y, z, h = this.height) {
        const minX = Math.round(x - this.radius), maxX = Math.round(x + this.radius);
        const minY = Math.round(y + 0.001), maxY = Math.round(y + h - 0.001);
        const minZ = Math.round(z - this.radius), maxZ = Math.round(z + this.radius);
        let highestTop = -Infinity, lowestBottom = Infinity, hit = false;
        for (let bx = minX; bx <= maxX; bx++) {
            for (let by = minY; by <= maxY; by++) {
                for (let bz = minZ; bz <= maxZ; bz++) {
                    if (this.world.isSolid(bx, by, bz) &&
                        x + this.radius > bx - 0.5 && x - this.radius < bx + 0.5 &&
                        y + h > by - 0.5 && y < by + 0.5 &&
                        z + this.radius > bz - 0.5 && z - this.radius < bz + 0.5) {
                        hit = true;
                        if (by + 0.5 > highestTop) highestTop = by + 0.5;
                        if (by - 0.5 < lowestBottom) lowestBottom = by - 0.5;
                    }
                }
            }
        }
        return hit ? { highestTop, lowestBottom } : null;
    }

    intersectsBlock(bx, by, bz) {
        const a = this.getAABB();
        return a.maxX > bx - 0.5 && a.minX < bx + 0.5 &&
               a.maxY > by - 0.5 && a.minY < by + 0.5 &&
               a.maxZ > bz - 0.5 && a.minZ < bz + 0.5;
    }

    hasSupportAt(x, y, z) {
        return this.collidesAt(x, y - 0.08, z, 0.2);
    }

    updateStatusUI() {

        if (this.armorBar) {
            if (this.armorDefense > 0 && this.world.armors) {
                this.armorBar.style.display = 'flex';
                this.armorBar.innerHTML = '';
                const armors = this.world.armors;
                const clamped = Math.min(20, Math.round(this.armorDefense));
                for (let i = 0; i < 10; i++) {
                    const el = document.createElement('div');
                    el.className = 'armor-icon';
                    const t = i * 2;
                    el.style.backgroundImage = `url(${clamped >= t + 2 ? armors.full : (clamped === t + 1 ? armors.half : armors.empty)})`;
                    this.armorBar.appendChild(el);
                }
            } else {
                this.armorBar.style.display = 'none';
            }
        }

        if (this.healthBar) {
            this.healthBar.innerHTML = '';
            const hearts = this.world.hearts;
            this.healthBar.classList.toggle('low-health', this.health <= 4);
            for (let i = 0; i < 10; i++) {
                const el = document.createElement('div');
                el.className = 'heart';
                const t = i * 2;
                el.style.backgroundImage = `url(${this.health >= t + 2 ? hearts.full : (this.health === t + 1 ? hearts.half : hearts.empty)})`;
                this.healthBar.appendChild(el);
            }
        }

        if (this.hungerBar) {
            this.hungerBar.innerHTML = '';
            const hungers = this.world.hungers;
            this.hungerBar.classList.toggle('low-hunger', this.hunger <= 4);
            for (let i = 9; i >= 0; i--) {
                const el = document.createElement('div');
                el.className = 'drumstick';
                const t = i * 2;
                el.style.backgroundImage = `url(${this.hunger >= t + 2 ? hungers.full : (this.hunger === t + 1 ? hungers.half : hungers.empty)})`;
                this.hungerBar.appendChild(el);
            }
        }

        if (this.bubbleBar) {
            if (this.headInWater || this.air < this.maxAir) {
                this.bubbleBar.style.display = 'flex';
                this.bubbleBar.innerHTML = '';
                const b = this.world.bubbles;
                const fullCount = Math.ceil(this.air);
                for (let i = 0; i < this.maxAir; i++) {
                    const el = document.createElement('div');
                    el.className = 'bubble';
                    el.style.backgroundImage = `url(${i < fullCount ? b.full : b.empty})`;
                    this.bubbleBar.appendChild(el);
                }
            } else {
                this.bubbleBar.style.display = 'none';
            }
        }
    }

    applyKnockback(kx, ky, kz) {
        this.velocity.x += kx;
        this.velocity.z += kz;
        if (ky > 0) {
            this.velocity.y = Math.max(this.velocity.y, ky);
            this.grounded = false;
            this.coyoteTimer = 0;
        }
    }

    takeDamage(amount, ignoreArmor = false, knockback = null) {
        if (this.isDead || this.invulnTimer > 0 || amount <= 0) return;
        const mitigated = ignoreArmor
            ? amount
            : Math.max(1, Math.round(amount * (1 - Math.min(0.75, this.armorDefense * 0.04))));
        this.health = Math.max(0, this.health - mitigated);
        this.invulnTimer = 0.28;
        this.damageShake = 0.26;
        if (knockback) {
            this.applyKnockback(knockback.x || 0, knockback.y || 0, knockback.z || 0);
        }
        this.updateStatusUI();

        if (this.damageOverlay) {
            this.damageOverlay.classList.remove('active');
            void this.damageOverlay.offsetWidth;
            this.damageOverlay.classList.add('active');
        }
        if (this.callbacks.onDamage) this.callbacks.onDamage(mitigated);
        if (this.health <= 0) {
            this.isDead = true;
            this.resetInputs();
            if (this.callbacks.onDeath) this.callbacks.onDeath();
        }
    }

    _updateVitals(dt) {

        if (this.headInWater) {
            const prevInt = Math.ceil(this.air);
            this.air = Math.max(0, this.air - dt * 1.0);
            if (Math.ceil(this.air) < prevInt && this.callbacks.onBubblePop) {
                this.callbacks.onBubblePop();
            }
            if (this.air <= 0) {
                this.drownTimer += dt;
                if (this.drownTimer >= 1.0) {
                    this.drownTimer = 0;
                    this.takeDamage(2, true);
                }
            }
            this.updateStatusUI();
        } else if (this.air < this.maxAir) {
            this.air = this.maxAir;
            this.drownTimer = 0;
            this.updateStatusUI();
        }

        if (this.inLava) {
            this.lavaTimer += dt;
            if (this.lavaTimer >= 0.6) {
                this.lavaTimer = 0;
                this.takeDamage(3, false);
            }
        } else {
            this.lavaTimer = 0;
        }

        if (this.hunger >= 18 && this.health < this.maxHealth) {
            this.regenTimer += dt;
            if (this.regenTimer >= 3.5) {
                this.regenTimer = 0;
                this.health = Math.min(this.maxHealth, this.health + 1);
                this.addExhaustion(0.8);
                this.updateStatusUI();
            }
        } else {
            this.regenTimer = 0;
        }

        if (this.hunger <= 0) {
            this.starveTimer += dt;
            if (this.starveTimer >= 4.0) {
                this.starveTimer = 0;
                this.takeDamage(1, true);
            }
        } else {
            this.starveTimer = 0;
        }
    }

    _physicsStep(dt) {
        const feetWater = this.world.isWater(this.position.x, this.position.y + 0.25, this.position.z);
        const bodyWater = this.world.isWater(this.position.x, this.position.y + 0.9, this.position.z);
        this.inWater = feetWater || bodyWater;
        this.headInWater = this.world.isWater(this.position.x, this.position.y + this.currentEyeHeight, this.position.z);
        this.inLava = this.world.isLava(this.position.x, this.position.y + 0.35, this.position.z) ||
                      this.world.isLava(this.position.x, this.position.y + 1.0, this.position.z);

        const wantsCrouch = this.keys.crouch && !this.inWater;
        const targetHeight = wantsCrouch ? this.crouchHeight : this.standHeight;
        if (targetHeight > this.height) {
            if (!this.collidesAt(this.position.x, this.position.y, this.position.z, targetHeight)) this.height = targetHeight;
        } else { this.height = targetHeight; }
        const isCrouching = this.height < this.standHeight - 0.1;

        _forward.set(-Math.sin(this.yaw), 0, -Math.cos(this.yaw));
        _right.crossVectors(_forward, _up).normalize();
        _wishDir.set(0, 0, 0);
        if (this.keys.forward) _wishDir.add(_forward);
        if (this.keys.backward) _wishDir.sub(_forward);
        if (this.keys.right) _wishDir.add(_right);
        if (this.keys.left) _wishDir.sub(_right);
        const moving = _wishDir.lengthSq() > 0;
        if (moving) _wishDir.normalize();

        const canSprint = this.hunger > 6;
        const isSprinting = canSprint && (this.keys.sprint || this.doubleTapSprint) && this.keys.forward && !isCrouching && !this.inWater;
        this.isSprinting = isSprinting && moving;
        let maxSpeed = this.walkSpeed;
        if (this.inWater || this.inLava) maxSpeed = this.swimSpeed;
        else if (isCrouching) maxSpeed = this.crouchSpeed;
        else if (isSprinting) maxSpeed = this.sprintSpeed;

        const accel = (this.inWater || this.inLava) ? 14 : (this.grounded ? 54 : 18);
        const friction = (this.inWater || this.inLava) ? 6.5 : (this.grounded ? 14 : 2.2);

        if (moving) {
            this.velocity.x += (_wishDir.x * maxSpeed - this.velocity.x) * Math.min(1, accel * dt);
            this.velocity.z += (_wishDir.z * maxSpeed - this.velocity.z) * Math.min(1, accel * dt);
            this.addExhaustion((isSprinting ? 0.16 : 0.04) * dt);
        } else {
            const damping = Math.exp(-friction * dt);
            this.velocity.x *= damping;
            this.velocity.z *= damping;
            if (Math.abs(this.velocity.x) < 0.01) this.velocity.x = 0;
            if (Math.abs(this.velocity.z) < 0.01) this.velocity.z = 0;
        }

        if (this.grounded) this.coyoteTimer = 0.12;
        else this.coyoteTimer = Math.max(0, this.coyoteTimer - dt);
        this.jumpBufferTimer = Math.max(0, this.jumpBufferTimer - dt);

        if (this.inWater || this.inLava) {
            this.fallStartY = null;
            if (this.keys.jump) this.velocity.y += (this.swimUpSpeed - this.velocity.y) * Math.min(1, 10 * dt);
            else { this.velocity.y -= this.waterGravity * dt; this.velocity.y = Math.max(-3.8, this.velocity.y); }
            this.grounded = false;
        } else {
            if (this.jumpBufferTimer > 0 && this.coyoteTimer > 0) {
                this.velocity.y = this.jumpSpeed;
                this.grounded = false;
                this.coyoteTimer = 0;
                this.jumpBufferTimer = 0;
                this.fallStartY = this.position.y;
                this.addExhaustion(isSprinting ? 0.25 : 0.08);
                if (this.callbacks.onJump) this.callbacks.onJump();
            }
            this.velocity.y = Math.max(this.terminalVelocity, this.velocity.y - this.gravity * dt);
        }

        if (!this.grounded && !this.inWater && !this.inLava) {
            if (this.fallStartY === null || this.position.y > this.fallStartY) this.fallStartY = this.position.y;
        }

        const prevGrounded = this.grounded;
        this.grounded = false;

        const dy = this.velocity.y * dt;
        const nextY = this.position.y + dy;
        const yBounds = this.getCollidingYBounds(this.position.x, nextY, this.position.z);
        if (yBounds) {
            if (dy <= 0) {
                this.position.y = yBounds.highestTop;
                if (!prevGrounded && this.fallStartY !== null) {
                    const fallDist = this.fallStartY - this.position.y;
                    if (fallDist > 3.6) this.takeDamage(Math.floor(fallDist - 3.0));
                    else if (fallDist > 1.0 && this.callbacks.onLand) this.callbacks.onLand();
                }
                this.fallStartY = null;
                this.grounded = true;
            } else {
                this.position.y = yBounds.lowestBottom - this.height - 0.001;
            }
            this.velocity.y = 0;
        } else { this.position.y = nextY; }

        const nextX = this.position.x + this.velocity.x * dt;
        if (this.collidesAt(nextX, this.position.y, this.position.z) ||
            (isCrouching && prevGrounded && !this.hasSupportAt(nextX, this.position.y, this.position.z))) {
            this.velocity.x = 0;
        } else { this.position.x = nextX; }

        const nextZ = this.position.z + this.velocity.z * dt;
        if (this.collidesAt(this.position.x, this.position.y, nextZ) ||
            (isCrouching && prevGrounded && !this.hasSupportAt(this.position.x, this.position.y, nextZ))) {
            this.velocity.z = 0;
        } else { this.position.z = nextZ; }

        if (this.velocity.y <= 0 && !this.grounded && this.collidesAt(this.position.x, this.position.y - 0.03, this.position.z)) {
            this.grounded = true;
        }

        if (this.position.y < this.world.minY - 8) this.takeDamage(this.maxHealth, true);

        const hSpeed = Math.hypot(this.velocity.x, this.velocity.z);
        if ((this.grounded || this.inWater) && hSpeed > 0.4) {
            this.stepDistance += hSpeed * dt;
            if (this.stepDistance >= (isSprinting ? 2.1 : 1.75)) {
                this.stepDistance = 0;
                if (this.callbacks.onStep) {
                    const groundBlock = this.inWater ? 14 : this.world.getBlock(this.position.x, this.position.y - 0.6, this.position.z);
                    this.callbacks.onStep(groundBlock);
                }
            }
        } else { this.stepDistance = Math.min(this.stepDistance, 0.8); }

        if (this.grounded && hSpeed > 0.35) {
            this.bobPhase += hSpeed * dt * (isSprinting ? 2.1 : 1.9);
            this.bobAmount = THREE.MathUtils.damp(this.bobAmount, Math.min(1, hSpeed / 5.5), 10, dt);
        } else {
            this.bobAmount = THREE.MathUtils.damp(this.bobAmount, 0, 10, dt);
        }

        const targetEye = isCrouching ? this.crouchEyeHeight : this.standEyeHeight;
        this.currentEyeHeight = THREE.MathUtils.damp(this.currentEyeHeight, targetEye, 14, dt);
        const targetFov = this.baseFov + (isSprinting && moving ? 9 : 0) + (this.inWater ? -6 : 0);
        this.currentFov = THREE.MathUtils.damp(this.currentFov, targetFov, 10, dt);
        if (Math.abs(this.camera.fov - this.currentFov) > 0.02) {
            this.camera.fov = this.currentFov;
            this.camera.updateProjectionMatrix();
        }
    }

    syncCamera() {
        const bobX = Math.sin(this.bobPhase) * 0.032 * this.bobAmount;
        const bobY = Math.abs(Math.cos(this.bobPhase)) * -0.055 * this.bobAmount;
        const shake = this.damageShake > 0 ? Math.sin(this.damageShake * 55) * 0.055 * (this.damageShake / 0.26) : 0;
        this.camera.position.set(
            this.position.x + Math.cos(this.yaw) * bobX,
            this.position.y + this.currentEyeHeight + bobY,
            this.position.z - Math.sin(this.yaw) * bobX
        );
        this.camera.rotation.order = 'YXZ';
        this.camera.rotation.y = this.yaw;
        this.camera.rotation.x = this.pitch;
        this.camera.rotation.z = shake;
    }

    update(delta) {
        if (this.isDead) return;
        const clamped = Math.min(delta, 0.05);
        this.invulnTimer = Math.max(0, this.invulnTimer - clamped);
        this.damageShake = Math.max(0, this.damageShake - clamped);

        const turnSpeed = 2.1;
        if (this.keys.turnLeft) this.yaw += turnSpeed * clamped;
        if (this.keys.turnRight) this.yaw -= turnSpeed * clamped;
        if (this.keys.turnUp) this.pitch = Math.min(Math.PI / 2 - 0.02, this.pitch + turnSpeed * clamped);
        if (this.keys.turnDown) this.pitch = Math.max(-Math.PI / 2 + 0.02, this.pitch - turnSpeed * clamped);

        this.accumulator += clamped;
        let steps = 0;
        while (this.accumulator >= this.fixedDt && steps < 8) {
            this._physicsStep(this.fixedDt);
            this.accumulator -= this.fixedDt;
            steps++;
        }
        this._updateVitals(clamped);
        this.syncCamera();
    }

    getDebugInfo() {
        return {
            x: this.position.x.toFixed(1),
            y: this.position.y.toFixed(1),
            z: this.position.z.toFixed(1),
            grounded: this.grounded,
            inWater: this.inWater,
            hunger: this.hunger,
            air: Math.ceil(this.air),
            speed: Math.hypot(this.velocity.x, this.velocity.z).toFixed(1)
        };
    }
}
