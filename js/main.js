import { Game } from './game.js';
import { RECIPES, ITEM_META } from './recipes.js';
import { getItemName } from './world.js';
import { validateUsername } from './multiplayer.js';

document.addEventListener('DOMContentLoaded', () => {
    const uiContainer = document.getElementById('uiContainer');
    const launcherScreen = document.getElementById('launcherScreen');
    const loadingScreen = document.getElementById('loadingScreen');
    const loadingBarFill = document.getElementById('loadingBarFill');
    const loadingStageLabel = document.getElementById('loadingStageLabel');
    const loadingElapsed = document.getElementById('loadingElapsed');
    const loadingChecklist = document.getElementById('loadingChecklist');
    const loadingLog = document.getElementById('loadingLog');
    const worldLoadingScreen = document.getElementById('worldLoadingScreen');
    const wlTipText = document.getElementById('wlTipText');
    const wlProgressBar = document.getElementById('wlProgressBar');
    const mainMenu = document.getElementById('mainMenu');
    const worldScreen = document.getElementById('worldScreen');
    const settingsScreen = document.getElementById('settingsScreen');
    const pauseScreen = document.getElementById('pauseScreen');
    const inventoryUI = document.getElementById('inventoryUI');
    const survivalInvWindow = document.getElementById('survivalInvWindow');
    const craftingTableWindow = document.getElementById('craftingTableWindow');
    const chestWindow = document.getElementById('chestWindow');
    const furnaceWindow = document.getElementById('furnaceWindow');
    const recipeBookPanel = document.getElementById('recipeBookPanel');
    const deathScreen = document.getElementById('deathScreen');
    const hud = document.getElementById('hud');
    const crosshair = document.getElementById('crosshair');
    const bowChargeWrap = document.getElementById('bowChargeWrap');
    const bowChargeFill = document.getElementById('bowChargeFill');
    const itemNameToast = document.getElementById('itemNameToast');
    const worldToast = document.getElementById('worldToast');
    const toastCornerIcon = document.getElementById('toastCornerIcon');
    const toastMainIcon = document.getElementById('toastMainIcon');
    const toastTitle = document.getElementById('toastTitle');
    const toastSub = document.getElementById('toastSub');
    const debugOverlay = document.getElementById('debugOverlay');
    const cursorGhost = document.getElementById('cursorGhost');
    const recipeTooltip = document.getElementById('recipeTooltip');

    const playMenuButton = document.getElementById('playMenuButton');
    const backToLauncherBtn = document.getElementById('backToLauncherBtn');
    const navPlayBtn = document.getElementById('navPlayBtn');
    const navWorldsBtn = document.getElementById('navWorldsBtn');
    const launcherSettingsBtn = document.getElementById('launcherSettingsBtn');
    const navPlayNowBtn = document.getElementById('navPlayNowBtn');
    const navNewWorldBtn = document.getElementById('navNewWorldBtn');
    const navSoundBtn = document.getElementById('navSoundBtn');
    const betaCardPlayBtn = document.getElementById('betaCardPlayBtn');
    const sidebarPlayBtn = document.getElementById('sidebarPlayBtn');
    const launcherSeedLabel = document.getElementById('launcherSeedLabel');
    const launcherStars = document.getElementById('launcherStars');
    const settingsButton = document.getElementById('settingsButton');
    const settingsBackButton = document.getElementById('settingsBackButton');
    const pauseSettingsButton = document.getElementById('pauseSettingsButton');
    const createWorldButton = document.getElementById('createWorldButton');
    const newSeedButton = document.getElementById('newSeedButton');
    const backButton = document.getElementById('backButton');
    const resumeButton = document.getElementById('resumeButton');
    const pauseRegenButton = document.getElementById('pauseRegenButton');
    const quitToMenuButton = document.getElementById('quitToMenuButton');
    const closeInventoryButton = document.getElementById('closeInventoryButton');
    const closeTableButton = document.getElementById('closeTableButton');
    const respawnButton = document.getElementById('respawnButton');
    const worldSeedLabel = document.getElementById('worldSeedLabel');
    const toggleRecipeBookBtn = document.getElementById('toggleRecipeBookBtn');
    const toggleRecipeBookBtn3x3 = document.getElementById('toggleRecipeBookBtn3x3');

    const navServersBtn = document.getElementById('navServersBtn');
    const multiplayerMenuBtn = document.getElementById('multiplayerMenuBtn');
    const multiplayerScreen = document.getElementById('multiplayerScreen');
    const mpUsernameSetup = document.getElementById('mpUsernameSetup');
    const mpUsernameInput = document.getElementById('mpUsernameInput');
    const mpSetUsernameBtn = document.getElementById('mpSetUsernameBtn');
    const mpAuthBar = document.getElementById('mpAuthBar');
    const mpUserLabel = document.getElementById('mpUserLabel');
    const mpAuthBtn = document.getElementById('mpAuthBtn');
    const mpStatusMsg = document.getElementById('mpStatusMsg');
    const mpSignedInControls = document.getElementById('mpSignedInControls');
    const mpCreateNameInput = document.getElementById('mpCreateNameInput');
    const mpCreateRoomBtn = document.getElementById('mpCreateRoomBtn');
    const mpJoinCodeInput = document.getElementById('mpJoinCodeInput');
    const mpJoinCodeBtn = document.getElementById('mpJoinCodeBtn');
    const mpRefreshRoomsBtn = document.getElementById('mpRefreshRoomsBtn');
    const mpRoomList = document.getElementById('mpRoomList');
    const mpBackButton = document.getElementById('mpBackButton');
    const pauseLeaveRoomBtn = document.getElementById('pauseLeaveRoomBtn');
    const mpHudBadge = document.getElementById('mpHudBadge');
    const mpHudCode = document.getElementById('mpHudCode');
    const mpHudCount = document.getElementById('mpHudCount');
    const mpChatBox = document.getElementById('mpChatBox');
    const mpChatLog = document.getElementById('mpChatLog');
    const mpChatInputRow = document.getElementById('mpChatInputRow');
    const mpChatInput = document.getElementById('mpChatInput');

    const sensSlider = document.getElementById('sensSlider');
    const sensValue = document.getElementById('sensValue');
    const fovSlider = document.getElementById('fovSlider');
    const fovValue = document.getElementById('fovValue');
    const fogSlider = document.getElementById('fogSlider');
    const fogValue = document.getElementById('fogValue');
    const timeSelect = document.getElementById('timeSelect');
    const soundToggle = document.getElementById('soundToggle');

    const hotbarEl = document.getElementById('hotbar');
    const invHotbarEl = document.getElementById('invHotbarGrid');
    const invGridEl = document.getElementById('inventoryGrid');
    const craftGridEl = document.getElementById('craftGrid');
    const craftResultEl = document.getElementById('craftResultSlot');
    const armorSlotsEl = document.getElementById('armorSlots');
    const offhandSlotEl = document.getElementById('offhandSlot');

    const tableHotbarEl = document.getElementById('tableHotbarGrid');
    const tableInvGridEl = document.getElementById('tableInventoryGrid');
    const craftGrid3x3El = document.getElementById('craftGrid3x3');
    const craftResult3x3El = document.getElementById('craftResultSlot3x3');

    const chestGridEl = document.getElementById('chestGrid');
    const chestInvGridEl = document.getElementById('chestInventoryGrid');
    const chestHotbarEl = document.getElementById('chestHotbarGrid');
    const closeChestButton = document.getElementById('closeChestButton');

    const furnaceInputEl = document.getElementById('furnaceInputSlot');
    const furnaceFuelEl = document.getElementById('furnaceFuelSlot');
    const furnaceOutputEl = document.getElementById('furnaceOutputSlot');
    const furnaceFlameFill = document.getElementById('furnaceFlameFill');
    const furnaceArrowFill = document.getElementById('furnaceArrowFill');
    const furnaceInvGridEl = document.getElementById('furnaceInventoryGrid');
    const furnaceHotbarEl = document.getElementById('furnaceHotbarGrid');
    const closeFurnaceButton = document.getElementById('closeFurnaceButton');

    const worldSyncStatus = document.getElementById('worldSyncStatus');
    const worldRefreshBtn = document.getElementById('worldRefreshBtn');
    const newWorldNameInput = document.getElementById('newWorldNameInput');
    const newWorldSeedInput = document.getElementById('newWorldSeedInput');
    const worldListEl = document.getElementById('worldList');

    const rbTabs = document.querySelectorAll('.rb-tab');
    const rbHeaderTitle = document.getElementById('rbHeaderTitle');
    const rbSearchInput = document.getElementById('rbSearchInput');
    const rbCraftableToggle = document.getElementById('rbCraftableToggle');
    const rbGrid = document.getElementById('recipeGrid');
    const rbPrevPage = document.getElementById('rbPrevPage');
    const rbNextPage = document.getElementById('rbNextPage');
    const rbPageInfo = document.getElementById('rbPageInfo');

    let settingsReturnTo = 'launcher';
    let mpReturnTo = 'launcher';
    let showDebug = false;
    let toastTimer = null;
    let worldToastTimer = null;

    let rbOpen = true;
    let rbCategory = 'building';
    let rbCraftableOnly = false;
    let rbPage = 0;
    const RB_PER_PAGE = 25;

    function hideAllOverlays() {
        if (launcherScreen) launcherScreen.style.display = 'none';
        if (loadingScreen) loadingScreen.style.display = 'none';
        if (worldLoadingScreen) worldLoadingScreen.style.display = 'none';
        mainMenu.style.display = 'none';
        worldScreen.style.display = 'none';
        if (multiplayerScreen) multiplayerScreen.style.display = 'none';
        settingsScreen.style.display = 'none';
        pauseScreen.style.display = 'none';
        inventoryUI.style.display = 'none';
        deathScreen.style.display = 'none';
        recipeTooltip.style.display = 'none';
    }

    function setMpStatus(text, isError = false) {
        if (!mpStatusMsg) return;
        mpStatusMsg.textContent = text || '';
        mpStatusMsg.classList.toggle('error', Boolean(isError));
    }

    function updateMpHudVisibility() {
        const inRoom = Boolean(game.mp?.isInRoom());
        const showDuringPlay = inRoom && (game.gameState === 'playing' || game.gameState === 'paused');
        if (mpHudBadge) mpHudBadge.style.display = showDuringPlay ? 'flex' : 'none';
        if (mpChatBox) mpChatBox.style.display = showDuringPlay ? 'flex' : 'none';
        if (pauseLeaveRoomBtn) pauseLeaveRoomBtn.style.display = inRoom ? 'inline-flex' : 'none';
    }

    function closeChatInput() {
        if (mpChatInputRow) mpChatInputRow.style.display = 'none';
        if (mpChatInput) {
            mpChatInput.value = '';
            mpChatInput.blur();
        }
        if (game.chatOpen) game.setChatOpen(false);
    }

    function openChatInput() {
        if (!game.mp?.isInRoom() || game.gameState !== 'playing') return;
        if (mpChatInputRow) mpChatInputRow.style.display = 'block';
        game.setChatOpen(true);
        if (mpChatInput) mpChatInput.focus();
    }

    function renderChatMessages(messages) {
        if (!mpChatLog) return;
        mpChatLog.innerHTML = '';
        for (const msg of (messages || [])) {
            const line = document.createElement('div');
            line.className = 'mp-chat-line';
            const author = document.createElement('span');
            author.className = 'mp-chat-name';
            author.textContent = `<${msg.name || 'Player'}>`;
            const body = document.createElement('span');
            body.textContent = msg.text || '';
            line.appendChild(author);
            line.appendChild(body);
            mpChatLog.appendChild(line);
        }
        mpChatLog.scrollTop = mpChatLog.scrollHeight;
    }

    function renderMpAuthUI(user, username) {
        if (!mpUserLabel || !mpAuthBtn || !mpSignedInControls) return;
        const cleanName = (username || game.mp?.username || '').trim();
        const ready = Boolean(user && cleanName);
        if (ready) {
            mpUserLabel.textContent = cleanName;
            mpAuthBtn.textContent = 'Change';
            if (mpAuthBar) mpAuthBar.style.display = 'flex';
            if (mpUsernameSetup) mpUsernameSetup.style.display = 'none';
            mpSignedInControls.style.display = 'flex';
        } else {
            mpUserLabel.textContent = '';
            if (mpAuthBar) mpAuthBar.style.display = 'none';
            if (mpUsernameSetup) mpUsernameSetup.style.display = 'flex';
            if (mpUsernameInput && cleanName && !mpUsernameInput.value) {
                mpUsernameInput.value = cleanName;
            }
            mpSignedInControls.style.display = 'none';
        }
    }

    async function refreshOpenRooms() {
        if (!mpRoomList || !game.mp?.user) return;
        setMpStatus('Loading open rooms...');
        mpRoomList.innerHTML = '';
        try {
            const rooms = await game.mp.listOpenRooms();
            if (!rooms.length) {
                const empty = document.createElement('div');
                empty.className = 'mp-empty';
                empty.textContent = 'No open rooms yet. Create one above!';
                mpRoomList.appendChild(empty);
                setMpStatus('');
                return;
            }
            for (const room of rooms) {
                const row = document.createElement('div');
                row.className = 'mp-room-item';

                const info = document.createElement('div');
                info.className = 'mp-room-info';
                const nameEl = document.createElement('div');
                nameEl.className = 'mp-room-name';
                nameEl.textContent = room.name || 'Dreamcraft Room';
                const metaEl = document.createElement('div');
                metaEl.className = 'mp-room-meta';
                metaEl.textContent = `Code: ${room.id} · Seed ${room.seed}`;
                info.appendChild(nameEl);
                info.appendChild(metaEl);

                const joinBtn = document.createElement('button');
                joinBtn.className = 'mc-button small-btn mp-join-btn';
                joinBtn.textContent = 'Join';
                joinBtn.addEventListener('click', () => {
                    runWorldChunkLoader(false, room);
                });

                row.appendChild(info);
                row.appendChild(joinBtn);
                mpRoomList.appendChild(row);
            }
            setMpStatus(`Found ${rooms.length} open room${rooms.length === 1 ? '' : 's'}.`);
        } catch (err) {
            setMpStatus('Could not load rooms. Try again.', true);
            console.error(err);
        }
    }

    function showItemToast(slot) {
        if (!itemNameToast) return;
        if (!slot) {
            itemNameToast.classList.remove('visible');
            return;
        }
        itemNameToast.textContent = getItemName(slot.id);
        itemNameToast.classList.add('visible');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => itemNameToast.classList.remove('visible'), 1600);
    }

    function showWorldToast(message, title = 'Notice', iconId = null) {
        if (!worldToast || !message) return;
        if (toastTitle) toastTitle.textContent = title || 'Notice';
        if (toastSub) toastSub.textContent = message;
        if (toastCornerIcon && game.world?.icons) {
            const tableIcon = game.world.icons[21];
            if (tableIcon) {
                toastCornerIcon.src = tableIcon;
                toastCornerIcon.style.display = 'block';
            } else {
                toastCornerIcon.style.display = 'none';
            }
        }
        if (toastMainIcon && game.world?.icons) {
            const resolved = iconId && game.world.icons[iconId] ? game.world.icons[iconId] : game.world.icons[11];
            if (resolved) {
                toastMainIcon.src = resolved;
                toastMainIcon.style.display = 'block';
            } else {
                toastMainIcon.style.display = 'none';
            }
        }
        worldToast.classList.add('visible');
        clearTimeout(worldToastTimer);
        worldToastTimer = setTimeout(() => worldToast.classList.remove('visible'), 3600);
    }

    function buildLauncherStars() {
        if (!launcherStars) return;
        launcherStars.innerHTML = '';
        for (let i = 0; i < 42; i++) {
            const star = document.createElement('div');
            star.className = 'launcher-star';
            const size = 2 + (i % 3);
            star.style.width = `${size}px`;
            star.style.height = `${size}px`;
            star.style.left = `${(i * 37.3 + 7) % 100}%`;
            star.style.top = `${(i * 23.7 + 5) % 100}%`;
            star.style.animationDelay = `${(i * 0.27) % 3}s`;
            launcherStars.appendChild(star);
        }
    }

    function renderSlotContent(el, item, silhouette = null) {
        el.innerHTML = '';
        if (!item) {
            if (silhouette) {
                const s = document.createElement('span');
                s.className = 'slot-silhouette';
                s.textContent = silhouette;
                el.appendChild(s);
            }
            el.title = '';
            return;
        }
        const iconUrl = game.world.icons[item.id];
        if (iconUrl) {
            const img = document.createElement('img');
            img.src = iconUrl;
            img.alt = getItemName(item.id);
            img.className = 'slot-icon';
            img.draggable = false;
            el.appendChild(img);
        }
        if (item.count > 1) {
            const count = document.createElement('span');
            count.className = 'slot-count';
            count.textContent = String(item.count);
            el.appendChild(count);
        }
        el.title = getItemName(item.id);
    }

    function renderCursorGhost() {
        const inModal = game.gameState === 'inventory' || game.gameState === 'crafting' || game.gameState === 'chest' || game.gameState === 'furnace';
        if (!game.cursorItem || !inModal) {
            cursorGhost.style.display = 'none';
            return;
        }
        cursorGhost.style.display = 'flex';
        renderSlotContent(cursorGhost, game.cursorItem);
    }

    function getFilteredRecipes() {
        const q = (rbSearchInput.value || '').trim().toLowerCase();
        return RECIPES.filter((r) => {
            if (rbCategory !== 'search' && r.category !== rbCategory) return false;
            if (q && rbCategory === 'search') {
                const name = getItemName(r.result.id).toLowerCase();
                if (!name.includes(q)) return false;
            }
            if (rbCraftableOnly && !game.canCraftRecipe(r)) return false;
            return true;
        });
    }

    function showRecipeTooltip(recipe, clientX, clientY) {
        const name = getItemName(recipe.result.id);
        const countLabel = recipe.result.count > 1 ? ` ×${recipe.result.count}` : '';
        const invCounts = game.getInventoryCounts();
        const needsTable = recipe.size === 3 && game.craftMode !== '3x3';

        const ingsHtml = recipe.ingredients.map(([id, needed]) => {
            const have = invCounts[id] || 0;
            const icon = game.world.icons[id] || '';
            const cls = have < needed ? 'tt-ing-row missing' : 'tt-ing-row';
            return `<div class="${cls}"><img src="${icon}" alt=""><span>${getItemName(id)}: ${have}/${needed}</span></div>`;
        }).join('');

        recipeTooltip.innerHTML =
            `<div class="tt-title">${name}${countLabel}</div>` +
            (needsTable ? `<div class="tt-badge">Requires 3×3 Crafting Table</div>` : '') +
            `<div class="tt-ings">${ingsHtml}</div>`;
        recipeTooltip.style.display = 'block';
        positionTooltip(clientX, clientY);
    }

    function positionTooltip(clientX, clientY) {
        if (recipeTooltip.style.display === 'none') return;
        const pad = 14;
        const rect = recipeTooltip.getBoundingClientRect();
        let x = clientX + pad;
        let y = clientY - rect.height * 0.5;
        if (x + rect.width > window.innerWidth - 8) x = clientX - rect.width - pad;
        if (y < 8) y = 8;
        if (y + rect.height > window.innerHeight - 8) y = window.innerHeight - rect.height - 8;
        recipeTooltip.style.left = `${x}px`;
        recipeTooltip.style.top = `${y}px`;
    }

    function renderRecipeBook() {
        recipeBookPanel.style.display = rbOpen ? 'flex' : 'none';
        if (!rbOpen) return;

        rbTabs.forEach((btn) => {
            btn.classList.toggle('active', btn.dataset.cat === rbCategory);
        });

        const isSearch = rbCategory === 'search';
        rbHeaderTitle.style.display = isSearch ? 'none' : 'inline';
        rbSearchInput.style.display = isSearch ? 'block' : 'none';

        rbCraftableToggle.classList.toggle('only-craftable', rbCraftableOnly);
        rbCraftableToggle.querySelector('.rb-filter-label').textContent = rbCraftableOnly ? 'Craft' : 'All';

        const list = getFilteredRecipes();
        const totalPages = Math.max(1, Math.ceil(list.length / RB_PER_PAGE));
        if (rbPage >= totalPages) rbPage = totalPages - 1;
        if (rbPage < 0) rbPage = 0;

        rbPageInfo.textContent = `${rbPage + 1} / ${totalPages}`;
        rbPrevPage.disabled = rbPage <= 0;
        rbNextPage.disabled = rbPage >= totalPages - 1;

        rbGrid.innerHTML = '';
        const slice = list.slice(rbPage * RB_PER_PAGE, (rbPage + 1) * RB_PER_PAGE);
        for (const r of slice) {
            const craftable = game.canCraftRecipe(r);
            const btn = document.createElement('div');
            btn.className = `rb-slot ${craftable ? 'craftable' : 'locked'}`;
            if (r.size === 3 && game.craftMode !== '3x3') btn.classList.add('needs-table');

            const iconUrl = game.world.icons[r.result.id];
            if (iconUrl) {
                const img = document.createElement('img');
                img.src = iconUrl;
                img.alt = getItemName(r.result.id);
                img.className = 'slot-icon';
                img.draggable = false;
                btn.appendChild(img);
            }
            if (r.result.count > 1) {
                const cnt = document.createElement('span');
                cnt.className = 'slot-count';
                cnt.textContent = String(r.result.count);
                btn.appendChild(cnt);
            }

            btn.addEventListener('mouseenter', (e) => showRecipeTooltip(r, e.clientX, e.clientY));
            btn.addEventListener('mousemove', (e) => positionTooltip(e.clientX, e.clientY));
            btn.addEventListener('mouseleave', () => { recipeTooltip.style.display = 'none'; });
            btn.addEventListener('mousedown', (e) => {
                e.preventDefault();
                if (!game.autoFillRecipe(r)) {
                    if (r.size === 3 && game.craftMode !== '3x3') {
                        showWorldToast('Needs a larger crafting grid.', 'Recipe Book', 21);
                    } else {
                        showWorldToast('Not enough materials.', 'Recipe Book', r.result.id);
                    }
                }
            });
            rbGrid.appendChild(btn);
        }
    }

    function renderInventoryAndHotbar() {

        hotbarEl.querySelectorAll('.inv-slot').forEach((el, i) => {
            renderSlotContent(el, game.slots[i]);
            el.classList.toggle('active', i === game.selectedSlot);
        });

        invHotbarEl.querySelectorAll('.inv-slot').forEach((el, i) => {
            renderSlotContent(el, game.slots[i]);
        });
        invGridEl.querySelectorAll('.inv-slot').forEach((el, i) => {
            renderSlotContent(el, game.slots[9 + i]);
        });
        craftGridEl.querySelectorAll('.inv-slot').forEach((el, i) => {
            renderSlotContent(el, game.craftSlots[i]);
        });
        const armorGlyphs = ['⌒', '⛨', '∏', '∟'];
        armorSlotsEl.querySelectorAll('.armor-slot').forEach((el, i) => {
            renderSlotContent(el, game.armorSlots[i], armorGlyphs[i]);
        });
        renderSlotContent(offhandSlotEl, game.offhandSlot, '⛨');

        tableHotbarEl.querySelectorAll('.inv-slot').forEach((el, i) => {
            renderSlotContent(el, game.slots[i]);
        });
        tableInvGridEl.querySelectorAll('.inv-slot').forEach((el, i) => {
            renderSlotContent(el, game.slots[9 + i]);
        });
        craftGrid3x3El.querySelectorAll('.inv-slot').forEach((el, i) => {
            renderSlotContent(el, game.craftSlots[i]);
        });

        const recipe = game.getCraftResult();
        renderSlotContent(craftResultEl, recipe ? recipe.result : null);
        craftResultEl.classList.toggle('craft-ready', Boolean(recipe));
        renderSlotContent(craftResult3x3El, recipe ? recipe.result : null);
        craftResult3x3El.classList.toggle('craft-ready', Boolean(recipe));

        if (game.gameState === 'chest' && chestGridEl) {
            const chestSlots = game.getActiveChestSlots();
            chestGridEl.querySelectorAll('.inv-slot').forEach((el, i) => {
                renderSlotContent(el, chestSlots[i] || null);
            });
            chestInvGridEl.querySelectorAll('.inv-slot').forEach((el, i) => {
                renderSlotContent(el, game.slots[9 + i]);
            });
            chestHotbarEl.querySelectorAll('.inv-slot').forEach((el, i) => {
                renderSlotContent(el, game.slots[i]);
            });
        }

        if (game.gameState === 'furnace') {
            const f = game.getActiveFurnace();
            renderSlotContent(furnaceInputEl, f?.input || null);
            renderSlotContent(furnaceFuelEl, f?.fuel || null);
            renderSlotContent(furnaceOutputEl, f?.output || null);
            furnaceOutputEl.classList.toggle('craft-ready', Boolean(f?.output));
            updateFurnaceMeters(f);
            furnaceInvGridEl.querySelectorAll('.inv-slot').forEach((el, i) => {
                renderSlotContent(el, game.slots[9 + i]);
            });
            furnaceHotbarEl.querySelectorAll('.inv-slot').forEach((el, i) => {
                renderSlotContent(el, game.slots[i]);
            });
        }

        if (game.gameState === 'inventory' || game.gameState === 'crafting') {
            renderRecipeBook();
        }
        renderCursorGhost();
    }

    function updateFurnaceMeters(f) {
        if (!furnaceFlameFill || !furnaceArrowFill) return;
        const burnPct = f && f.burnTime > 0 ? Math.min(100, Math.round((f.burnTime / Math.max(1, f.burnMax)) * 100)) : 0;
        const progPct = f && f.progress > 0 ? Math.min(100, Math.round(f.progress * 100)) : 0;
        furnaceFlameFill.style.height = `${burnPct}%`;
        furnaceArrowFill.style.width = `${progPct}%`;
    }

    function wireBagGrid(container, offset, count) {
        container.innerHTML = '';
        for (let i = 0; i < count; i++) {
            const slot = document.createElement('div');
            slot.className = 'inv-slot';
            const idx = offset + i;
            slot.addEventListener('mousedown', (e) => {
                e.preventDefault();
                game.interactWithSlot('inv', idx, e.button === 2);
            });
            slot.addEventListener('contextmenu', (e) => e.preventDefault());
            container.appendChild(slot);
        }
    }

    function wireCraftGrid(container, count) {
        container.innerHTML = '';
        for (let i = 0; i < count; i++) {
            const slot = document.createElement('div');
            slot.className = 'inv-slot';
            slot.addEventListener('mousedown', (e) => {
                e.preventDefault();
                game.interactWithSlot('craft', i, e.button === 2);
            });
            slot.addEventListener('contextmenu', (e) => e.preventDefault());
            container.appendChild(slot);
        }
    }

    function buildSlotElements() {

        hotbarEl.innerHTML = '';
        for (let i = 0; i < 9; i++) {
            const slot = document.createElement('div');
            slot.className = i === 0 ? 'inv-slot active' : 'inv-slot';
            slot.addEventListener('mousedown', (e) => {
                e.stopPropagation();
                game.selectSlot(i);
            });
            hotbarEl.appendChild(slot);
        }

        wireBagGrid(invGridEl, 9, 27);
        wireBagGrid(invHotbarEl, 0, 9);
        wireCraftGrid(craftGridEl, 4);

        armorSlotsEl.querySelectorAll('.armor-slot').forEach((el, i) => {
            el.addEventListener('mousedown', (e) => {
                e.preventDefault();
                game.interactWithArmorSlot(i);
            });
            el.addEventListener('contextmenu', (e) => e.preventDefault());
        });
        offhandSlotEl.addEventListener('mousedown', (e) => {
            e.preventDefault();
            game.interactWithOffhandSlot();
        });
        offhandSlotEl.addEventListener('contextmenu', (e) => e.preventDefault());

        wireBagGrid(tableInvGridEl, 9, 27);
        wireBagGrid(tableHotbarEl, 0, 9);
        wireCraftGrid(craftGrid3x3El, 9);

        craftResultEl.addEventListener('mousedown', (e) => {
            e.preventDefault();
            game.craftTakeResult();
        });
        craftResultEl.addEventListener('contextmenu', (e) => e.preventDefault());
        craftResult3x3El.addEventListener('mousedown', (e) => {
            e.preventDefault();
            game.craftTakeResult();
        });
        craftResult3x3El.addEventListener('contextmenu', (e) => e.preventDefault());

        if (chestGridEl) {
            chestGridEl.innerHTML = '';
            for (let i = 0; i < 27; i++) {
                const slot = document.createElement('div');
                slot.className = 'inv-slot';
                slot.addEventListener('mousedown', (e) => {
                    e.preventDefault();
                    game.interactWithChestSlot(i, e.button === 2);
                });
                slot.addEventListener('contextmenu', (e) => e.preventDefault());
                chestGridEl.appendChild(slot);
            }
            wireBagGrid(chestInvGridEl, 9, 27);
            wireBagGrid(chestHotbarEl, 0, 9);
        }

        if (furnaceInputEl && furnaceFuelEl && furnaceOutputEl) {
            furnaceInputEl.addEventListener('mousedown', (e) => {
                e.preventDefault();
                game.interactWithFurnaceSlot('input', e.button === 2);
            });
            furnaceInputEl.addEventListener('contextmenu', (e) => e.preventDefault());
            furnaceFuelEl.addEventListener('mousedown', (e) => {
                e.preventDefault();
                game.interactWithFurnaceSlot('fuel', e.button === 2);
            });
            furnaceFuelEl.addEventListener('contextmenu', (e) => e.preventDefault());
            furnaceOutputEl.addEventListener('mousedown', (e) => {
                e.preventDefault();
                game.interactWithFurnaceSlot('output', e.button === 2);
            });
            furnaceOutputEl.addEventListener('contextmenu', (e) => e.preventDefault());
            wireBagGrid(furnaceInvGridEl, 9, 27);
            wireBagGrid(furnaceHotbarEl, 0, 9);
        }
    }

    const game = new Game({
        onStateChange: (state) => {
            hideAllOverlays();
            if (state === 'playing') {
                uiContainer.style.display = 'none';
                hud.style.display = 'flex';
                crosshair.style.display = 'block';
                cursorGhost.style.display = 'none';
                showItemToast(game.slots[game.selectedSlot]);
            } else if (state === 'paused') {
                uiContainer.style.display = 'flex';
                pauseScreen.style.display = 'flex';
                hud.style.display = 'flex';
                crosshair.style.display = 'none';
                cursorGhost.style.display = 'none';
            } else if (state === 'inventory') {
                uiContainer.style.display = 'flex';
                inventoryUI.style.display = 'flex';
                recipeBookPanel.style.display = rbOpen ? 'flex' : 'none';
                survivalInvWindow.style.display = 'block';
                craftingTableWindow.style.display = 'none';
                if (chestWindow) chestWindow.style.display = 'none';
                if (furnaceWindow) furnaceWindow.style.display = 'none';
                hud.style.display = 'none';
                crosshair.style.display = 'none';
                renderInventoryAndHotbar();
            } else if (state === 'crafting') {
                uiContainer.style.display = 'flex';
                inventoryUI.style.display = 'flex';
                recipeBookPanel.style.display = rbOpen ? 'flex' : 'none';
                survivalInvWindow.style.display = 'none';
                craftingTableWindow.style.display = 'block';
                if (chestWindow) chestWindow.style.display = 'none';
                if (furnaceWindow) furnaceWindow.style.display = 'none';
                hud.style.display = 'none';
                crosshair.style.display = 'none';
                renderInventoryAndHotbar();
            } else if (state === 'chest') {
                uiContainer.style.display = 'flex';
                inventoryUI.style.display = 'flex';
                recipeBookPanel.style.display = 'none';
                survivalInvWindow.style.display = 'none';
                craftingTableWindow.style.display = 'none';
                if (chestWindow) chestWindow.style.display = 'block';
                if (furnaceWindow) furnaceWindow.style.display = 'none';
                hud.style.display = 'none';
                crosshair.style.display = 'none';
                renderInventoryAndHotbar();
            } else if (state === 'furnace') {
                uiContainer.style.display = 'flex';
                inventoryUI.style.display = 'flex';
                recipeBookPanel.style.display = 'none';
                survivalInvWindow.style.display = 'none';
                craftingTableWindow.style.display = 'none';
                if (chestWindow) chestWindow.style.display = 'none';
                if (furnaceWindow) furnaceWindow.style.display = 'block';
                hud.style.display = 'none';
                crosshair.style.display = 'none';
                renderInventoryAndHotbar();
            } else if (state === 'dead') {
                uiContainer.style.display = 'flex';
                deathScreen.style.display = 'flex';
                hud.style.display = 'none';
                crosshair.style.display = 'none';
                cursorGhost.style.display = 'none';
            } else {
                uiContainer.style.display = 'flex';
                mainMenu.style.display = 'flex';
                hud.style.display = 'none';
                crosshair.style.display = 'none';
                cursorGhost.style.display = 'none';
            }
            if (state !== 'playing' && bowChargeWrap) bowChargeWrap.style.display = 'none';
            if (state !== 'playing' && game.chatOpen) closeChatInput();
            updateMpHudVisibility();
        },
        onInventoryChange: () => renderInventoryAndHotbar(),
        onFurnaceTick: (f) => updateFurnaceMeters(f),
        onBowCharge: (charge) => {
            if (!bowChargeWrap || !bowChargeFill) return;
            if (charge > 0.01 && game.gameState === 'playing') {
                bowChargeWrap.style.display = 'block';
                bowChargeFill.style.width = `${Math.min(100, Math.round(charge * 100))}%`;
            } else {
                bowChargeWrap.style.display = 'none';
                bowChargeFill.style.width = '0%';
            }
        },
        onSlotSelect: (idx) => {
            hotbarEl.querySelectorAll('.inv-slot').forEach((el, i) => {
                el.classList.toggle('active', i === idx);
            });
            showItemToast(game.slots[idx]);
        },
        onToast: (msg, title, iconId) => showWorldToast(msg, title, iconId),
        onDebugTick: (info) => {
            if (!showDebug || !debugOverlay) return;
            debugOverlay.innerHTML =
                `Dreamcraft · ${info.fps} FPS · Chunks: ${info.chunks} · Mobs: ${info.mobs} · Seed ${info.seed}<br>` +
                `XYZ: ${info.x} / ${info.y} / ${info.z} · Speed: ${info.speed} · Caves: ${info.deepCaves ? 'Deep' : 'Shallow'}<br>` +
                `Ground: ${info.grounded ? 'Yes' : 'No'} · Water: ${info.inWater ? 'Yes' : 'No'} · Hunger: ${info.hunger}/20 · Air: ${info.air}/10<br>` +
                `Target: ${info.target}`;
        },
        onAuthChange: (user, username) => {
            renderMpAuthUI(user, username);
            if (game.mp?.hasProfile() && multiplayerScreen && multiplayerScreen.style.display === 'flex') {
                refreshOpenRooms();
            }
            if (worldScreen && worldScreen.style.display === 'flex') {
                refreshSavedWorlds();
            }
        },
        onRoomUpdate: (room, count) => {
            if (mpHudCode) mpHudCode.textContent = room ? `ROOM ${room.id}` : 'ROOM';
            if (mpHudCount) mpHudCount.textContent = `${count} player${count === 1 ? '' : 's'}`;
            updateMpHudVisibility();
        },
        onChat: (messages) => renderChatMessages(messages)
    });

    buildLauncherStars();
    buildSlotElements();
    game.init();
    renderInventoryAndHotbar();
    const syncSeedLabels = () => {
        if (worldSeedLabel) worldSeedLabel.textContent = `Seed ${game.world.seed} · Survival Mode`;
        if (launcherSeedLabel) launcherSeedLabel.textContent = `Seed: ${game.world.seed}`;
    };
    syncSeedLabels();

    rbTabs.forEach((btn) => {
        btn.addEventListener('click', () => {
            rbCategory = btn.dataset.cat;
            rbPage = 0;
            renderRecipeBook();
            if (rbCategory === 'search') rbSearchInput.focus();
        });
    });
    rbSearchInput.addEventListener('input', () => {
        rbPage = 0;
        renderRecipeBook();
    });
    rbCraftableToggle.addEventListener('click', () => {
        rbCraftableOnly = !rbCraftableOnly;
        rbPage = 0;
        renderRecipeBook();
    });
    rbPrevPage.addEventListener('click', () => { rbPage--; renderRecipeBook(); });
    rbNextPage.addEventListener('click', () => { rbPage++; renderRecipeBook(); });
    toggleRecipeBookBtn.addEventListener('click', () => {
        rbOpen = !rbOpen;
        renderRecipeBook();
    });
    toggleRecipeBookBtn3x3.addEventListener('click', () => {
        rbOpen = !rbOpen;
        renderRecipeBook();
    });

    document.addEventListener('mousemove', (e) => {
        if (game.cursorItem && (game.gameState === 'inventory' || game.gameState === 'crafting' || game.gameState === 'chest' || game.gameState === 'furnace')) {
            cursorGhost.style.left = `${e.clientX}px`;
            cursorGhost.style.top = `${e.clientY}px`;
        }
    });

    let loadingTimer = null;
    let loadingSpinTimer = null;

    const runLoadingSequence = (regenerate = false) => {
        if (!loadingScreen) {
            if (regenerate) {
                game.world.generate();
                game.entities.spawnInitialMobs();
            }
            showClassicMenu();
            return;
        }
        clearTimeout(loadingTimer);
        clearInterval(loadingSpinTimer);
        hideAllOverlays();
        uiContainer.style.display = 'flex';
        hud.style.display = 'none';
        crosshair.style.display = 'none';
        loadingScreen.style.display = 'flex';

        if (loadingBarFill) loadingBarFill.style.width = '4%';
        if (loadingChecklist) loadingChecklist.innerHTML = '';
        if (loadingLog) loadingLog.innerHTML = '';
        if (loadingElapsed) loadingElapsed.textContent = '0.0 s';

        const startMs = performance.now();
        const spinnerFrames = ['|', '/', '-', '\\'];
        let spinIdx = 0;

        const steps = [
            {
                label: 'Indexed the game files',
                detail: '8 modules',
                duration: 280,
                log: '[boot] dreamcraft runtime initialized'
            },
            {
                label: 'Built block textures',
                detail: '31 blocks',
                duration: 300,
                log: '[assets] procedural 16x16 pixel atlas ready'
            },
            {
                label: 'Loaded crafting recipes',
                detail: `${RECIPES.length} recipes`,
                duration: 320,
                log: `[recipes] ${RECIPES.length} recipes linked to recipe book`
            },
            {
                label: regenerate ? 'Generating new world' : 'Loaded world chunks',
                detail: `seed ${game.world.seed}`,
                duration: 460,
                action: () => {
                    if (regenerate) {
                        game.world.generate();
                        syncSeedLabels();
                    }
                },
                log: () => `[world] ${game.world.getLoadedChunkCount()} chunks ready · seed ${game.world.seed}`
            },
            {
                label: 'Linking the game code',
                detail: '',
                duration: 480,
                action: () => {
                    if (regenerate) game.entities.spawnInitialMobs();
                },
                log: () => `[entities] ${game.entities.mobs.length} entities active in world`
            }
        ];

        const rows = [];
        let activeIdx = 0;
        let stepStartMs = performance.now();

        const appendLog = (text) => {
            if (!loadingLog || !text) return;
            const line = document.createElement('div');
            line.className = 'loading-log-line';
            line.textContent = text;
            loadingLog.appendChild(line);
        };

        const renderStepRow = (step, state, elapsedSec, mark) => {
            const row = document.createElement('div');
            row.className = `loading-step ${state}`;
            const left = document.createElement('div');
            left.className = 'loading-step-left';
            const markEl = document.createElement('span');
            markEl.className = 'loading-step-mark';
            markEl.textContent = mark;
            const nameEl = document.createElement('span');
            nameEl.className = 'loading-step-name';
            nameEl.textContent = step.label;
            left.appendChild(markEl);
            left.appendChild(nameEl);
            if (step.detail) {
                const detailEl = document.createElement('span');
                detailEl.className = 'loading-step-detail';
                detailEl.textContent = step.detail;
                left.appendChild(detailEl);
            }
            const timeEl = document.createElement('span');
            timeEl.className = 'loading-step-time';
            timeEl.textContent = `${elapsedSec.toFixed(1)} s`;
            row.appendChild(left);
            row.appendChild(timeEl);
            return { row, markEl, timeEl, detailEl: left.querySelector('.loading-step-detail') };
        };

        loadingSpinTimer = setInterval(() => {
            const now = performance.now();
            if (loadingElapsed) {
                loadingElapsed.textContent = `${((now - startMs) / 1000).toFixed(1)} s`;
            }
            const current = rows[activeIdx];
            if (current) {
                spinIdx = (spinIdx + 1) % spinnerFrames.length;
                current.markEl.textContent = spinnerFrames[spinIdx];
                current.timeEl.textContent = `${((now - stepStartMs) / 1000).toFixed(1)} s`;
            }
        }, 90);

        const advance = (idx) => {
            if (idx >= steps.length) {
                clearInterval(loadingSpinTimer);
                if (loadingBarFill) loadingBarFill.style.width = '100%';
                if (loadingStageLabel) loadingStageLabel.textContent = 'Ready';
                loadingTimer = setTimeout(() => {
                    showClassicMenu();
                }, 260);
                return;
            }
            activeIdx = idx;
            stepStartMs = performance.now();
            const step = steps[idx];
            if (loadingStageLabel) loadingStageLabel.textContent = step.label;
            if (loadingBarFill) {
                const pct = Math.round(((idx + 0.35) / steps.length) * 100);
                loadingBarFill.style.width = `${pct}%`;
            }
            const rowObj = renderStepRow(step, 'active', 0, spinnerFrames[0]);
            rows.push(rowObj);
            if (loadingChecklist) loadingChecklist.appendChild(rowObj.row);

            loadingTimer = setTimeout(() => {
                if (step.action) step.action();
                if (regenerate && idx === 3 && rowObj.detailEl) {
                    rowObj.detailEl.textContent = `seed ${game.world.seed}`;
                }
                const took = (performance.now() - stepStartMs) / 1000;
                rowObj.row.classList.remove('active');
                rowObj.row.classList.add('done');
                rowObj.markEl.textContent = '✓';
                rowObj.timeEl.textContent = `${took.toFixed(1)} s`;
                appendLog(typeof step.log === 'function' ? step.log() : step.log);
                if (loadingBarFill) {
                    loadingBarFill.style.width = `${Math.round(((idx + 1) / steps.length) * 100)}%`;
                }
                advance(idx + 1);
            }, step.duration);
        };

        advance(0);
    };

    const showClassicMenu = () => {
        clearTimeout(loadingTimer);
        clearInterval(loadingSpinTimer);
        game.gameState = 'menu';
        game.player.enabled = false;
        game.player.resetInputs();
        hideAllOverlays();
        uiContainer.style.display = 'flex';
        mainMenu.style.display = 'flex';
        hud.style.display = 'none';
        crosshair.style.display = 'none';
        syncSeedLabels();
    };
    const showLauncher = () => {
        clearTimeout(loadingTimer);
        clearInterval(loadingSpinTimer);
        if (game.mp?.isInRoom()) game.leaveMultiplayerRoom();
        closeChatInput();
        game.gameState = 'menu';
        game.player.enabled = false;
        game.player.resetInputs();
        hideAllOverlays();
        uiContainer.style.display = 'flex';
        if (launcherScreen) launcherScreen.style.display = 'flex';
        hud.style.display = 'none';
        crosshair.style.display = 'none';
        updateMpHudVisibility();
        syncSeedLabels();
    };
    let worldLoadTimer = null;
    const WORLD_LOAD_TIPS = [
        'You have endless lives, but your items drop when you die. Hurry back to pick them up!',
        'Bones from Skeletons are useful.',
        'Something deeper lies beneath the stone.',
        'A larger crafting grid unlocks many more recipes.',
        'Keep an eye on your bubbles when diving underwater.',
        'Eating food restores your strength.'
    ];

    const runWorldChunkLoader = (newSeed = false, roomToJoin = null, savedWorld = null) => {
        clearTimeout(worldLoadTimer);
        if (!worldLoadingScreen) {
            if (roomToJoin) {
                game.world.generate(roomToJoin.seed);
                game.entities.spawnInitialMobs();
                game.startNewGame(false);
                game.enterMultiplayerRoom(roomToJoin);
            } else if (savedWorld) {
                game.loadWorldSave(savedWorld);
                game.resumeGame();
            } else {
                game.startNewGame(newSeed);
            }
            syncSeedLabels();
            return;
        }
        hideAllOverlays();
        uiContainer.style.display = 'flex';
        hud.style.display = 'none';
        crosshair.style.display = 'none';
        worldLoadingScreen.style.display = 'flex';
        if (wlTipText) {
            wlTipText.textContent = WORLD_LOAD_TIPS[Math.floor(Math.random() * WORLD_LOAD_TIPS.length)];
        }
        const totalSegs = 32;
        const segEls = [];
        if (wlProgressBar) {
            wlProgressBar.innerHTML = '';
            for (let i = 0; i < totalSegs; i++) {
                const seg = document.createElement('div');
                seg.className = 'wl-seg';
                wlProgressBar.appendChild(seg);
                segEls.push(seg);
            }
        }

        if (roomToJoin) {
            game.world.generate(roomToJoin.seed);
            game.entities.spawnInitialMobs();
            syncSeedLabels();
        } else if (savedWorld) {
            game.loadWorldSave(savedWorld);
            syncSeedLabels();
        } else if (newSeed) {
            game.world.generate();
            game.entities.spawnInitialMobs();
            game.chests.clear();
            game.furnaces.clear();
            game.currentWorldId = `w_${game.world.seed}`;
            game.currentWorldName = 'Meadow World';
            syncSeedLabels();
        }

        const coords = [];
        for (let cx = -4; cx < 4; cx++) {
            for (let cz = -4; cz < 4; cz++) {
                coords.push([cx, cz]);
            }
        }
        coords.sort((a, b) => (a[0] * a[0] + a[1] * a[1]) - (b[0] * b[0] + b[1] * b[1]));

        let idx = 0;
        const batchSize = 2;
        const stepLoad = () => {
            for (let b = 0; b < batchSize && idx < coords.length; b++, idx++) {
                const [cx, cz] = coords[idx];
                game.world.ensureChunkQuietly(cx, cz);
            }
            const filledCount = Math.round((idx / coords.length) * totalSegs);
            for (let s = 0; s < segEls.length; s++) {
                segEls[s].classList.toggle('filled', s < filledCount);
            }
            if (idx < coords.length) {
                worldLoadTimer = setTimeout(stepLoad, 28);
            } else {
                worldLoadTimer = setTimeout(async () => {
                    if (savedWorld) {
                        game.resumeGame();
                    } else {
                        game.startNewGame(false);
                    }
                    game.world.applyNormalChunkRadius(game.player.position.x, game.player.position.z);
                    if (roomToJoin) {
                        const ok = await game.enterMultiplayerRoom(roomToJoin);
                        if (ok) {
                            showWorldToast(`Code: ${roomToJoin.id} · Press T to chat`, 'Joined Room', 21);
                        } else {
                            showWorldToast('Could not connect to room.', 'Multiplayer', 21);
                        }
                    }
                    updateMpHudVisibility();
                    syncSeedLabels();
                }, 180);
            }
        };
        stepLoad();
    };

    const refreshSavedWorlds = async () => {
        if (!worldListEl) return;
        worldListEl.innerHTML = '';
        const merged = new Map();
        const localList = game.listLocalWorlds();
        for (const w of localList) {
            merged.set(w.id, { ...w, source: 'Local' });
        }
        if (game.mp?.user && game.mp?.ready) {
            if (worldSyncStatus) worldSyncStatus.textContent = 'Syncing worlds with Firebase Cloud...';
            try {
                const cloudList = await game.mp.listUserWorlds();
                for (const w of cloudList) {
                    merged.set(w.id, { ...w, source: 'Cloud' });
                }
                if (worldSyncStatus) worldSyncStatus.textContent = 'Synced with Firebase Cloud';
            } catch (err) {
                console.error(err);
                if (worldSyncStatus) worldSyncStatus.textContent = 'Offline · Showing local browser saves';
            }
        } else if (worldSyncStatus) {
            worldSyncStatus.textContent = 'Local saves active · Set a username under Servers for cloud sync';
        }

        const list = Array.from(merged.values());
        if (!list.length) {
            const empty = document.createElement('div');
            empty.className = 'mp-empty';
            empty.textContent = 'No saved worlds yet. Create one above or click Quick Play!';
            worldListEl.appendChild(empty);
            return;
        }
        for (const w of list) {
            const row = document.createElement('div');
            row.className = 'world-item-row';

            const info = document.createElement('div');
            info.className = 'mp-room-info';
            const title = document.createElement('div');
            title.className = 'mp-room-name';
            title.textContent = w.name || 'Meadow World';
            const meta = document.createElement('div');
            meta.className = 'mp-room-meta';
            meta.textContent = `Seed ${w.seed} · ${w.source} Save`;
            info.appendChild(title);
            info.appendChild(meta);

            const actions = document.createElement('div');
            actions.className = 'world-item-actions';

            const playBtn = document.createElement('button');
            playBtn.className = 'mc-button small-btn world-play-btn';
            playBtn.textContent = 'Play';
            playBtn.addEventListener('click', () => {
                runWorldChunkLoader(false, null, w);
            });

            const delBtn = document.createElement('button');
            delBtn.className = 'mc-button small-btn world-del-btn';
            delBtn.textContent = 'Delete';
            delBtn.addEventListener('click', async () => {
                game.deleteLocalWorld(w.id);
                if (w.source === 'Cloud' && game.mp?.user) {
                    try {
                        await game.mp.deleteUserWorld(w.id);
                    } catch (err) {
                        console.error(err);
                    }
                }
                refreshSavedWorlds();
            });

            actions.appendChild(playBtn);
            actions.appendChild(delBtn);
            row.appendChild(info);
            row.appendChild(actions);
            worldListEl.appendChild(row);
        }
    };

    const launchWorld = (newSeed = false) => {
        runWorldChunkLoader(newSeed);
    };
    const openWorlds = () => {
        hideAllOverlays();
        worldScreen.style.display = 'flex';
        syncSeedLabels();
        refreshSavedWorlds();
    };
    const openMultiplayer = (returnTo) => {
        mpReturnTo = returnTo;
        hideAllOverlays();
        uiContainer.style.display = 'flex';
        if (multiplayerScreen) multiplayerScreen.style.display = 'flex';
        hud.style.display = 'none';
        crosshair.style.display = 'none';
        setMpStatus('');
        renderMpAuthUI(game.mp?.user || null, game.mp?.username || '');
        if (game.mp?.hasProfile()) refreshOpenRooms();
    };
    if (navPlayBtn) navPlayBtn.addEventListener('click', () => runLoadingSequence(false));
    if (navServersBtn) navServersBtn.addEventListener('click', () => openMultiplayer('launcher'));
    if (multiplayerMenuBtn) multiplayerMenuBtn.addEventListener('click', () => openMultiplayer('main'));
    if (navPlayNowBtn) navPlayNowBtn.addEventListener('click', () => runLoadingSequence(false));
    if (betaCardPlayBtn) betaCardPlayBtn.addEventListener('click', () => runLoadingSequence(false));
    if (sidebarPlayBtn) sidebarPlayBtn.addEventListener('click', () => runLoadingSequence(false));
    if (navWorldsBtn) navWorldsBtn.addEventListener('click', openWorlds);
    if (navNewWorldBtn) navNewWorldBtn.addEventListener('click', () => runLoadingSequence(true));
    if (navSoundBtn) {
        navSoundBtn.addEventListener('click', () => {
            const nextMuted = !game.settings.muted;
            game.applySettings({ muted: nextMuted });
            soundToggle.checked = !nextMuted;
            navSoundBtn.textContent = nextMuted ? '🔇' : '🔊';
        });
    }
    if (backToLauncherBtn) backToLauncherBtn.addEventListener('click', showLauncher);
    if (worldRefreshBtn) worldRefreshBtn.addEventListener('click', refreshSavedWorlds);
    playMenuButton.addEventListener('click', openWorlds);
    backButton.addEventListener('click', showClassicMenu);
    createWorldButton.addEventListener('click', async () => {
        const customName = (newWorldNameInput?.value || '').trim() || `World ${Math.floor(Math.random() * 999)}`;
        const seedRaw = (newWorldSeedInput?.value || '').trim();
        const parsedSeed = /^\d+$/.test(seedRaw) ? Math.min(999999, parseInt(seedRaw, 10)) : Math.floor(Math.random() * 999999);
        const wid = `w_${Date.now()}_${Math.floor(Math.random() * 999)}`;
        const freshSave = {
            id: wid,
            name: customName,
            seed: parsedSeed,
            dayTime: 0.22,
            deepCaves: false,
            editsJson: '{}',
            inventoryJson: '[]',
            armorJson: '[]',
            offhandJson: 'null',
            chestsJson: '{}',
            furnacesJson: '{}',
            updatedAtMs: Date.now()
        };
        if (newWorldNameInput) newWorldNameInput.value = '';
        if (newWorldSeedInput) newWorldSeedInput.value = '';
        game.saveLocalWorld(freshSave);
        if (game.mp?.user && game.mp?.ready) {
            try {
                await game.mp.saveUserWorld(freshSave);
            } catch (err) {
                console.error(err);
            }
        }
        runWorldChunkLoader(false, null, freshSave);
    });
    newSeedButton.addEventListener('click', () => launchWorld(true));

    if (mpBackButton) {
        mpBackButton.addEventListener('click', () => {
            if (mpReturnTo === 'launcher') showLauncher();
            else showClassicMenu();
        });
    }
    const submitMpUsername = async () => {
        if (!mpUsernameInput) return;
        const check = validateUsername(mpUsernameInput.value);
        if (!check.ok) {
            setMpStatus(check.error, true);
            return;
        }
        if (!game.mp?.ready) {
            const errMsg = game.mp?.initError
                ? `Multiplayer unavailable: ${game.mp.initError}`
                : 'Multiplayer is still initializing...';
            setMpStatus(errMsg, true);
            return;
        }
        setMpStatus('Saving username...');
        if (mpSetUsernameBtn) mpSetUsernameBtn.disabled = true;
        try {
            const saved = await game.mp.setUsername(check.name);
            mpUsernameInput.value = saved;
            setMpStatus(`Playing as ${saved}`);
            renderMpAuthUI(game.mp.user, saved);
            refreshOpenRooms();
        } catch (err) {
            setMpStatus(err?.message || 'Could not save username.', true);
            console.error(err);
        } finally {
            if (mpSetUsernameBtn) mpSetUsernameBtn.disabled = false;
        }
    };
    if (mpSetUsernameBtn) mpSetUsernameBtn.addEventListener('click', submitMpUsername);
    if (mpUsernameInput) {
        mpUsernameInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                submitMpUsername();
            }
        });
    }
    if (mpAuthBtn) {
        mpAuthBtn.addEventListener('click', () => {
            if (mpUsernameInput) mpUsernameInput.value = game.mp?.username || '';
            if (mpAuthBar) mpAuthBar.style.display = 'none';
            if (mpUsernameSetup) mpUsernameSetup.style.display = 'flex';
            setMpStatus('Enter a new username.');
            if (mpUsernameInput) mpUsernameInput.focus();
        });
    }
    if (mpRefreshRoomsBtn) mpRefreshRoomsBtn.addEventListener('click', refreshOpenRooms);
    if (mpCreateRoomBtn) {
        mpCreateRoomBtn.addEventListener('click', async () => {
            const name = (mpCreateNameInput?.value || '').trim() || 'Dreamcraft Room';
            setMpStatus('Creating room...');
            try {
                const room = await game.mp.createRoom(name, game.world.seed);
                if (mpCreateNameInput) mpCreateNameInput.value = '';
                runWorldChunkLoader(false, room);
            } catch (err) {
                setMpStatus('Could not create room. Set a username first.', true);
                console.error(err);
            }
        });
    }
    if (mpJoinCodeBtn) {
        mpJoinCodeBtn.addEventListener('click', async () => {
            const code = (mpJoinCodeInput?.value || '').trim().toUpperCase();
            if (!code) {
                setMpStatus('Enter a room code first.', true);
                return;
            }
            setMpStatus('Looking up room...');
            try {
                const room = await game.mp.fetchRoom(code);
                if (!room) {
                    setMpStatus('Room not found.', true);
                    return;
                }
                if (mpJoinCodeInput) mpJoinCodeInput.value = '';
                runWorldChunkLoader(false, room);
            } catch (err) {
                setMpStatus('Could not join that room code.', true);
                console.error(err);
            }
        });
    }
    if (mpChatInput) {
        mpChatInput.addEventListener('keydown', async (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                const text = mpChatInput.value.trim();
                closeChatInput();
                if (text && game.mp?.isInRoom()) {
                    try {
                        await game.mp.sendChat(text);
                    } catch (err) {
                        showWorldToast('Message could not be sent.', 'Chat', 21);
                        console.error(err);
                    }
                }
            } else if (e.key === 'Escape') {
                e.preventDefault();
                e.stopPropagation();
                closeChatInput();
            }
        });
    }
    if (launcherSettingsBtn) {
        launcherSettingsBtn.addEventListener('click', () => {
            settingsReturnTo = 'launcher';
            hideAllOverlays();
            settingsScreen.style.display = 'flex';
        });
    }
    settingsButton.addEventListener('click', () => {
        settingsReturnTo = 'main';
        hideAllOverlays();
        settingsScreen.style.display = 'flex';
    });
    pauseSettingsButton.addEventListener('click', () => {
        settingsReturnTo = 'pause';
        hideAllOverlays();
        settingsScreen.style.display = 'flex';
    });
    settingsBackButton.addEventListener('click', () => {
        hideAllOverlays();
        if (settingsReturnTo === 'pause') pauseScreen.style.display = 'flex';
        else if (settingsReturnTo === 'launcher' && launcherScreen) launcherScreen.style.display = 'flex';
        else mainMenu.style.display = 'flex';
    });
    resumeButton.addEventListener('click', () => game.resumeGame());
    pauseRegenButton.addEventListener('click', () => {
        game.startNewGame(true);
        syncSeedLabels();
    });
    if (pauseLeaveRoomBtn) {
        pauseLeaveRoomBtn.addEventListener('click', async () => {
            await game.leaveMultiplayerRoom();
            showWorldToast('Returned to singleplayer.', 'Multiplayer', 21);
            updateMpHudVisibility();
            game.resumeGame();
        });
    }
    quitToMenuButton.addEventListener('click', async () => {
        if (game.mp?.isInRoom()) {
            await game.leaveMultiplayerRoom();
        } else {
            const savedWhere = await game.saveActiveWorld();
            if (savedWhere === 'cloud') showWorldToast('Synced to Firebase Cloud.', 'World Saved', 27);
            else if (savedWhere === 'local') showWorldToast('Saved in browser storage.', 'World Saved', 27);
        }
        closeChatInput();
        game.gameState = 'menu';
        game.player.enabled = false;
        game.player.resetInputs();
        hideAllOverlays();
        uiContainer.style.display = 'flex';
        mainMenu.style.display = 'flex';
        hud.style.display = 'none';
        crosshair.style.display = 'none';
        updateMpHudVisibility();
    });
    closeInventoryButton.addEventListener('click', () => game.returnCursorAndCloseInventory());
    closeTableButton.addEventListener('click', () => game.returnCursorAndCloseInventory());
    if (closeChestButton) closeChestButton.addEventListener('click', () => game.returnCursorAndCloseInventory());
    if (closeFurnaceButton) closeFurnaceButton.addEventListener('click', () => game.returnCursorAndCloseInventory());
    respawnButton.addEventListener('click', () => game.respawn());

    sensSlider.addEventListener('input', () => {
        const val = parseFloat(sensSlider.value);
        sensValue.textContent = `${val.toFixed(1)}×`;
        game.applySettings({ sensitivity: 0.0022 * val });
    });
    fovSlider.addEventListener('input', () => {
        const val = parseInt(fovSlider.value, 10);
        fovValue.textContent = `${val}°`;
        game.applySettings({ fov: val });
    });
    fogSlider.addEventListener('input', () => {
        const val = parseFloat(fogSlider.value);
        fogValue.textContent = val <= 0.011 ? 'Far' : (val <= 0.019 ? 'Normal' : 'Near');
        game.applySettings({ fogDensity: val });
    });
    timeSelect.addEventListener('change', () => game.applySettings({ timeMode: timeSelect.value }));
    soundToggle.addEventListener('change', () => game.applySettings({ muted: !soundToggle.checked }));

    document.addEventListener('keydown', (e) => {
        const activeTag = document.activeElement?.tagName;
        if (document.activeElement === mpChatInput) return;
        if ((document.activeElement === rbSearchInput || activeTag === 'INPUT') && e.code !== 'Escape') return;
        const inContainer = game.gameState === 'inventory' || game.gameState === 'crafting' || game.gameState === 'chest' || game.gameState === 'furnace';
        if (e.code === 'KeyT' && game.gameState === 'playing' && game.mp?.isInRoom()) {
            e.preventDefault();
            openChatInput();
        } else if (e.code === 'KeyE') {
            if (game.gameState === 'playing') game.openInventory();
            else if (inContainer) game.returnCursorAndCloseInventory();
        } else if (e.code === 'Escape') {
            if (game.chatOpen) closeChatInput();
            else if (inContainer) game.returnCursorAndCloseInventory();
            else if (game.gameState === 'playing') game.pauseGame();
            else if (game.gameState === 'paused') game.resumeGame();
        } else if (e.code === 'F3') {
            e.preventDefault();
            showDebug = !showDebug;
            debugOverlay.style.display = showDebug ? 'block' : 'none';
        }
    });
});
