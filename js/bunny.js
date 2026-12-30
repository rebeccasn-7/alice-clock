// ============================================================
// bunny.js — 功能三：在牌底下跳來跳去的小白兔
//   - 有時跳、有時坐著東張西望、有時低頭聞聞地上
//   - 身體慢慢變大、變小（就像故事裡喝了藥水、吃了蛋糕）
//   - 滑鼠一動，牠就一跳一跳跟著滑鼠；跳到滑鼠旁邊會坐下來看著你
//   - 滑鼠 3 秒沒動，牠又會自己到處跳
//   - 自己跳的時候跳出畫面邊界，會從另一邊跳回來
// ============================================================

const bunnyEl = document.getElementById("bunny");

// 小白兔的樣子：剪紙風格、側面、臉朝右（100 x 100 的 SVG）
// 顏色 P 和小工具 L() 寫在 characters-paper.js：
//   L(...)：把一片紙包起來，加上一點點影子，看起來是一層一層疊的
// 每個會動的零件都有 class，CSS 就能讓它們動起來：
//   .hind-leg 後腳、.front-leg 前腳、.tail 尾巴、.head 頭、.ears 耳朵、.eye 眼睛、.nose 鼻子
bunnyEl.innerHTML = `
<svg viewBox="0 0 100 100">
  <g filter="url(#paper-cut)">
    <!-- 毛茸茸的圓尾巴 -->
    <g class="tail">
      ${L(`<circle cx="22" cy="68" r="8" fill="${P.white}"/>
           <circle cx="19" cy="64" r="4" fill="${P.paper}"/>`)}
    </g>

    <!-- 後腳：大腿 + 長長的腳掌 -->
    <g class="hind-leg">
      ${L(`<ellipse cx="36" cy="80" rx="14" ry="12" fill="${P.paper}"/>
           <ellipse cx="40" cy="93" rx="13" ry="4" fill="${P.white}"/>`)}
    </g>

    <!-- 身體 -->
    ${L(`<ellipse cx="48" cy="73" rx="25" ry="19" fill="${P.white}"/>`)}

    <!-- 前腳 -->
    <g class="front-leg">
      ${L(`<path d="M61 80 L60 93 Q60 96 64 96 L70 96 Q72 94 69 92 L66 91 L67 80 Z" fill="${P.white}"/>`)}
    </g>

    <!-- 脖子上的珊瑚紅小蝴蝶結 -->
    ${L(`<path d="M60 60 L53 55 L54 66 Z M60 60 L67 54 L66 66 Z" fill="${P.blush}"/>
         <circle cx="60" cy="60" r="2.4" fill="${P.red}"/>`)}

    <!-- 頭（包含耳朵、眼睛、鼻子，低頭聞東西時整個頭一起動） -->
    <g class="head">
      <!-- 耳朵：後面那隻顏色深一點，前面那隻有粉紅色的內耳 -->
      <g class="ears">
        ${L(`<ellipse cx="60" cy="20" rx="5.5" ry="17" fill="#E9DCCB" transform="rotate(-24 62 36)"/>`)}
        ${L(`<ellipse cx="68" cy="18" rx="6.5" ry="19" fill="${P.white}" transform="rotate(-10 68 36)"/>
             <ellipse cx="68" cy="20" rx="3" ry="13" fill="${P.pink}" transform="rotate(-10 68 36)"/>`)}
      </g>

      ${L(`<ellipse cx="70" cy="50" rx="16" ry="14.5" fill="${P.white}"/>`)}

      <!-- 大圓眼睛 + 亮亮的反光 -->
      <g class="eye">
        <ellipse cx="76" cy="47" rx="2.8" ry="3.4" fill="${P.plumDark}"/>
        <circle cx="77" cy="45.8" r="1" fill="${P.white}"/>
      </g>

      <!-- 紅臉頰、粉紅鼻子、小嘴巴、鬍鬚 -->
      <circle cx="75" cy="55" r="3" fill="${P.blush}" opacity="0.45"/>
      <g class="nose">
        <path d="M83.5 51 L87 51.5 L85 54 Z" fill="${P.pink}"/>
        <path d="M85 54 L85 56 M85 56 Q83.5 57.5 82 56.5" stroke="${P.plumDark}" stroke-width="0.8" fill="none" stroke-linecap="round"/>
        <path d="M84 53 L95 50 M84 54 L95 55" stroke="${P.plumDark}" stroke-width="0.5" stroke-linecap="round" opacity="0.6"/>
      </g>
    </g>
  </g>
</svg>`;

