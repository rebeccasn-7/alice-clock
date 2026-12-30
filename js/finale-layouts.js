// ============================================================
// finale-layouts.js — 功能五結局的 5 種「版型 + 配色」
//
// 每個版型是一個物件：
//   name   ：名字
//   tunnel ：7 層隧道紙的顏色（從最裡面到最外面）
//   glow   ：隧道盡頭的光（3 個顏色）
//   sparkle：漂浮光點的顏色
//   clock  ：時鐘的配色（會變成 CSS 變數）
//   back() ：時鐘「後面」要畫的東西
//   front()：時鐘「前面」要畫的東西
//
// 角色大小一律用黃金比例分級：主角 400、第二級 250、第三級 155、第四級 95
// ============================================================
const S1 = 400, S2 = 250, S3 = 155, S4 = 95;

const FINALE_LAYOUTS = {

    // ---------------------------------------------------------
    // A：墜落 — 愛麗絲從左上摔向白兔的巨大懷錶（梅紫夕陽）
    // ---------------------------------------------------------
    A: {
        name: "A 墜落・梅紫夕陽",
        tunnel: ["#F4C08E", "#E99A6B", "#CF7766", "#A85A74", "#86476C", "#62345A", "#45263F"],
        glow: ["#FFF6DE", "#FBD9A6", "#F4C08E"],
        sparkle: "#FFF6DE",
        clock: { ring1: "#D9A441", ring2: "#E8803A", ring3: "#6E4466", rim: "#FBF2E2", face: "#FFFAF0", band: "#F6E2C6",
                 tick: "#6E4466", dotA: "#B23A3A", dotB: "#86A6D3", hand: "#3B2238", second: "#B23A3A", word: "#6E4466" },
        back() {
            let s = tunnelLayer(0);
            s += placeArt(PROPS.teacup, 600, 70, 60, -20) + placeArt(PROPS.key, 960, 80, 55, -40)
               + placeArt(PROPS.card("♥", true), 1130, 640, 50, -18) + placeArt(PROPS.card("♣", false), 430, 660, 50, 25);
            s += tunnelLayer(1) + tunnelLayer(2);
            s += placeArt(PROPS.roseBush, 190, 385, 130) + placePaper("cardSoldier", 110, 395, S4) + placePaper("cardSoldier", 290, 405, S4, true);
            s += placePaper("dodo", 1225, 250, S4 + 10, true) + placePaper("mouse", 1335, 300, S4 * 0.7) + placePaper("bill", 1405, 235, S4);
            s += tunnelLayer(3) + tunnelLayer(4) + tunnelLayer(5);
            s += placePaper("duchess", 20, 190, S4 + 20) + placePaper("mockTurtle", 1300, 40, S4 + 15) + placePaper("gryphon", 1420, 10, S4 + 30, true);
            s += placePaper("hatter", 110, 625, S2) + placePaper("marchHare", 355, 712, S3, true)
               + placeArt(PROPS.teaTable, 30, 588, 400) + placePaper("dormouse", 215, 765, S4 + 10)
               + bubble(40, 545, 330, "It's always tea-time!", 230, 650, 22);
            s += placePaper("knave", 560, 845, 120) + placeArt(PROPS.bottle, 690, 900, 70) + placeArt(PROPS.cake, 760, 915, 70);
            s += placePaper("king", 1195, 715, S3) + placePaper("queen", 1320, 600, S2 + 10)
               + bubble(1250, 430, 320, "Off with his head!", 1430, 610, 23)
               + placePaper("flamingo", 1505, 860, S4 + 10, true) + placePaper("hedgehog", 1440, 925, 60);
            return s;
        },
        front() {
            return `<path d="M${CX} ${CY + RIM - 6} Q 900 905 1040 790" stroke="${P.mustard}" stroke-width="8" fill="none"
                          stroke-linecap="round" stroke-dasharray="1 11" filter="url(#layer)"/>`
                + placePaper("rabbit", 960, 600, S2, true) + bubble(1110, 540, 200, "I'm late!!", 1110, 640, 24)
                + placePaper("cheshire", 723, 22, S3)
                + caterpillarOnClock()
                + placePaper("aliceFall", 230, 10, S1, false, -14);
        },
    },

    // ---------------------------------------------------------
    // B：瘋狂茶會 — 時鐘像一個大盤子立在長桌上，大家圍著桌子吵鬧（薄荷粉紅）
    // ---------------------------------------------------------
    B: {
        name: "B 瘋狂茶會・薄荷粉紅",
        tunnel: ["#FFF1E6", "#F9D5D3", "#F2B5BE", "#A8D8C8", "#6FB7A8", "#3E8C83", "#245E5E"],
        glow: ["#FFFDF5", "#FFF4EA", "#FFF1E6"],
        sparkle: "#FFFFFF",
        clock: { ring1: "#F2B5BE", ring2: "#6FB7A8", ring3: "#245E5E", rim: "#FFFDF5", face: "#FFFFFF", band: "#FDE6E8",
                 tick: "#3E8C83", dotA: "#E3735E", dotB: "#6FB7A8", hand: "#245E5E", second: "#E3735E", word: "#3E8C83" },
        back() {
            let s = tunnelLayer(0);
            s += placeArt(PROPS.teacup, 560, 90, 70, -25) + placeArt(PROPS.teacup, 980, 110, 60, 20)
               + placeArt(PROPS.teacup, 1150, 300, 55, -10) + placeArt(PROPS.cake, 420, 260, 60, 15);
            s += tunnelLayer(1) + tunnelLayer(2) + tunnelLayer(3) + tunnelLayer(4) + tunnelLayer(5);
            s += bunting(40, [P.pink, P.mustard, P.tealLight, P.paper]);
            // 天上：淡淡的柴郡貓、跳舞的獅鷲和假海龜；角落的撲克牌士兵掛旗子
            s += `<g opacity="0.8">${placePaper("cheshire", 150, 110, S3)}</g>`
               + placePaper("gryphon", 1330, 140, S3, true) + placePaper("mockTurtle", 1220, 200, S4 + 10)
               + stand("cardSoldier", 70, 470, S4 + 10) + stand("cardSoldier", 1530, 470, S4 + 10, true);
            // 坐在長桌後面的客人（下半身被桌子擋住，只露出上半身）
            s += stand("caterpillar", 545, 835, S4 + 20) + stand("duchess", 1290, 830, S4 + 30)
               + stand("queen", 1400, 800, S3 + 20) + stand("king", 1530, 800, S3 - 15) + stand("dodo", 1185, 830, S4 + 10, true);
            return s;
        },
        front() {
            // 長桌
            let s = `<g filter="url(#paper-cut)">
                ${L(`<path d="M40 778 H1560 L1585 812 H15 Z" fill="${P.paper}"/>`)}
                ${L(`<path d="M15 812 H1585 L1585 846 ${Array.from({ length: 32 }, (_, i) => `Q${1585 - i * 49.4 - 24.7} 872 ${1585 - (i + 1) * 49.4} 846`).join(" ")} Z" fill="${P.pink}"/>`)}
                <rect x="90" y="860" width="18" height="160" fill="${P.brown}"/><rect x="1492" y="860" width="18" height="160" fill="${P.brown}"/>
            </g>`;
            // 桌上的茶具
            s += placeArt(PROPS.teacup, 640, 720, 70) + placeArt(PROPS.cake, 700, 715, 75) + placeArt(PROPS.bottle, 1230, 705, 75)
               + placeArt(PROPS.teacup, 1290, 722, 65) + placeArt(PROPS.jar, 1000, 705, 70);
            // 第二級：白兔站在時鐘頂上，看著懷錶大喊遲到
            s += stand("rabbit", 800, 205, S2 - 30)
               + bubble(930, 50, 220, "I'm late!!", 880, 110, 22);
            // 第二、三級：瘋帽客站在桌上倒茶、三月兔、睡鼠
            s += stand("dormouse", 470, 790, S4 + 15)
               + stand("marchHare", 930, 785, S3)
               + stand("hatter", 1110, 785, S2, true)
               + bubble(1000, 430, 300, "No room! No room!", 960, 620, 22);
            // 主角：愛麗絲站在桌前，雙手叉腰抗議
            s += stand("alice", 240, 1000, S1 + 60)
               + bubble(30, 470, 400, "There's PLENTY of room!", 210, 560, 22);
            // 桌底下的紅鶴和刺蝟
            s += stand("hedgehog", 820, 990, 60) + stand("flamingo", 980, 1000, S4 + 10, true)
               + stand("mouse", 680, 995, 60) + stand("bill", 1180, 1000, S4);
            return s;
        },
    },

    // ---------------------------------------------------------
    // C：紅心法庭 — 對稱的法庭，皇后坐在寶座上審判（撲克紅黑金）
    // ---------------------------------------------------------
    C: {
        name: "C 紅心法庭・撲克紅黑金",
        tunnel: ["#FBE3C8", "#F0B49A", "#D9675A", "#B23A3A", "#8A2533", "#5A1A26", "#2E1218"],
        glow: ["#FFF7E8", "#FBE3C8", "#FBE3C8"],
        sparkle: "#F3D38B",
        clock: { ring1: "#D9A441", ring2: "#B23A3A", ring3: "#2E1218", rim: "#F3D38B", face: "#FFF9EE", band: "#F7E0C6",
                 tick: "#2E1218", dotA: "#B23A3A", dotB: "#2E1218", hand: "#2E1218", second: "#B23A3A", word: "#B23A3A" },
        back() {
            let s = tunnelLayer(0);
            s += placeArt(PROPS.card("♥", true), 560, 110, 70, -20) + placeArt(PROPS.card("♠", false), 980, 100, 70, 18)
               + placeArt(PROPS.card("♦", true), 1120, 330, 60, -12) + placeArt(PROPS.card("♣", false), 430, 330, 60, 14);
            s += tunnelLayer(1) + tunnelLayer(2) + tunnelLayer(3);
            // 兩排對稱的撲克牌士兵，像衛兵一樣排在時鐘兩旁
            [[200, 330], [300, 300], [400, 278]].forEach(([x, y], i) => {
                s += stand("cardSoldier", x, y, S4 + 20 - i * 10) + stand("cardSoldier", 1600 - x, y, S4 + 20 - i * 10, true);
            });
            s += tunnelLayer(4) + tunnelLayer(5);
            // 角落：毛毛蟲、瘋帽客（證人）、三月兔
            s += placePaper("caterpillar", 30, 20, S3 - 20) + placePaper("hatter", 1420, 10, S3, true)
               + stand("marchHare", 1300, 330, S4 + 10, true);
            // 右邊：皇后的寶座（高度剛好包住皇后）
            s += `<g filter="url(#paper-cut)">
                ${L(`<path d="M1265 910 V600 Q1265 540 1325 530 Q1400 470 1475 530 Q1535 540 1535 600 V910 Z" fill="${P.red}"/>`)}
                ${L(`<path d="M1288 895 V608 Q1288 562 1335 554 Q1400 500 1465 554 Q1512 562 1512 608 V895 Z" fill="${P.redDark}"/>`)}
                ${qHeart(1400, 520, 36, P.mustard)}
            </g>`;
            s += stand("queen", 1400, 905, S2 + 30) + stand("king", 1205, 905, S3)
               + bubble(1060, 420, 440, "Sentence first, verdict after!", 1370, 560, 22);
            // 左邊：白兔當傳令官，拿著長長的起訴書
            s += stand("rabbit", 210, 600, S2 - 30, true)
               + `<g filter="url(#paper-cut)">${L(`<rect x="290" y="470" width="70" height="120" rx="4" fill="${P.paper}"/>
                  <rect x="282" y="462" width="86" height="14" rx="7" fill="${P.tan}"/>`)}
                  <path d="M302 495 H348 M302 510 H348 M302 525 H340 M302 540 H348 M302 555 H330" stroke="${P.mauveLight}" stroke-width="3"/></g>`
               + bubble(120, 300, 280, "Silence in court!", 210, 400, 21);
            // 下面中間：陪審團席
            s += stand("dodo", 640, 905, S4 + 10) + stand("mouse", 725, 910, 65) + stand("bill", 800, 905, S4 + 10)
               + stand("duchess", 885, 905, S4 + 15) + stand("gryphon", 985, 910, S4 + 20, true) + stand("mockTurtle", 1085, 910, S4 + 10)
               + `<g filter="url(#paper-cut)">${L(`<rect x="580" y="880" width="560" height="140" rx="10" fill="${P.brown}"/>`)}
                  <path d="M600 905 H1120" stroke="${P.tan}" stroke-width="5"/>${qHeart(700, 960, 30, P.red)}${qHeart(1020, 960, 30, P.red)}</g>
                  <text x="860" y="975" font-size="44" text-anchor="middle" fill="${P.mustard}" font-family="Georgia, serif" font-weight="bold" letter-spacing="6">JURY</text>`;
            return s;
        },
        front() {
            return stand("cheshire", 800, 200, S3)
                + stand("knave", 1180, 1000, S3)
                + stand("flamingo", 1560, 1000, S4 + 10, true) + stand("hedgehog", 1490, 995, 60)
                + stand("alice", 300, 1000, S1 + 40)
                + bubble(390, 600, 300, "Stuff and nonsense!", 350, 690, 22);
        },
    },

    // ---------------------------------------------------------
    // D：巨人愛麗絲 — 愛麗絲吃了蛋糕變成巨人，兩手抓著時鐘看；其他角色在底下嚇一跳（夜空靛藍金）
    // ---------------------------------------------------------
    D: {
        name: "D 巨人愛麗絲・夜空靛藍",
        tunnel: ["#46579F", "#3B4B8F", "#32407E", "#29356C", "#212B5A", "#1A2148", "#121735"],
        glow: ["#5A6CC0", "#46579F", "#46579F"],
        sparkle: "#F3D38B",
        clock: { ring1: "#D9A441", ring2: "#86A6D3", ring3: "#1A2148", rim: "#F3D38B", face: "#FFFAF0", band: "#E6E9F6",
                 tick: "#1A2148", dotA: "#D9A441", dotB: "#4D6FA3", hand: "#1A2148", second: "#B23A3A", word: "#4D6FA3" },
        back() {
            let s = tunnelLayer(0) + tunnelLayer(1) + tunnelLayer(2) + tunnelLayer(3) + tunnelLayer(4) + tunnelLayer(5);
            s += starrySky();
            // 月亮
            s += `<g filter="url(#paper-cut)"><path d="M1490 70 A85 85 0 1 0 1560 220 A70 70 0 1 1 1490 70 Z" fill="${P.mustard}"/></g>`;
            // 巨人愛麗絲：頭在時鐘上方，身體藏在時鐘後面
            s += placeArt(PAPER.alice, 250, -300, 1100);
            // 天上：淡淡的柴郡貓、獅鷲、假海龜、公爵夫人
            s += `<g opacity="0.75">${placePaper("cheshire", 40, 40, S3 + 15)}</g>`
               + placePaper("mockTurtle", 60, 330, S4 + 15) + placePaper("gryphon", 1260, 250, S3, true)
               + placePaper("duchess", 1440, 390, S4 + 15);
            return s;
        },
        front() {
            let s = giantHand(1) + giantHand(-1);
            s += bubble(1010, 40, 360, "Curiouser and curiouser!", 900, 130, 23);
            // 底下的角色（越重要越大）
            // 睡鼠在錶頂的提環上睡覺、三月兔站在愛麗絲的右手上
            s += stand("dormouse", 800, 205, S4) + stand("marchHare", 1120, 462, S4 + 25, true);
            s += placeArt(PROPS.mushroom, 520, 800, 190) + stand("caterpillar", 625, 852, S3 - 15)
               + stand("rabbit", 260, 1000, S2) + bubble(50, 650, 360, "Oh my ears and whiskers!", 240, 760, 21)
               + stand("queen", 1400, 1000, S2 + 10) + bubble(1170, 650, 300, "Off with her head!", 1370, 760, 22)
               + stand("hatter", 1080, 1000, S3 + 10) + stand("king", 1215, 1000, S3 - 20)
               + stand("dodo", 800, 995, S4) + stand("mouse", 865, 998, 55) + stand("bill", 925, 998, S4)
               + stand("cardSoldier", 425, 1000, S4) + stand("knave", 740, 1000, S4 + 5)
               + stand("flamingo", 1560, 1000, S4 + 10, true) + stand("hedgehog", 990, 1000, 55);
            return s;
        },
    },

    // ---------------------------------------------------------
    // E：黃金螺旋 — 所有角色沿著一條黃金螺旋的紙緞帶，從外到內越來越小，最後捲進時鐘（森林蘑菇）
    // ---------------------------------------------------------
    E: {
        name: "E 黃金螺旋・森林蘑菇",
        tunnel: ["#F6EBC8", "#E3D6A0", "#B9C98A", "#86AE70", "#5D8A5A", "#3F6845", "#284731"],
        glow: ["#FFFBEA", "#F8F0D2", "#F6EBC8"],
        sparkle: "#FFFBEA",
        clock: { ring1: "#C8324A", ring2: "#F3E6CF", ring3: "#5D8A5A", rim: "#7A4A35", face: "#FFFBEF", band: "#F1EAD0",
                 tick: "#284731", dotA: "#C8324A", dotB: "#5D8A5A", hand: "#3B2A20", second: "#C8324A", word: "#5D8A5A" },
        // 角色在螺旋上的順序（大到小）
        order: [["alice", S1], ["queen", S2], ["rabbit", S2], ["hatter", S2], ["cheshire", S3], ["caterpillar", S3],
                ["marchHare", S3], ["king", S3], ["duchess", S4 + 15], ["knave", S4 + 10], ["gryphon", S4 + 10], ["mockTurtle", S4 + 5],
                ["dodo", S4], ["cardSoldier", S4 - 5], ["flamingo", S4 - 10], ["dormouse", S4 - 15], ["bill", S4 - 20], ["mouse", 60], ["hedgehog", 55]],
        // 算出每個角色的位置：
        //   相鄰兩個角色之間的距離 = 兩人大小的平均（大角色之間隔比較開）
        //   每走一段，螺旋就往內縮一點，最後捲進時鐘
        spiral() {
            const pts = [];
            let angle = 0;                                  // 已經轉了幾度
            this.order.forEach(([name, size], i) => {
                const rx = 640 - 270 * Math.min(angle / 330, 1);   // 橫向半徑：越轉越小
                const ry = 390 - 45 * Math.min(angle / 330, 1);    // 直向半徑
                const rad = (165 + angle) * Math.PI / 180;         // 從左邊偏下開始，順時針轉
                pts.push({ name, size, x: CX + rx * Math.cos(rad), y: CY + ry * Math.sin(rad), angle });
                const next = this.order[i + 1];
                if (next) {
                    const gap = (size + next[1]) / 2 * 0.92;       // 兩個角色之間要留的距離
                    angle += gap / ((rx + ry) / 2) * 180 / Math.PI;
                }
            });
            this.endAngle = angle;
            return pts;
        },
        back() {
            let s = tunnelLayer(0) + tunnelLayer(1) + tunnelLayer(2) + tunnelLayer(3);
            s += placeArt(PROPS.mushroom, 150, 150, 120) + placeArt(PROPS.mushroom, 1330, 120, 140);
            s += tunnelLayer(4) + tunnelLayer(5);
            // 紙緞帶：沿著螺旋，最後捲進錶框
            const pts = this.spiral().map(p => [p.x, p.y]);
            pts.push(rimPoint(165 + this.endAngle + 25, RIM + 30), rimPoint(165 + this.endAngle + 45, RIM - 10));
            s += `<path d="${smoothPath(pts)}" stroke="${P.paper}" stroke-width="46" fill="none" stroke-linecap="round" filter="url(#deep)" opacity="0.92"/>
                  <path d="${smoothPath(pts)}" stroke="${P.mustard}" stroke-width="4" fill="none" stroke-dasharray="2 14" stroke-linecap="round"/>`;
            return s;
        },
        front() {
            let s = "";
            const pts = this.spiral();
            // 從小畫到大，讓大角色蓋在小角色上面
            pts.slice().reverse().forEach(p => {
                s += placePaper(p.name, p.x - p.size / 2, p.y - p.size / 2, p.size, p.x > CX);
            });
            // 對話：愛麗絲問路，柴郡貓回答
            const alice = pts[0], cat = pts.find(p => p.name === "cheshire");
            s += bubble(alice.x - 120, alice.y - 300, 360, "Which way ought I to go?", alice.x, alice.y - 190, 21)
               + bubble(cat.x - 170, cat.y + 70, 340, "We're all mad here.", cat.x, cat.y + 60, 21);
            return s;
        },
    },

    // ---------------------------------------------------------
    // F：立體繪本 — 打開的故事書裡彈出一整個仙境：
    //    最後面是城堡，兩邊是一層層的玫瑰樹籬和「超大」的道具（茶杯、茶壺、藥水、西洋棋、鑰匙），
    //    小小的愛麗絲背對我們，沿著小路走向正中央的時鐘。（桃紅、森林綠、金）
    //    比例：道具最大 → 時鐘 → 愛麗絲比道具小很多，畫面才有「掉進大世界」的感覺
    // ---------------------------------------------------------
    F: {
        name: "F 立體繪本・桃紅",
        tunnel: TUNNEL_COLORS,
        glow: ["#E0578A", "#D23A6E", "#C23466"],
        sparkle: "#FFE3EE",
        clock: { ring1: "#D9A441", ring2: "#E0578A", ring3: "#2F6E5A", rim: "#F6E6C8", face: "#FFF8EC", band: "#F9E1E6",
                 tick: "#5A2A48", dotA: "#D23A6E", dotB: "#2F6E5A", hand: "#3B2238", second: "#D23A6E", word: "#C23466" },
        back() {
            // 桃紅底色 + 斜斜的撲克牌花色暗紋
            let s = `<defs><pattern id="suits" width="110" height="110" patternUnits="userSpaceOnUse" patternTransform="rotate(-18)">
                        <text x="10" y="40" font-size="34" fill="#8A1846" opacity="0.18" font-family="Segoe UI Symbol, serif">♠</text>
                        <text x="65" y="95" font-size="34" fill="#FFFFFF" opacity="0.12" font-family="Segoe UI Symbol, serif">♥</text>
                     </pattern></defs>
                     <rect x="-60" y="-60" width="1720" height="1120" fill="#C23466"/>
                     <circle cx="800" cy="420" r="720" fill="#E0578A" opacity="0.45"/>
                     <circle cx="800" cy="420" r="420" fill="#F07AA3" opacity="0.35"/>
                     <rect x="-60" y="-60" width="1720" height="1120" fill="url(#suits)"/>`;
            // 天上飄的撲克牌
            [[70, 40, -20, "♠", 0], [230, 130, 16, "♥", 1], [390, 20, -8, "♦", 1], [1170, 30, 12, "♣", 0],
             [1330, 120, -16, "♥", 1], [1490, 20, 22, "♠", 0], [60, 330, 10, "♦", 1], [1500, 330, -12, "♣", 0]]
                .forEach(([x, y, r, suit, red]) => { s += placeArt(PROPS.card(suit, red), x, y, 100, r); });
            s += placePaper("mockTurtle", 120, 170, S4 + 10) + placePaper("gryphon", 1350, 190, S3 - 15, true);
            // 城堡（在時鐘後面，只露出塔尖和兩側）
            s += castle();
            s += stand("bill", 505, 330, S4, true);
            // 後排樹籬（深綠）
            s += hedge(330, 640, 590, 820, "#2F6E5A", 3) + hedge(960, 1270, 590, 820, "#2F6E5A", 7);
            s += stand("cardSoldier", 1110, 610, S4) + stand("cardSoldier", 1210, 612, S4 - 5, true)
               + stand("queen", 455, 615, S4 + 25) + stand("king", 375, 612, S4 - 5) + stand("knave", 295, 612, S4 - 10);
            // 通往時鐘的小路
            s += `<g filter="url(#paper-cut)">${L(`<path d="M690 1000 L910 1000 L835 790 L765 790 Z" fill="#F6E6C8"/>`)}
                  ${[[800, 960, 30], [790, 905, 24], [805, 860, 19], [797, 822, 14]].map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 0.35}" fill="#E7CFA6"/>`).join("")}</g>`;
            return s;
        },
        front() {
            // 打開的書
            let s = openBook();
            // 粉紅緞帶書籤
            s += `<g filter="url(#paper-cut)">
                <path d="M210 845 C150 900 260 950 130 1020" stroke="#E8559A" stroke-width="30" fill="none" stroke-linecap="round"/>
                <path d="M250 848 C230 910 330 930 300 1020" stroke="#C93A7E" stroke-width="22" fill="none" stroke-linecap="round"/>
            </g>`;
            // 前排左右的樹籬（第一層）
            s += hedge(30, 540, 650, 880, "#3F8A5F", 11) + hedge(1060, 1570, 650, 880, "#3F8A5F", 17);
            // 左邊：毛毛蟲坐在大蘑菇上、柴郡貓趴在樹籬上
            s += placeArt(PROPS.mushroom, 170, 300, 240) + stand("caterpillar", 290, 372, S3 - 10);
            s += stand("cheshire", 150, 680, S3 + 35) + stand("dodo", 470, 660, S4 - 10);
            // 右邊：巨大的西洋棋國王、DRINK ME 藥水、鑰匙
            s += placeArt(chessKing(), 1090, 250, 330) + placeArt(PROPS.bottle, 1290, 300, 230)
               + placeArt(PROPS.key, 1410, 560, 190, -70)
               + stand("duchess", 1125, 668, S4 + 5);
            // 躲在樹籬後面偷看的小角色
            s += stand("flamingo", 600, 760, S4 + 10) + stand("hedgehog", 650, 768, 50)
               + stand("rabbit", 1035, 775, S3, true);
            // 前排樹籬（第二層，比較亮）
            s += hedge(300, 660, 730, 900, "#5DA06B", 23) + hedge(940, 1300, 730, 900, "#5DA06B", 29);
            // 超大茶杯，瘋帽客從裡面冒出來；超大茶壺裡睡著睡鼠；三月兔在旁邊
            s += stand("hatter", 330, 800, S3 + 40) + placeArt(bigTeacup(), 150, 610, 330);
            s += stand("dormouse", 1300, 905, S2 + 70, true) + stand("marchHare", 1520, 905, S3 - 10, true);
            // 主角：小小的愛麗絲背對畫面，走向時鐘
            s += stand("aliceBack", 800, 955, 210) + stand("mouse", 900, 965, 55);
            return s;
        },
    },
};

// ============================================================
// 版型 F 用到的道具
// ============================================================

// 一排圓圓的玫瑰樹籬：x1~x2 是左右範圍，top 是頂端，base 是底部，seed 讓每排長得不一樣
// flowers 可以換花的顏色：{ main: 主色, main2: 主色的花瓣線, second: 第二色, second2: 第二色的花瓣線, leaf: 葉子 }
function hedge(x1, x2, top, base, color, seed, flowers = {}) {
    const f = { main: P.red, main2: P.redDark, second: P.white, second2: P.pink, leaf: "#2F6E5A", ...flowers };
    // 樹籬 = 一排大小不一的圓（蓬蓬的頂端）+ 下面一塊身體
    const n = Math.max(3, Math.round((x2 - x1) / 95));
    const bw = (x2 - x1) / n;
    let shape = `<rect x="${x1 + 8}" y="${top + 30}" width="${x2 - x1 - 16}" height="${base - top - 30}" rx="30" fill="${color}"/>`;
    for (let i = 0; i < n; i++) {
        const r = bw * 0.62 + 10 * Math.sin(seed + i * 1.9);
        const cx = x1 + (i + 0.5) * bw;
        const cy = top + r * 0.8 + 8 * Math.cos(seed + i);
        shape += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${color}"/>`;
    }
    // 玫瑰：紅白交錯，每朵有一圈捲起來的花瓣線
    let roses = "";
    for (let i = 0; i < n * 2; i++) {
        const x = x1 + 25 + (i + 0.5) * (x2 - x1 - 50) / (n * 2) + 8 * Math.sin(seed + i);
        const y = top + 20 + ((i * 41 + seed * 13) % Math.max(30, base - top - 80));
        const isSecond = (i + seed) % 3 === 0;
        const c = isSecond ? f.second : f.main;
        roses += `<circle cx="${x}" cy="${y}" r="17" fill="${c}"/>
                  <path d="M${x - 8} ${y + 1} Q${x - 2} ${y - 11} ${x + 8} ${y - 1} Q${x + 2} ${y + 9} ${x - 4} ${y + 1} Q${x} ${y - 4} ${x + 3} ${y}" stroke="${isSecond ? f.second2 : f.main2}" stroke-width="2.2" fill="none"/>
                  <path d="M${x + 12} ${y + 10} q10 2 14 -6 q-10 -2 -14 6 Z" fill="${f.leaf}"/>`;
    }
    return `<g filter="url(#paper-cut)">${L(shape)}<g filter="url(#layer)">${roses}</g></g>`;
}
// 城堡：中間被時鐘擋住，只看得到塔尖和兩邊
// colors 可以換城堡的顏色，例如 { body: "#F2D3DE", roof: "#B04A72" }
function castle(colors = {}) {
    const body = colors.body || "#D7B3C6", shade = colors.shade || "#B98BA0";
    const roof = colors.roof || "#5A2A48", win = colors.win || "#3B2238";
    const tower = (x, w, topY, roofH) => L(`<rect x="${x}" y="${topY}" width="${w}" height="${640 - topY}" fill="${body}"/>
        <rect x="${x + w * 0.65}" y="${topY}" width="${w * 0.35}" height="${640 - topY}" fill="${shade}"/>
        <path d="M${x - 10} ${topY} L${x + w / 2} ${topY - roofH} L${x + w + 10} ${topY} Z" fill="${roof}"/>
        <path d="M${x + w / 2 - 8} ${topY + 40} v-10 a8 8 0 0 1 16 0 v10 Z" fill="${win}"/>
        <path d="M${x + w / 2} ${topY - roofH} v-26" stroke="${roof}" stroke-width="3"/>
        <path d="M${x + w / 2} ${topY - roofH - 26} l18 6 l-18 6 Z" fill="${P.red}"/>`);
    return `<g filter="url(#paper-cut)">
        ${L(`<rect x="540" y="230" width="520" height="420" fill="${body}"/>`)}
        ${tower(470, 90, 200, 120)}${tower(1040, 90, 200, 120)}
        ${tower(600, 70, 120, 110)}${tower(930, 70, 120, 110)}
        ${tower(740, 120, 60, 150)}
    </g>`;
}

