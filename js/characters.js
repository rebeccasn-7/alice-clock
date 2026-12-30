// ============================================================
// characters.js — 故事角色的「畫法」
//
// 每個角色都是一段 SVG 文字，畫在 100 x 100 的小方格裡，
// 腳大約踩在 y = 98 的位置。
// 別的檔案只要寫 CHARACTERS.rabbit 就能拿到白兔的圖。
//
// SVG 小教學：
//   <circle cx="圓心x" cy="圓心y" r="半徑" fill="顏色"/>       圓
//   <ellipse cx cy rx="橫半徑" ry="直半徑"/>                    橢圓
//   <rect x y width height rx="圓角"/>                          長方形
//   <path d="M 起點 L 直線到 Q 曲線控制點 終點 Z 收尾"/>         自由路徑
// ============================================================

// 常用顏色
const INK = "#173A40";    // 線條
const SKIN = "#F8D9C6";   // 皮膚
const BLUSH = "#F5A3B5";  // 臉頰

// 畫一顆愛心的小工具：給中心點 (x, y)、大小 s、顏色
function heart(x, y, s, color) {
    return `<path d="M${x} ${y + s / 2}
        C${x - s} ${y - s / 6}, ${x - s / 2.2} ${y - s * 0.8}, ${x} ${y - s / 4}
        C${x + s / 2.2} ${y - s * 0.8}, ${x + s} ${y - s / 6}, ${x} ${y + s / 2} Z" fill="${color}"/>`;
}

// 畫一個黑桃的小工具（愛心倒過來 + 一個小尾巴）
function spade(x, y, s, color) {
    return `<g transform="rotate(180 ${x} ${y})">${heart(x, y, s, color)}</g>
        <path d="M${x} ${y} L${x - s / 4} ${y + s * 0.7} L${x + s / 4} ${y + s * 0.7} Z" fill="${color}"/>`;
}

