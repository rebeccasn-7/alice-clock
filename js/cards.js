// ============================================================
// cards.js — 菱形撲克牌
//   1. 每次開網頁，從 A~K 隨機抽 15 組對子（同點數的兩張）= 30 張
//   2. 把菱形牌像磁磚一樣排滿畫面（互不重疊）
//   3. 功能一：每秒隨機翻開 1 張，並把上一張蓋回去
//   4. 功能二：玩家點 2 張，數字一樣就消失
// ============================================================

const table = document.getElementById("table");

const RANKS = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];
const SUITS = [
    { symbol: "♥", name: "紅心", red: true },
    { symbol: "♠", name: "黑桃", red: false },
    { symbol: "♦", name: "方塊", red: true },
    { symbol: "♣", name: "梅花", red: false },
];
const PLAYABLE_COUNT = 30;   // 可以玩的牌：15 組對子 × 2 張

let deck = [];          // 30 張牌的資料
let selected = [];      // 玩家目前翻開的牌（最多 2 張）
let autoCard = null;    // 自動翻開的那一張
let autoFlipOn = false; // 自動翻牌開始了沒

// ---------- 小工具：洗牌（把陣列順序打亂） ----------
// 方法：從最後一張開始，每次跟前面隨機一張交換位置
function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

// ---------- 1. 建立 30 張牌（隨機 15 組對子） ----------
// 做法：
//   (1) 每個點數的 4 張牌（4 種花色）洗亂後，切成 2 組對子
//       → 13 個點數 × 2 = 26 組對子可以挑
//   (2) 把 26 組對子洗亂，取前 15 組 = 30 張
// 這樣同一張牌（同點數、同花色）不會出現兩次，
// 而且每一張都有另一張可以配，一定能全部配完。
function createDeck() {
    const allPairs = [];
    for (const rank of RANKS) {
        const suits = shuffle(SUITS.slice());          // 4 種花色洗亂
        allPairs.push([rank, suits[0], suits[1]]);     // 第 1 組對子
        allPairs.push([rank, suits[2], suits[3]]);     // 第 2 組對子
    }
    const chosenPairs = shuffle(allPairs).slice(0, PLAYABLE_COUNT / 2);

    deck = [];
    for (const [rank, suitA, suitB] of chosenPairs) {
        for (const suit of [suitA, suitB]) {
            deck.push({
                rank: rank,
                suit: suit,
                up: false,    // 是不是翻開的
                gone: false,  // 是不是已經配對消失了
                el: null,     // 畫面上對應的按鈕元素
            });
        }
    }
    shuffle(deck);
}

// ---------- 2. 排牌 ----------
// 菱形可以像磁磚一樣緊密排列：
//   第 0 排： ◇ ◇ ◇ ◇
//   第 1 排：  ◇ ◇ ◇ ◇   ← 往右錯開半張，往下只移半張高
//   第 2 排： ◇ ◇ ◇ ◇
// 每張牌畫小一點（92%），牌和牌之間就有縫，不會重疊。

// 判斷一個點 (x, y) 有沒有被時鐘蓋住
function isUnderClock(x, y, clock) {
    // 錶面（含外框）：跟圓心的距離 < 半徑
    if (Math.hypot(x - clock.cx, y - clock.cy) < clock.r) return true;
    // 上面的吊環和旋鈕：當成一個小圓
    if (Math.hypot(x - clock.cx, y - clock.bowY) < clock.bowR) return true;
    return false;
}

// 算出一張牌「看得到幾成」（1 = 整張都看得到，0 = 完全看不到）
// 看不到的原因有兩種：被時鐘蓋住，或超出螢幕邊緣。
// 方法：在牌上均勻撒 11 × 11 個點，數一數有幾個點看得到
function visibleRatio(slot, clock) {
    let total = 0;
    let visible = 0;
    for (let i = 0; i <= 10; i++) {
        for (let j = 0; j <= 10; j++) {
            const dx = (i / 10 - 0.5) * slot.w;
            const dy = (j / 10 - 0.5) * slot.h;
            // 只算菱形裡面的點：|dx|/(半寬) + |dy|/(半高) <= 1
            if (Math.abs(dx) / (slot.w / 2) + Math.abs(dy) / (slot.h / 2) > 1) continue;
            total++;
            const x = slot.x + dx;
            const y = slot.y + dy;
            const onScreen = x >= 0 && x <= window.innerWidth && y >= 0 && y <= window.innerHeight;
            if (onScreen && !isUnderClock(x, y, clock)) visible++;
        }
    }
    return visible / total;
}

