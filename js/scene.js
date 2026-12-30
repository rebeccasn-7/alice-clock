// ============================================================
// scene.js — 功能五的仙境封面
// 用 SVG 畫出一整片仙境：粉紅天空、紫色樹幹、薄荷色樹冠、
// 大蘑菇、兔子洞樹樁、瘋狂茶會、皇后的玫瑰園……
// 還有故事裡出現過的角色（畫法在 characters.js）。
//
// 畫布大小是 1600 x 1000，中間（時鐘的位置）留空，角色都放在四周。
// ============================================================

// 把一個角色放到畫面上：x, y 是左上角，size 是大小，flip = true 會左右翻轉
function place(name, x, y, size, flip = false) {
    const s = size / 100;   // 角色原本畫在 100 x 100 裡，所以要縮放
    const flipPart = flip ? `scale(-1 1) translate(-100 0)` : "";
    return `<g transform="translate(${x} ${y}) scale(${s}) ${flipPart}">${CHARACTERS[name]}</g>`;
}

// 一串掛下來的藤蔓：從 (x, y) 往下長 length 那麼長
function vine(x, y, length) {
    let svg = `<path d="M${x} ${y} q12 ${length / 3} -4 ${length / 1.6} t6 ${length / 2.6}"
                stroke="#1E5C5A" stroke-width="2.5" fill="none"/>`;
    for (let i = 14; i < length; i += 16) {
        const side = (i / 16) % 2 < 1 ? -1 : 1;   // 葉子一左一右
        svg += `<ellipse cx="${x + side * 7}" cy="${y + i}" rx="8" ry="3.5" fill="#2F8F7F"
                  transform="rotate(${side * 35} ${x + side * 7} ${y + i})"/>`;
    }
    return svg;
}

// 一朵小花：細莖 + 圓圓的花
function flower(x, y, color) {
    return `<path d="M${x} ${y} q-6 30 2 60" stroke="#1E5C5A" stroke-width="2.5" fill="none"/>
            <circle cx="${x}" cy="${y}" r="13" fill="${color}"/>
            <circle cx="${x}" cy="${y}" r="5" fill="#F3C93A"/>`;
}

// 漂浮的撲克牌花色符號（封面上也有）
function floatingSuit(x, y, symbol, color, angle) {
    return `<text x="${x}" y="${y}" font-size="44" fill="${color}" transform="rotate(${angle} ${x} ${y})"
             font-family="Segoe UI Symbol, Apple Symbols, serif">${symbol}</text>`;
}

