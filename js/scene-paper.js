// ============================================================
// scene-paper.js — 功能五：剪紙「隧道書」仙境
//
// 想像一本立體的隧道書：好幾張中間挖了洞的紙一張張疊起來，
// 越後面的洞越小、顏色越亮，像一條通往兔子洞深處的發光隧道；
// 時鐘就在隧道的盡頭。四周的紙片上有書架、畫框、往下掉的茶杯和書，
// 前面幾層站著故事裡的角色，正在上演各種好笑的場面。
//
// 畫布 1600 x 1000，中心 (800, 500)。角色的畫法在 characters-paper.js。
// ============================================================

const CX = 800;
const CY = 500;

// 每一層紙的顏色：從最裡面（亮、暖）到最外面（暗、深紫）
const TUNNEL_COLORS = ["#F4C08E", "#E99A6B", "#CF7766", "#A85A74", "#86476C", "#62345A", "#45263F"];
// 目前使用的隧道配色（每個版型可以換）
let tunnelColors = TUNNEL_COLORS;

// ---------- 小工具：把一段 100x100 的圖放到畫面上 ----------
// actorName：有給的話（角色才有），多包一層 <g class="actor actor-角色名字">，
//   結局時 CSS 就能讓每個角色做自己的動作（走路、跳、搖擺……）。
//   為什麼要多包一層？外面那層已經用 transform 決定位置和大小，
//   直接在它身上加 CSS 動畫會把位置蓋掉。
function placeArt(art, x, y, size, rotate = 0, flip = false, actorName = "") {
    const s = size / 100;
    const flipPart = flip ? "scale(-1 1) translate(-100 0)" : "";
    let inner = `<g filter="url(#paper-cut)">${art}</g>`;
    if (actorName) {
        inner = `<g class="actor actor-${actorName}">${inner}</g>`;
    }
    return `<g transform="translate(${x} ${y}) rotate(${rotate} ${size / 2} ${size / 2}) scale(${s}) ${flipPart}">
        ${inner}</g>`;
}
function placePaper(name, x, y, size, flip = false, rotate = 0) {
    return placeArt(PAPER[name], x, y, size, rotate, flip, name);
}

// ---------- 一層挖了洞的紙 ----------
// 洞的邊緣用三角函數畫成彎彎曲曲、一圈小花邊的形狀
function holePath(rx, ry, seed, scallops) {
    let d = "";
    const n = 220;
    for (let i = 0; i <= n; i++) {
        const t = i / n * Math.PI * 2;
        const wobble = 1
            + 0.05 * Math.sin(3 * t + seed)
            + 0.03 * Math.sin(7 * t + seed * 2)
            + 0.03 * Math.abs(Math.sin(scallops * t));   // 一圈一圈的小花邊
        const x = CX + rx * wobble * Math.cos(t);
        const y = CY + ry * wobble * Math.sin(t);
        d += (i === 0 ? "M" : "L") + x.toFixed(1) + " " + y.toFixed(1);
    }
    return d + "Z";
}

function tunnelLayer(index) {
    const ry = 330 + index * 42;
    const rx = ry * 1.55;
    const hole = holePath(rx, ry, index * 1.7, 22 + index * 4);
    // fill-rule="evenodd"：外面的大長方形減掉裡面的洞 → 一張中間有洞的紙
    const d = `M-60 -60 H1660 V1060 H-60 Z ${hole}`;
    return `<path d="${d}" fill-rule="evenodd" fill="${tunnelColors[index]}" filter="url(#deep)"/>
            <path d="${d}" fill-rule="evenodd" fill="url(#woodgrain)" opacity="${0.25 + index * 0.05}"/>`;
}

