/* ==========================================================================
   Living IELTS · Academic Foundation (3-Layer, 10-Stage Architecture)
   Layer III: Synthesis, Spoken Flow & Visual Literacy (Stages 7–9)
   Stage 7: Multi-Lens Perspective & Balanced Reasoning (NEW)
   Stage 8: Spoken Fluency, Intonation & Natural Buffers
   Stage 9: Visual Data, Proportions, Process & Map Evolution
   ========================================================================== */

(function () {
  if (!window.BOOK_DATA || !Array.isArray(window.BOOK_DATA.stages)) return;

  const layer3Stages = [
    /* ======================================================================
       STAGE 7: MULTI-LENS PERSPECTIVE & BALANCED REASONING (NEW!)
       ====================================================================== */
    {
      id: 'stage7',
      layer: 'Layer III · Synthesis & Visuals (整合·口语·视觉层)',
      kicker: 'Stage 7 · Multi-Lens Reasoning (多维思辨与观点装框)',
      shortTitle: 'Multi-Lens Perspective (多维视角思辨)',
      title: 'Thinking in Lenses: 4-Angle Academic Framing & Concession Bridges',
      levelTag: 'Writing Task 2 · Speaking Part 3',
      papers: ['Writing', 'Speaking', 'Reading'],
      subtitle:
        'Why do learners run out of ideas on abstract Academic topics? Because they stare at a topic from only ONE personal angle. Absorb how Academic thinkers rotate any issue through 4 lenses: Economic, Social, Environmental & Long-Term Feasibility.',
      tensionLabel: 'What Tension Forced This to Grow? (上一阶遇到了什么张力？)',
      tensionText:
        'Holding 60 topic collocations is useless if your mind goes blank when facing a complex policy issue ("Should governments subsidise green transit?"). Rotating 4 analytical lenses turns any single prompt into rich, nuanced Academic insight without memorizing templates.',
      toyType: 'multi_lens',
      toyName: '4-Lens Perspective Rotator & Concession Lab (多维视角与让步桥实验室)',
      toyBadge: '2 Input Labs · 4 Issues × 4 Lenses · 4 Concession Bridges',
      modules: [
        '4-Lens Academic Rotation (经济 · 社会公平 · 生态 · 长期可行性)',
        'Balanced Concession Bridges (先让步再升维的成熟思辨骨架)'
      ],
      insightTitle: 'Never Brainstorm Randomly — Rotate 4 Lenses and Concede One Fair Counterpoint',
      insightBody:
        'Any IELTS Academic topic unlocks instantly when you ask: (1) Who pays or benefits financially? (2) How does it affect social equity? (3) What is the ecological cost? (4) Will it still work in 10 years? Pairing your view with a calm concession ("Admittedly..., yet...") signals mature reasoning.',
      boundaryTitle: 'Input Closure & Next Growth (当下输入闭环与下一步)',
      boundaryBody:
        'You can now examine any Academic issue from four balanced angles instead of one-sided slogans. Next, in Stage 8, translate those sharp ideas into natural spoken cadence with Spoken Fluency & Thinking Buffers.',
      lensIssues: [
        {
          issue: '🚇 Making Public Transit Free for All Residents (城市公共交通全面免费)',
          lenses: [
            { tag: '💼 Economic Lens (经济账)', text: 'Eliminating fares removes ticketing overhead and boosts downtown retail footfall, though councils must replace lost farebox revenue through progressive taxation.' },
            { tag: '🤝 Social Equity Lens (社会公平)', text: 'Zero-fare buses directly relieve low-income commuters who spend a disproportionate share of wages on daily travel.' },
            { tag: '🌿 Environmental Lens (生态效益)', text: 'Lower cost barriers encourage occasional drivers to switch modes, gradually curbing tailpipe emissions.' },
            { tag: '⏳ Feasibility Lens (长期可行性)', text: 'Without parallel funding for frequency and reliability, free but overcrowded trains rarely persuade car owners to switch.' }
          ]
        },
        {
          issue: '🤖 Using AI Tutors in Secondary Schools (中学引入 AI 辅助导师)',
          lenses: [
            { tag: '💼 Economic Lens (经济账)', text: 'Adaptive software scales personalised feedback across large classes at a fraction of private-tutoring costs.' },
            { tag: '🤝 Social Equity Lens (社会公平)', text: 'Rural schools with teacher shortages stand to gain most, provided broadband access does not widen existing divides.' },
            { tag: '🧠 Cognitive Lens (认知发展)', text: 'Instant answers risk fostering passive dependency unless prompts guide students to reason step by step.' },
            { tag: '⏳ Feasibility Lens (长期可行性)', text: 'Sustainable classroom adoption hinges on training teachers to oversee ethical use rather than replacing human mentorship.' }
          ]
        },
        {
          issue: '✈️ Taxing Frequent Flyers to Fund Green Rail (对高频飞行者征税以补贴绿色铁路)',
          lenses: [
            { tag: '💼 Economic Lens (经济账)', text: 'A graduated levy targets frequent business travellers rather than penalising families taking a single annual holiday.' },
            { tag: '🤝 Social Equity Lens (社会公平)', text: 'Channelling aviation tax revenue into affordable regional rail redistributes mobility benefits more fairly.' },
            { tag: '🌿 Environmental Lens (生态效益)', text: 'Shifting short-haul flights onto electric rail delivers immediate, measurable reductions in per-passenger carbon output.' },
            { tag: '⏳ Feasibility Lens (长期可行性)', text: 'Cross-border coordination is essential; otherwise, airlines may simply reroute hub traffic through untaxed airports.' }
          ]
        },
        {
          issue: '🏛️ Charging Admission Fees at National Museums (国立博物馆是否应收取门票)',
          lenses: [
            { tag: '💼 Economic Lens (经济账)', text: 'Modest ticket income funds climate-controlled storage and specialist restoration when public budgets tighten.' },
            { tag: '🤝 Social Equity Lens (社会公平)', text: 'Free permanent galleries guarantee that cultural heritage remains a shared civic right rather than a luxury.' },
            { tag: '🌍 Tourism Lens (文旅平衡)', text: 'Timed ticketing helps manage peak tourist crowds and protects delicate manuscripts from excess humidity.' },
            { tag: '⏳ Feasibility Lens (长期可行性)', text: 'A hybrid model—free permanent wings alongside paid blockbuster exhibitions—reconciles access with financial resilience.' }
          ]
        }
      ],
      concessionBridges: [
        {
          pattern: 'Admittedly, [Fair Counterpoint]; nonetheless, [Stronger Main View].',
          zh: '诚然……；尽管如此，……（最稳健的学术让步桥）',
          ex: 'Admittedly, retrofitting historic buildings requires high upfront capital; nonetheless, lower heating bills recoup the cost within a decade.'
        },
        {
          pattern: 'While [Side A] holds clear merit in the short run, [Side B] proves more durable over time.',
          zh: '虽然 A 在短期颇具优势，但 B 从长远来看更具韧性（时间维度升维）',
          ex: 'While emergency road widening eases bottlenecks in the short run, investing in rail proves far more durable over time.'
        },
        {
          pattern: 'It would be simplistic to dismiss [Counterpoint]; yet [Core Condition] remains decisive.',
          zh: '简单否定反方过于片面；但核心前提依然起决定作用（防绝对化高阶句）',
          ex: 'It would be simplistic to dismiss privacy fears; yet transparent auditing remains decisive in earning public trust.'
        },
        {
          pattern: 'Rather than viewing A and B as mutually exclusive, policy-makers can integrate both.',
          zh: '与其将 A 与 B 视为非此即彼，政策制定者可以将二者整合（跳出二元对立）',
          ex: 'Rather than viewing heritage preservation and urban housing as mutually exclusive, planners can adapt upper floors into apartments.'
        }
      ],
      reading: {
        title: '🧭 Academic Micro-Reading 7: Thinking Beyond Binary Slogans',
        lines: [
          'Complex public debates rarely yield neat answers when viewed from a single narrow vantage point.',
          'Examining a proposal through economic, social, and ecological lenses immediately uncovers hidden trade-offs.',
          'Admittedly, bold reforms often encounter genuine short-term friction during their initial rollout.',
          'Yet it would be simplistic to dismiss a long-term investment solely because of early transition costs.',
          'Rather than viewing fiscal prudence and social equity as mutually exclusive, balanced policies align both.',
          'Ultimately, acknowledging a fair counterpoint strengthens an argument far more than ignoring it.'
        ],
        zh: [
          '从单一狭隘的视角审视复杂的公共议题，很少能得出令人信服的答案。',
          '通过经济、社会和生态多维透镜（lenses）剖析一项提案，能立刻揭示隐藏的权衡取舍（hidden trade-offs）。',
          '诚然（Admittedly），大胆的改革在初期推行时往往会遭遇真实的短期阻力。',
          '然而，仅因早期转型成本就简单否定（simplistic to dismiss）一项长期投资显然过于片面。',
          '与其将财政审慎与社会公平视为非此即彼（mutually exclusive），平衡的政策能够使二者协同。',
          '归根结底，承认一个合理的反方观点，远比刻意回避它更能增强论证的说服力。'
        ],
        highlights: ['vantage point', 'hidden trade-offs', 'Admittedly', 'simplistic to dismiss', 'mutually exclusive', 'fair counterpoint']
      },
      chunks: [
        { en: 'uncovers hidden trade-offs', zh: '揭示隐藏的权衡取舍（多维分析高频）' },
        { en: 'Admittedly, ...; nonetheless, ...', zh: '诚然……；尽管如此……（经典让步桥）' },
        { en: 'mutually exclusive', zh: '非此即彼 / 相互排斥的（跳出二元对立）' },
        { en: 'proves far more durable over time', zh: '从长远来看更具持久性（时间维度升维）' },
        { en: 'it would be simplistic to dismiss...', zh: '简单否定……会显得过于片面（思辨开篇）' },
        { en: 'reconciles access with resilience', zh: '在普惠与韧性之间取得兼顾（整合收尾）' }
      ]
    },

    /* ======================================================================
       STAGE 8: SPOKEN FLUENCY, INTONATION & NATURAL BUFFERS
       ====================================================================== */
    {
      id: 'stage8',
      layer: 'Layer III · Synthesis & Visuals (整合·口语·视觉层)',
      kicker: 'Stage 8 · Spoken Fluency Input (口语思维流·重音·缓冲语)',
      shortTitle: 'Spoken Flow & Buffers (口语延展与缓冲)',
      title: 'Spoken Fluency Input: 3-Step Idea Branching, Intonation & Thinking Buffers',
      levelTag: 'Speaking Part 1–3',
      papers: ['Speaking', 'Listening'],
      subtitle:
        'Great IELTS Speaking isn\'t memorized speeches — it is natural spoken rhythm. Absorb how fluent speakers buy thinking time without awkward pauses, branch any abstract question into 3 effortless beats, and use pitch to signal attitude.',
      tensionLabel: 'What Tension Forced This to Grow? (上一阶遇到了什么张力？)',
      tensionText:
        'Knowing multi-lens reasoning helps on paper, yet when asked an unexpected Speaking question, stiff essay prose sounds unnatural and flat monotone delivery hides your meaning. You need spoken extension rhythm, natural thinking buffers, and clear intonation.',
      toyType: 'speaking_flow',
      toyName: 'Spoken Extension, Buffer & Intonation Lab (口语延展·缓冲·语调实验室)',
      toyBadge: '3 Input Labs · 6 3-Step Trees · 10 Buffers · 4 Intonation Cues',
      modules: [
        '6 Three-Step Spoken Branches (缓冲立场 → 生活画面 → 宏观收尾)',
        '10 Natural Thinking Buffers & 4 Intonation/Stress Cues (自然缓冲与语调重音)'
      ],
      insightTitle: 'Buy 2 Seconds Gracefully With a Buffer, Walk 3 Beats, and Let Pitch Carry Attitude',
      insightBody:
        'When a Part 3 question catches you off guard, drop a human buffer ("Off the top of my head..."), give 1 direct answer, add 1 vivid everyday scene, and close with 1 balanced "that said" thought. Stress the contrast word aloud so your listener hears the nuance effortlessly.',
      boundaryTitle: 'Input Closure & Next Growth (当下输入闭环与下一步)',
      boundaryBody:
        'Your ears and tongue now share natural spoken cadence without robotic templates. One final input pillar remains in Stage 9: Visual Data, Proportions, Process & Map Evolution.',
      speakingBranches: [
        {
          topic: '🚲 Part 3: Should cities ban private cars in downtown centres?',
          steps: [
            { step: 'Beat 1 · Direct Stance + Buffer', text: 'To be honest, I wouldn’t support an outright ban overnight, though restricting them gradually makes a lot of sense.', note: '点睛：先给直接态度再加 though 让步，听起来像真实讨论而非背诵。' },
            { step: 'Beat 2 · Concrete Scene', text: 'Whenever I visit pedestrian-only streets, cafés feel livelier and the air is noticeably cleaner.', note: '点睛：用日常步行街的画面替代空洞大道理。' },
            { step: 'Beat 3 · Balanced Nuance', text: 'That said, cities have to upgrade night buses first so elderly residents aren’t left stranded.', note: '点睛：用 That said 拉出配套条件，逻辑自然立住。' }
          ]
        },
        {
          topic: '📱 Part 3: Do people rely too much on digital maps nowadays?',
          steps: [
            { step: 'Beat 1 · Direct Stance + Buffer', text: 'Off the top of my head, yes—we definitely lean on navigation apps far more than we used to.', note: '点睛：Off the top of my head 顺滑接住提问并留出 1 秒思考空间。' },
            { step: 'Beat 2 · Concrete Scene', text: 'I’ve noticed myself following a blue dot blindly without even remembering street names.', note: '点睛：自嘲式细节（只盯蓝点不记路名）极具真实感。' },
            { step: 'Beat 3 · Balanced Nuance', text: 'On the bright side, it frees up mental space when you’re navigating an unfamiliar city under time pressure.', note: '点睛：On the bright side 轻松翻转到积极面。' }
          ]
        },
        {
          topic: '📚 Part 1/2: Why do some people enjoy visiting quiet museums?',
          steps: [
            { step: 'Beat 1 · Direct Stance + Buffer', text: 'Well, I’d say it’s mostly about stepping out of the daily rush for an hour or two.', note: '点睛：Well, I’d say 降低书面感，立刻进入对话节奏。' },
            { step: 'Beat 2 · Concrete Scene', text: 'Standing in front of a centuries-old map or sculpture slows your attention down in a way scrolling never does.', note: '点睛：用“看古地图 vs 刷手机”制造鲜明生活对比。' },
            { step: 'Beat 3 · Balanced Nuance', text: 'Even if you don’t remember every date on the plaque, you walk out feeling strangely refreshed.', note: '点睛：Even if 让步收尾，真实又松弛。' }
          ]
        },
        {
          topic: '💼 Part 3: Is working from home better for young professionals?',
          steps: [
            { step: 'Beat 1 · Direct Stance + Buffer', text: 'I’m in two minds about this, actually—it really depends on how much mentorship someone needs.', note: '点睛：I’m in two minds + it depends 是 Part 3 黄金起手式。' },
            { step: 'Beat 2 · Concrete Scene', text: 'Early in a career, overhearing how senior colleagues handle tricky calls teaches you things no manual covers.', note: '点睛：overhearing（耳濡目染）精准命中职场新人成长痛点。' },
            { step: 'Beat 3 · Balanced Nuance', text: 'So a hybrid setup—maybe three days in person and two at home—probably strikes the healthiest balance.', note: '点睛：给出具体比例（3+2 混合制）收束全段。' }
          ]
        },
        {
          topic: '🛒 Part 3: Has online shopping changed how communities interact?',
          steps: [
            { step: 'Beat 1 · Direct Stance + Buffer', text: 'It’s definitely shifted the rhythm of local high streets, especially for small independent bookshops.', note: '点睛：直接切入具体街景（local high streets），不讲套话。' },
            { step: 'Beat 2 · Concrete Scene', text: 'You miss those casual five-minute chats with a shopkeeper who remembers what you bought last month.', note: '点睛：五分钟闲聊的具体细节把“社区感”具象化。' },
            { step: 'Beat 3 · Balanced Nuance', text: 'Looking at the bigger picture, though, small makers can now reach customers across the whole country.', note: '点睛：Looking at the bigger picture 自然升维到更大格局。' }
          ]
        },
        {
          topic: '🌱 Part 3: Should individuals or governments lead climate action?',
          steps: [
            { step: 'Beat 1 · Direct Stance + Buffer', text: 'If I had to pick, I’d say governments set the rails, while everyday habits keep the train moving.', note: '点睛：用轻量比喻（铺铁轨 vs 跑火车）一秒让考官记住。' },
            { step: 'Beat 2 · Concrete Scene', text: 'People are happy to recycle or cycle to work when safe bike lanes and clear bins are actually there.', note: '点睛：把宏大环保拉回“安全自行车道与清晰垃圾桶”。' },
            { step: 'Beat 3 · Balanced Nuance', text: 'At the end of the day, it boils down to making the greener choice the easiest default option.', note: '点睛：it boils down to 利落收束全段。' }
          ]
        }
      ],
      spokenBuffers: [
        { phrase: 'Off the top of my head...', useCase: 'Buying 2 seconds for a quick first thought (想到哪说到哪的缓冲)', ex: 'Off the top of my head, public libraries are the best free spaces in town.' },
        { phrase: 'I hadn’t really thought about it until now, but...', useCase: 'Handling an unexpected Part 3 abstract question (遇到偏题时的自然接话)', ex: 'I hadn’t really thought about it until now, but noise laws really shape sleep quality.' },
        { phrase: 'I’m in two minds about that...', useCase: 'Signalling a balanced two-sided view naturally (表达“各有道理/看情况”)', ex: 'I’m in two minds about cashless shops—fast for commuters, tough for seniors.' },
        { phrase: 'What really stands out to me is...', useCase: 'Spotlighting one vivid detail in Part 2 (口语描述聚焦亮点)', ex: 'What really stands out to me is how patient the local shopkeepers were.' },
        { phrase: 'That said / Having said that...', useCase: 'Adding a natural spoken contrast without "However" (口语顺滑转折)', ex: 'City flats are convenient; that said, thin walls can drive you crazy.' },
        { phrase: 'Looking at the bigger picture...', useCase: 'Zooming out to society/future in Part 3 (从个人拉升到宏观视角)', ex: 'Looking at the bigger picture, flexible hours help retain working parents.' },
        { phrase: 'To put it another way...', useCase: 'Clarifying your own point smoothly if you stumble (卡壳时换句话说)', ex: 'To put it another way, speed matters less than reliability.' },
        { phrase: 'It boils down to...', useCase: 'Wrapping up an answer crisply in 1 line (一句话利落收尾)', ex: 'At the end of the day, it boils down to whether people feel safe walking at night.' },
        { phrase: 'Case in point...', useCase: 'Dropping a crisp real-world example without "For example" (地道举例衔接)', ex: 'Public parks boost health—case in point, our local trail is packed every dawn.' },
        { phrase: 'By and large...', useCase: 'Making a natural spoken generalisation (口语化的“总体而言”)', ex: 'By and large, commuters prefer predictable trains over slightly faster ones.' }
      ],
      intonationCues: [
        { pattern: '↗️ Rising Tail on Lists, ↘️ Falling Tail on Finish', zh: '列举前三拍微微上扬，最后一项沉稳降调收束', ex: 'We checked the lighting, the seating, the acoustics, and the exit signs.' },
        { pattern: '⚡ Contrastive Pitch Jump (对比重音凸显)', zh: '重读两个对比词，瞬间听出核心立场', ex: 'It isn’t the COST that worries commuters—it’s the RELIABILITY.' },
        { pattern: '⏸️ Micro-Pause Before the Punchline (金句前半秒微停顿)', zh: '在关键结论前停顿 0.3 秒，比加快语速更有掌控感', ex: 'We tried three apps, and honestly—none of them beat a paper notebook.' },
        { pattern: '🌊 Dip-Rise on Polite Hedging (婉转对冲的波浪调)', zh: '语气先降再微升，表达“有一定道理，但还有下文”', ex: 'It sounds great in theory, though putting it into practice is another story.' }
      ],
      reading: {
        title: '🎙️ Academic Micro-Reading 8: Why Natural Rhythm Beats Memorized Scripts',
        lines: [
          'Fluency in academic conversation has very little to do with reciting polished essay paragraphs from memory.',
          'When speakers pause briefly and say "off the top of my head," they signal genuine real-time thinking.',
          'Listeners instinctively warm to ideas that move from a direct point into a concrete everyday example.',
          'Rather than forcing stiff connectors like "moreover," natural talk glides on phrases such as "that said."',
          'Even when two sides seem evenly matched, saying "I’m in two minds" keeps the tone thoughtful and authentic.',
          'Ultimately, steady pace and clear contrastive stress carry far more authority than rushed, over-rehearsed speed.'
        ],
        zh: [
          '学术口语中的流利度，与凭记忆背诵雕琢过的书面段落几乎毫无关系。',
          '当讲话者稍作停顿并说出“off the top of my head”时，传递的是真实、实时的思考信号。',
          '听者会本能地偏好从直接观点自然滑向具体日常例子的表达节奏。',
          '与其生硬地塞入“moreover”，自然口语更常借助“that said”这类轻量连接词顺滑过渡。',
          '即便正反两方势均力敌，一句“I’m in two minds”也能让语气显得沉思而真诚。',
          '归根结底，稳定的节奏与清晰的对比重音，远比匆忙背诵式的语速更有说服力。'
        ],
        highlights: ['off the top of my head', 'concrete everyday example', 'that said', 'I’m in two minds', 'steady pace', 'contrastive stress']
      },
      chunks: [
        { en: 'Off the top of my head...', zh: '凭第一反应来说……（自然买时间缓冲语）' },
        { en: 'I’m in two minds about...', zh: '我对这件事有点纠结/两面看……（双边口语）' },
        { en: 'What really stands out to me is...', zh: '最让我印象深刻的是……（Part 2 聚焦）' },
        { en: 'Looking at the bigger picture...', zh: '从更宏观的角度来看……（Part 3 升维）' },
        { en: 'By and large, commuters prefer...', zh: '总体而言，通勤者更偏爱……（自然概括）' },
        { en: 'At the end of the day, it boils down to...', zh: '说到底，核心在于……（口语利落收尾）' }
      ]
    },

    /* ======================================================================
       STAGE 9: VISUAL DATA, PROPORTIONS, PROCESS & MAP EVOLUTION
       ====================================================================== */
    {
      id: 'stage9',
      layer: 'Layer III · Synthesis & Visuals (整合·口语·视觉层)',
      kicker: 'Stage 9 · Visual & Spatial Input (趋势·比例·流程·地图)',
      shortTitle: 'Data, Proportions & Maps (数据·比例·地图)',
      title: 'Visual Literacy: Trends, Proportions, Processes & Map Evolution',
      levelTag: 'Writing Task 1 · Listening Maps',
      papers: ['Writing', 'Listening', 'Reading'],
      subtitle:
        'Connect every IELTS visual format directly to Academic English: 8 SVG trend curves, 6 pie/table proportion comparisons, 4 process mechanism flows, and 6 spatial/map-evolution patterns.',
      tensionLabel: 'What Tension Forced This to Grow? (上一阶遇到了什么张力？)',
      tensionText:
        'Academic charts, pie proportions, tables, process diagrams, and campus/town maps appear across Listening Part 2, Reading, and Writing Task 1. Without a visual-to-verbal reflex across ALL four visual types, learners drown in raw numbers.',
      toyType: 'trend_process',
      toyName: 'SVG Trend, Proportion, Process & Map Lab (图表·比例·流程·地图四合一)',
      toyBadge: '4 Input Labs · 8 Curves · 6 Proportions · 4 Flows · 6 Map Moves',
      modules: [
        '8 Visual Curve Shapes & 6 Proportion/Table Comparisons (走势与比例倍数)',
        '4 Process Flows & 6 Map/Spatial Evolution Verbs (流程机制与地图变迁)'
      ],
      insightTitle: 'Describe the Shape, Share, or Spatial Shift First — Never Narrate Every Raw Cell',
      insightBody:
        'Master all four Task 1 lenses in one place: Verb+Adverb or Adj+Noun for curves, fractions/multiples ("just under a third / roughly twice as high") for pies & tables, passive sequencers for processes, and compass anchors for maps.',
      boundaryTitle: 'Complete 3-Layer, 10-Stage Academic Foundation Achieved (三层10阶体系圆满闭环)',
      boundaryBody:
        'You have completed the full 3-layer, 10-stage IELTS Academic pure-input foundation. Use the Global Lexical Vault (🔍) and your Starred Playlist (⭐) anytime to review and shadow-read.',
      trends: [
        { id: 'surge', label: '🚀 Sharp Surge (急剧攀升)', path: 'M 15 110 Q 75 105, 115 68 T 205 18', color: '#0f9d68', verbForm: 'rose sharply / surged / climbed steeply', nounForm: 'experienced a dramatic surge / a sharp upward climb', ex: 'Solar installations surged threefold between 2018 and 2023.', tip: '注意：surge 本身已包含“猛烈上升”，切勿画蛇添足写成 surged dramatically。' },
        { id: 'plateau', label: '🏔️ Peak & Plateau (见顶后趋平)', path: 'M 15 105 L 85 24 L 205 26', color: '#0f766e', verbForm: 'peaked at X before plateauing', nounForm: 'reached a peak, followed by a steady plateau', ex: 'DVD rentals peaked at 68% in 2006 before plateauing briefly.', tip: '注意：peak 与 plateau 既可作动词（peaked at / plateaued），也可作名词。' },
        { id: 'decline', label: '📉 Gradual Decline (温和稳步下降)', path: 'M 15 26 Q 110 55, 205 104', color: '#dc2626', verbForm: 'declined steadily / tapered off', nounForm: 'witnessed a gradual downward trend', ex: 'Print newspaper readership declined steadily over the twenty-year period.', tip: '注意：taper off 专指“逐渐减弱/收窄直至趋缓”，比 drop 更显精准。' },
        { id: 'fluctuate', label: '〰️ Volatile Fluctuation (剧烈波动)', path: 'M 15 70 L 50 30 L 85 95 L 125 25 L 165 88 L 205 42', color: '#b45309', verbForm: 'fluctuated markedly / oscillated', nounForm: 'showed considerable volatility / marked fluctuations', ex: 'Wheat prices fluctuated markedly due to erratic seasonal rainfall.', tip: '注意：fluctuate 常用副词 markedly / wildly 搭配，避免中式“fluctuated big”。' },
        { id: 'overtake', label: '🔀 Overtake & Cross (反超与交叉)', path: 'M 15 95 L 205 25', path2: 'M 15 40 L 205 80', color: '#1e40af', verbForm: 'overtook / surpassed / outpaced', nounForm: 'exceeded the figure for X by 2020', ex: 'Wind generation overtook coal output in the final quarter of 2021.', tip: '注意：overtake 是及物动词（overtook coal），中间不加 than 或 to。' },
        { id: 'bottom', label: '🥣 Dip & Rebound (触底回升)', path: 'M 15 40 Q 105 125, 205 32', color: '#7c3aed', verbForm: 'bottomed out at X before rebounding', nounForm: 'hit a trough, then staged a steady recovery', ex: 'Rail passenger numbers bottomed out in April before rebounding by autumn.', tip: '注意：trough（波谷）与 peak（波峰）恰好构成图表高低极值对照。' },
        { id: 'converge', label: '🤏 Gap Narrowing (差距收敛)', path: 'M 15 22 Q 110 42, 205 58', path2: 'M 15 106 Q 110 82, 205 64', color: '#0284c7', verbForm: 'converged / narrowed considerably', nounForm: 'the disparity between A and B shrank markedly', ex: 'Literacy rates between urban and rural regions converged considerably by 2022.', tip: '注意：converge 必须配复数主语（A and B converged），表示两条线向中间靠拢。' },
        { id: 'stabilise', label: '⚖️ Bounce & Stabilise (震荡后企稳)', path: 'M 15 88 L 55 45 L 95 76 L 135 58 L 205 58', color: '#059669', verbForm: 'levelled off / stabilised at around X', nounForm: 'settled into a stable band after early swings', ex: 'Inflation stabilised at around 2.4% after two years of sharp swings.', tip: '注意：常用 at around X 接稳定后的平台数值（stabilised at around 2.4%）。' }
      ],
      proportions: [
        { tag: '🥧 Pie Share (占比表达)', phrase: 'accounted for just over a third (34%)', ex: 'Housing costs accounted for just over a third of total household spending.' },
        { tag: '🥧 Minority Slice (极小占比)', phrase: 'constituted a negligible fraction (under 4%)', ex: 'Print magazines constituted a negligible fraction of youth media time.' },
        { tag: '📊 Multiples (倍数对比)', phrase: 'roughly twice as high as / threefold higher', ex: 'Per-capita rail travel in Japan was roughly twice as high as in France.' },
        { tag: '🏆 Ranking (排名位次)', phrase: 'ranked first, followed closely by...', ex: 'Engineering ranked first in graduate employment, followed closely by healthcare.' },
        { tag: '⚖️ Parallel Contrast (横向对照)', phrase: 'whereas the corresponding figure for B stood at...', ex: 'Youth volunteering reached 42% in Region A, whereas the corresponding figure for Region B stood at 19%.' },
        { tag: '📏 Margin Gap (差额表述)', phrase: 'outnumbered / exceeded B by a wide margin', ex: 'Postgraduate applicants from overseas exceeded domestic enrolments by a wide margin.' }
      ],
      processes: [
        { title: '1. Linear Manufacturing / Treatment Chain (线性工序流程)', markers: ['Initially / At the outset', 'Following this / Subsequently', 'Once X is filtered', 'Culminating in / Finally'], ex: 'Initially, raw glass is sorted by colour; subsequently, it is crushed and melted in a high-temperature furnace, culminating in newly moulded bottles.' },
        { title: '2. Natural Cyclical Loop (自然循环过程)', markers: ['The cycle commences when', 'As vapour rises and cools', 'This in turn feeds back into', 'Thereby repeating the cycle'], ex: 'The cycle commences when solar heat evaporates surface seawater; as vapour rises and cools, condensation forms rain clouds, thereby repeating the hydrological cycle.' },
        { title: '3. Parallel Split & Convergence (分流与汇合机制)', markers: ['Concurrently / Simultaneously', 'While one stream undergoes', 'The two pathways then converge', 'Prior to final distribution'], ex: 'While solid waste undergoes mechanical screening, liquid effluent is treated biologically concurrently; the two pathways then converge prior to final discharge.' },
        { title: '4. Dual-System Comparison (双系统/今昔对比机制)', markers: ['In contrast to the earlier model', 'Whereas System A relies on', 'By incorporating X', 'Resulting in markedly lower loss'], ex: 'In contrast to the 1990 gravity layout, the modern facility incorporates pressurised filtration, resulting in markedly lower water loss.' }
      ],
      mapMoves: [
        { move: 'demolished to make way for (被拆除以腾地建造)', tag: '🏗️ Replacement (拆旧建新)', ex: 'The old warehouse on the eastern pier was demolished to make way for a maritime museum.' },
        { move: 'converted / repurposed into (被改建为)', tag: '🔄 Conversion (功能改造)', ex: 'The former railway depot was converted into a covered food market.' },
        { move: 'expanded / extended along (沿着……扩建)', tag: '📐 Expansion (面积扩建)', ex: 'The botanical garden was expanded northward along the riverbank.' },
        { move: 'adjacent to / directly opposite (紧邻 / 正对面)', tag: '🧭 Spatial Anchor (空间定位)', ex: 'A new footbridge was constructed directly opposite the library, adjacent to the car park.' },
        { move: 'relocated from A to B (从 A 迁至 B)', tag: '🚚 Relocation (整体搬迁)', ex: 'The main entrance was relocated from the southern lane to the western plaza.' },
        { move: 'remained intact / untouched (保持原貌未动)', tag: '🛡️ Preservation (保留不变)', ex: 'While the surrounding streets were pedestrianised, the central clock tower remained untouched.' }
      ],
      reading: {
        title: '📊 Academic Micro-Reading 9: A Decade of Energy, Shares & Campus Evolution',
        lines: [
          'Between 2010 and 2016, wind power capacity rose steadily before plateauing briefly around mid-decade.',
          'By 2020, clean electricity accounted for just over half of coastal output, whereas coal constituted a shrinking share.',
          'Over the same span, the cost gap between onshore wind and natural gas converged considerably.',
          'In the town’s northern quarter, a disused coal yard was demolished to make way for a battery-storage hub.',
          'Meanwhile, the former railway depot adjacent to the pier was converted into a covered community market.',
          'These shifts culminated in a resilient energy network while the historic harbour remained untouched.'
        ],
        zh: [
          '2010 至 2016 年间，风电装机量稳步上升（rose steadily），随后在十年中期短暂趋于平稳（plateauing）。',
          '到 2020 年，清洁电力在沿海产出中占比刚过半数（accounted for just over half），而煤电则缩减为较小份额（constituted）。',
          '同一时期，陆上风电与天然气之间的成本差距显著收敛（converged considerably）。',
          '在该镇北区，一座废弃煤场被拆除以腾地建造（demolished to make way for）储能中心。',
          '与此同时，紧邻码头的旧铁路仓库被改建为（converted into）一座室内社区集市。',
          '这些转型最终形成了（culminated in）更具韧性的能源网络，而历史悠久的港口则保持原貌未动（remained untouched）。'
        ],
        highlights: ['rose steadily', 'plateauing', 'accounted for', 'constituted', 'converged considerably', 'demolished to make way for', 'converted into', 'culminated in', 'remained untouched']
      },
      chunks: [
        { en: 'peaked at X before plateauing', zh: '在 X 处见顶随后趋于平稳' },
        { en: 'accounted for just over a third', zh: '占比略高于三分之一（饼图高频）' },
        { en: 'roughly twice as high as', zh: '大约是……的两倍（倍数对比）' },
        { en: 'demolished to make way for', zh: '被拆除以腾地建造……（地图高频）' },
        { en: 'adjacent to / remained untouched', zh: '紧邻…… / 保持原貌未动（空间定位）' },
        { en: 'culminating in newly moulded...', zh: '最终产出新成型的……（流程收尾）' }
      ]
    }
  ];

  window.BOOK_DATA.stages = window.BOOK_DATA.stages.concat(layer3Stages);
})();
