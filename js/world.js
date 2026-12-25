import * as THREE from 'three';
import { ITEM, ITEM_META, generateItemIcons } from './recipes.js';

export const BLOCK = {
    AIR: 0,
    GRASS: 1,
    DIRT: 2,
    STONE: 3,
    COBBLESTONE: 4,
    COAL_ORE: 5,
    IRON_ORE: 6,
    GOLD_ORE: 7,
    DIAMOND_ORE: 8,
    OAK_LOG: 9,
    OAK_LEAVES: 10,
    OAK_PLANKS: 11,
    SAND: 12,
    BEDROCK: 13,
    WATER: 14,
    GLASS: 15,
    BRICKS: 16,
    DEEPSLATE: 17,
    LAVA: 18,
    REDSTONE_ORE: 19,
    EMERALD_ORE: 20,
    CRAFTING_TABLE: 21,
    WOOL_WHITE: 22,
    SANDSTONE: 23,
    GRANITE: 24,
    TORCH: 25,
    FURNACE: 26,
    CHEST: 27,
    TNT: 28,
    GLOWSTONE: 29,
    OBSIDIAN: 30
};

export const BLOCK_INFO = {
    [BLOCK.AIR]:            { name: 'Air',            solid: false, transparent: true,  hardness: 0,        drop: 0,                 sound: 'dirt'  },
    [BLOCK.GRASS]:          { name: 'Grass Block',    solid: true,  transparent: false, hardness: 0.65,     drop: BLOCK.DIRT,        sound: 'grass' },
    [BLOCK.DIRT]:           { name: 'Dirt',           solid: true,  transparent: false, hardness: 0.55,     drop: BLOCK.DIRT,        sound: 'dirt'  },
    [BLOCK.STONE]:          { name: 'Stone',          solid: true,  transparent: false, hardness: 1.6,      drop: BLOCK.COBBLESTONE, sound: 'stone' },
    [BLOCK.COBBLESTONE]:    { name: 'Cobblestone',    solid: true,  transparent: false, hardness: 1.9,      drop: BLOCK.COBBLESTONE, sound: 'stone' },
    [BLOCK.COAL_ORE]:       { name: 'Coal Ore',       solid: true,  transparent: false, hardness: 2.0,      drop: ITEM.COAL,         sound: 'stone' },
    [BLOCK.IRON_ORE]:       { name: 'Iron Ore',       solid: true,  transparent: false, hardness: 2.3,      drop: BLOCK.IRON_ORE,    sound: 'stone' },
    [BLOCK.GOLD_ORE]:       { name: 'Gold Ore',       solid: true,  transparent: false, hardness: 2.5,      drop: BLOCK.GOLD_ORE,    sound: 'stone' },
    [BLOCK.DIAMOND_ORE]:    { name: 'Diamond Ore',    solid: true,  transparent: false, hardness: 2.9,      drop: ITEM.DIAMOND,      sound: 'stone' },
    [BLOCK.OAK_LOG]:        { name: 'Oak Log',        solid: true,  transparent: false, hardness: 1.25,     drop: BLOCK.OAK_LOG,     sound: 'wood'  },
    [BLOCK.OAK_LEAVES]:     { name: 'Oak Leaves',     solid: true,  transparent: true,  hardness: 0.25,     drop: BLOCK.OAK_LEAVES,  sound: 'grass' },
    [BLOCK.OAK_PLANKS]:     { name: 'Oak Planks',     solid: true,  transparent: false, hardness: 1.0,      drop: BLOCK.OAK_PLANKS,  sound: 'wood'  },
    [BLOCK.SAND]:           { name: 'Sand',           solid: true,  transparent: false, hardness: 0.48,     drop: BLOCK.SAND,        sound: 'sand'  },
    [BLOCK.BEDROCK]:        { name: 'Bedrock',        solid: true,  transparent: false, hardness: Infinity, drop: 0,                 sound: 'stone' },
    [BLOCK.WATER]:          { name: 'Water',          solid: false, transparent: true,  hardness: 0,        drop: 0,                 sound: 'water', liquid: true },
    [BLOCK.GLASS]:          { name: 'Glass',          solid: true,  transparent: true,  hardness: 0.35,     drop: BLOCK.GLASS,       sound: 'glass' },
    [BLOCK.BRICKS]:         { name: 'Bricks',         solid: true,  transparent: false, hardness: 1.85,     drop: BLOCK.BRICKS,      sound: 'stone' },
    [BLOCK.DEEPSLATE]:      { name: 'Deepslate',      solid: true,  transparent: false, hardness: 2.2,      drop: BLOCK.DEEPSLATE,   sound: 'stone' },
    [BLOCK.LAVA]:           { name: 'Lava',           solid: false, transparent: true,  hardness: 0,        drop: 0,                 sound: 'water', liquid: true, hazard: true },
    [BLOCK.REDSTONE_ORE]:   { name: 'Redstone Ore',   solid: true,  transparent: false, hardness: 2.4,      drop: ITEM.REDSTONE,     sound: 'stone' },
    [BLOCK.EMERALD_ORE]:    { name: 'Emerald Ore',    solid: true,  transparent: false, hardness: 2.8,      drop: ITEM.EMERALD,      sound: 'stone' },
    [BLOCK.CRAFTING_TABLE]: { name: 'Crafting Table', solid: true,  transparent: false, hardness: 1.2,      drop: BLOCK.CRAFTING_TABLE, sound: 'wood', interactive: 'crafting' },
    [BLOCK.WOOL_WHITE]:     { name: 'White Wool',     solid: true,  transparent: false, hardness: 0.55,     drop: BLOCK.WOOL_WHITE,  sound: 'grass' },
    [BLOCK.SANDSTONE]:      { name: 'Sandstone',      solid: true,  transparent: false, hardness: 1.2,      drop: BLOCK.SANDSTONE,   sound: 'stone' },
    [BLOCK.GRANITE]:        { name: 'Granite',        solid: true,  transparent: false, hardness: 1.7,      drop: BLOCK.GRANITE,     sound: 'stone' },
    [BLOCK.TORCH]:          { name: 'Torch',          solid: false, transparent: true,  hardness: 0.12,     drop: BLOCK.TORCH,       sound: 'wood', light: true },
    [BLOCK.FURNACE]:        { name: 'Furnace',        solid: true,  transparent: false, hardness: 2.0,      drop: BLOCK.FURNACE,     sound: 'stone' },
    [BLOCK.CHEST]:          { name: 'Chest',          solid: true,  transparent: false, hardness: 1.2,      drop: BLOCK.CHEST,       sound: 'wood'  },
    [BLOCK.TNT]:            { name: 'TNT',            solid: true,  transparent: false, hardness: 0.3,      drop: BLOCK.TNT,         sound: 'grass' },
    [BLOCK.GLOWSTONE]:      { name: 'Glowstone',      solid: true,  transparent: false, hardness: 0.4,      drop: BLOCK.GLOWSTONE,   sound: 'glass', light: true },
    [BLOCK.OBSIDIAN]:       { name: 'Obsidian',       solid: true,  transparent: false, hardness: 5.0,      drop: BLOCK.OBSIDIAN,    sound: 'stone' }
};

export function getItemName(id) {
    return BLOCK_INFO[id]?.name || ITEM_META[id]?.name || 'Item';
}

export function isPlaceableBlock(id) {
    return id >= 1 && id <= 30 && Boolean(BLOCK_INFO[id]) && id !== BLOCK.WATER && id !== BLOCK.LAVA && id !== BLOCK.BEDROCK;
}

