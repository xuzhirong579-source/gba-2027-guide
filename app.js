(function () {
  const routes = window.ROUTES_DATA || [];
  const maps = window.ROUTE_MAPS || {};
  const hsData = window.HOTSPRING_DATA || { hotels: [], filters: [], picks: [], meta: {} };
  const hsView = window.HotSpringView;

  const state = {
    section: 'gba', // 'gba' | 'hotspring'
    routeId: 'r1',
    cardIdx: 0,
    cardCount: 7,
    view: 'stack', // 'carousel' | 'stack'
    hsStay: '2d1n', // '2d1n' | '3d2n'
    hsFilter: 'all'
  };

  const els = {
    mainHeading: document.getElementById('mainHeading'),
    mainSub: document.getElementById('mainSub'),
    sectionBtns: document.querySelectorAll('.sec-btn'),
    routeTabs: document.getElementById('routeTabs'),
    hsControls: document.getElementById('hsControls'),
    hsFilterBar: document.getElementById('hsFilterBar'),
    hsMatrixSection: document.getElementById('hsMatrixSection'),
    stayBtns: document.querySelectorAll('.stay-btn'),
    footerNote: document.getElementById('footerNote'),
    footerMeta: document.getElementById('footerMeta'),
    cardNavStrip: document.getElementById('cardNavStrip'),
    cardsTrack: document.getElementById('cardsTrack'),
    pagerDots: document.getElementById('pagerDots'),
    btnPrevCard: document.getElementById('btnPrevCard'),
    btnNextCard: document.getElementById('btnNextCard'),
    btnViewToggle: document.getElementById('btnViewToggle'),
    viewToggleText: document.getElementById('viewToggleText'),
    btnCompare: document.getElementById('btnCompare'),
    compareModal: document.getElementById('compareModal'),
    compareBody: document.getElementById('compareBody'),
    btnCloseCompare: document.getElementById('btnCloseCompare'),
    fsOverlay: document.getElementById('fullscreenOverlay'),
    fsStage: document.getElementById('fsStage'),
    btnCloseFs: document.getElementById('btnCloseFs'),
    toast: document.getElementById('toast')
  };

  const CARD_TITLES = ['P1 封面', 'P2 动线图', 'P3 Day1', 'P4 Day2', 'P5 Day3', 'P6 Day4', 'P7 美食预算'];
  let toastTimer = null;

  function showToast(msg) {
    els.toast.textContent = msg;
    els.toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => els.toast.classList.remove('show'), 2100);
  }

  function copyText(text) {
    if (!text) return;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => showToast('已复制：' + text),
        () => fallbackCopy(text)
      );
    } else {
      fallbackCopy(text);
    }
  }

  function fallbackCopy(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); showToast('已复制：' + text); } catch (_) {}
    document.body.removeChild(ta);
  }

  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function expandBtnHtml(idx) {
    return `<div class="card-chrome">
      <span class="card-page-badge">${idx + 1}/7</span>
      <button type="button" class="card-expand-btn" data-expand="${idx}" aria-label="全屏纯享截图">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg>
      </button>
    </div>`;
  }

  function buildCoverCard(route) {
    const titleHtml = escapeHtml(route.title).replace(/\n/g, '<br/>');
    const tagsHtml = route.tags.map(t =>
      `<span class="cover-tag${t.accent ? ' budget' : ''}">${escapeHtml(t.text)}</span>`
    ).join('');
    return `
      <article class="poster-card strict-ratio is-cover" data-card-idx="0">
        ${expandBtnHtml(0)}
        <div class="cover-wrap">
          <img class="cover-img" src="${route.coverImg}" alt="${escapeHtml(route.shortName)}封面" loading="eager" decoding="async" />
          <div class="cover-scrim"></div>
          <div class="cover-top">
            <span class="loc-capsule">${escapeHtml(route.locCapsule)}</span>
          </div>
          <div class="cover-bottom">
            <span class="cover-kicker">${escapeHtml(route.kicker)}</span>
            <h2 class="cover-title">${titleHtml}</h2>
            <p class="cover-desc">${escapeHtml(route.desc)}</p>
            <div class="cover-tags">${tagsHtml}</div>
          </div>
        </div>
      </article>`;
  }

  function buildMapCard(route) {
    const tipsHtml = route.mapTips.map(t => `
      <div class="tip-box${t.warm ? ' warm' : ''}">
        <strong>${escapeHtml(t.title)}</strong>
        <span>${escapeHtml(t.text)}</span>
      </div>`).join('');
    return `
      <article class="poster-card strict-ratio" data-card-idx="1">
        ${expandBtnHtml(1)}
        <div class="map-card-body">
          <div class="card-head-row">
            <div class="card-head-sub">${escapeHtml(route.mapSub)}</div>
            <h2 class="card-head-title">${escapeHtml(route.mapTitle)}</h2>
          </div>
          <div class="svg-map-frame">${maps[route.id] || ''}</div>
          <div class="map-tips-grid">${tipsHtml}</div>
        </div>
      </article>`;
  }

  function buildDayCard(day, idx) {
    const blocksHtml = day.blocks.map(b => {
      const copyAttr = b.copy ? ` data-copy="${escapeHtml(b.copy)}"` : '';
      const locClass = b.copy ? 'mod-loc copyable' : 'mod-loc';
      return `
        <div class="day-module${b.accent ? ' accent' : ''}">
          <div class="mod-top">
            <div class="${locClass}"${copyAttr}>${escapeHtml(b.loc)}</div>
            <span class="mod-time">${escapeHtml(b.time)}</span>
          </div>
          <div class="mod-transit">${escapeHtml(b.transit)}</div>
          <div class="mod-do">${escapeHtml(b.do)}</div>
        </div>`;
    }).join('');
    return `
      <article class="poster-card" data-card-idx="${idx}">
        ${expandBtnHtml(idx)}
        <div class="day-hero">
          <img src="${day.img}" alt="${escapeHtml(day.title)}" loading="eager" decoding="async" />
          <div class="day-hero-scrim"></div>
          <div class="day-hero-caption">
            <span class="day-pill">${escapeHtml(day.dayLabel)}</span>
            <h2 class="day-hero-title">${escapeHtml(day.title)}</h2>
          </div>
        </div>
        <div class="day-blocks">${blocksHtml}</div>
      </article>`;
  }

  function buildFinalCard(route) {
    const groupsHtml = route.foodGroups.map(g => {
      const itemsHtml = g.items.map(it => {
        const copyVal = `${it.name} ${it.addr}`;
        const isLocal = it.tier === 'local';
        const badgeText = it.badge || (isLocal ? '本地私藏' : '经典必吃');
        return `
          <div class="food-item${isLocal ? ' is-local' : ''}" data-copy="${escapeHtml(copyVal)}">
            <div class="food-top-row">
              <span class="food-badge ${isLocal ? 'local' : 'classic'}">${escapeHtml(badgeText)}</span>
              <div class="food-name">${escapeHtml(it.name)}</div>
            </div>
            <div class="food-addr">📍 ${escapeHtml(it.addr)}</div>
            <div class="food-dish">✨ ${escapeHtml(it.dish)}</div>
          </div>`;
      }).join('');
      return `
        <div class="food-group-label${g.warm ? ' warm' : ''}">${escapeHtml(g.label)}</div>
        <div class="food-list${route.foodCompactTwo ? ' compact-two' : ''}">${itemsHtml}</div>`;
    }).join('');

    const budgetsHtml = route.budgets.map(b => `
      <div class="budget-row">
        <div class="b-left">${escapeHtml(b.label)}<span class="b-sub">(${escapeHtml(b.sub)})</span></div>
        <div class="b-val">${escapeHtml(b.val)}</div>
      </div>`).join('');

    return `
      <article class="poster-card" data-card-idx="6">
        ${expandBtnHtml(6)}
        <div class="p7-body">
          <div class="card-head-row" style="margin-bottom:0">
            <div class="card-head-sub">DAY 05 收官 · 必吃榜 · 双人预算</div>
            <h2 class="card-head-title">${escapeHtml(route.shortName)} 吃住行总账</h2>
          </div>
          <div class="d5-strip"><strong>Day 5 返程：</strong>${escapeHtml(route.day5)}</div>
          <div>
            <div class="sec-mini-title">
              <span>🍽️ 必吃速查（经典 + 本地烟火）</span>
              <span>点店名复制门牌</span>
            </div>
            <div class="food-strategy-banner"><strong>美食策略：</strong>避开纯网红排队店，优先本地街坊烟火气；按「经典必吃」与「本地私藏/烟火老街」分层选吃。</div>
            ${groupsHtml}
          </div>
          <div class="budget-box">
            <div class="budget-head">
              <span class="budget-head-label">双人5天4晚合计（非春节）</span>
              <span class="budget-total">${escapeHtml(route.budgetTotal)}</span>
            </div>
            <div class="budget-rows">${budgetsHtml}</div>
          </div>
        </div>
      </article>`;
  }

  function renderTabs() {
    els.routeTabs.innerHTML = routes.map(r => `
      <button type="button" class="route-tab" role="tab"
        aria-selected="${r.id === state.routeId}"
        data-route-id="${r.id}">
        <span class="rt-name">${escapeHtml(r.shortName)}</span>
        <span class="rt-price">${escapeHtml(r.tabPrice)}</span>
      </button>`).join('');
  }

  function renderNavAndDots(titles) {
    const list = titles || CARD_TITLES;
    state.cardCount = list.length;
    els.cardNavStrip.innerHTML = list.map((t, i) => `
      <button type="button" class="cnav-chip${i === state.cardIdx ? ' active' : ''}" data-goto="${i}">${escapeHtml(t)}</button>
    `).join('');

    els.pagerDots.innerHTML = list.map((_, i) => `
      <button type="button" class="pager-dot${i === state.cardIdx ? ' active' : ''}" data-goto="${i}" aria-label="第${i + 1}张"></button>
    `).join('');
  }

  function syncActiveCardUI(idx) {
    state.cardIdx = Math.max(0, Math.min(Math.max(0, state.cardCount - 1), idx));
    els.cardNavStrip.querySelectorAll('.cnav-chip').forEach((el, i) => {
      el.classList.toggle('active', i === state.cardIdx);
      if (i === state.cardIdx) {
        el.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      }
    });
    els.pagerDots.querySelectorAll('.pager-dot').forEach((el, i) => {
      el.classList.toggle('active', i === state.cardIdx);
    });
  }

  function scrollToCard(idx) {
    const target = els.cardsTrack.querySelector(`.poster-card[data-card-idx="${idx}"]`);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      syncActiveCardUI(idx);
    }
  }

  function updateSectionChrome() {
    document.body.setAttribute('data-section', state.section);
    els.sectionBtns.forEach(btn => {
      btn.setAttribute('aria-selected', String(btn.dataset.sectionId === state.section));
    });
    const isGba = state.section === 'gba';
    els.routeTabs.hidden = !isGba;
    els.hsControls.hidden = isGba;
    els.hsMatrixSection.hidden = isGba;

    if (isGba) {
      els.mainHeading.textContent = '2027冬季轻度假合集';
      els.mainSub.textContent = '上海直飞 · 大湾区5天4晚双人 · 4条路线';
      els.footerNote.innerHTML = '<strong>1月大湾区行前底账</strong>：日间 14–20℃ 晴朗舒适，海边早晚风大备防风外套或轻薄羽绒；涉及港澳路线务必提前办好有效港澳通行证与签注（珠澳线单次签注离澳作废，切勿中途折返）。';
      els.footerMeta.textContent = '所有酒店门牌、交通耗时与双人非春节预算均按 2027年1月轻度假标准配平';
    } else {
      els.mainHeading.textContent = '2027冬季轻度假合集';
      els.mainSub.textContent = '上海自驾5h内 · 江浙皖房间私汤 · 1月周中';
      els.footerNote.innerHTML = '<strong>1月周中双人自驾预算口径</strong>：' + escapeHtml(hsData.meta.budgetRule || '');
      els.footerMeta.textContent = '6家酒店均具备真实房间私汤，含4家宠物友好与2家静谧避世之选';
    }
  }

  function renderHotSpring(updateHash, keepScroll) {
    state.section = 'hotspring';
    updateSectionChrome();
    els.stayBtns.forEach(b => b.classList.toggle('active', b.dataset.stay === state.hsStay));
    els.hsFilterBar.innerHTML = hsView.renderFilterBar(hsData.filters, state.hsFilter);

    const list = hsView.filterHotels(hsData.hotels, state.hsFilter);
    state.cardIdx = Math.min(state.cardIdx, Math.max(0, list.length - 1));
    renderNavAndDots(list.map(h => h.shortName));

    els.cardsTrack.innerHTML = list.map((h, i) => hsView.buildHotelCard(h, i, list.length, state.hsStay)).join('');
    els.hsMatrixSection.innerHTML = hsView.buildMatrixHtml(hsData, state.hsStay);

    if (!keepScroll) {
      els.cardsTrack.scrollLeft = 0;
      if (state.view === 'stack') window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    if (updateHash) {
      try { history.replaceState(null, '', '#tab=hotspring'); } catch (_) {}
    }
  }

  function renderRoute(routeId, updateHash) {
    state.section = 'gba';
    updateSectionChrome();
    const route = routes.find(r => r.id === routeId) || routes[0];
    state.routeId = route.id;
    state.cardIdx = 0;
    document.body.setAttribute('data-route', route.id);

    renderTabs();
    renderNavAndDots(CARD_TITLES);

    const html = [
      buildCoverCard(route),
      buildMapCard(route),
      ...route.days.map((d, i) => buildDayCard(d, i + 2)),
      buildFinalCard(route)
    ].join('');

    els.cardsTrack.innerHTML = html;
    els.cardsTrack.scrollLeft = 0;
    if (state.view === 'stack') window.scrollTo({ top: 0, behavior: 'smooth' });

    if (updateHash) {
      try { history.replaceState(null, '', '#route=' + route.id); } catch (_) {}
    }
  }

  function renderCompare() {
    els.compareBody.innerHTML = routes.map(r => `
      <div class="cmp-card" style="--c-brand:${r.compare.brand};--c-accent:${r.compare.accent}" data-pick-route="${r.id}">
        <div class="cmp-top">
          <div class="cmp-title">${escapeHtml(r.kicker.replace(/^ROUTE \d+ · /, ''))}</div>
          <div class="cmp-budget">${escapeHtml(r.compare.budget)}</div>
        </div>
        <div class="cmp-meta">
          <span class="cmp-chip">🏨 ${escapeHtml(r.compare.switchHotel)}</span>
          <span class="cmp-chip">🛂 ${escapeHtml(r.compare.border)}</span>
          <span class="cmp-chip">✨ ${escapeHtml(r.compare.vibe)}</span>
        </div>
        <div class="cmp-hotel">核心住宿：${escapeHtml(r.compare.hotels)}</div>
      </div>`).join('');
  }

  // 两大专题切换
  els.sectionBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const sec = btn.dataset.sectionId;
      if (sec === state.section) return;
      if (sec === 'hotspring') {
        state.cardIdx = 0;
        renderHotSpring(true, false);
      } else {
        renderRoute(state.routeId, true);
      }
    });
  });

  // 私汤行程天数开关（实时联动计算双人预算）
  els.stayBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      if (state.hsStay === btn.dataset.stay) return;
      state.hsStay = btn.dataset.stay;
      renderHotSpring(false, true);
      showToast('已切换为 ' + (state.hsStay === '3d2n' ? '3天2晚' : '2天1晚') + ' 双人预算');
    });
  });

  // 私汤筛选胶囊
  els.hsFilterBar.addEventListener('click', e => {
    const btn = e.target.closest('[data-hs-filter]');
    if (!btn) return;
    state.hsFilter = btn.dataset.hsFilter;
    state.cardIdx = 0;
    renderHotSpring(false, false);
  });

  // 文末决策矩阵点击直达酒店卡片
  els.hsMatrixSection.addEventListener('click', e => {
    const jump = e.target.closest('[data-jump-hotel]');
    if (!jump) return;
    const targetId = jump.dataset.jumpHotel;
    let card = els.cardsTrack.querySelector(`.hs-card[data-hotel-id="${targetId}"]`);
    if (!card) {
      state.hsFilter = 'all';
      renderHotSpring(false, true);
      card = els.cardsTrack.querySelector(`.hs-card[data-hotel-id="${targetId}"]`);
    }
    if (card) {
      card.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'center' });
      card.classList.add('flash-focus');
      setTimeout(() => card.classList.remove('flash-focus'), 1500);
      if (state.view === 'carousel') syncActiveCardUI(Number(card.dataset.cardIdx || 0));
    }
  });

  // 大湾区路线切换
  els.routeTabs.addEventListener('click', e => {
    const btn = e.target.closest('.route-tab');
    if (!btn) return;
    renderRoute(btn.dataset.routeId, true);
  });

  els.cardNavStrip.addEventListener('click', e => {
    const btn = e.target.closest('[data-goto]');
    if (btn) scrollToCard(Number(btn.dataset.goto));
  });

  els.pagerDots.addEventListener('click', e => {
    const btn = e.target.closest('[data-goto]');
    if (btn) scrollToCard(Number(btn.dataset.goto));
  });

  els.btnPrevCard.addEventListener('click', () => scrollToCard(Math.max(0, state.cardIdx - 1)));
  els.btnNextCard.addEventListener('click', () => scrollToCard(Math.min(state.cardCount - 1, state.cardIdx + 1)));

  // 监听横向滚动，更新当前激活页码
  let scrollTimer = null;
  els.cardsTrack.addEventListener('scroll', () => {
    if (state.view !== 'carousel') return;
    clearTimeout(scrollTimer);
    scrollTimer = setTimeout(() => {
      const center = els.cardsTrack.scrollLeft + els.cardsTrack.clientWidth / 2;
      let bestIdx = 0, bestDist = Infinity;
      els.cardsTrack.querySelectorAll('.poster-card').forEach((card, i) => {
        const cardCenter = card.offsetLeft + card.offsetWidth / 2;
        const d = Math.abs(cardCenter - center);
        if (d < bestDist) { bestDist = d; bestIdx = i; }
      });
      if (bestIdx !== state.cardIdx) syncActiveCardUI(bestIdx);
    }, 60);
  }, { passive: true });

  // 酒店4图实景轮播控制器（支持点分类胶囊、点箭头、手指横滑同步）
  function syncGalleryUI(hero, idx) {
    const count = Number(hero.dataset.galCount || 4);
    const safeIdx = ((idx % count) + count) % count;
    hero.dataset.galIdx = String(safeIdx);
    hero.querySelectorAll('.hs-gal-pill').forEach((p, i) => p.classList.toggle('active', i === safeIdx));
    const counter = hero.querySelector('.hs-gal-counter');
    if (counter) counter.textContent = `${safeIdx + 1}/${count}`;
  }

  function gotoGallerySlide(hero, idx) {
    const track = hero.querySelector('.hs-gal-track');
    if (!track) return;
    const count = Number(hero.dataset.galCount || 4);
    const safeIdx = ((idx % count) + count) % count;
    track.scrollTo({ left: safeIdx * track.clientWidth, behavior: 'smooth' });
    syncGalleryUI(hero, safeIdx);
  }

  function bindGalleryContainer(container) {
    container.addEventListener('click', e => {
      const pill = e.target.closest('[data-gal-goto]');
      if (pill) {
        const hero = pill.closest('.hs-hero');
        if (hero) gotoGallerySlide(hero, Number(pill.dataset.galGoto));
        return;
      }
      const stepBtn = e.target.closest('[data-gal-step]');
      if (stepBtn) {
        const hero = stepBtn.closest('.hs-hero');
        if (hero) {
          const cur = Number(hero.dataset.galIdx || 0);
          gotoGallerySlide(hero, cur + Number(stepBtn.dataset.galStep));
        }
      }
    });

    // 捕获每个轮播条的横向滑动结束并更新胶囊与计数器
    container.addEventListener('scroll', e => {
      const track = e.target;
      if (!track || !track.classList || !track.classList.contains('hs-gal-track')) return;
      clearTimeout(track._galTimer);
      track._galTimer = setTimeout(() => {
        const hero = track.closest('.hs-hero');
        if (!hero || !track.clientWidth) return;
        const idx = Math.round(track.scrollLeft / track.clientWidth);
        syncGalleryUI(hero, idx);
      }, 65);
    }, true);
  }

  bindGalleryContainer(els.cardsTrack);
  bindGalleryContainer(els.fsStage);

  // 微信弱网图片加载容灾：若 github.io 偶发丢包超时，自动切换 jsDelivr 全球高速镜像重试
  const CDN_MIRRORS = [
    'https://fastly.jsdelivr.net/gh/xuzhirong579-source/gba-2027-guide@main/',
    'https://gcore.jsdelivr.net/gh/xuzhirong579-source/gba-2027-guide@main/'
  ];
  document.addEventListener('error', e => {
    const img = e.target;
    if (!img || img.tagName !== 'IMG') return;
    const rawAttr = img.dataset.origSrc || img.getAttribute('src') || '';
    if (!rawAttr.startsWith('./images/')) return;
    img.dataset.origSrc = rawAttr;
    const step = Number(img.dataset.retry || 0);
    if (step < CDN_MIRRORS.length) {
      img.dataset.retry = String(step + 1);
      img.src = CDN_MIRRORS[step] + rawAttr.replace(/^\.\//, '');
    }
  }, true);

  // 点击复制门牌/店名 & 全屏纯享视图
  els.cardsTrack.addEventListener('click', e => {
    if (e.target.closest('[data-gal-goto]') || e.target.closest('[data-gal-step]')) return;
    const expandBtn = e.target.closest('[data-expand]');
    if (expandBtn) {
      const card = expandBtn.closest('.poster-card');
      if (card) {
        const cloned = card.cloneNode(true);
        const origHero = card.querySelector('.hs-hero');
        els.fsStage.innerHTML = '';
        els.fsStage.appendChild(cloned);
        els.fsOverlay.hidden = false;
        document.body.style.overflow = 'hidden';
        if (origHero) {
          const curIdx = Number(origHero.dataset.galIdx || 0);
          const clonedHero = cloned.querySelector('.hs-hero');
          if (clonedHero) setTimeout(() => gotoGallerySlide(clonedHero, curIdx), 30);
        }
      }
      return;
    }
    const copyEl = e.target.closest('[data-copy]');
    if (copyEl) copyText(copyEl.dataset.copy);
  });

  els.btnCloseFs.addEventListener('click', () => {
    els.fsOverlay.hidden = true;
    els.fsStage.innerHTML = '';
    document.body.style.overflow = '';
  });

  // 滑卡 / 长图模式切换
  els.btnViewToggle.addEventListener('click', () => {
    state.view = state.view === 'carousel' ? 'stack' : 'carousel';
    document.body.setAttribute('data-view', state.view);
    els.viewToggleText.textContent = state.view === 'stack' ? '滑卡' : '长图';
    if (state.view === 'carousel') setTimeout(() => scrollToCard(state.cardIdx), 40);
  });

  // 路线横向对比抽屉 / 私汤滚动至决策矩阵
  els.btnCompare.addEventListener('click', () => {
    if (state.section === 'hotspring') {
      els.hsMatrixSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    renderCompare();
    els.compareModal.hidden = false;
    document.body.style.overflow = 'hidden';
  });

  function closeCompare() {
    els.compareModal.hidden = true;
    document.body.style.overflow = '';
  }

  els.btnCloseCompare.addEventListener('click', closeCompare);
  els.compareModal.addEventListener('click', e => {
    if (e.target === els.compareModal) closeCompare();
    const pick = e.target.closest('[data-pick-route]');
    if (pick) {
      renderRoute(pick.dataset.pickRoute, true);
      closeCompare();
    }
  });

  // 键盘左右翻卡支持
  window.addEventListener('keydown', e => {
    if (!els.fsOverlay.hidden && e.key === 'Escape') { els.btnCloseFs.click(); return; }
    if (!els.compareModal.hidden && e.key === 'Escape') { closeCompare(); return; }
    if (state.view === 'carousel') {
      if (e.key === 'ArrowRight') scrollToCard(Math.min(state.cardCount - 1, state.cardIdx + 1));
      if (e.key === 'ArrowLeft') scrollToCard(Math.max(0, state.cardIdx - 1));
    }
  });

  // 初始化读取 hash
  const hash = location.hash || '';
  if (/tab=hotspring/.test(hash)) {
    renderHotSpring(false, false);
  } else {
    const m = hash.match(/route=(r[1-4])/);
    renderRoute(m ? m[1] : 'r1', false);
  }
})();