// 小白兔現在的狀態
const bunny = {
    x: window.innerWidth * 0.2,     // 腳底的位置
    y: window.innerHeight * 0.8,
    dirX: 1,                        // 前進方向（-1 ~ 1）
    dirY: 0,
    scale: 1,                       // 現在的大小
    targetScale: 1,                 // 想要變成的大小（會慢慢靠近）
    mode: "hop",                    // hop 跳 / sit 坐著看前面 / look 東張西望 / sniff 低頭聞
    nextChange: 0,                  // 下次換動作的時間
    arrived: false,                 // 是不是已經跳到滑鼠旁邊了
    hopPhase: 0,                    // 這一跳跳到哪裡了：0 = 剛起跳，1 = 落地
};

const HOP_SECONDS = 0.55;           // 跳一下要幾秒

// 滑鼠的位置，和最後一次移動的時間
const mouse = { x: -9999, y: -9999, lastMove: -9999 };

// pointermove：滑鼠或手指在畫面上移動時觸發
window.addEventListener("pointermove", (event) => {
    mouse.x = event.clientX;
    mouse.y = event.clientY;
    mouse.lastMove = performance.now();   // performance.now()：網頁開啟到現在過了幾毫秒
});

// 隨機換一個動作
function chooseNextMode(now) {
    const modes = ["hop", "hop", "sit", "look", "sniff"];
    bunny.mode = modes[Math.floor(Math.random() * modes.length)];

    if (bunny.mode === "hop") {
        // 隨機挑一個方向，大多是左右跳，偶爾往上下
        const angle = Math.random() * Math.PI * 2;
        bunny.dirX = Math.cos(angle);
        bunny.dirY = Math.sin(angle) * 0.4;
    }

    // 隨機決定要變大還是變小（0.55 倍 ~ 1.6 倍）
    bunny.targetScale = 0.55 + Math.random() * 1.05;

    // 2.5 ~ 5 秒後再換下一個動作
    bunny.nextChange = now + 2500 + Math.random() * 2500;
}

let lastTime = performance.now();

