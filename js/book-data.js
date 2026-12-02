/* ==========================================================================
   Living IELTS · Academic Foundation (8-Stage Pure Input Architecture)
   Part I: Stages 0–3 (Paraphrase DNA · Sound & Connected Speech ·
           Long-Sentence Scalpel · Paragraph Flow & Reference Chains)
   ========================================================================== */

window.BOOK_DATA = {
  meta: {
    title: 'Living IELTS · Academic Foundation',
    subtitle: '3-Layer, 10-Stage Pure Input Architecture for IELTS Academic',
    seedSummary:
      'Before touching mock exams, build the complete 3-layer, 10-stage Academic input architecture: Layer I (Decoding: Paraphrase, Sound, Long Sentences, Paragraph Flow), Layer II (Reasoning & Lexicon: Word Families & Register, Hedging, 10 Topic Worlds / 60 Collocations), and Layer III (Synthesis & Visuals: Multi-Lens Perspective, Spoken Buffers, Data/Proportions/Maps). Zero tests — includes Global Lexical Vault, Starred Playlist & Shadow-Read Player.'
  },

  stages: [
    /* ======================================================================
       STAGE 0: CORE SEED — PARAPHRASE DNA (10 Concepts × 3 Shells = 30)
       ====================================================================== */
    {
      id: 'seed',
      layer: 'Layer I · Decoding Engine (输入解码层)',
      kicker: 'Stage 0 · Core Seed (核心种子)',
      shortTitle: 'Paraphrase DNA (同义转述基因)',
      title: 'The Core Seed: Paraphrase DNA (意思不变，外壳全换)',
      levelTag: 'All 4 Papers',
      papers: ['Listening', 'Reading', 'Writing', 'Speaking'],
      subtitle:
        'In IELTS Academic Listening and Reading, the exact word in the prompt almost never appears in the audio or passage. Build the reflex of mapping 1 core concept to its 3 Academic shells.',
      tensionLabel: 'Why Does Every IELTS Skill Grow From Here? (为什么雅思一切基本功从这里长出？)',
      tensionText:
        'Memorizing isolated A–Z vocabulary lists fails in IELTS because the exam tests conceptual equivalence (同义等价). When you hear "skyrocketed" in Listening, read "experienced an unprecedented surge" in Reading, and write "climbed sharply" in Task 1, your brain is operating on ONE shared concept.',
      toyType: 'paraphrase_prism',
      toyName: 'Paraphrase Prism (同义转述棱镜)',
      toyBadge: 'Input Lab · 10 Concepts × 3 Shells',
      modules: [
        'Concept-First Mapping (概念先行，而非死记单词)',
        'Listening vs. Reading vs. Data Register Shells (三栖外壳切换)'
      ],
      insightTitle: 'Never Store One Word Alone — Store a 3-Shell Concept Cluster',
      insightBody:
        'Whenever you encounter a common idea like "increase", "cause", or "prevent", immediately anchor its spoken/listening shell, its formal reading shell, and its data/chart shell together. One concept unlocks all four papers.',
      boundaryTitle: 'Input Closure & Next Growth (当下输入闭环与下一步)',
      boundaryBody:
        'You now see how IELTS disguises identical meanings across 30 tri-register shells. Next, in Stage 1, train your ears to catch these paraphrases inside fast spoken Academic monologues using breath-chunks, signposts, and connected speech.',
      concepts: [
        {
          id: 'increase',
          label: '📈 Increase / Grow (上升/增长)',
          coreZh: '核心概念：数量、比例或程度的上升',
          shells: [
            { reg: '🎧 Listening / Spoken (听力口语)', phrase: 'shoot up / climb steadily', ex: 'Tuition fees have shot up over the past decade.' },
            { reg: '📖 Academic Reading (学术阅读)', phrase: 'surge / escalate / proliferate', ex: 'Urban populations have proliferated since the 1990s.' },
            { reg: '📊 Data & Chart (图表描述)', phrase: 'experience a marked upward trend', ex: 'Solar output experienced a marked upward trend.' }
          ]
        },
        {
          id: 'cause',
          label: '⚡ Cause / Trigger (导致/引发)',
          coreZh: '核心概念：A 引发或促成 B 的发生',
          shells: [
            { reg: '🎧 Listening / Spoken (听力口语)', phrase: 'bring about / spark off', ex: 'The new policy brought about a shift in commuting habits.' },
            { reg: '📖 Academic Reading (学术阅读)', phrase: 'precipitate / give rise to / stem from', ex: 'Soil erosion often stems from intensive farming.' },
            { reg: '📊 Data & Chart (图表描述)', phrase: 'account for / drive growth in', ex: 'Renewable subsidies drove growth in wind capacity.' }
          ]
        },
        {
          id: 'reduce',
          label: '🛡️ Reduce / Prevent (减少/缓解)',
          coreZh: '核心概念：削弱负面影响或阻止某事发生',
          shells: [
            { reg: '🎧 Listening / Spoken (听力口语)', phrase: 'cut down on / hold back', ex: 'Cities are trying to cut down on single-use plastics.' },
            { reg: '📖 Academic Reading (学术阅读)', phrase: 'mitigate / alleviate / curb', ex: 'Wetlands help mitigate the impact of seasonal flooding.' },
            { reg: '📊 Data & Chart (图表描述)', phrase: 'decline modestly / fall by a third', ex: 'Coal consumption declined modestly after 2015.' }
          ]
        },
        {
          id: 'common',
          label: '🌍 Common / Widespread (普遍/常见)',
          coreZh: '核心概念：在人群或地区中广泛存在',
          shells: [
            { reg: '🎧 Listening / Spoken (听力口语)', phrase: 'pretty common / all over the place', ex: 'Remote internships are pretty common in tech now.' },
            { reg: '📖 Academic Reading (学术阅读)', phrase: 'ubiquitous / prevalent / pervasive', ex: 'Microplastics have become ubiquitous in marine ecosystems.' },
            { reg: '📊 Data & Chart (图表描述)', phrase: 'the vast majority / predominantly', ex: 'The vast majority of respondents favoured hybrid work.' }
          ]
        },
        {
          id: 'important',
          label: '💎 Important / Essential (关键/重要)',
          coreZh: '核心概念：起决定性作用、不可或缺',
          shells: [
            { reg: '🎧 Listening / Spoken (听力口语)', phrase: 'play a huge part / count for a lot', ex: 'Early sleep habits play a huge part in memory.' },
            { reg: '📖 Academic Reading (学术阅读)', phrase: 'pivotal / indispensable / paramount', ex: 'Peer review remains indispensable to scientific credibility.' },
            { reg: '📊 Data & Chart (图表描述)', phrase: 'the primary driver / the leading factor', ex: 'Affordability was the primary driver of housing choice.' }
          ]
        },
        {
          id: 'problem',
          label: '⚠️ Problem / Drawback (隐患/局限)',
          coreZh: '核心概念：缺陷、障碍或负面代价',
          shells: [
            { reg: '🎧 Listening / Spoken (听力口语)', phrase: 'a major headache / a downside', ex: 'Traffic noise is a major headache for inner-city schools.' },
            { reg: '📖 Academic Reading (学术阅读)', phrase: 'pitfall / impediment / detrimental effect', ex: 'Lack of funding poses a serious impediment to field trials.' },
            { reg: '📊 Data & Chart (图表描述)', phrase: 'a notable bottleneck / lag behind', ex: 'Rural broadband speeds continue to lag behind urban areas.' }
          ]
        },
        {
          id: 'change',
          label: '🔄 Change / Shift (变化/转型)',
          coreZh: '核心概念：结构、习惯或趋势的根本转变',
          shells: [
            { reg: '🎧 Listening / Spoken (听力口语)', phrase: 'turn into / switch over to', ex: 'Many shoppers have switched over to second-hand apps.' },
            { reg: '📖 Academic Reading (学术阅读)', phrase: 'undergo a transformation / evolve', ex: 'Public libraries have undergone a profound transformation.' },
            { reg: '📊 Data & Chart (图表描述)', phrase: 'experience a structural shift in', ex: 'Employment experienced a structural shift toward services.' }
          ]
        },
        {
          id: 'prove',
          label: '🔍 Show / Prove (表明/证实)',
          coreZh: '核心概念：数据、实验或事实支持某个结论',
          shells: [
            { reg: '🎧 Listening / Spoken (听力口语)', phrase: 'point to / back up', ex: 'Several surveys point to a drop in daily reading.' },
            { reg: '📖 Academic Reading (学术阅读)', phrase: 'demonstrate / substantiate / corroborate', ex: 'Ice-core samples corroborate earlier climate models.' },
            { reg: '📊 Data & Chart (图表描述)', phrase: 'indicate / reflect a clear link', ex: 'The figures reflect a clear link between density and transit use.' }
          ]
        },
        {
          id: 'contrast',
          label: '⚖️ Differ / Contrast (差异/对比)',
          coreZh: '核心概念：两组对象在趋势或特征上的明显分歧',
          shells: [
            { reg: '🎧 Listening / Spoken (听力口语)', phrase: 'stand out from / be worlds apart', ex: 'Nordic classrooms are worlds apart from test-prep hubs.' },
            { reg: '📖 Academic Reading (学术阅读)', phrase: 'diverge sharply / stand in stark contrast', ex: 'Rural outcomes diverge sharply from metropolitan averages.' },
            { reg: '📊 Data & Chart (图表描述)', phrase: 'outnumber / exceed by a wide margin', ex: 'Female graduates outnumbered male peers by a wide margin.' }
          ]
        },
        {
          id: 'duration',
          label: '⏳ Temporary vs. Long-Term (短期与持久)',
          coreZh: '核心概念：现象是昙花一现还是长期持续',
          shells: [
            { reg: '🎧 Listening / Spoken (听力口语)', phrase: 'short-lived / in the long run', ex: 'The price drop proved short-lived once winter arrived.' },
            { reg: '📖 Academic Reading (学术阅读)', phrase: 'transient / enduring / persistent', ex: 'Persistent groundwater depletion threatens arid basins.' },
            { reg: '📊 Data & Chart (图表描述)', phrase: 'a brief spike / a sustained trajectory', ex: 'After a brief spike in 2021, demand resumed a sustained trajectory.' }
          ]
        }
      ],
      reading: {
        title: '📖 Academic Micro-Reading 0: How Cities Quietly Cool Down',
        lines: [
          'Over the past two decades, urban heatwaves have escalated across densely built capitals.',
          'While air conditioning offers instant relief, its heavy energy demand can precipitate grid strain.',
          'To mitigate this bottleneck, planners increasingly rely on reflective roofs and shaded corridors.',
          'Recent satellite measurements corroborate that green canopies lower street temperatures by several degrees.',
          'In stark contrast, bare asphalt districts continue to experience persistent night-time heat retention.',
          'Such low-tech measures now play a pivotal role in keeping urban neighbourhoods liveable in the long run.'
        ],
        zh: [
          '过去二十年间，建筑密集的首府城市中热浪频发且不断升级（escalated = increase）。',
          '虽然空调能带来即时降温，但其高能耗往往会引发（precipitate = cause）电网负荷过载。',
          '为缓解（mitigate = reduce）这一瓶颈（bottleneck = problem），规划者正越来越多地采用反光屋顶与林荫走廊。',
          '近期的卫星测量证实（corroborate = prove），绿色树冠能将街道温度降低数度。',
          '形成鲜明对比的是（In stark contrast），裸露沥青街区依然持续经历夜间蓄热（persistent = long-term）。',
          '这类低技术手段如今在长期维持街区宜居性方面发挥着关键（pivotal = important）作用。'
        ],
        highlights: ['escalated', 'precipitate', 'mitigate', 'bottleneck', 'corroborate', 'In stark contrast', 'persistent', 'pivotal role']
      },
      chunks: [
        { en: 'stem from intensive use', zh: '源于过度使用（cause 的阅读外壳）' },
        { en: 'corroborate earlier findings', zh: '证实早先的研究发现（prove 的高阶外壳）' },
        { en: 'diverge sharply from', zh: '与……产生明显分歧（contrast 的阅读外壳）' },
        { en: 'play a pivotal role in', zh: '在……中起关键作用（important 的三栖表达）' },
        { en: 'mitigate the impact of', zh: '减轻……的影响（reduce 的阅读高频）' },
        { en: 'undergo a profound transformation', zh: '经历深刻转型（change 的高阶外壳）' }
      ]
    },

    /* ======================================================================
       STAGE 1: ACOUSTIC CHUNKS, SIGNPOSTS & CONNECTED SPEECH
       ====================================================================== */
    {
      id: 'stage1',
      layer: 'Layer I · Decoding Engine (输入解码层)',
      kicker: 'Stage 1 · Sound Architecture (声音切片与连读)',
      shortTitle: 'Chunks, Signposts & Linking (意群·路标·连读)',
      title: 'Sound Architecture: Breath Chunks, Lecture Signposts & Connected Speech',
      levelTag: 'Listening · Speaking',
      papers: ['Listening', 'Speaking'],
      subtitle:
        'Why do you know every word on paper yet miss it in Listening Part 1–4? Because natural speech travels in rhythmic breath chunks, drops verbal signposts, and blends words together via linking & weak forms.',
      tensionLabel: 'What Tension Forced This to Grow? (上一阶遇到了什么张力？)',
      tensionText:
        'Knowing paraphrases on paper is not enough when a lecturer speaks at 150 words per minute with consonant-vowel linking ("an_aim"), dropped sounds ("nex(t) week"), and unstressed function words ("could_of").',
      toyType: 'chunk_signpost',
      toyName: 'Acoustic Chunk, Signpost & Linking Lab (意群·路标·连读三合一实验室)',
      toyBadge: '3 Input Labs · 6 Excerpts · 9 Signposts · 6 Linking Rules',
      modules: [
        'Breath-Group Chunking (按意群呼吸节奏听)',
        '9 Lecture Signposts & 6 Connected-Speech Rules (讲座路标与连读弱读)'
      ],
      insightTitle: 'English Sounds Blend Across Word Boundaries — Listen for Stress Peaks & Signposts',
      insightBody:
        'Speakers stress content nouns/verbs and compress grammar glue ("have to" → "hafta", "turn off" → "tur-noff"). Lock onto stressed peaks and verbal signposts ("Having said that..."), and fast speech turns crystal clear.',
      boundaryTitle: 'Input Closure & Next Growth (当下输入闭环与下一步)',
      boundaryBody:
        'Your ear now decodes breath chunks, 9 speaker pivots, and connected speech blending. Next, in Stage 2, bring that same structural vision to 40-word Academic Reading sentences.',
      chunkExcerpts: [
        {
          title: '🎓 Lecture Excerpt 1: Coral Reef Recovery (海洋生态讲座)',
          raw: 'Contrary to earlier predictions, coral colonies near deep cold currents actually recovered far faster than shallow reefs, largely because cooler water reduced bleaching stress.',
          chunks: [
            { text: 'Contrary to earlier predictions,', role: 'signpost' },
            { text: 'coral colonies near deep cold currents', role: 'chunk' },
            { text: 'actually recovered far faster', role: 'chunk' },
            { text: 'than shallow reefs,', role: 'chunk' },
            { text: 'largely because', role: 'signpost' },
            { text: 'cooler water reduced bleaching stress.', role: 'chunk' }
          ],
          note: 'Notice how the speaker pauses right after "predictions," and speeds lightly through "near deep cold currents" as one single noun picture.'
        },
        {
          title: '🏛️ Tutorial Excerpt 2: Museum Lighting (校园讨论课)',
          raw: 'We originally planned to install bright spotlights along the main hall; having said that, the conservation team warned us that UV exposure could fade the textiles.',
          chunks: [
            { text: 'We originally planned', role: 'signpost' },
            { text: 'to install bright spotlights along the main hall;', role: 'chunk' },
            { text: 'having said that,', role: 'signpost' },
            { text: 'the conservation team warned us', role: 'chunk' },
            { text: 'that UV exposure could fade the textiles.', role: 'chunk' }
          ],
          note: '"We originally planned..." signals a past idea that is about to be overturned right after "having said that,"!'
        },
        {
          title: '🔬 Lab Briefing 3: Battery Recycling (工程实验室)',
          raw: 'What this boils down to is simple: recovering lithium from spent cells is no longer a chemistry problem, it is primarily a sorting and logistics challenge.',
          chunks: [
            { text: 'What this boils down to is simple:', role: 'signpost' },
            { text: 'recovering lithium from spent cells', role: 'chunk' },
            { text: 'is no longer a chemistry problem,', role: 'chunk' },
            { text: 'it is primarily', role: 'signpost' },
            { text: 'a sorting and logistics challenge.', role: 'chunk' }
          ],
          note: '"What this boils down to is..." tells your ear: ignore the messy details before this — the core takeaway is coming right now.'
        },
        {
          title: '📜 History Seminar 4: Early Printing (历史研讨)',
          raw: 'By the mid-fifteenth century, moveable metal type had cut book prices dramatically, which in turn allowed ordinary merchants—not just scholars—to own personal libraries.',
          chunks: [
            { text: 'By the mid-fifteenth century,', role: 'chunk' },
            { text: 'moveable metal type had cut book prices dramatically,', role: 'chunk' },
            { text: 'which in turn allowed', role: 'signpost' },
            { text: 'ordinary merchants—not just scholars—to own', role: 'chunk' },
            { text: 'personal libraries.', role: 'chunk' }
          ],
          note: '"which in turn allowed..." links cause to downstream effect, while "not just scholars" adds a crisp contrast.'
        },
        {
          title: '🧠 Psychology Talk 5: Decision Fatigue (认知心理学)',
          raw: 'Incidentally, judges weren’t harsher out of malice; rather, repeated morning hearings drained their mental energy until they defaulted to the safest refusal.',
          chunks: [
            { text: 'Incidentally,', role: 'signpost' },
            { text: 'judges weren’t harsher out of malice;', role: 'chunk' },
            { text: 'rather,', role: 'signpost' },
            { text: 'repeated morning hearings drained their mental energy', role: 'chunk' },
            { text: 'until they defaulted to the safest refusal.', role: 'chunk' }
          ],
          note: '"Incidentally" sounds casual, yet "rather" immediately signals the true explanation!'
        },
        {
          title: '🏙️ Architecture Studio 6: Acoustic Timber (建筑声学)',
          raw: 'You might wonder why timber concert halls sound warmer than concrete ones; the reason lies in how porous wood fibres absorb harsh high frequencies.',
          chunks: [
            { text: 'You might wonder why', role: 'signpost' },
            { text: 'timber concert halls sound warmer than concrete ones;', role: 'chunk' },
            { text: 'the reason lies in', role: 'signpost' },
            { text: 'how porous wood fibres absorb harsh high frequencies.', role: 'chunk' }
          ],
          note: 'Lecturers frequently ask a mini-question ("You might wonder why...") right before delivering the exact mechanism.'
        }
      ],
      signposts: [
        { cue: 'Contrary to popular belief / Earlier studies assumed...', functionTag: '🔄 Myth-Busting Pivot (推翻旧认知)', whatNext: 'Discard the old belief — the speaker is about to state what actually happened.', ex: 'Contrary to popular belief, medieval diets were surprisingly diverse.' },
        { cue: 'Having said that / Be that as it may...', functionTag: '⚖️ Polite Contrast (礼貌转折修正)', whatNext: 'Everything before this was valid, yet a major limitation or exception follows.', ex: 'The vaccine is cheap to produce; having said that, cold-chain storage remains tricky.' },
        { cue: 'In other words / Put simply / What this boils down to is...', functionTag: '🎯 Core Summary (划重点/白话总结)', whatNext: 'The speaker is translating dense jargon into one crystal-clear takeaway.', ex: 'What this boils down to is that sleep consolidates fragile daytime memories.' },
        { cue: 'That is to say / Namely...', functionTag: '📌 Exact Definition (精确下定义)', whatNext: 'An exact specification, name, or number is about to clarify the previous phrase.', ex: 'Two regions bore the brunt of the drought, namely the southern plains and coastal valleys.' },
        { cue: 'Actually, come to think of it / Wait—let me rephrase that...', functionTag: '✂️ Self-Correction (口误改口信号)', whatNext: 'Cancel the detail you just heard! The real figure or fact comes immediately after.', ex: 'The workshop starts on Tuesday—wait, let me check—actually it has moved to Thursday.' },
        { cue: 'By the same token / Likewise...', functionTag: '🔗 Parallel Extension (同类延伸)', whatNext: 'The same rule or pattern applies to a second group or case.', ex: 'Noise disrupts bird song; by the same token, artificial light alters insect navigation.' },
        { cue: 'Which in turn / Consequently...', functionTag: '➡️ Downstream Result (连锁后果)', whatNext: 'Cause is finished — listen closely for the chain-reaction outcome.', ex: 'Warmer winters reduced snowpack, which in turn lowered summer river levels.' },
        { cue: 'As an aside / Incidentally...', functionTag: '💬 Side Note / Digression (插播补充)', whatNext: 'Brief background tangent — don\'t confuse it with the main thesis, though numbers here still matter.', ex: 'Incidentally, the same sensor was originally designed for deep-sea submarines.' },
        { cue: 'So why does this matter? / You might wonder why...', functionTag: '❓ Rhetorical Cue (设问引出核心)', whatNext: 'The speaker is about to answer their own question with the key explanation.', ex: 'So why does this matter? Because even tiny temperature shifts alter insect timing.' }
      ],
      connectedSpeech: [
        { rule: 'C + V Linking (辅音+元音连读)', written: 'an aim / look at it / turn off', heardAs: 'a-naim · loo-ka-tit · tur-noff', ex: 'We need an aim to look at it before we turn off the rig.', tip: 'Final consonants jump onto the next vowel — never expect a crisp gap between words.' },
        { rule: 'T / D Elision (爆破音吞音)', written: 'next week / last month / old building', heardAs: 'nex-week · las-month · ol-building', ex: 'The last month in the old building ends next week.', tip: 'When /t/ or /d/ sits between two consonants, native speakers silently drop it.' },
        { rule: 'Weak Form Modals (情态动词弱读)', written: 'could have / should have / might have', heardAs: 'could-əv · should-əv · might-əv', ex: 'They could have checked the sensor earlier.', tip: '"have" shrinks to a soft /əv/ — never confuse it with "of"!' },
        { rule: 'Intrusive /r/ in British English (英音加 r 连读)', written: 'law and order / idea of / China and', heardAs: 'law-r-and order · idea-r-of', ex: 'The idea of law and order shaped early towns.', tip: 'In UK/Australian IELTS audio, speakers often insert a light /r/ between two open vowels.' },
        { rule: 'Function-Word Schwa /ə/ (虚词央元音弱化)', written: 'for a / to the / at an', heardAs: 'fə-rə · tə-ðə · ə-tən', ex: 'Wait for a minute at the entrance to the lab.', tip: 'Prepositions and articles shrink to ultra-fast /ə/ beats between stressed nouns.' },
        { rule: 'Contrastive Stress (对比重音)', written: 'I said FIFteen, not FIFty.', heardAs: 'Strong stress on the differing syllable', ex: 'We booked fifteen seats, not fifty, for the seminar.', tip: 'Listening Part 1–2 loves number traps — listen for which syllable gets the pitch jump.' }
      ],
      reading: {
        title: '🎧 Academic Micro-Reading 1: Listening to the Architecture of a Talk',
        lines: [
          'Contrary to popular belief, fluent listening rarely depends on catching every single syllable.',
          'Instead, experienced listeners track breath groups and lock onto verbal signposts.',
          'When a speaker pauses after "having said that," your ear knows a polite caveat is arriving immediately.',
          'At the same time, connected speech blends adjacent words so "next week" sounds like a single beat.',
          'Incidentally, speakers also use self-corrections like "actually" to overwrite an earlier slip.',
          'What this boils down to is simple: train your ear for structure, and the missing words fill themselves in.'
        ],
        zh: [
          '与普遍认知相反（推翻旧认知路标），流利的听力很少依赖听清每一个音节。',
          '相反，有经验的听者会追踪呼吸意群，并锁定口头路标词。',
          '当讲话者在“having said that”之后停顿，你的耳朵就知道一个礼貌的限定条件马上就到。',
          '与此同时，连读会把相邻单词融在一起，让“next week”听起来像一个单拍。',
          '顺便一提（插播路标），讲话者还会用“actually”之类的自我修正来覆盖刚才的口误。',
          '归根结底很简单（总结路标）：先训练耳朵捕捉结构，漏掉的词自然会在语境中补全。'
        ],
        highlights: ['Contrary to popular belief', 'Instead', 'having said that', 'connected speech', 'Incidentally', 'What this boils down to is']
      },
      chunks: [
        { en: 'Contrary to earlier predictions,', zh: '与早先预测相反（听力推翻信号）' },
        { en: 'Having said that,', zh: '话虽如此 / 不过（学术转折路标）' },
        { en: 'What this boils down to is...', zh: '归根结底是……（讲座划重点信号）' },
        { en: 'which in turn allowed...', zh: '这反过来使得……（连锁因果路标）' },
        { en: 'That is to say / Namely...', zh: '也就是说 / 即（精确下定义路标）' },
        { en: 'Actually, come to think of it...', zh: '其实仔细一想……（听力改口修正信号）' }
      ]
    },

    /* ======================================================================
       STAGE 2: LONG-SENTENCE SCALPEL (8 Authentic Academic Sentences)
       ====================================================================== */
    {
      id: 'stage2',
      layer: 'Layer I · Decoding Engine (输入解码层)',
      kicker: 'Stage 2 · Sentence Architecture (长难句骨架解剖)',
      shortTitle: 'Long-Sentence Scalpel (长难句剥洋葱)',
      title: 'Long-Sentence Scalpel: Peel Modifiers to Expose the Core (长难句剥洋葱)',
      levelTag: 'Reading Passage 1–3',
      papers: ['Reading', 'Writing'],
      subtitle:
        'IELTS Reading sentences routinely stretch to 40 words by stuffing relative clauses, participial modifiers, appositives, and parentheticals between Subject and Verb. Peel them off layer-by-layer to see the 6-word core.',
      tensionLabel: 'What Tension Forced This to Grow? (上一阶遇到了什么张力？)',
      tensionText:
        'When reading journals or IELTS Passage 2/3, reading linearly from left to right overloads short-term memory: by the time you finish a 20-word modifier in the middle of a sentence, you have forgotten who the Subject was and what Verb it belongs to.',
      toyType: 'sentence_scalpel',
      toyName: 'Academic Sentence Scalpel (长难句剥洋葱解剖台)',
      toyBadge: 'Input Lab · 8 Authentic Academic Sentences',
      modules: [
        'Subject–Verb Distance Bridging (跨越中间修饰，直连主谓宾主干)',
        'Modifier Layer Peeling (逐层剥离定语从句、分词短语与同位语)'
      ],
      insightTitle: 'Every 40-Word Academic Sentence Is a 6-Word Skeleton Wearing 3 Coats',
      insightBody:
        'Don\'t translate word by word! First spot the Subject and jump over commas, dashes, and "which/driven by" phrases to land on the Main Verb. Once you hold the 6-word skeleton, every modifier snaps cleanly into place.',
      boundaryTitle: 'Input Closure & Next Growth (当下输入闭环与下一步)',
      boundaryBody:
        'Single 40-word sentences no longer intimidate you. Next, in Stage 3, zoom out one level to Paragraph Flow & Reference Chains — seeing how 4 sentences glue together into a single Academic argument.',
      sentences: [
        {
          id: 's1',
          topic: '🌿 Urban Ecology (36 words → 8-word core)',
          coreSummary: 'Micro-forests cool surrounding streets faster than traditional parks.',
          zh: '主干：微型森林比传统公园更快地为周边街道降温。中间包裹了种植方式与测量依据两个修饰层。',
          segments: [
            { text: 'Compact urban micro-forests,', type: 'core', label: 'Subject' },
            { text: 'planted densely with native saplings along neglected highway medians,', type: 'part', label: 'Participle Modifier (分词修饰)' },
            { text: 'which were once dismissed as purely decorative,', type: 'rel', label: 'Relative Clause (非限定从句)' },
            { text: 'cool surrounding streets far faster than traditional parks.', type: 'core', label: 'Verb + Object' }
          ]
        },
        {
          id: 's2',
          topic: '🧠 Cognitive Science (38 words → 7-word core)',
          coreSummary: 'Sleep deprivation impairs creative problem-solving.',
          zh: '主干：睡眠剥夺会损害创造性解决问题的能力。主谓之间夹了一整段实验背景与插入语。',
          segments: [
            { text: 'Chronic sleep deprivation,', type: 'core', label: 'Subject' },
            { text: '—even when masked by high doses of morning caffeine—', type: 'paren', label: 'Parenthetical (破折号插入语)' },
            { text: 'measured across hundreds of university volunteers over six months,', type: 'part', label: 'Participle Modifier (分词修饰)' },
            { text: 'markedly impairs creative problem-solving.', type: 'core', label: 'Verb + Object' }
          ]
        },
        {
          id: 's3',
          topic: '🌊 Marine Archaeology (35 words → 7-word core)',
          coreSummary: 'The shipwreck reveals ancient Mediterranean trade routes.',
          zh: '主干：这艘沉船揭示了古代地中海贸易路线。主语后紧跟地点修饰与从句说明。',
          segments: [
            { text: 'A remarkably preserved Roman shipwreck,', type: 'core', label: 'Subject' },
            { text: 'resting undisturbed beneath two hundred metres of oxygen-poor silt,', type: 'part', label: 'Participle Modifier (分词修饰)' },
            { text: 'whose timber hull still held sealed olive-oil jars,', type: 'rel', label: 'Relative Clause (所有格定从)' },
            { text: 'reveals previously unknown Mediterranean trade routes.', type: 'core', label: 'Verb + Object' }
          ]
        },
        {
          id: 's4',
          topic: '⚡ Energy Economics (37 words → 8-word core)',
          coreSummary: 'Grid-scale batteries stabilise fluctuating renewable electricity.',
          zh: '主干：电网级储能电池稳定了波动的可再生能源电力。学会跳过“尽管……”与细节修饰直抓主干。',
          segments: [
            { text: 'Grid-scale lithium-iron batteries,', type: 'core', label: 'Subject' },
            { text: 'although still reliant on complex mineral supply chains,', type: 'paren', label: 'Concessive Insert (让步插入语)' },
            { text: 'deployed beside coastal wind farms across northern Europe,', type: 'part', label: 'Participle Modifier (分词修饰)' },
            { text: 'reliably stabilise fluctuating renewable electricity.', type: 'core', label: 'Verb + Object' }
          ]
        },
        {
          id: 's5',
          topic: '🩺 Public Health (34 words → 8-word core)',
          coreSummary: 'Community vaccination drives reduced seasonal hospital admissions.',
          zh: '主干：社区疫苗接种行动降低了季节性住院人数。中间穿插同位语解释与地理范围。',
          segments: [
            { text: 'Coordinated community vaccination drives,', type: 'core', label: 'Subject' },
            { text: 'a low-cost intervention piloted by rural clinics,', type: 'paren', label: 'Appositive (同位语解释)' },
            { text: 'which reached elderly residents before peak winter transmission,', type: 'rel', label: 'Relative Clause (时间定从)' },
            { text: 'sharply reduced seasonal hospital admissions.', type: 'core', label: 'Verb + Object' }
          ]
        },
        {
          id: 's6',
          topic: '🗣️ Linguistic Evolution (36 words → 8-word core)',
          coreSummary: 'Maritime trade networks reshaped coastal dialects.',
          zh: '主干：海上贸易网络重塑了沿海方言。跨越两个修饰语后直接落到主句动词 reshaped。',
          segments: [
            { text: 'Expanding maritime trade networks,', type: 'core', label: 'Subject' },
            { text: 'linking port cities separated by thousands of kilometres of open sea,', type: 'part', label: 'Participle Modifier (现在分词)' },
            { text: 'long before printed dictionaries existed,', type: 'paren', label: 'Time Clause (时间状语插入)' },
            { text: 'gradually reshaped coastal vocabulary and pronunciation.', type: 'core', label: 'Verb + Object' }
          ]
        },
        {
          id: 's7',
          topic: '📦 Supply-Chain Economics (35 words → 7-word core)',
          coreSummary: 'Container standardization lowered global shipping costs.',
          zh: '主干：集装箱标准化降低了全球航运成本。中间夹着“由……推动”和历史对比。',
          segments: [
            { text: 'Uniform steel shipping containers,', type: 'core', label: 'Subject' },
            { text: 'engineered to transfer seamlessly between ocean vessels, railcars, and lorries,', type: 'part', label: 'Participle Modifier (被动分词)' },
            { text: 'replacing slow manual dockside crating,', type: 'rel', label: 'Contrastive Clause (替代修饰)' },
            { text: 'slashed international freight costs by over half.', type: 'core', label: 'Verb + Object' }
          ]
        },
        {
          id: 's8',
          topic: '🔭 Deep-Space Astronomy (38 words → 7-word core)',
          coreSummary: 'Infrared telescopes detect faint early galaxies.',
          zh: '主干：红外望远镜探测到微弱的早期星系。跳过“运行在……”、“被尘埃遮蔽”即可秒懂核心。',
          segments: [
            { text: 'Space-borne infrared telescopes,', type: 'core', label: 'Subject' },
            { text: 'orbiting far beyond Earth’s heat-absorbing atmosphere,', type: 'part', label: 'Participle Modifier (现在分词)' },
            { text: 'where optical mirrors are blinded by cosmic dust clouds,', type: 'rel', label: 'Relative Clause (地点定从)' },
            { text: 'routinely detect light from the universe’s earliest galaxies.', type: 'core', label: 'Verb + Object' }
          ]
        }
      ],
      reading: {
        title: '🔬 Academic Micro-Reading 2: Reading Past the Noise',
        lines: [
          'Academic prose, shaped by centuries of scholarly convention, rarely places Subject and Verb side by side.',
          'Writers routinely insert qualifying phrases—often enclosed in commas or dashes—right before the main verb.',
          'Participial modifiers, designed to pack extra evidence into one sentence, further stretch that gap.',
          'Readers who pause on every modifier lose the thread before reaching the predicate.',
          'By skipping directly from the opening noun to the finite verb, the core claim snaps into focus.',
          'Once you hold that skeleton, every surrounding detail settles cleanly into its supporting role.'
        ],
        zh: [
          '受数百年学术写作传统塑造的学术散文，很少把主语和动词紧挨着放在一起。',
          '作者习惯在主句动词之前插入限定短语——常常用逗号或破折号隔开。',
          '旨在将额外证据塞进同一句话的分词修饰语，进一步拉长了主谓之间的距离。',
          '如果在每一个修饰语上都停顿纠结，读者在到达谓语之前就会丢失主线。',
          '直接从开头名词跳到主句限定动词，核心主张便会瞬间清晰。',
          '一旦抓住了这副骨架，周边所有细节都会自动归位到支撑角色上。'
        ],
        highlights: ['shaped by centuries of scholarly convention', 'often enclosed in commas or dashes', 'designed to pack extra evidence', 'lose the thread', 'core claim snaps into focus', 'supporting role']
      },
      chunks: [
        { en: 'which were once dismissed as...', zh: '曾一度被视为……（非限定从句插入）' },
        { en: 'engineered to transfer seamlessly...', zh: '被设计为无缝衔接……（被动分词修饰）' },
        { en: 'even when masked by...', zh: '即便被……所掩盖（破折号让步插入语）' },
        { en: 'markedly impairs / reveals...', zh: '显著损害 / 揭示……（跨越修饰后的主谓核心）' },
        { en: 'resting undisturbed beneath...', zh: '静静沉睡在……之下（分词后置修饰）' },
        { en: 'slashed international costs by half', zh: '将国际成本削减一半（强动词谓语核心）' }
      ]
    },

    /* ======================================================================
       STAGE 3: DISCOURSE ARCHITECTURE — PARAGRAPH FLOW & REFERENCE CHAINS
       ====================================================================== */
    {
      id: 'stage3',
      layer: 'Layer I · Decoding Engine (输入解码层)',
      kicker: 'Stage 3 · Discourse Architecture (段落推进与指代链)',
      shortTitle: 'Paragraph Flow & Reference (段落流与指代)',
      title: 'Discourse Architecture: Paragraph Flow & Reference Chains (段落逻辑流与指代链)',
      levelTag: 'Reading · Writing Task 2',
      papers: ['Reading', 'Writing'],
      subtitle:
        'Understanding isolated sentences is not enough for Reading Heading/Matching or Writing Coherence. See how 4 sentences lock together via Topic Sentences, Mechanisms, and Reference Anchors ("This", "Such", "The former").',
      tensionLabel: 'What Tension Forced This to Grow? (上一阶遇到了什么张力？)',
      tensionText:
        'Once you can dissect one 40-word sentence, the next wall is losing track across a 5-sentence paragraph: what does "This phenomenon" or "Such an approach" actually refer back to? And why does Sentence 1 always carry the paragraph\'s spine?',
      toyType: 'paragraph_radar',
      toyName: 'Paragraph Flow & Reference Chain Tracer (段落逻辑流与指代追踪器)',
      toyBadge: '2 Input Labs · 4 Paragraph Blueprints · 4 Reference Chains',
      modules: [
        'Topic Sentence → Mechanism → Evidence → Implication (学术段落推进骨)',
        'Backward Reference Anchors (This / Such / The former / Thereby 精准回指)'
      ],
      insightTitle: 'An Academic Paragraph Is a Relay Race — Every Sentence Hands a Baton to the Next',
      insightBody:
        'Never read Sentence 3 in isolation! Words like "Such measures", "This shift", or "The latter" are relay batons pointing directly back to a noun phrase in the previous sentence. Trace the baton, and paragraph headings plus essay cohesion click instantly.',
      boundaryTitle: 'Input Closure & Next Growth (当下输入闭环与下一步)',
      boundaryBody:
        'You now read paragraphs as connected relay chains rather than loose sentences. Next, in Stage 4, examine how Academic writers calibrate certainty and causal weight inside those arguments using Hedging & Causal Gears.',
      paragraphFlows: [
        {
          id: 'peel',
          name: '🏛️ 1. Claim → Mechanism → Evidence → Implication (标准论证流)',
          summary: 'The backbone of IELTS Reading Passage 2/3 & Writing Task 2 body paragraphs.',
          steps: [
            { role: '1. Topic Claim (主题句定调)', text: 'Mixed-use neighbourhoods measurably lower daily car dependency.', note: 'States the core claim upfront — skimming just this line tells you the whole paragraph\'s point.' },
            { role: '2. Mechanism (机制解释：为什么成立)', text: 'When grocery shops, clinics, and transit stops sit within a ten-minute walk, short errands no longer require private vehicles.', note: 'Explains the "how/why" behind Sentence 1.' },
            { role: '3. Concrete Evidence (实证支撑)', text: 'A 2023 study across twelve European districts found that residents in compact blocks drove 35% fewer kilometres per week.', note: 'Grounds the mechanism in measurable data.' },
            { role: '4. Broader Implication (外延推论)', text: 'Consequently, zoning reform offers a far more durable solution than widening suburban highways.', note: 'Closes the relay by connecting the finding to policy.' }
          ]
        },
        {
          id: 'problem_sol',
          name: '🔧 2. Problem → Root Cause → Mitigation → Caveat (问题解决流)',
          summary: 'Classic structure for environmental, urban, and policy passages.',
          steps: [
            { role: '1. Problem Statement (痛点呈现)', text: 'Coastal aquifers across southern deltas are experiencing accelerating saltwater intrusion.', note: 'Names the phenomenon clearly at the start.' },
            { role: '2. Root Cause (追因溯源)', text: 'This degradation stems primarily from unregulated borehole pumping during dry agricultural seasons.', note: '"This degradation" grabs the baton from "saltwater intrusion".' },
            { role: '3. Mitigation (缓解方案)', text: 'Managed aquifer recharge—piping surplus winter rainwater underground—has restored pressure in several pilot basins.', note: 'Introduces the active intervention.' },
            { role: '4. Realistic Caveat (谨慎限定)', text: 'Such interventions, however, require strict metering to prevent neighbouring farms from over-extracting.', note: '"Such interventions" points back to "managed aquifer recharge".' }
          ]
        },
        {
          id: 'myth_truth',
          name: '🔄 3. Old Assumption → Pivot → New Finding → Reason (破旧立新流)',
          summary: 'Frequent in IELTS Reading science & history discoveries.',
          steps: [
            { role: '1. Conventional View (旧观点)', text: 'For decades, archaeologists assumed early Polynesian voyages were accidental drifts driven by storms.', note: 'Sets up the target misconception.' },
            { role: '2. Contradictory Pivot (反证转折)', text: 'Computer wind simulations and replica canoes have overturned this passive-drift theory.', note: '"this passive-drift theory" summarizes Sentence 1 in 3 words.' },
            { role: '3. New Finding (新结论)', text: 'Instead, navigators deliberately sailed eastward against prevailing winds during brief seasonal reversals.', note: 'Delivers the actual discovery.' },
            { role: '4. Supporting Reason (支撑细节)', text: 'Doing so allowed crews to return home safely on reliable trade winds if no new islands appeared.', note: '"Doing so" refers to sailing against the wind first.' }
          ]
        },
        {
          id: 'compare',
          name: '⚖️ 4. Side A → Contrast → Side B → Synthesis (双边对比流)',
          summary: 'Ideal for comparing two technologies, policies, or demographic trends.',
          steps: [
            { role: '1. Side A Profile (A 方特征)', text: 'Solar photovoltaic panels deliver electricity at remarkably low cost during sunny midday hours.', note: 'Establishes the strength of Option A.' },
            { role: '2. Contrast Pivot (对比切入)', text: 'Yet peak household demand typically occurs after sunset, when solar output drops to zero.', note: 'Highlights the exact mismatch.' },
            { role: '3. Side B Complement (B 方互补)', text: 'Pumped-hydro reservoirs, by contrast, can store excess noon energy and release it within seconds at dusk.', note: '"by contrast" signals Option B\'s distinct role.' },
            { role: '4. Synthesis (整合结论)', text: 'Pairing the two technologies therefore bridges the daily gap between supply and demand.', note: '"the two technologies" locks both sides together.' }
          ]
        }
      ],
      referenceChains: [
        {
          title: '🔗 Chain 1: "This phenomenon" & "Such a shift"',
          context: 'Remote work expanded rapidly after 2020, freeing many specialists from daily commutes.',
          anchor: 'This phenomenon',
          target: 'Remote work expanding rapidly and freeing specialists from commutes',
          follow: 'has reshaped small-town housing markets far beyond major capitals.',
          tip: 'Never look for a single noun — "This phenomenon" often packages an ENTIRE preceding clause!'
        },
        {
          title: '🔗 Chain 2: "The former" vs. "The latter"',
          context: 'Universities must balance foundational research and vocational training.',
          anchor: 'The latter',
          target: 'vocational training (the second item mentioned)',
          follow: 'yields faster job placement, whereas the former drives long-term breakthroughs.',
          tip: 'Former = 1st item ("foundational research"); Latter = 2nd item ("vocational training").'
        },
        {
          title: '🔗 Chain 3: "Thereby + -ing"',
          context: 'Wetlands absorb heavy monsoon runoff like a natural sponge,',
          anchor: 'thereby',
          target: 'by absorbing heavy monsoon runoff',
          follow: 'shielding downstream neighbourhoods from flash floods.',
          tip: '"thereby" means "by doing what was just described" — it compresses a whole cause-effect bridge.'
        },
        {
          title: '🔗 Chain 4: "Those + modifier"',
          context: 'Students who annotate margins actively retain far more than',
          anchor: 'those',
          target: 'students (plural noun repeated cleanly)',
          follow: 'who merely highlight sentences passively.',
          tip: 'Academic English avoids repeating "students" or "countries" — it swaps in "those" (plural) or "that" (singular).'
        }
      ],
      reading: {
        title: '🏛️ Academic Micro-Reading 3: How Paragraphs Hold Together',
        lines: [
          'Effective academic paragraphs rarely jump randomly from one isolated fact to another.',
          'Instead, an opening topic sentence sets the direction, and each following line carries the baton forward.',
          'Writers achieve this cohesion through deliberate reference anchors such as "this shift" or "such measures."',
          'When comparing two competing methods, terms like "the former" and "the latter" prevent clumsy repetition.',
          'Similarly, a concluding link introduced by "thereby" ties concrete evidence back to its wider implication.',
          'Tracking these relay signals turns dense reading passages into clear, predictable logic maps.'
        ],
        zh: [
          '高效的学术段落很少从一个孤立事实随机跳到另一个事实。',
          '相反，开篇主题句定下方向，随后的每一句都把逻辑接力棒向前传递。',
          '作者通过刻意放置的指代锚点（如“this shift”或“such measures”）实现这种连贯性（cohesion）。',
          '在对比两种竞争方法时，“the former（前者）”与“the latter（后者）”能避免笨拙的重复。',
          '同样，由“thereby（从而）”引出的收尾连接会把具体证据重新系回更广泛的推论上。',
          '追踪这些接力信号，就能把晦涩的阅读文章变成清晰、可预测的逻辑地图。'
        ],
        highlights: ['topic sentence', 'cohesion', 'this shift', 'such measures', 'the former', 'the latter', 'thereby']
      },
      chunks: [
        { en: 'This phenomenon stems primarily from...', zh: '这一现象主要源于……（整句回指接力）' },
        { en: 'Such interventions, however, require...', zh: '然而，此类干预措施需要……（方案回指）' },
        { en: 'the former ... whereas the latter ...', zh: '前者……而后者……（双边精准回指）' },
        { en: 'thereby shielding / reducing...', zh: '从而保护/减少……（因果压缩衔接）' },
        { en: 'Doing so allowed teams to...', zh: '这样做使得团队能够……（动作回指接力）' },
        { en: 'those who actively annotate', zh: '那些主动做批注的人（复数代词替代重复）' }
      ]
    }
  ]
};