const CHARACTERS = {

    // ---------- 白兔：白毛、粉紅眼睛、紅背心、拿懷錶 ----------
    rabbit: `
        <ellipse cx="43" cy="93" rx="7" ry="4" fill="#fff" stroke="${INK}" stroke-width="1.2"/>
        <ellipse cx="57" cy="93" rx="7" ry="4" fill="#fff" stroke="${INK}" stroke-width="1.2"/>
        <ellipse cx="50" cy="70" rx="16" ry="21" fill="#fff" stroke="${INK}" stroke-width="1.2"/>
        <path d="M37 58 Q50 52 63 58 L61 80 Q50 86 39 80 Z" fill="#E8558C"/>
        <circle cx="50" cy="66" r="1.5" fill="#F3C93A"/><circle cx="50" cy="73" r="1.5" fill="#F3C93A"/>
        <g transform="rotate(-10 41 30)">
            <ellipse cx="41" cy="17" rx="6" ry="15" fill="#fff" stroke="${INK}" stroke-width="1.2"/>
            <ellipse cx="41" cy="18" rx="2.6" ry="11" fill="#F7B6C8"/>
        </g>
        <g transform="rotate(12 59 30)">
            <ellipse cx="59" cy="17" rx="6" ry="15" fill="#fff" stroke="${INK}" stroke-width="1.2"/>
            <ellipse cx="59" cy="18" rx="2.6" ry="11" fill="#F7B6C8"/>
        </g>
        <circle cx="50" cy="38" r="15" fill="#fff" stroke="${INK}" stroke-width="1.2"/>
        <circle cx="44" cy="36" r="2.4" fill="#E8558C"/><circle cx="56" cy="36" r="2.4" fill="#E8558C"/>
        <path d="M48 42 L52 42 L50 44.5 Z" fill="#E8558C"/>
        <path d="M46 47 Q50 49 54 47" stroke="${INK}" fill="none" stroke-width="1"/>
        <path d="M40 43 L32 41 M40 45 L32 46 M60 43 L68 41 M60 45 L68 46" stroke="${INK}" stroke-width="0.6"/>
        <line x1="60" y1="62" x2="68" y2="60" stroke="#F3C93A" stroke-width="1.5"/>
        <circle cx="70" cy="68" r="7" fill="#F3C93A" stroke="${INK}" stroke-width="1"/>
        <circle cx="70" cy="68" r="5" fill="#fff"/>
        <path d="M70 68 L70 64.5 M70 68 L72.5 69" stroke="${INK}" stroke-width="0.9"/>`,

    // ---------- 柴郡貓：粉紫條紋、黃眼睛、大大的笑容 ----------
    cheshire: `
        <path d="M68 82 Q92 72 86 52 Q84 42 90 36" stroke="#C86FC9" stroke-width="7" fill="none" stroke-linecap="round"/>
        <ellipse cx="50" cy="77" rx="22" ry="19" fill="#C86FC9"/>
        <path d="M34 67 q6 6 0 14 M46 61 q5 8 0 18 M58 61 q5 8 0 18 M68 67 q-5 6 0 14" stroke="#8E3FA0" stroke-width="3.5" fill="none" stroke-linecap="round"/>
        <polygon points="31,32 34,8 48,22" fill="#C86FC9"/><polygon points="69,32 66,8 52,22" fill="#C86FC9"/>
        <polygon points="34,27 35,14 43,22" fill="#F7B6C8"/><polygon points="66,27 65,14 57,22" fill="#F7B6C8"/>
        <circle cx="50" cy="40" r="21" fill="#C86FC9"/>
        <path d="M44 20 q2 6 0 10 M56 20 q-2 6 0 10" stroke="#8E3FA0" stroke-width="3" fill="none" stroke-linecap="round"/>
        <ellipse cx="41" cy="36" rx="5.5" ry="6.5" fill="#F3E24A"/><ellipse cx="41" cy="36" rx="1.3" ry="5" fill="${INK}"/>
        <ellipse cx="59" cy="36" rx="5.5" ry="6.5" fill="#F3E24A"/><ellipse cx="59" cy="36" rx="1.3" ry="5" fill="${INK}"/>
        <path d="M30 45 Q50 66 70 45 Q50 55 30 45 Z" fill="#fff" stroke="${INK}" stroke-width="1.5"/>
        <path d="M37 49 L38 54 M43.5 51.5 L44 57 M50 52.5 L50 58.5 M56.5 51.5 L56 57 M63 49 L62 54" stroke="${INK}" stroke-width="1"/>`,

    // ---------- 瘋帽客：大綠帽（帽子上有 10/6 價格牌）、橘頭髮、紫外套 ----------
    hatter: `
        <rect x="41" y="80" width="6" height="15" fill="${INK}"/><rect x="53" y="80" width="6" height="15" fill="${INK}"/>
        <ellipse cx="43" cy="96" rx="6" ry="3" fill="#7A4A2E"/><ellipse cx="57" cy="96" rx="6" ry="3" fill="#7A4A2E"/>
        <path d="M33 90 L37 58 Q50 52 63 58 L67 90 Z" fill="#6C5BC9"/>
        <path d="M45 57 L50 75 L55 57 Z" fill="#fff"/>
        <path d="M42 57 L50 61 L42 65 Z M58 57 L50 61 L58 65 Z" fill="#F3C93A"/>
        <path d="M66 68 h9 v4 q0 5 -4.5 5 q-4.5 0 -4.5 -5 Z" fill="#fff" stroke="${INK}" stroke-width="1"/>
        <circle cx="36" cy="45" r="7" fill="#F08A3C"/><circle cx="64" cy="45" r="7" fill="#F08A3C"/>
        <circle cx="50" cy="45" r="13" fill="${SKIN}"/>
        <circle cx="45" cy="44" r="2" fill="${INK}"/><circle cx="55" cy="44" r="2" fill="${INK}"/>
        <circle cx="42" cy="49" r="2.5" fill="${BLUSH}"/><circle cx="58" cy="49" r="2.5" fill="${BLUSH}"/>
        <path d="M43 50 Q50 57 57 50" stroke="${INK}" fill="none" stroke-width="1.3"/>
        <ellipse cx="50" cy="32" rx="24" ry="5" fill="#2F7F70"/>
        <path d="M34 32 L30 4 Q50 0 70 4 L66 32 Z" fill="#3E9E8C"/>
        <path d="M32.6 24 L67.4 24 L66.8 30 L33.2 30 Z" fill="#E8558C"/>
        <g transform="rotate(10 61 16)">
            <rect x="55" y="11" width="13" height="9" fill="#fff" stroke="${INK}" stroke-width="0.6"/>
            <text x="56.5" y="18" font-size="5.5" fill="${INK}" font-family="Georgia">10/6</text>
        </g>`,

    // ---------- 三月兔：棕色長耳朵、眼睛瞪很大、頭上有稻草 ----------
    marchHare: `
        <ellipse cx="43" cy="94" rx="7" ry="3.5" fill="#C99A6E"/><ellipse cx="57" cy="94" rx="7" ry="3.5" fill="#C99A6E"/>
        <ellipse cx="50" cy="72" rx="16" ry="21" fill="#C99A6E"/>
        <path d="M38 61 Q50 57 62 61 L60 84 Q50 88 40 84 Z" fill="#43C59E"/>
        <g transform="rotate(-18 40 30)">
            <ellipse cx="40" cy="15" rx="5.5" ry="16" fill="#C99A6E"/><ellipse cx="40" cy="16" rx="2.4" ry="12" fill="#F2C9A8"/>
        </g>
        <g transform="rotate(24 60 30)">
            <ellipse cx="60" cy="15" rx="5.5" ry="16" fill="#C99A6E"/><ellipse cx="60" cy="16" rx="2.4" ry="12" fill="#F2C9A8"/>
        </g>
        <circle cx="50" cy="40" r="14" fill="#C99A6E"/>
        <ellipse cx="50" cy="47" rx="7" ry="5" fill="#F2DCC6"/>
        <circle cx="44" cy="37" r="4" fill="#fff"/><circle cx="45" cy="36" r="1.8" fill="${INK}"/>
        <circle cx="57" cy="38" r="3" fill="#fff"/><circle cx="56" cy="39" r="1.5" fill="${INK}"/>
        <ellipse cx="50" cy="44" rx="1.8" ry="1.3" fill="#E8558C"/>
        <rect x="48.5" y="48" width="3" height="3" fill="#fff" stroke="${INK}" stroke-width="0.4"/>
        <path d="M44 27 L40 20 M48 26 L47 18 M54 27 L58 19" stroke="#F3C93A" stroke-width="1.4"/>`,

    // ---------- 睡鼠：在茶壺裡睡覺 ----------
    dormouse: `
        <circle cx="40" cy="39" r="5" fill="#B79C86"/><circle cx="60" cy="39" r="5" fill="#B79C86"/>
        <circle cx="40" cy="39" r="2.5" fill="#F7B6C8"/><circle cx="60" cy="39" r="2.5" fill="#F7B6C8"/>
        <circle cx="50" cy="49" r="12" fill="#B79C86"/>
        <path d="M43 48 q2.5 2 5 0 M52 48 q2.5 2 5 0" stroke="${INK}" fill="none" stroke-width="1"/>
        <circle cx="50" cy="53" r="1.5" fill="#E8558C"/>
        <path d="M26 60 Q10 68 26 82" stroke="#9AD9E8" stroke-width="5" fill="none"/>
        <path d="M74 66 Q88 62 90 50 L86 50 Q84 60 72 74 Z" fill="#9AD9E8" stroke="${INK}" stroke-width="1"/>
        <path d="M24 72 Q24 54 50 54 Q76 54 76 72 Q76 94 50 94 Q24 94 24 72 Z" fill="#9AD9E8" stroke="${INK}" stroke-width="1"/>
        <circle cx="38" cy="70" r="3" fill="#F7B6C8"/><circle cx="50" cy="78" r="3" fill="#F7B6C8"/><circle cx="62" cy="70" r="3" fill="#F7B6C8"/>
        <ellipse cx="76" cy="46" rx="10" ry="3" fill="#7CC4D6" transform="rotate(25 76 46)"/>
        <text x="63" y="30" font-size="10" fill="${INK}" font-family="Georgia">z</text>
        <text x="71" y="20" font-size="14" fill="${INK}" font-family="Georgia">Z</text>`,

    // ---------- 紅心皇后：大紅裙、白色大領子、金皇冠 ----------
    queen: `
        <path d="M28 97 Q30 66 42 56 L58 56 Q70 66 72 97 Z" fill="#E8558C"/>
        ${heart(40, 82, 7, "#fff")}${heart(60, 82, 7, "#fff")}${heart(50, 70, 7, "#fff")}
        <path d="M29 52 Q50 22 71 52 Z" fill="#fff" stroke="${INK}" stroke-width="1"/>
        <circle cx="50" cy="40" r="11" fill="${SKIN}"/>
        <path d="M38 39 Q36 23 50 23 Q64 23 62 39 Q58 31 50 31 Q42 31 38 39 Z" fill="#B8323F"/>
        <path d="M40 25 L42 13 L46 21 L50 11 L54 21 L58 13 L60 25 Z" fill="#F3C93A" stroke="${INK}" stroke-width="0.8"/>
        <path d="M43 37 L47 39 M57 37 L53 39" stroke="${INK}" stroke-width="1.3"/>
        <circle cx="45.5" cy="41" r="1.5" fill="${INK}"/><circle cx="54.5" cy="41" r="1.5" fill="${INK}"/>
        <path d="M46 47 Q50 45 54 47" stroke="#B8323F" fill="none" stroke-width="1.5"/>
        <line x1="72" y1="52" x2="78" y2="92" stroke="#F3C93A" stroke-width="2.5"/>
        ${heart(71, 48, 9, "#B8323F")}`,

    // ---------- 紅心國王：藍袍白毛邊、鬍子 ----------
    king: `
        <path d="M32 97 Q33 66 44 58 L56 58 Q67 66 68 97 Z" fill="#3346D3"/>
        <path d="M44 58 L44 97 M56 58 L56 97" stroke="#fff" stroke-width="4"/>
        ${heart(50, 76, 8, "#E8558C")}
        <circle cx="50" cy="44" r="11" fill="${SKIN}"/>
        <path d="M40 46 Q50 66 60 46 Q50 52 40 46 Z" fill="#E9E4F4"/>
        <circle cx="46" cy="43" r="1.5" fill="${INK}"/><circle cx="54" cy="43" r="1.5" fill="${INK}"/>
        <path d="M40 34 L41 22 L45 29 L50 20 L55 29 L59 22 L60 34 Z" fill="#F3C93A" stroke="${INK}" stroke-width="0.8"/>`,

    // ---------- 紅心傑克：拿著偷來的水果塔 ----------
    knave: `
        <rect x="42" y="78" width="6" height="17" fill="#fff" stroke="${INK}" stroke-width="0.8"/>
        <rect x="52" y="78" width="6" height="17" fill="#E8558C"/>
        <path d="M36 82 L38 56 Q50 51 62 56 L64 82 Z" fill="#fff" stroke="${INK}" stroke-width="1"/>
        <path d="M38 56 L50 82 L62 56" fill="#E8558C"/>
        ${heart(50, 66, 8, "#fff")}
        <circle cx="50" cy="42" r="11" fill="${SKIN}"/>
        <path d="M39 40 Q39 28 50 28 Q61 28 61 40 L61 46 Q58 36 50 36 Q42 36 39 46 Z" fill="#7A4A2E"/>
        <circle cx="46" cy="43" r="1.5" fill="${INK}"/><circle cx="54" cy="43" r="1.5" fill="${INK}"/>
        <path d="M46 48 Q50 51 54 48" stroke="${INK}" fill="none" stroke-width="1"/>
        <ellipse cx="72" cy="66" rx="10" ry="3" fill="#fff" stroke="${INK}" stroke-width="0.8"/>
        <path d="M64 65 Q72 56 80 65 Z" fill="#F3C93A"/>
        <circle cx="70" cy="61" r="1.6" fill="#E8558C"/><circle cx="74" cy="62" r="1.6" fill="#E8558C"/>`,

    // ---------- 撲克牌士兵：身體是一張牌，拿著刷子塗玫瑰 ----------
    cardSoldier: `
        <rect x="40" y="86" width="5" height="10" fill="${INK}"/><rect x="55" y="86" width="5" height="10" fill="${INK}"/>
        <path d="M33 54 L22 70 M67 54 L80 46" stroke="${INK}" stroke-width="2.5" stroke-linecap="round"/>
        <line x1="80" y1="46" x2="88" y2="34" stroke="#7A4A2E" stroke-width="2"/>
        <ellipse cx="89" cy="32" rx="2.5" ry="4" fill="#E8558C" transform="rotate(35 89 32)"/>
        <rect x="32" y="42" width="36" height="46" rx="4" fill="#fff" stroke="${INK}" stroke-width="1.2"/>
        ${spade(50, 63, 12, INK)}
        ${spade(38, 49, 5, INK)}${spade(62, 81, 5, INK)}
        <circle cx="50" cy="32" r="10" fill="${SKIN}"/>
        <path d="M40 29 Q50 18 60 29 Z" fill="${INK}"/>
        <circle cx="46" cy="33" r="1.4" fill="${INK}"/><circle cx="54" cy="33" r="1.4" fill="${INK}"/>
        <path d="M47 37 Q50 35 53 37" stroke="${INK}" fill="none" stroke-width="1"/>`,

    // ---------- 毛毛蟲：一節一節的藍色身體 ----------
    caterpillar: `
        <circle cx="18" cy="88" r="9" fill="#3346D3"/><circle cx="30" cy="85" r="10" fill="#5B6CF0"/>
        <circle cx="43" cy="80" r="11" fill="#3346D3"/><circle cx="54" cy="70" r="11" fill="#5B6CF0"/>
        <circle cx="58" cy="57" r="10" fill="#3346D3"/>
        <path d="M14 88 q4 -6 8 0 M26 85 q4 -6 8 0 M39 80 q4 -6 8 0 M50 70 q4 -6 8 0" stroke="#9EB0FF" stroke-width="2" fill="none"/>
        <circle cx="60" cy="40" r="12" fill="#7C8CF5"/>
        <path d="M54 30 Q50 18 44 16 M66 30 Q70 18 76 16" stroke="${INK}" stroke-width="1.5" fill="none"/>
        <circle cx="44" cy="16" r="2" fill="#F3C93A"/><circle cx="76" cy="16" r="2" fill="#F3C93A"/>
        <path d="M54 39 q2.5 2 5 0 M61 39 q2.5 2 5 0" stroke="${INK}" fill="none" stroke-width="1.2"/>
        <path d="M57 46 Q60 48 63 46" stroke="${INK}" fill="none" stroke-width="1"/>
        <circle cx="76" cy="28" r="3" fill="none" stroke="#fff" stroke-width="1.2" opacity="0.8"/>
        <circle cx="83" cy="20" r="4.5" fill="none" stroke="#fff" stroke-width="1.2" opacity="0.6"/>
        <circle cx="91" cy="10" r="6" fill="none" stroke="#fff" stroke-width="1.2" opacity="0.4"/>`,

    // ---------- 公爵夫人：大頭、紫裙子、抱著變成小豬的嬰兒 ----------
    duchess: `
        <path d="M28 97 Q30 64 50 60 Q70 64 72 97 Z" fill="#8C7FD0"/>
        <circle cx="50" cy="40" r="16" fill="${SKIN}"/>
        <path d="M30 36 Q50 6 70 36 Q50 28 30 36 Z" fill="#43C59E"/>
        <circle cx="44" cy="40" r="2" fill="${INK}"/><circle cx="56" cy="40" r="2" fill="${INK}"/>
        <ellipse cx="50" cy="45" rx="3" ry="4" fill="#F0B8A0"/>
        <path d="M44 51 Q50 49 56 51" stroke="${INK}" fill="none" stroke-width="1.2"/>
        <ellipse cx="50" cy="76" rx="14" ry="10" fill="#fff" stroke="${INK}" stroke-width="0.8"/>
        <circle cx="50" cy="72" r="7" fill="#F7A8C0"/>
        <polygon points="44,67 45,62 48,66" fill="#F7A8C0"/><polygon points="56,67 55,62 52,66" fill="#F7A8C0"/>
        <ellipse cx="50" cy="74" rx="3" ry="2" fill="#E8879F"/>
        <circle cx="49" cy="74" r="0.6" fill="${INK}"/><circle cx="51" cy="74" r="0.6" fill="${INK}"/>
        <circle cx="47" cy="70" r="0.9" fill="${INK}"/><circle cx="53" cy="70" r="0.9" fill="${INK}"/>`,

    // ---------- 紅鶴：皇后的槌球棒 ----------
    flamingo: `
        <path d="M48 64 L47 97 M55 64 L58 80 L54 97" stroke="#E8558C" stroke-width="2" fill="none"/>
        <ellipse cx="54" cy="58" rx="17" ry="10" fill="#F48FB1"/>
        <path d="M48 54 Q60 48 70 58 Q60 62 48 54 Z" fill="#E8558C"/>
        <path d="M40 56 Q28 42 38 30 Q46 20 40 11" stroke="#F48FB1" stroke-width="5" fill="none" stroke-linecap="round"/>
        <circle cx="40" cy="10" r="5.5" fill="#F48FB1"/>
        <path d="M36 9 L29 15 L34 16 Z" fill="${INK}"/>
        <circle cx="41" cy="9" r="1" fill="${INK}"/>`,

    // ---------- 刺蝟：皇后的槌球 ----------
    hedgehog: `
        <path d="M22 86 L18 70 L28 76 L28 60 L37 70 L42 54 L48 68 L56 54 L60 70 L70 60 L70 76 L80 70 L78 86 Z" fill="#7A5A44"/>
        <ellipse cx="50" cy="84" rx="28" ry="12" fill="#9C7A5E"/>
        <ellipse cx="76" cy="86" rx="8" ry="7" fill="#E5C9A8"/>
        <circle cx="83" cy="85" r="1.5" fill="${INK}"/><circle cx="76" cy="83" r="1" fill="${INK}"/>`,

    // ---------- 獅鷲：老鷹頭、獅子身體、翅膀 ----------
    gryphon: `
        <rect x="38" y="78" width="6" height="18" fill="#D2A23A"/><rect x="62" y="78" width="6" height="18" fill="#D2A23A"/>
        <path d="M78 70 Q92 72 92 58" stroke="#D2A23A" stroke-width="3" fill="none"/>
        <circle cx="92" cy="56" r="4" fill="#A8772A"/>
        <ellipse cx="56" cy="72" rx="24" ry="13" fill="#E0B44A"/>
        <path d="M50 64 Q66 30 90 38 Q78 46 74 66 Z" fill="#C8963A"/>
        <path d="M58 58 Q70 44 82 44 M62 62 Q72 52 80 52" stroke="#A8772A" stroke-width="1.5" fill="none"/>
        <circle cx="32" cy="50" r="13" fill="#F3E3B0"/>
        <path d="M21 47 L10 53 L22 56 Z" fill="#F3C93A" stroke="${INK}" stroke-width="0.8"/>
        <circle cx="29" cy="46" r="2" fill="${INK}"/>
        <path d="M24 40 L32 38" stroke="${INK}" stroke-width="1.2"/>`,

    // ---------- 假海龜：牛頭、海龜殼、正在哭 ----------
    mockTurtle: `
        <ellipse cx="34" cy="92" rx="9" ry="4" fill="#7FC9A0"/><ellipse cx="70" cy="92" rx="9" ry="4" fill="#7FC9A0"/>
        <ellipse cx="54" cy="76" rx="27" ry="17" fill="#43C59E"/>
        <path d="M40 70 L50 62 L62 64 L68 74 L60 84 L46 84 Z" fill="none" stroke="#2F8F70" stroke-width="1.5"/>
        <path d="M30 76 L40 70 M68 74 L80 74 M46 84 L42 92 M60 84 L64 92" stroke="#2F8F70" stroke-width="1.5"/>
        <path d="M24 44 L16 36 L22 46 Z M42 44 L50 36 L44 46 Z" fill="#E9E4F4"/>
        <ellipse cx="33" cy="54" rx="12" ry="11" fill="#9C7A5E"/>
        <ellipse cx="33" cy="61" rx="7" ry="5" fill="#E5C9A8"/>
        <circle cx="29" cy="51" r="1.6" fill="${INK}"/><circle cx="37" cy="51" r="1.6" fill="${INK}"/>
        <path d="M27 48 L31 49 M39 48 L35 49" stroke="${INK}" stroke-width="1"/>
        <path d="M28 54 Q27 58 28 60" stroke="#7FD3FF" stroke-width="2" fill="none"/>`,

    // ---------- 渡渡鳥：灰藍色、勾勾嘴、拄著拐杖 ----------
    dodo: `
        <path d="M44 80 L42 96 M56 80 L58 96" stroke="#F3C93A" stroke-width="3"/>
        <line x1="72" y1="56" x2="74" y2="97" stroke="#7A4A2E" stroke-width="2.5"/>
        <path d="M68 56 Q72 52 76 56" stroke="#7A4A2E" stroke-width="2.5" fill="none"/>
        <ellipse cx="50" cy="66" rx="20" ry="18" fill="#8FA3B8"/>
        <path d="M30 62 Q22 66 26 74" stroke="#fff" stroke-width="3" fill="none"/>
        <circle cx="44" cy="38" r="12" fill="#8FA3B8"/>
        <path d="M32 38 Q16 40 20 52 Q24 46 34 44 Z" fill="#F3C93A" stroke="${INK}" stroke-width="0.8"/>
        <circle cx="44" cy="35" r="2" fill="${INK}"/>`,

    // ---------- 老鼠：游過眼淚池的那隻 ----------
    mouse: `
        <path d="M66 86 Q88 90 84 72" stroke="#B5A8C4" stroke-width="2" fill="none"/>
        <ellipse cx="52" cy="78" rx="16" ry="16" fill="#B5A8C4"/>
        <circle cx="38" cy="50" r="8" fill="#B5A8C4"/><circle cx="62" cy="50" r="8" fill="#B5A8C4"/>
        <circle cx="38" cy="50" r="4.5" fill="#F7B6C8"/><circle cx="62" cy="50" r="4.5" fill="#F7B6C8"/>
        <circle cx="50" cy="60" r="12" fill="#B5A8C4"/>
        <circle cx="45" cy="58" r="1.8" fill="${INK}"/><circle cx="55" cy="58" r="1.8" fill="${INK}"/>
        <circle cx="50" cy="64" r="1.8" fill="#E8558C"/>`,

    // ---------- 蜥蜴比爾：綠色小蜥蜴 ----------
    bill: `
        <path d="M58 84 Q80 92 86 76" stroke="#5DBB63" stroke-width="5" fill="none" stroke-linecap="round"/>
        <rect x="42" y="82" width="5" height="14" fill="#5DBB63"/><rect x="53" y="82" width="5" height="14" fill="#5DBB63"/>
        <ellipse cx="50" cy="70" rx="12" ry="16" fill="#5DBB63"/>
        <ellipse cx="50" cy="72" rx="7" ry="11" fill="#B8E6A8"/>
        <path d="M38 64 L28 72 M62 64 L72 58" stroke="#5DBB63" stroke-width="3.5" stroke-linecap="round"/>
        <ellipse cx="50" cy="46" rx="12" ry="10" fill="#5DBB63"/>
        <circle cx="45" cy="44" r="3" fill="#fff"/><circle cx="45.5" cy="44" r="1.5" fill="${INK}"/>
        <circle cx="55" cy="44" r="3" fill="#fff"/><circle cx="55.5" cy="44" r="1.5" fill="${INK}"/>
        <path d="M44 51 Q50 54 56 51" stroke="${INK}" fill="none" stroke-width="1"/>`,
};

// 整點時可以從拱門出來的角色（隨機挑一個）
const ARCH_GUESTS = [
    { key: "rabbit", name: "白兔" },
    { key: "cheshire", name: "柴郡貓" },
    { key: "hatter", name: "瘋帽客" },
    { key: "marchHare", name: "三月兔" },
    { key: "dormouse", name: "睡鼠" },
    { key: "queen", name: "紅心皇后" },
    { key: "caterpillar", name: "毛毛蟲" },
    { key: "cardSoldier", name: "撲克牌士兵" },
    { key: "dodo", name: "渡渡鳥" },
    { key: "flamingo", name: "紅鶴" },
];