function createRng(seed) {
    let a = seed >>> 0;
    return () => {
        a |= 0;
        a = (a + 0x6D2B79F5) | 0;
        let t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}

function hash2D(ix, iz, seed) {
    let h = Math.imul(ix, 374761393) + Math.imul(iz, 668265263) + Math.imul(seed, 1442695041);
    h = (h ^ (h >>> 13)) | 0;
    h = Math.imul(h, 1274126177);
    return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

function hash3D(ix, iy, iz, seed) {
    let h = Math.imul(ix, 374761393) + Math.imul(iy, 668265263) + Math.imul(iz, 2147483647) + Math.imul(seed, 1442695041);
    h = (h ^ (h >>> 13)) | 0;
    h = Math.imul(h, 1274126177);
    return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

function smoothstep(t) {
    return t * t * (3 - 2 * t);
}

function valueNoise2D(x, z, seed) {
    const ix = Math.floor(x);
    const iz = Math.floor(z);
    const fx = smoothstep(x - ix);
    const fz = smoothstep(z - iz);
    const a = hash2D(ix, iz, seed);
    const b = hash2D(ix + 1, iz, seed);
    const c = hash2D(ix, iz + 1, seed);
    const d = hash2D(ix + 1, iz + 1, seed);
    return a + (b - a) * fx + (c - a) * fz + (a - b - c + d) * fx * fz;
}

function valueNoise3D(x, y, z, seed) {
    const ix = Math.floor(x), iy = Math.floor(y), iz = Math.floor(z);
    const fx = smoothstep(x - ix), fy = smoothstep(y - iy), fz = smoothstep(z - iz);
    const n000 = hash3D(ix, iy, iz, seed);
    const n100 = hash3D(ix + 1, iy, iz, seed);
    const n010 = hash3D(ix, iy + 1, iz, seed);
    const n110 = hash3D(ix + 1, iy + 1, iz, seed);
    const n001 = hash3D(ix, iy, iz + 1, seed);
    const n101 = hash3D(ix + 1, iy, iz + 1, seed);
    const n011 = hash3D(ix, iy + 1, iz + 1, seed);
    const n111 = hash3D(ix + 1, iy + 1, iz + 1, seed);
    const nx00 = n000 + (n100 - n000) * fx;
    const nx10 = n010 + (n110 - n010) * fx;
    const nx01 = n001 + (n101 - n001) * fx;
    const nx11 = n011 + (n111 - n011) * fx;
    const nxy0 = nx00 + (nx10 - nx00) * fy;
    const nxy1 = nx01 + (nx11 - nx01) * fy;
    return nxy0 + (nxy1 - nxy0) * fz;
}

function fbm2D(x, z, seed, octaves = 3) {
    let value = 0, amp = 0.5, freq = 1, norm = 0;
    for (let i = 0; i < octaves; i++) {
        value += valueNoise2D(x * freq, z * freq, seed + i * 101) * amp;
        norm += amp; amp *= 0.5; freq *= 2;
    }
    return value / norm;
}

function makeCanvas(w = 16, h = 16) {
    const c = document.createElement('canvas');
    c.width = w; c.height = h;
    return c;
}

function drawNoiseTile(ctx, rng, palette, w = 16, h = 16) {
    for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
            ctx.fillStyle = palette[Math.floor(rng() * palette.length)];
            ctx.fillRect(x, y, 1, 1);
        }
    }
}

export function createPixelTextures(maxAnisotropy = 4) {
    const canvases = {};
    const textures = {};
    const icons = {};

    const register = (key, canvas) => {
        canvases[key] = canvas;
        const tex = new THREE.CanvasTexture(canvas);
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.magFilter = THREE.NearestFilter;
        tex.minFilter = THREE.NearestFilter;
        tex.generateMipmaps = false;
        tex.anisotropy = Math.min(4, maxAnisotropy);
        tex.needsUpdate = true;
        textures[key] = tex;
        return tex;
    };

    {
        const c = makeCanvas(); const ctx = c.getContext('2d'); const rng = createRng(101);
        drawNoiseTile(ctx, rng, ['#866043', '#7a5539', '#6d4b31', '#8f694b', '#5e3f28', '#987254']);
        for (let i = 0; i < 6; i++) {
            ctx.fillStyle = rng() > 0.5 ? '#757575' : '#4a311f';
            ctx.fillRect(Math.floor(rng() * 16), Math.floor(rng() * 16), 1, 1);
        }
        register('dirt', c);
    }

    {
        const c = makeCanvas(); const ctx = c.getContext('2d'); const rng = createRng(202);
        drawNoiseTile(ctx, rng, ['#5ea832', '#529a2b', '#6cb63a', '#4b8d26', '#74bf40', '#58a12f']);
        for (let i = 0; i < 14; i++) {
            ctx.fillStyle = rng() > 0.5 ? '#82cc49' : '#407c1f';
            ctx.fillRect(Math.floor(rng() * 16), Math.floor(rng() * 16), 1, 2);
        }
        register('grass_top', c);
    }

    {
        const c = makeCanvas(); const ctx = c.getContext('2d');
        ctx.drawImage(canvases.dirt, 0, 0);
        const rng = createRng(303);
        const greens = ['#5ea832', '#6cb63a', '#529a2b', '#74bf40', '#488824'];
        for (let x = 0; x < 16; x++) {
            const drop = 2 + Math.floor(rng() * 3) + (x % 3 === 0 ? 1 : 0);
            for (let y = 0; y < drop; y++) {
                ctx.fillStyle = y === drop - 1 ? '#3f791f' : greens[Math.floor(rng() * greens.length)];
                ctx.fillRect(x, y, 1, 1);
            }
            if (drop < 16) { ctx.fillStyle = 'rgba(0,0,0,0.22)'; ctx.fillRect(x, drop, 1, 1); }
        }
        register('grass_side', c);
    }

    {
        const c = makeCanvas(); const ctx = c.getContext('2d'); const rng = createRng(404);
        drawNoiseTile(ctx, rng, ['#828282', '#7a7a7a', '#8c8c8c', '#727272', '#949494', '#6c6c6c']);
        for (let i = 0; i < 6; i++) {
            ctx.fillStyle = rng() > 0.4 ? '#636363' : '#9c9c9c';
            ctx.fillRect(Math.floor(rng() * 12), Math.floor(rng() * 16), 2 + Math.floor(rng() * 4), 1);
        }
        register('stone', c);
    }

    {
        const c = makeCanvas(); const ctx = c.getContext('2d'); const rng = createRng(409);
        drawNoiseTile(ctx, rng, ['#484a52', '#3f4149', '#52545d', '#373940', '#5a5c66']);
        for (let i = 0; i < 9; i++) {
            ctx.fillStyle = rng() > 0.5 ? '#2d2f36' : '#646772';
            ctx.fillRect(Math.floor(rng() * 12), Math.floor(rng() * 16), 3 + Math.floor(rng() * 3), 1);
        }
        register('deepslate', c);
    }

    {
        const c = makeCanvas(); const ctx = c.getContext('2d'); const rng = createRng(411);
        drawNoiseTile(ctx, rng, ['#9a6c5c', '#8e6252', '#aa7b6a', '#7f5749', '#b58878']);
        register('granite', c);
    }

    {
        const c = makeCanvas(); const ctx = c.getContext('2d'); const rng = createRng(505);
        ctx.fillStyle = '#4e4e4e'; ctx.fillRect(0, 0, 16, 16);
        const stones = [[1,1,6,4],[8,1,7,5],[1,6,4,4],[6,6,5,4],[12,7,3,4],[1,11,6,4],[8,11,7,4]];
        const shades = ['#8d8d8d', '#7f7f7f', '#9a9a9a', '#737373'];
        for (const [x, y, w, h] of stones) {
            ctx.fillStyle = shades[Math.floor(rng() * shades.length)]; ctx.fillRect(x, y, w, h);
            ctx.fillStyle = '#b0b0b0'; ctx.fillRect(x, y, w - 1, 1);
            ctx.fillStyle = '#5f5f5f'; ctx.fillRect(x, y + h - 1, w, 1);
        }
        register('cobblestone', c);
    }

    const makeOre = (key, seed, veins, mainColor, hiColor, baseKey = 'stone') => {
        const c = makeCanvas(); const ctx = c.getContext('2d');
        ctx.drawImage(canvases[baseKey], 0, 0);
        const rng = createRng(seed);
        for (const [vx, vy] of veins) {
            ctx.fillStyle = 'rgba(0,0,0,0.32)'; ctx.fillRect(vx, vy + 1, 2, 2);
            ctx.fillStyle = mainColor; ctx.fillRect(vx, vy, 2, 2);
            ctx.fillStyle = hiColor; ctx.fillRect(vx, vy, 1, 1);
            if (rng() > 0.35 && vx + 2 < 16) {
                ctx.fillStyle = mainColor; ctx.fillRect(vx + 2, vy + (rng() > 0.5 ? 1 : 0), 1, 1);
            }
        }
        register(key, c);
    };
    makeOre('coal_ore',     601, [[2,3],[9,2],[5,8],[12,6],[3,12],[10,11]], '#232323', '#454545');
    makeOre('iron_ore',     602, [[3,2],[10,4],[2,9],[7,7],[11,11],[5,13]], '#c8a388', '#ecd1b9');
    makeOre('gold_ore',     603, [[2,4],[9,3],[5,9],[12,8],[3,12],[10,12]], '#e6be2e', '#fff08a');
    makeOre('diamond_ore',  604, [[3,3],[10,2],[6,8],[12,7],[2,12],[9,12]], '#35d5df', '#aefcff');
    makeOre('redstone_ore', 605, [[2,2],[8,4],[4,9],[11,8],[3,13],[10,12]], '#d91f1f', '#ff7b7b');
    makeOre('emerald_ore',  606, [[3,4],[10,3],[6,10],[12,9],[2,11]],        '#24d45a', '#a3ffbe');

    {
        const c = makeCanvas(); const ctx = c.getContext('2d'); const rng = createRng(707);
        const bark = ['#6f5233', '#62472b', '#563e24', '#7a5c3b', '#4c351e'];
        for (let x = 0; x < 16; x++) {
            const stripe = bark[x % bark.length];
            for (let y = 0; y < 16; y++) {
                ctx.fillStyle = rng() > 0.25 ? stripe : bark[Math.floor(rng() * bark.length)];
                ctx.fillRect(x, y, 1, 1);
            }
        }
        register('oak_log_side', c);
    }
    {
        const c = makeCanvas(); const ctx = c.getContext('2d');
        ctx.fillStyle = '#5f4529'; ctx.fillRect(0, 0, 16, 16);
        ctx.fillStyle = '#b48f5c'; ctx.fillRect(1, 1, 14, 14);
        ctx.fillStyle = '#9c7849'; ctx.fillRect(2, 2, 12, 12);
        ctx.fillStyle = '#b99664'; ctx.fillRect(3, 3, 10, 10);
        ctx.fillStyle = '#936e40'; ctx.fillRect(5, 5, 6, 6);
        ctx.fillStyle = '#b89462'; ctx.fillRect(6, 6, 4, 4);
        ctx.fillStyle = '#856235'; ctx.fillRect(7, 7, 2, 2);
        register('oak_log_top', c);
    }

    {
        const c = makeCanvas(); const ctx = c.getContext('2d'); const rng = createRng(808);
        const woods = ['#bc945a', '#b0874f', '#c69e63', '#a37b45'];
        for (let p = 0; p < 4; p++) {
            const py = p * 4;
            for (let y = py; y < py + 4; y++) {
                for (let x = 0; x < 16; x++) {
                    if (y === py + 3) ctx.fillStyle = '#73532c';
                    else if (y === py) ctx.fillStyle = rng() > 0.3 ? '#d0a96e' : '#bc945a';
                    else ctx.fillStyle = woods[Math.floor(rng() * woods.length)];
                    ctx.fillRect(x, y, 1, 1);
                }
            }
            ctx.fillStyle = '#73532c'; ctx.fillRect((p * 7 + 3) % 14 + 1, py, 1, 4);
        }
        register('oak_planks', c);
    }

    {
        const c = makeCanvas(); const ctx = c.getContext('2d'); const rng = createRng(909);
        const greens = ['#3f8c26', '#33761e', '#4fa430', '#2b6618', '#5cb23a'];
        ctx.clearRect(0, 0, 16, 16);
        for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) {
            if (rng() > 0.16) { ctx.fillStyle = greens[Math.floor(rng() * greens.length)]; ctx.fillRect(x, y, 1, 1); }
        }
        register('oak_leaves', c);
    }

    {
        const c = makeCanvas(); const ctx = c.getContext('2d'); const rng = createRng(1010);
        drawNoiseTile(ctx, rng, ['#e2d29d', '#dbc98e', '#e9dbab', '#d1bd80', '#efe2b6']);
        for (let i = 0; i < 12; i++) { ctx.fillStyle = '#c4ae6e'; ctx.fillRect(Math.floor(rng() * 16), Math.floor(rng() * 16), 1, 1); }
        register('sand', c);
    }
    {
        const c = makeCanvas(); const ctx = c.getContext('2d'); const rng = createRng(1015);
        drawNoiseTile(ctx, rng, ['#dfcf9a', '#d3c28b', '#e8dab0', '#c7b57e']);
        ctx.fillStyle = '#b9a66f'; ctx.fillRect(0, 4, 16, 1); ctx.fillRect(0, 10, 16, 1);
        register('sandstone', c);
    }

    {
        const c = makeCanvas(); const ctx = c.getContext('2d'); const rng = createRng(1111);
        drawNoiseTile(ctx, rng, ['#1b1b1b', '#333333', '#4b4b4b', '#626262', '#262626', '#0f0f0f']);
        register('bedrock', c);
    }
    {
        const c = makeCanvas(); const ctx = c.getContext('2d'); const rng = createRng(1122);
        drawNoiseTile(ctx, rng, ['#150f24', '#221738', '#0e0a1a', '#2f1f4a', '#1b122c']);
        register('obsidian', c);
    }

    {
        const c = makeCanvas(); const ctx = c.getContext('2d'); const rng = createRng(1212);
        drawNoiseTile(ctx, rng, ['#2d7be5', '#3687ef', '#276fd1', '#4595f5', '#3180e8']);
        ctx.fillStyle = 'rgba(255,255,255,0.22)';
        ctx.fillRect(2, 3, 5, 1); ctx.fillRect(9, 8, 5, 1); ctx.fillRect(1, 13, 6, 1);
        register('water', c);
    }

    {
        const c = makeCanvas(); const ctx = c.getContext('2d'); const rng = createRng(1222);
        drawNoiseTile(ctx, rng, ['#ff5a00', '#ff7b00', '#e33b00', '#ffaa00', '#d12900', '#ffcf33']);
        ctx.fillStyle = '#fff066';
        ctx.fillRect(2, 3, 3, 2); ctx.fillRect(9, 9, 4, 2); ctx.fillRect(4, 13, 3, 1);
        register('lava', c);
    }

    {
        const c = makeCanvas(); const ctx = c.getContext('2d');
        ctx.clearRect(0, 0, 16, 16);
        ctx.fillStyle = 'rgba(195,238,255,0.22)'; ctx.fillRect(1, 1, 14, 14);
        ctx.fillStyle = '#b9e8fa';
        ctx.fillRect(0, 0, 16, 1); ctx.fillRect(0, 15, 16, 1);
        ctx.fillRect(0, 0, 1, 16); ctx.fillRect(15, 0, 1, 16);
        ctx.fillStyle = 'rgba(255,255,255,0.75)';
        ctx.fillRect(2, 2, 2, 1); ctx.fillRect(2, 3, 1, 1);
        ctx.fillRect(11, 11, 2, 1); ctx.fillRect(12, 10, 1, 1);
        register('glass', c);
    }

    {
        const c = makeCanvas(); const ctx = c.getContext('2d'); const rng = createRng(1313);
        ctx.fillStyle = '#b4b1aa'; ctx.fillRect(0, 0, 16, 16);
        const reds = ['#9e4635', '#8f3c2d', '#ae513f', '#a44a38'];
        for (let row = 0; row < 4; row++) {
            const y = row * 4, offset = (row % 2) * 4;
            for (let b = -1; b < 3; b++) {
                ctx.fillStyle = reds[Math.floor(rng() * reds.length)];
                ctx.fillRect(b * 8 + offset, y, 7, 3);
                ctx.fillStyle = 'rgba(255,255,255,0.12)';
                ctx.fillRect(b * 8 + offset, y, 7, 1);
            }
        }
        register('bricks', c);
    }

    {
        const c = makeCanvas(); const ctx = c.getContext('2d'); const rng = createRng(1414);
        drawNoiseTile(ctx, rng, ['#f2f2f2', '#e6e6e6', '#fafafa', '#dcdcdc', '#ededed']);
        register('wool_white', c);
    }

    {
        const c = makeCanvas(); const ctx = c.getContext('2d');
        ctx.drawImage(canvases.oak_planks, 0, 0);
        ctx.strokeStyle = '#5c3c1e'; ctx.lineWidth = 1;
        ctx.fillStyle = '#734a24';
        ctx.fillRect(2, 2, 12, 12);
        ctx.fillStyle = '#c49658';
        for (let gx = 0; gx < 3; gx++) for (let gy = 0; gy < 3; gy++) {
            ctx.fillRect(3 + gx * 4, 3 + gy * 4, 3, 3);
        }
        register('crafting_table_top', c);
    }
    {
        const c = makeCanvas(); const ctx = c.getContext('2d');
        ctx.drawImage(canvases.oak_planks, 0, 0);
        ctx.fillStyle = '#5c3c1e'; ctx.fillRect(0, 0, 16, 3);
        ctx.fillStyle = '#404040'; ctx.fillRect(3, 5, 2, 6); ctx.fillRect(10, 6, 3, 5);
        ctx.fillStyle = '#c4c4c4'; ctx.fillRect(3, 5, 2, 2); ctx.fillRect(10, 6, 3, 2);
        register('crafting_table_side', c);
    }

    {
        const c = makeCanvas(); const ctx = c.getContext('2d');
        ctx.drawImage(canvases.cobblestone, 0, 0);
        ctx.fillStyle = '#222'; ctx.fillRect(4, 9, 8, 5);
        ctx.fillStyle = '#333'; ctx.fillRect(4, 3, 8, 4);
        ctx.fillStyle = '#ff7711'; ctx.fillRect(5, 11, 6, 2);
        register('furnace', c);
    }

    {
        const c = makeCanvas(); const ctx = c.getContext('2d');
        ctx.fillStyle = '#9c6e34'; ctx.fillRect(0, 0, 16, 16);
        ctx.strokeStyle = '#3d2810'; ctx.strokeRect(0.5, 0.5, 15, 15);
        ctx.fillStyle = '#3d2810'; ctx.fillRect(0, 6, 16, 1);
        ctx.fillStyle = '#dcdcdc'; ctx.fillRect(7, 5, 2, 3);
        register('chest', c);
    }

    {
        const c = makeCanvas(); const ctx = c.getContext('2d');
        ctx.fillStyle = '#cc2929'; ctx.fillRect(0, 0, 16, 16);
        ctx.fillStyle = '#9e1c1c'; ctx.fillRect(4, 0, 2, 16); ctx.fillRect(10, 0, 2, 16);
        ctx.fillStyle = '#f2ede4'; ctx.fillRect(0, 5, 16, 6);
        ctx.fillStyle = '#111';
        ctx.fillRect(2, 6, 3, 1); ctx.fillRect(3, 7, 1, 3);
        ctx.fillRect(7, 6, 1, 4); ctx.fillRect(8, 7, 1, 2); ctx.fillRect(9, 6, 1, 4);
        ctx.fillRect(11, 6, 3, 1); ctx.fillRect(12, 7, 1, 3);
        register('tnt', c);
    }

    {
        const c = makeCanvas(); const ctx = c.getContext('2d'); const rng = createRng(1515);
        drawNoiseTile(ctx, rng, ['#b88a35', '#d9b14e', '#f5da78', '#fff3a8', '#8c6626']);
        register('glowstone', c);
    }

    {
        const c = makeCanvas(); const ctx = c.getContext('2d');
        ctx.clearRect(0, 0, 16, 16);
        ctx.fillStyle = '#8c6030'; ctx.fillRect(7, 6, 2, 10);
        ctx.fillStyle = '#ff8c00'; ctx.fillRect(6, 2, 4, 4);
        ctx.fillStyle = '#fff066'; ctx.fillRect(7, 3, 2, 2);
        register('torch', c);
    }

    const loader = new THREE.TextureLoader();
    const crackTextures = [];
    for (let stage = 0; stage < 10; stage++) {
        const tex = loader.load(`textures/break/destroy_stage_${stage}.png`);
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.magFilter = THREE.NearestFilter;
        tex.minFilter = THREE.NearestFilter;
        tex.generateMipmaps = false;
        crackTextures.push(tex);
    }

    const blockFaceKey = {
        [BLOCK.GRASS]: { top: 'grass_top', side: 'grass_side' },
        [BLOCK.DIRT]: { top: 'dirt', side: 'dirt' },
        [BLOCK.STONE]: { top: 'stone', side: 'stone' },
        [BLOCK.COBBLESTONE]: { top: 'cobblestone', side: 'cobblestone' },
        [BLOCK.COAL_ORE]: { top: 'coal_ore', side: 'coal_ore' },
        [BLOCK.IRON_ORE]: { top: 'iron_ore', side: 'iron_ore' },
        [BLOCK.GOLD_ORE]: { top: 'gold_ore', side: 'gold_ore' },
        [BLOCK.DIAMOND_ORE]: { top: 'diamond_ore', side: 'diamond_ore' },
        [BLOCK.REDSTONE_ORE]: { top: 'redstone_ore', side: 'redstone_ore' },
        [BLOCK.EMERALD_ORE]: { top: 'emerald_ore', side: 'emerald_ore' },
        [BLOCK.OAK_LOG]: { top: 'oak_log_top', side: 'oak_log_side' },
        [BLOCK.OAK_LEAVES]: { top: 'oak_leaves', side: 'oak_leaves' },
        [BLOCK.OAK_PLANKS]: { top: 'oak_planks', side: 'oak_planks' },
        [BLOCK.SAND]: { top: 'sand', side: 'sand' },
        [BLOCK.SANDSTONE]: { top: 'sandstone', side: 'sandstone' },
        [BLOCK.DEEPSLATE]: { top: 'deepslate', side: 'deepslate' },
        [BLOCK.GRANITE]: { top: 'granite', side: 'granite' },
        [BLOCK.BEDROCK]: { top: 'bedrock', side: 'bedrock' },
        [BLOCK.OBSIDIAN]: { top: 'obsidian', side: 'obsidian' },
        [BLOCK.GLASS]: { top: 'glass', side: 'glass' },
        [BLOCK.BRICKS]: { top: 'bricks', side: 'bricks' },
        [BLOCK.WOOL_WHITE]: { top: 'wool_white', side: 'wool_white' },
        [BLOCK.CRAFTING_TABLE]: { top: 'crafting_table_top', side: 'crafting_table_side' },
        [BLOCK.FURNACE]: { top: 'cobblestone', side: 'furnace' },
        [BLOCK.CHEST]: { top: 'chest', side: 'chest' },
        [BLOCK.TNT]: { top: 'tnt', side: 'tnt' },
        [BLOCK.GLOWSTONE]: { top: 'glowstone', side: 'glowstone' }
    };

    for (const [idStr, keys] of Object.entries(blockFaceKey)) {
        const iconCanvas = makeCanvas(32, 32);
        const ctx = iconCanvas.getContext('2d');
        ctx.imageSmoothingEnabled = false;
        const topImg = canvases[keys.top];
        const sideImg = canvases[keys.side];
        if (!sideImg) continue;
        ctx.save(); ctx.translate(16, 3); ctx.transform(0.86, 0.43, -0.86, 0.43, 0, 0); ctx.drawImage(topImg, 0, 0, 14, 14); ctx.restore();
        ctx.save(); ctx.translate(4, 9); ctx.transform(0.86, 0.43, 0, 0.96, 0, 0); ctx.drawImage(sideImg, 0, 0, 14, 15); ctx.fillStyle = 'rgba(0,0,0,0.16)'; ctx.fillRect(0, 0, 14, 15); ctx.restore();
        ctx.save(); ctx.translate(16, 15); ctx.transform(0.86, -0.43, 0, 0.96, 0, 0); ctx.drawImage(sideImg, 0, 0, 14, 15); ctx.fillStyle = 'rgba(0,0,0,0.34)'; ctx.fillRect(0, 0, 14, 15); ctx.restore();
        icons[idStr] = iconCanvas.toDataURL('image/png');
    }

    const allIcons = generateItemIcons(icons);

    const makeHeart = (mode) => {
        const c = makeCanvas(9, 9); const ctx = c.getContext('2d');
        const grid = ['.BB...BB.','BRRB.BRRB','BRWRBRRRB','BRRRRRRRB','BRRRRRRRB','.BRRRRRB.','..BRRRB..','...BRB...','....B....'];
        for (let y = 0; y < 9; y++) for (let x = 0; x < 9; x++) {
            const ch = grid[y][x]; if (ch === '.') continue;
            if (ch === 'B') ctx.fillStyle = '#1d0d0d';
            else if (mode === 'empty') ctx.fillStyle = '#3c3c3c';
            else if (mode === 'half' && x >= 5) ctx.fillStyle = '#3c3c3c';
            else if (ch === 'W') ctx.fillStyle = '#ff9a9a';
            else ctx.fillStyle = y >= 5 ? '#b31212' : '#e52424';
            ctx.fillRect(x, y, 1, 1);
        }
        return c.toDataURL('image/png');
    };

    const makeDrumstick = (mode) => {
        const c = makeCanvas(9, 9); const ctx = c.getContext('2d');
        const grid = ['..BBBB...','.BMMMBB..','BMMWWMMB.','BMMMMMMB.','.BMMMMBB.','..BBBBWWB','.....BWWB','......BBB','.........'];
        for (let y = 0; y < 9; y++) for (let x = 0; x < 9; x++) {
            const ch = grid[y][x]; if (ch === '.') continue;
            if (ch === 'B') ctx.fillStyle = '#1f1209';
            else if (mode === 'empty') ctx.fillStyle = '#3a3a3a';
            else if (mode === 'half' && x < 4) ctx.fillStyle = '#3a3a3a';
            else if (ch === 'W') ctx.fillStyle = mode === 'empty' ? '#505050' : '#f2ede1';
            else ctx.fillStyle = '#b5642e';
            ctx.fillRect(x, y, 1, 1);
        }
        return c.toDataURL('image/png');
    };

    const makeBubble = (full) => {
        const c = makeCanvas(9, 9); const ctx = c.getContext('2d');
        if (full) {
            ctx.fillStyle = '#0d3f75'; ctx.fillRect(2, 1, 5, 7); ctx.fillRect(1, 2, 7, 5);
            ctx.fillStyle = '#4cb3ff'; ctx.fillRect(2, 2, 5, 5);
            ctx.fillStyle = '#d9f2ff'; ctx.fillRect(2, 2, 2, 2);
        } else {
            ctx.fillStyle = 'rgba(130,200,255,0.45)';
            ctx.fillRect(2, 1, 1, 1); ctx.fillRect(6, 2, 1, 1);
            ctx.fillRect(1, 5, 1, 1); ctx.fillRect(7, 6, 1, 1);
        }
        return c.toDataURL('image/png');
    };

    const makeArmor = (mode) => {
        const c = makeCanvas(9, 9); const ctx = c.getContext('2d');
        const grid = ['BB.....BB','BMB...BMB','BMMBBBMNB','BMMMMMMMB','BMMMMMMMB','.BMMMMMB.','.BMMMMMB.','.BMMMMMB.','..BBBBB..'];
        for (let y = 0; y < 9; y++) for (let x = 0; x < 9; x++) {
            const ch = grid[y][x]; if (ch === '.') continue;
            if (ch === 'B') ctx.fillStyle = '#181818';
            else if (mode === 'empty') ctx.fillStyle = '#383838';
            else if (mode === 'half' && x >= 5) ctx.fillStyle = '#383838';
            else if (ch === 'N') ctx.fillStyle = '#f2f2f2';
            else ctx.fillStyle = y <= 3 ? '#d6d6d6' : '#9e9e9e';
            ctx.fillRect(x, y, 1, 1);
        }
        return c.toDataURL('image/png');
    };

    return {
        textures,
        canvases,
        crackTextures,
        icons: allIcons,
        hearts: { full: makeHeart('full'), half: makeHeart('half'), empty: makeHeart('empty') },
        hungers: { full: makeDrumstick('full'), half: makeDrumstick('half'), empty: makeDrumstick('empty') },
        bubbles: { full: makeBubble(true), empty: makeBubble(false) },
        armors: { full: makeArmor('full'), half: makeArmor('half'), empty: makeArmor('empty') },
        dirtTileDataUrl: canvases.dirt.toDataURL('image/png')
    };
}