// ---------- 小道具（都畫在 100 x 100 裡） ----------
const PROPS = {
    book: L(`<rect x="18" y="30" width="64" height="44" rx="3" fill="${P.orange}"/>
             <rect x="22" y="34" width="56" height="36" rx="2" fill="${P.paper}"/>
             <path d="M50 34 V70" stroke="${P.mauveLight}" stroke-width="1.2"/>
             <path d="M28 42 H44 M28 48 H44 M28 54 H40 M56 42 H72 M56 48 H72 M56 54 H68" stroke="${P.mauveLight}" stroke-width="1.2"/>`),
    teacup: L(`<ellipse cx="50" cy="78" rx="30" ry="7" fill="${P.white}"/>
               <path d="M28 46 H72 V58 Q72 76 50 76 Q28 76 28 58 Z" fill="${P.white}"/>
               <path d="M72 52 Q86 52 82 62 Q79 68 70 66" stroke="${P.white}" stroke-width="4" fill="none"/>
               <path d="M28 52 H72" stroke="${P.blueDark}" stroke-width="3"/>`)
        + `<path d="M42 40 Q36 30 44 22 Q50 14 44 6 M56 40 Q50 30 58 22 Q64 14 58 6" stroke="${P.paper}" stroke-width="2.4" fill="none" stroke-linecap="round" opacity="0.8"/>`,
    key: L(`<circle cx="26" cy="50" r="14" fill="none" stroke="${P.mustard}" stroke-width="6"/>
            <path d="M40 50 H86 M74 50 V62 M84 50 V60" stroke="${P.mustard}" stroke-width="6" stroke-linecap="round"/>`),
    frameRabbit: L(`<rect x="18" y="12" width="64" height="80" rx="6" fill="${P.plumDark}"/>
                    <rect x="25" y="19" width="50" height="66" rx="3" fill="${P.pink}"/>`)
        + `<path d="M50 2 L36 12 M50 2 L64 12" stroke="${P.plumDark}" stroke-width="1.5"/>
           <g transform="translate(25 22) scale(0.5)">${PAPER.rabbit}</g>`,
    frameHeart: L(`<ellipse cx="50" cy="52" rx="32" ry="40" fill="${P.plumDark}"/>
                   <ellipse cx="50" cy="52" rx="25" ry="33" fill="${P.paper}"/>`)
        + `<path d="M50 2 L36 14 M50 2 L64 14" stroke="${P.plumDark}" stroke-width="1.5"/>`
        + qHeart(50, 54, 22, P.red),
    bottle: L(`<path d="M42 30 L42 18 L58 18 L58 30 Q78 40 74 80 Q50 90 26 80 Q22 40 42 30 Z" fill="${P.blue}"/>
               <rect x="40" y="10" width="20" height="10" rx="3" fill="${P.brown}"/>
               <rect x="30" y="52" width="40" height="18" rx="2" fill="${P.paper}"/>`)
        + `<text x="50" y="64.5" font-size="8.5" text-anchor="middle" fill="${P.plumDark}" font-family="Georgia" font-weight="bold">DRINK ME</text>`,
    cake: L(`<rect x="18" y="46" width="64" height="34" rx="6" fill="${P.pink}"/>
             <path d="M18 52 Q50 34 82 52" stroke="${P.white}" stroke-width="8" fill="none"/>
             <circle cx="50" cy="36" r="7" fill="${P.red}"/>
             <rect x="26" y="60" width="48" height="14" rx="2" fill="${P.paper}"/>`)
        + `<text x="50" y="71" font-size="9" text-anchor="middle" fill="${P.plumDark}" font-family="Georgia" font-weight="bold">EAT ME</text>`,
    card: (symbol, red) => L(`<rect x="26" y="14" width="48" height="70" rx="6" fill="${P.paper}"/>`)
        + `<text x="50" y="62" font-size="34" text-anchor="middle" fill="${red ? P.red : P.plumDark}" font-family="Segoe UI Symbol, serif">${symbol}</text>`,
    jar: L(`<rect x="28" y="30" width="44" height="56" rx="10" fill="${P.paper}" opacity="0.95"/>
            <rect x="32" y="50" width="36" height="32" rx="8" fill="${P.red}"/>
            <rect x="26" y="22" width="48" height="10" rx="3" fill="${P.mustard}"/>`),
    globe: L(`<circle cx="50" cy="46" r="30" fill="${P.blue}"/>
              <path d="M34 34 Q42 28 48 36 Q44 46 36 44 Z M56 50 Q66 46 70 56 Q62 66 54 60 Z" fill="${P.plumDark}" opacity="0.7"/>
              <path d="M50 76 V88 M34 92 H66" stroke="${P.mustard}" stroke-width="4" stroke-linecap="round"/>`),
    mushroom: L(`<path d="M42 50 Q38 76 44 96 L58 96 Q62 76 58 50 Z" fill="${P.paper}"/>`)
        + L(`<path d="M4 54 Q50 -6 96 54 Q50 66 4 54 Z" fill="${P.red}"/>`)
        + `<ellipse cx="26" cy="40" rx="6" ry="4.5" fill="${P.paper}"/><ellipse cx="46" cy="26" rx="8" ry="6" fill="${P.paper}"/>
           <ellipse cx="70" cy="36" rx="7" ry="5" fill="${P.paper}"/><ellipse cx="58" cy="50" rx="4" ry="3" fill="${P.paper}"/>`,
    roseBush: L(`<ellipse cx="50" cy="62" rx="46" ry="34" fill="${P.teal}"/>`)
        + `<g filter="url(#layer)">`
        + [[24, 50, P.white], [44, 38, P.red], [66, 48, P.white], [32, 72, P.red], [58, 70, P.red], [78, 66, P.white]]
            .map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="9" fill="${c}"/><circle cx="${x}" cy="${y}" r="3.5" fill="none" stroke="${c === P.white ? P.pink : P.redDark}" stroke-width="1.6"/>`).join("")
        + `</g><path d="M66 48 Q66 52 64 56" stroke="${P.red}" stroke-width="3" stroke-linecap="round"/>`,
    // 茶會長桌：薄薄的桌面 + 粉紅桌巾花邊，桌上有茶杯和蛋糕
    teaTable: L(`<path d="M0 70 H100 L98 76 H2 Z" fill="${P.paper}"/>
                 <path d="M2 76 H98 L97 80 Q92 84 87 80 Q82 84 77 80 Q72 84 67 80 Q62 84 57 80 Q52 84 47 80 Q42 84 37 80 Q32 84 27 80 Q22 84 17 80 Q12 84 7 80 Q4 82 3 80 Z" fill="${P.pink}"/>
                 <rect x="8" y="80" width="3" height="18" fill="${P.brown}"/><rect x="89" y="80" width="3" height="18" fill="${P.brown}"/>`)
        + L(`<path d="M62 62 H72 V66 Q72 70 67 70 Q62 70 62 66 Z" fill="${P.white}"/><path d="M62 64 H72" stroke="${P.red}" stroke-width="1"/>
             <path d="M78 58 H90 V64 Q90 70 84 70 Q78 70 78 64 Z" fill="${P.white}"/><path d="M78 61 H90" stroke="${P.blueDark}" stroke-width="1"/>
             <ellipse cx="84" cy="56" rx="7" ry="2" fill="${P.white}"/>`),
    shelf: L(`<rect x="0" y="70" width="100" height="8" fill="${P.brown}"/>
              <path d="M14 78 Q14 92 26 94 M86 78 Q86 92 74 94" stroke="${P.brown}" stroke-width="5" fill="none"/>`)
        + L(`<rect x="8" y="36" width="9" height="34" fill="${P.blueDark}"/><rect x="18" y="42" width="8" height="28" fill="${P.orange}"/>
             <rect x="27" y="38" width="10" height="32" fill="${P.paper}"/><rect x="38" y="46" width="8" height="24" fill="${P.red}" transform="rotate(12 42 70)"/>
             <path d="M62 50 H88 V60 Q88 70 75 70 Q62 70 62 60 Z" fill="${P.white}"/><path d="M62 54 H88" stroke="${P.blueDark}" stroke-width="2"/>`),
};

// 對話泡泡（讓場面更好笑）
function bubble(x, y, w, text, tailX, tailY, size = 22) {
    return `<g filter="url(#layer)">
        <path d="M${x + w * 0.35} ${y + 46} L${tailX} ${tailY} L${x + w * 0.55} ${y + 46} Z" fill="${P.paper}"/>
        <rect x="${x}" y="${y}" width="${w}" height="50" rx="25" fill="${P.paper}"/>
    </g>
    <text x="${x + w / 2}" y="${y + 33}" font-size="${size}" text-anchor="middle" fill="${P.plumDark}"
          font-family="Georgia, serif" font-style="italic" font-weight="bold">${text}</text>`;
}

// ============================================================
// 把結局畫出來（版型與配色寫在 finale-layouts.js）
//   buildPaperScene(layout) ：時鐘「後面」那一層（隧道、背景角色）
//   buildPaperFront(layout) ：時鐘「前面」那一層（蓋在時鐘上的角色）
// ============================================================
function buildPaperScene(layout) {
    tunnelColors = layout.tunnel;   // 換成這個版型的隧道配色
    let svg = `<svg viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice">
    ${PAPER_FILTERS}
    <defs>
        <!-- 每層紙：表面顆粒 + 很深的落影（落在後面那一層上 → 立體感） -->
        <filter id="deep" x="-5%" y="-5%" width="110%" height="115%">
            <feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="3" seed="9" result="noise"/>
            <feColorMatrix in="noise" type="matrix" values="0 0 0 0 0.2  0 0 0 0 0.1  0 0 0 0 0.18  0 0 0 1 -0.45" result="speck"/>
            <feComposite in="speck" in2="SourceAlpha" operator="in" result="grain"/>
            <feMerge result="textured"><feMergeNode in="SourceGraphic"/><feMergeNode in="grain"/></feMerge>
            <feGaussianBlur in="SourceAlpha" stdDeviation="12" result="blur"/>
            <feOffset in="blur" dx="0" dy="10" result="offset"/>
            <feFlood flood-color="#1E0F1C" flood-opacity="0.6"/>
            <feComposite in2="offset" operator="in" result="shadow"/>
            <feMerge><feMergeNode in="shadow"/><feMergeNode in="textured"/></feMerge>
        </filter>
        <!-- 木紋：一條條彎彎的細線 -->
        <pattern id="woodgrain" width="70" height="240" patternUnits="userSpaceOnUse">
            <path d="M10 0 Q18 60 10 120 T10 240 M38 0 Q30 70 40 130 T36 240 M58 0 Q64 50 56 120 T60 240"
                  stroke="#1E0F1C" stroke-width="1.4" fill="none" opacity="0.35"/>
        </pattern>
        <!-- 隧道盡頭的光 -->
        <radialGradient id="glow" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stop-color="${layout.glow[0]}"/>
            <stop offset="0.45" stop-color="${layout.glow[1]}"/>
            <stop offset="1" stop-color="${layout.glow[2]}"/>
        </radialGradient>
        <radialGradient id="vignette" cx="0.5" cy="0.5" r="0.75">
            <stop offset="0.6" stop-color="#1E0F1C" stop-opacity="0"/>
            <stop offset="1" stop-color="#1E0F1C" stop-opacity="0.55"/>
        </radialGradient>
    </defs>
    <rect x="-60" y="-60" width="1720" height="1120" fill="url(#glow)"/>`;

    // 放射狀的光
    for (let i = 0; i < 24; i++) {
        const a1 = (i / 24) * Math.PI * 2;
        const a2 = a1 + 0.07;
        svg += `<path d="M${CX} ${CY} L${CX + 1400 * Math.cos(a1)} ${CY + 1400 * Math.sin(a1)} L${CX + 1400 * Math.cos(a2)} ${CY + 1400 * Math.sin(a2)} Z" fill="${layout.glow[0]}" opacity="0.3"/>`;
    }

    // 這個版型自己的背景內容（裡面會呼叫 tunnelLayer 疊紙）
    svg += layout.back();

    // 漂浮的光點
    for (let i = 0; i < 40; i++) {
        const x = (i * 397) % 1600;
        const y = (i * 263) % 1000;
        svg += `<circle cx="${x}" cy="${y}" r="${1.5 + (i % 3)}" fill="${layout.sparkle}" opacity="${0.35 + (i % 4) * 0.12}"/>`;
    }
    svg += `<rect x="-60" y="-60" width="1720" height="1120" fill="url(#vignette)"/></svg>`;
    return svg;
}

function buildPaperFront(layout) {
    return `<svg viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice">${layout.front()}</svg>`;
}

