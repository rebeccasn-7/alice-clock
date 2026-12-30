// ============================================================
// clock.js — 懷錶時鐘
//   1. 依螢幕大小決定時鐘大小
//   2. 畫刻度：整點 = 點點，其他秒數 = 線
//   3. 每秒轉動指針
//   4. 功能四：整點時，點點變成拱門，角色走出來或探頭
// ============================================================

// 先用 id 把要操作的元素找出來，存進變數
const clockWrap = document.getElementById("clock-wrap");
const clockFace = document.getElementById("clock");
const dial = document.getElementById("dial");
const hourHand = document.getElementById("hour-hand");
const minuteHand = document.getElementById("minute-hand");
const secondHand = document.getElementById("second-hand");
const announcer = document.getElementById("announcer");

// 12 個整點的點點會放在這個陣列裡：hourDots[0] 是 12 點，hourDots[3] 是 3 點……
const hourDots = [];

// 每秒鐘要通知的其他程式（例如 cards.js 的自動翻牌），放在這個陣列
const everySecondListeners = [];

// 讓別的檔案說「每秒叫我一次」
function onEverySecond(callback) {
    everySecondListeners.push(callback);
}

// ---------- 1. 時鐘大小 ----------
function sizeClock() {
    let size;
    if (document.body.classList.contains("wonderland")) {
        // 結局：仙境畫布是 1600 x 1000，時鐘（含紙環）在畫布上佔 475 格。
        // 畫布會放大到蓋滿螢幕（取寬、高兩個比例中比較大的），時鐘也跟著一樣的比例放大，
        // 這樣時鐘才會剛好對準仙境裡留給它的位置
        const scale = Math.max(window.innerWidth / 1600, window.innerHeight / 1000);
        size = 475 * scale;
    } else {
        // 遊戲中：取螢幕寬、高中比較小的那個，用它的 50% 當時鐘大小
        size = Math.min(window.innerWidth, window.innerHeight) * 0.5;
        // 不要太小也不要太大
        size = Math.max(180, Math.min(size, 480));
    }
    // 存進 CSS 變數 --clock-size，CSS 會用它算出所有東西的大小
    document.documentElement.style.setProperty("--clock-size", size + "px");
}

// 時鐘慢慢變大或變小要花幾秒
const CLOCK_RESIZE_SECONDS = 1.8;

// 跟 sizeClock 一樣，但不是瞬間換大小，而是慢慢變過去
// （style.css 最上面用 @property 登記了 --clock-size，transition 才有作用）
function sizeClockSmoothly() {
    const root = document.documentElement;
    // 先打開「慢慢變」，再換大小
    root.style.transition = `--clock-size ${CLOCK_RESIZE_SECONDS}s ease-in-out`;
    sizeClock();
    // 變完之後關掉，平常拉視窗大小時時鐘還是馬上換大小
    setTimeout(() => {
        root.style.transition = "";
    }, CLOCK_RESIZE_SECONDS * 1000);
}

// ---------- 2. 畫刻度 ----------
function buildDial() {
    // 一圈有 60 格（60 秒），每格 6 度
    for (let i = 0; i < 60; i++) {
        const angle = i * 6;

        if (i % 5 === 0) {
            // 每 5 格是一個整點 → 畫「點點」
            const dot = document.createElement("div");
            dot.className = "hour-dot";

            // 用三角函數算出點點在圓周上的位置（單位是 %）
            // 角度要先換成「弧度」：弧度 = 角度 × π ÷ 180
            const radian = angle * Math.PI / 180;
            const radius = 42; // 離圓心 42%
            dot.style.left = (50 + radius * Math.sin(radian)) + "%";
            dot.style.top = (50 - radius * Math.cos(radian)) + "%";
            // 剪紙風格：每個點點大小差一點點，像手剪的（CSS 的 --dot 會用到）
            dot.style.setProperty("--dot", (5 + Math.random() * 0.8) + "%");

            dial.appendChild(dot);
            hourDots.push(dot);
        } else {
            // 其他的是「線」：先移到圓心，轉到角度，再往外推到圓周
            const tick = document.createElement("div");
            tick.className = "tick";
            // 剪紙風格：每條線的角度偏一點點（±0.8 度）、長短也不太一樣
            const wobble = (Math.random() - 0.5) * 1.6;
            tick.style.height = (3.4 + Math.random() * 1.4) + "%";
            tick.style.transform =
                `translate(-50%, -50%) rotate(${angle + wobble}deg) translateY(calc(var(--clock-size) * -0.42))`;
            dial.appendChild(tick);
        }
    }
}

// ---------- 3. 轉動指針 ----------
let lastSecond = -1;   // 記住上一次的秒數，秒數變了才更新

function updateClock() {
    const now = new Date();
    const h = now.getHours();
    const m = now.getMinutes();
    const s = now.getSeconds();

    // 秒數沒變 → 什麼都不做
    if (s === lastSecond) return;
    lastSecond = s;

    // 為什麼不用 s * 6？
    // 因為從 59 秒（354 度）跳到 0 秒（0 度）時，秒針會「倒轉一圈」。
    // 改用「今天過了幾秒 × 6」，角度只會一直變大，秒針就會一直往前走。
    const secondsToday = h * 3600 + m * 60 + s;
    secondHand.style.transform = `rotate(${secondsToday * 6}deg)`;
    // 分針：每分鐘 6 度，每秒再多走 0.1 度
    minuteHand.style.transform = `rotate(${(h * 60 + m) * 6 + s * 0.1}deg)`;
    // 時針：每分鐘走 0.5 度（一小時 30 度）
    hourHand.style.transform = `rotate(${(h * 60 + m) * 0.5}deg)`;

    // 每分鐘更新一次給螢幕報讀軟體的文字
    if (s === 0 || clockFace.getAttribute("aria-label") === "時鐘") {
        clockFace.setAttribute("aria-label", `現在時間 ${h} 點 ${m} 分`);
    }

    // 功能四：剛好整點（分 = 0、秒 = 0）→ 打開拱門
    if (m === 0 && s === 0) {
        openArch(h % 12);
    }

    // 通知所有「每秒叫我一次」的程式
    for (const callback of everySecondListeners) {
        callback();
    }
}

// ---------- 4. 整點拱門 ----------
function openArch(index) {
    const dot = hourDots[index];

    // 這個拱門已經開著了，就不要再開一次
    if (dot.classList.contains("is-arch")) return;

    // 隨機挑一個角色，再隨機決定「走出來」或「探頭」
    // （角色畫在 characters-paper.js：PAPER 是畫法，PAPER_NAMES 是中文名字）
    const key = PAPER_ARCH_GUESTS[Math.floor(Math.random() * PAPER_ARCH_GUESTS.length)];
    const name = PAPER_NAMES[key];
    const mode = Math.random() < 0.5 ? "walk" : "peek";

    // 點點加上 is-arch → CSS 讓它慢慢長成拱門
    // filter="url(#paper-cut)"：套上剪紙濾鏡（紙張顆粒 + 白邊 + 影子）
    dot.classList.add("is-arch", mode);
    dot.innerHTML = `<div class="arch-guest ${mode}">
        <svg viewBox="0 0 100 100"><g filter="url(#paper-cut)">${PAPER[key]}</g></svg>
    </div>`;

    announcer.textContent = mode === "walk"
        ? `整點了！${name}從拱門走了出來。`
        : `整點了！${name}從拱門探出頭來。`;

    // 20 秒後拱門關起來，變回點點
    setTimeout(() => {
        dot.classList.remove("is-arch", "walk", "peek");
        dot.innerHTML = "";
    }, 20000);
}
