// ============================================================
// characters-paper.js — 繪本剪紙風格的角色
//
// 造型參考：大頭、大圓眼（白眼球 + 小黑眼珠）、紅臉頰、細細的手腳；
// 色調：梅紫、燒橘、灰藍、奶油白、暗紅；
// 質感：每個角色表面都有一點點紙張顆粒，外面一圈淡淡的紙邊和落影。
//
// 每個角色畫在 100 x 100 的方格裡，腳踩在 y ≈ 97。
// 用法：<svg viewBox="0 0 100 100">${PAPER_FILTERS}<g filter="url(#paper-cut)">${PAPER.rabbit}</g></svg>
// ============================================================

// ---------- 繪本配色 ----------
const P = {
    plumDark: "#3B2238",
    plum: "#6E4466",
    mauve: "#8C5A7A",
    mauveLight: "#B88AA0",
    orange: "#E8803A",
    orangeLight: "#F4A261",
    cream: "#F3E6CF",
    paper: "#FBF2E2",
    white: "#FFFDF7",
    blue: "#86A6D3",
    blueDark: "#4D6FA3",
    red: "#B23A3A",
    redDark: "#7E2330",
    mustard: "#D9A441",
    teal: "#4E7C80",
    tealLight: "#86B3AC",
    pink: "#E7A2A8",
    brown: "#7A4A35",
    tan: "#C98B5E",
    skin: "#F6D9C4",
    blond: "#F3DC9B",
    blondDark: "#D9B566",
    grey: "#A79BB0",
    green: "#7FA36B",
    blush: "#E3735E",
};

// ---------- 濾鏡 ----------
// #paper-cut：紙張顆粒 + 外圈淡淡的紙邊 + 落影
// #layer    ：角色身上一層層紙片之間的小影子
const PAPER_FILTERS = `
<defs>
  <filter id="paper-cut" x="-25%" y="-25%" width="150%" height="150%">
    <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" seed="5" result="noise"/>
    <feColorMatrix in="noise" type="matrix"
        values="0 0 0 0 0.3  0 0 0 0 0.16  0 0 0 0 0.25  0 0 0 1.1 -0.5" result="speck"/>
    <feComposite in="speck" in2="SourceAlpha" operator="in" result="grain"/>
    <feMerge result="textured"><feMergeNode in="SourceGraphic"/><feMergeNode in="grain"/></feMerge>
    <feMorphology in="SourceAlpha" operator="dilate" radius="0.9" result="thick"/>
    <feFlood flood-color="${P.paper}"/>
    <feComposite in2="thick" operator="in" result="border"/>
    <feGaussianBlur in="thick" stdDeviation="1.3" result="blur"/>
    <feOffset in="blur" dx="1.6" dy="2.6" result="offset"/>
    <feFlood flood-color="#1E0F1C" flood-opacity="0.5"/>
    <feComposite in2="offset" operator="in" result="shadow"/>
    <feMerge><feMergeNode in="shadow"/><feMergeNode in="border"/><feMergeNode in="textured"/></feMerge>
  </filter>
  <filter id="layer" x="-20%" y="-20%" width="140%" height="140%">
    <feDropShadow dx="0.4" dy="0.8" stdDeviation="0.4" flood-color="#1E0F1C" flood-opacity="0.35"/>
  </filter>
</defs>`;

// ---------- 小零件 ----------
// 大圓眼：白眼球 + 小黑眼珠 + 反光 + 上眼皮線。lookX / lookY 讓眼珠往某個方向看
function qEye(x, y, s = 1, lookX = 0, lookY = 0) {
    return `<ellipse cx="${x}" cy="${y}" rx="${4 * s}" ry="${4.5 * s}" fill="${P.white}"/>
        <circle cx="${x + lookX * s}" cy="${y + lookY * s}" r="${1.7 * s}" fill="${P.plumDark}"/>
        <circle cx="${x + lookX * s + 0.6 * s}" cy="${y + lookY * s - 0.7 * s}" r="${0.6 * s}" fill="${P.white}"/>
        <path d="M${x - 4.2 * s} ${y - 1 * s} Q${x} ${y - 6.2 * s} ${x + 4.2 * s} ${y - 1 * s}" stroke="${P.plumDark}" stroke-width="${0.8 * s}" fill="none"/>`;
}
// 睡著的眼睛
function qSleep(x, y, s = 1) {
    return `<path d="M${x - 3 * s} ${y} Q${x} ${y + 2.6 * s} ${x + 3 * s} ${y}" stroke="${P.plumDark}" stroke-width="${0.9 * s}" fill="none" stroke-linecap="round"/>`;
}
// 半閉的懶洋洋眼睛
function qLazy(x, y, s = 1) {
    return `<ellipse cx="${x}" cy="${y}" rx="${3.6 * s}" ry="${3 * s}" fill="${P.white}"/>
        <circle cx="${x}" cy="${y + 0.8 * s}" r="${1.5 * s}" fill="${P.plumDark}"/>
        <path d="M${x - 3.8 * s} ${y - 0.2 * s} L${x + 3.8 * s} ${y - 0.2 * s} L${x + 3.6 * s} ${y - 3 * s} Q${x} ${y - 4 * s} ${x - 3.6 * s} ${y - 3 * s} Z" fill="currentColor"/>`;
}
// 紅臉頰
function qCheek(x, y, r = 2.6) {
    return `<circle cx="${x}" cy="${y}" r="${r}" fill="${P.blush}" opacity="0.5"/>`;
}
// 愛心
function qHeart(x, y, s, color) {
    return `<path d="M${x} ${y + s / 2} C${x - s} ${y - s / 6}, ${x - s / 2.2} ${y - s * 0.8}, ${x} ${y - s / 4}
        C${x + s / 2.2} ${y - s * 0.8}, ${x + s} ${y - s / 6}, ${x} ${y + s / 2} Z" fill="${color}"/>`;
}
// 黑桃
function qSpade(x, y, s, color) {
    return `<g transform="rotate(180 ${x} ${y})">${qHeart(x, y, s, color)}</g>
        <path d="M${x} ${y} L${x - s / 4} ${y + s * 0.7} L${x + s / 4} ${y + s * 0.7} Z" fill="${color}"/>`;
}
// 一層紙
function L(content) {
    return `<g filter="url(#layer)">${content}</g>`;
}
// 細細的腿（白襪 + 鞋）
function qLegs(x1, x2, top, color = P.white, shoe = P.plumDark) {
    return L(`<path d="M${x1} ${top} L${x1} 93 M${x2} ${top} L${x2} 93" stroke="${color}" stroke-width="3.2" stroke-linecap="round"/>
        <ellipse cx="${x1 - 1}" cy="94.5" rx="3.6" ry="2.2" fill="${shoe}"/><ellipse cx="${x2 + 1}" cy="94.5" rx="3.6" ry="2.2" fill="${shoe}"/>`);
}

