// 站点自定义交互（阅读进度条 + 移动端目录折叠）

// 阅读进度条
(() => {
  var bar = document.createElement("div");
  bar.className = "reading-progress";
  document.body.appendChild(bar);

  var update = () => {
    var doc = document.documentElement;
    var max = doc.scrollHeight - doc.clientHeight;
    bar.style.width = (max > 0 ? (doc.scrollTop / max) * 100 : 0) + "%";
  };

  document.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
  update();
})();

// 页头轮播图懒加载：HTML 里只给第一张写死 background-image，
// 其余图片放在 data-bg 上，等轮播真要切过去时再设置，首屏省掉几 MB。
// 轮播事件是 jQuery 事件（Bootstrap 4），要等 DOMContentLoaded 之后用 window.jQuery 绑。
document.addEventListener("DOMContentLoaded", () => {
  var car = document.getElementById("site-header");
  var $ = window.jQuery;
  if (!car || !$) return;

  var items = car.querySelectorAll(".carousel-item");

  function apply(i) {
    var item = items[i];
    if (!item) return;
    var view = item.querySelector(".view[data-bg]");
    if (!view) return;
    view.style.backgroundImage = "url('" + view.getAttribute("data-bg") + "')";
    view.removeAttribute("data-bg");
  }

  $(car).on("slide.bs.carousel", (e) => {
    apply(e.to);
    apply(e.to + 1);
  });

  // 页面空闲后提前备好第二张，第一次自动切换不留白
  var warm = () => apply(1);
  if ("requestIdleCallback" in window) {
    requestIdleCallback(warm, { timeout: 4000 });
  } else {
    setTimeout(warm, 2500);
  }
});

// 移动端目录折叠
(() => {
  var toc = document.querySelector(".toc-nav");
  if (!toc) return;

  var btn = document.createElement("button");
  btn.type = "button";
  btn.className = "toc-toggle";
  btn.textContent = "目录";
  toc.parentNode.insertBefore(btn, toc);

  btn.addEventListener("click", () => {
    toc.classList.toggle("open");
    btn.classList.toggle("open");
  });
})();