// 用某個牌寬 cellW，算出整個畫面的所有牌位
function makeSlots(cellW, clock) {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const cellH = cellW * 1.45;   // 菱形高一點，比較像牌
    const slots = [];

    const rows = Math.ceil(vh / (cellH / 2) / 2) + 2;
    const cols = Math.ceil(vw / cellW / 2) + 2;

    for (let row = -rows; row <= rows; row++) {
        for (let col = -cols; col <= cols; col++) {
            // 奇數排往右錯開半張（Math.abs 讓負數排也正確）
            const shift = Math.abs(row) % 2 === 1 ? cellW / 2 : 0;
            const slot = {
                x: clock.cx + col * cellW + shift,   // 牌的中心點
                y: clock.cy + row * (cellH / 2),
                w: cellW * 0.92,                     // 實際畫出來的大小
                h: cellH * 0.92,
            };

            // 整張牌都在畫面外 → 不用畫
            if (slot.x + slot.w / 2 < 0 || slot.x - slot.w / 2 > vw) continue;
            if (slot.y + slot.h / 2 < 0 || slot.y - slot.h / 2 > vh) continue;

            // 看得到 70% 以上 → 可以玩；看不到那麼多（在時鐘底下）→ 只當裝飾
            slot.playable = visibleRatio(slot, clock) >= 0.7;
            slot.distance = Math.hypot(slot.x - clock.cx, slot.y - clock.cy);
            slots.push(slot);
        }
    }
    return slots;
}

// 找出剛好放得下 30 張可玩牌的最大牌寬
function layoutTable() {
    const rect = clockFace.getBoundingClientRect();
    const size = rect.width;
    const clock = {
        cx: rect.left + size / 2,
        cy: rect.top + size / 2,
        r: size / 2 * 1.25,          // 錶面 + 外面好幾圈紙環
        bowY: rect.top - size * 0.17, // 吊環的位置
        bowR: size * 0.16,
    };

    // 牌從大慢慢試到小，找「可玩位置 ≥ 30，而且多出來最少」的大小
    // （多出來的位置只能當裝飾，越少越好）
    let best = null;
    for (let cellW = Math.min(window.innerWidth, window.innerHeight) * 0.6; cellW > 20; cellW -= 1) {
        const slots = makeSlots(cellW, clock);
        const extra = slots.filter(s => s.playable).length - PLAYABLE_COUNT;
        if (extra < 0) continue;                      // 不夠 30 個，牌要再小一點
        if (best === null || extra < best.extra) {
            best = { cellW, slots, extra };
        }
        if (extra === 0 || extra > 25) break;         // 剛好 30 個，或已經多太多 → 不用再試
    }
    const { cellW, slots } = best;

    // 可玩位置可能比 30 多一點：離時鐘最遠的 30 個給真正的牌，其他當裝飾
    const playable = slots.filter(s => s.playable);
    playable.sort((a, b) => b.distance - a.distance);
    playable.forEach((slot, index) => {
        slot.card = index < PLAYABLE_COUNT ? deck[index] : null;
    });

    return { slots, cardW: cellW * 0.92 };
}

// ---------- 手剪的菱形 ----------
// 標準菱形只有 4 個點。這裡多加 4 個「邊的中點」，
// 每個點都隨機偏一點點，菱形的邊就會有點歪，像用剪刀手剪的。
function handCutShape() {
    // 回傳 -amount ~ +amount 之間的亂數
    const wobble = (amount) => (Math.random() * 2 - 1) * amount;
    const points = [
        [50 + wobble(2.5), 0 + Math.random() * 2.5],     // 上
        [75 + wobble(2.5), 25 + wobble(2.5)],             // 右上邊的中點
        [100 - Math.random() * 2.5, 50 + wobble(2.5)],   // 右
        [75 + wobble(2.5), 75 + wobble(2.5)],             // 右下邊的中點
        [50 + wobble(2.5), 100 - Math.random() * 2.5],   // 下
        [25 + wobble(2.5), 75 + wobble(2.5)],             // 左下邊的中點
        [0 + Math.random() * 2.5, 50 + wobble(2.5)],     // 左
        [25 + wobble(2.5), 25 + wobble(2.5)],             // 左上邊的中點
    ];
    // 變成 CSS 的寫法：polygon(50% 0%, 75% 25%, ...)
    return "polygon(" + points.map(([x, y]) => `${x.toFixed(1)}% ${y.toFixed(1)}%`).join(", ") + ")";
}