const PAPER = {

    // ---------- 愛麗絲（站著，在牌底下走來走去用） ----------
    alice: `
        ${L(`<path d="M23 28 Q13 58 21 76 Q28 71 33 77 Q41 71 50 75 Q59 71 67 77 Q72 71 79 76 Q87 58 77 28 Z" fill="${P.blond}"/>
             <path d="M27 50 Q24 62 28 72 M73 50 Q76 62 72 72" stroke="${P.blondDark}" stroke-width="1" fill="none"/>`)}
        ${qLegs(46, 54, 76)}
        <path d="M37 56 L27 70 M63 56 L73 70" stroke="${P.skin}" stroke-width="2.6" stroke-linecap="round"/>
        ${L(`<path d="M30 77 Q50 85 70 77 L71 81 Q50 89 29 81 Z" fill="${P.red}"/>`)}
        ${L(`<path d="M39 50 L61 50 L71 79 Q50 85 29 79 Z" fill="${P.blue}"/>
             <circle cx="37" cy="53" r="5" fill="${P.blue}"/><circle cx="63" cy="53" r="5" fill="${P.blue}"/>`)}
        ${L(`<path d="M42.5 56 L57.5 56 L63 77 Q50 80 37 77 Z" fill="${P.white}"/>`)}
        <rect x="40" y="55" width="20" height="2.2" rx="1" fill="${P.plumDark}"/>
        ${L(`<path d="M44 49 L50 54 L56 49 Z" fill="${P.white}"/>`)}
        ${L(`<circle cx="50" cy="32" r="16" fill="${P.skin}"/>`)}
        ${L(`<path d="M34 32 Q33 15 50 15 Q67 15 66 32 Q62 22 55 24 Q50 19 45 24 Q38 22 34 32 Z" fill="${P.blond}"/>`)}
        <path d="M35 22 Q50 10 65 22" stroke="${P.plumDark}" stroke-width="2.2" fill="none"/>
        ${L(`<path d="M50 13 L40 3 L42 15 Z M50 13 L61 4 L58 16 Z" fill="${P.plumDark}"/><circle cx="50" cy="13" r="2.2" fill="${P.plumDark}"/>`)}
        ${qEye(43.5, 33, 1)}${qEye(56.5, 33, 1)}
        <path d="M40 26 Q43 24.5 46 26 M54 26 Q57 24.5 60 26" stroke="${P.blondDark}" stroke-width="0.9" fill="none" stroke-linecap="round"/>
        ${qCheek(39, 40)}${qCheek(61, 40)}
        <ellipse cx="50" cy="42.5" rx="1.6" ry="2.1" fill="${P.redDark}"/>`,

    // ---------- 愛麗絲（往下掉，結局畫面用） ----------
    aliceFall: `
        ${L(`<path d="M50 16 Q20 10 6 30 Q18 30 16 42 Q26 34 32 40 Q34 30 50 30 Z" fill="${P.blond}"/>
             <path d="M50 16 Q80 10 94 30 Q82 30 84 42 Q74 34 68 40 Q66 30 50 30 Z" fill="${P.blond}"/>`)}
        <path d="M44 74 L30 90 M56 74 L66 94" stroke="${P.white}" stroke-width="3.2" stroke-linecap="round"/>
        <ellipse cx="29" cy="91" rx="3.4" ry="2.2" fill="${P.plumDark}" transform="rotate(-40 29 91)"/>
        <ellipse cx="67" cy="95" rx="3.4" ry="2.2" fill="${P.plumDark}"/>
        <path d="M38 52 L18 44 M62 52 L84 46" stroke="${P.skin}" stroke-width="2.6" stroke-linecap="round"/>
        ${L(`<path d="M26 70 Q50 84 74 66 L76 72 Q50 92 24 76 Z" fill="${P.red}"/>`)}
        ${L(`<path d="M40 48 L60 48 Q76 58 75 68 Q50 82 25 72 Q26 58 40 48 Z" fill="${P.blue}"/>
             <circle cx="38" cy="51" r="5" fill="${P.blue}"/><circle cx="62" cy="51" r="5" fill="${P.blue}"/>`)}
        ${L(`<path d="M43 54 L57 54 L61 72 Q50 76 39 72 Z" fill="${P.white}"/>`)}
        <rect x="40" y="53" width="20" height="2.2" rx="1" fill="${P.plumDark}"/>
        ${L(`<circle cx="50" cy="32" r="15" fill="${P.skin}"/>`)}
        ${L(`<path d="M35 31 Q35 16 50 16 Q65 16 65 31 Q61 22 55 24 Q50 19 45 24 Q39 22 35 31 Z" fill="${P.blond}"/>`)}
        ${L(`<path d="M50 14 L40 2 L42 15 Z M50 14 L60 3 L58 16 Z" fill="${P.plumDark}"/>`)}
        ${qEye(44, 33, 1.1, 0, -0.6)}${qEye(56, 33, 1.1, 0, -0.6)}
        ${qCheek(39, 39.5)}${qCheek(61, 39.5)}
        <ellipse cx="50" cy="42" rx="2" ry="2.8" fill="${P.redDark}"/>`,

    // ---------- 白兔：灰藍外套、紅領結、盯著懷錶冒冷汗（我遲到了！） ----------
    rabbit: `
        ${L(`<g transform="rotate(-10 42 24)"><path d="M37 26 Q33 2 41 0 Q48 2 46 26 Z" fill="${P.white}"/><path d="M39.5 23 Q37.5 6 41.5 4 Q44.5 6 43.6 23 Z" fill="${P.pink}"/></g>
             <g transform="rotate(16 58 24)"><path d="M54 26 Q52 10 57 6 Q62 5 63 14 L61 26 Z" fill="${P.white}"/><path d="M56 24 Q55 12 57.5 9.5 Q60 9 60.3 15 L59 24 Z" fill="${P.pink}"/></g>`)}
        ${qLegs(45, 55, 78, P.white, P.white)}
        ${L(`<path d="M36 50 Q50 45 64 50 L70 86 Q62 84 58 80 L50 74 L42 80 Q38 84 30 86 Z" fill="${P.blueDark}"/>`)}
        ${L(`<path d="M42 50 L58 50 L59 72 Q50 76 41 72 Z" fill="${P.mustard}"/>`)}
        <circle cx="50" cy="58" r="1.1" fill="${P.brown}"/><circle cx="50" cy="64" r="1.1" fill="${P.brown}"/>
        ${L(`<path d="M44 46 L50 50 L44 54 Z M56 46 L50 50 L56 54 Z" fill="${P.red}"/><circle cx="50" cy="50" r="1.8" fill="${P.redDark}"/>`)}
        ${L(`<ellipse cx="50" cy="34" rx="14" ry="13" fill="${P.white}"/>`)}
        ${qEye(44, 33, 0.95, 2.2, 1.6)}${qEye(56, 33, 0.95, 2.2, 1.6)}
        <path d="M39.5 26 L46 28 M60.5 26 L54 28" stroke="${P.plumDark}" stroke-width="0.9" stroke-linecap="round"/>
        ${qCheek(40, 39, 2.2)}${qCheek(60, 39, 2.2)}
        <path d="M48.5 38.5 L51.5 38.5 L50 40.3 Z" fill="${P.pink}"/>
        <path d="M47.5 42.5 Q50 41 52.5 42.5" stroke="${P.plumDark}" stroke-width="0.9" fill="none" stroke-linecap="round"/>
        <rect x="49" y="42" width="2" height="2" fill="${P.white}" stroke="${P.plumDark}" stroke-width="0.3"/>
        <path d="M66 26 Q64 30 66 32 Q68 30 66 26 Z" fill="${P.blue}"/><path d="M70 32 Q68.5 35 70 36.5 Q71.5 35 70 32 Z" fill="${P.blue}"/>
        <path d="M60 62 Q65 58 66 52" stroke="${P.mustard}" stroke-width="1.1" fill="none"/>
        ${L(`<circle cx="67" cy="64" r="8.5" fill="${P.mustard}"/><circle cx="67" cy="64" r="6.2" fill="${P.paper}"/>
             <rect x="65.8" y="53.5" width="2.4" height="3" rx="0.8" fill="${P.mustard}"/>`)}
        <path d="M67 64 L67 59.5 M67 64 L70 65.5" stroke="${P.plumDark}" stroke-width="0.9" stroke-linecap="round"/>
        <ellipse cx="61" cy="66" rx="3.2" ry="2.6" fill="${P.white}"/>`,

    // ---------- 柴郡貓：梅紫條紋、黃眼睛、咧到耳朵的大笑 ----------
    cheshire: `
        ${L(`<path d="M70 84 Q95 78 90 54 Q88 44 95 38" stroke="${P.mauveLight}" stroke-width="8" fill="none" stroke-linecap="round"/>
             <path d="M84 77 L91 71 M89.5 60 L95 56 M91 47 L96 45" stroke="${P.plum}" stroke-width="3" stroke-linecap="round"/>`)}
        ${L(`<ellipse cx="50" cy="79" rx="21" ry="17" fill="${P.mauveLight}"/>`)}
        <path d="M35 71 q6 6 0 13 M46 65 q5 8 0 17 M58 65 q5 8 0 17 M67 71 q-5 6 0 13" stroke="${P.plum}" stroke-width="3" fill="none" stroke-linecap="round"/>
        ${L(`<polygon points="27,34 28,8 45,22" fill="${P.mauveLight}"/><polygon points="73,34 72,8 55,22" fill="${P.mauveLight}"/>
             <polygon points="30.5,28 31,15 40,22" fill="${P.pink}"/><polygon points="69.5,28 69,15 60,22" fill="${P.pink}"/>`)}
        ${L(`<ellipse cx="50" cy="40" rx="24" ry="20" fill="${P.mauveLight}"/>`)}
        <path d="M43 21 q2 5 0 9 M50 20 v9 M57 21 q-2 5 0 9 M27 38 h7 M66 38 h7" stroke="${P.plum}" stroke-width="2.4" fill="none" stroke-linecap="round"/>
        ${L(`<ellipse cx="40" cy="36" rx="6" ry="6.6" fill="${P.mustard}"/><ellipse cx="60" cy="36" rx="6" ry="6.6" fill="${P.mustard}"/>`)}
        <ellipse cx="41" cy="36.5" rx="1.4" ry="5" fill="${P.plumDark}"/><ellipse cx="61" cy="36.5" rx="1.4" ry="5" fill="${P.plumDark}"/>
        <path d="M34 31.5 Q40 29 46 32 M54 32 Q60 29 66 31.5" stroke="${P.plumDark}" stroke-width="1" fill="none"/>
        ${L(`<path d="M26 43 Q50 68 74 43 Q50 55 26 43 Z" fill="${P.white}"/>`)}
        <path d="M34 47.5 L35 52.5 M41 50.5 L41.5 56 M50 51.8 L50 58 M59 50.5 L58.5 56 M66 47.5 L65 52.5" stroke="${P.plumDark}" stroke-width="0.8"/>
        <path d="M26 43 Q50 68 74 43" stroke="${P.plumDark}" stroke-width="1" fill="none"/>
        <ellipse cx="50" cy="44" rx="2.2" ry="1.5" fill="${P.pink}"/>`,

    // ---------- 瘋帽客：大禮帽（10/6）、亂翹的橘頭髮、一大一小的瘋眼睛、茶倒出來了 ----------
    hatter: `
        ${qLegs(45, 55, 80, P.plumDark, P.brown)}
        ${L(`<path d="M31 90 L37 58 Q50 52 63 58 L69 90 Q60 86 56 92 L50 80 L44 92 Q40 86 31 90 Z" fill="${P.teal}"/>`)}
        ${L(`<path d="M44 57 L50 76 L56 57 Z" fill="${P.paper}"/>`)}
        ${L(`<path d="M40 56 L50 61 L40 66 Z M60 56 L50 61 L60 66 Z" fill="${P.mustard}"/><circle cx="50" cy="61" r="2.2" fill="${P.orange}"/>`)}
        <circle cx="43" cy="59" r="0.8" fill="${P.redDark}"/><circle cx="57" cy="63" r="0.8" fill="${P.redDark}"/>
        ${L(`<path d="M68 66 h10 v4 q0 6 -5 6 q-5 0 -5 -6 Z" fill="${P.white}" transform="rotate(-25 73 70)"/>`)}
        <path d="M78 64 Q82 72 80 80 Q79 86 81 90" stroke="${P.orangeLight}" stroke-width="2" fill="none" stroke-linecap="round"/>
        ${L(`<path d="M26 40 L33 44 L27 50 L35 50 L31 57 L40 52 Z" fill="${P.orange}"/><path d="M74 40 L67 44 L73 50 L65 50 L69 57 L60 52 Z" fill="${P.orange}"/>`)}
        ${L(`<circle cx="50" cy="44" r="13" fill="${P.skin}"/>`)}
        ${qEye(44.5, 43, 1.1, -0.6, 0.4)}${qEye(56, 43.5, 0.75, 0.6, 0.4)}
        ${qCheek(40.5, 49.5, 2.2)}${qCheek(59.5, 49.5, 2.2)}
        <path d="M43 50 Q50 58 57 50 Z" fill="${P.redDark}"/><rect x="48.5" y="50.2" width="3" height="2.2" fill="${P.white}"/>
        ${L(`<ellipse cx="50" cy="31" rx="23" ry="4.8" fill="${P.plum}"/>
             <path d="M34 31 L30 5 Q50 0 70 5 L66 31 Z" fill="${P.plum}" transform="rotate(-6 50 31)"/>
             <path d="M33 23 L67 21 L67.5 27 L33.5 29 Z" fill="${P.orange}"/>`)}
        ${L(`<g transform="rotate(4 60 14)"><rect x="54" y="9" width="13" height="9" rx="1" fill="${P.paper}"/>
             <text x="55.3" y="16" font-size="5.5" fill="${P.plumDark}" font-family="Georgia" font-weight="bold">10/6</text></g>`)}`,

    // ---------- 三月兔：耳朵豎很高、頭上插稻草、吐舌頭、拿著茶壺 ----------
    marchHare: `
        ${L(`<g transform="rotate(-18 42 28)"><path d="M37 30 Q33 4 41 2 Q48 4 46 30 Z" fill="${P.tan}"/><path d="M39.5 27 Q37 8 41.5 6 Q45 8 44 27 Z" fill="${P.cream}"/></g>
             <g transform="rotate(26 58 28)"><path d="M54 30 Q52 4 59 2 Q66 4 63 30 Z" fill="${P.tan}"/><path d="M56.5 27 Q55 8 59 6 Q62.5 8 61 27 Z" fill="${P.cream}"/></g>`)}
        ${qLegs(45, 55, 80, P.tan, P.tan)}
        ${L(`<ellipse cx="50" cy="70" rx="15" ry="18" fill="${P.tan}"/>`)}
        ${L(`<path d="M38 58 Q50 54 62 58 L60 82 Q50 86 40 82 Z" fill="${P.tealLight}"/>`)}
        <path d="M44 62 L56 62 M44 68 L56 68 M44 74 L56 74" stroke="${P.teal}" stroke-width="1"/>
        ${L(`<path d="M15 70 Q15 59 26 59 Q37 59 37 70 Q37 81 26 81 Q15 81 15 70 Z" fill="${P.white}"/>
             <path d="M14 64 Q7 63 7 71" stroke="${P.white}" stroke-width="2.4" fill="none"/>
             <rect x="22" y="55" width="8" height="4" rx="2" fill="${P.blueDark}"/>`)}
        <path d="M19 66 h14 M19 74 h14" stroke="${P.blueDark}" stroke-width="1.2"/>
        ${L(`<circle cx="50" cy="40" r="14" fill="${P.tan}"/>`)}
        ${L(`<ellipse cx="50" cy="47" rx="7.5" ry="5.2" fill="${P.cream}"/>`)}
        ${qEye(43.5, 37, 1.15, 1.4, -1)}${qEye(57, 38, 0.85, -1.2, 1.2)}
        <ellipse cx="50" cy="44.5" rx="1.8" ry="1.3" fill="${P.pink}"/>
        <path d="M46 49 Q50 52 54 49" stroke="${P.plumDark}" stroke-width="0.9" fill="none"/>
        <path d="M50 50.5 Q49 56 52 56 Q54 54 52 50.5 Z" fill="${P.pink}"/>
        <path d="M42 27 L37 17 M47 26 L45.5 15 M54 27 L59 17 M50 26 L51 16" stroke="${P.mustard}" stroke-width="1.4" stroke-linecap="round"/>`,

    // ---------- 睡鼠：戴著睡帽，在畫著貓臉的茶壺裡睡覺 ----------
    dormouse: `
        ${L(`<circle cx="39" cy="40" r="5.5" fill="${P.grey}"/><circle cx="61" cy="40" r="5.5" fill="${P.grey}"/>
             <circle cx="39" cy="40" r="3" fill="${P.pink}"/><circle cx="61" cy="40" r="3" fill="${P.pink}"/>`)}
        ${L(`<circle cx="50" cy="49" r="12" fill="${P.grey}"/>`)}
        ${L(`<path d="M38 44 Q42 30 56 34 Q66 36 72 30 Q70 40 62 42 Q52 40 38 44 Z" fill="${P.blue}"/><circle cx="72.5" cy="29.5" r="2.4" fill="${P.white}"/>`)}
        ${qSleep(45, 49)}${qSleep(55, 49)}
        ${qCheek(42, 53, 1.8)}${qCheek(58, 53, 1.8)}
        <circle cx="50" cy="53" r="1.3" fill="${P.pink}"/>
        ${L(`<path d="M27 62 Q10 68 26 84" stroke="${P.white}" stroke-width="5" fill="none" stroke-linecap="round"/>
             <path d="M73 68 Q88 64 90 50 L85 49 Q83 60 71 76 Z" fill="${P.white}"/>
             <path d="M24 74 Q24 56 50 56 Q76 56 76 74 Q76 95 50 95 Q24 95 24 74 Z" fill="${P.white}"/>`)}
        <path d="M30 64 Q50 60 70 64" stroke="${P.blueDark}" stroke-width="1.6" fill="none"/>
        <path d="M43 76 L45 70 L47.5 74 M52.5 74 L55 70 L57 76" stroke="${P.blueDark}" stroke-width="1.2" fill="none"/>
        <circle cx="46" cy="79" r="1.3" fill="${P.blueDark}"/><circle cx="54" cy="79" r="1.3" fill="${P.blueDark}"/>
        <path d="M47.5 83 Q50 85 52.5 83 M40 80 h-6 M60 80 h6" stroke="${P.blueDark}" stroke-width="0.9" fill="none"/>
        <text x="64" y="30" font-size="9" fill="${P.paper}" font-family="Georgia" font-style="italic" font-weight="bold">z</text>
        <text x="71" y="20" font-size="13" fill="${P.paper}" font-family="Georgia" font-style="italic" font-weight="bold">Z</text>`,

    // ---------- 紅心皇后：紅色高聳的頭髮、小皇冠、白臉、正在大吼 ----------
    queen: `
        ${L(`<path d="M25 97 Q27 66 42 57 L58 57 Q73 66 75 97 Z" fill="${P.red}"/>`)}
        ${qHeart(38, 84, 7, P.paper)}${qHeart(62, 84, 7, P.paper)}${qHeart(50, 74, 7, P.paper)}
        ${L(`<path d="M42 57 L58 57 L56 66 L44 66 Z" fill="${P.redDark}"/>`)}
        ${L(`<path d="M26 54 Q30 34 50 34 Q70 34 74 54 Q62 48 50 50 Q38 48 26 54 Z" fill="${P.white}"/>`)}
        <path d="M34 50 L38 39 M42 48 L44 36 M58 48 L56 36 M66 50 L62 39" stroke="${P.mauveLight}" stroke-width="0.7"/>
        ${L(`<path d="M34 40 Q28 18 40 8 Q50 0 60 8 Q72 18 66 40 Z" fill="${P.red}"/>
             <path d="M40 12 Q50 22 44 34 M60 12 Q50 22 56 34 M50 4 Q46 18 50 30" stroke="${P.redDark}" stroke-width="1.2" fill="none"/>`)}
        ${L(`<ellipse cx="50" cy="42" rx="10.5" ry="11.5" fill="${P.white}"/>`)}
        ${L(`<path d="M43 8 L44.5 0 L47.5 5 L50 -1 L52.5 5 L55.5 0 L57 8 Z" fill="${P.mustard}"/>`)}
        <path d="M42 37 L47.5 39.5 M58 37 L52.5 39.5" stroke="${P.plumDark}" stroke-width="1.4" stroke-linecap="round"/>
        <circle cx="45.5" cy="42" r="1.5" fill="${P.plumDark}"/><circle cx="54.5" cy="42" r="1.5" fill="${P.plumDark}"/>
        ${qCheek(42.5, 46.5, 2)}${qCheek(57.5, 46.5, 2)}
        <ellipse cx="50" cy="49" rx="3.2" ry="2.4" fill="${P.redDark}"/>
        ${L(`<rect x="76" y="48" width="2.4" height="46" rx="1" fill="${P.mustard}"/>${qHeart(77.2, 45, 10, P.red)}`)}`,

    // ---------- 紅心國王：小小的、緊張、皇冠歪掉、白鬍子 ----------
    king: `
        ${L(`<path d="M30 96 Q31 68 44 60 L56 60 Q69 68 70 96 Z" fill="${P.blueDark}"/>`)}
        ${L(`<path d="M44 60 L44 96 L38 96 Q38 72 44 60 Z M56 60 L56 96 L62 96 Q62 72 56 60 Z" fill="${P.paper}"/>`)}
        <circle cx="41" cy="76" r="0.9" fill="${P.plumDark}"/><circle cx="41" cy="86" r="0.9" fill="${P.plumDark}"/>
        <circle cx="59" cy="76" r="0.9" fill="${P.plumDark}"/><circle cx="59" cy="86" r="0.9" fill="${P.plumDark}"/>
        ${qHeart(50, 78, 9, P.red)}
        ${L(`<circle cx="50" cy="44" r="13" fill="${P.skin}"/>`)}
        ${L(`<path d="M37 47 Q50 74 63 47 Q57 53 50 51 Q43 53 37 47 Z" fill="${P.white}"/>`)}
        ${qEye(44.5, 42, 0.85, 0, 1)}${qEye(55.5, 42, 0.85, 0, 1)}
        <path d="M40 36 Q44.5 34 48 36.5 M52 36.5 Q55.5 34 60 36" stroke="${P.plumDark}" stroke-width="0.9" fill="none"/>
        ${qCheek(40, 47, 2)}${qCheek(60, 47, 2)}
        ${L(`<path d="M36 32 L35 20 L41 26 L45 17 L50 25 L55 17 L57 30 Z" fill="${P.mustard}" transform="rotate(-14 46 28)"/>`)}
        <path d="M64 34 Q62 38 64 40 Q66 38 64 34 Z" fill="${P.blue}"/>`,

    // ---------- 紅心傑克：偷水果塔，嘴邊還有餅乾屑 ----------
    knave: `
        ${qLegs(46, 54, 80, P.paper, P.plumDark)}
        ${L(`<path d="M35 84 L38 57 Q50 52 62 57 L65 84 Z" fill="${P.paper}"/>`)}
        ${L(`<path d="M50 53 L62 57 L65 84 L50 84 Z" fill="${P.red}"/>`)}
        ${qHeart(43.5, 70, 7, P.red)}${qHeart(56.5, 70, 7, P.paper)}
        ${L(`<circle cx="50" cy="42" r="12" fill="${P.skin}"/>`)}
        ${L(`<path d="M37.5 43 Q37 28 50 28 Q63 28 62.5 43 L62 50 Q59 37 50 37 Q41 37 38 50 Z" fill="${P.brown}"/>`)}
        ${qEye(45, 43, 0.85, 1.5, 0)}${qEye(55, 43, 0.85, 1.5, 0)}
        <path d="M41 38.5 L48 40 M52 40 L59 38.5" stroke="${P.plumDark}" stroke-width="0.9" stroke-linecap="round"/>
        <path d="M46.5 48.5 Q50 50.5 54 47.5" stroke="${P.plumDark}" stroke-width="0.9" fill="none" stroke-linecap="round"/>
        <circle cx="55" cy="50" r="0.6" fill="${P.mustard}"/><circle cx="56.5" cy="51.5" r="0.5" fill="${P.mustard}"/>
        ${L(`<ellipse cx="75" cy="64" rx="11" ry="3" fill="${P.white}"/><path d="M66 63 Q75 54 84 63 Z" fill="${P.mustard}"/>`)}
        <circle cx="72" cy="59" r="1.6" fill="${P.red}"/><circle cx="77" cy="60" r="1.6" fill="${P.red}"/><circle cx="74.5" cy="57" r="1.4" fill="${P.red}"/>`,

    // ---------- 撲克牌士兵：黑桃園丁，偷偷把白玫瑰漆成紅色，嚇到發抖 ----------
    cardSoldier: `
        ${qLegs(43, 57, 86, P.plumDark, P.plumDark)}
        <path d="M33 56 L22 68 M67 56 L80 46" stroke="${P.plumDark}" stroke-width="2.2" stroke-linecap="round"/>
        ${L(`<line x1="80" y1="46" x2="88" y2="33" stroke="${P.brown}" stroke-width="2" stroke-linecap="round"/>
             <ellipse cx="89" cy="31" rx="2.6" ry="4.2" fill="${P.red}" transform="rotate(35 89 31)"/>`)}
        <path d="M90 36 Q89 40 90 42 Q91 40 90 36 Z" fill="${P.red}"/>
        ${L(`<rect x="32" y="44" width="36" height="44" rx="4" fill="${P.paper}"/>`)}
        <rect x="35" y="47" width="30" height="38" rx="2.5" fill="none" stroke="${P.mauveLight}" stroke-width="0.7"/>
        ${qSpade(50, 64, 12, P.plumDark)}${qSpade(39, 51, 4.5, P.plumDark)}${qSpade(61, 81, 4.5, P.plumDark)}
        ${L(`<circle cx="50" cy="32" r="11" fill="${P.skin}"/>`)}
        ${L(`<path d="M38.5 30 Q50 14 61.5 30 L62 32 L38 32 Z" fill="${P.plum}"/><circle cx="50" cy="19" r="2.2" fill="${P.mustard}"/>`)}
        ${qEye(45.5, 35, 0.8, -1.4, 0)}${qEye(54.5, 35, 0.8, -1.4, 0)}
        <path d="M41 30.5 L47 32 M59 30.5 L53 32" stroke="${P.plumDark}" stroke-width="0.8"/>
        ${qCheek(42, 39, 1.6)}${qCheek(58, 39, 1.6)}
        <path d="M46.5 40.5 L48 39.5 L49.5 40.5 L51 39.5 L52.5 40.5 L54 39.5" stroke="${P.plumDark}" stroke-width="0.8" fill="none"/>`,

    // ---------- 毛毛蟲：灰藍色、懶洋洋的眼睛、吐出煙圈 ----------
    caterpillar: `
        ${L(`<circle cx="16" cy="88" r="8.5" fill="${P.blueDark}"/><circle cx="28" cy="85" r="9.5" fill="${P.blue}"/>
             <circle cx="41" cy="80" r="10.5" fill="${P.blueDark}"/><circle cx="52" cy="70" r="10.5" fill="${P.blue}"/>
             <circle cx="57" cy="57" r="9.5" fill="${P.blueDark}"/>`)}
        <circle cx="16" cy="96" r="1.8" fill="${P.plumDark}"/><circle cx="28" cy="94.3" r="1.8" fill="${P.plumDark}"/><circle cx="41" cy="90.3" r="1.8" fill="${P.plumDark}"/>
        <circle cx="28" cy="82" r="2" fill="${P.mustard}"/><circle cx="52" cy="67" r="2" fill="${P.mustard}"/><circle cx="41" cy="77" r="1.6" fill="${P.orangeLight}"/>
        ${L(`<path d="M44 58 L35 50 M64 62 L72 56" stroke="${P.blue}" stroke-width="2.4" stroke-linecap="round"/>`)}
        ${L(`<circle cx="59" cy="39" r="13" fill="${P.blue}"/>`)}
        <path d="M53 28 Q49 17 43 15 M65 28 Q69 17 75 15" stroke="${P.plumDark}" stroke-width="1.4" fill="none" stroke-linecap="round"/>
        <circle cx="43" cy="15" r="2.2" fill="${P.mustard}"/><circle cx="75" cy="15" r="2.2" fill="${P.mustard}"/>
        <g color="${P.blue}">${qLazy(53.5, 39)}${qLazy(64.5, 39)}</g>
        ${qCheek(50, 45, 2)}${qCheek(68, 45, 2)}
        <path d="M57 47 Q59 48.5 61 47" stroke="${P.plumDark}" stroke-width="0.9" fill="none"/>
        <circle cx="64" cy="47.5" r="1.4" fill="none" stroke="${P.paper}" stroke-width="1"/>
        <circle cx="76" cy="31" r="3" fill="none" stroke="${P.paper}" stroke-width="1.5"/>
        <circle cx="84" cy="22" r="4.4" fill="none" stroke="${P.paper}" stroke-width="1.5"/>
        <circle cx="91.5" cy="11" r="5.8" fill="none" stroke="${P.paper}" stroke-width="1.5"/>`,

    // ---------- 公爵夫人：超大頭、大鼻子、正在打噴嚏（胡椒太多），抱著小豬嬰兒 ----------
    duchess: `
        ${L(`<path d="M26 97 Q28 64 50 60 Q72 64 74 97 Z" fill="${P.plum}"/>`)}
        ${L(`<circle cx="50" cy="38" r="19" fill="${P.skin}"/>`)}
        ${L(`<path d="M26 32 Q50 -6 74 32 Q50 22 26 32 Z" fill="${P.teal}"/><path d="M30 30 Q50 26 70 30" stroke="${P.paper}" stroke-width="2.4" fill="none"/><circle cx="70" cy="16" r="4" fill="${P.orange}"/>`)}
        ${qSleep(42.5, 37, 1.2)}${qSleep(57.5, 37, 1.2)}
        ${qCheek(37, 45, 3.2)}${qCheek(63, 45, 3.2)}
        ${L(`<ellipse cx="50" cy="44" rx="4.6" ry="5.6" fill="#EFB89E"/>`)}
        <ellipse cx="50" cy="53" rx="4" ry="2.8" fill="${P.redDark}"/>
        <path d="M70 40 L78 36 M71 46 L80 46 M70 52 L78 56" stroke="${P.plumDark}" stroke-width="1" stroke-linecap="round"/>
        <circle cx="82" cy="40" r="0.8" fill="${P.plumDark}"/><circle cx="84" cy="48" r="0.7" fill="${P.plumDark}"/><circle cx="81" cy="54" r="0.8" fill="${P.plumDark}"/>
        ${L(`<ellipse cx="50" cy="78" rx="15" ry="10.5" fill="${P.paper}"/>`)}
        ${L(`<circle cx="50" cy="73" r="7.5" fill="${P.pink}"/>
             <polygon points="43.5,68 44.5,62.5 48,66.5" fill="${P.pink}"/><polygon points="56.5,68 55.5,62.5 52,66.5" fill="${P.pink}"/>`)}
        <ellipse cx="50" cy="75.5" rx="3.2" ry="2.2" fill="#D98494"/>
        <circle cx="48.8" cy="75.5" r="0.6" fill="${P.plumDark}"/><circle cx="51.2" cy="75.5" r="0.6" fill="${P.plumDark}"/>
        <circle cx="47" cy="71.5" r="0.9" fill="${P.plumDark}"/><circle cx="53" cy="71.5" r="0.9" fill="${P.plumDark}"/>`,

    // ---------- 紅鶴：皇后的槌球棒，一臉呆 ----------
    flamingo: `
        <path d="M48 64 L47 96 M56 64 L59 80 L54 96" stroke="${P.red}" stroke-width="2" fill="none" stroke-linecap="round"/>
        <circle cx="47.3" cy="80" r="1.6" fill="${P.red}"/><circle cx="59" cy="80" r="1.6" fill="${P.red}"/>
        ${L(`<ellipse cx="55" cy="57" rx="18" ry="11" fill="${P.pink}"/>`)}
        ${L(`<path d="M47 53 Q62 45 73 57 Q60 63 47 53 Z" fill="#D98494"/>`)}
        ${L(`<path d="M41 55 Q27 42 38 30 Q47 20 40 11" stroke="${P.pink}" stroke-width="6" fill="none" stroke-linecap="round"/>
             <circle cx="40" cy="10" r="6.5" fill="${P.pink}"/>
             <path d="M35 8 L27 13 Q28 17 33 15 Z" fill="${P.paper}"/>
             <path d="M29 11.8 L27 13 Q28 17 30.5 16 Z" fill="${P.plumDark}"/>`)}
        ${qEye(41.5, 8.5, 0.6, -0.8, 0.8)}${qEye(45, 9.5, 0.45, -0.8, 0.8)}`,

    // ---------- 刺蝟：皇后的槌球，縮成一團偷看 ----------
    hedgehog: `
        ${L(`<path d="M20 86 L15 70 L26 75 L26 58 L36 69 L42 51 L48 67 L56 51 L60 69 L70 58 L70 75 L81 70 L78 86 Z" fill="${P.brown}"/>`)}
        ${L(`<ellipse cx="50" cy="84" rx="28" ry="12" fill="${P.tan}"/>`)}
        ${L(`<ellipse cx="76" cy="84" rx="9" ry="7.5" fill="${P.cream}"/>`)}
        <circle cx="84.5" cy="83" r="1.8" fill="${P.plumDark}"/>
        ${qEye(75.5, 82, 0.6, 1, 0)}${qCheek(72.5, 87, 1.6)}`,

    // ---------- 獅鷲：老鷹頭、獅子身體、翅膀 ----------
    gryphon: `
        ${L(`<rect x="38" y="78" width="6" height="17" rx="2" fill="${P.mustard}"/><rect x="63" y="78" width="6" height="17" rx="2" fill="${P.mustard}"/>`)}
        <path d="M78 70 Q93 72 92 57" stroke="${P.mustard}" stroke-width="3" fill="none" stroke-linecap="round"/>
        <circle cx="92" cy="55" r="4" fill="${P.brown}"/>
        ${L(`<ellipse cx="56" cy="72" rx="24" ry="13" fill="${P.mustard}"/>`)}
        ${L(`<path d="M48 64 Q64 24 93 32 Q81 40 77 48 Q87 48 72 66 Z" fill="${P.orange}"/>`)}
        <path d="M60 56 Q70 44 83 38 M64 61 Q72 52 80 49" stroke="${P.paper}" stroke-width="1.2" fill="none" stroke-linecap="round"/>
        ${L(`<circle cx="31" cy="50" r="13" fill="${P.paper}"/>`)}
        ${L(`<path d="M20 46 L7 52 Q13 59 21 56 Z" fill="${P.mustard}"/>`)}
        ${qEye(30, 47, 1, -1, 0)}
        <path d="M23 40 L35 39" stroke="${P.plumDark}" stroke-width="1.2" stroke-linecap="round"/>`,

    // ---------- 假海龜：牛頭、海龜殼、哭得稀里嘩啦 ----------
    mockTurtle: `
        ${L(`<ellipse cx="33" cy="92" rx="9" ry="4" fill="${P.tealLight}"/><ellipse cx="72" cy="92" rx="9" ry="4" fill="${P.tealLight}"/>`)}
        ${L(`<ellipse cx="55" cy="76" rx="27" ry="17" fill="${P.teal}"/>`)}
        <path d="M42 70 L52 62 L64 64 L70 74 L62 84 L48 84 Z" fill="${P.tealLight}"/>
        <path d="M30 76 L42 70 M70 74 L82 74 M48 84 L44 92 M62 84 L66 92" stroke="${P.tealLight}" stroke-width="2"/>
        ${L(`<path d="M22 44 L14 34 L23 42 Z M42 44 L50 34 L41 42 Z" fill="${P.paper}"/>`)}
        ${L(`<ellipse cx="32" cy="54" rx="12.5" ry="11" fill="${P.brown}"/>`)}
        ${L(`<ellipse cx="32" cy="61" rx="7.5" ry="5.5" fill="${P.tan}"/>`)}
        <circle cx="29.5" cy="61" r="0.9" fill="${P.plumDark}"/><circle cx="34.5" cy="61" r="0.9" fill="${P.plumDark}"/>
        ${qEye(27.5, 51, 0.8, 0, 1)}${qEye(36.5, 51, 0.8, 0, 1)}
        <path d="M23.5 46.5 L29 48.5 M40.5 46.5 L35 48.5" stroke="${P.plumDark}" stroke-width="1" stroke-linecap="round"/>
        <path d="M25 54 Q21 62 23 70 Q25 64 25 54 Z M39.5 54 Q43 60 42 66 Q40 61 39.5 54 Z" fill="${P.blue}"/>
        <ellipse cx="22" cy="95" rx="8" ry="2" fill="${P.blue}" opacity="0.8"/>`,

    // ---------- 渡渡鳥：藍灰色、大勾勾嘴、拄著拐杖、一臉神氣 ----------
    dodo: `
        <path d="M44 80 L42 95 M56 80 L58 95" stroke="${P.mustard}" stroke-width="2.6" stroke-linecap="round"/>
        ${L(`<line x1="73" y1="56" x2="75" y2="96" stroke="${P.brown}" stroke-width="2.4" stroke-linecap="round"/>
             <path d="M68 57 Q72 51 77 56" stroke="${P.brown}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`)}
        ${L(`<ellipse cx="50" cy="66" rx="21" ry="19" fill="${P.grey}"/>`)}
        ${L(`<path d="M30 60 Q20 66 26 76 Q32 70 34 64 Z" fill="${P.paper}"/>`)}
        ${L(`<circle cx="45" cy="38" r="12.5" fill="${P.grey}"/>`)}
        ${L(`<path d="M33 37 Q14 38 17 53 Q23 46 34 45 Z" fill="${P.mustard}"/>`)}
        <g color="${P.grey}">${qLazy(46, 35, 1)}</g>
        <path d="M41 28.5 Q46 25.5 51 29" stroke="${P.plumDark}" stroke-width="1" fill="none"/>
        ${qCheek(51, 42, 2)}`,

    // ---------- 老鼠：剛從眼淚池爬出來，全身滴水、很生氣 ----------
    mouse: `
        <path d="M66 86 Q90 90 85 70" stroke="${P.grey}" stroke-width="2.2" fill="none" stroke-linecap="round"/>
        ${L(`<ellipse cx="52" cy="79" rx="16" ry="16" fill="${P.grey}"/>`)}
        ${L(`<circle cx="37" cy="49" r="9" fill="${P.grey}"/><circle cx="63" cy="49" r="9" fill="${P.grey}"/>
             <circle cx="37" cy="49" r="5" fill="${P.pink}"/><circle cx="63" cy="49" r="5" fill="${P.pink}"/>`)}
        ${L(`<circle cx="50" cy="60" r="12.5" fill="${P.grey}"/>`)}
        ${qEye(45, 59, 0.75)}${qEye(55, 59, 0.75)}
        <path d="M41.5 54 L47.5 56 M58.5 54 L52.5 56" stroke="${P.plumDark}" stroke-width="1.1" stroke-linecap="round"/>
        ${qCheek(42, 64, 1.8)}${qCheek(58, 64, 1.8)}
        <circle cx="50" cy="64.5" r="1.6" fill="${P.pink}"/>
        <path d="M36 70 Q34.5 74 36 76 Q37.5 74 36 70 Z M66 72 Q64.5 76 66 78 Q67.5 76 66 72 Z M52 94 Q50.5 97 52 99 Q53.5 97 52 94 Z" fill="${P.blue}"/>`,

    // ---------- 蜥蜴比爾：扛著梯子，一臉不知道發生什麼事 ----------
    bill: `
        ${L(`<path d="M66 20 L82 92 M76 18 L92 90" stroke="${P.tan}" stroke-width="2.2" stroke-linecap="round"/>
             <path d="M68 30 L78 28 M71 44 L81 42 M74 58 L84 56 M77 72 L87 70 M80 86 L90 84" stroke="${P.tan}" stroke-width="1.8"/>`)}
        <path d="M58 84 Q76 92 80 78" stroke="${P.green}" stroke-width="4.6" fill="none" stroke-linecap="round"/>
        ${L(`<rect x="42" y="82" width="4.6" height="13" rx="2" fill="${P.green}"/><rect x="53.4" y="82" width="4.6" height="13" rx="2" fill="${P.green}"/>`)}
        ${L(`<ellipse cx="50" cy="70" rx="12" ry="16" fill="${P.green}"/>`)}
        <ellipse cx="50" cy="72" rx="7" ry="11" fill="#C6D9A6"/>
        <path d="M38 64 L28 72 M62 64 L70 56" stroke="${P.green}" stroke-width="3.2" stroke-linecap="round"/>
        ${L(`<ellipse cx="50" cy="46" rx="12.5" ry="10.5" fill="${P.green}"/>`)}
        ${qEye(45, 43, 0.95, 0.5, -0.6)}${qEye(55, 43, 0.95, -0.5, -0.6)}
        <path d="M45 51.5 Q47.5 50 50 51.5 Q52.5 53 55 51.5" stroke="${P.plumDark}" stroke-width="0.9" fill="none"/>
        <text x="60" y="34" font-size="9" fill="${P.paper}" font-family="Georgia" font-weight="bold">?</text>`,
};

// ---------- 背對畫面的愛麗絲（立體繪本結局用：她正走向時鐘） ----------
PAPER.aliceBack = `
    ${qLegs(45, 55, 78)}
    <path d="M37 56 L28 72 M63 56 L72 72" stroke="${P.skin}" stroke-width="2.8" stroke-linecap="round"/>
    ${L(`<path d="M31 79 Q50 86 69 79 L70 83 Q50 90 30 83 Z" fill="${P.white}"/>`)}
    ${L(`<path d="M39 50 L61 50 L71 81 Q50 87 29 81 Z" fill="${P.blue}"/>
         <circle cx="37" cy="53" r="5" fill="${P.blue}"/><circle cx="63" cy="53" r="5" fill="${P.blue}"/>`)}
    ${L(`<path d="M44 60 L50 64 L44 70 Z M56 60 L50 64 L56 70 Z" fill="${P.white}"/>
         <path d="M48 64 L44 78 M52 64 L56 78" stroke="${P.white}" stroke-width="2.4" stroke-linecap="round"/>`)}
    <rect x="40" y="62" width="20" height="2.4" rx="1" fill="${P.white}"/>
    ${L(`<path d="M34 30 Q33 14 50 14 Q67 14 66 30 Q69 46 66 60 Q62 57 58 62 Q54 57 50 62 Q46 57 42 62 Q38 57 34 60 Q31 46 34 30 Z" fill="${P.blond}"/>`)}
    <path d="M40 26 Q38 42 41 58 M50 20 Q49 40 50 58 M60 26 Q62 42 59 58" stroke="${P.blondDark}" stroke-width="1" fill="none"/>
    <path d="M35 22 Q50 13 65 22" stroke="${P.plumDark}" stroke-width="2.4" fill="none"/>
    ${L(`<path d="M50 14 L40 3 L42 16 Z M50 14 L61 4 L58 17 Z" fill="${P.plumDark}"/><circle cx="50" cy="14" r="2.4" fill="${P.plumDark}"/>`)}`;

// 角色的中文名字
const PAPER_NAMES = {
    alice: "愛麗絲", aliceFall: "掉進兔子洞的愛麗絲", aliceBack: "走向時鐘的愛麗絲（背影）", rabbit: "白兔", cheshire: "柴郡貓", hatter: "瘋帽客",
    marchHare: "三月兔", dormouse: "睡鼠", queen: "紅心皇后", king: "紅心國王", knave: "紅心傑克",
    cardSoldier: "撲克牌士兵", caterpillar: "毛毛蟲", duchess: "公爵夫人與小豬", flamingo: "紅鶴",
    hedgehog: "刺蝟", gryphon: "獅鷲", mockTurtle: "假海龜", dodo: "渡渡鳥", mouse: "老鼠", bill: "蜥蜴比爾",
};

// 整點時可能從拱門出來的角色
const PAPER_ARCH_GUESTS = ["rabbit", "cheshire", "hatter", "marchHare", "dormouse", "queen", "caterpillar", "cardSoldier", "dodo", "flamingo"];
