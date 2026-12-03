/* ==========================================================================
   Living IELTS · Cognitive-First Calibration Layer
   1. Adaptive Cognitive Bottleneck Finder (按认知卡点直达，不机械从头学)
   2. Mechanism vs. Convention Tagging (可推导机制 vs 纯约定直记)
   3. Pure-Observation Counterexamples & Validity Scope (反例与成立边界，零测验)
   ========================================================================== */

window.COGNITIVE_LAYER = {
  bottlenecks: [
    {
      symptom: 'Recognise words on paper, yet miss them when the test paraphrases them (纸面认识词，换个壳就听/读不出来)',
      stageId: 'seed',
      targetLabel: 'Stage 0 · Paraphrase DNA'
    },
    {
      symptom: 'Know the words individually, yet fast British/Australian speech blurs together (单个词都懂，连读一快就糊成一团)',
      stageId: 'stage1',
      targetLabel: 'Stage 1 · Chunks & Linking'
    },
    {
      symptom: 'Forget the subject by the end of a 40-word Academic sentence (长难句读到一半忘了主语是谁)',
      stageId: 'stage2',
      targetLabel: 'Stage 2 · Long-Sentence Scalpel'
    },
    {
      symptom: 'Understand every sentence, yet lose track of "This shift / Such measures" (每句都懂，但段落指代连不上)',
      stageId: 'stage3',
      targetLabel: 'Stage 3 · Paragraph Flow'
    },
    {
      symptom: 'Arguments sound too extreme or blunt in Academic essays/reading (观点显得武断绝对，或漏掉作者的克制态度)',
      stageId: 'stage5',
      targetLabel: 'Stage 5 · Hedging & Logic'
    },
    {
      symptom: 'Mind goes blank on unfamiliar Academic policy topics or charts (遇到陌生学术母题、口语追问或图表就卡壳)',
      stageId: 'stage7',
      targetLabel: 'Stage 7–9 · Synthesis & Visuals'
    }
  ],
  stages: {
    seed: {
      nature: 'hybrid',
      natureLabel: '🔀 Mechanism × Convention (机制×约定)',
      natureNote: 'Conceptual equivalence across contexts is derivable; exact register shells (e.g. "curb" vs "bring down") are stored directly as conventions.',
      wrongExample: 'The policy will kill traffic congestion. / Pollution skyrocketed in the annual report.',
      rightExample: 'The policy will alleviate traffic congestion. / Emissions rose sharply in the annual report.',
      whyFails: 'Pseudo-paraphrasing swaps dictionary synonyms while breaking register or collocation ("kill congestion" is too violent; "skyrocketed" is journalistic/spoken, not formal Task 1 prose).',
      scopeRule: 'Paraphrase preserves BOTH core meaning AND register fit — never swap a word solely to avoid repetition if it distorts tone or precision.'
    },
    stage1: {
      nature: 'mechanism',
      natureLabel: '⚙️ Derivable Mechanism (可推导机制)',
      natureNote: 'Connected speech is physical mouth economy (linking consonant-to-vowel, dropping clustered /t/d/, shrinking grammar glue) — once you hear the economy, you predict it.',
      wrongExample: 'Listening word-by-word for a crisp "t" in "nex-t week" or treating "However" as background filler.',
      rightExample: 'Listening for stressed content peaks ("NEXT WEEK") and treating "However / That said" as a hard direction pivot.',
      whyFails: 'English is stress-timed, not syllable-timed: waiting for every dictionary sound makes your brain lag 2 seconds behind the speaker and miss the actual pivot.',
      scopeRule: 'Apply linking/elision decoding to natural connected speech; do NOT apply it to spelled-out names, postcodes, or numbers where speakers deliberately slow down.'
    },
    stage2: {
      nature: 'mechanism',
      natureLabel: '⚙️ Derivable Mechanism (可推导机制)',
      natureNote: 'Academic long sentences obey strict clause hierarchy (1 core Subject + Main Verb, wrapped in removable modifiers) — this structure is 100% derivable.',
      wrongExample: 'Reading "The policy, introduced after decades of rapid urbanisation, failed" and treating "introduced" as the main verb.',
      rightExample: 'Peeling the comma-wrapped participle ("introduced after...") first to lock onto the 2-word core: "The policy failed."',
      whyFails: 'Past participles ("introduced / driven / funded") look identical to past-tense main verbs. Without peeling comma/dash wrappers, your brain attaches the wrong verb to the subject.',
      scopeRule: 'Peeling works for non-essential modifiers (commas, dashes, "which/driven by"); never peel a restrictive "that"-clause if it defines WHICH subset the sentence is about.'
    },
    stage3: {
      nature: 'mechanism',
      natureLabel: '⚙️ Derivable Mechanism (可推导机制)',
      natureNote: 'Paragraph cohesion follows an information-flow mechanism (Given → New, then a shell noun like "This shift" packages the whole previous clause as the new Given).',
      wrongExample: 'Reading "Such measures rarely succeed" and hunting only for a single word "measures" in the previous sentence.',
      rightExample: 'Mapping "Such measures" back to the entire action described earlier (e.g. "imposing congestion charges and restricting private vehicles").',
      whyFails: 'Academic shell nouns ("this phenomenon", "such an approach", "the former") compress whole clauses or processes, not just an identical repeated noun.',
      scopeRule: 'Always resolve backward pointers inside the preceding 1–2 sentences before interpreting the current sentence’s stance.'
    },
    stage4: {
      nature: 'hybrid',
      natureLabel: '🔀 Mechanism × Convention (机制×约定)',
      natureNote: 'Slot-shifting across noun/verb/adjective follows derivable grammar mechanics, while exact suffix spelling (-tion / -ise / -al) and Academic register pairs are conventions to absorb directly.',
      wrongExample: 'Over-nominalising: "The implementation of the utilisation of public transport resulted in the reduction of emissions."',
      rightExample: 'Balanced Academic prose: "Expanding public transport significantly reduced urban emissions."',
      whyFails: 'Stacking three abstract nouns in one clause hides who acted and turns crisp Academic English into unreadable bureaucratic fog.',
      scopeRule: 'Use nominalisation to package an already-introduced idea as a clean subject ("This expansion..."); keep at least one concrete, active verb doing the real work.'
    },
    stage5: {
      nature: 'mechanism',
      natureLabel: '⚙️ Derivable Mechanism (可推导机制)',
      natureNote: 'Academic hedging is a calibrated probability scale (evidence strength → modal/verb choice), not polite decoration.',
      wrongExample: 'Double-hedging ("This may possibly perhaps suggest...") OR zero-hedging ("Remote work completely destroys team culture.").',
      rightExample: 'Single calibrated hedge: "Prolonged remote work may weaken informal mentorship over time."',
      whyFails: 'Stacking 2–3 hedges signals uncertainty and fluff, whereas absolute claims ("completely destroys", "proves beyond doubt") collapse the moment one counterexample exists.',
      scopeRule: 'Use ONE clear hedge per debatable claim; drop hedges completely when stating verified data or definitions ("Water boils at 100°C", "Exports rose by 12% in 2022").'
    },
    stage6: {
      nature: 'convention',
      natureLabel: '📌 Convention · Store Directly (纯约定直记)',
      natureNote: 'Collocations ("curb emissions", "alleviate congestion", "bridge the digital divide") are established community conventions — do not waste energy forcing causal logic; absorb them as ready-made chunks.',
      wrongExample: 'Translating literally from Chinese logic: "fix emissions", "make laws strict", "cure traffic jams".',
      rightExample: 'Using established Academic partnerships: "curb emissions", "enforce stringent regulations", "alleviate traffic congestion".',
      whyFails: 'Grammar is 100% legal in "fix emissions", yet native Academic readers instantly flag it as unnatural because verbs and nouns pair by usage convention, not pure logic.',
      scopeRule: 'Treat collocations as indivisible 2–3 word units; learn them in topic clusters rather than trying to invent verb-noun pairs on the fly.'
    },
    stage7: {
      nature: 'mechanism',
      natureLabel: '⚙️ Derivable Mechanism (可推导机制)',
      natureNote: 'Rotating stakeholder lenses (Economic / Social / Environmental / Policy) and conceding one fair limit is a transferable reasoning engine usable on any unfamiliar topic.',
      wrongExample: 'Fake concession that contradicts yourself: "Subsidies are completely useless, although they are very effective."',
      rightExample: 'Scoped concession: "While transit subsidies strain municipal budgets in the short term, they yield larger long-term savings in health and productivity."',
      whyFails: 'A real concession narrows the scope (short-term cost vs long-term gain, or rural vs urban) rather than negating your own thesis.',
      scopeRule: 'Always pair a concession ("While / Admittedly") with a clear dimension shift (time horizon, cost vs benefit, or subgroup) so your stance stays coherent.'
    },
    stage8: {
      nature: 'hybrid',
      natureLabel: '🔀 Mechanism × Convention (机制×约定)',
      natureNote: 'The 3-beat expansion rhythm (Direct Answer → Reason → Micro-Example) and contrastive stress are derivable; exact spoken buffers ("That’s an interesting angle...") are idiomatic conventions.',
      wrongExample: 'Using formal essay connectors in Speaking: "Furthermore, it is undeniable that reading books is beneficial."',
      rightExample: 'Natural spoken rhythm: "Honestly, I’d say the biggest draw is how it slows your brain down — for instance, I read twenty minutes before bed..."',
      whyFails: 'Spoken Academic English is still SPOKEN: essay transitions ("Furthermore / Thus / It is undeniable that") sound memorised and stiff in a live conversation.',
      scopeRule: 'Use at most ONE brief buffer to buy thinking time; never chain two buffers ("Well, that’s a tricky question, to be honest, if I had to say...") or it sounds like stalling.'
    },
    stage9: {
      nature: 'hybrid',
      natureLabel: '🔀 Mechanism × Convention (机制×约定)',
      natureNote: 'Grouping visual data by shape/rank/spatial shift before citing numbers is a derivable cognitive strategy; prepositions ("rise by 20%" vs "rise to 20%") and British spellings ("pedestrianised") are exact conventions.',
      wrongExample: 'Confusing delta vs endpoint ("Sales rose to 15% from 40% to 55%") OR narrating every year linearly.',
      rightExample: 'Precision + Overview: "Overall, sales rose by 15 percentage points, climbing from 40% to 55%."',
      whyFails: '"To" marks the destination, whereas "by" marks the gap — swapping them reverses the math. Listing every raw point buries the macro trend.',
      scopeRule: 'Lead with the macro pattern (overall trend, largest share, or main spatial transformation), then select only turning points and extremes as proof.'
    }
  }
};
