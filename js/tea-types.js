/* 茶叶分类页：按茶类筛选图鉴卡片 */
(function () {
  'use strict';

  var buttons = Array.prototype.slice.call(document.querySelectorAll('.filter-btn'));
  var cards = Array.prototype.slice.call(document.querySelectorAll('.tea-card'));
  var countEl = document.getElementById('filterCount');
  if (!buttons.length || !cards.length) return;

  function setPressed(activeButton) {
    buttons.forEach(function (btn) {
      btn.setAttribute('aria-pressed', String(btn === activeButton));
    });
  }

  function applyFilter(filter, activeButton, animate) {
    var shown = 0;
    cards.forEach(function (card) {
      var match = filter === 'all' || card.getAttribute('data-tea') === filter;
      card.hidden = !match;
      if (match) {
        shown += 1;
        if (animate) {
          card.classList.remove('is-entering');
          void card.offsetWidth;
          card.classList.add('is-entering');
        }
      }
    });
    setPressed(activeButton);
    if (countEl) countEl.textContent = '共 ' + shown + ' 款茶类';
  }

  buttons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      applyFilter(btn.getAttribute('data-filter'), btn, true);
    });
  });

  // 支持从首页或搜索直接跳到某一类，例如 tea-types.html#oolong
  var hash = window.location.hash.replace('#', '').toLowerCase();
  var direct = buttons.filter(function (btn) { return btn.getAttribute('data-filter') === hash; })[0];
  if (direct) applyFilter(hash, direct, false);
})();
