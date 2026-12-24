// 閱讀文章 + 寫作素材
export const READINGS = [
  {
    id: "bullwhip",
    title: "The Bullwhip Effect in Supply Chains",
    topic: "供應鏈",
    paras: [
      "The bullwhip effect refers to the phenomenon in which small fluctuations in consumer demand are amplified as orders move upstream in a supply chain. A retailer that observes a slight increase in sales may place a larger order with its wholesaler, who in turn orders even more from the manufacturer.",
      "Several factors contribute to this distortion. Demand forecast updating, order batching, price fluctuations, and rationing during shortages all cause upstream members to perceive demand as more variable than it actually is. Consequently, firms hold excessive inventory, incur higher transportation costs, and experience poor capacity utilization.",
      "Although the bullwhip effect cannot be eliminated entirely, it can be substantially mitigated. Sharing point-of-sale data, reducing lead times, and adopting vendor-managed inventory enable supply chain partners to base their decisions on actual rather than inferred demand.",
    ],
    hard: [
      { s: "A retailer that observes a slight increase in sales may place a larger order with its wholesaler, who in turn orders even more from the manufacturer.",
        parse: "主詞 A retailer ← (that observes… 形容詞子句修飾 retailer) ｜ 動詞 may place ｜ 受詞 a larger order ｜ , who in turn… 非限定子句補充說明 wholesaler" },
    ],
    vocab: ["amplify", "upstream", "distortion", "rationing", "mitigate", "inferred"],
    qs: [
      { q: "What is the main idea of the passage?", opts: ["Retailers should avoid large orders.", "Demand variability is amplified upstream, and it can be reduced through coordination.", "The bullwhip effect can be completely eliminated.", "Price fluctuations are the only cause of the bullwhip effect."], a: 1, ex: "第一段定義、第二段原因、第三段解法 → 主旨是 B。" },
      { q: "The word \"mitigated\" in paragraph 3 is closest in meaning to ___.", opts: ["eliminated", "measured", "reduced", "ignored"], a: 2, ex: "mitigate = 減輕；文中前面說 cannot be eliminated entirely，所以不是 eliminated。" },
      { q: "Which is NOT mentioned as a cause of the bullwhip effect?", opts: ["Order batching", "Price fluctuations", "Rationing during shortages", "Labor strikes"], a: 3, ex: "第二段列出四個原因，沒有 labor strikes。" },
    ],
  },
  {
    id: "aijobs",
    title: "Will Automation Replace Workers?",
    topic: "科技與 AI",
    paras: [
      "Few topics generate as much anxiety as the prospect of machines replacing human labor. Early studies predicted that nearly half of all jobs were at high risk of automation. More recent research, however, suggests that this estimate was exaggerated, because it treated entire occupations as automatable rather than examining the individual tasks that make up each job.",
      "When jobs are broken down into tasks, a different picture emerges. Most occupations contain a mix of routine tasks, which machines perform well, and non-routine tasks that require judgment, creativity, or social interaction. Automation therefore tends to reshape jobs rather than eliminate them outright. Bank tellers, for example, did not disappear after the introduction of ATMs; instead, their role shifted toward customer relationships and sales.",
      "This does not mean the transition will be painless. Workers whose jobs consist largely of routine tasks face real displacement, and the benefits of productivity gains are not evenly distributed. Policymakers are thus increasingly focused on retraining programs that help workers acquire skills complementary to, rather than substitutable by, intelligent machines.",
    ],
    hard: [
      { s: "More recent research, however, suggests that this estimate was exaggerated, because it treated entire occupations as automatable rather than examining the individual tasks that make up each job.",
        parse: "主詞 research ｜ 動詞 suggests ｜ that 子句當受詞 ｜ because 子句說明原因 ｜ A rather than B：treated… 而不是 examining… ｜ that make up each job 修飾 tasks" },
    ],
    vocab: ["prospect", "exaggerated", "routine", "outright", "displacement", "complementary"],
    qs: [
      { q: "According to the passage, why were early predictions exaggerated?", opts: ["They ignored the cost of machines.", "They assumed whole occupations could be automated instead of analyzing tasks.", "They focused only on bank tellers.", "They overestimated the number of workers."], a: 1, ex: "第一段最後：treated entire occupations as automatable rather than examining the individual tasks。" },
      { q: "The example of bank tellers is used to show that ___.", opts: ["ATMs failed commercially", "automation often changes jobs rather than eliminating them", "banks reduced their staff sharply", "customers prefer machines"], a: 1, ex: "第二段：Automation tends to reshape jobs rather than eliminate them，接著舉 bank tellers 為例。" },
      { q: "The word \"complementary\" in the last paragraph is closest in meaning to ___.", opts: ["free of charge", "supportive and additional", "identical", "opposing"], a: 1, ex: "complementary to = 與…互補；和 substitutable by（可被取代）相對。" },
      { q: "What is the author's attitude toward the effects of automation?", opts: ["Entirely optimistic", "Entirely pessimistic", "Balanced: jobs change, but some workers still face real difficulties", "Indifferent"], a: 2, ex: "第三段 This does not mean the transition will be painless → 持平觀點。" },
    ],
  },
  {
    id: "circular",
    title: "From a Linear to a Circular Economy",
    topic: "永續與能源",
    paras: [
      "For most of the industrial era, production has followed a linear model: raw materials are extracted, turned into products, and eventually discarded. This \"take-make-dispose\" approach assumes that resources are abundant and that waste can be absorbed by the environment at little cost. Neither assumption holds today.",
      "A circular economy seeks to keep materials in use for as long as possible. Products are designed to be repaired, remanufactured, or recycled, so that the value embedded in them is not lost at the end of their first life. Some manufacturers have shifted from selling products to selling services; a lighting company, for instance, may charge customers for illumination rather than for light bulbs, giving the firm an incentive to make bulbs that last longer.",
      "Critics point out that recycling itself consumes energy and that many products are too complex to disassemble economically. Nonetheless, advocates argue that the main obstacles are not technical but institutional: tax systems, accounting rules, and consumer habits are still built around the linear model.",
    ],
    hard: [
      { s: "Products are designed to be repaired, remanufactured, or recycled, so that the value embedded in them is not lost at the end of their first life.",
        parse: "主詞 Products ｜ 動詞 are designed（被動）｜ to be repaired / remanufactured / recycled 三個平行的被動不定詞 ｜ so that 引導目的子句 ｜ embedded in them 是過去分詞片語修飾 value" },
    ],
    vocab: ["extracted", "discarded", "abundant", "remanufactured", "incentive", "institutional"],
    qs: [
      { q: "Which assumption of the linear model does the author reject?", opts: ["Products can be sold as services.", "Resources are abundant and waste is cheap to absorb.", "Recycling consumes energy.", "Consumers prefer durable goods."], a: 1, ex: "第一段：assumes that resources are abundant and that waste can be absorbed… Neither assumption holds today。" },
      { q: "Why would a lighting company that sells illumination make longer-lasting bulbs?", opts: ["Because the law requires it", "Because it earns more when bulbs need replacing less often", "Because customers buy more bulbs", "Because recycling is free"], a: 1, ex: "賣「照明服務」時，燈泡越耐用，公司成本越低 → 有誘因做耐用的燈泡。" },
      { q: "According to advocates, the main barriers to a circular economy are ___.", opts: ["technical", "institutional", "geographical", "biological"], a: 1, ex: "最後一句：not technical but institutional。" },
    ],
  },
  {
    id: "nudge",
    title: "Nudges and Decision-Making",
    topic: "心理與行為",
    paras: [
      "Traditional economics assumes that people make rational decisions by carefully weighing costs and benefits. Behavioral research has shown, however, that choices are strongly influenced by how options are presented. A small change in the \"choice architecture\" — the context in which decisions are made — can lead to large changes in behavior.",
      "One of the most cited examples involves retirement savings. When employees must actively sign up for a pension plan, participation rates are often low. When enrollment is automatic and employees must actively opt out, participation rises dramatically, even though the financial incentives are identical. The default option, it seems, carries a powerful psychological weight.",
      "Such interventions, known as nudges, are attractive to governments because they are inexpensive and preserve freedom of choice. Yet critics warn that nudges can be manipulative if people are unaware of them, and that they address symptoms rather than the underlying causes of poor decisions.",
    ],
    hard: [
      { s: "When enrollment is automatic and employees must actively opt out, participation rises dramatically, even though the financial incentives are identical.",
        parse: "When 子句（兩個子句以 and 連接）｜ 主要子句 participation rises ｜ even though 讓步子句：即使誘因相同" },
    ],
    vocab: ["rational", "architecture", "enrollment", "default", "intervention", "manipulative"],
    qs: [
      { q: "The retirement savings example demonstrates that ___.", opts: ["financial incentives are the main driver of behavior", "default options strongly influence choices", "employees dislike pension plans", "automatic enrollment is illegal"], a: 1, ex: "誘因相同，只改預設選項，參與率就大增 → 預設選項影響很大。" },
      { q: "Why are nudges attractive to governments?", opts: ["They are cheap and do not remove choices.", "They force people to save.", "They replace taxes.", "They are invisible to critics."], a: 0, ex: "第三段：inexpensive and preserve freedom of choice。" },
      { q: "Which is a criticism of nudges mentioned in the passage?", opts: ["They are too expensive.", "They may be manipulative and ignore root causes.", "They reduce participation.", "They only work in economics."], a: 1, ex: "最後一句列出兩個批評：manipulative、address symptoms rather than causes。" },
    ],
  },
  {
    id: "causation",
    title: "Correlation Is Not Causation",
    topic: "研究與數據",
    paras: [
      "Data on ice cream sales and drowning incidents reveal a striking pattern: both rise and fall together over the year. It would be absurd, however, to conclude that eating ice cream causes drowning. Both variables are driven by a third factor, hot weather, which increases both swimming and the demand for cold desserts.",
      "Such confounding variables are a persistent problem in observational studies. A company might observe that employees who attend training programs are more productive, but this does not prove that training raises productivity. Highly motivated employees may be more likely both to volunteer for training and to perform well.",
      "The most reliable way to establish causation is a randomized controlled experiment, in which participants are randomly assigned to treatment and control groups. Randomization ensures that, on average, the groups differ only in the treatment itself. When experiments are impractical or unethical, researchers rely on statistical techniques to approximate this ideal, but the conclusions must then be interpreted with caution.",
    ],
    hard: [
      { s: "Highly motivated employees may be more likely both to volunteer for training and to perform well.",
        parse: "be likely to V（可能會）｜ both A and B 平行：to volunteer… / to perform… ｜ 意思：動機高的員工本來就比較會報名、也比較會表現好" },
    ],
    vocab: ["striking", "confounding", "observational", "randomized", "impractical", "approximate"],
    qs: [
      { q: "In the ice cream example, hot weather is ___.", opts: ["the result of drowning", "a confounding variable", "a control group", "a random error"], a: 1, ex: "同時影響兩個變數的第三因子 = 干擾變數 confounding variable。" },
      { q: "Why doesn't the training example prove that training raises productivity?", opts: ["The sample is too small.", "Motivated employees may both attend training and perform well.", "Training is too expensive.", "Productivity cannot be measured."], a: 1, ex: "第二段最後一句：動機是第三因子。" },
      { q: "What is the main advantage of random assignment?", opts: ["It is cheaper.", "It makes groups differ only in the treatment, on average.", "It eliminates the need for data.", "It guarantees significant results."], a: 1, ex: "Randomization ensures that… the groups differ only in the treatment itself。" },
      { q: "The passage would most likely appear in ___.", opts: ["a travel guide", "an introductory research methods textbook", "a cooking magazine", "a company's annual report"], a: 1, ex: "內容在講相關與因果、實驗設計 → 研究方法教科書。" },
    ],
  },
  {
    id: "chipwater",
    title: "Water: The Hidden Input of Chip Making",
    topic: "科技與永續",
    paras: [
      "Semiconductors are often described as the oil of the digital age, but the industry depends heavily on a far more ordinary resource: water. A single large fabrication plant can consume tens of thousands of tons of ultrapure water every day to rinse silicon wafers between hundreds of processing steps. Because even microscopic impurities can ruin a chip, the water must be filtered far beyond drinking-water standards.",
      "This dependence became painfully clear in 2021, when Taiwan experienced its worst drought in more than half a century. Reservoirs fell to record lows, and chip makers had to truck in water and accelerate recycling projects to keep production running. The episode prompted governments and firms to recognize that water security is now a matter of economic security.",
      "In response, leading manufacturers have invested in systems that recycle more than 80 percent of the water they use, and some are building plants that treat municipal wastewater for industrial use. Critics argue, however, that such measures merely shift the burden: as new plants are built, total demand continues to rise, and farmers in nearby regions may still lose access during dry seasons. Whether technological fixes can keep pace with expansion remains an open question.",
    ],
    hard: [
      { s: "Critics argue, however, that such measures merely shift the burden: as new plants are built, total demand continues to rise, and farmers in nearby regions may still lose access during dry seasons.",
        parse: "主要子句 Critics argue that … ｜ 冒號後補充說明「為什麼只是轉移負擔」：as 子句（隨著新廠興建）＋ 兩個並列子句 total demand continues… and farmers may still…" },
    ],
    vocab: ["impurities", "drought", "reservoirs", "recycling", "municipal", "burden"],
    qs: [
      { q: "What is the main idea of the passage?", opts: ["Chip makers have solved their water problems through recycling.", "Water is a critical and increasingly contested resource for the chip industry.", "Taiwan should stop building new semiconductor plants.", "Ultrapure water is cheaper than drinking water."], a: 1, ex: "第一段指出依賴水、第二段乾旱事件、第三段因應與爭議 → 水是關鍵且有爭議的資源。" },
      { q: "Why must water used in chip making be filtered beyond drinking-water standards?", opts: ["Because it is reused for farming.", "Because tiny impurities can damage chips.", "Because the government requires it.", "Because it is cheaper to filter more."], a: 1, ex: "第一段：even microscopic impurities can ruin a chip。" },
      { q: "The word \"prompted\" in paragraph 2 is closest in meaning to ___.", opts: ["delayed", "caused", "prevented", "ignored"], a: 1, ex: "The episode prompted governments… to recognize → 促使、引起。" },
      { q: "Which of the following is NOT mentioned as a response by manufacturers?", opts: ["Recycling most of the water they use", "Treating municipal wastewater", "Trucking in water during the drought", "Moving all production overseas"], a: 3, ex: "文中提到回收、處理都市廢水、用卡車運水，沒有提到全部移到海外。" },
      { q: "What can be inferred about the critics' view?", opts: ["They believe recycling is useless.", "They worry that growth in demand may outpace efficiency gains.", "They support building more reservoirs.", "They think farmers use too much water."], a: 1, ex: "total demand continues to rise、Whether technological fixes can keep pace → 擔心需求成長追過改善。" },
    ],
  },
  {
    id: "gig",
    title: "The Gig Economy: Freedom or Insecurity?",
    topic: "社會與工作",
    paras: [
      "Digital platforms have made it easier than ever to work without a traditional employer. Delivery riders, ride-hailing drivers, and freelance designers can log in whenever they choose and accept tasks through an app. Supporters of this \"gig economy\" emphasize the flexibility it offers, particularly to students, parents, and people seeking extra income.",
      "Yet flexibility comes at a price. Because gig workers are usually classified as independent contractors rather than employees, they are often excluded from minimum wage protection, health insurance, and paid leave. Their income can fluctuate sharply from week to week, and algorithms that assign tasks and set prices are rarely transparent. Workers may not know why their earnings suddenly fall or why their accounts are suspended.",
      "Several governments have begun to respond. Some courts have ruled that platform workers should be treated as employees, while other countries have created a third category that offers partial protection without eliminating flexibility. Platforms warn that stricter rules will raise prices and reduce the number of available jobs. The debate ultimately reflects a broader question: how should labor laws designed for factories and offices adapt to work organized by software?",
    ],
    hard: [
      { s: "Because gig workers are usually classified as independent contractors rather than employees, they are often excluded from minimum wage protection, health insurance, and paid leave.",
        parse: "Because 原因子句（被動 are classified as A rather than B）｜ 主要子句 they are excluded from 三個並列名詞" },
    ],
    vocab: ["flexibility", "classified", "contractors", "fluctuate", "transparent", "suspended"],
    qs: [
      { q: "The passage is mainly concerned with ___.", opts: ["how to become a delivery rider", "the benefits and risks of gig work and how laws may adapt", "why algorithms are always unfair", "the history of labor unions"], a: 1, ex: "第一段優點、第二段風險、第三段法規因應 → 好處、風險與法律調整。" },
      { q: "According to the passage, why are gig workers often excluded from minimum wage protection?", opts: ["They work fewer hours.", "They are classified as independent contractors.", "They earn more than employees.", "They refuse insurance."], a: 1, ex: "第二段第一句。" },
      { q: "The word \"fluctuate\" in paragraph 2 is closest in meaning to ___.", opts: ["increase steadily", "change irregularly", "remain fixed", "disappear"], a: 1, ex: "from week to week 大幅變動 → 不規則變化。" },
      { q: "Which is NOT mentioned as a government response?", opts: ["Courts ruling that platform workers are employees", "Creating a third category of workers", "Banning ride-hailing apps", "Offering partial protection"], a: 2, ex: "文中沒有提到禁止叫車 App。" },
      { q: "What do platforms claim will happen under stricter rules?", opts: ["Workers will earn more.", "Prices will rise and jobs will decrease.", "Algorithms will become transparent.", "More students will join."], a: 1, ex: "第三段：stricter rules will raise prices and reduce the number of available jobs。" },
    ],
  },
  {
    id: "twin",
    title: "Digital Twins in Manufacturing",
    topic: "科技與 AI",
    paras: [
      "A digital twin is a virtual model of a physical system that is continuously updated with data from sensors. In a factory, a digital twin can mirror the status of machines, inventory, and workers in real time. Engineers can then test changes in the virtual model, such as a new production schedule or layout, before applying them to the real plant.",
      "The appeal is obvious. Experiments on a real production line are costly and risky, whereas simulations can be repeated at almost no cost. Companies report that digital twins help them predict machine failures, reduce downtime, and shorten the time needed to introduce new products. In complex systems where many variables interact, the ability to explore \"what if\" scenarios is especially valuable.",
      "Nevertheless, building a reliable twin is far from simple. The model is only as good as the data that feed it, and many older factories lack sensors or use incompatible software. Maintaining the twin also requires staff who understand both the physical process and data science, a combination that remains scarce. For small and medium-sized firms, the initial investment may outweigh the expected benefits.",
    ],
    hard: [
      { s: "The model is only as good as the data that feed it, and many older factories lack sensors or use incompatible software.",
        parse: "only as good as … 「只和…一樣好」= 品質取決於資料 ｜ that feed it 修飾 data ｜ and 連接第二個子句" },
    ],
    vocab: ["virtual", "mirror", "downtime", "scenarios", "incompatible", "outweigh"],
    qs: [
      { q: "What is the best title for the passage?", opts: ["Why Factories Should Avoid Simulation", "Digital Twins: Promise and Practical Limits", "How to Install Sensors", "The End of Physical Factories"], a: 1, ex: "第二段好處、第三段限制 → 前景與實際限制。" },
      { q: "According to the passage, what is one advantage of testing changes in a digital twin?", opts: ["It removes the need for engineers.", "It avoids the cost and risk of real experiments.", "It guarantees zero defects.", "It replaces all sensors."], a: 1, ex: "第二段：experiments on a real line are costly and risky, whereas simulations can be repeated at almost no cost。" },
      { q: "The phrase \"only as good as the data that feed it\" suggests that ___.", opts: ["data quality limits the model's usefulness", "the model improves itself without data", "data are not important", "more software solves every problem"], a: 0, ex: "模型品質受資料品質限制。" },
      { q: "Which of the following is NOT mentioned as a challenge?", opts: ["Lack of sensors in older factories", "Incompatible software", "Shortage of skilled staff", "Opposition from labor unions"], a: 3, ex: "文中沒有提到工會反對。" },
      { q: "It can be inferred that small and medium-sized firms ___.", opts: ["benefit most from digital twins", "may find digital twins too expensive at first", "do not use any data", "already have the necessary staff"], a: 1, ex: "最後一句：initial investment may outweigh the expected benefits。" },
    ],
  },
  {
    id: "fatigue",
    title: "Decision Fatigue",
    topic: "心理與行為",
    paras: [
      "Every day, people make thousands of decisions, from what to eat to how to respond to an email. Some psychologists argue that the ability to make good decisions is a limited resource that becomes depleted with use. After a long series of choices, people tend to take shortcuts: they either choose the default option or avoid deciding altogether. This phenomenon is known as decision fatigue.",
      "A frequently cited study of parole judges found that prisoners were more likely to receive a favorable decision early in the morning or right after a meal break than late in a session. The researchers suggested that as judges grew mentally tired, they defaulted to the safer choice of denying parole. Similar patterns have been reported among doctors, who prescribe more unnecessary antibiotics as their shifts progress.",
      "The concept has practical implications for organizations. Managers can schedule important decisions earlier in the day, reduce the number of trivial choices employees face, and design systems with sensible defaults. However, some researchers caution that the evidence is mixed and that people's beliefs about their own willpower may influence how tired they feel. Decision fatigue may therefore be real, but its strength likely depends on context.",
    ],
    hard: [
      { s: "The researchers suggested that as judges grew mentally tired, they defaulted to the safer choice of denying parole.",
        parse: "suggested that + 名詞子句 ｜ 子句中 as 引導時間/比例子句（隨著法官變累）｜ default to + N：預設採取…" },
    ],
    vocab: ["depleted", "shortcuts", "favorable", "prescribe", "trivial", "caution"],
    qs: [
      { q: "What is decision fatigue?", opts: ["A medical condition caused by lack of sleep", "A decline in decision quality after making many choices", "The habit of making decisions quickly", "A method for training judges"], a: 1, ex: "第一段定義。" },
      { q: "In the study of parole judges, when were prisoners most likely to receive a favorable decision?", opts: ["Late in a session", "Early in the morning or after a break", "On weekends", "When judges were angry"], a: 1, ex: "第二段第一句。" },
      { q: "The word \"trivial\" in paragraph 3 is closest in meaning to ___.", opts: ["unimportant", "difficult", "expensive", "urgent"], a: 0, ex: "trivial choices = 瑣碎、不重要的選擇。" },
      { q: "Which is NOT suggested as a way for organizations to respond?", opts: ["Scheduling important decisions earlier", "Reducing trivial choices", "Designing sensible defaults", "Increasing working hours"], a: 3, ex: "增加工時不在建議中。" },
      { q: "What is the author's attitude toward the concept of decision fatigue?", opts: ["Completely skeptical", "Cautiously accepting: it may be real but depends on context", "Strongly enthusiastic without reservations", "Indifferent"], a: 1, ex: "最後一句：may be real, but its strength likely depends on context → 審慎接受。" },
    ],
  },
  {
    id: "cbam",
    title: "Carbon Border Taxes and Global Trade",
    topic: "永續與經濟",
    paras: [
      "When one country imposes strict climate rules, its manufacturers may face higher costs than competitors in countries with weaker regulations. This can lead to \"carbon leakage\": production simply moves to places where polluting is cheaper, and global emissions do not fall. To address this problem, the European Union has introduced a carbon border adjustment mechanism that charges importers for the carbon emitted in producing certain goods, such as steel, cement, and aluminum.",
      "Supporters argue that the mechanism creates a level playing field and encourages exporting countries to adopt cleaner technologies. Exporters that can prove low emissions will pay less, giving them a competitive advantage. For export-oriented economies, including Taiwan, the policy has accelerated efforts to measure carbon footprints across supply chains.",
      "Critics, however, view the tax as a form of disguised protectionism. Developing countries complain that they are being asked to pay for a problem largely created by industrialized nations, and that the costs of measuring and reporting emissions fall heavily on small suppliers. There are also concerns that similar measures by other economies could fragment global trade into competing carbon rules. How to balance climate goals with fair trade is likely to remain a central issue in international negotiations.",
    ],
    hard: [
      { s: "Developing countries complain that they are being asked to pay for a problem largely created by industrialized nations.",
        parse: "complain that + 子句 ｜ are being asked（現在進行被動）｜ largely created by … 過去分詞片語修飾 a problem" },
    ],
    vocab: ["leakage", "importers", "competitive", "accelerated", "protectionism", "fragment"],
    qs: [
      { q: "What problem is the carbon border adjustment mechanism designed to address?", opts: ["Rising oil prices", "Production moving to countries with weaker climate rules", "A shortage of steel", "Low wages in Europe"], a: 1, ex: "第一段：carbon leakage。" },
      { q: "According to supporters, how can exporters benefit from the mechanism?", opts: ["By avoiding all taxes", "By proving low emissions and paying less", "By moving to Europe", "By reducing wages"], a: 1, ex: "第二段：Exporters that can prove low emissions will pay less。" },
      { q: "The phrase \"disguised protectionism\" in paragraph 3 means ___.", opts: ["open support for free trade", "trade barriers hidden behind another purpose", "a tax on luxury goods", "environmental education"], a: 1, ex: "以環保為名、實際保護本國產業。" },
      { q: "Which of the following is NOT a criticism mentioned in the passage?", opts: ["It burdens small suppliers.", "Developing countries pay for a problem they did not mainly create.", "It may fragment global trade.", "It will completely stop climate change."], a: 3, ex: "「會完全阻止氣候變遷」不是批評，也沒被提到。" },
      { q: "The passage would most likely appear in ___.", opts: ["a cooking magazine", "an economics or policy journal", "a travel guide", "a children's storybook"], a: 1, ex: "討論貿易與氣候政策 → 經濟或政策刊物。" },
    ],
  },
];

