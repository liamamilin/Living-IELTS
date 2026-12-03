/* ==========================================================================
   Living IELTS · Academic Foundation — Main Controller
   3-Layer 10-Stage Architecture · Global Lexical Vault · Starred Playlist
   ========================================================================== */

(function () {
  const DATA = window.BOOK_DATA;
  const Toys = window.BookToys;
  const Audio = window.BookAudio;

  const STORAGE_KEY = 'living_ielts_studied_v1';
  const STAR_KEY = 'living_ielts_starred_v1';

  let studiedStages = new Set(loadJson(STORAGE_KEY, []));
  let starredItems = loadJson(STAR_KEY, []);
  let currentView = 'cover';
  let coverPaperFilter = 'All';
  let vaultQuery = '';
  let vaultCategory = 'All';

  const navEl = document.getElementById('growth-tree-nav');
  const canvasEl = document.getElementById('stage-canvas');
  const progressEl = document.getElementById('overall-progress');
  const toastEl = document.getElementById('toast');
  const starBadgeEl = document.getElementById('starred-count-badge');

  function loadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function saveJson(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch (_) {}
  }

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => toastEl.classList.remove('show'), 2800);
  }
  window.showBookToast = showToast;

  function syncStarBadge() {
    if (starBadgeEl) starBadgeEl.textContent = String(starredItems.length);
  }

  function isVaultStarred(phrase) {
    return starredItems.some((it) => it.phrase === phrase);
  }
  window.isVaultStarred = isVaultStarred;

  function toggleVaultStar(item) {
    const idx = starredItems.findIndex((it) => it.phrase === item.phrase);
    if (idx >= 0) {
      starredItems.splice(idx, 1);
      Audio.play('click');
      showToast('Removed from Starred Playlist (已移出收藏)');
    } else {
      starredItems.unshift({
        phrase: item.phrase,
        zh: item.zh || '',
        ex: item.ex || item.phrase,
        category: item.category || 'Academic Input'
      });
      Audio.play('success');
      showToast('⭐ Saved to Starred Playlist (已加入收藏连播)');
    }
    saveJson(STAR_KEY, starredItems);
    syncStarBadge();
  }
  window.toggleVaultStar = toggleVaultStar;

  /* ------------------------------------------------------------------------
     Build Unified Global Lexical Vault Index (200+ searchable expressions)
     ------------------------------------------------------------------------ */
  function buildVaultIndex() {
    const items = [];
    const seen = new Set();
    function addItem(entry) {
      const key = `${entry.category}|${entry.phrase.toLowerCase()}`;
      if (seen.has(key)) return;
      seen.add(key);
      items.push(entry);
    }
    DATA.stages.forEach((st) => {
      if (st.concepts) {
        st.concepts.forEach((c) => {
          c.shells.forEach((sh) => {
            addItem({ category: 'Paraphrase', stageId: st.id, phrase: sh.phrase, zh: `${c.label} · ${sh.reg}`, ex: sh.ex });
          });
        });
      }
      if (st.signposts) {
        st.signposts.forEach((sp) => {
          addItem({ category: 'Sound & Signposts', stageId: st.id, phrase: sp.cue, zh: sp.functionTag, ex: sp.ex });
        });
      }
      if (st.connectedSpeech) {
        st.connectedSpeech.forEach((cs) => {
          addItem({ category: 'Sound & Signposts', stageId: st.id, phrase: `${cs.written} (${cs.heardAs})`, zh: cs.rule, ex: cs.ex });
        });
      }
      if (st.referenceChains) {
        st.referenceChains.forEach((rc) => {
          addItem({ category: 'Hedging & Logic', stageId: st.id, phrase: rc.anchor, zh: rc.title, ex: `${rc.context} ${rc.anchor} ${rc.follow}` });
        });
      }
      if (st.wordFamilies) {
        st.wordFamilies.forEach((wf) => {
          wf.forms.forEach((fm) => {
            addItem({ category: 'Word Families', stageId: st.id, phrase: `${fm.word} (${fm.pos})`, zh: `${wf.root}`, ex: fm.ex });
          });
        });
      }
      if (st.registerUpgrades) {
        st.registerUpgrades.forEach((ru) => {
          addItem({ category: 'Word Families', stageId: st.id, phrase: ru.academic, zh: `Register upgrade from: ${ru.casual}`, ex: ru.ex });
        });
      }
      if (st.causalGears) {
        st.causalGears.forEach((cg) => {
          addItem({ category: 'Hedging & Logic', stageId: st.id, phrase: cg.gear, zh: cg.zh, ex: cg.ex });
        });
      }
      if (st.worlds) {
        st.worlds.forEach((w) => {
          w.collocations.forEach((col) => {
            addItem({ category: 'Topic Collocations', stageId: st.id, phrase: col.phrase, zh: `${w.name} · ${col.zh}`, ex: col.ex });
          });
        });
      }
      if (st.concessionBridges) {
        st.concessionBridges.forEach((cb) => {
          addItem({ category: 'Hedging & Logic', stageId: st.id, phrase: cb.pattern, zh: cb.zh, ex: cb.ex });
        });
      }
      if (st.spokenBuffers) {
        st.spokenBuffers.forEach((sb) => {
          addItem({ category: 'Spoken Buffers', stageId: st.id, phrase: sb.phrase, zh: sb.useCase, ex: sb.ex });
        });
      }
      if (st.intonationCues) {
        st.intonationCues.forEach((ic) => {
          addItem({ category: 'Spoken Buffers', stageId: st.id, phrase: ic.pattern, zh: ic.zh, ex: ic.ex });
        });
      }
      if (st.trends) {
        st.trends.forEach((tr) => {
          addItem({ category: 'Visual & Maps', stageId: st.id, phrase: tr.verbForm, zh: tr.label, ex: tr.ex });
        });
      }
      if (st.proportions) {
        st.proportions.forEach((pr) => {
          addItem({ category: 'Visual & Maps', stageId: st.id, phrase: pr.phrase, zh: pr.tag, ex: pr.ex });
        });
      }
      if (st.mapMoves) {
        st.mapMoves.forEach((mm) => {
          addItem({ category: 'Visual & Maps', stageId: st.id, phrase: mm.move, zh: mm.tag, ex: mm.ex });
        });
      }
      if (st.chunks) {
        st.chunks.forEach((ch) => {
          addItem({ category: 'Key Chunks', stageId: st.id, phrase: ch.en, zh: `${st.shortTitle} · ${ch.zh}`, ex: ch.en });
        });
      }
    });
    return items;
  }

  const VAULT_ITEMS = buildVaultIndex();

  /* ------------------------------------------------------------------------
     3-Layer Grouped Sidebar
     ------------------------------------------------------------------------ */
  function updateSidebar() {
    progressEl.textContent = `${studiedStages.size} / ${DATA.stages.length} Studied`;
    let lastLayer = '';
    navEl.innerHTML = DATA.stages
      .map((st, idx) => {
        const isDone = studiedStages.has(st.id);
        const isActive = currentView === st.id;
        let headerHtml = '';
        if (st.layer && st.layer !== lastLayer) {
          lastLayer = st.layer;
          headerHtml = `<div class="layer-divider">${st.layer}</div>`;
        }
        return `${headerHtml}
          <button class="tree-node ${isActive ? 'active' : ''} ${isDone ? 'done' : ''}" data-stage="${st.id}">
            <span class="node-dot">${isDone ? '✓' : idx}</span>
            <div class="node-meta">
              <div class="node-kicker">${st.kicker}</div>
              <div class="node-title">${st.shortTitle}</div>
            </div>
          </button>
        `;
      })
      .join('');

    navEl.querySelectorAll('[data-stage]').forEach((btn) => {
      btn.addEventListener('click', () => { Audio.play('click'); navigate(btn.dataset.stage); });
    });
  }

  function scrollToReading() {
    const rd = document.getElementById('active-reading-mount');
    if (rd) {
      rd.scrollIntoView({ behavior: 'smooth', block: 'start' });
      showToast('📖 Tap any sentence or launch 🗣️ Shadow Mode below.');
    }
  }

  function toggleStageStudied(stageId) {
    if (studiedStages.has(stageId)) {
      studiedStages.delete(stageId);
      Audio.play('click');
      showToast('Unmarked stage (已取消精读标记)');
    } else {
      studiedStages.add(stageId);
      Audio.play('success');
      showToast('🦉 Stage marked as studied! (本阶基本功已标记精读)');
    }
    saveJson(STORAGE_KEY, [...studiedStages]);
    updateSidebar();
  }

  /* ------------------------------------------------------------------------
     COVER VIEW (3-Layer Architecture Map + Paper Filter)
     ------------------------------------------------------------------------ */
  function renderCover() {
    const filters = ['All', 'Listening', 'Reading', 'Writing', 'Speaking'];
    const filteredStages =
      coverPaperFilter === 'All'
        ? DATA.stages
        : DATA.stages.filter((s) => Array.isArray(s.papers) && s.papers.includes(coverPaperFilter));

    canvasEl.innerHTML = `
      <section class="hero-card">
        <span class="stage-eyebrow">🦉 3-Layer · 10-Stage Academic Input · Zero Tests</span>
        <h2 class="stage-title">Build Your Complete IELTS Academic Muscle — Before Touching Mock Exams</h2>
        <p class="stage-subtitle">${DATA.meta.seedSummary}</p>

        <div style="display:flex;gap:10px;margin-top:20px;flex-wrap:wrap;">
          <button class="btn-primary" id="cover-start-seed">🦉 Start Stage 0: Paraphrase DNA</button>
          <button class="btn-accent" id="cover-open-vault">🔍 Open Global Lexical Vault (${VAULT_ITEMS.length} 语料)</button>
          <button class="btn-secondary" id="cover-open-starred">⭐ Starred Playlist (${starredItems.length})</button>
        </div>

        ${
          window.COGNITIVE_LAYER && window.COGNITIVE_LAYER.bottlenecks
            ? `<div class="bottleneck-box">
                <div class="bottleneck-kicker">🧭 Adaptive Cognitive Entry · Start Where You Actually Get Stuck (按认知卡点直达，不必机械从头学)</div>
                <div class="bottleneck-grid">
                  ${window.COGNITIVE_LAYER.bottlenecks
                    .map(
                      (b) => `<button class="bottleneck-btn" data-jump="${b.stageId}">
                        <span class="bottleneck-symptom">${b.symptom}</span>
                        <span class="bottleneck-target">Jump to ${b.targetLabel} →</span>
                      </button>`
                    )
                    .join('')}
                </div>
              </div>`
            : ''
        }

        <div class="paper-filter-bar">
          <span style="font-size:12px;font-weight:800;color:var(--ink-secondary);">Filter by IELTS Paper (按四科定位):</span>
          ${filters
            .map(
              (f) => `<button class="filter-pill ${coverPaperFilter === f ? 'active' : ''}" data-pfilter="${f}">
                ${f === 'All' ? '🌐 All 10 Stages' : f === 'Listening' ? '🎧 Listening' : f === 'Reading' ? '📖 Reading' : f === 'Writing' ? '✍️ Writing' : '🎙️ Speaking'}
              </button>`
            )
            .join('')}
        </div>

        <div class="cover-grid">
          ${filteredStages
            .map((st) => {
              const idx = DATA.stages.findIndex((x) => x.id === st.id);
              const done = studiedStages.has(st.id);
              return `
                <button class="cover-stage-card" data-jump="${st.id}">
                  <div style="display:flex;justify-content:space-between;align-items:center;">
                    <span style="font-size:11px;font-weight:800;color:var(--accent-teal);">${st.kicker}</span>
                    <span style="font-size:12px;">${done ? '✅' : `0${idx}`}</span>
                  </div>
                  <div style="font-size:15px;font-weight:800;">${st.shortTitle}</div>
                  <div style="font-size:12px;color:var(--ink-secondary);">${st.toyName}</div>
                  ${
                    st.papers
                      ? `<div class="paper-tag-row">${st.papers.map((p) => `<span class="paper-badge">${p}</span>`).join('')}</div>`
                      : ''
                  }
                </button>
              `;
            })
            .join('')}
        </div>

        <div class="vol-bridge-card">
          <div>
            <div class="vol-bridge-kicker">🌱 Living English Series · Companion Books</div>
            <div class="vol-bridge-title">Looking for core grammar foundations or C1–C2 rhetoric?</div>
            <div class="vol-bridge-desc">Pair this 10-stage IELTS Academic input workbench with Vol. I (A1–B2) &amp; Vol. II (C1–C2)</div>
          </div>
          <div class="series-links">
            <a class="btn-series-link" href="../Living-English-A-B2/" target="_blank" rel="noopener noreferrer">🌱 Vol. I (A1–B2)</a>
            <a class="btn-series-link" href="../Living-English-C12/" target="_blank" rel="noopener noreferrer">🧭 Vol. II (C1–C2)</a>
          </div>
        </div>
      </section>
    `;

    canvasEl.querySelector('#cover-start-seed').addEventListener('click', () => { Audio.play('click'); navigate('seed'); });
    canvasEl.querySelector('#cover-open-vault').addEventListener('click', () => { Audio.play('click'); navigate('vault'); });
    canvasEl.querySelector('#cover-open-starred').addEventListener('click', () => { Audio.play('click'); navigate('starred'); });
    canvasEl.querySelectorAll('[data-pfilter]').forEach((btn) =>
      btn.addEventListener('click', () => { coverPaperFilter = btn.dataset.pfilter; Audio.play('click'); renderCover(); })
    );
    canvasEl.querySelectorAll('[data-jump]').forEach((btn) =>
      btn.addEventListener('click', () => { Audio.play('click'); navigate(btn.dataset.jump); })
    );
  }

  /* ------------------------------------------------------------------------
     GLOBAL LEXICAL VAULT (Instant Search Across All 10 Stages)
     ------------------------------------------------------------------------ */
  function renderVault() {
    const categories = ['All', 'Paraphrase', 'Sound & Signposts', 'Word Families', 'Hedging & Logic', 'Topic Collocations', 'Spoken Buffers', 'Visual & Maps', 'Key Chunks'];

    canvasEl.innerHTML = `
      <section class="hero-card">
        <span class="stage-eyebrow">🔍 Global Lexical Vault · ${VAULT_ITEMS.length} Living Academic Inputs</span>
        <h2 class="stage-title">Instant Expression &amp; Collocation Vault (全书语料瞬时检索库)</h2>
        <p class="stage-subtitle">Search any English keyword or Chinese meaning across all 10 stages. Tap 🔊 to listen or ⭐ to build your personal shadow-reading playlist.</p>

        <div class="vault-search-row">
          <input type="text" id="vault-search-input" class="vault-search-input" value="${vaultQuery.replace(/"/g, '&quot;')}" placeholder="Search e.g. emission, plateau, offset, 拥堵, 让步…" autocomplete="off" />
          <button class="btn-secondary" id="vault-clear-btn">Clear</button>
        </div>

        <div id="vault-cat-bar" style="display:flex;gap:6px;flex-wrap:wrap;">
          ${categories
            .map((cat) => `<button class="filter-pill ${vaultCategory === cat ? 'active' : ''}" data-vcat="${cat}">${cat}</button>`)
            .join('')}
        </div>

        <div id="vault-count" style="margin-top:14px;font-size:13px;font-weight:700;color:var(--ink-secondary);"></div>
        <div id="vault-results-wrap"></div>
      </section>
    `;

    const inputEl = canvasEl.querySelector('#vault-search-input');
    const countEl = canvasEl.querySelector('#vault-count');
    const resultsWrap = canvasEl.querySelector('#vault-results-wrap');

    function updateVaultList() {
      const q = vaultQuery.trim().toLowerCase();
      const matched = VAULT_ITEMS.filter((it) => {
        if (vaultCategory !== 'All' && it.category !== vaultCategory) return false;
        if (!q) return true;
        return (
          it.phrase.toLowerCase().includes(q) ||
          it.zh.toLowerCase().includes(q) ||
          it.ex.toLowerCase().includes(q)
        );
      });

      countEl.textContent = `Showing ${matched.length} / ${VAULT_ITEMS.length} entries`;
      const visibleSlice = matched.slice(0, 60);

      resultsWrap.innerHTML = `
        <div class="vault-list">
          ${visibleSlice
            .map((it, i) => {
              const starred = isVaultStarred(it.phrase);
              return `<div class="vault-item">
                <div class="vault-item-top">
                  <span class="vault-cat">${it.category}</span>
                  <button class="star-mini-btn ${starred ? 'starred' : ''}" data-vstar="${i}" title="Toggle Star">${starred ? '⭐' : '☆'}</button>
                </div>
                <div class="vault-phrase">${it.phrase}</div>
                <div class="vault-zh">${it.zh}</div>
                <div class="vault-ex">“${it.ex}”</div>
                <div class="vault-actions">
                  <button class="btn-ghost" style="padding:5px 10px;font-size:12px;" data-vspeak="${i}">🔊 Listen</button>
                  <button class="btn-secondary" style="padding:5px 10px;font-size:12px;" data-vjump="${it.stageId}">Open Stage →</button>
                </div>
              </div>`;
            })
            .join('')}
        </div>
        ${matched.length > 60 ? `<div style="margin-top:14px;font-size:13px;color:var(--ink-muted);text-align:center;">Showing first 60 matches — type a keyword or select a category to narrow down.</div>` : ''}
      `;

      resultsWrap.querySelectorAll('[data-vspeak]').forEach((b) =>
        b.addEventListener('click', () => {
          const it = visibleSlice[Number(b.dataset.vspeak)];
          if (it && !Audio.speak(it.ex)) showToast('🔇 Speech muted or unavailable');
        })
      );
      resultsWrap.querySelectorAll('[data-vstar]').forEach((b) =>
        b.addEventListener('click', () => {
          const it = visibleSlice[Number(b.dataset.vstar)];
          if (it) { toggleVaultStar(it); updateVaultList(); }
        })
      );
      resultsWrap.querySelectorAll('[data-vjump]').forEach((b) =>
        b.addEventListener('click', () => { Audio.play('click'); navigate(b.dataset.vjump); })
      );
    }

    if (inputEl) {
      inputEl.addEventListener('input', () => {
        vaultQuery = inputEl.value;
        updateVaultList();
      });
    }
    canvasEl.querySelector('#vault-clear-btn').addEventListener('click', () => {
      vaultQuery = '';
      vaultCategory = 'All';
      if (inputEl) inputEl.value = '';
      canvasEl.querySelectorAll('[data-vcat]').forEach((b) => b.classList.toggle('active', b.dataset.vcat === 'All'));
      updateVaultList();
    });
    canvasEl.querySelectorAll('[data-vcat]').forEach((b) =>
      b.addEventListener('click', () => {
        vaultCategory = b.dataset.vcat;
        canvasEl.querySelectorAll('[data-vcat]').forEach((x) => x.classList.toggle('active', x.dataset.vcat === vaultCategory));
        Audio.play('click');
        updateVaultList();
      })
    );

    updateVaultList();
  }

  /* ------------------------------------------------------------------------
     STARRED PLAYLIST VIEW (Personal Shadow-Reading Queue)
     ------------------------------------------------------------------------ */
  function renderStarred() {
    canvasEl.innerHTML = `
      <section class="hero-card">
        <span class="stage-eyebrow">⭐ Personal Input Notebook · ${starredItems.length} Saved</span>
        <h2 class="stage-title">Starred Expression Playlist (个人收藏与连播跟读)</h2>
        <p class="stage-subtitle">Star any collocation, chunk, or expression across the book or Vault, then hit Shadow-Play to absorb them hands-free.</p>

        <div style="display:flex;gap:10px;margin-top:16px;flex-wrap:wrap;">
          <button class="btn-primary" id="star-play-all" ${starredItems.length ? '' : 'disabled style="opacity:0.45;"'}>🗣️ Shadow-Play All (${starredItems.length} 句连播)</button>
          <button class="btn-ghost" id="star-stop-all">⏹ Stop</button>
          <button class="btn-secondary" id="star-go-vault">🔍 Browse Vault to Add More</button>
        </div>

        ${
          starredItems.length === 0
            ? `<div class="toy-feedback show info" style="margin-top:18px;">
                No starred items yet — tap ☆ on any card in <strong>Stage 6 Topic Worlds</strong>, <strong>Key Chunks</strong>, or the <strong>Global Lexical Vault</strong>!
              </div>`
            : `<div class="vault-list">
                ${starredItems
                  .map(
                    (it, i) => `<div class="vault-item">
                      <div class="vault-item-top">
                        <span class="vault-cat">${it.category}</span>
                        <button class="star-mini-btn starred" data-unstar="${i}" title="Remove">⭐</button>
                      </div>
                      <div class="vault-phrase">${it.phrase}</div>
                      <div class="vault-zh">${it.zh}</div>
                      <div class="vault-ex">“${it.ex}”</div>
                      <div class="vault-actions">
                        <button class="btn-ghost" style="padding:5px 10px;font-size:12px;" data-sspeak="${i}">🔊 Listen</button>
                      </div>
                    </div>`
                  )
                  .join('')}
              </div>`
        }
      </section>
    `;

    canvasEl.querySelector('#star-play-all').addEventListener('click', () => {
      if (!starredItems.length) return;
      showToast('🗣️ Playing starred playlist with 2s shadow pauses…');
      Audio.speakQueue(starredItems.map((it) => it.ex), { pauseMs: 2000 });
    });
    canvasEl.querySelector('#star-stop-all').addEventListener('click', () => Audio.stop());
    canvasEl.querySelector('#star-go-vault').addEventListener('click', () => { Audio.play('click'); navigate('vault'); });
    canvasEl.querySelectorAll('[data-sspeak]').forEach((b) =>
      b.addEventListener('click', () => {
        const it = starredItems[Number(b.dataset.sspeak)];
        if (it && !Audio.speak(it.ex)) showToast('🔇 Speech muted or unavailable');
      })
    );
    canvasEl.querySelectorAll('[data-unstar]').forEach((b) =>
      b.addEventListener('click', () => {
        const it = starredItems[Number(b.dataset.unstar)];
        if (it) { toggleVaultStar(it); renderStarred(); }
      })
    );
  }

  /* ------------------------------------------------------------------------
     STAGE VIEW (10 Organic Pillars + Starred Key Chunks)
     ------------------------------------------------------------------------ */
  function renderStage(stageId) {
    const idx = DATA.stages.findIndex((s) => s.id === stageId);
    const stage = DATA.stages[idx];
    const prevStage = idx > 0 ? DATA.stages[idx - 1] : null;
    const nextStage = idx < DATA.stages.length - 1 ? DATA.stages[idx + 1] : null;

    const cog = window.COGNITIVE_LAYER && window.COGNITIVE_LAYER.stages ? window.COGNITIVE_LAYER.stages[stage.id] : null;

    canvasEl.innerHTML = `
      <section class="hero-card">
        <div class="hero-badges-row">
          <span class="stage-eyebrow">${stage.kicker} · ${stage.levelTag}</span>
          ${cog ? `<span class="cog-nature-pill cog-${cog.nature}">${cog.natureLabel}</span>` : ''}
        </div>
        <h2 class="stage-title">${stage.title}</h2>
        <p class="stage-subtitle">${stage.subtitle}</p>
        ${cog ? `<div class="cog-nature-note"><strong>🧠 Cognitive Guide (认知属性):</strong> ${cog.natureNote}</div>` : ''}
        <div class="tension-box">
          <div class="tension-label">⚡ ${stage.tensionLabel}</div>
          <div class="tension-text">${stage.tensionText}</div>
        </div>
      </section>

      <section class="toy-card" id="active-toy-mount"></section>
      <section class="toy-card" id="active-reading-mount"></section>

      ${
        stage.chunks && stage.chunks.length
          ? `<section class="chunks-card">
              <div class="card-kicker" style="color:var(--accent-teal);">🔊 Tap to Speak or ⭐ to Save · Stage Key Chunks (本阶高频词块输入)</div>
              <div class="chunks-grid">
                ${stage.chunks
                  .map((c, i) => {
                    const st = isVaultStarred(c.en);
                    return `<div class="chunk-btn" data-chunk="${i}" style="cursor:pointer;">
                      <span class="chunk-en">
                        <span>${c.en}</span>
                        <span style="display:inline-flex;align-items:center;gap:6px;">
                          <button class="star-mini-btn ${st ? 'starred' : ''}" data-star-chunk="${i}" title="Save to Starred Playlist">${st ? '⭐' : '☆'}</button>
                          <span>🔊</span>
                        </span>
                      </span>
                      <span class="chunk-zh">${c.zh}</span>
                    </div>`;
                  })
                  .join('')}
              </div>
            </section>`
          : ''
      }

      ${
        cog
          ? `<section class="counterexample-card">
              <div class="ce-header-row">
                <div class="card-kicker" style="margin-bottom:0;">⚠️ Counterexample &amp; Scope · Pause &amp; Compare (反例与成立边界 · 先对比再揭晓)</div>
                <div style="display:flex;gap:6px;">
                  <button class="ce-speak-mini" id="ce-speak-wrong">🔊 Hear ❌</button>
                  <button class="ce-speak-mini" id="ce-speak-right">🔊 Hear ✅</button>
                </div>
              </div>
              <div class="ce-compare">
                <div class="ce-wrong"><span class="ce-tag">❌ Looks Right, Fails (失效反例)</span>${cog.wrongExample}</div>
                <div class="ce-right"><span class="ce-tag">✅ Calibrated (机制校准)</span>${cog.rightExample}</div>
              </div>
              <button class="ce-reveal-btn" id="ce-reveal-toggle">🔍 Pause 3 seconds: spot the difference, then tap to reveal why it fails (先直觉判断差异，点击揭晓失效原因与成立边界)</button>
              <div id="ce-details-box" style="display:none;margin-top:10px;">
                <p class="ce-why"><strong>Why it fails (失效原因):</strong> ${cog.whyFails}</p>
                <div class="ce-scope"><strong>📐 Validity Scope (成立条件):</strong> ${cog.scopeRule}</div>
              </div>
            </section>`
          : ''
      }

      <section class="two-col-cards">
        <div class="insight-card">
          <div class="card-kicker">💡 2-Minute Takeaway (一句话悟透)</div>
          <h3>${stage.insightTitle}</h3>
          <p>${stage.insightBody}</p>
          <div class="module-pills">
            ${stage.modules.map((m) => `<span class="module-pill">${m}</span>`).join('')}
          </div>
        </div>
        <div class="boundary-card">
          <div class="card-kicker">🦉 ${stage.boundaryTitle}</div>
          <h3>Input Loop Complete (本阶输入闭环)</h3>
          <p>${stage.boundaryBody}</p>
        </div>
      </section>

      <nav class="stage-footer-nav">
        ${
          prevStage
            ? `<button class="btn-secondary" id="nav-prev">← Prev: ${prevStage.shortTitle}</button>`
            : `<button class="btn-secondary" id="nav-home">← Input Map (返回总览)</button>`
        }
        ${
          nextStage
            ? `<button class="btn-primary" id="nav-next">Next Pillar: ${nextStage.shortTitle} →</button>`
            : `<button class="btn-primary" id="nav-vault-end">🔍 Explore Global Lexical Vault →</button>`
        }
      </nav>
    `;

    const toyMount = canvasEl.querySelector('#active-toy-mount');
    switch (stage.toyType) {
      case 'paraphrase_prism':
        Toys.renderParaphrasePrismToy(toyMount, stage, scrollToReading);
        break;
      case 'chunk_signpost':
        Toys.renderChunkSignpostToy(toyMount, stage, scrollToReading);
        break;
      case 'sentence_scalpel':
        Toys.renderSentenceScalpelToy(toyMount, stage, scrollToReading);
        break;
      case 'paragraph_radar':
        Toys.renderParagraphRadarToy(toyMount, stage, scrollToReading);
        break;
      case 'word_register':
        Toys.renderWordRegisterToy(toyMount, stage, scrollToReading);
        break;
      case 'logic_hedging':
        Toys.renderLogicHedgingToy(toyMount, stage, scrollToReading);
        break;
      case 'topic_atlas':
        Toys.renderTopicAtlasToy(toyMount, stage, scrollToReading);
        break;
      case 'multi_lens':
        Toys.renderMultiLensToy(toyMount, stage, scrollToReading);
        break;
      case 'speaking_flow':
        Toys.renderSpeakingFlowToy(toyMount, stage, scrollToReading);
        break;
      case 'trend_process':
        Toys.renderTrendProcessToy(toyMount, stage, scrollToReading);
        break;
    }

    const readingMount = canvasEl.querySelector('#active-reading-mount');
    if (readingMount && Toys.renderMicroReading) {
      Toys.renderMicroReading(
        readingMount,
        stage,
        () => studiedStages.has(stage.id),
        toggleStageStudied
      );
    }

    canvasEl.querySelectorAll('[data-star-chunk]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const chunk = stage.chunks[Number(btn.dataset.starChunk)];
        if (chunk) {
          toggleVaultStar({ phrase: chunk.en, zh: chunk.zh, ex: chunk.en, category: stage.shortTitle });
          btn.classList.toggle('starred', isVaultStarred(chunk.en));
          btn.textContent = isVaultStarred(chunk.en) ? '⭐' : '☆';
        }
      });
    });

    canvasEl.querySelectorAll('[data-chunk]').forEach((card) => {
      card.addEventListener('click', () => {
        const chunk = stage.chunks[Number(card.dataset.chunk)];
        if (chunk) {
          Audio.play('click');
          if (!Audio.speak(chunk.en)) showToast('🔇 Speech muted or unavailable');
        }
      });
    });

    const ceToggle = canvasEl.querySelector('#ce-reveal-toggle');
    const ceDetails = canvasEl.querySelector('#ce-details-box');
    if (ceToggle && ceDetails) {
      ceToggle.addEventListener('click', () => {
        const open = ceDetails.style.display === 'none';
        ceDetails.style.display = open ? 'block' : 'none';
        ceToggle.textContent = open
          ? '🙈 Hide Calibration Note (收起解析)'
          : '🔍 Pause 3 seconds: spot the difference, then tap to reveal why it fails (先直觉判断差异，点击揭晓失效原因与成立边界)';
        Audio.play('scan');
      });
    }
    const ceSpkW = canvasEl.querySelector('#ce-speak-wrong');
    if (ceSpkW && cog) ceSpkW.addEventListener('click', () => Audio.speak(cog.wrongExample));
    const ceSpkR = canvasEl.querySelector('#ce-speak-right');
    if (ceSpkR && cog) ceSpkR.addEventListener('click', () => Audio.speak(cog.rightExample));

    const prevBtn = canvasEl.querySelector('#nav-prev');
    if (prevBtn) prevBtn.addEventListener('click', () => navigate(prevStage.id));
    const homeBtn = canvasEl.querySelector('#nav-home');
    if (homeBtn) homeBtn.addEventListener('click', () => navigate('cover'));
    const nextBtn = canvasEl.querySelector('#nav-next');
    if (nextBtn) nextBtn.addEventListener('click', () => navigate(nextStage.id));
    const vaultEndBtn = canvasEl.querySelector('#nav-vault-end');
    if (vaultEndBtn) vaultEndBtn.addEventListener('click', () => navigate('vault'));
  }

  function isValidView(target) {
    return target === 'cover' || target === 'vault' || target === 'starred' || DATA.stages.some((s) => s.id === target);
  }

  function navigate(target, opts) {
    const safeTarget = isValidView(target) ? target : 'cover';
    if (Audio && typeof Audio.stop === 'function') Audio.stop();
    currentView = safeTarget;
    if (!opts || !opts.fromHash) {
      const nextHash = `#${safeTarget}`;
      if (window.location.hash !== nextHash) {
        try { window.history.replaceState(null, '', nextHash); } catch (_) { window.location.hash = nextHash; }
      }
    }
    updateSidebar();
    window.scrollTo({ top: 0, behavior: 'smooth' });

    if (safeTarget === 'cover') renderCover();
    else if (safeTarget === 'vault') renderVault();
    else if (safeTarget === 'starred') renderStarred();
    else renderStage(safeTarget);
  }

  function syncSpeedButton() {
    const btn = document.getElementById('btn-speed-toggle');
    const icon = document.getElementById('speed-icon');
    const label = document.getElementById('speed-label');
    if (!btn || !Audio || typeof Audio.isSlow !== 'function') return;
    const slow = Audio.isSlow();
    btn.classList.toggle('active-slow', slow);
    if (icon) icon.textContent = slow ? '🐢' : '🎙️';
    if (label) label.textContent = slow ? '0.75×' : '1.0×';
  }

  function syncAccentButton() {
    const label = document.getElementById('accent-label');
    if (!label || !Audio || typeof Audio.getAccent !== 'function') return;
    label.textContent = Audio.getAccent() === 'en-GB' ? '🇬🇧 UK' : '🇺🇸 US';
  }

  document.getElementById('brand-home').addEventListener('click', () => { Audio.play('click'); navigate('cover'); });
  document.getElementById('btn-open-vault').addEventListener('click', () => { Audio.play('click'); navigate('vault'); });
  document.getElementById('sidebar-vault-btn').addEventListener('click', () => { Audio.play('click'); navigate('vault'); });
  document.getElementById('btn-open-starred').addEventListener('click', () => { Audio.play('click'); navigate('starred'); });

  const accentBtn = document.getElementById('btn-accent-toggle');
  if (accentBtn) {
    accentBtn.addEventListener('click', () => {
      const next = Audio.toggleAccent();
      syncAccentButton();
      showToast(next === 'en-GB' ? '🇬🇧 British Accent (英音精听已开启)' : '🇺🇸 American Accent (美音精听已开启)');
    });
  }

  const speedBtn = document.getElementById('btn-speed-toggle');
  if (speedBtn) {
    speedBtn.addEventListener('click', () => {
      const slow = Audio.toggleSlow();
      syncSpeedButton();
      showToast(slow ? '🐢 Slow Speech 0.75× (慢速精听已开启)' : '🎙️ Normal Speech 1.0× (常速朗读已恢复)');
    });
  }

  document.getElementById('btn-sound-toggle').addEventListener('click', () => {
    const enabled = Audio.toggle();
    document.getElementById('sound-icon').textContent = enabled ? '🔊' : '🔇';
    showToast(enabled ? 'Sound & Speech On (音效与朗读已开启)' : 'Muted (已静音)');
  });

  const resetBtn = document.getElementById('btn-reset-progress');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      if (!window.confirm('Reset all studied stage markers? (确定清空所有精读标记吗？收藏夹会保留)')) return;
      studiedStages = new Set();
      try { localStorage.removeItem(STORAGE_KEY); } catch (_) {}
      Audio.play('click');
      updateSidebar();
      navigate(currentView, { fromHash: true });
      showToast('↺ Studied progress reset (精读记录已重置)');
    });
  }

  window.addEventListener('hashchange', () => {
    const hashTarget = window.location.hash.replace(/^#/, '');
    if (isValidView(hashTarget) && hashTarget !== currentView) {
      navigate(hashTarget, { fromHash: true });
    }
  });

  syncStarBadge();
  syncAccentButton();
  syncSpeedButton();
  updateSidebar();
  const initialHash = window.location.hash.replace(/^#/, '');
  navigate(isValidView(initialHash) ? initialHash : 'cover', { fromHash: !initialHash });
})();