// ============================================================
// 給版型用的小工具
// ============================================================
const RIM = 300;   // 時鐘外圈（含紙環）的半徑，單位和畫布一樣

// 用「腳底中間」的位置放角色，比較好對齊地面：(cx, footY) 是腳底中心
function stand(name, cx, footY, size, flip = false, rotate = 0) {
    return placePaper(name, cx - size / 2, footY - size * 0.97, size, flip, rotate);
}

// 用角度算出錶框上的一個點（角度：0 度 = 3 點鐘方向，-90 度 = 12 點鐘方向）
function rimPoint(deg, r = RIM) {
    const rad = deg * Math.PI / 180;
    return [CX + r * Math.cos(rad), CY + r * Math.sin(rad)];
}

// 毛毛蟲趴在錶框的右上方：身體一節一節沿著錶框排，頭抬起來吐煙圈
function caterpillarOnClock() {
    let body = "";
    const angles = [-4, -12, -20, -28, -36, -44];
    angles.forEach((deg, i) => {
        const [x, y] = rimPoint(deg, RIM + 20);
        const r = 21 + i * 1.2;
        const color = i % 2 === 0 ? P.blueDark : P.blue;
        const [fx, fy] = rimPoint(deg, RIM - 4);   // 小腳：往錶的中心方向伸
        body += `<circle cx="${fx}" cy="${fy}" r="4.5" fill="${P.plumDark}"/>`
            + `<g filter="url(#layer)"><circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/></g>`
            + `<circle cx="${x - r * 0.25}" cy="${y - r * 0.3}" r="${r * 0.22}" fill="${P.mustard}"/>`;
    });
    const [hx, hy] = rimPoint(-56, RIM + 52);
    const head = `<g transform="translate(${hx} ${hy}) scale(2.6)">
        <path d="M-5 -10 Q-9 -20 -14 -21 M5 -10 Q9 -20 14 -21" stroke="${P.plumDark}" stroke-width="1.3" fill="none" stroke-linecap="round"/>
        <circle cx="-14" cy="-21" r="2" fill="${P.mustard}"/><circle cx="14" cy="-21" r="2" fill="${P.mustard}"/>
        ${L(`<circle cx="0" cy="0" r="13" fill="${P.blue}"/>`)}
        <g color="${P.blue}">${qLazy(-5.5, 0, 0.95)}${qLazy(5.5, 0, 0.95)}</g>
        ${qCheek(-9, 6, 2)}${qCheek(9, 6, 2)}
        <path d="M-2 8 Q0 9.5 2 8" stroke="${P.plumDark}" stroke-width="0.9" fill="none"/>
        <path d="M3 8.5 Q10 12 13 9" stroke="${P.brown}" stroke-width="1.6" fill="none" stroke-linecap="round"/>
    </g>`;
    const rings = [[1085, 170, 9], [1120, 135, 13], [1165, 95, 18]]
        .map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${P.paper}" stroke-width="3.5" opacity="0.85"/>`).join("");
    const words = `<text x="1150" y="60" font-size="26" fill="${P.paper}" font-family="Georgia, serif" font-style="italic" font-weight="bold" transform="rotate(-8 1150 60)">Who are YOU?</text>`;
    return `<g filter="url(#paper-cut)">${body}${head}</g>${rings}${words}`;
}