export const WRITING = {
  structures: [
    {
      name: "論說文（Argumentative）五段式",
      parts: [
        ["Introduction", "背景 1–2 句 → 爭議點 → 明確立場（thesis）", "With the rapid development of ___, whether ___ has become a heated debate. From my perspective, ___ because ___ and ___."],
        ["Body 1", "論點一 + 解釋 + 例子", "First and foremost, ___. For instance, ___. This clearly shows that ___."],
        ["Body 2", "論點二 + 數據/研究", "In addition, ___. According to recent studies, ___. As a result, ___."],
        ["Concession", "承認反方 → 反駁", "Admittedly, some may argue that ___. However, this view overlooks the fact that ___."],
        ["Conclusion", "重申立場 + 建議/展望", "In conclusion, ___. Therefore, it is advisable that ___ so that ___."],
      ],
    },
    {
      name: "摘要 / 研究段落（Summary）",
      parts: [
        ["目的", "研究在做什麼", "This study aims to investigate ___."],
        ["方法", "怎麼做", "To this end, a ___ model was developed and tested using ___."],
        ["結果", "發現", "The results indicate that ___ significantly ___."],
        ["意涵", "貢獻", "These findings provide practical implications for ___."],
      ],
    },
  ],
  patterns: [
    ["It is widely acknowledged that…", "眾所公認…"],
    ["Not only… but also…", "不僅…而且…（置首要倒裝）"],
    ["Given that…, it is reasonable to…", "鑒於…，合理的做法是…"],
    ["…, which in turn leads to…", "…進而導致…"],
    ["The extent to which… depends on…", "…的程度取決於…"],
    ["A is attributable to B", "A 歸因於 B"],
    ["There is a trade-off between A and B", "A 與 B 之間有取捨"],
    ["Contrary to popular belief, …", "與一般看法相反…"],
    ["It remains unclear whether…", "是否…仍不清楚"],
    ["…plays a pivotal role in…", "…在…中扮演關鍵角色"],
  ],
  ideas: [
    { topic: "Should AI replace human decision-making in manufacturing?",
      pro: ["處理大量即時數據，速度快、一致性高", "減少人為疲勞與錯誤", "預測保養降低停機"],
      con: ["黑箱，難以解釋與問責", "資料偏誤導致錯誤決策", "例外狀況仍需人類經驗"],
      ex: "例：半導體廠用 AI 做缺陷檢測，但最終良率決策仍由工程師判斷（human-in-the-loop）" },
    { topic: "Is remote work beneficial to productivity?",
      pro: ["省通勤時間", "專注、彈性", "企業可招募全球人才"],
      con: ["溝通成本上升", "團隊凝聚力下降", "工作與生活界線模糊"],
      ex: "例：混合辦公（hybrid）成為多數科技公司的折衷方案" },
  ],
};