const FACES = [
    { dir: [0, 1, 0], shade: 1.0, role: 'top', corners: [
        { pos: [-0.5, 0.5, 0.5], uv: [0,0], ao: [[-1,1,0],[0,1,1],[-1,1,1]] },
        { pos: [ 0.5, 0.5, 0.5], uv: [1,0], ao: [[1,1,0],[0,1,1],[1,1,1]] },
        { pos: [ 0.5, 0.5,-0.5], uv: [1,1], ao: [[1,1,0],[0,1,-1],[1,1,-1]] },
        { pos: [-0.5, 0.5,-0.5], uv: [0,1], ao: [[-1,1,0],[0,1,-1],[-1,1,-1]] }
    ]},
    { dir: [0,-1, 0], shade: 0.54, role: 'bottom', corners: [
        { pos: [-0.5,-0.5,-0.5], uv: [0,0], ao: [[-1,-1,0],[0,-1,-1],[-1,-1,-1]] },
        { pos: [ 0.5,-0.5,-0.5], uv: [1,0], ao: [[1,-1,0],[0,-1,-1],[1,-1,-1]] },
        { pos: [ 0.5,-0.5, 0.5], uv: [1,1], ao: [[1,-1,0],[0,-1,1],[1,-1,1]] },
        { pos: [-0.5,-0.5, 0.5], uv: [0,1], ao: [[-1,-1,0],[0,-1,1],[-1,-1,1]] }
    ]},
    { dir: [0, 0, 1], shade: 0.86, role: 'side', corners: [
        { pos: [-0.5,-0.5, 0.5], uv: [0,0], ao: [[-1,0,1],[0,-1,1],[-1,-1,1]] },
        { pos: [ 0.5,-0.5, 0.5], uv: [1,0], ao: [[1,0,1],[0,-1,1],[1,-1,1]] },
        { pos: [ 0.5, 0.5, 0.5], uv: [1,1], ao: [[1,0,1],[0,1,1],[1,1,1]] },
        { pos: [-0.5, 0.5, 0.5], uv: [0,1], ao: [[-1,0,1],[0,1,1],[-1,1,1]] }
    ]},
    { dir: [0, 0,-1], shade: 0.82, role: 'side', corners: [
        { pos: [ 0.5,-0.5,-0.5], uv: [0,0], ao: [[1,0,-1],[0,-1,-1],[1,-1,-1]] },
        { pos: [-0.5,-0.5,-0.5], uv: [1,0], ao: [[-1,0,-1],[0,-1,-1],[-1,-1,-1]] },
        { pos: [-0.5, 0.5,-0.5], uv: [1,1], ao: [[-1,0,-1],[0,1,-1],[-1,1,-1]] },
        { pos: [ 0.5, 0.5,-0.5], uv: [0,1], ao: [[1,0,-1],[0,1,-1],[1,1,-1]] }
    ]},
    { dir: [1, 0, 0], shade: 0.72, role: 'side', corners: [
        { pos: [ 0.5,-0.5, 0.5], uv: [0,0], ao: [[1,0,1],[1,-1,0],[1,-1,1]] },
        { pos: [ 0.5,-0.5,-0.5], uv: [1,0], ao: [[1,0,-1],[1,-1,0],[1,-1,-1]] },
        { pos: [ 0.5, 0.5,-0.5], uv: [1,1], ao: [[1,0,-1],[1,1,0],[1,1,-1]] },
        { pos: [ 0.5, 0.5, 0.5], uv: [0,1], ao: [[1,0,1],[1,1,0],[1,1,1]] }
    ]},
    { dir: [-1, 0, 0], shade: 0.76, role: 'side', corners: [
        { pos: [-0.5,-0.5,-0.5], uv: [0,0], ao: [[-1,0,-1],[-1,-1,0],[-1,-1,-1]] },
        { pos: [-0.5,-0.5, 0.5], uv: [1,0], ao: [[-1,0,1],[-1,-1,0],[-1,-1,1]] },
        { pos: [-0.5, 0.5, 0.5], uv: [1,1], ao: [[-1,0,1],[-1,1,0],[-1,1,1]] },
        { pos: [-0.5, 0.5,-0.5], uv: [0,1], ao: [[-1,0,-1],[-1,1,0],[-1,1,-1]] }
    ]}
];

