// ============================================================
// finale-popup.js — 「立體繪本」結局的 3 個加強版本（G、H、I）
//
// 怎麼讓畫面更有景深、更像一層層疊起來的立體書？
//   1. 層數變多：從後到前疊 5～6 層紙，每層都有很深的落影（filter #deep）
//   2. 空氣遠近法：每疊好一層，就蓋一層半透明的「霧」，越後面的東西越淡、越模糊
//   3. 越後面越小：同樣的樹或角色，放在後排就畫小一點
//   4. 立體書的「摺頁」：每排樹籬底下有一小片往後摺的紙片，看起來是從書裡立起來的
//   5. 最前面放幾朵超大的玫瑰，故意被畫面切掉一半 → 像是貼在鏡頭前面
// ============================================================

// ---------- 共用的小工具 ----------

// 一層半透明的霧：蓋在已經畫好的東西上面，讓它們變淡、變遠
function fog(color, opacity) {
    return `<rect x="-60" y="-60" width="1720" height="1120" fill="${color}" opacity="${opacity}"/>`;
}

// 包一層很深的落影（整片紙的影子落在後面那一層上）
function deep(inner) {
    return `<g filter="url(#deep)">${inner}</g>`;
}

// 立體書的樹籬：底下多一片往後摺的紙片（摺頁）
function popHedge(x1, x2, top, base, color, seed, flowers = {}, tabColor = "#C9B08A") {
    const tab = `<path d="M${x1 + 30} ${base - 6} L${x2 - 30} ${base - 6} L${x2 - 70} ${base + 22} L${x1 + 70} ${base + 22} Z" fill="${tabColor}"/>`;
    return deep(tab + hedge(x1, x2, top, base, color, seed, flowers));
}

// 背景：底色 + 中間比較亮的光 + 斜斜的撲克牌花色暗紋
function suitBackground(base, mid, light, suitDark) {
    return `<defs><pattern id="suits" width="110" height="110" patternUnits="userSpaceOnUse" patternTransform="rotate(-18)">
                <text x="10" y="40" font-size="34" fill="${suitDark}" opacity="0.2" font-family="Segoe UI Symbol, serif">♠</text>
                <text x="65" y="95" font-size="34" fill="#FFFFFF" opacity="0.14" font-family="Segoe UI Symbol, serif">♥</text>
            </pattern></defs>
            <rect x="-60" y="-60" width="1720" height="1120" fill="${base}"/>
            <circle cx="800" cy="420" r="720" fill="${mid}" opacity="0.5"/>
            <circle cx="800" cy="420" r="420" fill="${light}" opacity="0.4"/>
            <rect x="-60" y="-60" width="1720" height="1120" fill="url(#suits)"/>`;
}

// 遠方飄著的撲克牌（比較小、比較淡）
function farCards(opacity) {
    let s = "";
    [[70, 40, -20, "♠", 0], [230, 130, 16, "♥", 1], [390, 20, -8, "♦", 1], [1170, 30, 12, "♣", 0],
     [1330, 120, -16, "♥", 1], [1490, 20, 22, "♠", 0], [60, 330, 10, "♦", 1], [1500, 330, -12, "♣", 0]]
        .forEach(([x, y, r, suit, red]) => { s += placeArt(PROPS.card(suit, red), x, y, 80, r); });
    return `<g opacity="${opacity}">${s}</g>`;
}

// 疊好幾層紙的書：書皮 + 三層書頁，每層往下錯開一點
function stackedBook(cover, page, edge) {
    let s = deep(L(`<path d="M-20 1010 L0 870 Q400 790 800 870 Q1200 790 1600 870 L1620 1010 Z" fill="${cover}"/>`));
    [24, 12, 0].forEach(dy => {
        s += deep(`<g filter="url(#paper-cut)">
            <path d="M10 1010 L28 ${860 + dy} Q420 ${790 + dy} 800 ${862 + dy} L800 1010 Z" fill="${page}"/>
            <path d="M1590 1010 L1572 ${860 + dy} Q1180 ${790 + dy} 800 ${862 + dy} L800 1010 Z" fill="${page}"/>
        </g>`);
    });
    s += `<path d="M30 945 Q420 880 800 940 M1570 945 Q1180 880 800 940" stroke="${edge}" stroke-width="3" fill="none"/>
          <path d="M800 862 L800 1010" stroke="${edge}" stroke-width="6"/>`;
    return s;
}

