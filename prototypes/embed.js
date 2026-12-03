/* Khi trang option được nhúng vào ba-phuong-an.html (trong iframe):
   - ẩn tiêu đề và thanh chọn phương án riêng của trang (trang gộp đã có tab), giữ nút "Làm lại từ đầu"
   - báo chiều cao nội dung cho trang cha để iframe tự giãn theo.
   Mở trang lẻ bình thường thì file này không làm gì. */
(function () {
  if (window.self === window.top) return;
  document.documentElement.classList.add('embed');
  var css = document.createElement('style');
  css.textContent =
    '.embed .wrap{padding-top:4px}' +
    '.embed .wrap>h1,.embed .wrap>.sub,.embed .tabs a,.embed .tabs [data-v]{display:none!important}' +
    '.embed .tabs{margin-bottom:14px}.embed .wrap>.foot{display:none}';
  document.head.appendChild(css);
  function post() {
    var h = Math.ceil(document.body.getBoundingClientRect().height);
    parent.postMessage({ daaFrameHeight: h }, '*');
  }
  if (window.ResizeObserver) new ResizeObserver(post).observe(document.body);
  addEventListener('load', post);
  post();
})();