const AO_CURVE = [1.0, 0.80, 0.64, 0.48];

export class World {
    constructor(scene, maxAnisotropy = 4) {
        this.scene = scene;
        this.chunkSize = 16;
        this.renderRadius = 3;
        this.minY = -44;
        this.shallowFloorY = -12;
        this.maxY = 24;
        this.sizeY = this.maxY - this.minY + 1;
        this.waterLevel = 0;
        this.lavaLevel = -35;
        this.deepCavesUnlocked = false;
        this.seed = Math.floor(Math.random() * 999999);

        this.chunks = new Map();
        this.chunkRoot = new THREE.Group();
        this.scene.add(this.chunkRoot);

        this.droppedItems = [];
        this.particles = [];
        this.edits = new Map();
        this.lastCenterCx = null;
        this.lastCenterCz = null;

        this.assets = createPixelTextures(maxAnisotropy);
        this.icons = this.assets.icons;
        this.hearts = this.assets.hearts;
        this.hungers = this.assets.hungers;
        this.bubbles = this.assets.bubbles;
        this.armors = this.assets.armors;
        this.crackTextures = this.assets.crackTextures;

        this.materials = this._createMaterials();
        this.blockCubeMaterials = this._createBlockCubeMaterials();
        this.particleGeom = new THREE.BoxGeometry(0.18, 0.18, 0.18);
        this.dropGeom = new THREE.BoxGeometry(0.28, 0.28, 0.28);
    }