// 打開的書：左右兩頁往中間彎下去，下面露出一疊紙邊和書皮
function openBook() {
    const page = "#F7ECD6", edge = "#E6D3B0", cover = "#1F5F6B";
    return `<g filter="url(#paper-cut)">
        ${L(`<path d="M-20 1010 L0 880 Q400 800 800 880 Q1200 800 1600 880 L1620 1010 Z" fill="${cover}"/>`)}
        ${L(`<path d="M10 1010 L28 860 Q420 790 800 862 L800 1010 Z" fill="${page}"/>`)}
        ${L(`<path d="M1590 1010 L1572 860 Q1180 790 800 862 L800 1010 Z" fill="${page}"/>`)}
        <path d="M20 940 Q420 875 800 935 M16 965 Q420 900 800 960 M1580 940 Q1180 875 800 935 M1584 965 Q1180 900 800 960" stroke="${edge}" stroke-width="3" fill="none"/>
        <path d="M800 862 L800 1010" stroke="${edge}" stroke-width="6"/>
    </g>`;
}

// 巨大的西洋棋國王（100 x 100）
function chessKing() {
    const c = "#4A2A44", hi = "#6E4466";
    return L(`<ellipse cx="50" cy="94" rx="24" ry="5" fill="${c}"/><rect x="28" y="84" width="44" height="9" rx="3" fill="${c}"/>
              <path d="M36 84 Q40 60 42 40 L58 40 Q60 60 64 84 Z" fill="${c}"/>
              <path d="M52 44 Q55 62 58 84 L64 84 Q60 60 58 40 Z" fill="${hi}"/>
              <rect x="34" y="34" width="32" height="7" rx="3" fill="${c}"/>
              <path d="M38 34 Q36 20 50 18 Q64 20 62 34 Z" fill="${c}"/>
              <rect x="47.5" y="4" width="5" height="16" fill="${c}"/><rect x="42" y="9" width="16" height="5" fill="${c}"/>`);
}

// 拼布花紋的大茶杯（100 x 100）
function bigTeacup() {
    return L(`<ellipse cx="50" cy="86" rx="44" ry="9" fill="${P.white}"/><ellipse cx="50" cy="84" rx="34" ry="5" fill="${P.cream}"/>`)
        + L(`<path d="M76 46 Q96 46 92 62 Q88 74 72 72" stroke="${P.white}" stroke-width="6" fill="none"/>`)
        + L(`<path d="M18 40 H82 V52 Q82 82 50 82 Q18 82 18 52 Z" fill="${P.tealLight}"/>`)
        + `<path d="M18 52 Q30 64 26 76 Q20 66 18 52 Z" fill="${P.orange}"/>
           <path d="M38 41 L50 41 L54 81 Q44 81 38 79 Z" fill="${P.pink}"/>
           <path d="M66 41 L82 41 V52 Q82 66 76 74 L66 60 Z" fill="${P.mustard}"/>
           <path d="M18 46 H82" stroke="${P.white}" stroke-width="3"/>`
        + qHeart(60, 62, 14, P.red)
        + `<ellipse cx="50" cy="40" rx="32" ry="4" fill="${P.brown}"/>`;
}