// 每一個畫面（大約每秒 60 次）都會執行一次
function bunnyLoop(now) {
    const dt = Math.min((now - lastTime) / 1000, 0.1);   // 距離上一個畫面過了幾秒
    lastTime = now;

    if (now > bunny.nextChange) chooseNextMode(now);

    let mode = bunny.mode;
    let speed = 70;   // 平均每秒前進幾 px

    // 滑鼠 3 秒內動過 → 跟著滑鼠跳
    if (now - mouse.lastMove < 3000) {
        // 目標：腳底跳到滑鼠下面一點點的地方（原本身高的 0.3 倍）。
        // 不乘上 bunny.scale，是因為牠變大變小時腳底不會動（CSS 以腳底為中心縮放）
        const toX = mouse.x - bunny.x;
        const toY = mouse.y + bunnyHeight() * 0.3 - bunny.y;
        const distance = Math.hypot(toX, toY);

        // 已經坐在滑鼠旁邊的話，滑鼠要離開 40px 以上牠才會再跳，不然會抖來抖去
        if (bunny.arrived && distance < 40) {
            mode = "sit";
        } else if (distance > 12) {
            bunny.arrived = false;
            // 還沒到 → 朝滑鼠跳。離得越遠跳得越快（最慢 70、最快 240 px/秒）
            bunny.dirX = toX / distance;
            bunny.dirY = toY / distance;
            mode = "hop";
            speed = Math.max(70, Math.min(distance * 1.5, 240));
        } else {
            // 到了 → 坐下來，看著前面（也就是看著你）
            bunny.arrived = true;
            mode = "sit";
        }
    } else {
        bunny.arrived = false;
    }

    // ---- 跳一下 ----
    // 要跳的時候，或是還在半空中（不能停在空中，要先落地），hopPhase 就往前走
    if (mode === "hop" || bunny.hopPhase > 0) {
        bunny.hopPhase += dt / HOP_SECONDS;
        if (bunny.hopPhase >= 1) {
            // 落地了：要繼續跳就從 0 開始下一跳，不跳了就停在 0
            bunny.hopPhase = mode === "hop" ? bunny.hopPhase - 1 : 0;
        }

        // 只有在空中才往前進：用 sin 讓起跳、落地時慢，在最高點最快。
        // 乘上 π/2 是為了讓「平均速度」剛好等於 speed
        const push = Math.sin(Math.PI * bunny.hopPhase) * Math.PI / 2;
        let step = speed * push * dt;
        // 跟著滑鼠時，這一步不要跳過頭
        if (now - mouse.lastMove < 3000) {
            const left = Math.hypot(mouse.x - bunny.x, mouse.y + bunnyHeight() * 0.3 - bunny.y);
            step = Math.min(step, left);
        }
        bunny.x += bunny.dirX * step;
        bunny.y += bunny.dirY * step;
    }

    // 大小慢慢靠近目標（每秒靠近一點點 → 「漸漸」變大變小）
    bunny.scale += (bunny.targetScale - bunny.scale) * Math.min(1, dt * 0.7);

    // 跳出邊界 → 從另一邊回來
    const margin = bunnyHeight() * bunny.scale;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    if (bunny.x > vw + margin) bunny.x = -margin;
    if (bunny.x < -margin) bunny.x = vw + margin;
    if (bunny.y > vh + margin) bunny.y = 0;
    if (bunny.y < 0) bunny.y = vh + margin;

    // ---- 算出這一刻的樣子 ----
    // lift：離地多高。sin 從 0 → 1 → 0，剛好是一個拋物線般的弧
    const lift = Math.sin(Math.PI * bunny.hopPhase) * bunnyHeight() * 0.22 * bunny.scale;
    // 起跳和落地的瞬間，身體壓扁一點（寬一點、矮一點），像橡皮球
    const onGround = bunny.hopPhase < 0.12 || bunny.hopPhase > 0.88;
    const squashX = onGround && bunny.hopPhase > 0 ? 1.08 : 1;
    const squashY = onGround && bunny.hopPhase > 0 ? 0.9 : 1;

    // 套用到畫面：先移到 (x, y - 離地高度)，再把自己往左移一半、往上移整個身高（讓 x, y 是腳底中間）
    bunnyEl.style.transform =
        `translate(${bunny.x}px, ${bunny.y - lift}px) translate(-50%, -100%) ` +
        `scale(${bunny.scale * squashX}, ${bunny.scale * squashY})`;

    // 換 class，CSS 就會播對應的動畫
    // 在空中時加上 in-air：後腳往後蹬、前腳往前伸
    bunnyEl.className = bunny.hopPhase > 0 ? "hop" : mode;
    if (bunny.hopPhase > 0.12 && bunny.hopPhase < 0.88) bunnyEl.classList.add("in-air");
    if (bunny.dirX < 0) bunnyEl.classList.add("facing-left");

    requestAnimationFrame(bunnyLoop);   // 請瀏覽器下一個畫面再叫我一次
}

// 小白兔原本的身高（px）
function bunnyHeight() {
    return bunnyEl.offsetHeight;
}

function startBunny() {
    chooseNextMode(performance.now());
    requestAnimationFrame(bunnyLoop);
}