    _createMaterials() {
        const t = this.assets.textures;
        const m = (tex, extra = {}) => new THREE.MeshLambertMaterial({ map: tex, vertexColors: true, ...extra });
        return {
            dirt: m(t.dirt), grass_top: m(t.grass_top), grass_side: m(t.grass_side),
            stone: m(t.stone), deepslate: m(t.deepslate), granite: m(t.granite),
            cobblestone: m(t.cobblestone), coal_ore: m(t.coal_ore), iron_ore: m(t.iron_ore),
            gold_ore: m(t.gold_ore), diamond_ore: m(t.diamond_ore), redstone_ore: m(t.redstone_ore),
            emerald_ore: m(t.emerald_ore), oak_log_side: m(t.oak_log_side), oak_log_top: m(t.oak_log_top),
            oak_planks: m(t.oak_planks),
            oak_leaves: m(t.oak_leaves, { alphaTest: 0.45, side: THREE.DoubleSide }),
            sand: m(t.sand), sandstone: m(t.sandstone), bedrock: m(t.bedrock),
            obsidian: m(t.obsidian), bricks: m(t.bricks), wool_white: m(t.wool_white),
            crafting_table_top: m(t.crafting_table_top), crafting_table_side: m(t.crafting_table_side),
            furnace: m(t.furnace), chest: m(t.chest), tnt: m(t.tnt),
            glowstone: new THREE.MeshBasicMaterial({ map: t.glowstone, vertexColors: false }),
            glass: m(t.glass, { transparent: true, opacity: 0.85, depthWrite: false }),
            water: new THREE.MeshLambertMaterial({
                map: t.water, vertexColors: true, transparent: true, opacity: 0.68, depthWrite: false, side: THREE.DoubleSide
            }),
            lava: new THREE.MeshBasicMaterial({
                map: t.lava, transparent: true, opacity: 0.94, side: THREE.DoubleSide
            })
        };
    }

    _createBlockCubeMaterials() {
        const t = this.assets.textures;
        const m = (tex, extra = {}) => new THREE.MeshLambertMaterial({ map: tex, ...extra });
        const six = (top, side, bottom = side, extra = {}) => {
            const tm = m(t[top], extra); const sm = m(t[side], extra);
            const bm = bottom === top ? tm : (bottom === side ? sm : m(t[bottom], extra));
            return [sm, sm, tm, bm, sm, sm];
        };
        return {
            [BLOCK.GRASS]: six('grass_top', 'grass_side', 'dirt'),
            [BLOCK.DIRT]: m(t.dirt), [BLOCK.STONE]: m(t.stone),
            [BLOCK.DEEPSLATE]: m(t.deepslate), [BLOCK.GRANITE]: m(t.granite),
            [BLOCK.COBBLESTONE]: m(t.cobblestone), [BLOCK.COAL_ORE]: m(t.coal_ore),
            [BLOCK.IRON_ORE]: m(t.iron_ore), [BLOCK.GOLD_ORE]: m(t.gold_ore),
            [BLOCK.DIAMOND_ORE]: m(t.diamond_ore), [BLOCK.REDSTONE_ORE]: m(t.redstone_ore),
            [BLOCK.EMERALD_ORE]: m(t.emerald_ore),
            [BLOCK.OAK_LOG]: six('oak_log_top', 'oak_log_side', 'oak_log_top'),
            [BLOCK.OAK_LEAVES]: m(t.oak_leaves, { alphaTest: 0.45, side: THREE.DoubleSide }),
            [BLOCK.OAK_PLANKS]: m(t.oak_planks), [BLOCK.SAND]: m(t.sand),
            [BLOCK.SANDSTONE]: m(t.sandstone), [BLOCK.BEDROCK]: m(t.bedrock),
            [BLOCK.OBSIDIAN]: m(t.obsidian), [BLOCK.GLASS]: m(t.glass, { transparent: true, opacity: 0.85 }),
            [BLOCK.BRICKS]: m(t.bricks), [BLOCK.WOOL_WHITE]: m(t.wool_white),
            [BLOCK.CRAFTING_TABLE]: six('crafting_table_top', 'crafting_table_side', 'oak_planks'),
            [BLOCK.FURNACE]: six('cobblestone', 'furnace', 'cobblestone'),
            [BLOCK.CHEST]: m(t.chest), [BLOCK.TNT]: m(t.tnt),
            [BLOCK.GLOWSTONE]: new THREE.MeshBasicMaterial({ map: t.glowstone }),
            [BLOCK.TORCH]: new THREE.MeshBasicMaterial({ map: t.torch, alphaTest: 0.3 })
        };
    }

    _texKeyForFace(id, role) {
        if (id === BLOCK.GRASS) return role === 'top' ? 'grass_top' : (role === 'bottom' ? 'dirt' : 'grass_side');
        if (id === BLOCK.OAK_LOG) return (role === 'top' || role === 'bottom') ? 'oak_log_top' : 'oak_log_side';
        if (id === BLOCK.CRAFTING_TABLE) return role === 'top' ? 'crafting_table_top' : (role === 'bottom' ? 'oak_planks' : 'crafting_table_side');
        if (id === BLOCK.FURNACE) return (role === 'top' || role === 'bottom') ? 'cobblestone' : 'furnace';
        switch (id) {
            case BLOCK.DIRT: return 'dirt';
            case BLOCK.STONE: return 'stone';
            case BLOCK.DEEPSLATE: return 'deepslate';
            case BLOCK.GRANITE: return 'granite';
            case BLOCK.COBBLESTONE: return 'cobblestone';
            case BLOCK.COAL_ORE: return 'coal_ore';
            case BLOCK.IRON_ORE: return 'iron_ore';
            case BLOCK.GOLD_ORE: return 'gold_ore';
            case BLOCK.DIAMOND_ORE: return 'diamond_ore';
            case BLOCK.REDSTONE_ORE: return 'redstone_ore';
            case BLOCK.EMERALD_ORE: return 'emerald_ore';
            case BLOCK.OAK_LEAVES: return 'oak_leaves';
            case BLOCK.OAK_PLANKS: return 'oak_planks';
            case BLOCK.SAND: return 'sand';
            case BLOCK.SANDSTONE: return 'sandstone';
            case BLOCK.BEDROCK: return 'bedrock';
            case BLOCK.OBSIDIAN: return 'obsidian';
            case BLOCK.WATER: return 'water';
            case BLOCK.LAVA: return 'lava';
            case BLOCK.GLASS: return 'glass';
            case BLOCK.BRICKS: return 'bricks';
            case BLOCK.WOOL_WHITE: return 'wool_white';
            case BLOCK.CHEST: return 'chest';
            case BLOCK.TNT: return 'tnt';
            case BLOCK.GLOWSTONE: return 'glowstone';
            default: return 'dirt';
        }
    }

    _chunkKey(cx, cz) { return `${cx},${cz}`; }

    _worldToChunk(wx, wz) {
        const cs = this.chunkSize;
        const cx = Math.floor(wx / cs);
        const cz = Math.floor(wz / cs);
        return { cx, cz, lx: wx - cx * cs, lz: wz - cz * cs };
    }

    _localIndex(lx, wy, lz) {
        return lx + this.chunkSize * (lz + this.chunkSize * (wy - this.minY));
    }

    getLoadedChunkCount() {
        let count = 0;
        for (const ch of this.chunks.values()) if (ch.group.parent) count++;
        return count;
    }

    generate(seed = null) {
        this.seed = seed !== null ? seed : Math.floor(Math.random() * 999999);
        this.deepCavesUnlocked = false;
        for (const ch of this.chunks.values()) {
            this._disposeChunkGroup(ch.group);
            if (ch.group.parent) this.chunkRoot.remove(ch.group);
        }
        this.chunks.clear();
        this.edits.clear();
        this.clearEntities();
        this.lastCenterCx = null;
        this.lastCenterCz = null;

        const initialRadius = 2;
        for (let cx = -initialRadius; cx <= initialRadius; cx++) {
            for (let cz = -initialRadius; cz <= initialRadius; cz++) {
                this._ensureChunkData(cx, cz);
            }
        }
        for (let cx = -initialRadius; cx <= initialRadius; cx++) {
            for (let cz = -initialRadius; cz <= initialRadius; cz++) {
                this._rebuildChunkMesh(this.chunks.get(this._chunkKey(cx, cz)));
            }
        }
        this.lastCenterCx = 0;
        this.lastCenterCz = 0;
    }

    _surfaceHeightAt(wx, wz) {
        const hill = fbm2D(wx * 0.042, wz * 0.042, this.seed, 3);
        const ridge = fbm2D(wx * 0.018, wz * 0.018, this.seed + 313, 2);
        const detail = fbm2D(wx * 0.12, wz * 0.12, this.seed + 77, 2);
        const raw = (hill - 0.42) * 14 + (ridge - 0.48) * 10 + (detail - 0.5) * 3.5;
        return Math.max(-4, Math.min(14, Math.round(raw)));
    }

    _fillDeepCaveLayer(ch) {
        const cs = this.chunkSize;
        const rng = createRng((this.seed ^ Math.imul(ch.cx, 918273) ^ Math.imul(ch.cz, 482711) ^ 0x55AA) >>> 0);
        for (let lx = 0; lx < cs; lx++) {
            const wx = ch.cx * cs + lx;
            for (let lz = 0; lz < cs; lz++) {
                const wz = ch.cz * cs + lz;
                for (let wy = this.minY; wy <= this.shallowFloorY; wy++) {
                    if (wy === this.minY) {
                        ch.voxels[this._localIndex(lx, wy, lz)] = BLOCK.BEDROCK;
                        continue;
                    }

                    const n1 = valueNoise3D(wx * 0.075, wy * 0.055, wz * 0.075, this.seed + 19);
                    const n2 = valueNoise3D(wx * 0.13,  wy * 0.14,  wz * 0.13,  this.seed + 53);
                    const deadEndMask = valueNoise3D(wx * 0.045, wy * 0.09, wz * 0.045, this.seed + 97);
                    const cavernChamber = (wy <= -16 && wy >= -37) && n1 > 0.62 && deadEndMask > 0.34;
                    const tunnel = Math.abs(n1 - 0.5) < 0.068 && Math.abs(n2 - 0.5) < 0.095 && deadEndMask > 0.36;
                    const verticalShaft = Math.abs(n2 - 0.5) < 0.045 && wy > -34 && n1 > 0.55;

                    const isAir = cavernChamber || tunnel || verticalShaft;
                    if (isAir) {
                        ch.voxels[this._localIndex(lx, wy, lz)] = wy <= this.lavaLevel ? BLOCK.LAVA : BLOCK.AIR;
                    } else {
                        const r = rng();
                        let id = wy <= -20 ? BLOCK.DEEPSLATE : BLOCK.STONE;
                        if (wy > -26 && wy < -14 && r > 0.86) id = BLOCK.GRANITE;

                        if (wy <= -30 && r > 0.945) id = BLOCK.DIAMOND_ORE;
                        else if (wy <= -26 && r > 0.935) id = BLOCK.EMERALD_ORE;
                        else if (wy <= -22 && r > 0.918) id = BLOCK.REDSTONE_ORE;
                        else if (wy <= -18 && r > 0.90) id = BLOCK.GOLD_ORE;
                        else if (r > 0.88) id = BLOCK.IRON_ORE;
                        else if (r > 0.86) id = BLOCK.COAL_ORE;
                        ch.voxels[this._localIndex(lx, wy, lz)] = id;
                    }
                }
            }
        }

        ch.hasDeepCaves = true;
        ch.dirty = true;
    }

