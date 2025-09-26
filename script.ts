// スクロール時にフェードインさせる処理
document.addEventListener("DOMContentLoaded", () => {
  const fadeEls = document.querySelectorAll<HTMLElement>(".fade-in");

  const onScroll = () => {
    const triggerBottom = window.innerHeight * 0.85;

    fadeEls.forEach(el => {
      const boxTop = el.getBoundingClientRect().top;
      if (boxTop < triggerBottom) {
        el.classList.add("show");
      }
    });
  };

  window.addEventListener("scroll", onScroll);
  onScroll(); // ページ読み込み時にも実行
});