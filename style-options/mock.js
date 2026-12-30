// ============================================================
// mock.js — 風格預覽用的「靜態畫面」產生器
// 5 種風格共用同一個版面：中間時鐘、菱形牌、幾張翻開的牌、
// 幾個配對消失的洞（看得到愛麗絲）、2 點鐘的拱門有白兔探頭。
// 長相全部交給各風格的 CSS 決定。
// ============================================================

(function () {
    const W = window.innerWidth;
    const H = window.innerHeight;
    const cfg = window.MOCK || {};
    const clockSize = cfg.clockSize || 440;
    const cardW = cfg.cardW || 112;
    const cardH = cardW * 1.45;

    document.documentElement.style.setProperty("--clock-size", clockSize + "px");
    document.documentElement.style.setProperty("--card-w", cardW * 0.92 + "px");

    // ---------- 愛麗絲（放在牌的「洞」底下） ----------
    const aliceSpot = { x: W * 0.2, y: H * 0.78 };
    const alice = document.getElementById("alice");
    alice.style.left = aliceSpot.x + "px";
    alice.style.top = aliceSpot.y + "px";
    alice.innerHTML = `<svg viewBox="0 0 100 150">
        <rect x="40" y="104" width="7" height="34" rx="3" fill="#fff" stroke="${INK}" stroke-width="1"/>
        <rect x="53" y="104" width="7" height="34" rx="3" fill="#fff" stroke="${INK}" stroke-width="1"/>
        <ellipse cx="43" cy="139" rx="7" ry="4" fill="${INK}"/><ellipse cx="57" cy="139" rx="7" ry="4" fill="${INK}"/>
        <path d="M27 44 Q20 90 30 100 L70 100 Q80 90 73 44 Z" fill="#F7D774"/>
        <path d="M36 66 L23 92" stroke="${SKIN}" stroke-width="6" stroke-linecap="round"/>
        <path d="M64 66 L68 36" stroke="${SKIN}" stroke-width="6" stroke-linecap="round"/>
        <path d="M38 62 L62 62 L77 108 Q50 116 23 108 Z" fill="#7FB0E8"/>
        <circle cx="36" cy="65" r="7" fill="#7FB0E8"/><circle cx="64" cy="65" r="7" fill="#7FB0E8"/>
        <path d="M42 70 L58 70 L66 106 Q50 111 34 106 Z" fill="#fff"/>
        <path d="M40 72 L60 72" stroke="${INK}" stroke-width="2"/>
        <circle cx="50" cy="40" r="20" fill="${SKIN}"/>
        <path d="M30 40 Q30 16 50 16 Q70 16 70 40 Q63 27 50 26 Q38 27 30 40 Z" fill="#F7D774"/>
        <path d="M31 31 Q50 14 69 31" stroke="${INK}" stroke-width="3.5" fill="none"/>
        <path d="M63 21 L74 11 L72 27 Z M63 21 L58 9 L68 15 Z" fill="${INK}"/>
        <circle cx="46" cy="42" r="3.4" fill="${INK}"/><circle cx="60" cy="42" r="3.4" fill="${INK}"/>
        <circle cx="38" cy="49" r="3" fill="${BLUSH}"/><circle cx="62" cy="49" r="3" fill="${BLUSH}"/>
        <ellipse cx="51" cy="52" rx="2" ry="2.5" fill="#C0485E"/>
    </svg>`;

    // ---------- 菱形牌 ----------
    const table = document.getElementById("table");
    const cx = W / 2;
    const cy = H / 2;
    const clockR = clockSize / 2 * 1.08;
    const faceUp = [["Q", "♥", true], ["7", "♠", false], ["A", "♦", true]];
    const candidates = [];
    let count = 0;

    for (let row = -8; row <= 8; row++) {
        for (let col = -9; col <= 9; col++) {
            const x = cx + col * cardW + (Math.abs(row) % 2 ? cardW / 2 : 0);
            const y = cy + row * cardH / 2;
            if (x < -cardW || x > W + cardW || y < -cardH || y > H + cardH) continue;
            count++;

            const card = document.createElement("div");
            card.className = "card";
            card.style.left = x - cardW * 0.46 + "px";
            card.style.top = y - cardH * 0.46 + "px";
            card.style.width = cardW * 0.92 + "px";
            card.style.height = cardH * 0.92 + "px";

            // 愛麗絲附近的牌已經配對消失 → 變成洞
            if (Math.hypot(x - aliceSpot.x, y - (aliceSpot.y - 60)) < cardW * 0.9) {
                card.classList.add("gone");
            }

            card.innerHTML = `<div class="face"></div><div class="label"><span class="mark">♣</span></div>`;
            table.appendChild(card);

            // 記下「完整在畫面裡、沒被時鐘蓋到」的牌，等一下挑幾張翻開
            const dist = Math.hypot(x - cx, y - cy);
            const inside = x > cardW && x < W - cardW && y > cardH * 0.6 && y < H - cardH * 0.6;
            if (!card.classList.contains("gone") && inside && dist > clockR + cardW) {
                candidates.push({ card, x });
            }
        }
    }

    // 翻開 3 張：分散在左、中、右
    candidates.sort((a, b) => a.x - b.x);
    [0.08, 0.55, 0.93].forEach((at, i) => {
        const { card } = candidates[Math.floor(candidates.length * at)];
        const [rank, suit, red] = faceUp[i];
        card.classList.add("up");
        if (red) card.classList.add("red");
        card.querySelector(".label").innerHTML = `<span class="rank">${rank}</span><span class="suit">${suit}</span>`;
    });

    // ---------- 時鐘：刻度、指針、4 點鐘的拱門 ----------
    const dial = document.getElementById("dial");
    for (let i = 0; i < 60; i++) {
        const angle = i * 6;
        if (i % 5 === 0) {
            const dot = document.createElement("div");
            dot.className = "hour-dot";
            const rad = angle * Math.PI / 180;
            dot.style.left = 50 + 42 * Math.sin(rad) + "%";
            dot.style.top = 50 - 42 * Math.cos(rad) + "%";
            if (i === 20) {
                // 4 點鐘：拱門 + 白兔探頭
                dot.classList.add("arch");
                dot.innerHTML = `<div class="guest"><svg viewBox="0 0 100 100">${CHARACTERS.rabbit}</svg></div>`;
            }
            dial.appendChild(dot);
        } else {
            const tick = document.createElement("div");
            tick.className = "tick";
            tick.style.transform =
                `translate(-50%, -50%) rotate(${angle}deg) translateY(calc(var(--clock-size) * -0.42))`;
            dial.appendChild(tick);
        }
    }

    // 固定在 10:08:36，指針張開比較好看
    document.getElementById("hour-hand").style.transform = `rotate(${(10 * 60 + 8) * 0.5}deg)`;
    document.getElementById("minute-hand").style.transform = `rotate(${8 * 6 + 36 * 0.1}deg)`;
    document.getElementById("second-hand").style.transform = `rotate(${36 * 6}deg)`;
})();