    unlockDeepCaves() {
        if (this.deepCavesUnlocked) return false;
        this.deepCavesUnlocked = true;
        for (const ch of this.chunks.values()) {
            this._fillDeepCaveLayer(ch);
        }

        const pcx = this.lastCenterCx || 0;
        const pcz = this.lastCenterCz || 0;
        for (let dx = -1; dx <= 1; dx++) {
            for (let dz = -1; dz <= 1; dz++) {
                const ch = this.chunks.get(this._chunkKey(pcx + dx, pcz + dz));
                if (ch) this._rebuildChunkMesh(ch);
            }
        }
        return true;
    }

    _ensureChunkData(cx, cz) {
        const key = this._chunkKey(cx, cz);
        let ch = this.chunks.get(key);
        if (ch) return ch;

        const cs = this.chunkSize;
        const voxels = new Uint8Array(cs * this.sizeY * cs);
        const rng = createRng((this.seed ^ Math.imul(cx, 73856093) ^ Math.imul(cz, 19349663)) >>> 0);
        const treeSpots = [];

        for (let lx = 0; lx < cs; lx++) {
            const wx = cx * cs + lx;
            for (let lz = 0; lz < cs; lz++) {
                const wz = cz * cs + lz;
                const sy = this._surfaceHeightAt(wx, wz);

                for (let wy = this.shallowFloorY; wy <= sy; wy++) {
                    let id = BLOCK.STONE;
                    if (wy === this.shallowFloorY && !this.deepCavesUnlocked) {
                        id = BLOCK.BEDROCK;
                    } else if (wy === sy) {
                        if (sy <= this.waterLevel + 1) id = BLOCK.SAND;
                        else if (sy >= 10) id = BLOCK.STONE;
                        else id = BLOCK.GRASS;
                    } else if (wy >= sy - 2) {
                        id = sy <= this.waterLevel + 1 ? BLOCK.SAND : BLOCK.DIRT;
                    } else {

                        const upperCave = valueNoise3D(wx * 0.11, wy * 0.12, wz * 0.11, this.seed + 7);
                        if (wy < sy - 2 && wy > this.shallowFloorY + 1 && upperCave > 0.72) {
                            id = BLOCK.AIR;
                        } else {
                            const r = rng();
                            if (wy <= -7 && r > 0.96) id = BLOCK.DIAMOND_ORE;
                            else if (wy <= -4 && r > 0.945) id = BLOCK.GOLD_ORE;
                            else if (wy <= 1 && r > 0.92) id = BLOCK.IRON_ORE;
                            else if (r > 0.905) id = BLOCK.COAL_ORE;
                        }
                    }
                    voxels[this._localIndex(lx, wy, lz)] = id;
                }

                if (sy < this.waterLevel) {
                    for (let wy = sy + 1; wy <= this.waterLevel; wy++) {
                        voxels[this._localIndex(lx, wy, lz)] = BLOCK.WATER;
                    }
                }

                if (
                    lx >= 2 && lx <= cs - 3 && lz >= 2 && lz <= cs - 3 &&
                    sy > this.waterLevel + 1 && sy < 9 && Math.hypot(wx, wz) > 4.5 && rng() < 0.028
                ) {
                    let ok = true;
                    for (const [tx, tz] of treeSpots) {
                        if (Math.abs(tx - lx) + Math.abs(tz - lz) < 5) { ok = false; break; }
                    }
                    if (ok) treeSpots.push([lx, lz, sy]);
                }
            }
        }

        for (const [lx, lz, sy] of treeSpots) {
            const height = 4 + Math.floor(rng() * 2);
            const baseY = sy + 1;
            if (baseY + height + 2 > this.maxY) continue;
            voxels[this._localIndex(lx, sy, lz)] = BLOCK.DIRT;
            for (let y = 0; y < height; y++) voxels[this._localIndex(lx, baseY + y, lz)] = BLOCK.OAK_LOG;
            const canopyBase = baseY + height - 2;
            for (let dy = 0; dy <= 3; dy++) {
                const rad = dy <= 1 ? 2 : 1;
                const wy = canopyBase + dy;
                if (wy > this.maxY) continue;
                for (let dx = -rad; dx <= rad; dx++) {
                    for (let dz = -rad; dz <= rad; dz++) {
                        if (dx === 0 && dz === 0 && dy < 2) continue;
                        if (Math.abs(dx) === rad && Math.abs(dz) === rad && (dy === 3 || rng() > 0.45)) continue;
                        const tx = lx + dx, tz = lz + dz;
                        if (tx < 0 || tx >= cs || tz < 0 || tz >= cs) continue;
                        const idx = this._localIndex(tx, wy, tz);
                        if (voxels[idx] === BLOCK.AIR) voxels[idx] = BLOCK.OAK_LEAVES;
                    }
                }
            }
        }

        ch = { cx, cz, key, voxels, group: new THREE.Group(), dirty: true, meshed: false, hasDeepCaves: false };
        if (this.deepCavesUnlocked) {
            this._fillDeepCaveLayer(ch);
        }
        this.chunks.set(key, ch);
        return ch;
    }

    updateChunks(playerX, playerZ, maxBuildPerFrame = 2) {
        const cs = this.chunkSize;
        const pcx = Math.floor(Math.round(playerX) / cs);
        const pcz = Math.floor(Math.round(playerZ) / cs);
        const r = this.renderRadius;

        const toBuild = [];
        for (let dx = -r; dx <= r; dx++) {
            for (let dz = -r; dz <= r; dz++) {
                const cx = pcx + dx, cz = pcz + dz;
                const key = this._chunkKey(cx, cz);
                const ch = this.chunks.get(key);
                if (!ch) toBuild.push({ cx, cz, dist: dx * dx + dz * dz, isNew: true });
                else {
                    if (!ch.group.parent) this.chunkRoot.add(ch.group);
                    if (ch.dirty || !ch.meshed) toBuild.push({ cx, cz, dist: dx * dx + dz * dz, isNew: false });
                }
            }
        }

        if (toBuild.length > 0) {
            toBuild.sort((a, b) => a.dist - b.dist);
            let built = 0;
            for (const item of toBuild) {
                if (built >= maxBuildPerFrame) break;
                const ch = this._ensureChunkData(item.cx, item.cz);
                if (!ch.group.parent) this.chunkRoot.add(ch.group);
                this._rebuildChunkMesh(ch);
                if (item.isNew) {
                    for (const [nx, nz] of [[1,0],[-1,0],[0,1],[0,-1]]) {
                        const nch = this.chunks.get(this._chunkKey(item.cx + nx, item.cz + nz));
                        if (nch && nch.meshed) nch.dirty = true;
                    }
                }
                built++;
            }
        }

        if (pcx !== this.lastCenterCx || pcz !== this.lastCenterCz) {
            this.lastCenterCx = pcx;
            this.lastCenterCz = pcz;
            const unloadR = r + 1;
            for (const ch of this.chunks.values()) {
                if (Math.abs(ch.cx - pcx) > unloadR || Math.abs(ch.cz - pcz) > unloadR) {
                    if (ch.group.parent) this.chunkRoot.remove(ch.group);
                }
            }
        }
    }

    ensureChunkQuietly(cx, cz) {
        return this._ensureChunkData(cx, cz);
    }

    applyNormalChunkRadius(playerX, playerZ) {
        const cs = this.chunkSize;
        const pcx = Math.floor(Math.round(playerX) / cs);
        const pcz = Math.floor(Math.round(playerZ) / cs);
        const r = this.renderRadius;
        this.lastCenterCx = pcx;
        this.lastCenterCz = pcz;
        const unloadR = r + 1;
        for (const ch of this.chunks.values()) {
            if (Math.abs(ch.cx - pcx) > unloadR || Math.abs(ch.cz - pcz) > unloadR) {
                if (ch.group.parent) this.chunkRoot.remove(ch.group);
            } else if (!ch.group.parent && ch.meshed) {
                this.chunkRoot.add(ch.group);
            }
        }
    }

    _disposeChunkGroup(group) {
        while (group.children.length > 0) {
            const child = group.children.pop();
            if (child.geometry) child.geometry.dispose();
        }
    }

