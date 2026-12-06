
function handleSlideScroll(message) {
    const element = document.getElementById("scrolling-message");

    if (!element) {
        return;
    }

    element.textContent = message;

    // アニメーションを再スタート
    element.style.animation = "none";
    void element.offsetHeight;
    element.style.animation = "scrolling 12s linear infinite";
}

// HTMLの読み込み完了後に実行
document.addEventListener("DOMContentLoaded", function () {

    handleSlideScroll(
        "Atsushi Hasumoto（蓮本 篤志）のオープンソースファンページの個人的な備忘録です。"
    );

});
