// 江浙皖6家私汤度假酒店卡片与决策矩阵渲染器
window.HotSpringView = (function () {
  function esc(s) {
    return String(s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function filterHotels(hotels, filterId) {
    if (!filterId || filterId === 'all') return hotels;
    return hotels.filter(h => (h.categories || []).includes(filterId));
  }

  function renderFilterBar(filters, activeId) {
    return filters.map(f => `
      <button type="button" class="hs-filter-chip${f.id === activeId ? ' active' : ''}"
        role="tab" aria-selected="${f.id === activeId}" data-hs-filter="${esc(f.id)}">
        ${esc(f.label)}
      </button>`).join('');
  }

  function buildHotelCard(h, idx, total, stay) {
    const stayLabel = stay === '3d2n' ? '3天2晚' : '2天1晚';
    const b = h.budgets[stay] || h.budgets['2d1n'];
    const itemsHtml = b.items.map(it => `
      <div class="hs-b-cell"><span>${esc(it.label)}</span><b>${esc(it.val)}</b></div>
    `).join('');

    const gallery = h.gallery && h.gallery.length ? h.gallery : [{ tag: '环境', label: h.name, src: h.img }];
    const slidesHtml = gallery.map((g, gi) => `
      <div class="hs-slide" data-slide-idx="${gi}">
        <img src="${g.src}" alt="${esc(h.name + ' - ' + g.label)}" loading="${idx < 2 && gi === 0 ? 'eager' : 'lazy'}" decoding="async" />
      </div>`).join('');

    const pillsHtml = gallery.map((g, gi) => `
      <button type="button" class="hs-gal-pill${gi === 0 ? ' active' : ''}" data-gal-goto="${gi}">${esc(g.tag)}</button>
    `).join('');

    return `
      <article class="poster-card hs-card" data-card-idx="${idx}" data-hotel-id="${esc(h.id)}">
        <div class="card-chrome" style="top:10px;right:10px">
          <button type="button" class="card-expand-btn" data-expand="${idx}" aria-label="全屏纯享截图"
            style="background:rgba(15,18,24,0.48);color:#FFF;border-color:rgba(255,255,255,0.24)">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg>
          </button>
        </div>

        <div class="hs-hero" data-gal-count="${gallery.length}" data-gal-idx="0">
          <div class="hs-gal-track" role="region" aria-label="${esc(h.name)}实景轮播">${slidesHtml}</div>
          <div class="hs-hero-scrim-lite"></div>
          <div class="hs-hero-top">
            <span class="hs-prov-pill">📍 ${esc(h.province)}</span>
            <span class="hs-pet-pill ${esc(h.petType)}">${esc(h.petBadge)}</span>
          </div>
          <button type="button" class="hs-gal-arrow prev" data-gal-step="-1" aria-label="上一张图">‹</button>
          <button type="button" class="hs-gal-arrow next" data-gal-step="1" aria-label="下一张图">›</button>
          <div class="hs-gal-bar">
            <div class="hs-gal-pills">${pillsHtml}</div>
            <span class="hs-gal-counter">1/${gallery.length}</span>
          </div>
        </div>

        <div class="hs-title-band">
          <div class="hs-title-col">
            <h2 class="hs-hotel-name-dark">${esc(h.name)}</h2>
            <p class="hs-highlight-dark">${esc(h.highlight)}</p>
          </div>
          <div class="hs-price-badge">
            <strong>${esc(h.priceNight)}</strong>
            <span>1月周中/晚</span>
          </div>
        </div>

        <div class="hs-body">
          <div class="hs-meta-strip">
            <div class="hs-mini-card copyable" data-copy="${esc(h.copyAddr)}">
              <strong>📍 位置（点按复制）</strong>
              <span>${esc(h.location)}</span>
            </div>
            <div class="hs-mini-card">
              <strong>🚗 上海自驾耗时</strong>
              <span>${esc(h.driveDetail)}</span>
            </div>
          </div>

          <div class="hs-info-block">
            <strong>♨️ 私汤特点：</strong>${esc(h.spring)}
          </div>

          <div class="hs-info-block warm">
            <strong>🐾 宠物政策：</strong>${esc(h.pet)}
          </div>

          <div class="hs-info-block">
            <strong>🎯 周边怎么玩：</strong>${esc(h.play)}
          </div>

          <div class="hs-info-block warm">
            <strong>🍜 周边本地吃：</strong>${esc(h.eat)}
          </div>

          <div class="hs-budget-box">
            <div class="hs-budget-head">
              <span class="hs-budget-title">💰 双人自驾总预算（${stayLabel}）</span>
              <span class="hs-budget-total">${esc(b.total)}</span>
            </div>
            <div class="hs-budget-grid">${itemsHtml}</div>
            <div class="hs-night-note">周中参考价：${esc(h.priceNight)} / 晚（${esc(h.priceNote)}）</div>
          </div>
        </div>
      </article>`;
  }

  function buildMatrixHtml(data, stay) {
    const picksHtml = data.picks.map(p => `
      <button type="button" class="pick-card" data-jump-hotel="${esc(p.targetId)}">
        <div class="pick-top">${p.icon} ${esc(p.title)}</div>
        <div class="pick-hotel">${esc(p.hotel)}</div>
        <div class="pick-reason">${esc(p.reason)}</div>
      </button>`).join('');

    const c2d = stay === '2d1n' ? ' class="col-active"' : '';
    const c3d = stay === '3d2n' ? ' class="col-active"' : '';

    const rowsHtml = data.hotels.map(h => `
      <tr data-jump-hotel="${esc(h.id)}" style="cursor:pointer">
        <td>${esc(h.shortName)}</td>
        <td>${esc(h.province)}</td>
        <td>${esc(h.drive)}</td>
        <td>${esc(h.springShort)}</td>
        <td>${esc(h.petShort)}</td>
        <td>${esc(h.priceNight)}</td>
        <td${c2d}>${esc(h.budgets['2d1n'].total)}</td>
        <td${c3d}>${esc(h.budgets['3d2n'].total)}</td>
      </tr>`).join('');

    return `
      <div class="matrix-card-shell">
        <div class="matrix-head">
          <h2>快速选型决策矩阵 · 怎么选不纠结</h2>
          <p>点击下方任意推荐卡或表格行，即可直达对应酒店详情卡</p>
        </div>

        <div class="picks-grid">${picksHtml}</div>

        <div class="table-scroll">
          <table class="cmp-table">
            <thead>
              <tr>
                <th>酒店名称</th>
                <th>省市</th>
                <th>上海自驾</th>
                <th>私汤类型</th>
                <th>宠物政策</th>
                <th>1月周中/晚</th>
                <th${c2d}>2天1晚总预算</th>
                <th${c3d}>3天2晚总预算</th>
              </tr>
            </thead>
            <tbody>${rowsHtml}</tbody>
          </table>
        </div>
        <div class="table-tip">← 表格支持左右滑动 · 首列酒店名已固定 · 高亮列随顶部天数开关实时联动</div>
      </div>`;
  }

  return { filterHotels, renderFilterBar, buildHotelCard, buildMatrixHtml };
})();