    _rebuildChunkMesh(ch) {
        this._disposeChunkGroup(ch.group);
        if (!ch.group.parent) this.chunkRoot.add(ch.group);

        const cs = this.chunkSize;
        const baseX = ch.cx * cs;
        const baseZ = ch.cz * cs;
        const minLoopY = this.deepCavesUnlocked ? this.minY : this.shallowFloorY;
        const buckets = new Map();
        const getBucket = (key) => {
            let b = buckets.get(key);
            if (!b) {
                b = { positions: [], normals: [], uvs: [], colors: [], indices: [], vertCount: 0 };
                buckets.set(key, b);
            }
            return b;
        };

        const aoSolid = (wx, wy, wz) => {
            const id = this.getBlock(wx, wy, wz);
            return id !== BLOCK.AIR && id !== BLOCK.WATER && id !== BLOCK.LAVA && id !== BLOCK.GLASS && id !== BLOCK.TORCH;
        };

        const torchGroup = [];

        for (let wy = minLoopY; wy <= this.maxY; wy++) {
            for (let lz = 0; lz < cs; lz++) {
                const wz = baseZ + lz;
                for (let lx = 0; lx < cs; lx++) {
                    const id = ch.voxels[this._localIndex(lx, wy, lz)];
                    if (id === BLOCK.AIR) continue;
                    const wx = baseX + lx;

                    if (id === BLOCK.TORCH) {
                        torchGroup.push([wx, wy, wz]);
                        continue;
                    }

                    const isWater = id === BLOCK.WATER;
                    const isLava = id === BLOCK.LAVA;
                    const isGlass = id === BLOCK.GLASS;
                    const isLeaves = id === BLOCK.OAK_LEAVES;

                    for (let f = 0; f < 6; f++) {
                        const face = FACES[f];
                        const nx = wx + face.dir[0];
                        const ny = wy + face.dir[1];
                        const nz = wz + face.dir[2];
                        const neighbor = this.getBlock(nx, ny, nz);

                        if (isWater || isLava) {
                            if (neighbor === id || this.isOpaqueForCulling(neighbor)) continue;
                            if (f !== 0 && neighbor !== BLOCK.AIR) continue;
                        } else if (isGlass) {
                            if (neighbor === BLOCK.GLASS || this.isOpaqueForCulling(neighbor)) continue;
                        } else if (!isLeaves && this.isOpaqueForCulling(neighbor)) {
                            continue;
                        } else if (isLeaves && this.isOpaqueForCulling(neighbor)) {
                            continue;
                        }

                        const matKey = this._texKeyForFace(id, face.role);
                        const bucket = getBucket(matKey);
                        const baseVert = bucket.vertCount;
                        const topOff = ((isWater || isLava) && f === 0) ? -0.14 : 0;

                        const cornerAO = [0, 0, 0, 0];
                        for (let c = 0; c < 4; c++) {
                            const corner = face.corners[c];
                            let aoFactor = 1.0;
                            if (!isWater && !isLava && !isGlass) {
                                const s1 = aoSolid(wx + corner.ao[0][0], wy + corner.ao[0][1], wz + corner.ao[0][2]) ? 1 : 0;
                                const s2 = aoSolid(wx + corner.ao[1][0], wy + corner.ao[1][1], wz + corner.ao[1][2]) ? 1 : 0;
                                const cn = aoSolid(wx + corner.ao[2][0], wy + corner.ao[2][1], wz + corner.ao[2][2]) ? 1 : 0;
                                aoFactor = AO_CURVE[(s1 && s2) ? 3 : (s1 + s2 + cn)];
                            }
                            cornerAO[c] = aoFactor;
                            const shade = face.shade * aoFactor;
                            let r = shade, g = shade, bl = shade;
                            if (isLeaves) {
                                const tint = 0.90 + ((Math.abs(wx * 13 + wy * 7 + wz * 19) % 5) * 0.04);
                                r *= tint * 0.96; g *= tint; bl *= tint * 0.94;
                            }
                            const py = wy + corner.pos[1] + (corner.pos[1] > 0 && (isWater || isLava) ? topOff : 0);
                            bucket.positions.push(wx + corner.pos[0], py, wz + corner.pos[2]);
                            bucket.normals.push(face.dir[0], face.dir[1], face.dir[2]);
                            bucket.uvs.push(corner.uv[0], corner.uv[1]);
                            bucket.colors.push(r, g, bl);
                        }

                        if (cornerAO[0] + cornerAO[2] > cornerAO[1] + cornerAO[3]) {
                            bucket.indices.push(baseVert, baseVert + 1, baseVert + 2, baseVert, baseVert + 2, baseVert + 3);
                        } else {
                            bucket.indices.push(baseVert + 1, baseVert + 2, baseVert + 3, baseVert + 1, baseVert + 3, baseVert);
                        }
                        bucket.vertCount += 4;
                    }
                }
            }
        }

        for (const [key, b] of buckets.entries()) {
            if (b.indices.length === 0) continue;
            const geom = new THREE.BufferGeometry();
            geom.setAttribute('position', new THREE.Float32BufferAttribute(b.positions, 3));
            geom.setAttribute('normal', new THREE.Float32BufferAttribute(b.normals, 3));
            geom.setAttribute('uv', new THREE.Float32BufferAttribute(b.uvs, 2));
            if (key !== 'lava' && key !== 'glowstone') {
                geom.setAttribute('color', new THREE.Float32BufferAttribute(b.colors, 3));
            }
            geom.setIndex(b.indices);
            geom.computeBoundingSphere();
            const mesh = new THREE.Mesh(geom, this.materials[key] || this.materials.dirt);
            if (key === 'water' || key === 'lava') mesh.renderOrder = 2;
            else if (key === 'glass') mesh.renderOrder = 1;
            ch.group.add(mesh);
        }

        if (torchGroup.length > 0) {
            const stickGeom = new THREE.BoxGeometry(0.14, 0.56, 0.14);
            const stickMat = new THREE.MeshBasicMaterial({ color: 0x8c6030 });
            const flameGeom = new THREE.BoxGeometry(0.18, 0.18, 0.18);
            const flameMat = new THREE.MeshBasicMaterial({ color: 0xffe45c });
            for (const [wx, wy, wz] of torchGroup) {
                const s = new THREE.Mesh(stickGeom, stickMat);
                s.position.set(wx, wy - 0.22, wz);
                const fl = new THREE.Mesh(flameGeom, flameMat);
                fl.position.set(wx, wy + 0.12, wz);
                ch.group.add(s, fl);
            }
        }

        ch.dirty = false;
        ch.meshed = true;
    }

    _rebuildAround(wx, wz) {
        const { cx, cz, lx, lz } = this._worldToChunk(wx, wz);
        const ch = this.chunks.get(this._chunkKey(cx, cz));
        if (ch) this._rebuildChunkMesh(ch);
        if (lx === 0) { const n = this.chunks.get(this._chunkKey(cx - 1, cz)); if (n) this._rebuildChunkMesh(n); }
        else if (lx === this.chunkSize - 1) { const n = this.chunks.get(this._chunkKey(cx + 1, cz)); if (n) this._rebuildChunkMesh(n); }
        if (lz === 0) { const n = this.chunks.get(this._chunkKey(cx, cz - 1)); if (n) this._rebuildChunkMesh(n); }
        else if (lz === this.chunkSize - 1) { const n = this.chunks.get(this._chunkKey(cx, cz + 1)); if (n) this._rebuildChunkMesh(n); }
    }

    getBlock(x, y, z) {
        const wy = Math.round(y);
        if (wy < this.minY || wy > this.maxY) return BLOCK.AIR;
        const { cx, cz, lx, lz } = this._worldToChunk(Math.round(x), Math.round(z));
        const ch = this.chunks.get(this._chunkKey(cx, cz));
        if (!ch) return BLOCK.AIR;
        return ch.voxels[this._localIndex(lx, wy, lz)];
    }

    isSolid(x, y, z) { return Boolean(BLOCK_INFO[this.getBlock(x, y, z)]?.solid); }
    isWater(x, y, z) { return this.getBlock(x, y, z) === BLOCK.WATER; }
    isLava(x, y, z) { return this.getBlock(x, y, z) === BLOCK.LAVA; }
    isOpaqueForCulling(id) { return id !== BLOCK.AIR && !BLOCK_INFO[id]?.transparent; }

    getSurfaceY(x, z) {
        const { cx, cz, lx, lz } = this._worldToChunk(Math.round(x), Math.round(z));
        const ch = this._ensureChunkData(cx, cz);
        for (let wy = this.maxY; wy >= this.shallowFloorY; wy--) {
            if (BLOCK_INFO[ch.voxels[this._localIndex(lx, wy, lz)]]?.solid) return wy;
        }
        return this.waterLevel;
    }

    findCaveSpawnSpot(px, pz) {
        if (!this.deepCavesUnlocked) return null;
        for (let tries = 0; tries < 24; tries++) {
            const wx = Math.round(px + (Math.random() - 0.5) * 32);
            const wz = Math.round(pz + (Math.random() - 0.5) * 32);
            if (Math.hypot(wx - px, wz - pz) < 6) continue;
            for (let wy = this.shallowFloorY - 2; wy >= this.minY + 2; wy--) {
                if (this.getBlock(wx, wy, wz) === BLOCK.AIR &&
                    this.getBlock(wx, wy + 1, wz) === BLOCK.AIR &&
                    this.isSolid(wx, wy - 1, wz)) {
                    return { x: wx, y: wy - 0.45, z: wz };
                }
            }
        }
        return null;
    }

    placeBlock(x, y, z, type, trackEdit = true) {
        const wx = Math.round(x), wy = Math.round(y), wz = Math.round(z);
        if (wy < this.minY || wy > this.maxY) return false;
        const { cx, cz, lx, lz } = this._worldToChunk(wx, wz);
        const ch = this._ensureChunkData(cx, cz);
        const idx = this._localIndex(lx, wy, lz);
        const existing = ch.voxels[idx];
        if (existing !== BLOCK.AIR && existing !== BLOCK.WATER && existing !== BLOCK.LAVA) return false;
        ch.voxels[idx] = type;
        if (trackEdit) this.edits.set(`${wx},${wy},${wz}`, type);
        this._rebuildAround(wx, wz);
        return true;
    }

    setBlockSilent(x, y, z, type, trackEdit = false) {
        const wx = Math.round(x), wy = Math.round(y), wz = Math.round(z);
        if (wy < this.minY || wy > this.maxY) return false;
        const { cx, cz, lx, lz } = this._worldToChunk(wx, wz);
        const ch = this._ensureChunkData(cx, cz);
        const idx = this._localIndex(lx, wy, lz);
        ch.voxels[idx] = type;
        if (trackEdit) this.edits.set(`${wx},${wy},${wz}`, type);
        this._rebuildAround(wx, wz);
        return true;
    }

    exportEdits() {
        const out = {};
        for (const [key, val] of this.edits.entries()) {
            out[key] = val;
        }
        return out;
    }

