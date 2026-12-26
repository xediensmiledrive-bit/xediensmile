/* Hoan Hỉ: lá bồ đề rơi nhẹ ở trang chủ (26/12/2026).
   Chỉ để ngắm: không nhận chạm, trình đọc màn hình bỏ qua, máy bật "giảm chuyển động" thì không chạy.
   Điện thoại: 5 lá nhỏ, rơi sát hai mép; lướt xuống đọc thì lá mờ hẳn, về đầu trang lại hiện. */
(function () {
  if (location.pathname !== '/' && location.pathname !== '/index.html') return;
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (document.getElementById('hh-la')) return;
  var MAU = [['#8fae5d', '#5f7f38'], ['#d9a93a', '#a8741a'], ['#c98a3c', '#8f5a1e']];
  var LA = 'M20 47C19.6 42 18.6 39.6 15.5 36.8C9 31.5 3 26 3 17.5C3 10.5 8 6.5 13 6.5C16.4 6.5 18.8 8 20 10.4C21.2 8 23.6 6.5 27 6.5C32 6.5 37 10.5 37 17.5C37 26 31 31.5 24.5 36.8C21.4 39.6 20.4 42 20 47Z';
  var GAN = 'M20 10.4V42M20 17C16 15 12 14.4 7.5 15M20 17C24 15 28 14.4 32.5 15M20 24C16 22 12 21.6 7 22.6M20 24C24 22 28 21.6 33 22.6M20 31C17.4 29.4 15 29 11.5 29.4M20 31C22.6 29.4 25 29 28.5 29.4';
  function chay() {
    var nho = window.innerWidth < 760, soLa = nho ? 5 : 10;
    var css = document.createElement('style');
    css.textContent =
      '#hh-la{position:fixed;inset:0;z-index:19;overflow:hidden;pointer-events:none;contain:strict;transition:opacity .6s,visibility .6s}' +
      '#hh-la.nghi{opacity:0;visibility:hidden}#hh-la.nghi *{animation-play-state:paused}' +
      '#hh-la i{position:absolute;top:-60px;display:block;opacity:0;animation:hhLaRoi linear infinite}' +
      '#hh-la b{display:block;animation:hhLaDua ease-in-out infinite alternate}' +
      '#hh-la svg{display:block;width:100%;height:auto}' +
      '@keyframes hhLaRoi{0%{transform:translate3d(0,0,0);opacity:0}8%,82%{opacity:var(--do)}100%{transform:translate3d(0,calc(100vh + 70px),0);opacity:0}}' +
      '@keyframes hhLaDua{from{transform:translate3d(calc(var(--dua)*-1),0,0) rotate(var(--g1))}to{transform:translate3d(var(--dua),0,0) rotate(var(--g2))}}' +
      '@media print{#hh-la{display:none}}';
    document.head.appendChild(css);
    var hop = document.createElement('div');
    hop.id = 'hh-la'; hop.setAttribute('aria-hidden', 'true');
    var ngau = function (a, b) { return a + Math.random() * (b - a); }, h = '';
    for (var k = 0; k < soLa; k++) {
      var m = MAU[k % 3], trai = k % 2 === 0;
      // rơi dọc hai bên, chừa khoảng giữa cho chữ
      var x = nho ? (trai ? ngau(1, 8) : ngau(86, 93)) : (trai ? ngau(1, 17) : ngau(81, 97));
      var co = nho ? ngau(15, 21) : ngau(20, 32), roi = ngau(13, 21), dua = ngau(2.8, 4.4);
      h += '<i style="left:' + x.toFixed(1) + '%;width:' + co.toFixed(0) + 'px;--do:' + (nho ? .6 : .75) +
        ';animation-duration:' + roi.toFixed(1) + 's;animation-delay:' + (-roi * ((k + Math.random()) / soLa)).toFixed(1) + 's">' +
        '<b style="--dua:' + (nho ? 7 : 22) + 'px;--g1:' + ngau(-50, -15).toFixed(0) + 'deg;--g2:' + ngau(15, 55).toFixed(0) +
        'deg;animation-duration:' + dua.toFixed(1) + 's"><svg viewBox="0 0 40 48"><path d="M20 10.4C20 7 20.6 4 22.4 1" fill="none" stroke="' + m[1] +
        '" stroke-width="1.6" stroke-linecap="round"/><path d="' + LA + '" fill="' + m[0] + '"/><path d="' + GAN +
        '" fill="none" stroke="' + m[1] + '" stroke-width="1" stroke-linecap="round" opacity=".75"/></svg></b></i>';
    }
    hop.innerHTML = h;
    document.body.appendChild(hop);
    var doi = function () { hop.classList.toggle('nghi', window.scrollY > window.innerHeight * (nho ? .35 : .9)); };
    window.addEventListener('scroll', doi, { passive: true }); doi();
  }
  if (document.readyState === 'complete') chay(); else window.addEventListener('load', chay);
})();
