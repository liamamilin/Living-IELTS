/* ==========================================================================
   Living IELTS · Academic Foundation (3-Layer, 10-Stage Architecture)
   Layer II: Reasoning & Lexicon (Stages 4–6)
   Stage 4: Academic Word Families & Register Upgrades (NEW)
   Stage 5: Academic Stance, Hedging & Causal Logic
   Stage 6: 10 Academic Topic Worlds (60 Living Collocations)
   ========================================================================== */

(function () {
  if (!window.BOOK_DATA || !Array.isArray(window.BOOK_DATA.stages)) return;

  const layer2Stages = [
    /* ======================================================================
       STAGE 4: ACADEMIC WORD FAMILIES & REGISTER UPGRADES (NEW!)
       ====================================================================== */
    {
      id: 'stage4',
      layer: 'Layer II · Reasoning & Lexicon (思辨与语料层)',
      kicker: 'Stage 4 · Word Formation & Register (词族变形与学术升格)',
      shortTitle: 'Word Families & Register (词族与升格)',
      title: 'Lexical Elasticity: Academic Word Families & Casual → Academic Register',
      levelTag: 'Reading · Writing · Listening',
      papers: ['Reading', 'Writing', 'Listening'],
      subtitle:
        'IELTS Reading paraphrases across parts of speech ("consume rapidly" → "rapid consumption"), while Academic Writing rewards upgrading casual everyday verbs ("get better", "a lot of") into crisp Academic register.',
      tensionLabel: 'What Tension Forced This to Grow? (上一阶遇到了什么张力？)',
      tensionText:
        'Even when you grasp paragraph flow, switching between verbs, nouns, and adjectives inside Academic paraphrases slows comprehension. Mastering 8 high-yield word families (32 forms) plus 8 casual-to-Academic register upgrades multiplies your usable vocabulary overnight.',
      toyType: 'word_register',
      toyName: 'Word-Family Morpher & Register Upgrader (词族变形与学术升格台)',
      toyBadge: '2 Input Labs · 8 Root Families · 8 Register Upgrades',
      modules: [
        '8 High-Yield Academic Word Families (Noun · Verb · Adj · Adv 四性联动)',
        '8 Casual → Academic Register Upgrades (口语大白话一键升格学术语域)'
      ],
      insightTitle: 'One Academic Root Unlocks Four Grammar Slots — Learn the Whole Family Together',
      insightBody:
        'When Reading says "a sustainable model" and the question asks about "long-term sustainability", your brain shouldn\'t treat them as two separate words. Equally, swap vague everyday glue ("get rid of", "a big number of") for exact Academic equivalents ("eliminate", "a substantial proportion of").',
      boundaryTitle: 'Input Closure & Next Growth (当下输入闭环与下一步)',
      boundaryBody:
        'Your vocabulary now flexes smoothly across noun, verb, and adjective forms in Academic register. Next, in Stage 5, learn how Academic authors calibrate certainty and causal weight with Hedging & Causal Gears.',
      wordFamilies: [
        {
          root: '🌱 sustain (维持/持续)',
          forms: [
            { pos: 'Verb', word: 'sustain', ex: 'Wetlands sustain diverse migratory bird populations.' },
            { pos: 'Noun', word: 'sustainability', ex: 'Long-term fiscal sustainability remains a key policy goal.' },
            { pos: 'Adjective', word: 'sustainable', ex: 'Cities are investing in sustainable district heating.' },
            { pos: 'Adverb', word: 'sustainably', ex: 'Timber must be harvested sustainably to preserve forests.' }
          ]
        },
        {
          root: '⚡ consume (消耗/消费)',
          forms: [
            { pos: 'Verb', word: 'consume', ex: 'Data centres consume vast quantities of cooling water.' },
            { pos: 'Noun', word: 'consumption', ex: 'Per-capita sugar consumption declined after the levy.' },
            { pos: 'Noun (Person)', word: 'consumer', ex: 'Transparent labelling empowers everyday consumers.' },
            { pos: 'Adjective', word: 'consumable', ex: 'Single-use packaging treats durable plastics as consumable.' }
          ]
        },
        {
          root: '📊 vary (变化/差异)',
          forms: [
            { pos: 'Verb', word: 'vary', ex: 'Commuting times vary markedly across metropolitan zones.' },
            { pos: 'Noun', word: 'variability', ex: 'Seasonal wind variability requires backup grid storage.' },
            { pos: 'Adjective', word: 'variable', ex: 'Crop yields remain highly variable under erratic rainfall.' },
            { pos: 'Adverb', word: 'invariably', ex: 'Unfunded mandates invariably stall at the municipal level.' }
          ]
        },
        {
          root: '🔍 analyse (分析/剖析)',
          forms: [
            { pos: 'Verb', word: 'analyse', ex: 'Geologists analyse sediment cores to reconstruct past droughts.' },
            { pos: 'Noun', word: 'analysis', ex: 'A rigorous cost-benefit analysis preceded the rail expansion.' },
            { pos: 'Adjective', word: 'analytical', ex: 'Seminars cultivate strong analytical reasoning.' },
            { pos: 'Adverb', word: 'analytically', ex: 'Students are trained to approach primary sources analytically.' }
          ]
        },
        {
          root: '🏛️ regulate (监管/规范)',
          forms: [
            { pos: 'Verb', word: 'regulate', ex: 'Authorities regulate emissions from coastal shipping.' },
            { pos: 'Noun', word: 'regulation', ex: 'Clear privacy regulation strengthens public trust.' },
            { pos: 'Adjective', word: 'regulatory', ex: 'Start-ups often struggle with complex regulatory frameworks.' },
            { pos: 'Noun (Agent)', word: 'regulator', ex: 'Financial regulators audited regional banks twice a year.' }
          ]
        },
        {
          root: '🧠 innovate (创新/革新)',
          forms: [
            { pos: 'Verb', word: 'innovate', ex: 'Small labs often innovate faster than legacy conglomerates.' },
            { pos: 'Noun', word: 'innovation', ex: 'Open-source collaboration accelerated battery innovation.' },
            { pos: 'Adjective', word: 'innovative', ex: 'Architects proposed innovative passive-cooling facades.' },
            { pos: 'Noun (Agent)', word: 'innovator', ex: 'Early innovators bore the high initial development costs.' }
          ]
        },
        {
          root: '⚖️ distribute (分配/分布)',
          forms: [
            { pos: 'Verb', word: 'distribute', ex: 'Smart grids distribute surplus rooftop solar power locally.' },
            { pos: 'Noun', word: 'distribution', ex: 'Uneven vaccine distribution delayed regional recovery.' },
            { pos: 'Adjective', word: 'distributive', ex: 'Economists debated the distributive impact of carbon taxes.' },
            { pos: 'Noun (Agent)', word: 'distributor', ex: 'Local distributors shortened cold-chain delivery routes.' }
          ]
        },
        {
          root: '🛡️ resilient (韧性/恢复力)',
          forms: [
            { pos: 'Adjective', word: 'resilient', ex: 'Native grasses are far more resilient to prolonged drought.' },
            { pos: 'Noun', word: 'resilience', ex: 'Community libraries build social resilience during crises.' },
            { pos: 'Verb (Partner)', word: 'bolster resilience', ex: 'Diversified suppliers bolster supply-chain resilience.' },
            { pos: 'Adverb', word: 'resiliently', ex: 'Local co-operatives adapted resiliently to market shocks.' }
          ]
        }
      ],
      registerUpgrades: [
        { casual: 'a lot of / tons of', academic: 'a substantial proportion of / numerous', ex: 'A substantial proportion of household waste is still recyclable.' },
        { casual: 'get rid of', academic: 'eliminate / phase out / eradicate', ex: 'Several nations plan to phase out coal-fired power stations.' },
        { casual: 'find out', academic: 'ascertain / determine / uncover', ex: 'Field trials sought to ascertain the optimal irrigation schedule.' },
        { casual: 'get better', academic: 'improve markedly / ameliorate / rebound', ex: 'Targeted subsidies helped ameliorate rural clinic shortages.' },
        { casual: 'talk about', academic: 'address / examine / scrutinise', ex: 'This report examines the long-term fiscal impact of ageing.' },
        { casual: 'make sure', academic: 'ensure / guarantee / safeguard', ex: 'Independent audits ensure compliance with safety standards.' },
        { casual: 'bigger and bigger', academic: 'increasingly pronounced / escalating', ex: 'The disparity between coastal and inland wages grew increasingly pronounced.' },
        { casual: 'because of', academic: 'owing to / attributable to / in light of', ex: 'The decline was largely attributable to stricter zoning laws.' }
      ],
      reading: {
        title: '🧬 Academic Micro-Reading 4: How One Root Shifts Across a Paragraph',
        lines: [
          'Policy-makers increasingly recognise that long-term sustainability cannot rely on voluntary pledges alone.',
          'To sustain fragile river basins, regional regulators must design transparent regulatory frameworks.',
          'Rigorous analysis reveals that household water consumption varies markedly across income brackets.',
          'Rather than merely talking about conservation, cities are adopting innovative metering to ascertain leaks early.',
          'A substantial proportion of municipal water loss is attributable to ageing underground pipes.',
          'Upgrading this network steadily bolsters urban resilience against prolonged summer droughts.'
        ],
        zh: [
          '政策制定者越来越认识到，长期可持续性（sustainability）不能仅靠自愿承诺。',
          '为了维系（sustain）脆弱的流域，地区监管机构（regulators）必须制定透明的监管（regulatory）框架。',
          '严谨的分析（analysis）表明，家庭用水消费量（consumption）在不同收入阶层间差异显著（varies）。',
          '与其空谈环保，城市正采用创新（innovative）计量技术以便尽早查明（ascertain）漏损。',
          '市政供水损耗中相当大一部分（A substantial proportion）归因于（attributable to）老化的地下管道。',
          '稳步升级该管网能够增强城市抵御长期夏季干旱的韧性（resilience）。'
        ],
        highlights: ['sustainability', 'sustain', 'regulators', 'regulatory', 'analysis', 'consumption', 'varies', 'innovative', 'ascertain', 'substantial proportion', 'attributable to', 'resilience']
      },
      chunks: [
        { en: 'a substantial proportion of', zh: '相当大比例的……（替代 a lot of）' },
        { en: 'largely attributable to', zh: '很大程度上归因于……（替代 because of）' },
        { en: 'phase out legacy systems', zh: '逐步淘汰旧系统（替代 get rid of）' },
        { en: 'complex regulatory frameworks', zh: '复杂的监管框架（regulate 词族）' },
        { en: 'bolster supply-chain resilience', zh: '增强供应链韧性（resilient 词族）' },
        { en: 'ascertain the underlying cause', zh: '查明根本原因（替代 find out）' }
      ]
    },

    /* ======================================================================
       STAGE 5: ACADEMIC STANCE, HEDGING & CAUSAL LOGIC
       ====================================================================== */
    {
      id: 'stage5',
      layer: 'Layer II · Reasoning & Lexicon (思辨与语料层)',
      kicker: 'Stage 5 · Stance & Logic (学术克制与因果逻辑)',
      shortTitle: 'Hedging & Causal Logic (克制与因果)',
      title: 'Academic Stance: Hedging, Causality & Qualified Refutation (学术克制与逻辑链)',
      levelTag: 'Reading · Writing Task 2',
      papers: ['Reading', 'Writing'],
      subtitle:
        'Real Academic English almost never says "always", "proves", or "completely wrong". Learn to read and absorb the subtle gears of Hedging (谨慎克制) and Causal Cohesion (逻辑咬合).',
      tensionLabel: 'What Tension Forced This to Grow? (上一阶遇到了什么张力？)',
      tensionText:
        'Even with Academic register and word families, Reading Passage 3 and Writing Task 2 hinge on judging HOW strongly an author believes a claim. Missing a single hedge word ("appears to", "warrants caution", "albeit") flips a cautious hypothesis into a false absolute.',
      toyType: 'logic_hedging',
      toyName: 'Attitude & Hedging Lens (学术立场与逻辑透镜)',
      toyBadge: '2 Input Labs · 6 Stance Dials · 8 Causal Gears',
      modules: [
        'Academic Hedging Spectrum (绝对断言 → 谨慎对冲 → 保留反驳)',
        '8 High-Precision Causal & Contrast Gears (stem from / offset / albeit / preclude)'
      ],
      insightTitle: 'In Academic Prose, Certainty Is Measured by Modifiers, Not Exclamation Marks',
      insightBody:
        'Watch how Academic writers calibrate truth: "causes" softens to "is associated with" or "appears to contribute to"; "but" sharpens into "albeit" (尽管) or "is offset by" (被……抵消). Reading these dials accurately unlocks author-attitude questions effortlessly.',
      boundaryTitle: 'Input Closure & Next Growth (当下输入闭环与下一步)',
      boundaryBody:
        'You now read Academic stance and causal chains with nuance instead of binary absolutes. Next, in Stage 6, feed your brain 60 high-frequency collocations across all 10 IELTS Academic topic worlds.',
      stanceTopics: [
        {
          topic: '📱 Screen Time & Adolescent Sleep (屏幕时间与青少年睡眠)',
          levels: [
            { label: '🔴 Overstated / Non-Academic (武断断言)', text: 'Late-night screen use always destroys teenage sleep quality.', note: 'Too absolute ("always", "destroys") — a single counter-example disproves it.' },
            { label: '🟢 Hedged Academic Hypothesis (严谨学术对冲)', text: 'Late-night screen exposure appears to disrupt circadian rhythms, particularly among heavy users.', note: '"appears to" + "particularly among" leaves room for nuance while keeping the finding clear.' },
            { label: '🔵 Qualified Refutation (保留式反驳)', text: 'While evening screen use correlates with delayed sleep, underlying anxiety may account for much of the effect.', note: 'Acknowledges correlation ("While... correlates with") then introduces a confounding factor ("may account for").' }
          ]
        },
        {
          topic: '🤖 AI Automation & White-Collar Work (AI 与白领岗位)',
          levels: [
            { label: '🔴 Overstated / Non-Academic (武断断言)', text: 'Artificial intelligence will eliminate every junior analytical role within five years.', note: 'Sweeping prediction ("every", "within five years") rarely survives peer review.' },
            { label: '🟢 Hedged Academic Hypothesis (严谨学术对冲)', text: 'Generative tools are likely to reshape entry-level analytical roles, albeit at an uneven pace across sectors.', note: '"are likely to" + "albeit" (尽管如此) delivers precise, realistic Academic tone.' },
            { label: '🔵 Qualified Refutation (保留式反驳)', text: 'Although routine drafting tasks face automation, demand for human judgment and oversight continues to warrant attention.', note: 'Balances displacement against enduring human value using "warrant attention" (值得关注).' }
          ]
        },
        {
          topic: '🏙️ Congestion Pricing in Cities (城市拥堵费政策)',
          levels: [
            { label: '🔴 Overstated / Non-Academic (武断断言)', text: 'Congestion charges completely solve urban traffic and pollution.', note: 'No single policy "completely solves" urban systems.' },
            { label: '🟢 Hedged Academic Hypothesis (严谨学术对冲)', text: 'Targeted road pricing tends to curb peak-hour traffic, provided reliable public transit exists.', note: '"tends to" + "provided" (只要/前提是) states a conditional Academic claim.' },
            { label: '🔵 Qualified Refutation (保留式反驳)', text: 'Initial traffic reductions are genuine; nonetheless, long-term gains can be partially offset by delivery-van growth.', note: '"nonetheless" + "partially offset by" shows balanced systems thinking.' }
          ]
        },
        {
          topic: '📚 Bilingual Early Education (早期双语教育)',
          levels: [
            { label: '🔴 Overstated / Non-Academic (武断断言)', text: 'Learning two languages early permanently confuses young children.', note: 'Outdated myth stated as absolute fact.' },
            { label: '🟢 Hedged Academic Hypothesis (严谨学术对冲)', text: 'Early bilingualism may temporarily split vocabulary size across languages, yet overall conceptual grasp remains intact.', note: '"may temporarily" + "yet" separates surface delay from deep competence.' },
            { label: '🔵 Qualified Refutation (保留式反驳)', text: 'Early claims of cognitive confusion have largely been overturned, notwithstanding minor code-switching in toddlers.', note: '"notwithstanding" (尽管存在) concedes a minor detail without weakening the main refutation.' }
          ]
        },
        {
          topic: '⚛️ Nuclear Power & Decarbonisation (核能与脱碳)',
          levels: [
            { label: '🔴 Overstated / Non-Academic (武断断言)', text: 'Nuclear energy is either totally dangerous or the only solution to climate change.', note: 'False binary framing — Academic discourse weighs trade-offs.' },
            { label: '🟢 Hedged Academic Hypothesis (严谨学术对冲)', text: 'Modern reactor designs could supply steady low-carbon baseload power, provided waste governance remains transparent.', note: '"could supply" + "provided" frames feasibility alongside clear conditions.' },
            { label: '🔵 Qualified Refutation (保留式反驳)', text: 'High upfront capital costs cannot be ignored; yet excluding nuclear altogether may exacerbate grid reliability risks.', note: 'Uses "exacerbate" (加剧) to show the risk of ignoring a trade-off.' }
          ]
        },
        {
          topic: '🎓 University Tuition & Access (大学学费与教育公平)',
          levels: [
            { label: '🔴 Overstated / Non-Academic (武断断言)', text: 'Free university tuition automatically guarantees equal outcomes for all students.', note: 'Ignores living costs and pre-university disparities.' },
            { label: '🟢 Hedged Academic Hypothesis (严谨学术对冲)', text: 'Fee abolition tends to widen initial enrolment, though living expenses still merit close policy scrutiny.', note: '"tends to" + "merit close scrutiny" (值得仔细审视) balances access with hidden barriers.' },
            { label: '🔵 Qualified Refutation (保留式反驳)', text: 'Removing tuition helps low-income applicants; however, access gains hinge on earlier secondary-school support as well.', note: '"hinge on" (取决于) identifies the deeper bottleneck.' }
          ]
        }
      ],
      causalGears: [
        { gear: 'stem from / attribute A to B', zh: '归因齿轮：源于 / 将 A 归因于 B', pattern: 'Effect + stems from + Root Cause', ex: 'Much of the productivity slowdown stems from underinvestment in training.' },
        { gear: 'partially offset by', zh: '抵消齿轮：被……部分抵消', pattern: 'Gain + is partially offset by + Cost', ex: 'Fuel-efficiency gains were partially offset by heavier vehicle weights.' },
        { gear: 'albeit (+ adjective / phrase)', zh: '让步压缩齿轮：尽管（但程度有限）', pattern: 'Main point, albeit + brief limitation', ex: 'Solar installation costs fell rapidly, albeit unevenly across rural grids.' },
        { gear: 'warrant further investigation', zh: '谨慎结论齿轮：值得进一步研究 / 需审慎对待', pattern: 'Finding + warrants + cautious action', ex: 'These preliminary results are encouraging, yet they warrant further longitudinal study.' },
        { gear: 'preclude (+ noun / -ing)', zh: '排除齿轮：使……不可能 / 预先排除', pattern: 'Constraint + precludes + Outcome', ex: 'Budget ceilings do not preclude creative curriculum reform.' },
        { gear: 'exacerbate (+ problem)', zh: '恶化齿轮：使现有问题进一步加剧', pattern: 'Factor + exacerbates + Existing Issue', ex: 'Unregulated short-term rentals can exacerbate inner-city housing shortages.' },
        { gear: 'hinge on (+ key factor)', zh: '关键依赖齿轮：完全取决于……', pattern: 'Success + hinges on + Condition', ex: 'Long-term adoption of electric buses hinges on fast-charging depots.' },
        { gear: 'merit closer scrutiny', zh: '审视齿轮：值得更仔细地审视/核查', pattern: 'Claim + merits + scrutiny', ex: 'Self-reported screen-time surveys merit closer methodological scrutiny.' }
      ],
      reading: {
        title: '⚖️ Academic Micro-Reading 5: Measuring Cause Without Overclaiming',
        lines: [
          'Early observational studies linked high coffee intake to heart risk, albeit without controlling for smoking.',
          'When researchers adjusted for lifestyle factors, the apparent danger was largely offset by other habits.',
          'Subsequent trials suggest that moderate consumption may even correlate with modest metabolic benefits.',
          'Such findings do not preclude adverse reactions in sensitive individuals, especially during late-evening hours.',
          'In addition, self-reported dietary logs merit closer scrutiny because participants often undercount portion sizes.',
          'Nonetheless, the broader evidence warrants cautious reassurance rather than sweeping dietary bans.'
        ],
        zh: [
          '早期的观察性研究将高咖啡因摄入与心脏风险联系起来，尽管（albeit）当时并未控制吸烟因素。',
          '当研究者校准生活方式变量后，表面的风险很大程度上被其他习惯所抵消（offset）。',
          '随后的试验表明，适度饮用甚至可能与温和的代谢益处相关（may even correlate with）。',
          '此类发现并不排除（preclude）敏感人群出现不良反应，尤其是在深夜时段。',
          '此外，自我报告的饮食记录值得更仔细审视（merit closer scrutiny），因为参与者常会低估摄入分量。',
          '尽管如此，更广泛的证据支持审慎的宽慰（warrants cautious reassurance），而非一刀切的禁令。'
        ],
        highlights: ['albeit', 'largely offset by', 'may even correlate with', 'preclude', 'merit closer scrutiny', 'Nonetheless', 'warrants cautious']
      },
      chunks: [
        { en: 'appears to correlate with', zh: '似乎与……存在相关性（学术谨慎表达）' },
        { en: 'partially offset by', zh: '被……部分抵消（平衡利弊高频）' },
        { en: 'hinge on transparent data', zh: '取决于透明的数据（关键条件齿轮）' },
        { en: 'warrant further investigation', zh: '值得进一步研究（学术结语经典搭配）' },
        { en: 'albeit at an uneven pace', zh: '尽管步伐并不均衡（超紧凑让步词）' },
        { en: 'merit closer methodological scrutiny', zh: '值得更严谨的方法学审视（学术质疑）' }
      ]
    },

    /* ======================================================================
       STAGE 6: 10 ACADEMIC TOPIC WORLDS (60 LIVING COLLOCATIONS)
       ====================================================================== */
    {
      id: 'stage6',
      layer: 'Layer II · Reasoning & Lexicon (思辨与语料层)',
      kicker: 'Stage 6 · Lexical Architecture (十大高频母题语料)',
      shortTitle: '10 Academic Topic Worlds (十大母题60搭配)',
      title: '10 Academic Topic Worlds: 60 Living Collocations in Context (十大母题活体搭配)',
      levelTag: 'Reading · Writing · Speaking',
      papers: ['Reading', 'Writing', 'Speaking'],
      subtitle:
        'IELTS Academic passages and prompts cluster around 10 evergreen worlds: Environment, Tech & AI, Urbanisation, Education, Health, Culture, Economy, Science, Law & Governance, and Transport & Tourism. Absorb 60 natural collocations inside real sentences.',
      tensionLabel: 'What Tension Forced This to Grow? (上一阶遇到了什么张力？)',
      tensionText:
        'Even with strong sentence anatomy and hedging logic, stepping into an unfamiliar Academic topic feels slow if you lack natural verb-noun partnerships ("mitigate emissions", "enforce legislation", "alleviate congestion", "promote eco-tourism").',
      toyType: 'topic_atlas',
      toyName: '10-World Academic Collocation Atlas (十大母题搭配图谱)',
      toyBadge: 'Input Lab · 10 Worlds × 6 Collocations',
      modules: [
        'Environment, Tech, Urbanisation, Education & Health (生态·科技·城市·教育·健康)',
        'Culture, Economy, Science, Law & Transport (文化·经济·科研·法政·交通旅游)'
      ],
      insightTitle: 'Learn Verb + Noun Marriages by Topic World — Never Memorize Orphan Words',
      insightBody:
        'Examiners and academic journals think in fixed partnerships: you don\'t "fix pollution", you "curb emissions"; you don\'t "make laws strict", you "enforce stringent legislation". Tap any card to listen or star (⭐) it into your personal review playlist.',
      boundaryTitle: 'Input Closure & Next Growth (当下输入闭环与下一步)',
      boundaryBody:
        'You now hold 60 high-utility collocations across all 10 core IELTS Academic themes. Next, enter Layer III (Stage 7) to see how strong thinkers frame complex issues through multiple balanced lenses.',
      worlds: [
        {
          id: 'env',
          name: '🌿 Environment & Energy',
          desc: 'Climate policy, biodiversity, renewables & resource limits',
          collocations: [
            { phrase: 'mitigate carbon emissions', zh: '减缓碳排放', ex: 'Electrifying freight fleets helps mitigate carbon emissions.' },
            { phrase: 'deplete finite resources', zh: '消耗有限资源', ex: 'Unchecked extraction will rapidly deplete finite resources.' },
            { phrase: 'restore degraded habitats', zh: '修复退化的栖息地', ex: 'Rewilding corridors aim to restore degraded habitats.' },
            { phrase: 'accelerate the transition to', zh: '加速向……转型', ex: 'Grid storage can accelerate the transition to clean power.' },
            { phrase: 'pose an ecological threat', zh: '构成生态威胁', ex: 'Invasive algae pose an ecological threat to coastal lagoons.' },
            { phrase: 'strike a balance between', zh: '在……之间取得平衡', ex: 'Coastal towns must strike a balance between tourism and conservation.' }
          ]
        },
        {
          id: 'tech',
          name: '🤖 Technology & AI',
          desc: 'Automation, privacy, digital access & algorithmic systems',
          collocations: [
            { phrase: 'bridge the digital divide', zh: '弥合数字鸿沟', ex: 'Public libraries play a vital role in bridging the digital divide.' },
            { phrase: 'safeguard personal privacy', zh: '保护个人隐私', ex: 'Strict encryption standards help safeguard personal privacy.' },
            { phrase: 'disrupt traditional industries', zh: '颠覆传统行业', ex: 'Automated logistics continue to disrupt traditional industries.' },
            { phrase: 'raise ethical concerns', zh: '引发伦理担忧', ex: 'Opaque hiring algorithms raise ethical concerns among regulators.' },
            { phrase: 'enhance operational efficiency', zh: '提升运营效率', ex: 'Predictive sensors enhance operational efficiency in factories.' },
            { phrase: 'render skills obsolete', zh: '使旧技能过时', ex: 'Rapid software shifts can render niche manual skills obsolete.' }
          ]
        },
        {
          id: 'urban',
          name: '🏙️ Urbanisation & Society',
          desc: 'Housing, transit, public infrastructure & demographic shifts',
          collocations: [
            { phrase: 'alleviate traffic congestion', zh: '缓解交通拥堵', ex: 'Integrated bus lanes help alleviate traffic congestion.' },
            { phrase: 'strain public infrastructure', zh: '令公共基础设施承压', ex: 'Rapid suburban sprawl can strain public infrastructure.' },
            { phrase: 'foster social cohesion', zh: '促进社会凝聚力', ex: 'Accessible neighbourhood parks foster social cohesion.' },
            { phrase: 'widen income disparity', zh: '扩大收入差距', ex: 'Skyrocketing rents often widen income disparity in capitals.' },
            { phrase: 'revitalise neglected districts', zh: '振兴被忽视的老城区', ex: 'Cultural hubs helped revitalise neglected dockland districts.' },
            { phrase: 'adapt to an ageing population', zh: '适应人口老龄化', ex: 'Cities are redesigning pavements to adapt to an ageing population.' }
          ]
        },
        {
          id: 'edu',
          name: '🎓 Education & Research',
          desc: 'Curriculum, assessment, peer review & lifelong learning',
          collocations: [
            { phrase: 'foster critical inquiry', zh: '培养批判性探究能力', ex: 'Small seminars foster critical inquiry better than rote lectures.' },
            { phrase: 'narrow the attainment gap', zh: '缩小成绩/学业差距', ex: 'Early reading support helps narrow the attainment gap.' },
            { phrase: 'cultivate transferable skills', zh: '培养可迁移技能', ex: 'Interdisciplinary projects cultivate transferable skills.' },
            { phrase: 'stifle creative thinking', zh: '扼杀创造性思维', ex: 'Overemphasis on standardised drills can stifle creative thinking.' },
            { phrase: 'yield conclusive evidence', zh: '得出确凿证据', ex: 'Short-term classroom trials rarely yield conclusive evidence.' },
            { phrase: 'rely heavily on rote learning', zh: '高度依赖死记硬背', ex: 'Systems that rely heavily on rote learning struggle with open problems.' }
          ]
        },
        {
          id: 'health',
          name: '🩺 Health & Psychology',
          desc: 'Preventive care, mental wellbeing, sleep & lifestyle habits',
          collocations: [
            { phrase: 'promote preventive healthcare', zh: '推广预防性医疗', ex: 'Subsidised screening programmes promote preventive healthcare.' },
            { phrase: 'lead a sedentary lifestyle', zh: '过着久坐不动的生活方式', ex: 'Desk-bound commutes encourage workers to lead a sedentary lifestyle.' },
            { phrase: 'boost cognitive resilience', zh: '增强认知韧性', ex: 'Regular aerobic exercise can boost cognitive resilience in older adults.' },
            { phrase: 'alleviate chronic stress', zh: '缓解长期压力', ex: 'Green spaces near workplaces help alleviate chronic stress.' },
            { phrase: 'curb the spread of', zh: '遏制……的传播/蔓延', ex: 'Clean water access remains vital to curb the spread of waterborne illness.' },
            { phrase: 'combat social isolation', zh: '对抗社交孤立', ex: 'Intergenerational community centres help combat social isolation.' }
          ]
        },
        {
          id: 'culture',
          name: '🏛️ Culture & Media',
          desc: 'Heritage preservation, globalisation, journalism & public arts',
          collocations: [
            { phrase: 'preserve cultural heritage', zh: '保护文化遗产', ex: 'Digital archiving helps preserve cultural heritage for future scholars.' },
            { phrase: 'erode local traditions', zh: '侵蚀本土传统', ex: 'Unchecked commercial tourism can gradually erode local traditions.' },
            { phrase: 'shape public perception', zh: '塑造公众认知', ex: 'Visual storytelling can powerfully shape public perception of science.' },
            { phrase: 'verify credible sources', zh: '核实可靠信息源', ex: 'Media-literacy courses teach students to verify credible sources.' },
            { phrase: 'broaden cultural horizons', zh: '拓宽文化视野', ex: 'Translated literature continues to broaden cultural horizons.' },
            { phrase: 'commercialise indigenous art', zh: '将本土艺术商业化', ex: 'Mass souvenirs risk commercialising indigenous art without fair royalties.' }
          ]
        },
        {
          id: 'econ',
          name: '💼 Economy & Work',
          desc: 'Labour markets, productivity, trade & sustainable growth',
          collocations: [
            { phrase: 'stimulate economic growth', zh: '刺激经济增长', ex: 'Targeted infrastructure investment can stimulate regional economic growth.' },
            { phrase: 'curb inflationary pressure', zh: '抑制通胀压力', ex: 'Diversifying supply routes helped curb inflationary pressure on food prices.' },
            { phrase: 'retain skilled talent', zh: '留住专业人才', ex: 'Flexible research grants help universities retain skilled talent.' },
            { phrase: 'diversify revenue streams', zh: '使收入来源多元化', ex: 'Local museums are diversifying revenue streams through online workshops.' },
            { phrase: 'shoulder financial burdens', zh: '承担经济负担', ex: 'Young families increasingly shoulder heavy childcare and housing burdens.' },
            { phrase: 'boost long-term productivity', zh: '提升长期生产力', ex: 'Apprenticeship schemes boost long-term productivity across manufacturing.' }
          ]
        },
        {
          id: 'science',
          name: '🔬 Science & Space',
          desc: 'Exploration, peer validation, breakthroughs & experimental rigour',
          collocations: [
            { phrase: 'replicate experimental results', zh: '复现实验结果', ex: 'Independent labs must replicate experimental results before publication.' },
            { phrase: 'push the boundaries of', zh: '突破……的边界', ex: 'Deep-sea submersibles push the boundaries of marine biology.' },
            { phrase: 'spark scientific breakthroughs', zh: '激发科学突破', ex: 'Cross-disciplinary teams often spark unexpected scientific breakthroughs.' },
            { phrase: 'conduct longitudinal studies', zh: '开展纵向追踪研究', ex: 'Epidemiologists conduct longitudinal studies spanning several decades.' },
            { phrase: 'validate a hypothesis', zh: '验证假设', ex: 'Field measurements helped validate the glacier-melt hypothesis.' },
            { phrase: 'justify public funding', zh: '证明公共经费投入的合理性', ex: 'Spin-off medical sensors help justify public funding for space missions.' }
          ]
        },
        {
          id: 'law',
          name: '⚖️ Law & Governance',
          desc: 'Public policy, enforcement, rehabilitation & civic accountability',
          collocations: [
            { phrase: 'enforce stringent legislation', zh: '严格执行法规', ex: 'Municipalities must enforce stringent legislation on industrial runoff.' },
            { phrase: 'act as a strong deterrent', zh: '起到强有力的威慑作用', ex: 'Visible enforcement tends to act as a stronger deterrent than harsh fines alone.' },
            { phrase: 'rehabilitate young offenders', zh: '改造和帮教青少年罪犯', ex: 'Vocational mentoring programmes help rehabilitate young offenders.' },
            { phrase: 'uphold civic accountability', zh: '维护公共问责制', ex: 'Open budget portals uphold civic accountability at the local level.' },
            { phrase: 'allocate public subsidies', zh: '合理分配公共补贴', ex: 'Governments must allocate public subsidies toward underserved transit corridors.' },
            { phrase: 'curb corporate malpractice', zh: '遏制企业违规行为', ex: 'Whistle-blower protections help curb corporate malpractice.' }
          ]
        },
        {
          id: 'transport',
          name: '✈️ Transport & Tourism',
          desc: 'Mobility networks, aviation emissions, eco-tourism & overtourism',
          collocations: [
            { phrase: 'promote sustainable eco-tourism', zh: '推广可持续生态旅游', ex: 'Visitor caps help coastal islands promote sustainable eco-tourism.' },
            { phrase: 'offset aviation emissions', zh: '抵消航空碳排放', ex: 'High-speed regional rail helps offset short-haul aviation emissions.' },
            { phrase: 'expand public transit networks', zh: '拓展公共交通网络', ex: 'Dedicated bus corridors expand public transit networks at lower cost.' },
            { phrase: 'strain heritage sites', zh: '令文化遗产景区超负荷', ex: 'Seasonal cruise arrivals can severely strain fragile heritage sites.' },
            { phrase: 'boost local hospitality revenue', zh: '拉动当地餐饮住宿收入', ex: 'Off-peak cultural festivals boost local hospitality revenue year-round.' },
            { phrase: 'ease peak-hour bottlenecks', zh: '缓解高峰期交通瓶颈', ex: 'Staggered school timetables help ease peak-hour bottlenecks.' }
          ]
        }
      ],
      reading: {
        title: '🌍 Academic Micro-Reading 6: Designing Resilient Cities & Policies',
        lines: [
          'As urban populations expand, sprawling suburbs increasingly strain public infrastructure.',
          'To alleviate traffic congestion and mitigate carbon emissions, planners expand public transit networks.',
          'Meanwhile, councils enforce stringent legislation to curb industrial runoff and restore degraded habitats.',
          'Accessible parks encourage residents to abandon a sedentary lifestyle and alleviate chronic stress.',
          'At the same time, visitor caps help historic towns promote sustainable eco-tourism without straining heritage sites.',
          'Together, these policies stimulate economic growth while safeguarding long-term liveability.'
        ],
        zh: [
          '随着城市人口扩张，无序蔓延的郊区越来越令公共基础设施承压（strain public infrastructure）。',
          '为缓解交通拥堵（alleviate traffic congestion）并减缓碳排放（mitigate carbon emissions），规划者不断拓展公共交通网络（expand public transit networks）。',
          '与此同时，市政议会严格执行法规（enforce stringent legislation）以遏制工业排放并修复退化栖息地。',
          '便利的公园鼓励居民摆脱久坐生活方式（sedentary lifestyle）并缓解长期压力（alleviate chronic stress）。',
          '同时，客流上限帮助历史名镇推广可持续生态旅游（promote sustainable eco-tourism），避免遗产景区超负荷。',
          '这些政策共同在刺激经济增长（stimulate economic growth）的同时守护了长期宜居性。'
        ],
        highlights: ['strain public infrastructure', 'alleviate traffic congestion', 'mitigate carbon emissions', 'expand public transit networks', 'enforce stringent legislation', 'sedentary lifestyle', 'alleviate chronic stress', 'promote sustainable eco-tourism', 'stimulate economic growth']
      },
      chunks: [
        { en: 'mitigate carbon emissions', zh: '减缓碳排放（环境母题核心搭配）' },
        { en: 'bridge the digital divide', zh: '弥合数字鸿沟（科技社会核心搭配）' },
        { en: 'enforce stringent legislation', zh: '严格执行法规（法政治理核心搭配）' },
        { en: 'promote sustainable eco-tourism', zh: '推广可持续生态旅游（旅游交通核心搭配）' },
        { en: 'retain skilled talent', zh: '留住专业人才（经济职场核心搭配）' },
        { en: 'replicate experimental results', zh: '复现实验结果（科研探索核心搭配）' }
      ]
    }
  ];

  window.BOOK_DATA.stages = window.BOOK_DATA.stages.concat(layer2Stages);
})();