    applySavedEdits(editsObj) {
        if (!editsObj || typeof editsObj !== 'object') return;
        const touched = new Set();
        for (const [key, blockId] of Object.entries(editsObj)) {
            const parts = key.split(',');
            if (parts.length !== 3) continue;
            const wx = Math.round(Number(parts[0]));
            const wy = Math.round(Number(parts[1]));
            const wz = Math.round(Number(parts[2]));
            const id = Math.max(0, Math.min(30, Math.floor(Number(blockId) || 0)));
            if (!Number.isFinite(wx) || !Number.isFinite(wy) || !Number.isFinite(wz)) continue;
            if (wy < this.minY || wy > this.maxY) continue;
            const { cx, cz, lx, lz } = this._worldToChunk(wx, wz);
            const ch = this._ensureChunkData(cx, cz);
            ch.voxels[this._localIndex(lx, wy, lz)] = id;
            this.edits.set(`${wx},${wy},${wz}`, id);
            touched.add(this._chunkKey(cx, cz));
            if (lx === 0) touched.add(this._chunkKey(cx - 1, cz));
            if (lx === this.chunkSize - 1) touched.add(this._chunkKey(cx + 1, cz));
            if (lz === 0) touched.add(this._chunkKey(cx, cz - 1));
            if (lz === this.chunkSize - 1) touched.add(this._chunkKey(cx, cz + 1));
        }
        for (const ck of touched) {
            const ch = this.chunks.get(ck);
            if (ch) this._rebuildChunkMesh(ch);
        }
    }

    breakBlock(x, y, z, spawnDrop = true, trackEdit = true) {
        const wx = Math.round(x), wy = Math.round(y), wz = Math.round(z);
        if (wy < this.minY || wy > this.maxY) return BLOCK.AIR;
        const { cx, cz, lx, lz } = this._worldToChunk(wx, wz);
        const ch = this.chunks.get(this._chunkKey(cx, cz));
        if (!ch) return BLOCK.AIR;
        const idx = this._localIndex(lx, wy, lz);
        const id = ch.voxels[idx];
        if (id === BLOCK.AIR || id === BLOCK.WATER || id === BLOCK.LAVA || id === BLOCK.BEDROCK) return BLOCK.AIR;

        const info = BLOCK_INFO[id];
        ch.voxels[idx] = BLOCK.AIR;
        if (trackEdit) this.edits.set(`${wx},${wy},${wz}`, BLOCK.AIR);
        this._rebuildAround(wx, wz);

        const mat = this.blockCubeMaterials[id] || this.materials.dirt;
        const pMat = Array.isArray(mat) ? mat[0] : mat;
        for (let i = 0; i < 14; i++) {
            const p = new THREE.Mesh(this.particleGeom, pMat);
            p.position.set(wx + (Math.random() - 0.5) * 0.85, wy + (Math.random() - 0.5) * 0.85, wz + (Math.random() - 0.5) * 0.85);
            p.userData = { velocity: new THREE.Vector3((Math.random() - 0.5) * 4.8, 2.2 + Math.random() * 3.8, (Math.random() - 0.5) * 4.8), life: 0.45 + Math.random() * 0.45 };
            this.scene.add(p); this.particles.push(p);
        }

        if (spawnDrop && info.drop !== BLOCK.AIR) {
            this.spawnDrop(wx, wy + 0.05, wz, info.drop);
        }
        return info.drop;
    }

    spawnDrop(x, y, z, itemId, count = 1, asStack = false) {
        const copies = asStack ? 1 : count;
        const stackSize = asStack ? Math.max(1, count) : 1;
        for (let i = 0; i < copies; i++) {
            const mat = this.blockCubeMaterials[itemId] ||
                new THREE.MeshBasicMaterial({ color: ITEM_META[itemId]?.color || 0xffffff });
            const item = new THREE.Mesh(this.dropGeom, mat);
            item.position.set(x + (Math.random() - 0.5) * 0.45, y, z + (Math.random() - 0.5) * 0.45);
            item.userData = {
                type: itemId,
                count: stackSize,
                velocity: new THREE.Vector3((Math.random() - 0.5) * 3.4, 3.6 + Math.random() * 1.2, (Math.random() - 0.5) * 3.4),
                age: 0, restY: y - 0.25
            };
            this.scene.add(item);
            this.droppedItems.push(item);
        }
    }

    spawnHitChip(x, y, z, nx, ny, nz, blockId) {
        const mat = this.blockCubeMaterials[blockId] || this.materials.dirt;
        const pMat = Array.isArray(mat) ? mat[0] : mat;
        for (let i = 0; i < 2; i++) {
            const p = new THREE.Mesh(this.particleGeom, pMat);
            p.scale.setScalar(0.55);
            p.position.set(x + nx * 0.52 + (Math.random() - 0.5) * 0.45, y + ny * 0.52 + (Math.random() - 0.5) * 0.45, z + nz * 0.52 + (Math.random() - 0.5) * 0.45);
            p.userData = { velocity: new THREE.Vector3(nx * 1.8 + (Math.random() - 0.5) * 2.2, 1.5 + Math.random() * 2.0, nz * 1.8 + (Math.random() - 0.5) * 2.2), life: 0.22 + Math.random() * 0.16 };
            this.scene.add(p); this.particles.push(p);
        }
    }

    spawnBurst(x, y, z, colorHex, count = 8) {
        const mat = new THREE.MeshBasicMaterial({ color: colorHex });
        for (let i = 0; i < count; i++) {
            const p = new THREE.Mesh(this.particleGeom, mat);
            p.scale.setScalar(0.6);
            p.position.set(x + (Math.random() - 0.5) * 0.5, y + (Math.random() - 0.5) * 0.5, z + (Math.random() - 0.5) * 0.5);
            p.userData = { velocity: new THREE.Vector3((Math.random() - 0.5) * 3.5, 2.0 + Math.random() * 3.0, (Math.random() - 0.5) * 3.5), life: 0.4 + Math.random() * 0.35 };
            this.scene.add(p); this.particles.push(p);
        }
    }

    raycast(origin, direction, maxDist = 5.5) {
        const dx = direction.x, dy = direction.y, dz = direction.z;
        let x = Math.round(origin.x), y = Math.round(origin.y), z = Math.round(origin.z);
        const stepX = dx > 0 ? 1 : (dx < 0 ? -1 : 0);
        const stepY = dy > 0 ? 1 : (dy < 0 ? -1 : 0);
        const stepZ = dz > 0 ? 1 : (dz < 0 ? -1 : 0);
        const tDeltaX = stepX !== 0 ? Math.abs(1 / dx) : Infinity;
        const tDeltaY = stepY !== 0 ? Math.abs(1 / dy) : Infinity;
        const tDeltaZ = stepZ !== 0 ? Math.abs(1 / dz) : Infinity;
        let tMaxX = stepX !== 0 ? ((x + stepX * 0.5) - origin.x) / dx : Infinity;
        let tMaxY = stepY !== 0 ? ((y + stepY * 0.5) - origin.y) / dy : Infinity;
        let tMaxZ = stepZ !== 0 ? ((z + stepZ * 0.5) - origin.z) / dz : Infinity;
        let nx = 0, ny = 0, nz = 0, dist = 0;

        for (let i = 0; i < 64 && dist <= maxDist; i++) {
            const id = this.getBlock(x, y, z);
            if (id !== BLOCK.AIR && id !== BLOCK.WATER && id !== BLOCK.LAVA) {
                return { x: x + 0, y: y + 0, z: z + 0, nx, ny, nz, type: id, distance: dist };
            }
            if (tMaxX < tMaxY && tMaxX < tMaxZ) { dist = tMaxX; tMaxX += tDeltaX; x += stepX; nx = -stepX; ny = 0; nz = 0; }
            else if (tMaxY < tMaxZ) { dist = tMaxY; tMaxY += tDeltaY; y += stepY; nx = 0; ny = -stepY; nz = 0; }
            else { dist = tMaxZ; tMaxZ += tDeltaZ; z += stepZ; nx = 0; ny = 0; nz = -stepZ; }
        }
        return null;
    }

    updateEntities(delta, playerPos, onPickup) {
        const g = 18.0;
        for (let i = this.particles.length - 1; i >= 0; i--) {
            const p = this.particles[i];
            p.userData.life -= delta;
            p.userData.velocity.y -= g * delta;
            const nx = p.position.x + p.userData.velocity.x * delta;
            const ny = p.position.y + p.userData.velocity.y * delta;
            const nz = p.position.z + p.userData.velocity.z * delta;
            if (this.isSolid(nx, ny - 0.09, nz)) {
                p.userData.velocity.y = Math.abs(p.userData.velocity.y) * 0.25;
                p.userData.velocity.x *= 0.6; p.userData.velocity.z *= 0.6;
            } else { p.position.set(nx, ny, nz); }
            p.scale.setScalar(Math.min(1, Math.max(0.01, p.userData.life * 1.6)));
            if (p.userData.life <= 0) { this.scene.remove(p); this.particles.splice(i, 1); }
        }

        for (let i = this.droppedItems.length - 1; i >= 0; i--) {
            const item = this.droppedItems[i];
            const ud = item.userData;
            ud.age += delta;
            item.rotation.y += delta * 2.2;
            ud.velocity.y -= 16.0 * delta;
            ud.velocity.x *= Math.max(0, 1 - 6.0 * delta);
            ud.velocity.z *= Math.max(0, 1 - 6.0 * delta);
            const nx = item.position.x + ud.velocity.x * delta;
            const nz = item.position.z + ud.velocity.z * delta;
            if (!this.isSolid(nx, item.position.y, item.position.z)) item.position.x = nx; else ud.velocity.x = 0;
            if (!this.isSolid(item.position.x, item.position.y, nz)) item.position.z = nz; else ud.velocity.z = 0;
            const ny = item.position.y + ud.velocity.y * delta;
            if (this.isSolid(item.position.x, ny - 0.22, item.position.z) && ud.velocity.y <= 0) {
                ud.restY = Math.round(ny - 0.22) + 0.76;
                item.position.y = ud.restY + Math.sin(ud.age * 3.5) * 0.08;
                ud.velocity.y = 0;
            } else { item.position.y = ny; }

            const dx = playerPos.x - item.position.x;
            const dy = (playerPos.y - 0.6) - item.position.y;
            const dz = playerPos.z - item.position.z;
            const dist = Math.hypot(dx, dy, dz);
            if (ud.age > 0.25 && dist < 2.6) {
                const pull = (1 - dist / 2.6) * 10 * delta;
                item.position.x += (dx / Math.max(0.01, dist)) * pull;
                item.position.y += (dy / Math.max(0.01, dist)) * pull;
                item.position.z += (dz / Math.max(0.01, dist)) * pull;
            }
            if (ud.age > 0.25 && dist < 1.15) {
                if (onPickup(ud.type, ud.count || 1)) { this.scene.remove(item); this.droppedItems.splice(i, 1); }
            } else if (item.position.y < this.minY - 8 || ud.age > 180) {
                this.scene.remove(item); this.droppedItems.splice(i, 1);
            }
        }
    }

    clearEntities() {
        while (this.particles.length > 0) this.scene.remove(this.particles.pop());
        while (this.droppedItems.length > 0) this.scene.remove(this.droppedItems.pop());
    }
}
