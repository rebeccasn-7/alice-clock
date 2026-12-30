// ============================================================
// main.js — 把所有功能啟動起來（最後載入）
// ============================================================

// 0. 把剪紙濾鏡（PAPER_FILTERS，寫在 characters-paper.js）放進網頁一次，
//    之後小白兔、拱門角色、仙境都能用 filter="url(#paper-cut)" 套用
document.body.insertAdjacentHTML("afterbegin",
    `<svg class="filter-host" aria-hidden="true">${PAPER_FILTERS}</svg>`);

// 1. 時鐘
sizeClock();
buildDial();
updateClock();
setInterval(updateClock, 200);   // 每 0.2 秒檢查一次，秒數變了才會真的更新

// 2. 撲克牌
createDeck();
renderTable();
startAutoFlip();   // 功能一：1 秒後開始自動翻牌

// 3. 小白兔
startBunny();

// 4. 視窗大小改變時，重新計算時鐘大小、重新排牌（牌的狀態會保留）
let resizeTimer = null;
window.addEventListener("resize", () => {
    // 拖拉視窗時會連續觸發很多次，等停下來 0.2 秒後再排一次就好
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
        sizeClock();
        renderTable();
    }, 200);
});

// 5. 測試用快捷鍵（不用等到整點、不用玩完也能看效果）
//    按 H：馬上播放整點拱門動畫
//    按 W：直接讓所有牌消失，看結局
window.addEventListener("keydown", (event) => {
    if (event.key === "h" || event.key === "H") {
        openArch(new Date().getHours() % 12);
    }
    if (event.key === "w" || event.key === "W") {
        for (const card of deck) {
            if (!card.gone) {
                card.gone = true;
                card.el.classList.add("is-gone");
                card.el.disabled = true;
            }
        }
        startFinale();
    }
});
