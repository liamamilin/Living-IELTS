/* ==========================================================================
   Living IELTS · Academic Foundation — 10-Stage Pure Input Toy Engines
   Includes Shadow-Reading Queue Player (2.4s pause + active-line highlight)
   ========================================================================== */

window.BookToys = (function () {
  const Audio = window.BookAudio;

  function speakSafe(text) {
    const ok = Audio.speak(text);
    if (!ok && typeof window.showBookToast === 'function') {
      window.showBookToast('🔇 Current browser has speech muted or unavailable (当前环境不支持或已静音语音朗读)');
    }
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function highlightLine(line, highlights) {
    let html = escapeHtml(line);
    if (!highlights || !highlights.length) return html;
    const sorted = [...highlights].sort((a, b) => b.length - a.length);
    sorted.forEach((phrase) => {
      const safe = escapeHtml(phrase).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const re = new RegExp(`(${safe})`, 'gi');
      html = html.replace(re, '<span class="hl-key">$1</span>');
    });
    return html;
  }

  /* ------------------------------------------------------------------------
     STAGE 0: Paraphrase Prism (同义转述棱镜)
     ------------------------------------------------------------------------ */
  function renderParaphrasePrismToy(container, stage, onJumpReading) {
    let cIdx = 0;

    function render() {
      const concept = stage.concepts[cIdx];
      container.innerHTML = `
        <div class="toy-header">
          <div class="toy-title-group">
            <span class="toy-pill">${stage.toyBadge}</span>
            <span class="toy-name">${stage.toyName}</span>
          </div>
          <span class="toy-level-indicator">Concept ${cIdx + 1} / ${stage.concepts.length}</span>
        </div>
        <div class="toy-body">
          <div class="toy-prompt">
            <span>Select 1 Core Concept to see its 3 Academic IELTS shells (点选核心概念，切换三栖外壳):</span>
          </div>
          <div class="chip-bank">
            ${stage.concepts
              .map((c, i) => `<button class="word-chip ${i === cIdx ? 'type-teal' : ''}" data-cidx="${i}">${c.label}</button>`)
              .join('')}
          </div>
          <div class="toy-feedback show info" style="margin-top:0;margin-bottom:14px;">
            💡 <strong>${concept.coreZh}</strong>
          </div>
          <div class="prism-grid">
            ${concept.shells
              .map((sh, i) => {
                const st = typeof window.isVaultStarred === 'function' && window.isVaultStarred(sh.phrase);
                return `<div class="prism-card" data-shell="${i}" style="cursor:pointer;" title="Tap to hear example sentence">
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">
                    <span class="prism-reg">${sh.reg}</span>
                    <button class="star-mini-btn ${st ? 'starred' : ''}" data-star-shell="${i}" title="Save to Starred Playlist">${st ? '⭐' : '☆'}</button>
                  </div>
                  <span class="prism-phrase"><span>${sh.phrase}</span><span>🔊</span></span>
                  <span class="prism-ex">“${sh.ex}”</span>
                </div>`;
              })
              .join('')}
          </div>
          <div class="toy-controls">
            <span class="toy-hint">Tap any card to hear it or ⭐ to save into your playlist</span>
            <button class="btn-primary" id="s0-go-read">📖 Read Academic Micro-Passage ↓</button>
          </div>
        </div>
      `;

      container.querySelectorAll('[data-cidx]').forEach((b) =>
        b.addEventListener('click', () => { cIdx = Number(b.dataset.cidx); Audio.play('click'); render(); })
      );
      container.querySelectorAll('[data-star-shell]').forEach((b) =>
        b.addEventListener('click', (e) => {
          e.stopPropagation();
          const sh = concept.shells[Number(b.dataset.starShell)];
          if (sh && typeof window.toggleVaultStar === 'function') {
            window.toggleVaultStar({ phrase: sh.phrase, zh: `${concept.label} · ${sh.reg}`, ex: sh.ex, category: 'Paraphrase' });
            render();
          }
        })
      );
      container.querySelectorAll('[data-shell]').forEach((b) =>
        b.addEventListener('click', () => {
          const sh = concept.shells[Number(b.dataset.shell)];
          if (sh) { Audio.play('click'); speakSafe(sh.ex); }
        })
      );
      container.querySelector('#s0-go-read').addEventListener('click', () => onJumpReading());
    }

    render();
  }

  /* ------------------------------------------------------------------------
     STAGE 1: Acoustic Chunk Slicer · Signposts · Connected Speech
     ------------------------------------------------------------------------ */
  function renderChunkSignpostToy(container, stage, onJumpReading) {
    let tab = 'chunks';
    let exIdx = 0;
    let sliced = true;
    let blindMode = false;

    function render() {
      const tabsHtml = `
        <div class="toy-tabs">
          <button class="toy-tab-btn ${tab === 'chunks' ? 'active' : ''}" data-tab="chunks">🎧 1. Breath-Chunk Slicer (意群切片)</button>
          <button class="toy-tab-btn ${tab === 'signposts' ? 'active' : ''}" data-tab="signposts">🚦 2. Lecture Signposts (讲座路标)</button>
          <button class="toy-tab-btn ${tab === 'linking' ? 'active' : ''}" data-tab="linking">🔗 3. Connected Speech (连读与弱读)</button>
        </div>
      `;

      let bodyHtml = '';

      if (tab === 'chunks') {
        const ex = stage.chunkExcerpts[exIdx];
        bodyHtml = `
          <div class="toy-prompt">
            <span>${ex.title}</span>
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              <button class="btn-ghost ${blindMode ? 'active-slow' : ''}" id="c-blind" style="padding:6px 11px;font-size:12px;">${blindMode ? '👁️ Reveal Text (揭晓原文)' : '🙈 Blind Listen (盲听遮罩)'}</button>
              <button class="btn-secondary" id="c-next" style="padding:6px 12px;font-size:12px;">Next Excerpt (${exIdx + 1}/${stage.chunkExcerpts.length}) →</button>
            </div>
          </div>
          <div class="seg-group" style="margin-bottom:14px;">
            <button class="seg-btn ${!sliced ? 'active' : ''}" data-slice="raw">📄 Flat Transcript (逐词平铺)</button>
            <button class="seg-btn ${sliced ? 'active' : ''}" data-slice="sliced">🌬️ Breath Chunks + Signposts (意群切片)</button>
          </div>
          <div class="theater-stage">
            <div class="live-sentence-display ${blindMode ? 'blind-blur' : ''}" id="c-transcript-box" style="font-size:18px;line-height:1.85;" title="${blindMode ? 'Tap to reveal transcript' : ''}">
              ${
                !sliced
                  ? escapeHtml(ex.raw)
                  : ex.chunks
                      .map((ch) =>
                        ch.role === 'signpost'
                          ? `<span class="signpost-hl">${escapeHtml(ch.text)}</span>`
                          : `<span class="chunk-slice">${escapeHtml(ch.text)}</span>`
                      )
                      .join(' ')
              }
            </div>
            <div style="margin-top:10px;font-size:13.5px;color:var(--ink-secondary);">${blindMode ? '👂 Blind Listen Active: press 🔊 Listen first, catch the signpost pivot by ear, then tap the blurred text to verify!' : `💡 ${ex.note}`}</div>
          </div>
          <div class="toy-controls">
            <button class="btn-ghost" id="c-speak">🔊 Listen Excerpt (听读切片)</button>
            <button class="btn-primary" id="c-go-sig">Explore Lecture Signposts (讲座路标) →</button>
          </div>
        `;
      } else if (tab === 'signposts') {
        bodyHtml = `
          <div class="toy-prompt">
            <span>Tap any verbal signpost to hear it in context and see what the lecturer is about to do next:</span>
          </div>
          <div class="prism-grid">
            ${stage.signposts
              .map(
                (sp, i) => `<button class="prism-card" data-sp="${i}">
                  <span class="prism-reg">${sp.functionTag}</span>
                  <span class="prism-phrase" style="font-size:15px;"><span>${sp.cue}</span><span>🔊</span></span>
                  <span class="prism-ex" style="color:var(--ink-primary);font-weight:600;">→ ${sp.whatNext}</span>
                  <span class="prism-ex">“${sp.ex}”</span>
                </button>`
              )
              .join('')}
          </div>
          <div class="toy-controls">
            <span class="toy-hint">Switch 🇬🇧 UK / 🇺🇸 US or 0.75× in the top bar anytime</span>
            <button class="btn-primary" id="c-go-link">Explore Connected Speech (连读与弱读) →</button>
          </div>
        `;
      } else {
        bodyHtml = `
          <div class="toy-prompt">
            <span>Tap any rule card to hear how adjacent words blend or shrink in real Academic speech:</span>
          </div>
          <div class="prism-grid">
            ${stage.connectedSpeech
              .map(
                (cs, i) => `<button class="prism-card" data-cs="${i}">
                  <span class="prism-reg">${cs.rule}</span>
                  <span class="prism-phrase" style="font-size:15px;"><span>${cs.written}</span><span>🔊</span></span>
                  <span class="prism-ex" style="font-family:var(--font-mono);color:var(--accent-indigo);font-weight:700;">👂 Heard as: ${cs.heardAs}</span>
                  <span class="prism-ex" style="color:var(--ink-primary);">“${cs.ex}”</span>
                  <span class="prism-ex">💡 ${cs.tip}</span>
                </button>`
              )
              .join('')}
          </div>
          <div class="toy-controls">
            <span class="toy-hint">Tip: Try 0.75× slow speech first, then switch back to 1.0× natural flow</span>
            <button class="btn-primary" id="s1-go-read">📖 Read Academic Micro-Passage ↓</button>
          </div>
        `;
      }

      container.innerHTML = `
        <div class="toy-header">
          <div class="toy-title-group">
            <span class="toy-pill">${stage.toyBadge}</span>
            <span class="toy-name">${stage.toyName}</span>
          </div>
        </div>
        ${tabsHtml}
        <div class="toy-body">${bodyHtml}</div>
      `;

      container.querySelectorAll('[data-tab]').forEach((b) =>
        b.addEventListener('click', () => { tab = b.dataset.tab; Audio.play('click'); render(); })
      );

      if (tab === 'chunks') {
        const ex = stage.chunkExcerpts[exIdx];
        container.querySelectorAll('[data-slice]').forEach((b) =>
          b.addEventListener('click', () => { sliced = b.dataset.slice === 'sliced'; Audio.play('click'); render(); })
        );
        container.querySelector('#c-blind').addEventListener('click', () => { blindMode = !blindMode; Audio.play('click'); render(); });
        const tBox = container.querySelector('#c-transcript-box');
        if (tBox && blindMode) tBox.addEventListener('click', () => { blindMode = false; Audio.play('scan'); render(); });
        container.querySelector('#c-next').addEventListener('click', () => { exIdx = (exIdx + 1) % stage.chunkExcerpts.length; Audio.play('click'); render(); });
        container.querySelector('#c-speak').addEventListener('click', () => speakSafe(ex.raw));
        container.querySelector('#c-go-sig').addEventListener('click', () => { tab = 'signposts'; Audio.play('click'); render(); });
      } else if (tab === 'signposts') {
        container.querySelectorAll('[data-sp]').forEach((b) =>
          b.addEventListener('click', () => { const sp = stage.signposts[Number(b.dataset.sp)]; if (sp) { Audio.play('click'); speakSafe(sp.ex); } })
        );
        container.querySelector('#c-go-link').addEventListener('click', () => { tab = 'linking'; Audio.play('click'); render(); });
      } else {
        container.querySelectorAll('[data-cs]').forEach((b) =>
          b.addEventListener('click', () => { const cs = stage.connectedSpeech[Number(b.dataset.cs)]; if (cs) { Audio.play('click'); speakSafe(cs.ex); } })
        );
        container.querySelector('#s1-go-read').addEventListener('click', () => onJumpReading());
      }
    }

    render();
  }

  /* ------------------------------------------------------------------------
     STAGE 2: Long-Sentence Scalpel (长难句剥洋葱)
     ------------------------------------------------------------------------ */
  function renderSentenceScalpelToy(container, stage, onJumpReading) {
    let sIdx = 0;
    let peeled = new Set();

    function render() {
      const sent = stage.sentences[sIdx];
      const modSegments = sent.segments.filter((seg) => seg.type !== 'core');
      const allPeeled = modSegments.every((_, i) => peeled.has(i));

      let modCounter = -1;
      const renderedHtml = sent.segments
        .map((seg) => {
          if (seg.type === 'core') return `<span class="scalpel-core">${escapeHtml(seg.text)}</span>`;
          modCounter += 1;
          if (peeled.has(modCounter)) return '';
          return `<span class="scalpel-mod">${escapeHtml(seg.text)}</span>`;
        })
        .filter(Boolean)
        .join(' ');

      let btnCounter = -1;
      const layerButtonsHtml = sent.segments
        .map((seg) => {
          if (seg.type === 'core') return '';
          btnCounter += 1;
          const idx = btnCounter;
          const isPeeled = peeled.has(idx);
          return `<button class="layer-toggle ${isPeeled ? 'peeled' : ''}" data-peel="${idx}">
            ${isPeeled ? '👁️ Restore' : '✂️ Peel'} ${seg.label}
          </button>`;
        })
        .join('');

      container.innerHTML = `
        <div class="toy-header">
          <div class="toy-title-group">
            <span class="toy-pill">${stage.toyBadge}</span>
            <span class="toy-name">${stage.toyName}</span>
          </div>
          <span class="toy-level-indicator">Sentence ${sIdx + 1} / ${stage.sentences.length}</span>
        </div>
        <div class="toy-body">
          <div class="toy-prompt">
            <span>${sent.topic}</span>
            <button class="btn-secondary" id="sc-next" style="padding:6px 12px;font-size:12px;">Next Sentence (${sIdx + 1}/${stage.sentences.length}) →</button>
          </div>
          <div class="scalpel-layers">
            ${layerButtonsHtml}
            <button class="btn-ghost" id="sc-toggle-all" style="padding:6px 12px;font-size:12px;">
              ${allPeeled ? '🔄 Restore All Modifiers (还原整句)' : '⚡ Expose Core Skeleton Only (一键只看主干)'}
            </button>
          </div>
          <div class="theater-stage">
            <div class="live-sentence-display" style="font-size:18.5px;line-height:1.85;">${renderedHtml}</div>
            <div style="margin-top:12px;font-size:13.5px;color:var(--ink-secondary);">
              🎯 <strong>Core Skeleton:</strong> ${sent.coreSummary}<br/>
              💡 ${sent.zh}
            </div>
          </div>
          <div class="toy-controls">
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button class="btn-ghost" id="sc-speak-full">🔊 Listen Full Sentence</button>
              <button class="btn-ghost" id="sc-speak-core">🔊 Listen Core Only</button>
            </div>
            <button class="btn-primary" id="s2-go-read">📖 Read Academic Micro-Passage ↓</button>
          </div>
        </div>
      `;

      container.querySelectorAll('[data-peel]').forEach((b) =>
        b.addEventListener('click', () => {
          const idx = Number(b.dataset.peel);
          if (peeled.has(idx)) peeled.delete(idx);
          else peeled.add(idx);
          Audio.play('scan');
          render();
        })
      );
      container.querySelector('#sc-toggle-all').addEventListener('click', () => {
        if (allPeeled) peeled = new Set();
        else { peeled = new Set(modSegments.map((_, i) => i)); speakSafe(sent.coreSummary); }
        Audio.play('scan');
        render();
      });
      container.querySelector('#sc-next').addEventListener('click', () => { sIdx = (sIdx + 1) % stage.sentences.length; peeled = new Set(); Audio.play('click'); render(); });
      container.querySelector('#sc-speak-full').addEventListener('click', () => speakSafe(sent.segments.map((s) => s.text).join(' ')));
      container.querySelector('#sc-speak-core').addEventListener('click', () => speakSafe(sent.coreSummary));
      container.querySelector('#s2-go-read').addEventListener('click', () => onJumpReading());
    }

    render();
  }

  /* ------------------------------------------------------------------------
     STAGE 3: Paragraph Flow & Reference Chain Tracer
     ------------------------------------------------------------------------ */
  function renderParagraphRadarToy(container, stage, onJumpReading) {
    let tab = 'flow';
    let fIdx = 0;
    let activeStep = 0;
    let rIdx = 0;
    let pickedChunk = null;
    let traced = false;

    function splitContextChunks(contextStr) {
      const rawParts = contextStr.split(/([,;]|\band\b|\bwhile\b|\bwhich\b|\bthat\b)/i).reduce((acc, part) => {
        const t = part.trim();
        if (!t) return acc;
        if (/^[,;]$/.test(t) && acc.length) { acc[acc.length - 1] += t; return acc; }
        if (acc.length && acc[acc.length - 1].length < 18) { acc[acc.length - 1] += ' ' + t; return acc; }
        acc.push(t);
        return acc;
      }, []);
      return rawParts.length >= 2 ? rawParts : [contextStr];
    }

    function render() {
      const tabsHtml = `
        <div class="toy-tabs">
          <button class="toy-tab-btn ${tab === 'flow' ? 'active' : ''}" data-tab="flow">🏛️ 1. Paragraph Flow Blueprints (段落推进骨)</button>
          <button class="toy-tab-btn ${tab === 'ref' ? 'active' : ''}" data-tab="ref">🔗 2. Reference Chain Explorer (指代点击对照)</button>
        </div>
      `;

      let bodyHtml = '';

      if (tab === 'flow') {
        const flow = stage.paragraphFlows[fIdx];
        const curStep = flow.steps[activeStep];
        bodyHtml = `
          <div class="toy-prompt">
            <span>${flow.name}</span>
            <button class="btn-secondary" id="pf-next" style="padding:6px 12px;font-size:12px;">Next Blueprint (${fIdx + 1}/${stage.paragraphFlows.length}) →</button>
          </div>
          <div style="font-size:13px;color:var(--ink-secondary);margin-bottom:12px;">${flow.summary}</div>
          <div class="para-flow-list">
            ${flow.steps
              .map(
                (st, i) => `<button class="para-step-btn ${i === activeStep ? 'active' : ''}" data-pstep="${i}">
                  <span class="para-role-tag">${st.role}</span>
                  <span style="font-size:15.5px;font-weight:700;color:var(--ink-primary);">${st.text}</span>
                </button>`
              )
              .join('')}
          </div>
          <div class="toy-feedback show info" style="margin-top:0;">
            💡 <strong>Discourse Function:</strong> ${curStep.note}
          </div>
          <div class="toy-controls">
            <button class="btn-ghost" id="pf-speak">🔊 Listen Full Paragraph (整段精听)</button>
            <button class="btn-primary" id="pf-go-ref">Explore Reference Chains (指代链解码) →</button>
          </div>
        `;
      } else {
        const rc = stage.referenceChains[rIdx];
        const chunks = splitContextChunks(rc.context);
        bodyHtml = `
          <div class="toy-prompt">
            <span>${rc.title} — Tap which phrase below you think <span class="ref-anchor">${escapeHtml(rc.anchor)}</span> refers back to (点击前文片段对照，不计分):</span>
            <button class="btn-secondary" id="rc-next" style="padding:6px 12px;font-size:12px;">Next Chain (${rIdx + 1}/${stage.referenceChains.length}) →</button>
          </div>
          <div class="theater-stage">
            <div class="live-sentence-display" style="font-size:18px;line-height:1.9;">
              ${chunks
                .map((ch, i) => {
                  const isTargetChunk = traced && rc.target.toLowerCase().split(' ').some((w) => w.length > 4 && ch.toLowerCase().includes(w));
                  const cls = isTargetChunk ? 'picked-target' : pickedChunk === i ? 'picked-other' : '';
                  return `<button class="ref-token-btn ${cls}" data-ref-chunk="${i}">${escapeHtml(ch)}</button>`;
                })
                .join(' ')}
              <span class="ref-anchor">${escapeHtml(rc.anchor)}</span>
              <span>${escapeHtml(rc.follow)}</span>
            </div>
            <div style="margin-top:12px;font-size:13.5px;color:var(--ink-secondary);">
              ${
                traced
                  ? `🎯 <strong>${escapeHtml(rc.anchor)}</strong> packages back to: <span style="color:#065f46;font-weight:800;">“${escapeHtml(rc.target)}”</span><br/>💡 ${rc.tip}`
                  : '👆 Tap any dashed phrase in Sentence 1 to test your intuition — zero scoring, instant reference mapping.'
              }
            </div>
          </div>
          <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center;margin-bottom:8px;">
            <button class="btn-accent" id="rc-trace">${traced ? '🔄 Reset Explorer' : '🔍 Reveal Exact Reference Link'}</button>
            <button class="btn-ghost" id="rc-speak">🔊 Listen</button>
          </div>
          <div class="toy-controls">
            <span class="toy-hint">Spotting backward anchors speeds up Reading &amp; essay cohesion</span>
            <button class="btn-primary" id="s3-go-read">📖 Read Academic Micro-Passage ↓</button>
          </div>
        `;
      }

      container.innerHTML = `
        <div class="toy-header">
          <div class="toy-title-group">
            <span class="toy-pill">${stage.toyBadge}</span>
            <span class="toy-name">${stage.toyName}</span>
          </div>
        </div>
        ${tabsHtml}
        <div class="toy-body">${bodyHtml}</div>
      `;

      container.querySelectorAll('[data-tab]').forEach((b) =>
        b.addEventListener('click', () => { tab = b.dataset.tab; Audio.play('click'); render(); })
      );

      if (tab === 'flow') {
        const flow = stage.paragraphFlows[fIdx];
        container.querySelectorAll('[data-pstep]').forEach((b) =>
          b.addEventListener('click', () => { activeStep = Number(b.dataset.pstep); Audio.play('click'); speakSafe(flow.steps[activeStep].text); render(); })
        );
        container.querySelector('#pf-next').addEventListener('click', () => { fIdx = (fIdx + 1) % stage.paragraphFlows.length; activeStep = 0; Audio.play('click'); render(); });
        container.querySelector('#pf-speak').addEventListener('click', () => speakSafe(flow.steps.map((s) => s.text).join(' ')));
        container.querySelector('#pf-go-ref').addEventListener('click', () => { tab = 'ref'; Audio.play('click'); render(); });
      } else {
        const rc = stage.referenceChains[rIdx];
        container.querySelectorAll('[data-ref-chunk]').forEach((b) =>
          b.addEventListener('click', () => {
            pickedChunk = Number(b.dataset.refChunk);
            traced = true;
            Audio.play('scan');
            render();
          })
        );
        container.querySelector('#rc-trace').addEventListener('click', () => { traced = !traced; if (!traced) pickedChunk = null; Audio.play('scan'); render(); });
        container.querySelector('#rc-next').addEventListener('click', () => { rIdx = (rIdx + 1) % stage.referenceChains.length; traced = false; pickedChunk = null; Audio.play('click'); render(); });
        container.querySelector('#rc-speak').addEventListener('click', () => speakSafe(`${rc.context} ${rc.anchor} ${rc.follow}`));
        container.querySelector('#s3-go-read').addEventListener('click', () => onJumpReading());
      }
    }

    render();
  }

  /* ------------------------------------------------------------------------
     STAGE 4: Word-Family Morpher & Register Upgrader (NEW!)
     ------------------------------------------------------------------------ */
  function renderWordRegisterToy(container, stage, onJumpReading) {
    let tab = 'families';
    let wfIdx = 0;

    function render() {
      const tabsHtml = `
        <div class="toy-tabs">
          <button class="toy-tab-btn ${tab === 'families' ? 'active' : ''}" data-tab="families">🧬 1. Academic Word Families (四性词族变形)</button>
          <button class="toy-tab-btn ${tab === 'register' ? 'active' : ''}" data-tab="register">⬆️ 2. Casual → Academic Register (口语升格学术)</button>
        </div>
      `;

      let bodyHtml = '';

      if (tab === 'families') {
        const fam = stage.wordFamilies[wfIdx];
        bodyHtml = `
          <div class="toy-prompt">
            <span>Select 1 Academic Root to hear all 4 grammatical forms in context:</span>
          </div>
          <div class="chip-bank">
            ${stage.wordFamilies
              .map((f, i) => `<button class="word-chip ${i === wfIdx ? 'type-teal' : ''}" data-wf="${i}">${f.root}</button>`)
              .join('')}
          </div>
          <div class="wf-grid">
            ${fam.forms
              .map(
                (fm, i) => `<button class="wf-cell" data-wform="${i}">
                  <span class="wf-pos">${fm.pos}</span>
                  <span class="wf-word">${fm.word} <span style="font-size:13px;opacity:0.65;">🔊</span></span>
                  <span style="font-size:12.5px;color:var(--ink-secondary);line-height:1.45;">“${fm.ex}”</span>
                </button>`
              )
              .join('')}
          </div>
          <div class="toy-controls">
            <span class="toy-hint">Tap any card above to hear how each form sits naturally in a sentence</span>
            <button class="btn-primary" id="wf-go-reg">Explore Register Upgrades (口语升格学术) →</button>
          </div>
        `;
      } else {
        bodyHtml = `
          <div class="toy-prompt">
            <span>Tap any upgrade card to swap casual everyday wording for crisp Academic IELTS register:</span>
          </div>
          <div class="prism-grid">
            ${stage.registerUpgrades
              .map((ru, i) => {
                const st = typeof window.isVaultStarred === 'function' && window.isVaultStarred(ru.academic);
                return `<div class="prism-card" data-ru="${i}" style="cursor:pointer;">
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">
                    <span class="prism-reg" style="color:var(--tension-red);text-decoration:line-through;">${ru.casual}</span>
                    <button class="star-mini-btn ${st ? 'starred' : ''}" data-star-ru="${i}" title="Save to Starred Playlist">${st ? '⭐' : '☆'}</button>
                  </div>
                  <span class="prism-phrase" style="font-size:15.5px;color:var(--accent-teal);"><span>${ru.academic}</span><span>🔊</span></span>
                  <span class="prism-ex" style="color:var(--ink-primary);">“${ru.ex}”</span>
                </div>`;
              })
              .join('')}
          </div>
          <div class="toy-controls">
            <span class="toy-hint">Zero memorisation tricks — tap to listen or ⭐ to save</span>
            <button class="btn-primary" id="s4-go-read">📖 Read Academic Micro-Passage ↓</button>
          </div>
        `;
      }

      container.innerHTML = `
        <div class="toy-header">
          <div class="toy-title-group">
            <span class="toy-pill">${stage.toyBadge}</span>
            <span class="toy-name">${stage.toyName}</span>
          </div>
        </div>
        ${tabsHtml}
        <div class="toy-body">${bodyHtml}</div>
      `;

      container.querySelectorAll('[data-tab]').forEach((b) =>
        b.addEventListener('click', () => { tab = b.dataset.tab; Audio.play('click'); render(); })
      );

      if (tab === 'families') {
        const fam = stage.wordFamilies[wfIdx];
        container.querySelectorAll('[data-wf]').forEach((b) =>
          b.addEventListener('click', () => { wfIdx = Number(b.dataset.wf); Audio.play('click'); render(); })
        );
        container.querySelectorAll('[data-wform]').forEach((b) =>
          b.addEventListener('click', () => { const fm = fam.forms[Number(b.dataset.wform)]; if (fm) { Audio.play('click'); speakSafe(fm.ex); } })
        );
        container.querySelector('#wf-go-reg').addEventListener('click', () => { tab = 'register'; Audio.play('click'); render(); });
      } else {
        container.querySelectorAll('[data-star-ru]').forEach((b) =>
          b.addEventListener('click', (e) => {
            e.stopPropagation();
            const ru = stage.registerUpgrades[Number(b.dataset.starRu)];
            if (ru && typeof window.toggleVaultStar === 'function') {
              window.toggleVaultStar({ phrase: ru.academic, zh: `Register upgrade from: ${ru.casual}`, ex: ru.ex, category: 'Word Families' });
              render();
            }
          })
        );
        container.querySelectorAll('[data-ru]').forEach((b) =>
          b.addEventListener('click', () => { const ru = stage.registerUpgrades[Number(b.dataset.ru)]; if (ru) { Audio.play('click'); speakSafe(ru.ex); } })
        );
        container.querySelector('#s4-go-read').addEventListener('click', () => onJumpReading());
      }
    }

    render();
  }

  /* ------------------------------------------------------------------------
     STAGE 5: Attitude & Hedging Lens (学术立场与因果透镜)
     ------------------------------------------------------------------------ */
  function renderLogicHedgingToy(container, stage, onJumpReading) {
    let tab = 'stance';
    let tIdx = 0;
    let levelIdx = 1;

    function render() {
      const tabsHtml = `
        <div class="toy-tabs">
          <button class="toy-tab-btn ${tab === 'stance' ? 'active' : ''}" data-tab="stance">🎚️ 1. Stance &amp; Hedging Dial (立场克制度)</button>
          <button class="toy-tab-btn ${tab === 'causal' ? 'active' : ''}" data-tab="causal">⚙️ 2. Causal &amp; Concession Gears (逻辑齿轮)</button>
        </div>
      `;

      let bodyHtml = '';

      if (tab === 'stance') {
        const topic = stage.stanceTopics[tIdx];
        const cur = topic.levels[levelIdx];
        bodyHtml = `
          <div class="toy-prompt">
            <span>${topic.topic}</span>
            <button class="btn-secondary" id="st-next" style="padding:6px 12px;font-size:12px;">Next Topic (${tIdx + 1}/${stage.stanceTopics.length}) →</button>
          </div>
          <div class="lens-card">
            <div style="font-size:12px;font-weight:800;color:#5eead4;margin-bottom:6px;" id="lens-label">${cur.label}</div>
            <div style="font-size:19px;font-weight:800;line-height:1.5;color:#fff;" id="lens-text">${cur.text}</div>
            <div style="margin-top:12px;">
              <div style="display:flex;justify-content:space-between;font-size:12px;color:#94a3b8;">
                <span>Overstated (武断)</span>
                <span>Hedged (学术克制)</span>
                <span>Qualified Refutation (保留反驳)</span>
              </div>
              <input type="range" min="0" max="2" step="1" value="${levelIdx}" class="lens-slider" id="stance-slider" />
            </div>
            <div style="font-size:13px;color:#cbd5e1;" id="lens-note">💡 ${cur.note}</div>
          </div>
          <div class="toy-controls">
            <button class="btn-ghost" id="st-speak">🔊 Listen Current Stance</button>
            <button class="btn-primary" id="st-go-causal">Explore Causal Gears (因果与让步齿轮) →</button>
          </div>
        `;
      } else {
        bodyHtml = `
          <div class="toy-prompt">
            <span>Tap any Academic connector card to hear how nuance and balance sound in context:</span>
          </div>
          <div class="prism-grid">
            ${stage.causalGears
              .map((cg, i) => {
                const st = typeof window.isVaultStarred === 'function' && window.isVaultStarred(cg.gear);
                return `<div class="prism-card" data-cg="${i}" style="cursor:pointer;">
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">
                    <span class="prism-reg">${cg.zh}</span>
                    <button class="star-mini-btn ${st ? 'starred' : ''}" data-star-cg="${i}" title="Save to Starred Playlist">${st ? '⭐' : '☆'}</button>
                  </div>
                  <span class="prism-phrase" style="font-size:16px;"><span>${cg.gear}</span><span>🔊</span></span>
                  <span class="prism-ex" style="font-family:var(--font-mono);font-size:12px;">${cg.pattern}</span>
                  <span class="prism-ex" style="color:var(--ink-primary);">“${cg.ex}”</span>
                </div>`;
              })
              .join('')}
          </div>
          <div class="toy-controls">
            <span class="toy-hint">Notice how "offset" and "albeit" pack huge nuance into 1–3 words</span>
            <button class="btn-primary" id="s5-go-read">📖 Read Academic Micro-Passage ↓</button>
          </div>
        `;
      }

      container.innerHTML = `
        <div class="toy-header">
          <div class="toy-title-group">
            <span class="toy-pill">${stage.toyBadge}</span>
            <span class="toy-name">${stage.toyName}</span>
          </div>
        </div>
        ${tabsHtml}
        <div class="toy-body">${bodyHtml}</div>
      `;

      container.querySelectorAll('[data-tab]').forEach((b) =>
        b.addEventListener('click', () => { tab = b.dataset.tab; Audio.play('click'); render(); })
      );

      if (tab === 'stance') {
        const topic = stage.stanceTopics[tIdx];
        const slider = container.querySelector('#stance-slider');
        if (slider) {
          slider.addEventListener('input', () => {
            levelIdx = Number(slider.value);
            const cur = topic.levels[levelIdx];
            Audio.play('scan');
            const lbl = container.querySelector('#lens-label');
            const txt = container.querySelector('#lens-text');
            const note = container.querySelector('#lens-note');
            if (lbl) lbl.textContent = cur.label;
            if (txt) txt.textContent = cur.text;
            if (note) note.textContent = `💡 ${cur.note}`;
          });
        }
        container.querySelector('#st-next').addEventListener('click', () => { tIdx = (tIdx + 1) % stage.stanceTopics.length; levelIdx = 1; Audio.play('click'); render(); });
        container.querySelector('#st-speak').addEventListener('click', () => speakSafe(topic.levels[levelIdx].text));
        container.querySelector('#st-go-causal').addEventListener('click', () => { tab = 'causal'; Audio.play('click'); render(); });
      } else {
        container.querySelectorAll('[data-star-cg]').forEach((b) =>
          b.addEventListener('click', (e) => {
            e.stopPropagation();
            const cg = stage.causalGears[Number(b.dataset.starCg)];
            if (cg && typeof window.toggleVaultStar === 'function') {
              window.toggleVaultStar({ phrase: cg.gear, zh: cg.zh, ex: cg.ex, category: 'Hedging & Logic' });
              render();
            }
          })
        );
        container.querySelectorAll('[data-cg]').forEach((b) =>
          b.addEventListener('click', () => { const cg = stage.causalGears[Number(b.dataset.cg)]; if (cg) { Audio.play('click'); speakSafe(cg.ex); } })
        );
        container.querySelector('#s5-go-read').addEventListener('click', () => onJumpReading());
      }
    }

    render();
  }

  /* ------------------------------------------------------------------------
     STAGE 6: 10 Academic Topic Worlds (60 Living Collocations + Star Button)
     ------------------------------------------------------------------------ */
  function renderTopicAtlasToy(container, stage, onJumpReading) {
    let wIdx = 0;

    function render() {
      const world = stage.worlds[wIdx];
      const isStarred = typeof window.isVaultStarred === 'function' ? window.isVaultStarred : () => false;

      container.innerHTML = `
        <div class="toy-header">
          <div class="toy-title-group">
            <span class="toy-pill">${stage.toyBadge}</span>
            <span class="toy-name">${stage.toyName}</span>
          </div>
          <span class="toy-level-indicator">${world.name}</span>
        </div>
        <div class="toy-body">
          <div class="toy-prompt">
            <span>Switch across all 10 IELTS Academic topic worlds — tap to listen or ⭐ to save to your playlist:</span>
          </div>
          <div class="chip-bank">
            ${stage.worlds
              .map((w, i) => `<button class="word-chip ${i === wIdx ? 'type-teal' : ''}" data-world="${i}">${w.name}</button>`)
              .join('')}
          </div>
          <div class="toy-feedback show info" style="margin-top:0;margin-bottom:14px;">
            📚 <strong>Topic Scope:</strong> ${world.desc}
          </div>
          <div class="prism-grid">
            ${world.collocations
              .map((col, i) => {
                const starred = isStarred(col.phrase);
                return `<div class="prism-card" data-col-card="${i}" style="cursor:pointer;">
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">
                    <span class="prism-reg">${col.zh}</span>
                    <button class="star-mini-btn ${starred ? 'starred' : ''}" data-star-col="${i}" title="Save to Starred Playlist (加入收藏连播)">${starred ? '⭐' : '☆'}</button>
                  </div>
                  <span class="prism-phrase" style="font-size:16px;color:var(--accent-indigo);"><span>${col.phrase}</span><span>🔊</span></span>
                  <span class="prism-ex">“${col.ex}”</span>
                </div>`;
              })
              .join('')}
          </div>
          <div class="toy-controls">
            <span class="toy-hint">60 high-frequency Academic collocations (10 worlds × 6 collocations)</span>
            <button class="btn-primary" id="s6-go-read">📖 Read Academic Micro-Passage ↓</button>
          </div>
        </div>
      `;

      container.querySelectorAll('[data-world]').forEach((b) =>
        b.addEventListener('click', () => { wIdx = Number(b.dataset.world); Audio.play('click'); render(); })
      );
      container.querySelectorAll('[data-star-col]').forEach((b) =>
        b.addEventListener('click', (e) => {
          e.stopPropagation();
          const col = world.collocations[Number(b.dataset.starCol)];
          if (col && typeof window.toggleVaultStar === 'function') {
            window.toggleVaultStar({ phrase: col.phrase, zh: col.zh, ex: col.ex, category: world.name });
            render();
          }
        })
      );
      container.querySelectorAll('[data-col-card]').forEach((card) =>
        card.addEventListener('click', () => {
          const col = world.collocations[Number(card.dataset.colCard)];
          if (col) { Audio.play('click'); speakSafe(col.ex); }
        })
      );
      container.querySelector('#s6-go-read').addEventListener('click', () => onJumpReading());
    }

    render();
  }

  /* ------------------------------------------------------------------------
     STAGE 7: Multi-Lens Perspective & Concession Bridges (NEW!)
     ------------------------------------------------------------------------ */
  function renderMultiLensToy(container, stage, onJumpReading) {
    let tab = 'lenses';
    let iIdx = 0;
    let lensA = 0;
    let lensB = 1;

    function buildSynthesis(aText, bText) {
      const cleanA = aText.replace(/\.$/, '');
      const lowerA = cleanA.charAt(0).toLowerCase() + cleanA.slice(1);
      const lowerB = bText.charAt(0).toLowerCase() + bText.slice(1);
      return `While ${lowerA}, it is equally important to note that ${lowerB}`;
    }

    function render() {
      const tabsHtml = `
        <div class="toy-tabs">
          <button class="toy-tab-btn ${tab === 'lenses' ? 'active' : ''}" data-tab="lenses">🔭 1. 4-Lens Concession Synthesizer (双视角拼接器)</button>
          <button class="toy-tab-btn ${tab === 'concession' ? 'active' : ''}" data-tab="concession">🌉 2. Concession Bridges (高阶让步桥)</button>
        </div>
      `;

      let bodyHtml = '';

      if (tab === 'lenses') {
        const item = stage.lensIssues[iIdx];
        const synthSentence = buildSynthesis(item.lenses[lensA].text, item.lenses[lensB].text);
        bodyHtml = `
          <div class="toy-prompt">
            <span>${item.issue}</span>
            <button class="btn-secondary" id="ml-next" style="padding:6px 12px;font-size:12px;">Next Issue (${iIdx + 1}/${stage.lensIssues.length}) →</button>
          </div>
          <div style="font-size:12.5px;color:var(--ink-secondary);margin-bottom:10px;">Tap any 2 lenses below to combine them live into a balanced Academic concession sentence (点选任意两个视角，实时拼接让步句):</div>
          <div class="prism-grid">
            ${item.lenses
              .map(
                (ln, i) => `<button class="prism-card ${i === lensA ? 'lens-selected-a' : i === lensB ? 'lens-selected-b' : ''}" data-lens="${i}">
                  <span class="prism-reg">${ln.tag} ${i === lensA ? '· [A: Concession]' : i === lensB ? '· [B: Main Stance]' : ''}</span>
                  <span style="font-size:14.5px;font-weight:700;color:var(--ink-primary);line-height:1.55;">${ln.text}</span>
                  <span style="font-size:12px;color:var(--ink-muted);margin-top:auto;">🔊 Tap to select &amp; hear</span>
                </button>`
              )
              .join('')}
          </div>
          <div class="synth-box">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px;">
              <span style="font-size:11.5px;font-weight:800;color:#5eead4;text-transform:uppercase;">⚡ Live Synthesised Concession (${item.lenses[lensA].tag} → ${item.lenses[lensB].tag})</span>
              <div style="display:flex;gap:6px;">
                <button class="btn-ghost" id="ml-swap-ab" style="padding:4px 10px;font-size:11.5px;color:#151922;">🔄 Swap A ↔ B</button>
                <button class="btn-ghost" id="ml-speak-synth" style="padding:4px 10px;font-size:11.5px;color:#151922;">🔊 Listen Synthesis</button>
              </div>
            </div>
            <div style="font-size:15.5px;font-weight:700;line-height:1.6;">“${escapeHtml(synthSentence)}”</div>
          </div>
          <div class="toy-controls">
            <button class="btn-ghost" id="ml-speak-all">🔊 Listen All 4 Lenses</button>
            <button class="btn-primary" id="ml-go-conc">Explore Concession Bridges (高阶让步桥) →</button>
          </div>
        `;
      } else {
        bodyHtml = `
          <div class="toy-prompt">
            <span>Tap any concession bridge to hear how Academic prose weighs counterpoints calmly:</span>
          </div>
          <div style="display:flex;flex-direction:column;gap:12px;">
            ${stage.concessionBridges
              .map(
                (cb, i) => `<button class="prism-card" data-cb="${i}">
                  <span class="prism-reg">${cb.zh}</span>
                  <span class="prism-phrase" style="font-size:15.5px;color:var(--accent-indigo);"><span>${cb.pattern}</span><span>🔊</span></span>
                  <span class="prism-ex" style="color:var(--ink-primary);font-size:14px;">“${cb.ex}”</span>
                </button>`
              )
              .join('')}
          </div>
          <div class="toy-controls">
            <span class="toy-hint">Acknowledging a fair counterpoint makes your stance twice as persuasive</span>
            <button class="btn-primary" id="s7-go-read">📖 Read Academic Micro-Passage ↓</button>
          </div>
        `;
      }

      container.innerHTML = `
        <div class="toy-header">
          <div class="toy-title-group">
            <span class="toy-pill">${stage.toyBadge}</span>
            <span class="toy-name">${stage.toyName}</span>
          </div>
        </div>
        ${tabsHtml}
        <div class="toy-body">${bodyHtml}</div>
      `;

      container.querySelectorAll('[data-tab]').forEach((b) =>
        b.addEventListener('click', () => { tab = b.dataset.tab; Audio.play('click'); render(); })
      );

      if (tab === 'lenses') {
        const item = stage.lensIssues[iIdx];
        const synthSentence = buildSynthesis(item.lenses[lensA].text, item.lenses[lensB].text);
        container.querySelectorAll('[data-lens]').forEach((b) =>
          b.addEventListener('click', () => {
            const idx = Number(b.dataset.lens);
            if (idx !== lensA && idx !== lensB) { lensA = lensB; lensB = idx; }
            Audio.play('scan');
            speakSafe(item.lenses[idx].text);
            render();
          })
        );
        container.querySelector('#ml-swap-ab').addEventListener('click', () => { const tmp = lensA; lensA = lensB; lensB = tmp; Audio.play('scan'); render(); });
        container.querySelector('#ml-speak-synth').addEventListener('click', () => speakSafe(synthSentence));
        container.querySelector('#ml-next').addEventListener('click', () => { iIdx = (iIdx + 1) % stage.lensIssues.length; lensA = 0; lensB = 1; Audio.play('click'); render(); });
        container.querySelector('#ml-speak-all').addEventListener('click', () => speakSafe(item.lenses.map((l) => l.text).join(' ')));
        container.querySelector('#ml-go-conc').addEventListener('click', () => { tab = 'concession'; Audio.play('click'); render(); });
      } else {
        container.querySelectorAll('[data-cb]').forEach((b) =>
          b.addEventListener('click', () => { const cb = stage.concessionBridges[Number(b.dataset.cb)]; if (cb) { Audio.play('click'); speakSafe(cb.ex); } })
        );
        container.querySelector('#s7-go-read').addEventListener('click', () => onJumpReading());
      }
    }

    render();
  }

  /* ------------------------------------------------------------------------
     STAGE 8: Spoken Fluency, Natural Buffers & Intonation Cues
     ------------------------------------------------------------------------ */
  function renderSpeakingFlowToy(container, stage, onJumpReading) {
    let tab = 'branch';
    let bIdx = 0;

    function render() {
      const tabsHtml = `
        <div class="toy-tabs">
          <button class="toy-tab-btn ${tab === 'branch' ? 'active' : ''}" data-tab="branch">🎙️ 1. 3-Step Branching (6 题口语延展)</button>
          <button class="toy-tab-btn ${tab === 'buffers' ? 'active' : ''}" data-tab="buffers">🫧 2. Natural Buffers (10 组缓冲语)</button>
          <button class="toy-tab-btn ${tab === 'intonation' ? 'active' : ''}" data-tab="intonation">🎵 3. Intonation &amp; Stress (语调重音)</button>
        </div>
      `;

      let bodyHtml = '';

      if (tab === 'branch') {
        const br = stage.speakingBranches[bIdx];
        bodyHtml = `
          <div class="toy-prompt">
            <span>${br.topic}</span>
            <button class="btn-secondary" id="sp-next" style="padding:6px 12px;font-size:12px;">Next Question (${bIdx + 1}/${stage.speakingBranches.length}) →</button>
          </div>
          <div class="branch-grid">
            ${br.steps
              .map(
                (st, i) => `<button class="branch-card" data-bstep="${i}">
                  <span class="branch-step">${st.step}</span>
                  <span style="font-size:15px;font-weight:700;color:var(--ink-primary);">“${st.text}”</span>
                  ${st.note ? `<span style="font-size:12.5px;color:var(--ink-secondary);line-height:1.45;">💡 ${st.note}</span>` : ''}
                  <span style="font-size:12px;color:var(--ink-muted);margin-top:auto;">🔊 Tap to hear beat ${i + 1}</span>
                </button>`
              )
              .join('')}
          </div>
          <div class="toy-controls">
            <button class="btn-ghost" id="sp-speak-all">🔊 Listen Full 3-Beat Answer (整段跟读)</button>
            <button class="btn-primary" id="sp-go-buf">Explore Natural Buffers (自然缓冲语库) →</button>
          </div>
        `;
      } else if (tab === 'buffers') {
        bodyHtml = `
          <div class="toy-prompt">
            <span>Tap any natural buffer phrase to hear how fluent speakers buy 2 seconds without robotic templates:</span>
          </div>
          <div class="prism-grid">
            ${stage.spokenBuffers
              .map((sb, i) => {
                const st = typeof window.isVaultStarred === 'function' && window.isVaultStarred(sb.phrase);
                return `<div class="prism-card" data-buf="${i}" style="cursor:pointer;">
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">
                    <span class="prism-reg">${sb.useCase}</span>
                    <button class="star-mini-btn ${st ? 'starred' : ''}" data-star-buf="${i}" title="Save to Starred Playlist">${st ? '⭐' : '☆'}</button>
                  </div>
                  <span class="prism-phrase" style="font-size:15.5px;color:var(--accent-indigo);"><span>${sb.phrase}</span><span>🔊</span></span>
                  <span class="prism-ex" style="color:var(--ink-primary);">“${sb.ex}”</span>
                </div>`;
              })
              .join('')}
          </div>
          <div class="toy-controls">
            <span class="toy-hint">Zero memorized scripts — tap to listen or ⭐ to save</span>
            <button class="btn-primary" id="sp-go-int">Explore Intonation &amp; Stress (语调重音) →</button>
          </div>
        `;
      } else {
        bodyHtml = `
          <div class="toy-prompt">
            <span>Tap each intonation cue to hear how pitch and micro-pauses carry attitude in spoken English:</span>
          </div>
          <div class="prism-grid">
            ${stage.intonationCues
              .map(
                (ic, i) => `<button class="prism-card" data-int="${i}">
                  <span class="prism-reg">${ic.zh}</span>
                  <span class="prism-phrase" style="font-size:15px;"><span>${ic.pattern}</span><span>🔊</span></span>
                  <span class="prism-ex" style="color:var(--ink-primary);">“${ic.ex}”</span>
                </button>`
              )
              .join('')}
          </div>
          <div class="toy-controls">
            <span class="toy-hint">Try shadowing each sentence aloud immediately after hearing it</span>
            <button class="btn-primary" id="s8-go-read">📖 Read Academic Micro-Passage ↓</button>
          </div>
        `;
      }

      container.innerHTML = `
        <div class="toy-header">
          <div class="toy-title-group">
            <span class="toy-pill">${stage.toyBadge}</span>
            <span class="toy-name">${stage.toyName}</span>
          </div>
        </div>
        ${tabsHtml}
        <div class="toy-body">${bodyHtml}</div>
      `;

      container.querySelectorAll('[data-tab]').forEach((b) =>
        b.addEventListener('click', () => { tab = b.dataset.tab; Audio.play('click'); render(); })
      );

      if (tab === 'branch') {
        const br = stage.speakingBranches[bIdx];
        container.querySelectorAll('[data-bstep]').forEach((b) =>
          b.addEventListener('click', () => { Audio.play('click'); speakSafe(br.steps[Number(b.dataset.bstep)].text); })
        );
        container.querySelector('#sp-next').addEventListener('click', () => { bIdx = (bIdx + 1) % stage.speakingBranches.length; Audio.play('click'); render(); });
        container.querySelector('#sp-speak-all').addEventListener('click', () => speakSafe(br.steps.map((s) => s.text).join(' ')));
        container.querySelector('#sp-go-buf').addEventListener('click', () => { tab = 'buffers'; Audio.play('click'); render(); });
      } else if (tab === 'buffers') {
        container.querySelectorAll('[data-star-buf]').forEach((b) =>
          b.addEventListener('click', (e) => {
            e.stopPropagation();
            const sb = stage.spokenBuffers[Number(b.dataset.starBuf)];
            if (sb && typeof window.toggleVaultStar === 'function') {
              window.toggleVaultStar({ phrase: sb.phrase, zh: sb.useCase, ex: sb.ex, category: 'Spoken Buffers' });
              render();
            }
          })
        );
        container.querySelectorAll('[data-buf]').forEach((b) =>
          b.addEventListener('click', () => { const sb = stage.spokenBuffers[Number(b.dataset.buf)]; if (sb) { Audio.play('click'); speakSafe(sb.ex); } })
        );
        container.querySelector('#sp-go-int').addEventListener('click', () => { tab = 'intonation'; Audio.play('click'); render(); });
      } else {
        container.querySelectorAll('[data-int]').forEach((b) =>
          b.addEventListener('click', () => { const ic = stage.intonationCues[Number(b.dataset.int)]; if (ic) { Audio.play('click'); speakSafe(ic.ex); } })
        );
        container.querySelector('#s8-go-read').addEventListener('click', () => onJumpReading());
      }
    }

    render();
  }

  /* ------------------------------------------------------------------------
     STAGE 9: Visual Trend · Proportions · Process Flow · Map Evolution
     ------------------------------------------------------------------------ */
  function renderTrendProcessToy(container, stage, onJumpReading) {
    let tab = 'trend';
    let tIdx = 0;
    let useSlopeDial = false;
    let slopeVal = 2;

    const SLOPE_MAP = {
      '-3': { endY: 112, endPct: 12, color: '#dc2626', verb: 'plummeted / fell sharply', noun: 'a dramatic collapse', ex: 'Output plummeted by 38 percentage points, dropping from 50% to 12%.' },
      '-2': { endY: 96, endPct: 28, color: '#ea580c', verb: 'declined steadily', noun: 'a steady downward trend', ex: 'Output declined steadily by 22 percentage points, falling from 50% to 28%.' },
      '-1': { endY: 78, endPct: 42, color: '#d97706', verb: 'edged down / dipped slightly', noun: 'a marginal decline', ex: 'Output edged down by 8 percentage points, dipping from 50% to 42%.' },
      '0':  { endY: 66, endPct: 50, color: '#4e5460', verb: 'remained stable / plateaued', noun: 'a period of stability', ex: 'Output remained stable at 50% throughout the decade.' },
      '1':  { endY: 54, endPct: 58, color: '#0f9d68', verb: 'edged up / rose modestly', noun: 'a slight upward drift', ex: 'Output rose modestly by 8 percentage points, climbing from 50% to 58%.' },
      '2':  { endY: 36, endPct: 74, color: '#0f766e', verb: 'climbed steadily', noun: 'a consistent rise', ex: 'Output climbed steadily by 24 percentage points, rising from 50% to 74%.' },
      '3':  { endY: 18, endPct: 92, color: '#1e40af', verb: 'surged / rose sharply', noun: 'a pronounced surge', ex: 'Output surged by 42 percentage points, climbing from 50% to 92%.' }
    };

    function render() {
      const tabsHtml = `
        <div class="toy-tabs">
          <button class="toy-tab-btn ${tab === 'trend' ? 'active' : ''}" data-tab="trend">📈 1. Trend Curves &amp; Slope Dial (走势操控)</button>
          <button class="toy-tab-btn ${tab === 'prop' ? 'active' : ''}" data-tab="prop">🥧 2. Proportions &amp; Tables (比例倍数)</button>
          <button class="toy-tab-btn ${tab === 'process' ? 'active' : ''}" data-tab="process">🔄 3. Process Flows (流程)</button>
          <button class="toy-tab-btn ${tab === 'map' ? 'active' : ''}" data-tab="map">🗺️ 4. Map Evolution (地图)</button>
        </div>
      `;

      let bodyHtml = '';

      if (tab === 'trend') {
        const tr = stage.trends[tIdx];
        const dial = SLOPE_MAP[String(slopeVal)];
        const activePath = useSlopeDial ? `M 20 66 Q 110 ${Math.round((66 + dial.endY) / 2)} 200 ${dial.endY}` : tr.path;
        const activeColor = useSlopeDial ? dial.color : tr.color;
        const activeVerb = useSlopeDial ? dial.verb : tr.verbForm;
        const activeNoun = useSlopeDial ? dial.noun : tr.nounForm;
        const activeEx = useSlopeDial ? dial.ex : tr.ex;

        bodyHtml = `
          <div class="slope-dial-box">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px;">
              <span style="font-size:12px;font-weight:800;color:var(--accent-indigo);">🎚️ Live Slope &amp; Delta Simulator (拖动斜率滑块，看动词力度与 by/to 介词实时联动)</span>
              <span style="font-size:12px;font-weight:800;color:var(--accent-teal);">Start: 50% → End: ${dial.endPct}%</span>
            </div>
            <input type="range" min="-3" max="3" step="1" value="${slopeVal}" id="tr-slope-slider" class="lens-slider" style="margin:4px 0;" />
            <div style="display:flex;justify-content:space-between;font-size:11px;color:var(--ink-secondary);">
              <span>📉 -3 Plummet</span><span>0 Plateau</span><span>📈 +3 Surge</span>
            </div>
          </div>
          <div class="chip-bank">
            ${stage.trends.map((t, i) => `<button class="word-chip ${!useSlopeDial && i === tIdx ? 'type-teal' : ''}" data-trend="${i}">${t.label}</button>`).join('')}
          </div>
          <div class="trend-stage">
            <div class="trend-svg-wrap">
              <svg width="220" height="135" viewBox="0 0 220 135">
                <line x1="15" y1="120" x2="210" y2="120" stroke="#cfc8ba" stroke-width="2" />
                <line x1="15" y1="12" x2="15" y2="120" stroke="#cfc8ba" stroke-width="2" />
                <path d="${activePath}" fill="none" stroke="${activeColor}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
                ${!useSlopeDial && tr.path2 ? `<path d="${tr.path2}" fill="none" stroke="#94a3b8" stroke-width="3" stroke-dasharray="5 5" stroke-linecap="round" />` : ''}
              </svg>
            </div>
            <div>
              <div style="font-size:12px;font-weight:800;color:var(--accent-teal);margin-bottom:4px;">VERB + ADVERB FORM</div>
              <div style="font-size:16px;font-weight:900;margin-bottom:10px;">${activeVerb}</div>
              <div style="font-size:12px;font-weight:800;color:var(--accent-indigo);margin-bottom:4px;">NOUN + ADJECTIVE FORM</div>
              <div style="font-size:15px;font-weight:800;margin-bottom:10px;">${activeNoun}</div>
              <div style="font-size:14px;background:var(--bg-card);padding:10px 12px;border-radius:10px;border:1px solid var(--border-soft);">
                “${activeEx}”
              </div>
              ${!useSlopeDial && tr.tip ? `<div style="font-size:12.5px;color:var(--ink-secondary);margin-top:8px;">💡 ${tr.tip}</div>` : '<div style="font-size:12.5px;color:var(--ink-secondary);margin-top:8px;">💡 Notice: <strong>by</strong> = gap (差值), <strong>to</strong> = final level (终点).</div>'}
            </div>
          </div>
          <div class="toy-controls">
            <button class="btn-ghost" id="tr-speak">🔊 Listen Trend Sentence</button>
            <button class="btn-primary" id="tr-go-prop">Explore Proportions &amp; Tables (比例倍数) →</button>
          </div>
        `;
      } else if (tab === 'prop') {
        bodyHtml = `
          <div class="toy-prompt">
            <span>Tap any pie-chart / table expression to hear how Academic English compares shares and multiples cleanly:</span>
          </div>
          <div class="prism-grid">
            ${stage.proportions
              .map(
                (pr, i) => `<button class="prism-card" data-prop="${i}">
                  <span class="prism-reg">${pr.tag}</span>
                  <span class="prism-phrase" style="font-size:15.5px;color:var(--accent-indigo);"><span>${pr.phrase}</span><span>🔊</span></span>
                  <span class="prism-ex" style="color:var(--ink-primary);">“${pr.ex}”</span>
                </button>`
              )
              .join('')}
          </div>
          <div class="toy-controls">
            <span class="toy-hint">Covers pie charts, bar charts &amp; multi-column tables cleanly</span>
            <button class="btn-primary" id="tr-go-proc">Explore Process Flows (流程机制) →</button>
          </div>
        `;
      } else if (tab === 'process') {
        bodyHtml = `
          <div class="toy-prompt">
            <span>Tap any process pattern below to hear how Academic English narrates mechanisms and comparisons:</span>
          </div>
          <div style="display:flex;flex-direction:column;gap:12px;">
            ${stage.processes
              .map(
                (pr, i) => `<button class="prism-card" data-proc="${i}">
                  <span class="prism-phrase" style="font-size:15.5px;"><span>${pr.title}</span><span>🔊</span></span>
                  <div style="display:flex;flex-wrap:wrap;gap:6px;margin:4px 0;">
                    ${pr.markers.map((m) => `<span class="module-pill">${m}</span>`).join('')}
                  </div>
                  <span class="prism-ex" style="color:var(--ink-primary);font-size:14px;">“${pr.ex}”</span>
                </button>`
              )
              .join('')}
          </div>
          <div class="toy-controls">
            <span class="toy-hint">Notice how passive voice + sequencers keep processes crisp and objective</span>
            <button class="btn-primary" id="tr-go-map">Explore Map Evolution (地图变迁语言) →</button>
          </div>
        `;
      } else {
        bodyHtml = `
          <div class="toy-prompt">
            <span>Tap any spatial transformation card to hear how IELTS describes town, campus, and floor-plan changes:</span>
          </div>
          <div class="prism-grid">
            ${stage.mapMoves
              .map(
                (mm, i) => `<button class="prism-card" data-map="${i}">
                  <span class="prism-reg">${mm.tag}</span>
                  <span class="prism-phrase" style="font-size:15px;color:var(--accent-indigo);"><span>${mm.move}</span><span>🔊</span></span>
                  <span class="prism-ex" style="color:var(--ink-primary);">“${mm.ex}”</span>
                </button>`
              )
              .join('')}
          </div>
          <div class="toy-controls">
            <span class="toy-hint">Useful for both Writing Task 1 Maps and Listening Part 2 Map Labelling</span>
            <button class="btn-primary" id="s9-go-read">📖 Read Final Micro-Passage ↓</button>
          </div>
        `;
      }

      container.innerHTML = `
        <div class="toy-header">
          <div class="toy-title-group">
            <span class="toy-pill">${stage.toyBadge}</span>
            <span class="toy-name">${stage.toyName}</span>
          </div>
        </div>
        ${tabsHtml}
        <div class="toy-body">${bodyHtml}</div>
      `;

      container.querySelectorAll('[data-tab]').forEach((b) =>
        b.addEventListener('click', () => { tab = b.dataset.tab; Audio.play('click'); render(); })
      );

      if (tab === 'trend') {
        const tr = stage.trends[tIdx];
        const dial = SLOPE_MAP[String(slopeVal)];
        const slider = container.querySelector('#tr-slope-slider');
        if (slider) {
          slider.addEventListener('input', () => {
            slopeVal = Number(slider.value);
            useSlopeDial = true;
            Audio.play('scan');
            render();
          });
        }
        container.querySelectorAll('[data-trend]').forEach((b) =>
          b.addEventListener('click', () => { useSlopeDial = false; tIdx = Number(b.dataset.trend); Audio.play('click'); speakSafe(stage.trends[tIdx].ex); render(); })
        );
        container.querySelector('#tr-speak').addEventListener('click', () => speakSafe(useSlopeDial ? dial.ex : tr.ex));
        container.querySelector('#tr-go-prop').addEventListener('click', () => { tab = 'prop'; Audio.play('click'); render(); });
      } else if (tab === 'prop') {
        container.querySelectorAll('[data-prop]').forEach((b) =>
          b.addEventListener('click', () => { const pr = stage.proportions[Number(b.dataset.prop)]; if (pr) { Audio.play('click'); speakSafe(pr.ex); } })
        );
        container.querySelector('#tr-go-proc').addEventListener('click', () => { tab = 'process'; Audio.play('click'); render(); });
      } else if (tab === 'process') {
        container.querySelectorAll('[data-proc]').forEach((b) =>
          b.addEventListener('click', () => { const pr = stage.processes[Number(b.dataset.proc)]; if (pr) { Audio.play('click'); speakSafe(pr.ex); } })
        );
        container.querySelector('#tr-go-map').addEventListener('click', () => { tab = 'map'; Audio.play('click'); render(); });
      } else {
        container.querySelectorAll('[data-map]').forEach((b) =>
          b.addEventListener('click', () => { const mm = stage.mapMoves[Number(b.dataset.map)]; if (mm) { Audio.play('click'); speakSafe(mm.ex); } })
        );
        container.querySelector('#s9-go-read').addEventListener('click', () => onJumpReading());
      }
    }

    render();
  }

  /* ------------------------------------------------------------------------
     ACADEMIC MICRO-READING LAB (Shadow-Read Queue + Active Line Highlight)
     ------------------------------------------------------------------------ */
  function renderMicroReading(container, stage, isStudied, onToggleStudied) {
    if (!stage.reading) {
      container.style.display = 'none';
      return;
    }

    let showZh = false;
    let showHighlights = true;
    let blindMode = false;
    let revealedLines = new Set();
    let shadowPauseMs = 2500;
    let activeLineIdx = -1;
    let loopingIdx = -1;

    function updateActiveHighlight(idx) {
      activeLineIdx = idx;
      container.querySelectorAll('[data-rd-line]').forEach((btn) => {
        btn.classList.toggle('reading-active', Number(btn.dataset.rdLine) === activeLineIdx);
      });
    }

    function render() {
      const pauseSteps = [1500, 2500, 4000];
      container.innerHTML = `
        <div class="toy-header">
          <div class="toy-title-group">
            <span class="toy-pill" style="background:var(--accent-indigo);">Pure Input · Micro-Reading</span>
            <span class="toy-name">📖 Academic Micro-Reading &amp; Shadow Player (学术微短读与盲听跟读)</span>
          </div>
          <span class="toy-level-indicator">${isStudied() ? '✅ Studied (已精读)' : 'Open Input'}</span>
        </div>
        <div class="toy-body">
          <div class="story-box">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
              <strong style="font-size:15px;">${stage.reading.title}</strong>
              <div style="display:flex;gap:6px;flex-wrap:wrap;">
                <button class="btn-ghost ${blindMode ? 'active-slow' : ''}" id="rd-toggle-blind" style="padding:6px 11px;font-size:12px;" title="Blur English lines to train pure ear decoding first">
                  ${blindMode ? '👁️ Reveal All (取消盲听)' : '🙈 Blind Listen (盲听遮罩)'}
                </button>
                <button class="btn-ghost" id="rd-toggle-hl" style="padding:6px 11px;font-size:12px;">
                  ${showHighlights ? '✨ Highlights On' : '✨ Show Highlights'}
                </button>
                <button class="btn-ghost" id="rd-toggle-zh" style="padding:6px 11px;font-size:12px;">
                  ${showZh ? '🙈 Hide CN' : '🈶 Show CN'}
                </button>
                <button class="btn-ghost" id="rd-pause-cycle" style="padding:6px 10px;font-size:12px;" title="Cycle Shadow Mode pause length">
                  ⏱️ ${(shadowPauseMs / 1000).toFixed(1)}s Pause
                </button>
                <button class="btn-ghost" id="rd-speak-all" style="padding:6px 11px;font-size:12px;">
                  🔊 Listen All
                </button>
                <button class="btn-ghost" id="rd-shadow-play" style="padding:6px 11px;font-size:12px;border-color:var(--accent-teal);color:var(--accent-teal);">
                  🗣️ Shadow Mode
                </button>
                <button class="btn-ghost" id="rd-stop-audio" style="padding:6px 10px;font-size:12px;" title="Stop speech immediately">
                  ⏹ Stop
                </button>
              </div>
            </div>
            <div class="story-lines">
              ${stage.reading.lines
                .map((line, i) => {
                  const isBlurred = blindMode && !revealedLines.has(i);
                  return `<div class="story-line-btn ${i === activeLineIdx ? 'reading-active' : ''}" data-rd-line="${i}" style="cursor:pointer;" title="${isBlurred ? 'Tap to hear & reveal this line' : 'Tap to speak this line'}">
                    <span class="story-line-text">
                      <span class="${isBlurred ? 'blind-blur' : ''}">${showHighlights ? highlightLine(line, stage.reading.highlights) : escapeHtml(line)}</span>
                      ${showZh && stage.reading.zh && stage.reading.zh[i] ? `<span class="story-line-zh">${escapeHtml(stage.reading.zh[i])}</span>` : ''}
                    </span>
                    <span style="display:inline-flex;align-items:center;gap:6px;flex-shrink:0;">
                      <button class="loop-mini-btn ${loopingIdx === i ? 'active' : ''}" data-rd-loop="${i}" title="Loop this single line (单句循环跟读)">🔁</button>
                      <span class="story-line-icon">🔊</span>
                    </span>
                  </div>`;
                })
                .join('')}
            </div>
          </div>

          <div class="toy-controls" style="margin-top:0;padding-top:14px;">
            <span class="toy-hint">Tip: Turn on 🙈 Blind Listen first, hit 🔊 Listen All, or tap 🔁 on any tricky sentence to loop it!</span>
            <button class="${isStudied() ? 'btn-secondary' : 'btn-primary'}" id="rd-mark-studied">
              ${isStudied() ? '✓ Studied (点击可取消标记)' : '✓ Mark Stage as Studied (标记本阶已精读)'}
            </button>
          </div>
        </div>
      `;

      container.querySelector('#rd-toggle-blind').addEventListener('click', () => {
        blindMode = !blindMode;
        revealedLines = new Set();
        Audio.play('click');
        render();
      });
      container.querySelector('#rd-toggle-hl').addEventListener('click', () => { showHighlights = !showHighlights; Audio.play('click'); render(); });
      container.querySelector('#rd-toggle-zh').addEventListener('click', () => { showZh = !showZh; Audio.play('click'); render(); });
      container.querySelector('#rd-pause-cycle').addEventListener('click', () => {
        const nextIdx = (pauseSteps.indexOf(shadowPauseMs) + 1) % pauseSteps.length;
        shadowPauseMs = pauseSteps[nextIdx];
        Audio.play('click');
        render();
      });
      container.querySelector('#rd-speak-all').addEventListener('click', () => {
        loopingIdx = -1;
        const ok = Audio.speakQueue(stage.reading.lines, {
          pauseMs: 450,
          onLineStart: (idx) => updateActiveHighlight(idx),
          onDone: () => updateActiveHighlight(-1)
        });
        if (!ok && typeof window.showBookToast === 'function') window.showBookToast('🔇 Speech muted or unavailable');
      });
      container.querySelector('#rd-shadow-play').addEventListener('click', () => {
        loopingIdx = -1;
        if (typeof window.showBookToast === 'function') {
          window.showBookToast(`🗣️ Shadow Mode: repeat aloud during each ${(shadowPauseMs / 1000).toFixed(1)}s pause!`);
        }
        const ok = Audio.speakQueue(stage.reading.lines, {
          pauseMs: shadowPauseMs,
          onLineStart: (idx) => updateActiveHighlight(idx),
          onDone: () => updateActiveHighlight(-1)
        });
        if (!ok && typeof window.showBookToast === 'function') window.showBookToast('🔇 Speech muted or unavailable');
      });
      container.querySelector('#rd-stop-audio').addEventListener('click', () => {
        Audio.stop();
        loopingIdx = -1;
        updateActiveHighlight(-1);
        render();
      });
      container.querySelectorAll('[data-rd-loop]').forEach((btn) =>
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const idx = Number(btn.dataset.rdLoop);
          if (loopingIdx === idx) {
            Audio.stop();
            loopingIdx = -1;
            updateActiveHighlight(-1);
            render();
            return;
          }
          loopingIdx = idx;
          updateActiveHighlight(idx);
          const ok = Audio.speakLoop(stage.reading.lines[idx], {
            pauseMs: shadowPauseMs,
            onDone: () => { loopingIdx = -1; }
          });
          if (!ok && typeof window.showBookToast === 'function') window.showBookToast('🔇 Speech muted or unavailable');
          render();
        })
      );
      container.querySelectorAll('[data-rd-line]').forEach((row) =>
        row.addEventListener('click', () => {
          const idx = Number(row.dataset.rdLine);
          loopingIdx = -1;
          if (blindMode && !revealedLines.has(idx)) {
            revealedLines.add(idx);
            render();
          }
          updateActiveHighlight(idx);
          speakSafe(stage.reading.lines[idx]);
        })
      );
      container.querySelector('#rd-mark-studied').addEventListener('click', () => { onToggleStudied(stage.id); render(); });
    }

    render();
  }

  return {
    renderParaphrasePrismToy,
    renderChunkSignpostToy,
    renderSentenceScalpelToy,
    renderParagraphRadarToy,
    renderWordRegisterToy,
    renderLogicHedgingToy,
    renderTopicAtlasToy,
    renderMultiLensToy,
    renderSpeakingFlowToy,
    renderTrendProcessToy,
    renderMicroReading
  };
})();