// 一隻抓住錶框的大手（給「巨人愛麗絲」版型用）。side = 1 是左手，-1 是右手
function giantHand(side) {
    const hand = `<g filter="url(#paper-cut)">
        ${L(`<ellipse cx="420" cy="520" rx="70" ry="60" fill="${P.blue}"/>`)}
        ${L(`<ellipse cx="478" cy="505" rx="42" ry="56" fill="${P.skin}"/>`)}
        ${[462, 488, 514, 540].map(y => L(`<rect x="478" y="${y - 12}" width="64" height="24" rx="12" fill="${P.skin}"/>`)).join("")}
        <ellipse cx="458" cy="466" rx="20" ry="12" fill="${P.skin}" transform="rotate(-30 458 466)"/>
    </g>`;
    return side === 1 ? hand : `<g transform="translate(1600 0) scale(-1 1)">${hand}</g>`;
}

// 一排小紙旗（三角旗）
function bunting(y, colors) {
    let s = `<path d="M-20 ${y} Q800 ${y + 90} 1620 ${y}" stroke="${P.brown}" stroke-width="3" fill="none"/>`;
    for (let i = 0; i < 22; i++) {
        const t = i / 21;
        const x = -20 + t * 1640;
        const yy = y + 90 * 4 * t * (1 - t) * 0.5;   // 跟著繩子的弧度
        s += `<path d="M${x - 26} ${yy} L${x + 26} ${yy} L${x} ${yy + 48} Z" fill="${colors[i % colors.length]}" filter="url(#layer)"/>`;
    }
    return s;
}