// 緞帶書籤
function ribbon(c1, c2) {
    return `<g filter="url(#paper-cut)">
        <path d="M210 845 C150 900 260 950 130 1020" stroke="${c1}" stroke-width="30" fill="none" stroke-linecap="round"/>
        <path d="M250 848 C230 910 330 930 300 1020" stroke="${c2}" stroke-width="22" fill="none" stroke-linecap="round"/>
    </g>`;
}

// 一朵很大的玫瑰（放在畫面最前面的角落，故意被切掉一半）
function bigRose(x, y, r, color, dark, leaf1 = "#2F6E5A", leaf2 = "#3F8A5F") {
    return deep(`<g filter="url(#paper-cut)">
        <ellipse cx="${x - r * 0.9}" cy="${y - r * 0.4}" rx="${r * 0.7}" ry="${r * 0.32}" fill="${leaf1}" transform="rotate(-25 ${x - r * 0.9} ${y - r * 0.4})"/>
        <ellipse cx="${x + r * 0.9}" cy="${y - r * 0.5}" rx="${r * 0.7}" ry="${r * 0.32}" fill="${leaf2}" transform="rotate(28 ${x + r * 0.9} ${y - r * 0.5})"/>
        ${L(`<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`)}
        <path d="M${x - r * 0.6} ${y + r * 0.1} Q${x - r * 0.1} ${y - r * 0.8} ${x + r * 0.6} ${y - r * 0.05} Q${x + r * 0.1} ${y + r * 0.6} ${x - r * 0.3} ${y + r * 0.1} Q${x} ${y - r * 0.35} ${x + r * 0.25} ${y}"
              stroke="${dark}" stroke-width="${r * 0.08}" fill="none" stroke-linecap="round"/>
    </g>`);
}

// 一排起伏的山丘（整個畫面那麼寬）
function hillRow(top, color, seed, amp = 34) {
    let d = `M-60 1060 L-60 ${top}`;
    for (let x = -60; x <= 1660; x += 40) {
        const y = top + amp * Math.sin(x / 180 + seed) + amp * 0.5 * Math.sin(x / 77 + seed * 2);
        d += ` L${x} ${y.toFixed(1)}`;
    }
    return deep(`<g filter="url(#paper-cut)">${L(`<path d="${d} L1660 1060 Z" fill="${color}"/>`)}</g>`);
}

// 棒棒糖造型的修剪樹（footY 是樹幹底部，h 是整棵樹的高度）
function lollipopTree(x, footY, h, color, rose) {
    const r = h * 0.34;
    const cy = footY - h + r;
    return `<g filter="url(#paper-cut)">
        ${L(`<rect x="${x - h * 0.03}" y="${cy}" width="${h * 0.06}" height="${footY - cy}" fill="${P.brown}"/>`)}
        ${L(`<circle cx="${x}" cy="${cy}" r="${r}" fill="${color}"/>`)}
        <circle cx="${x - r * 0.4}" cy="${cy - r * 0.2}" r="${r * 0.16}" fill="${rose}"/>
        <circle cx="${x + r * 0.35}" cy="${cy + r * 0.3}" r="${r * 0.14}" fill="${rose}"/>
        <circle cx="${x + r * 0.1}" cy="${cy - r * 0.55}" r="${r * 0.12}" fill="${P.white}"/>
    </g>`;
}