// ---------- 把牌畫到畫面上 ----------
function renderTable() {
    const layout = layoutTable();
    table.innerHTML = "";   // 清掉舊的牌
    table.style.setProperty("--card-w", layout.cardW + "px");

    for (const slot of layout.slots) {
        const card = slot.card;   // 沒有 card 的位置 = 裝飾牌
        const el = document.createElement(card ? "button" : "div");
        el.className = card ? "card" : "card deco";

        // 用左上角定位：中心點 − 一半的寬高
        el.style.left = (slot.x - slot.w / 2) + "px";
        el.style.top = (slot.y - slot.h / 2) + "px";
        el.style.width = slot.w + "px";
        el.style.height = slot.h + "px";
        // 每張牌都是不一樣的歪菱形（CSS 的 clip-path 會用到 --shape）
        el.style.setProperty("--shape", handCutShape());

        // 牌的內容：牌背 + 牌面（裝飾牌也有牌面，但永遠不會翻）
        const front = card
            ? `<span class="card-face card-front ${card.suit.red ? "red" : ""}">
                   <span class="rank">${card.rank}</span>
                   <span class="suit">${card.suit.symbol}</span>
               </span>`
            : "";
        el.innerHTML = `<span class="card-inner">
                <span class="card-face card-back"><span class="mark">♣</span></span>
                ${front}
            </span>`;

        if (card) {
            card.el = el;
            el.type = "button";
            el.addEventListener("click", () => onCardClick(card));
            // 重新排版時，保留原本的狀態
            if (card.up) el.classList.add("is-up");
            if (card.gone) {
                el.classList.add("is-gone-now");
                el.disabled = true;
            }
            updateLabel(card);
        } else {
            el.setAttribute("aria-hidden", "true");
        }

        table.appendChild(el);
    }
}

// 給螢幕報讀軟體的說明
function updateLabel(card) {
    card.el.setAttribute("aria-label",
        card.up ? `${card.suit.name} ${card.rank}` : "蓋著的牌");
}

// ---------- 翻牌 ----------
function setUp(card, up) {
    card.up = up;
    card.el.classList.toggle("is-up", up);   // toggle(名稱, true/false)：加上或拿掉 class
    updateLabel(card);
}

// ---------- 3. 功能一：自動翻牌 ----------
function autoFlip() {
    if (!autoFlipOn) return;

    // 把上一張自動翻開的牌蓋回去（如果玩家沒有拿去配對的話）
    if (autoCard && !autoCard.gone && !selected.includes(autoCard)) {
        setUp(autoCard, false);
    }
    autoCard = null;

    // 從「還在、而且蓋著」的牌裡隨機挑一張翻開
    const candidates = deck.filter(card => !card.gone && !card.up);
    if (candidates.length === 0) return;
    autoCard = candidates[Math.floor(Math.random() * candidates.length)];
    setUp(autoCard, true);
}

function startAutoFlip() {
    // 網頁開啟 1 秒後開始，之後跟著秒針每秒翻一張
    setTimeout(() => {
        autoFlipOn = true;
        autoFlip();
        onEverySecond(autoFlip);
    }, 1000);
}

// ---------- 4. 功能二：玩家配對 ----------
function onCardClick(card) {
    // 已經消失、已經被選、或已經選了 2 張 → 不理它
    if (card.gone || selected.includes(card) || selected.length >= 2) return;

    // 玩家點了自動翻開的牌 → 這張改由玩家接手，自動翻牌就不會把它蓋回去
    if (card === autoCard) autoCard = null;

    selected.push(card);
    setUp(card, true);

    // 選滿 2 張 → 等 0.8 秒讓玩家看清楚，再判斷
    if (selected.length === 2) {
        setTimeout(checkPair, 800);
    }
}

function checkPair() {
    const [a, b] = selected;   // 把陣列的兩個東西分別放進 a、b

    if (a.rank === b.rank) {
        // 數字一樣 → 兩張都消失
        removeCard(a);
        removeCard(b);
        announcer.textContent = `配對成功：兩張 ${a.rank}`;
    } else {
        // 不一樣 → 蓋回去
        setUp(a, false);
        setUp(b, false);
    }
    selected = [];

    // 全部消失了嗎？→ 功能五
    if (deck.every(card => card.gone)) {
        startFinale();
    }
}

// ---------- 5. 再玩一次 ----------
// finale.js 的「再玩一次」按鈕會呼叫這個函式
function newGame() {
    selected = [];
    autoCard = null;
    createDeck();   // 重新抽 15 組對子
    renderTable();  // 重新排牌

    // 讓新的牌慢慢浮現：先拿掉 deal，讓瀏覽器「重新算一次版面」(offsetWidth)，
    // 再加回去，CSS 動畫才會從頭播放
    table.classList.remove("deal");
    void table.offsetWidth;
    table.classList.add("deal");
}

function removeCard(card) {
    card.gone = true;
    card.el.classList.add("is-gone");
    card.el.disabled = true;
}