// 星星和月亮
function starrySky() {
    let s = "";
    for (let i = 0; i < 70; i++) {
        const x = (i * 211 + 37) % 1600;
        const y = (i * 137 + 11) % 1000;
        const r = 2 + (i % 4);
        s += `<path d="M${x} ${y - r * 2} L${x + r * 0.6} ${y - r * 0.6} L${x + r * 2} ${y} L${x + r * 0.6} ${y + r * 0.6} L${x} ${y + r * 2} L${x - r * 0.6} ${y + r * 0.6} L${x - r * 2} ${y} L${x - r * 0.6} ${y - r * 0.6} Z" fill="${P.mustard}" opacity="${0.5 + (i % 3) * 0.2}"/>`;
    }
    return s;
}

// 把很多點用平滑曲線連起來（給「黃金螺旋」版型的紙緞帶用）
function smoothPath(points) {
    let d = `M${points[0][0]} ${points[0][1]}`;
    for (let i = 1; i < points.length - 1; i++) {
        const mx = (points[i][0] + points[i + 1][0]) / 2;
        const my = (points[i][1] + points[i + 1][1]) / 2;
        d += ` Q${points[i][0]} ${points[i][1]} ${mx} ${my}`;
    }
    const last = points[points.length - 1];
    return d + ` L${last[0]} ${last[1]}`;
}