// 一條往遠方越來越窄、彎彎曲曲的小路（用很多小段連成的多邊形）
function windingPath(color, stone) {
    const p0 = [800, 1010], c1 = [1080, 930], c2 = [520, 870], p3 = [800, 792];
    const left = [], right = [], stones = [];
    for (let i = 0; i <= 40; i++) {
        const t = i / 40, u = 1 - t;
        const x = u * u * u * p0[0] + 3 * u * u * t * c1[0] + 3 * u * t * t * c2[0] + t * t * t * p3[0];
        const y = u * u * u * p0[1] + 3 * u * u * t * c1[1] + 3 * u * t * t * c2[1] + t * t * t * p3[1];
        // 切線方向 → 算出垂直方向，往兩邊推出路的寬度
        const dx = 3 * u * u * (c1[0] - p0[0]) + 6 * u * t * (c2[0] - c1[0]) + 3 * t * t * (p3[0] - c2[0]);
        const dy = 3 * u * u * (c1[1] - p0[1]) + 6 * u * t * (c2[1] - c1[1]) + 3 * t * t * (p3[1] - c2[1]);
        const len = Math.hypot(dx, dy) || 1;
        const w = 120 - 95 * t;                       // 近的地方寬、遠的地方窄
        left.push([x - dy / len * w / 2, y + dx / len * w / 2]);
        right.push([x + dy / len * w / 2, y - dx / len * w / 2]);
        if (i % 5 === 2) stones.push([x, y, w * 0.22]);
    }
    const pts = left.concat(right.reverse()).map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
    return deep(`<g filter="url(#paper-cut)">${L(`<polygon points="${pts}" fill="${color}"/>`)}
        ${stones.map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 0.4}" fill="${stone}"/>`).join("")}</g>`);
}

// 拱門紙片：整張紙中間挖一個拱門形的洞，洞的邊緣長滿樹籬和玫瑰
function archFrame(rx, ry, springY, color, trim, seed) {
    const hole = `M${800 - rx} 1060 V${springY} A${rx} ${ry} 0 0 1 ${800 + rx} ${springY} V1060 Z`;
    let bumps = "", roses = "";
    const add = (x, y, nx, ny, i) => {
        const r = 30 + 6 * Math.sin(seed + i * 1.3);
        bumps += `<circle cx="${x + nx * 10}" cy="${y + ny * 10}" r="${r}" fill="${trim}"/>`;
        if (i % 2 === 0) {
            const c = (i + seed) % 3 === 0 ? P.white : P.red;
            roses += `<circle cx="${x - nx * 8}" cy="${y - ny * 8}" r="13" fill="${c}"/>
                      <path d="M${x - nx * 8 - 5} ${y - ny * 8} q5 -7 10 0" stroke="${c === P.white ? P.pink : P.redDark}" stroke-width="2" fill="none"/>`;
        }
    };
    let i = 0;
    // 拱門的弧線（從左邊到右邊）
    for (let a = Math.PI; a <= Math.PI * 2 + 0.01; a += Math.PI / 14) {
        const x = 800 + rx * Math.cos(a), y = springY + ry * Math.sin(a);
        const nx = Math.cos(a) / rx, ny = Math.sin(a) / ry, n = Math.hypot(nx, ny);
        add(x, y, nx / n, ny / n, i++);
    }
    // 兩邊直直的柱子
    for (let y = springY + 60; y < 1000; y += 70) {
        add(800 - rx, y, -1, 0, i++);
        add(800 + rx, y, 1, 0, i++);
    }
    return deep(`<g filter="url(#paper-cut)">
        ${L(`<path d="M-60 -60 H1660 V1060 H-60 Z ${hole}" fill-rule="evenodd" fill="${color}"/>`)}
        <g filter="url(#layer)">${bumps}</g><g filter="url(#layer)">${roses}</g>
    </g>`);
}

// 舞台布幕（左右各一片，用金色繩子綁起來）
function curtains(color, dark, gold) {
    const one = `<g filter="url(#paper-cut)">
        ${L(`<path d="M-60 -60 L430 -60 Q380 170 255 330 Q190 430 175 520 Q125 720 60 1060 L-60 1060 Z" fill="${color}"/>`)}
        <path d="M60 -60 Q90 250 120 520 M180 -60 Q190 200 160 480 M300 -60 Q260 160 200 380" stroke="${dark}" stroke-width="10" fill="none" opacity="0.6"/>
        ${L(`<ellipse cx="180" cy="520" rx="44" ry="16" fill="${gold}"/>`)}
        <path d="M190 530 q14 40 -4 80" stroke="${gold}" stroke-width="8" fill="none"/><circle cx="186" cy="614" r="12" fill="${gold}"/>
    </g>`;
    // 上面的垂幔：一排波浪
    let valance = `M-60 -60 H1660 V70`;
    for (let i = 0; i < 16; i++) valance += ` Q${1660 - i * 107.5 - 54} 140 ${1660 - (i + 1) * 107.5} 70`;
    return deep(one) + deep(`<g transform="translate(1600 0) scale(-1 1)">${one}</g>`)
        + deep(`<g filter="url(#paper-cut)">${L(`<path d="${valance} Z" fill="${color}"/>`)}
            <path d="M-60 66 H1660" stroke="${gold}" stroke-width="8"/></g>`);
}

// ============================================================
// 三個版本
// ============================================================

// ---------------------------------------------------------
// G：深景六層堆疊 — 版型 F 的加強版：前後疊了 6 層，越後面越淡
//    排版寫在 makeDeepLayout() 裡，配色用參數傳進來，所以同一個排版可以換不同配色
// ---------------------------------------------------------
function makeDeepLayout(c) {
    const flowers = c.flowers;
    return {
        name: c.name,
        tunnel: TUNNEL_COLORS,
        glow: [c.bgLight, c.bgMid, c.bg],
        sparkle: c.sparkle,
        clock: c.clock,
        back() {
            let s = suitBackground(c.bg, c.bgMid, c.bgLight, c.suitDark) + farCards(0.7);
            // 第 1 層：遠方的山丘（被霧蓋得很淡）
            s += hillRow(430, c.hillFar, 1, 30) + hillRow(500, c.hillNear, 2, 28);
            s += castle(c.castle) + stand("bill", 505, 330, S4, true);
            s += fog(c.fog, 0.28);
            // 第 2 層：後排樹籬和小角色
            s += popHedge(300, 650, 575, 790, c.hedges[0], 3, flowers, c.tab) + popHedge(950, 1300, 575, 790, c.hedges[0], 7, flowers, c.tab);
            s += stand("cardSoldier", 1110, 605, S4 - 5) + stand("cardSoldier", 1205, 607, S4 - 10, true)
               + stand("queen", 455, 610, S4 + 20) + stand("king", 375, 607, S4 - 10) + stand("knave", 300, 607, S4 - 15);
            s += fog(c.fog, 0.12);
            s += deep(`<g filter="url(#paper-cut)">${L(`<path d="M690 1000 L910 1000 L835 790 L765 790 Z" fill="${c.path}"/>`)}</g>`);
            s += placePaper("mockTurtle", 120, 170, S4 + 10) + placePaper("gryphon", 1350, 190, S3 - 15, true);
            return s;
        },
        front() {
            let s = stackedBook(c.bookCover, c.bookPage, c.bookEdge) + ribbon(c.ribbon[0], c.ribbon[1]);
            // 第 3 層：蘑菇、西洋棋、藥水
            s += placeArt(PROPS.mushroom, 170, 280, 220) + stand("caterpillar", 280, 346, S3 - 15);
            s += placeArt(chessKing(), 1100, 240, 310) + placeArt(PROPS.bottle, 1290, 300, 220);
            s += popHedge(150, 560, 625, 850, c.hedges[1], 11, flowers, c.tab) + popHedge(1040, 1450, 625, 850, c.hedges[1], 13, flowers, c.tab);
            s += stand("cheshire", 470, 655, S3 + 15) + stand("duchess", 1180, 650, S4 + 5) + stand("dodo", 200, 650, S4 - 15);
            s += placeArt(PROPS.key, 1420, 540, 180, -70);
            // 第 4 層
            s += popHedge(20, 470, 695, 900, c.hedges[2], 17, flowers, c.tab) + popHedge(1130, 1580, 695, 900, c.hedges[2], 19, flowers, c.tab);
            s += stand("flamingo", 600, 785, S4 + 5) + stand("hedgehog", 650, 790, 50) + stand("rabbit", 1035, 795, S3, true);
            // 第 5 層（最亮、最前面的樹籬）
            s += popHedge(290, 650, 775, 925, c.hedges[3], 23, flowers, c.tab) + popHedge(950, 1310, 775, 925, c.hedges[3], 29, flowers, c.tab);
            s += stand("hatter", 300, 800, S3 + 40) + placeArt(bigTeacup(), 120, 625, 330);
            s += stand("dormouse", 1310, 925, S2 + 70, true) + stand("marchHare", 1530, 925, S3 - 15, true);
            // 第 6 層：貼在鏡頭前的大玫瑰
            s += bigRose(45, 965, 115, c.bigRose[0], c.bigRose[1], c.leaf[0], c.leaf[1])
               + bigRose(1565, 965, 105, c.bigRose[2], c.bigRose[3], c.leaf[0], c.leaf[1]);
            s += stand("aliceBack", 800, 960, 210) + stand("mouse", 900, 968, 55);
            return s;
        },
    };
}

// G：桃紅配色
FINALE_LAYOUTS.G = makeDeepLayout({
    name: "G 桃紅深景・六層堆疊",
    bg: "#C23466", bgMid: "#E0578A", bgLight: "#F07AA3", suitDark: "#8A1846", sparkle: "#FFE3EE", fog: "#F07AA3",
    hillFar: "#B04A80", hillNear: "#9C3E72", castle: {}, path: "#F6E6C8", tab: "#C9B08A",
    hedges: ["#2A5646", "#2F6E5A", "#3F8A5F", "#5DA06B"], flowers: {},
    bookCover: "#1F5F6B", bookPage: "#F7ECD6", bookEdge: "#E6D3B0", ribbon: ["#E8559A", "#C93A7E"],
    bigRose: [P.red, P.redDark, P.white, P.pink], leaf: ["#2F6E5A", "#3F8A5F"],
    clock: { ring1: "#D9A441", ring2: "#E0578A", ring3: "#2F6E5A", rim: "#F6E6C8", face: "#FFF8EC", band: "#F9E1E6",
             tick: "#5A2A48", dotA: "#D23A6E", dotB: "#2F6E5A", hand: "#3B2238", second: "#D23A6E", word: "#C23466" },
});

// J：同一個排版，換成一開始翻牌「D 剪紙層疊」的配色：
//    深藍 #1E2A4A、青綠 #1F8A8A、珊瑚紅 #F26B5B、芥末黃 #F2B544、奶油白 #FFF4E0、粉紅 #F7A1B5
FINALE_LAYOUTS.J = makeDeepLayout({
    name: "J 深景六層・D 剪紙配色",
    // 背景的深藍都比 D 原本的顏色再暗 30%（RGB 各乘以 0.7）
    bg: "#151D34", bgMid: "#1B2642", bgLight: "#243155", suitDark: "#0B0F1C", sparkle: "#F2B544", fog: "#293C5F",
    hillFar: "#1F2D4C", hillNear: "#243455",
    castle: { body: "#FFF4E0", shade: "#F3D9B5", roof: "#F26B5B", win: "#1E2A4A" },
    path: "#FFF4E0", tab: "#E8CFA0",
    hedges: ["#156B6E", "#1A7A7A", "#1F8A8A", "#36A69C"],
    flowers: { main: "#F26B5B", main2: "#C94A3D", second: "#F7A1B5", second2: "#E5679A", leaf: "#0F5658" },
    bookCover: "#F26B5B", bookPage: "#FFF4E0", bookEdge: "#EAD7B5", ribbon: ["#F2B544", "#D99A2B"],
    bigRose: ["#F26B5B", "#C94A3D", "#F2B544", "#D99A2B"], leaf: ["#156B6E", "#1F8A8A"],
    clock: { ring1: "#F2B544", ring2: "#F26B5B", ring3: "#1F8A8A", rim: "#FFF4E0", face: "#FFF4E0", band: "#F6E6C9",
             tick: "#1E2A4A", dotA: "#F2B544", dotB: "#F26B5B", hand: "#1E2A4A", second: "#F26B5B", word: "#1E2A4A" },
});

// ---------------------------------------------------------
// H：玫瑰拱門劇場 — 四道長滿玫瑰的拱門一層層往裡縮，最前面是舞台布幕（玫瑰粉、金、灰綠）
// ---------------------------------------------------------
FINALE_LAYOUTS.H = {
    name: "H 玫瑰拱門劇場",
    tunnel: TUNNEL_COLORS,
    glow: ["#F3B9CA", "#E596AE", "#E596AE"],
    sparkle: "#FFFFFF",
    clock: { ring1: "#D9A441", ring2: "#E07A9A", ring3: "#4F8060", rim: "#FFF4E8", face: "#FFFBF5", band: "#FBE3EA",
             tick: "#6E2A4A", dotA: "#E07A9A", dotB: "#4F8060", hand: "#4A2238", second: "#C93A6E", word: "#C93A6E" },
    back() {
        let s = suitBackground("#E596AE", "#F3B9CA", "#FCE3EA", "#A33A62") + farCards(0.55);
        s += castle({ body: "#F6DCE5", shade: "#E5B9C9", roof: "#B04A72", win: "#6E2A4A" });
        // 四道拱門，從最裡面（最淡）到最外面（最深）
        s += archFrame(430, 340, 520, "#B7D3B0", "#CFE3C8", 1);
        s += stand("cheshire", 515, 262, S3 - 10) + stand("bill", 1130, 260, S4 - 10, true);
        s += fog("#FCE3EA", 0.3);
        s += archFrame(530, 410, 560, "#9CC29A", "#B7D3B0", 2);
        s += stand("queen", 330, 720, S3 - 20) + stand("king", 230, 715, S4) + stand("knave", 400, 722, S4 - 15)
           + stand("cardSoldier", 1280, 715, S4) + stand("cardSoldier", 1370, 718, S4 - 5, true);
        s += fog("#FCE3EA", 0.16);
        s += archFrame(630, 480, 600, "#7FAE80", "#9CC29A", 3);
        s += fog("#FCE3EA", 0.07);
        s += archFrame(730, 550, 640, "#5E9168", "#7FAE80", 4);
        s += deep(`<g filter="url(#paper-cut)">${L(`<path d="M690 1000 L910 1000 L835 790 L765 790 Z" fill="#FFF0E0"/>`)}</g>`);
        s += placePaper("gryphon", 1210, 110, S3 - 30, true);
        return s;
    },
    front() {
        let s = stackedBook("#7A2E4E", "#FFF4E6", "#EBD5BC") + ribbon("#D9A441", "#B8862E");
        s += placeArt(PROPS.mushroom, 270, 330, 190) + stand("caterpillar", 365, 387, S3 - 30);
        s += placeArt(chessKing(), 1120, 290, 270) + placeArt(PROPS.bottle, 1270, 350, 180);
        s += popHedge(120, 560, 725, 900, "#4F8060", 11) + popHedge(1040, 1480, 725, 900, "#4F8060", 13);
        s += stand("dodo", 500, 740, S4 - 15) + stand("duchess", 1150, 745, S4) + stand("rabbit", 1035, 800, S3, true)
           + stand("flamingo", 610, 790, S4) + stand("hedgehog", 660, 795, 50);
        s += stand("hatter", 300, 815, S3 + 40) + placeArt(bigTeacup(), 120, 640, 320);
        s += stand("dormouse", 1300, 935, S2 + 60, true) + stand("marchHare", 1500, 935, S3 - 20, true);
        s += stand("mockTurtle", 640, 990, S4 - 15) + stand("aliceBack", 800, 965, 210) + stand("mouse", 900, 972, 55);
        s += curtains("#A3123F", "#6E0A2A", "#D9A441");
        s += bigRose(45, 970, 105, P.red, P.redDark) + bigRose(1560, 970, 100, P.pink, "#C2577C");
        return s;
    },
};

// ---------------------------------------------------------
// I：莓果蜿蜒山丘 — 一層層起伏的薄荷色山丘，彎彎的小路從書上一路蜿蜒到時鐘（莓紅、薄荷、金）
// ---------------------------------------------------------
FINALE_LAYOUTS.I = {
    name: "I 莓果蜿蜒山丘",
    tunnel: TUNNEL_COLORS,
    glow: ["#C8487F", "#B13A6E", "#8E2457"],
    sparkle: "#FFD9E8",
    clock: { ring1: "#E3B04B", ring2: "#3E8C6A", ring3: "#8E2457", rim: "#FCE9D8", face: "#FFFAF2", band: "#E5F3EA",
             tick: "#5A1A38", dotA: "#B13A6E", dotB: "#3E8C6A", hand: "#3B1A2C", second: "#B13A6E", word: "#8E2457" },
    back() {
        let s = suitBackground("#8E2457", "#B13A6E", "#D7689A", "#4E1A38") + farCards(0.6);
        s += castle({ body: "#F1D7E3", shade: "#D9AFC4", roof: "#4E1A38", win: "#4E1A38" });
        // 最遠的山丘 + 小小的樹
        s += hillRow(470, "#CFE8D9", 1, 30);
        [140, 300, 1300, 1460].forEach(x => { s += lollipopTree(x, 490, 80, "#A8D8BF", P.pink); });
        s += fog("#E9A0C0", 0.3);
        s += hillRow(545, "#A8D8BF", 2, 32);
        [230, 420, 1180, 1400].forEach(x => { s += lollipopTree(x, 575, 110, "#7CC2A1", P.red); });
        s += stand("cardSoldier", 340, 575, S4 - 15) + stand("cardSoldier", 1270, 572, S4 - 20, true)
           + stand("king", 160, 585, S4 - 10) + stand("queen", 1480, 590, S4 + 5);
        s += fog("#E9A0C0", 0.14);
        // 中間的山丘：大蘑菇、西洋棋、藥水半埋在後面
        s += placeArt(PROPS.mushroom, 150, 360, 230) + stand("caterpillar", 265, 430, S3 - 15);
        s += placeArt(chessKing(), 1110, 290, 300) + placeArt(PROPS.bottle, 1300, 410, 200);
        s += hillRow(625, "#7CC2A1", 3, 36);
        s += stand("knave", 520, 640, S4 - 10) + stand("bill", 1090, 645, S4 - 10, true);
        s += hillRow(705, "#56A882", 4, 38);
        s += stand("cheshire", 470, 720, S3 + 15) + stand("duchess", 1220, 720, S4 + 5) + stand("dodo", 610, 715, S4 - 15);
        s += placePaper("mockTurtle", 120, 150, S4 + 10) + placePaper("gryphon", 1350, 170, S3 - 15, true);
        return s;
    },
    front() {
        let s = hillRow(800, "#3E8C6A", 5, 30);
        s += lollipopTree(90, 900, 260, "#2F6E5A", P.red) + lollipopTree(1510, 900, 240, "#2F6E5A", P.white);
        // 書往下移一點，讓前面的山丘多露出來
        s += `<g transform="translate(0 50)">${stackedBook("#3B1A2C", "#FFF4E6", "#EBD5BC") + ribbon("#E3B04B", "#B8862E")}</g>`;
        s += windingPath("#FCE9D8", "#EBCFA8");
        s += stand("rabbit", 1040, 810, S3, true) + stand("flamingo", 600, 830, S4) + stand("hedgehog", 655, 835, 50);
        s += stand("hatter", 320, 830, S3 + 40) + placeArt(bigTeacup(), 140, 655, 330);
        s += stand("dormouse", 1300, 950, S2 + 70, true) + stand("marchHare", 1520, 950, S3 - 15, true);
        s += bigRose(45, 965, 115, P.red, P.redDark) + bigRose(1565, 965, 105, P.white, P.pink);
        s += stand("aliceBack", 830, 975, 210) + stand("mouse", 930, 982, 55);
        return s;
    },
};
