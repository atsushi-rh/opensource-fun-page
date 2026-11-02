function handleSlideScroll(message){
    const element = document.getElementById("scrolling-message");

    element.textContent = message;

    // アニメーションを再スタート
    element.style.animation = "none";
    element.offsetHeight;
    element.style.animation = "scrolling 12s linear infinite";
}

window.onload = function () {
    handleSlideScroll("Atsushi Hasumoto（蓮本 篤志） のオープンソースファンページの個人的な備忘録です。");
}
