// スクロール時にフェードインさせる処理
document.addEventListener("DOMContentLoaded", function () {
    var fadeEls = document.querySelectorAll(".fade-in");
    var onScroll = function () {
        var triggerBottom = window.innerHeight * 0.85;
        fadeEls.forEach(function (el) {
            var boxTop = el.getBoundingClientRect().top;
            if (boxTop < triggerBottom) {
                el.classList.add("show");
            }
        });
    };
    window.addEventListener("scroll", onScroll);
    onScroll(); // ページ読み込み時にも実行
});