function buildSceneSVG() {
    let svg = `<svg viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice">
    <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#F3A9C4"/>
            <stop offset="0.55" stop-color="#F9C9B8"/>
            <stop offset="1" stop-color="#FBE0C8"/>
        </linearGradient>
        <linearGradient id="trunk" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stop-color="#CDC3F3"/>
            <stop offset="1" stop-color="#A496DA"/>
        </linearGradient>
        <radialGradient id="bush" cx="0.4" cy="0.3">
            <stop offset="0" stop-color="#7BE6C0"/>
            <stop offset="1" stop-color="#2FA884"/>
        </radialGradient>
        <linearGradient id="ground" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#DCEBF7"/>
            <stop offset="1" stop-color="#BCD3EC"/>
        </linearGradient>
        <pattern id="dots" width="22" height="22" patternUnits="userSpaceOnUse">
            <circle cx="5" cy="5" r="2.2" fill="#9FD3CB" stroke="none"/>
            <circle cx="16" cy="15" r="1.6" fill="#9FD3CB" stroke="none"/>
        </pattern>
    </defs>

    <!-- 天空 -->
    <rect width="1600" height="1000" fill="url(#sky)" stroke="none"/>`;

    // 紫色樹幹
    for (const x of [90, 260, 430, 1130, 1290, 1460]) {
        svg += `<rect x="${x}" y="120" width="74" height="640" rx="37" fill="url(#trunk)"/>`;
    }
    // 樹幹之間的橫樑（像封面那樣）
    svg += `<rect x="150" y="300" width="380" height="44" rx="22" fill="url(#trunk)"/>
            <rect x="1080" y="330" width="440" height="44" rx="22" fill="url(#trunk)"/>`;

    // 地面 + 小石頭
    svg += `<path d="M0 720 Q400 690 800 705 Q1200 720 1600 700 L1600 1000 L0 1000 Z" fill="url(#ground)"/>`;
    for (const [x, y] of [[120, 900], [560, 960], [700, 860], [980, 940], [1240, 980], [1500, 930], [430, 990]]) {
        svg += `<ellipse cx="${x}" cy="${y}" rx="14" ry="6" fill="#B3A6E6"/>`;
    }

    // 後面的草叢
    for (const [x, y, r] of [[40, 720, 150], [500, 730, 110], [1080, 720, 120], [1580, 700, 160]]) {
        svg += `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 0.8}" fill="url(#bush)"/>`;
    }

    // 樹冠：一團一團的雲朵，上面有點點
    const puffs = [[0, 40, 210], [250, 10, 190], [520, 40, 170], [800, -10, 200],
    [1080, 40, 180], [1350, 10, 200], [1600, 50, 210]];
    for (const [x, y, r] of puffs) {
        svg += `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 0.7}" fill="#DDF3F1"/>
                <ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 0.7}" fill="url(#dots)" opacity="0.7"/>
                <path d="M${x - r * 0.7} ${y + r * 0.35} Q${x} ${y + r * 0.5} ${x + r * 0.7} ${y + r * 0.35}"
                      stroke="#C2E6E2" stroke-width="3" fill="none"/>`;
    }

    // 掛下來的藤蔓
    for (const [x, y, length] of [[70, 140, 260], [330, 120, 180], [600, 120, 140], [1000, 120, 150], [1230, 130, 220], [1540, 150, 280]]) {
        svg += vine(x, y, length);
    }

    // ---------- 右邊：大蘑菇 + 毛毛蟲 ----------
    svg += `<path d="M1290 560 Q1280 660 1300 760 L1360 760 Q1340 660 1350 560 Z" fill="#F4B6C8"/>
        <path d="M1296 620 Q1320 610 1346 622 M1300 680 Q1320 670 1344 684" stroke="#E8879F" stroke-width="5" fill="none"/>
        <path d="M1120 560 Q1300 380 1510 545 Q1320 600 1120 560 Z" fill="#F9D6E2"/>
        <path d="M1150 562 Q1320 590 1490 548 Q1320 625 1150 562 Z" fill="#E8558C"/>`;
    for (const [x, y, r] of [[1200, 520, 20], [1270, 470, 26], [1360, 455, 22], [1440, 500, 24], [1330, 525, 16]]) {
        svg += `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 0.7}" fill="#F27FA8"/>`;
    }
    svg += place("caterpillar", 1250, 330, 150);

    // ---------- 左上：柴郡貓坐在樹枝上 ----------
    svg += place("cheshire", 280, 200, 120);

    // ---------- 左邊：公爵夫人、渡渡鳥、老鼠、蜥蜴比爾 ----------
    svg += place("dodo", 10, 360, 130);
    svg += place("duchess", 150, 380, 140);
    svg += place("mouse", 330, 470, 70);
    svg += place("bill", 420, 420, 80, true);

    // ---------- 左下：瘋狂茶會 ----------
    svg += `<ellipse cx="260" cy="790" rx="230" ry="40" fill="#fff"/>
        <path d="M30 790 L40 850 L480 850 L490 790" fill="#F7B6C8"/>
        <path d="M80 850 L80 900 M440 850 L440 900" stroke="#9C7A5E" stroke-width="10"/>
        <path d="M120 775 h24 v10 q0 12 -12 12 q-12 0 -12 -12 Z" fill="#9AD9E8"/>
        <path d="M360 775 h24 v10 q0 12 -12 12 q-12 0 -12 -12 Z" fill="#F3C93A"/>`;
    svg += place("hatter", 20, 640, 160);
    svg += place("dormouse", 200, 700, 100);
    svg += place("marchHare", 330, 640, 150, true);

    // ---------- 中下：兔子洞樹樁、白兔、喝我、吃我、鑰匙 ----------
    svg += `<path d="M560 940 L580 820 Q640 800 700 820 L720 940 Z" fill="#E3DCF7"/>
        <ellipse cx="640" cy="820" rx="62" ry="16" fill="#CFC4F0"/>
        <path d="M612 940 L612 890 Q630 865 650 890 L650 940 Z" fill="#7FA2FF"/>
        <ellipse cx="622" cy="800" rx="8" ry="26" fill="#fff" stroke="${INK}" stroke-width="2" transform="rotate(-12 622 800)"/>
        <ellipse cx="652" cy="800" rx="8" ry="26" fill="#fff" stroke="${INK}" stroke-width="2" transform="rotate(14 652 800)"/>`;
    svg += place("rabbit", 470, 800, 120);

    // 「喝我」藥水瓶
    svg += `<path d="M770 880 L770 860 L790 860 L790 880 Q815 895 810 930 L750 930 Q745 895 770 880 Z" fill="#9AD9E8" stroke="${INK}" stroke-width="2"/>
        <rect x="764" y="852" width="32" height="10" rx="3" fill="#9C7A5E"/>
        <rect x="758" y="900" width="44" height="16" fill="#fff"/>
        <text x="762" y="912" font-size="10" fill="${INK}" font-family="Georgia">DRINK ME</text>`;
    // 「吃我」蛋糕
    svg += `<rect x="840" y="900" width="60" height="30" rx="6" fill="#F7B6C8"/>
        <path d="M840 905 Q870 890 900 905" stroke="#fff" stroke-width="6" fill="none"/>
        <circle cx="870" cy="892" r="6" fill="#E8558C"/>
        <text x="848" y="922" font-size="10" fill="${INK}" font-family="Georgia">EAT ME</text>`;
    // 金鑰匙
    svg += `<circle cx="940" cy="945" r="9" fill="none" stroke="#F3C93A" stroke-width="5"/>
        <path d="M949 945 L985 945 M975 945 L975 955 M983 945 L983 953" stroke="#F3C93A" stroke-width="5"/>`;

    // ---------- 假海龜和獅鷲 ----------
    svg += place("mockTurtle", 960, 780, 130);
    svg += place("gryphon", 1060, 160, 140, true);

    // ---------- 右下：皇后的玫瑰園 ----------
    // 玫瑰叢（白玫瑰被士兵漆成紅色）
    svg += `<ellipse cx="1170" cy="800" rx="80" ry="60" fill="url(#bush)"/>`;
    for (const [x, y, c] of [[1130, 780, "#fff"], [1170, 760, "#E8558C"], [1210, 790, "#fff"], [1150, 820, "#E8558C"], [1195, 830, "#E8558C"]]) {
        svg += `<circle cx="${x}" cy="${y}" r="13" fill="${c}"/><circle cx="${x}" cy="${y}" r="5" fill="none" stroke="#C0485E" stroke-width="1.5"/>`;
    }
    svg += place("cardSoldier", 1050, 760, 120, true);
    svg += place("cardSoldier", 1230, 790, 110);
    svg += place("king", 1330, 610, 130);
    svg += place("queen", 1410, 570, 180);
    svg += place("knave", 1330, 180, 120);
    svg += place("flamingo", 1490, 790, 110);
    svg += place("hedgehog", 1380, 900, 70);

    // 前景草叢和小花
    svg += flower(70, 900, "#F48FB1") + flower(1560, 880, "#B9AEE3") + flower(760, 790, "#F3C93A");
    for (const [x, y, r] of [[-20, 1000, 170], [1620, 1000, 190], [320, 1030, 120], [1280, 1040, 120]]) {
        svg += `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 0.75}" fill="url(#bush)"/>`;
    }

    // 漂浮的花色
    svg += floatingSuit(540, 560, "♣", "#3346D3", -15) + floatingSuit(1060, 520, "♥", "#8C7FD0", 12)
        + floatingSuit(470, 260, "♦", "#43C59E", 20) + floatingSuit(1180, 260, "♠", "#E8558C", -10);

    svg += "</svg>";
    return svg;
}
