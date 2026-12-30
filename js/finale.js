// ============================================================
// finale.js — 功能五：全部牌消失後
//   1. 冒出繽紛的魔術煙霧和星星
//   2. 煙霧最濃的時候，換成立體繪本仙境（版型 J），時鐘換配色
//   3. 仙境像立體書一樣，一片一片從下往上彈起來
//   4. 煙霧慢慢散去
// ============================================================

const smoke = document.getElementById("smoke");
const scene = document.getElementById("scene");
const overlay = document.getElementById("overlay");
let finaleStarted = false;

// 結局用的版型（畫法寫在 finale-popup.js）
const FINALE = FINALE_LAYOUTS.J;

// 煙霧的顏色：跟剪紙配色一樣
const SMOKE_COLORS = ["#FFF4E0", "#F7A1B5", "#F2B544", "#36A69C", "#F26B5B", "#FFE2B8"];

function startFinale() {
    if (finaleStarted) return;   // 只做一次
    finaleStarted = true;

    const vw = window.innerWidth;
    const vh = window.innerHeight;

    // 1. 煙霧：40 團彩色、模糊的圓
    for (let i = 0; i < 40; i++) {
        const puff = document.createElement("div");
        puff.className = "puff";
        const size = 120 + Math.random() * 260;
        puff.style.width = size + "px";
        puff.style.height = size + "px";
        puff.style.left = Math.random() * vw + "px";
        puff.style.top = Math.random() * vh + "px";
        puff.style.background = SMOKE_COLORS[i % SMOKE_COLORS.length];
        // 每團煙飄的方向不一樣（CSS 的 @keyframes puff 會用到 --dx, --dy）
        puff.style.setProperty("--dx", (Math.random() - 0.5) * 300 + "px");
        puff.style.setProperty("--dy", (Math.random() - 0.5) * 300 + "px");
        // 不要同時出現，一團一團冒出來
        puff.style.animationDelay = Math.random() * 1.2 + "s";
        smoke.appendChild(puff);
    }

    // 2. 閃亮的星星
    for (let i = 0; i < 30; i++) {
        const star = document.createElement("span");
        star.className = "sparkle";
        star.textContent = "✦";
        star.style.left = Math.random() * vw + "px";
        star.style.top = Math.random() * vh + "px";
        star.style.fontSize = 14 + Math.random() * 26 + "px";
        star.style.animationDelay = Math.random() * 2.5 + "s";
        smoke.appendChild(star);
    }

    // 3. 1.5 秒後（煙霧最濃時）換成仙境
    setTimeout(showWonderland, 1500);

    // 6 秒後把煙霧清掉
    setTimeout(() => {
        smoke.innerHTML = "";
    }, 6000);
}

function showWonderland() {
    // 時鐘後面那一層、時鐘前面那一層
    scene.innerHTML = buildPaperScene(FINALE);
    overlay.innerHTML = buildPaperFront(FINALE);

    // 時鐘換成這個版型的配色：把 { ring1: "#F2B544", ... } 一個個變成 CSS 變數 --ring1 ...
    for (const name in FINALE.clock) {
        document.documentElement.style.setProperty("--" + name, FINALE.clock[name]);
    }

    document.body.classList.add("wonderland");
    sizeClockSmoothly();   // 時鐘慢慢變大，對準仙境留給它的位置

    // 立體書彈起來：後面那一層先彈，前面那一層接著彈
    const count = popUp(scene.querySelector("svg"), 0);
    const total = count + popUp(overlay.querySelector("svg"), count);

    announcer.textContent = "全部配對完成！仙境出現了。";

    // 等最後一片紙彈完，「再玩一次」按鈕才出現。
    // 最後一片等 0.3 + 片數 × 0.06 秒才開始，彈起來要 0.8 秒
    const popEnd = 0.3 + total * 0.06 + 0.8;
    setTimeout(() => {
        // can-replay：「Again」按鈕出現
        // scene-alive：角色開始動（style.css 的「仙境裡的角色動起來」）
        document.body.classList.add("can-replay", "scene-alive");
    }, popEnd * 1000);

    // 每個角色晚一點點、而且不一樣久才開始動，看起來才不會整齊得像在做體操
    for (const actor of document.querySelectorAll(".actor")) {
        actor.style.animationDelay = (Math.random() * 1.5).toFixed(2) + "s";
    }
}

// ---------- 再玩一次 ----------
// 時鐘上的「再玩一次」按鈕（index.html 的 #replay）
const replayButton = document.getElementById("replay");
replayButton.addEventListener("click", restartGame);

function restartGame() {
    // 1. 按鈕藏起來，仙境慢慢淡出（CSS 的 opacity transition 2.5 秒）
    document.body.classList.remove("can-replay", "scene-alive", "wonderland");

    // 2. 時鐘換回原本的配色：把結局設定的 CSS 變數拿掉，就會用回 style.css 的顏色
    for (const name in FINALE.clock) {
        document.documentElement.style.removeProperty("--" + name);
    }

    // 3. 時鐘慢慢縮回遊戲中的大小
    sizeClockSmoothly();

    // 4. 仙境淡出之後，把裡面的紙片清掉
    setTimeout(() => {
        scene.innerHTML = "";
        overlay.innerHTML = "";
    }, 2500);

    // 5. 等時鐘縮好，再發一副新的牌（cards.js 要用縮好的時鐘大小來排牌）
    setTimeout(() => {
        finaleStarted = false;   // 下次配完，結局可以再出現一次
        newGame();
    }, CLOCK_RESIZE_SECONDS * 1000);

    announcer.textContent = "新的一局開始了！";
}

// 把 SVG 裡每一片紙（最外層的 <g>）包進一個 <g class="pop">，
// CSS 的 .pop 會讓它從下往上彈起來。startIndex 用來決定要等多久才彈。
// 為什麼要另外包一層？因為很多紙片本來就有 transform（位置），
// 直接在它身上加 CSS 動畫會把原本的位置蓋掉。
function popUp(svg, startIndex) {
    // children 是「直接」在 svg 裡面的元素；[...] 把它變成一般的陣列才能用 filter
    const parts = [...svg.children].filter(el => el.tagName === "g");

    parts.forEach((part, i) => {
        // SVG 的元素要用 createElementNS 並寫出 SVG 的「命名空間」網址才建得出來
        const wrap = document.createElementNS("http://www.w3.org/2000/svg", "g");
        wrap.setAttribute("class", "pop");
        // 一片接一片，每片晚 0.06 秒
        wrap.style.animationDelay = (0.3 + (startIndex + i) * 0.06) + "s";
        part.before(wrap);      // 先把包裝放在紙片原本的位置
        wrap.appendChild(part); // 再把紙片放進包裝裡
    });

    return parts.length;
}
