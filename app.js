(() => {
  'use strict';
  const STORAGE_KEY = 'ancient-soul-quiz-v1';
  const RESULT_SESSION_KEY = 'ancient-soul-current-result-v1';
  const SHARED_SESSION_KEY = 'ancient-soul-shared-result-v1';
  const ACCESS_SESSION_KEY = 'ancient-soul-paid-session-v1';
  const PREFERENCE_SESSION_KEY = 'ancient-soul-match-preference-v1';
  const VALID_PREFERENCES = ['all', 'male', 'female'];
  const PREFERENCE_LABELS = { all: '不限', male: '男性人物', female: '女性人物' };
  const MAX_TESTS_PER_SESSION = 3;
  const DIMS = ['M', 'A', 'E', 'C', 'I'];
  const DIM_LABELS = { M: '谋略', A: '行动力', E: '情感力', C: '创造力', I: '独立性' };
  const LETTERS = ['A', 'B', 'C', 'D'];

  const questions = [
    { category: '人生选择 · 乱世抉择', title: '假如你穿越到古代，正好遇到天下大乱，你会选择先做什么？', options: [
      ['先分析局势和资源，制定全盘计划。', { M: 2, A: 1 }], ['召集伙伴，马上处理最紧急的问题。', { A: 2, M: 1 }], ['先安顿重要的人，稳定大家的情绪。', { E: 2, I: 1 }], ['离开旧秩序，寻找一条全新的生路。', { C: 2, I: 1 }]
    ]},
    { category: '处世方式 · 朋友失信', title: '你最信任的朋友突然违背了承诺，你会怎么做？', options: [
      ['弄清事实和原因，再决定是否原谅。', { M: 2, E: 1 }], ['直接找对方谈清楚，明确表达自己的态度。', { A: 2, I: 1 }], ['表达自己的失望，同时愿意听对方解释。', { E: 2, M: 1 }], ['不再纠缠，调整边界，继续自己的生活。', { I: 2, C: 1 }]
    ]},
    { category: '人生选择 · 重大机会', title: '现在有一个改变人生的机会，但风险很高，你会？', options: [
      ['评估长期收益和风险，确认计划后再行动。', { M: 2, I: 1 }], ['先迈出一步，边做边调整。', { A: 2, C: 1 }], ['找值得信赖的人讨论，听取不同意见。', { E: 2, M: 1 }], ['选择最能保留自由和创造空间的道路。', { C: 2, I: 1 }]
    ]},
    { category: '处世方式 · 团队争执', title: '你带领一个团队，所有人意见不合，你会？', options: [
      ['梳理目标、分工和规则，让大家重新回到正轨。', { M: 2, E: 1 }], ['定下方向，承担决策责任，推动事情继续。', { A: 2, M: 1 }], ['让每个人说出顾虑，尽可能协调共识。', { E: 2, C: 1 }], ['先做一个小实验，用实际结果打破争论。', { C: 2, I: 1 }]
    ]},
    { category: '危机应对 · 计划失败', title: '你精心准备的计划突然失败，你会？', options: [
      ['复盘原因，找出系统性漏洞。', { M: 2, A: 1 }], ['先解决眼前的问题，再逐步修复。', { A: 2, I: 1 }], ['安抚团队，照顾受到影响的人。', { E: 2, C: 1 }], ['放弃旧方案，重新寻找另一种可能。', { C: 2, E: 1 }]
    ]},
    { category: '人生选择 · 人生追求', title: '以下哪一种生活最让你向往？', options: [
      ['获得更大影响力，完成一个长远目标。', { M: 2, I: 1 }], ['不断克服困难，完成具有挑战性的任务。', { A: 2, I: 1 }], ['拥有真诚亲密、能够互相支持的关系。', { E: 2, A: 1 }], ['按自己的节奏生活，持续创造和探索。', { C: 2, I: 1 }]
    ]},
    { category: '性格偏好 · 一本空白书', title: '如果有人送你一本空白的古书，你会在上面写什么？', options: [
      ['一套治理天下、规划未来的策略。', { M: 2, C: 1 }], ['一份目标、期限和执行清单。', { A: 2, M: 1 }], ['写给重要之人的信，记录人生故事。', { E: 2, C: 1 }], ['写诗、随笔，以及各种大胆的新想法。', { I: 2, C: 1 }]
    ]},
    { category: '危机应对 · 真假难辨', title: '当你遇到一件信息混乱、真假难辨的事情，你会？', options: [
      ['寻找可靠材料，反复交叉验证。', { M: 2, C: 1 }], ['做一次小规模尝试，用行动验证。', { A: 2, M: 1 }], ['找相关的人沟通，理解各方处境。', { E: 2, M: 1 }], ['结合自己的直觉和原则，先选定方向。', { I: 2, C: 1 }]
    ]},
    { category: '性格偏好 · 团队角色', title: '在一群人中，你最自然地扮演什么角色？', options: [
      ['负责规划布局的人。', { M: 2, A: 1 }], ['把事情推进到底的人。', { A: 2, M: 1 }], ['协调关系、凝聚团队的人。', { E: 2, A: 1 }], ['提出新点子、打开新局面的人。', { C: 2, I: 1 }]
    ]},
    { category: '处世方式 · 规则与自由', title: '当你发现一套沿用多年的规则已经不合时宜，你会？', options: [
      ['先理解规则的目的，再优化不合理流程。', { M: 2, I: 1 }], ['必要时打破惯例，迅速解决问题。', { A: 2, I: 1 }], ['关注规则对每个人是否公平。', { E: 2, M: 1 }], ['提出新的方案，重新定义游戏规则。', { C: 2, I: 1 }]
    ]},
    { category: '危机应对 · 巨大压力', title: '当你同时面对多个紧急任务，你会？', options: [
      ['先排列优先级，一件件处理。', { M: 2, A: 1 }], ['快速作出决定，先把局面稳定下来。', { A: 2, C: 1 }], ['寻求协作，避免团队相互消耗。', { E: 2, A: 1 }], ['暂时抽离，从新的角度寻找思路。', { C: 2, I: 1 }]
    ]},
    { category: '性格偏好 · 他人的评价', title: '别人最常用哪句话评价你，会让你感到最开心？', options: [
      ['你总能看清复杂问题的关键。', { M: 2, C: 1 }], ['你说到做到，关键时刻靠得住。', { A: 2, E: 1 }], ['你很懂别人，也很有温度。', { E: 2, I: 1 }], ['你有自己的审美和生活方式。', { C: 2, I: 1 }]
    ]},
    { category: '处世方式 · 朋友求助', title: '一个很好的朋友陷入人生低谷，向你求助，你会？', options: [
      ['帮助对方分析利弊，找到更稳妥的方案。', { M: 2, E: 1 }], ['直接陪对方解决实际问题。', { A: 2, E: 1 }], ['先认真听对方说完，给予陪伴和理解。', { E: 2, I: 1 }], ['鼓励对方找回自主权，走自己的道路。', { I: 2, C: 1 }]
    ]},
    { category: '人生选择 · 理想身份', title: '假如生活在古代，你最希望从事哪种角色？', options: [
      ['策划者、谋士、研究者。', { M: 2, I: 1 }], ['开拓者、负责人、带队者。', { A: 2, M: 1 }], ['老师、顾问、帮助和连接他人的角色。', { E: 2, C: 1 }], ['创作者、旅行者、探索者。', { C: 2, I: 1 }]
    ]},
    { category: '人生选择 · 安稳与自由', title: '如果必须在安稳生活和自由人生之间做选择，你会？', options: [
      ['比较长期代价，找到适合自己的平衡点。', { M: 2, I: 1 }], ['宁愿承担风险，也要争取成长。', { A: 2, I: 1 }], ['优先考虑身边人的安全与安稳。', { E: 2, A: 1 }], ['优先选择自由，即使生活简单一些。', { I: 2, C: 1 }]
    ]},
    { category: '人生理想 · 改变世界', title: '如果给你一次机会，让你改变世界的一件事，你会选择？', options: [
      ['让制度更加公平、合理和高效。', { M: 2, E: 1 }], ['解决一个具体而又迫切的问题。', { A: 2, E: 1 }], ['减少误解和伤害，让人们更加理解彼此。', { E: 2, M: 1 }], ['创造一种全新的生活方式或表达方式。', { C: 2, A: 1 }]
    ]},
    { category: '人生理想 · 人生意义', title: '你认为怎样的人生最有意义？', options: [
      ['留下经得起时间检验的成果。', { M: 2, C: 1 }], ['突破自己的极限，完成不敢想象的目标。', { A: 2, I: 1 }], ['与重要的人建立深厚而真实的联系。', { E: 2, I: 1 }], ['忠于自己，活出独特的人生。', { C: 2, I: 1 }]
    ]},
    { category: '人生理想 · 千年之后', title: '假如千年之后有人评价你，你最希望他们说什么？', options: [
      ['这是一个有智慧、能洞察全局的人。', { M: 2, E: 1 }], ['这是一个有担当、遇事敢于行动的人。', { A: 2, I: 1 }], ['这是一个真诚善良、让人感到温暖的人。', { E: 2, C: 1 }], ['这是一个自由而独特，从未活成别人期待模样的人。', { C: 2, I: 1 }]
    ]}
  ];

  const profiles = [
    { id:'zhugeliang', gender:'male', name:'诸葛亮', era:'三国 · 蜀汉', role:'运筹帷幄的谋略家', tagline:'胸有丘壑，运筹千里。', vector:{M:80,A:44,E:48,C:36,I:36}, tags:['深谋远虑','理性沉稳','责任感'], motto:'先谋后动，步步为营', description:'你习惯在行动之前看清全局，不喜欢盲目冒险。面对复杂问题，你会先观察、分析，再寻找更稳妥的路径。你重视承诺，也愿意为了长期目标承担责任。', strengths:['善于拆解复杂问题，抓住真正的关键。','能够规划长期目标，不容易被眼前变化带偏。','责任感强，关键时刻值得信赖。'], weaknesses:['有时思虑过多，容易把压力留给自己。','过于追求周全，可能因此错过行动窗口。'], advice:'计划是为了帮助你出发，而不是让你一直停留在纸上。允许自己在不完美中迈出第一步。', historyTitle:'人物小笺 · 三国蜀汉', history:'诸葛亮（181—234），字孔明，三国时期蜀汉丞相。后世常以“鞠躬尽瘁”的形象记住他，其政治与军事活动也长期成为文学和历史叙事的重要主题。', color:'#718477' },
    { id:'libai', gender:'male', name:'李白', era:'唐代 · 盛唐', role:'浪漫自由的诗人', tagline:'仗剑天涯，自在如风。', vector:{M:38,A:39,E:31,C:77,I:76}, tags:['浪漫洒脱','想象丰沛','崇尚自由'], motto:'心有山海，不困于方寸', description:'你有丰富的想象力和鲜明的个人审美，不太愿意被固定规则定义。你向往辽阔的生活，也愿意为热爱的事物投入情绪与时间。对你而言，人生不只是一张待完成的清单。', strengths:['感受力丰富，容易发现日常中的诗意。','敢于表达自我，不轻易随波逐流。','想象力充沛，常能提出新鲜的视角。'], weaknesses:['容易被一时兴致带着走，持续推进需要刻意练习。','不喜欢受约束，有时会低估现实中的协作成本。'], advice:'自由不只是离开限制，也包括为真正热爱的事持续投入。给灵感一个可以落地的容器。', historyTitle:'人物小笺 · 唐代', history:'李白（701—762），字太白，唐代诗人。其诗歌以豪放飘逸、想象奇特著称，常写山水、饮酒、行旅与理想，后世称其为“诗仙”。', color:'#9eaa9b' },
    { id:'sushi', gender:'male', name:'苏轼', era:'北宋 · 文学家', role:'豁达乐观的生活家', tagline:'一蓑烟雨，笑看人生。', vector:{M:32,A:66,E:65,C:41,I:42}, tags:['豁达乐观','温厚通透','热爱生活'], motto:'山高月小，水落石出', description:'你有很强的情绪复原力，懂得在变化中寻找生活的趣味。你重视人与人之间的温度，也有把复杂经历转化为新理解的能力。你未必总是顺境中的赢家，却常常能把日子重新过出滋味。', strengths:['善于调节心态，不容易被一次挫折定义。','有共情力，愿意理解不同处境的人。','创造力与生活感兼具，能从平凡中发现乐趣。'], weaknesses:['有时太会自我消化，可能忽略真正需要解决的问题。','容易把精力分散在太多感兴趣的事情上。'], advice:'豁达不是假装无事发生，而是看清现实之后，依然选择好好生活。', historyTitle:'人物小笺 · 北宋', history:'苏轼（1037—1101），字子瞻，号东坡居士，北宋文学家、书画家。其诗词、散文影响深远，也因多次贬谪经历留下大量关于日常生活与旷达心境的作品。', color:'#9b927e' },
    { id:'wuzetian', gender:'female', name:'武则天', era:'唐代 · 女皇', role:'果敢独立的领导者', tagline:'不拘成规，自掌乾坤。', vector:{M:33,A:68,E:35,C:55,I:63}, tags:['果敢坚定','目标明确','掌控全局'], motto:'不问旧例，自有新局', description:'你有明确的目标感，遇到关键选择时更愿意主动掌握方向。你不太依赖外界许可，能够在复杂环境中做出决定。你看重结果，也希望自己的能力被真正看见。', strengths:['决断力强，面对不确定性仍能采取行动。','自主意识鲜明，能够为自己争取空间。','有组织资源、推动目标的倾向。'], weaknesses:['目标压力大时，容易忽略他人的感受。','有时习惯独自扛起一切，不易表达脆弱。'], advice:'真正的领导力不只是掌控方向，也包括让同行的人愿意与你一起走。', historyTitle:'人物小笺 · 武周', history:'武则天（624—705），中国历史上唯一的女皇帝，曾建立武周政权。她的政治生涯涉及宫廷权力、制度调整与人才选用，历史评价历来复杂。', color:'#a66b59' },
    { id:'taoqian', gender:'male', name:'陶渊明', era:'东晋 · 诗人', role:'淡泊自洽的隐士', tagline:'不逐名利，自有天地。', vector:{M:28,A:37,E:60,C:69,I:62}, tags:['淡泊从容','内心坚定','热爱自然'], motto:'心远地自偏', description:'你很清楚什么样的生活让自己舒服，也不容易被外界的评价牵着走。你珍惜内心秩序，愿意把时间留给真正重要的人、事与兴趣。比起追逐热闹，你更在意是否活得自在。', strengths:['自我认知清晰，不容易被外界标准裹挟。','善于从简单日常中获得满足。','有独立判断，能守住自己的节奏。'], weaknesses:['面对复杂竞争时，可能倾向于过早抽身。','有时为了保持安宁而回避必要的沟通。'], advice:'守护内心的宁静很好，也别忘了在需要的时候，为重要的事站出来。', historyTitle:'人物小笺 · 东晋', history:'陶渊明（约365—427），字元亮，东晋诗人。其作品常表现田园生活、自然景物与精神自由，《归去来兮辞》《桃花源记》等篇章影响深远。', color:'#8e9a7e' },
    { id:'hanxin', gender:'male', name:'韩信', era:'西汉 · 淮阴侯', role:'善于执行的战略家', tagline:'能谋善战，蓄势而发。', vector:{M:56,A:78,E:41,C:31,I:39}, tags:['目标导向','执行果断','善抓战机'], motto:'审时而动，乘势而进', description:'你擅长把目标转化为行动，在压力和竞争中反而容易集中注意力。你对局势变化较敏感，愿意寻找更有效的路径。比起空谈，你更相信结果与实战。', strengths:['行动力强，能够快速进入解决问题的状态。','善于判断时机，懂得集中资源。','面对高难度任务有较强的挑战意愿。'], weaknesses:['目标明确时，容易忽略关系中的柔软部分。','有时太关注胜负，给自己带来不必要的紧绷。'], advice:'真正的强大不止是赢下一场战役，也包括建立能让自己走得更远的关系与支持。', historyTitle:'人物小笺 · 西汉', history:'韩信（？—前196），西汉开国功臣、军事将领。其军事才能在楚汉战争中得到充分展现，后世常将其视为中国古代军事史上的重要人物。', color:'#8a9a9d' },
    { id:'caocao', gender:'male', name:'曹操', era:'东汉末年 · 政治家', role:'雄心勃勃的开拓者', tagline:'志在千里，敢为人先。', vector:{M:65,A:53,E:26,C:50,I:58}, tags:['雄心进取','适应力强','敢于破局'], motto:'世事如棋，落子有声', description:'你有强烈的进取心，面对变化更倾向于主动寻找机会。你不满足于被动等待，喜欢整合资源、扩大可能性。你能够在现实与理想之间切换，也愿意承担开拓过程中的风险。', strengths:['目标感与执行力兼备，善于打开局面。','适应环境变化，能从复杂局面中寻找机会。','思维灵活，具备整合资源的意识。'], weaknesses:['有时过度追求效率，容易显得强势。','容易同时追逐多个目标，导致精力分散。'], advice:'开拓需要锋芒，也需要节制。给自己留一点倾听与等待的空间。', historyTitle:'人物小笺 · 东汉末年', history:'曹操（155—220），字孟德，东汉末年政治家、军事家、文学家。其政治与军事活动深刻影响汉末局势，也与建安文学的发展密切相关。', color:'#8c877a' },
    { id:'wangyangming', gender:'male', name:'王阳明', era:'明代 · 思想家', role:'知行合一的思想家', tagline:'心有定见，行有所成。', vector:{M:59,A:55,E:72,C:28,I:25}, tags:['内省自觉','知行合一','原则坚定'], motto:'知是行之始，行是知之成', description:'你重视内在原则，也相信真正理解一件事就应该在行动中体现出来。遇到矛盾时，你会尝试回到自己的价值判断，而不是一味依赖外部标准。你既愿意思考，也希望实践能验证想法。', strengths:['有较强的自省能力，愿意持续修正自己。','重视原则，面对压力仍能保持方向感。','能够把思考转化为实际行动。'], weaknesses:['有时对自己要求过高，不容易放过失误。','容易把个人标准当成普遍标准。'], advice:'坚持原则不等于拒绝变化。让行动检验认知，也让新的经验拓宽你的心。', historyTitle:'人物小笺 · 明代', history:'王守仁（1472—1529），字伯安，世称阳明先生，明代思想家、教育家与军事家，是阳明心学的重要代表人物，“知行合一”是其思想中的重要命题。', color:'#89948d' },
    { id:'zhangliang', gender:'male', name:'张良', era:'西汉 · 留侯', role:'深谋远虑的幕后谋士', tagline:'运筹帷幄，静待时机。', vector:{M:61,A:26,E:48,C:63,I:55}, tags:['洞察敏锐','善于布局','沉着克制'], motto:'谋定而后动，知止而有得', description:'你擅长观察和判断，不急于成为场上最显眼的人。你更愿意在关键时刻提供方向，或通过周密准备让事情自然走向更好的结果。你尊重时机，也懂得有所为、有所不为。', strengths:['洞察信息之间的联系，善于发现关键变量。','情绪相对稳定，能保持长线思考。','知道何时进取、何时收敛。'], weaknesses:['过度谨慎时，可能让机会从眼前溜走。','习惯在幕后支持别人，自己的需求容易被忽略。'], advice:'等待时机是一种智慧，但别忘了，你也可以成为自己人生的主角。', historyTitle:'人物小笺 · 西汉', history:'张良（约前250—前186），字子房，秦末汉初重要谋臣，辅佐刘邦建立汉朝。后世常以“运筹帷幄”概括其谋略形象。', color:'#a1a18d' },
    { id:'liqingzhao', gender:'female', name:'李清照', era:'两宋之际 · 词人', role:'细腻感性的创作者', tagline:'心有诗意，细品人间。', vector:{M:47,A:34,E:78,C:48,I:40}, tags:['细腻敏锐','表达丰沛','审美独到'], motto:'物是人非事事休，欲语泪先流', description:'你对情绪、细节与氛围有敏锐感受，常能捕捉别人忽略的变化。你有自己的审美判断，也愿意通过文字、艺术或其他方式表达内心。你需要真实的情感连接，也珍惜独处时的精神世界。', strengths:['感受细腻，能够捕捉复杂情绪。','表达与审美能力突出，富有创造力。','对自己在意的事有独立判断。'], weaknesses:['环境与关系变化可能对你产生较大影响。','有时容易反复回味情绪，难以迅速抽离。'], advice:'敏感不是负担，它让你看见更细微的世界。也请给自己一些边界，让感受成为力量。', historyTitle:'人物小笺 · 两宋之际', history:'李清照（1084—约1155），号易安居士，宋代女词人。其词作兼具清丽与深婉，早期作品多写日常情趣，后期作品也记录了时代变迁与个人经历。', color:'#b08b87' },
    { id:'fanli', gender:'male', name:'范蠡', era:'春秋 · 越国大夫', role:'洞察时势的经营者', tagline:'审时度势，进退有度。', vector:{M:49,A:47,E:53,C:41,I:63}, tags:['务实通透','善于判断','进退有度'], motto:'知进退，懂取舍', description:'你擅长观察环境和资源变化，做决定时会考虑长期收益，也懂得及时调整方向。你不执着于某一种身份或路径，更看重是否真正达成想要的生活。', strengths:['判断局势，善于识别机会与风险。','务实灵活，知道如何配置时间和资源。','自主性强，不容易被单一目标绑住。'], weaknesses:['过度计算成本时，可能显得不够投入。','总想着保留退路，有时会削弱全力以赴的勇气。'], advice:'懂得进退是成熟，但有些值得的事，也需要你不计得失地投入一次。', historyTitle:'人物小笺 · 春秋', history:'范蠡，春秋末期越国政治家，曾辅佐越王勾践。后世叙事常将其与功成身退、经商理财的故事联系起来。', color:'#9c9a7d' },
    { id:'simqian', gender:'male', name:'司马迁', era:'西汉 · 史学家', role:'坚韧执着的记录者', tagline:'忍耐求真，落笔千秋。', vector:{M:50,A:52,E:48,C:59,I:38}, tags:['求真执着','坚韧深沉','有历史感'], motto:'究天人之际，通古今之变', description:'你对重要的事情有持续投入的耐心，也愿意为自己认定的价值承受阶段性的困难。你重视事实与记录，希望理解事情背后的来龙去脉，并把经验转化为有意义的表达。', strengths:['韧性较强，能在长期任务中保持投入。','对细节和事实敏感，有整理与表达能力。','有责任意识，愿意为重要的事坚持。'], weaknesses:['容易把责任看得太重，不善于及时休息。','面对不公或误解时，可能长时间难以释怀。'], advice:'坚持让你走得很远，也请记得照顾那个一直在坚持的自己。', historyTitle:'人物小笺 · 西汉', history:'司马迁（约前145或前135—？），西汉史学家、文学家，著有《史记》。《史记》开创纪传体通史体例，对中国史学与文学影响深远。', color:'#92928a' },
    { id:'dufu', gender:'male', name:'杜甫', era:'唐代 · 诗人', role:'心怀苍生的现实主义诗人', tagline:'心系人间，笔写山河。', vector:{M:42,A:35,E:67,C:65,I:46}, tags:['沉静深情','责任意识','观察细致'], motto:'把个人悲欢写进时代', description:'你对周围人的处境有敏锐感受，愿意认真理解复杂现实。你不只关注眼前得失，也在意一件事对他人和长远生活的影响。你表达克制，却有持续而深厚的情感力量。', strengths:['能够留意容易被忽视的人与细节。','面对复杂处境，仍愿意保留同理心。','善于把观察转化为有力量的表达。'], weaknesses:['容易把外界的困难也背负到自己身上。','有时过于严肃，忘记给自己留出轻松空间。'], advice:'关心世界是一种力量，也要记得照顾自己的日常。', historyTitle:'人物小笺 · 唐代', history:'杜甫（712—770），字子美，唐代诗人。其诗歌广泛反映安史之乱前后的社会现实与个人经历，后世常称其为“诗圣”，其作品被称为“诗史”。', color:'#87918c' },
    { id:'qinshihuang', gender:'male', name:'秦始皇', era:'秦代 · 秦朝建立者', role:'重塑秩序的统一者', tagline:'定天下之势，开制度之局。', vector:{M:72,A:60,E:22,C:42,I:65}, tags:['目标宏大','决断强势','秩序意识'], motto:'以长远目标推动变革', description:'你倾向于从整体结构思考问题，希望把分散的资源与目标整合起来。遇到重大挑战时，你愿意承担决策责任，也相信清晰的规则能够推动事情向前。', strengths:['善于抓住全局性目标。','推动重大改变时有较强决断力。','重视制度、秩序与执行的一致性。'], weaknesses:['追求统一效率时，可能低估多样处境。','容易把自己的判断当作唯一方向。'], advice:'建立秩序很重要，真正稳固的秩序也需要理解差异、允许反馈。', historyTitle:'人物小笺 · 秦代', history:'秦始皇嬴政（前259—前210），秦王政于前221年完成统一，建立秦朝。秦朝推行郡县制，并统一文字、度量衡与货币等制度；其统治方式与历史影响也一直受到讨论。', color:'#89877d' },
    { id:'banzhao', gender:'female', name:'班昭', era:'东汉 · 史学家与文学家', role:'博学审慎的著述者', tagline:'以学识立身，以笔墨传世。', vector:{M:50,A:20,E:60,C:68,I:55}, tags:['博学审慎','表达清晰','持之以恒'], motto:'以知识照亮复杂之事', description:'你重视知识积累，也擅长把复杂信息整理成清晰、有条理的表达。你愿意长期投入一件有意义的事，既关注事实，也在意知识如何被理解与传递。', strengths:['学习耐心强，善于整理与归纳。','表达有条理，能把复杂内容讲清楚。','重视责任，愿意完成长期任务。'], weaknesses:['有时过于谨慎，容易压低自己的主张。','对自己要求较高，不容易满意于阶段性成果。'], advice:'学识不只用于证明自己，也可以成为帮助别人理解世界的桥梁。', historyTitle:'人物小笺 · 东汉', history:'班昭（约49—约120），字惠班，东汉史学家、文学家。她参与续成《汉书》，并有赋、颂、铭、诔等作品传世，是中国古代著名女性学者之一。', color:'#a58b7a' },
    { id:'shangguanwaner', gender:'female', name:'上官婉儿', era:'唐代 · 女官与诗人', role:'才思敏捷的文辞谋划者', tagline:'以文采应时局，以才思开新篇。', vector:{M:51,A:44,E:34,C:70,I:56}, tags:['才思敏捷','善于表达','应变灵活'], motto:'洞察时势，也经营自己的表达', description:'你思维灵活，擅长在复杂的人际与规则环境中理解局势。你有很强的语言表达和创意组织能力，能够连接不同观点，并找到让想法被听见的方式。', strengths:['善于观察环境与关系变化。','表达能力强，能组织观点并影响沟通。','面对复杂任务时适应能力较好。'], weaknesses:['容易同时顾及太多立场，消耗心力。','有时太在意外部评价，影响自己的节奏。'], advice:'灵活是一种智慧，也要为自己的真实想法留出位置。', historyTitle:'人物小笺 · 唐代', history:'上官婉儿（664—710），唐代女官、诗人。她长期参与宫廷文书与诏令相关事务，也以文学才华和组织宫廷诗文活动闻名，其政治角色与历史评价较为复杂。', color:'#9e827d' },
    { id:'caiwenji', gender:'female', name:'蔡文姬', era:'东汉末年 · 文学家', role:'敏感坚韧的文字记录者', tagline:'历经风雨，仍以文字安放情感。', vector:{M:28,A:35,E:76,C:70,I:55}, tags:['情感深挚','表达细腻','韧性坚强'], motto:'让经历成为理解世界的文字', description:'你感受细腻，能够捕捉情绪和关系中不易察觉的变化。即使经历复杂，你仍有把感受整理成语言与创造的能力。你重视情感连接，也珍惜精神上的独立空间。', strengths:['共情力强，能够理解复杂情绪。','表达细致，善于从经历中提炼意义。','面对变化时有恢复与重建的力量。'], weaknesses:['容易反复回想重要经历。','情绪负荷较重时，需要更主动地寻求支持。'], advice:'敏锐让你看见更多，也请允许自己不必独自承受所有感受。', historyTitle:'人物小笺 · 东汉末年', history:'蔡文姬，名琰，东汉末年文学家。她的生平见于史籍记载，后世常将《悲愤诗》等作品与她联系起来；具体创作归属和文本流传问题也有学术讨论。', color:'#9c8790' },
    { id:'fuhao', gender:'female', name:'妇好', era:'商代 · 王室成员与军事统帅', role:'果敢善战的行动者', tagline:'身处要地，敢担重任。', vector:{M:60,A:68,E:40,C:32,I:68}, tags:['决断果敢','统筹能力','责任担当'], motto:'在关键时刻站出来', description:'你不惧承担重要责任，遇到紧急局面时倾向于迅速判断并采取行动。你既有执行力，也愿意为共同目标组织资源、协调行动。', strengths:['行动果断，关键时刻敢于承担责任。','具备组织协调与统筹意识。','能够在压力之下保持目标感。'], weaknesses:['容易把责任揽得过多。','行动节奏较快时，可能忽略休整与沟通。'], advice:'担当不意味着事事亲力亲为，懂得分工与休息也能让力量走得更远。', historyTitle:'人物小笺 · 商代', history:'妇好是商王武丁的配偶，也是甲骨文材料中可见的重要人物。卜辞记载她参与祭祀、征伐等活动；殷墟妇好墓的发现进一步提供了考古材料。', color:'#927d69' }
  ];
  const $ = (selector, root=document) => root.querySelector(selector);
  const $$ = (selector, root=document) => [...root.querySelectorAll(selector)];
  const views = { home: $('#home-view'), quiz: $('#quiz-view'), result: $('#result-view') };
  let currentIndex = 0;
  let answers = Array(questions.length).fill(null);
  let currentResult = null;
  let sharedResult = null;
  let currentIsSharedResult = false;
  let genderPreference = 'all';
  let toastTimer = null;
  let autoAdvanceTimer = null;

  function showToast(message) {
    const toast = $('#toast'); toast.textContent = message; toast.classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove('show'), 2300);
  }
  function showView(name) {
    Object.entries(views).forEach(([key, node]) => { node.hidden = key !== name; node.classList.toggle('is-active', key === name); });
    updateCurrentResultShortcut();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  function saveProgress() {
    try { sessionStorage.setItem(STORAGE_KEY, JSON.stringify({ v: 1, currentIndex, answers, genderPreference, updatedAt: Date.now() })); } catch (_) { /* storage unavailable */ }
  }
  function readSavedProgress() {
    try {
      const saved = JSON.parse(sessionStorage.getItem(STORAGE_KEY) || 'null');
      if (!saved || !Array.isArray(saved.answers) || saved.answers.length !== questions.length) return null;
      const cleaned = saved.answers.map(v => Number.isInteger(v) && v >= 0 && v < 4 ? v : null);
      if (!cleaned.some(v => v !== null)) return null;
      return { currentIndex: Math.min(Math.max(Number(saved.currentIndex) || 0, 0), questions.length - 1), answers: cleaned, genderPreference: normalizePreference(saved.genderPreference) };
    } catch (_) { return null; }
  }
  function loadProgress() {
    const saved = readSavedProgress();
    if (!saved) { answers = Array(questions.length).fill(null); currentIndex = 0; return false; }
    answers = saved.answers;
    currentIndex = saved.currentIndex;
    genderPreference = saved.genderPreference;
    persistPreference();
    renderPreferenceControl();
    return true;
  }

  function normalizePreference(value) { return VALID_PREFERENCES.includes(value) ? value : 'all'; }
  function loadPreference() {
    try { genderPreference = normalizePreference(sessionStorage.getItem(PREFERENCE_SESSION_KEY) || 'all'); }
    catch (_) { genderPreference = 'all'; }
    renderPreferenceControl();
  }
  function persistPreference() {
    try { sessionStorage.setItem(PREFERENCE_SESSION_KEY, genderPreference); } catch (_) { /* storage unavailable */ }
  }
  function renderPreferenceControl() {
    const access = readAccessSession();
    const locked = !!(access && access.activeAttemptId);
    $$('[data-gender-preference]').forEach(button => {
      const selected = button.dataset.genderPreference === genderPreference;
      button.classList.toggle('is-selected', selected);
      button.setAttribute('aria-pressed', String(selected));
      button.disabled = locked;
    });
  }
  function setGenderPreference(value) {
    const next = normalizePreference(value);
    const progress = readSavedProgress();
    const access = readAccessSession();
    if (progress && access && access.activeAttemptId) {
      genderPreference = progress.genderPreference;
      renderPreferenceControl();
      showToast('当前测试已经开始，匹配范围暂不能更改。放弃本次进度后可以重新选择。');
      return;
    }
    genderPreference = next;
    persistPreference();
    renderPreferenceControl();
  }

  // 一次付费会话最多完成 3 次测试。资格与答题进度都放在 sessionStorage，关闭标签页后清除。
  function readAccessSession() {
    try {
      const value = JSON.parse(sessionStorage.getItem(ACCESS_SESSION_KEY) || 'null');
      if (!value || value.v !== 1 || !Number.isInteger(value.remaining) || value.remaining < 0 || value.remaining > MAX_TESTS_PER_SESSION) return null;
      return value;
    } catch (_) { return null; }
  }
  function writeAccessSession(value) {
    try { sessionStorage.setItem(ACCESS_SESSION_KEY, JSON.stringify(value)); return true; } catch (_) { return false; }
  }
  // 支付接入时，只能在服务端确认支付成功后调用此逻辑；目前本地预览使用演示授权。
  function grantPaidSession() {
    const session = { v: 1, remaining: MAX_TESTS_PER_SESSION, completed: 0, activeAttemptId: null, grantedAt: Date.now() };
    writeAccessSession(session);
    return session;
  }
  function isLocalPreview() {
    return location.protocol === 'file:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1';
  }
  function ensurePreviewSession() {
    if (isLocalPreview() && !readAccessSession()) grantPaidSession();
  }
  function beginAttempt() {
    const session = readAccessSession();
    if (!session || session.remaining <= 0) return false;
    if (!session.activeAttemptId) {
      session.activeAttemptId = (window.crypto && crypto.randomUUID) ? crypto.randomUUID() : `attempt-${Date.now()}-${Math.random().toString(36).slice(2)}`;
      if (!writeAccessSession(session)) return false;
    }
    return true;
  }
  function remainingAttempts() {
    const session = readAccessSession();
    return session ? session.remaining : 0;
  }
  function hasSessionAccess() { return remainingAttempts() > 0; }
  function validScores(scores) {
    return !!scores && typeof scores === 'object' && DIMS.every(d => Number.isFinite(scores[d]) && scores[d] >= 0 && scores[d] <= 100);
  }
  function rankScores(scores, preference = genderPreference) {
    const normalizedPreference = normalizePreference(preference);
    return { scores: { ...scores }, ranked: window.AncientQuizScoring.rankProfiles(scores, profiles, normalizedPreference), genderPreference: normalizedPreference };
  }
  function resultFromScores(scores, preference = 'all') {
    if (!validScores(scores)) return null;
    return rankScores(Object.fromEntries(DIMS.map(d => [d, Math.round(scores[d])])), preference);
  }
  // 完成结果只保存在当前标签页的 sessionStorage 中：刷新可恢复，关闭标签页即清除，不形成历史记录。
  function loadCurrentSessionResult() {
    try {
      const saved = JSON.parse(sessionStorage.getItem(RESULT_SESSION_KEY) || 'null');
      return saved && saved.v === 1 ? resultFromScores(saved.scores, saved.genderPreference) : null;
    } catch (_) { return null; }
  }
  function persistCurrentSessionResult(result) {
    try { sessionStorage.setItem(RESULT_SESSION_KEY, JSON.stringify({ v: 1, scores: result.scores, genderPreference: result.genderPreference || 'all', completedAt: Date.now() })); } catch (_) { /* session storage unavailable */ }
  }
  function encodeSharedResult(result) {
    const payload = JSON.stringify({ v: 1, scores: result.scores, genderPreference: result.genderPreference || 'all' });
    return btoa(payload).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
  }
  function decodeSharedResult(token) {
    try {
      if (!token || token.length > 1200 || !/^[A-Za-z0-9_-]+$/.test(token)) return null;
      const base64 = token.replace(/-/g, '+').replace(/_/g, '/').padEnd(Math.ceil(token.length / 4) * 4, '=');
      const payload = JSON.parse(atob(base64));
      return payload && payload.v === 1 ? resultFromScores(payload.scores, payload.genderPreference) : null;
    } catch (_) { return null; }
  }
  function readSharedResultFromUrl() {
    const hash = window.location.hash.replace(/^#/, '');
    const params = new URLSearchParams(hash);
    return decodeSharedResult(params.get('share'));
  }
  function readSharedSession() {
    try {
      const raw = sessionStorage.getItem(SHARED_SESSION_KEY);
      const payload = raw ? JSON.parse(raw) : null;
      return payload && payload.v === 1 ? resultFromScores(payload.scores, payload.genderPreference) : null;
    } catch (_) { return null; }
  }
  function rememberSharedSession(result) {
    try { sessionStorage.setItem(SHARED_SESSION_KEY, JSON.stringify({ v: 1, scores: result.scores, genderPreference: result.genderPreference || 'all' })); } catch (_) { /* session storage unavailable */ }
  }
  function isPublicShareEnvironment() {
    const host = window.location.hostname.toLowerCase();
    if (window.location.protocol !== 'https:' || !host) return false;
    if (host === 'localhost' || host.endsWith('.localhost') || host === '::1') return false;
    if (/^(127\.|10\.|192\.168\.|169\.254\.)/.test(host)) return false;
    const match = host.match(/^172\.(\d+)\./);
    if (match && Number(match[1]) >= 16 && Number(match[1]) <= 31) return false;
    return true;
  }
  function buildShareUrl(result) {
    if (!isPublicShareEnvironment()) return null;
    const url = new URL(window.location.href);
    url.hash = `share=${encodeSharedResult(result)}`;
    return url.toString();
  }
  function updateSavedSessionCard() {
    const card = $('#saved-session');
    const savedProgress = readSavedProgress();
    const access = readAccessSession();
    if (savedProgress && access && access.activeAttemptId) {
      const done = savedProgress.answers.filter(v => v !== null).length;
      $('#saved-session-title').textContent = '发现未完成的本次测试';
      $('#saved-session-description').textContent = `已经完成 ${done} / ${questions.length} 题，关闭当前窗口前可以随时继续。`;
      $('#resume-button').textContent = '继续答题 ↗';
      card.hidden = false;
    } else {
      card.hidden = true;
    }
  }
  function updateCurrentResultShortcut() {
    renderPreferenceControl();
    const button = $('#current-result-button');
    const savedResult = loadCurrentSessionResult();
    const alreadyViewingOwnResult = currentResult && !currentIsSharedResult && !views.result.hidden;
    button.hidden = !savedResult || !!alreadyViewingOwnResult;
    button.textContent = '本次结果  ↗';

    const access = readAccessSession();
    const remaining = access ? access.remaining : 0;
    const startButton = $('#start-button');
    const completeNote = $('#one-time-complete-note');
    const remainingBadge = $('#session-remaining');
    if (remainingBadge) {
      remainingBadge.hidden = !access || views.home.hidden;
      remainingBadge.textContent = access ? `本次剩余 ${remaining} 次` : '';
    }
    if (startButton && completeNote) {
      const savedProgress = readSavedProgress();
      const canStart = !!access && remaining > 0;
      startButton.disabled = !canStart;
      startButton.querySelector('span').textContent = !access ? '等待支付开启' : savedProgress && access.activeAttemptId ? '继续本次测试' : remaining > 0 ? (access.completed ? `再测一次（剩余 ${remaining} 次）` : `开启穿越测试（共 ${remaining} 次）`) : '本次次数已用完';
      startButton.querySelector('b').hidden = !canStart;
      completeNote.hidden = false;
      completeNote.textContent = !access
        ? '完成支付后即可开启本次测试会话，最多可测试 3 次。关闭窗口后，剩余次数和资格将失效。'
        : remaining > 0
          ? `当前窗口还可完成 ${remaining} 次测试；刷新页面不会清零，关闭窗口后本次资格失效。`
          : '本次 3 次测试额度已用完。关闭窗口后本次会话结束；再次测试需重新获得付费资格。';
    }
    const retakeButton = $('#retake-button');
    if (retakeButton) {
      retakeButton.hidden = currentIsSharedResult || !access || remaining <= 0;
      retakeButton.textContent = `再测一次（剩余 ${remaining} 次）`;
    }
    const resultRemaining = $('#session-remaining-result');
    if (resultRemaining) {
      resultRemaining.hidden = currentIsSharedResult || !access;
      resultRemaining.textContent = currentIsSharedResult || !access ? '' : `本次剩余 ${remaining} 次`;
    }
  }
  function startQuiz() {
    const access = readAccessSession();
    if (!access) { showToast('请先完成支付，开启本次测试会话。'); return; }
    if (access.remaining <= 0) { showToast('本次 3 次测试额度已用完。'); return; }
    const saved = readSavedProgress();
    if (saved && access.activeAttemptId && !window.confirm('发现尚未完成的测试。选择“确定”继续，选择“取消”将清除进度并重新开始本次测试。')) {
      answers = Array(questions.length).fill(null); currentIndex = 0;
      try { sessionStorage.removeItem(STORAGE_KEY); } catch (_) { /* ignore */ }
    } else if (saved) {
      loadProgress();
    } else {
      answers = Array(questions.length).fill(null); currentIndex = 0;
    }
    if (!beginAttempt()) { showToast('本次测试资格不可用，请重新进入付费会话。'); return; }
    renderPreferenceControl();
    try { sessionStorage.removeItem(RESULT_SESSION_KEY); } catch (_) { /* ignore */ }
    currentResult = null;
    currentIsSharedResult = false;
    updateSavedSessionCard();
    showView('quiz');
    renderQuestion();
  }
  function resumeSavedSession() {
    if (!hasSessionAccess()) { showToast('本次测试会话已失效，请重新获得测试资格。'); return; }
    if (!beginAttempt()) return;
    loadProgress();
    renderPreferenceControl();
    showView('quiz');
    renderQuestion();
  }
  function clearSavedSession() {
    try { sessionStorage.removeItem(STORAGE_KEY); } catch (_) { /* ignore */ }
    answers = Array(questions.length).fill(null); currentIndex = 0;
    updateSavedSessionCard();
    updateCurrentResultShortcut();
    showToast('本次未完成进度已清除，测试次数未扣除。');
  }
  function renderQuestion() {
    const q = questions[currentIndex];
    $('#question-label').innerHTML = `第 ${String(currentIndex + 1).padStart(2, '0')} 题 <b>/ ${questions.length}</b>`;
    $('#progress-percent').textContent = `已完成 ${Math.round(answers.filter(a => a !== null).length / questions.length * 100)}%`;
    $('#progress-fill').style.width = `${(currentIndex + 1) / questions.length * 100}%`;
    $('#progress-dots').innerHTML = questions.map((_, i) => `<span class="${i < currentIndex || answers[i] !== null ? 'done' : ''}"></span>`).join('');
    $('#question-category').textContent = q.category;
    $('#question-title').textContent = q.title;
    $('#options-list').innerHTML = q.options.map(([text], i) => `
      <button type="button" class="option-button ${answers[currentIndex] === i ? 'selected' : ''}" data-option="${i}" aria-pressed="${answers[currentIndex] === i}">
        <span class="option-letter">${LETTERS[i]}</span><span class="option-text">${text}</span><span class="option-check">✓</span>
      </button>`).join('');
    $('#previous-button').disabled = currentIndex === 0;
    $('#next-button').disabled = answers[currentIndex] === null;
    $('#next-button').innerHTML = currentIndex === questions.length - 1 ? '查看我的结果 <b>↗</b>' : '下一题 <b>→</b>';
  }
  function chooseOption(index) {
    answers[currentIndex] = index;
    saveProgress();
    renderQuestion();
    clearTimeout(autoAdvanceTimer);
    const chosenQuestion = currentIndex;
    autoAdvanceTimer = setTimeout(() => {
      if (currentIndex === chosenQuestion && answers[currentIndex] !== null) nextQuestion();
    }, 430);
  }
  function nextQuestion() {
    clearTimeout(autoAdvanceTimer);
    if (answers[currentIndex] === null) return;
    if (currentIndex < questions.length - 1) { currentIndex++; saveProgress(); renderQuestion(); }
    else finishQuiz();
  }
  function previousQuestion() {
    if (currentIndex > 0) { currentIndex--; saveProgress(); renderQuestion(); }
  }
  function calculateResult() {
    const result = window.AncientQuizScoring.calculateResult(questions, answers, profiles, genderPreference);
    result.genderPreference = genderPreference;
    return result;
  }
  function finishQuiz() {
    if (answers.some(a => a === null)) { showToast('还有题目没有完成，请继续作答。'); return; }
    const access = readAccessSession();
    if (!access || access.remaining <= 0 || !access.activeAttemptId) { showToast('当前没有可用的测试次数，请重新获得测试资格。'); return; }
    currentResult = calculateResult();
    currentIsSharedResult = false;
    access.remaining -= 1;
    access.completed += 1;
    access.activeAttemptId = null;
    if (!writeAccessSession(access)) { showToast('无法保存本次测试状态，请不要关闭页面并重试。'); return; }
    persistCurrentSessionResult(currentResult);
    try { sessionStorage.removeItem(STORAGE_KEY); } catch (_) { /* ignore */ }
    updateSavedSessionCard();
    renderResult();
    showView('result');
    showToast(`测试完成，本次还可测试 ${access.remaining} 次。`);
  }
  function matchReason(scores, profile) {
    const aligned = DIMS.map(d => ({ d, delta: Math.abs(scores[d] - profile.vector[d]) }))
      .sort((a,b) => a.delta - b.delta).slice(0,2).map(x => DIM_LABELS[x.d]);
    const strongest = DIMS.map(d => ({ d, v: scores[d] })).sort((a,b) => b.v-a.v)[0];
    return `你的${aligned.join('与')}倾向，和${profile.name}这一人格原型的设定较为接近；其中${DIM_LABELS[strongest.d]}维度表现突出。这里比较的是本测试构建的五维模型，并非对历史人物真实个性的判断。`;
  }
  function renderComparison(ownResult, friendResult) {
    const own = ownResult.ranked[0].profile;
    const friend = friendResult.ranked[0].profile;
    const diffs = DIMS.map(d => ({ d, diff: Math.abs(ownResult.scores[d] - friendResult.scores[d]) }))
      .sort((a,b) => a.diff - b.diff);
    const sharedDims = diffs.slice(0,2).map(x => DIM_LABELS[x.d]);
    const contrast = diffs[diffs.length - 1];
    $('#compare-heading').textContent = own.name === friend.name ? `你们都像${own.name}` : `${own.name} × ${friend.name}`;
    $('#compare-summary').textContent = own.name === friend.name
      ? `你们得到相同的人格原型；在${sharedDims.join('、')}方面也呈现出相近倾向。`
      : `你的人格原型是${own.name}，朋友的是${friend.name}。你们在${sharedDims.join('、')}方面比较接近，${DIM_LABELS[contrast.d]}维度差异最大。`;
    $('#compare-metrics').innerHTML = `
      <div class="compare-person"><small>你的结果</small><b>${own.name}</b><span>${own.role}</span></div>
      <div class="compare-person"><small>朋友的结果</small><b>${friend.name}</b><span>${friend.role}</span></div>
      <div class="compare-note"><small>共同倾向</small><b>${sharedDims.join(' · ')}</b></div>
      <div class="compare-note"><small>差异较大的维度</small><b>${DIM_LABELS[contrast.d]}</b></div>`;
  }
  function radarSvg(scores, profile) {
    const cx = 150, cy = 113, radius = 82;
    const angle = i => -Math.PI/2 + i * 2*Math.PI/5;
    const point = (i, value, r=radius) => `${(cx + Math.cos(angle(i))*r*value/100).toFixed(1)},${(cy + Math.sin(angle(i))*r*value/100).toFixed(1)}`;
    const grid = [20,40,60,80,100].map(v => `<polygon points="${DIMS.map((_,i)=>point(i,v)).join(' ')}" fill="none" stroke="#d8d1c4" stroke-width="1"/>`).join('');
    const axes = DIMS.map((_,i)=>`<line x1="${cx}" y1="${cy}" x2="${(cx+Math.cos(angle(i))*radius).toFixed(1)}" y2="${(cy+Math.sin(angle(i))*radius).toFixed(1)}" stroke="#d8d1c4" stroke-width="1"/>`).join('');
    const userPoints = DIMS.map((d,i)=>point(i,scores[d])).join(' ');
    const profilePoints = DIMS.map((d,i)=>point(i,profile.vector[d])).join(' ');
    const labels = DIMS.map((d,i)=>{const x=cx+Math.cos(angle(i))*(radius+19), y=cy+Math.sin(angle(i))*(radius+19); return `<text x="${x.toFixed(1)}" y="${(y+3).toFixed(1)}" text-anchor="middle" fill="#8c8679" font-size="10">${DIM_LABELS[d]}</text>`;}).join('');
    return `<svg viewBox="0 0 300 230" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="五维人格雷达图">${grid}${axes}<polygon points="${profilePoints}" fill="#71816e" fill-opacity=".08" stroke="#71816e" stroke-width="2" stroke-dasharray="4 3"/><polygon points="${userPoints}" fill="#a4493d" fill-opacity=".18" stroke="#a4493d" stroke-width="2.2"/>${DIMS.map((d,i)=>`<circle cx="${(cx+Math.cos(angle(i))*radius*scores[d]/100).toFixed(1)}" cy="${(cy+Math.sin(angle(i))*radius*scores[d]/100).toFixed(1)}" r="3.2" fill="#a4493d" stroke="#f8f3e8" stroke-width="1.5"/>`).join('')}${labels}</svg>`;
  }

  function renderResult() {
    if (!currentResult || !currentResult.ranked?.length) return;
    const { scores, ranked } = currentResult;
    const winner = ranked[0], p = winner.profile;
    $('#shared-banner').hidden = !currentIsSharedResult;
    $('#compare-start-button').hidden = !currentIsSharedResult;
    if (currentIsSharedResult) { $('#compare-start-button').querySelector('span').textContent = loadCurrentSessionResult() ? '查看我的本次结果' : '我也来测测'; }
    $('#save-poster-top').hidden = false;
    $('#compare-panel').hidden = !(sharedResult && !currentIsSharedResult);
    $('#result-heading').textContent = p.name;
    $('#result-role').textContent = p.role;
    $('#result-quote').textContent = `「${p.tagline}」`;
    $('#match-value').innerHTML = `${winner.similarity}<span>%</span>`;
    $('#result-tags').innerHTML = [...p.tags, `匹配范围：${PREFERENCE_LABELS[currentResult.genderPreference || 'all']}`].map(tag=>`<span class="result-tag">${tag}</span>`).join('');
    $('#result-portrait').setAttribute('aria-label', `${p.name}人物画像预留区域`);
    $('#portrait-name').textContent = p.name;
    $('#profile-description').textContent = p.description;
    $('#match-reason').textContent = matchReason(scores, p);
    $('#profile-tags').innerHTML = p.tags.map(tag=>`<span>${tag}</span>`).join('');
    $('#profile-motto').textContent = p.motto;
    $('#radar-wrap').innerHTML = radarSvg(scores, p);
    $('#strength-list').innerHTML = p.strengths.map(x=>`<li>${x}</li>`).join('');
    $('#weakness-list').innerHTML = p.weaknesses.map(x=>`<li>${x}</li>`).join('');
    $('#advice-text').textContent = p.advice;
    $('#history-title').textContent = p.historyTitle;
    $('#history-text').textContent = p.history;
    $('#runnerups').innerHTML = ranked.slice(1,3).map((item,i)=>`<article class="runnerup-card"><div class="runnerup-avatar" role="img" aria-label="${item.profile.name}人物图片预留区域"><span>人物画像<br>待补充</span></div><div class="runnerup-copy"><small>第 ${i+2} 倾向 · ${item.profile.era}</small><b>${item.profile.name}</b><p>${item.profile.role}</p></div><div class="runnerup-score">${item.similarity}<small>%</small></div></article>`).join('');
    $('#result-hero').style.background = `linear-gradient(110deg, #e9e1d2 0%, #e9e1d2 52%, ${p.color}33 100%)`;
    if (sharedResult && !currentIsSharedResult) renderComparison(currentResult, sharedResult);
    updateCurrentResultShortcut();
  }

  function roundedRect(ctx,x,y,w,h,r) { ctx.beginPath(); ctx.roundRect(x,y,w,h,r); }
  function drawPoster() {
    if (!currentResult) return;
    const canvas = $('#poster-canvas'), ctx = canvas.getContext('2d');
    const { ranked, scores } = currentResult, winner = ranked[0], p = winner.profile;
    const w=canvas.width,h=canvas.height;
    ctx.clearRect(0,0,w,h);
    ctx.fillStyle='#f1eadc'; ctx.fillRect(0,0,w,h);
    for(let i=0;i<28;i++) { ctx.beginPath(); ctx.fillStyle=`rgba(113,103,82,${Math.random()*.025})`; ctx.ellipse(Math.random()*w,Math.random()*h,Math.random()*180+20,Math.random()*70+8,Math.random(),0,Math.PI*2); ctx.fill(); }
    ctx.strokeStyle='rgba(133,104,72,.28)'; ctx.lineWidth=2; ctx.strokeRect(36,36,w-72,h-72); ctx.strokeRect(51,51,w-102,h-102);
    ctx.fillStyle='#a4493d'; ctx.font='600 24px sans-serif'; ctx.fillText('千年人格图鉴',88,119);
    ctx.fillStyle='#9a907e'; ctx.font='18px sans-serif'; ctx.fillText('ANCIENT SOUL ARCHIVE',88,154);
    ctx.fillStyle='#a4493d'; ctx.fillRect(88,188,62,3);
    ctx.fillStyle='#5c5a50'; ctx.font='28px serif'; ctx.fillText('你的古代人格原型',88,252);
    ctx.fillStyle='#292b26'; ctx.font='bold 100px serif'; ctx.fillText(p.name,82,383);
    ctx.fillStyle='#8d453b'; ctx.font='36px serif'; ctx.fillText(p.role,88,448);
    ctx.fillStyle='#8a8375'; ctx.font='19px sans-serif'; ctx.fillText(`人物匹配范围：${PREFERENCE_LABELS[currentResult.genderPreference || 'all']}`,88,486);
    const grad=ctx.createLinearGradient(80,510,1000,1150); grad.addColorStop(0,'#e1dfd0'); grad.addColorStop(1,'#c5cabb');
    roundedRect(ctx,80,510,920,590,22); ctx.fillStyle=grad; ctx.fill();
    ctx.save(); roundedRect(ctx,80,510,920,590,22); ctx.clip();
    ctx.fillStyle='rgba(247,239,219,.35)'; ctx.beginPath(); ctx.arc(545,790,200,0,Math.PI*2); ctx.fill();
    ctx.strokeStyle='rgba(255,249,231,.55)'; ctx.lineWidth=2; ctx.beginPath(); ctx.arc(545,790,260,0,Math.PI*2); ctx.stroke();
    ctx.beginPath(); ctx.arc(545,790,305,0,Math.PI*2); ctx.stroke();
    ctx.setLineDash([8,10]); ctx.strokeStyle='rgba(93,103,88,.45)'; ctx.lineWidth=2; roundedRect(ctx,320,600,450,390,12); ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle='#72796d'; ctx.textAlign='center'; ctx.font='24px serif'; ctx.fillText('人物画像预留区域',545,780);
    ctx.fillStyle='rgba(93,103,88,.7)'; ctx.font='14px sans-serif'; ctx.fillText('PORTRAIT IMAGE SLOT',545,815);
    ctx.textAlign='left';
    ctx.restore();
    ctx.fillStyle='#777164'; ctx.font='20px sans-serif'; ctx.fillText('人格原型相似指数',88,1170);
    ctx.fillStyle='#a4493d'; ctx.font='bold 54px serif'; ctx.fillText(`${winner.similarity}%`,88,1235);
    ctx.fillStyle='#777164'; ctx.font='21px sans-serif'; ctx.fillText(p.tags.join('  ·  '),330,1228);
    ctx.fillStyle='#8f8778'; ctx.font='18px sans-serif'; ctx.fillText('凭直觉作答，遇见千年前的另一种自己。',88,1294);
    ctx.fillStyle='#a4493d'; ctx.fillRect(925,1170,68,68); ctx.fillStyle='#fff8eb'; ctx.font='bold 33px serif'; ctx.fillText('古',943,1216);
  }
  function openPoster() { drawPoster(); $('#poster-modal').hidden = false; document.body.style.overflow='hidden'; }
  function closePoster() { $('#poster-modal').hidden = true; document.body.style.overflow=''; }
  function downloadPoster() {
    const canvas = $('#poster-canvas');
    canvas.toBlob(blob => {
      if (!blob) { showToast('海报生成失败，请重试。'); return; }
      const url = URL.createObjectURL(blob); const a=document.createElement('a'); a.href=url; a.download=`我的古代人格-${currentResult.ranked[0].profile.name}.png`; document.body.appendChild(a); a.click(); a.remove(); URL.revokeObjectURL(url); showToast('海报已保存到设备。');
    }, 'image/png');
  }
  function resultText(includeUrl=false) {
    if (!currentResult) return '';
    const {ranked,scores}=currentResult, p=ranked[0].profile;
    const lines = [`我的古代人格原型是「${p.name}」｜${p.role}`, `人物匹配范围：${PREFERENCE_LABELS[currentResult.genderPreference || 'all']}`, `相似指数：${ranked[0].similarity}%`, `性格关键词：${p.tags.join('、')}`, `五维画像：${DIMS.map(d=>`${DIM_LABELS[d]} ${scores[d]}`).join(' / ')}`, `「${p.tagline}」`, '来测测你是哪位古人：千年人格图鉴'];
    const url = includeUrl ? buildShareUrl(currentResult) : null;
    if (url) lines.push(`分享链接：${url}`);
    return lines.join('\n');
  }
  async function copyText(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) { await navigator.clipboard.writeText(text); return true; }
    } catch (_) { /* fallback below */ }
    try {
      const ta=document.createElement('textarea'); ta.value=text; ta.setAttribute('readonly','');
      ta.style.position='fixed'; ta.style.opacity='0'; document.body.appendChild(ta); ta.select();
      const ok=document.execCommand('copy'); ta.remove(); return !!ok;
    } catch (_) { return false; }
  }
  async function copyResult() {
    if (!currentResult) return;
    const ok = await copyText(resultText(true));
    if (ok) showToast(isPublicShareEnvironment() ? '测试结果和分享链接已复制。' : '测试结果已复制；部署到 HTTPS 域名后可生成分享链接。');
    else showToast('复制失败，请使用海报保存功能分享结果。');
  }
  async function shareResult() {
    if (!currentResult) return;
    const url = buildShareUrl(currentResult);
    if (!url) {
      const ok = await copyText(resultText(false));
      showToast(ok ? '当前是本地预览，已复制结果文字；上线 HTTPS 域名后可分享结果链接。' : '当前是本地预览，请部署到 HTTPS 域名后使用分享链接。');
      return;
    }
    const p = currentResult.ranked[0].profile;
    const payload = { title: '千年人格图鉴｜你是哪位古人？', text: `我的古代人格原型是${p.name}：${p.role}。来测测你是哪位古人！`, url };
    if (navigator.share) {
      try { await navigator.share(payload); return; }
      catch (error) { if (error && error.name === 'AbortError') return; }
    }
    const ok = await copyText(url);
    showToast(ok ? '专属结果链接已复制，可以发给朋友了。' : '复制链接失败，请使用浏览器地址栏分享。');
  }
  function beginOwnFromShared() {
    if (!sharedResult) return;
    if (!hasSessionAccess()) { showToast('想生成自己的结果，需要先完成支付并开启测试会话。'); return; }
    const ownResult = loadCurrentSessionResult();
    if (ownResult) {
      try { history.replaceState(null, '', `${location.pathname}${location.search}`); } catch (_) { /* ignore */ }
      currentResult = ownResult;
      currentIsSharedResult = false;
      renderResult();
      showView('result');
      return;
    }
    rememberSharedSession(sharedResult);
    try { history.replaceState(null, '', `${location.pathname}${location.search}`); } catch (_) { /* ignore */ }
    answers = Array(questions.length).fill(null); currentIndex = 0; currentResult = null; currentIsSharedResult = false;
    if (!beginAttempt()) { showToast('本次测试次数已用完。'); return; }
    showView('quiz'); renderQuestion();
  }
  function showCurrentSessionResult() {
    const ownResult = loadCurrentSessionResult();
    if (!ownResult) return;
    currentResult = ownResult;
    currentIsSharedResult = false;
    renderResult();
    showView('result');
  }
  function initialize() {
    loadPreference();
    try { localStorage.removeItem('ancient-soul-result-v2'); } catch (_) { /* remove legacy completed-result history */ }
    ensurePreviewSession();
    const fromUrl = readSharedResultFromUrl();
    sharedResult = fromUrl || readSharedSession();
    if (fromUrl) rememberSharedSession(fromUrl);
    const ownSessionResult = loadCurrentSessionResult();
    if (fromUrl) {
      currentResult = fromUrl;
      currentIsSharedResult = true;
      renderResult();
      showView('result');
      return;
    }
    const accessSession = readAccessSession();
    const inProgress = readSavedProgress();
    if (accessSession && accessSession.activeAttemptId && inProgress) {
      loadProgress();
      showView('quiz');
      renderQuestion();
      return;
    }
    if (ownSessionResult) {
      currentResult = ownSessionResult;
      currentIsSharedResult = false;
      renderResult();
      showView('result');
      return;
    }
    if (sharedResult) {
      currentResult = sharedResult;
      currentIsSharedResult = true;
      renderResult();
      showView('result');
      return;
    }
    updateSavedSessionCard();
    showView('home');
    updateCurrentResultShortcut();
  }
  function goHome() { updateSavedSessionCard(); showView('home'); updateCurrentResultShortcut(); }
  function openAbout() { $('#about-modal').hidden=false; document.body.style.overflow='hidden'; }
  function closeAbout() { $('#about-modal').hidden=true; document.body.style.overflow=''; }

  // 人物图像区保持空白占位，后续由正式授权/制作的素材替换。
  $$('[data-gender-preference]').forEach(button => button.addEventListener('click', () => setGenderPreference(button.dataset.genderPreference)));
  $('#start-button').addEventListener('click', startQuiz);
  $('#resume-button').addEventListener('click', resumeSavedSession);
  $('#clear-progress-button').addEventListener('click', clearSavedSession);
  $('#modal-start').addEventListener('click', () => { closeAbout(); startQuiz(); });
  $('#options-list').addEventListener('click', e => { const btn=e.target.closest('[data-option]'); if(btn) chooseOption(Number(btn.dataset.option)); });
  $('#next-button').addEventListener('click', nextQuestion);
  $('#previous-button').addEventListener('click', previousQuestion);
  $('#exit-quiz').addEventListener('click', () => { saveProgress(); goHome(); showToast('进度已保存到当前窗口，关闭窗口后会失效。'); });
  $$('[data-home]').forEach(btn=>btn.addEventListener('click',goHome));
  $('[data-about]').addEventListener('click',openAbout);
  $('#close-about').addEventListener('click',closeAbout);
  $('#about-modal').addEventListener('click',e=>{if(e.target.id==='about-modal')closeAbout();});
  $('#save-poster-top').addEventListener('click',openPoster);
  $('#current-result-button').addEventListener('click',showCurrentSessionResult);
  $('#retake-button').addEventListener('click',startQuiz);
  $('#compare-start-button').addEventListener('click',beginOwnFromShared);
  $('#close-poster').addEventListener('click',closePoster);
  $('#poster-modal').addEventListener('click',e=>{if(e.target.id==='poster-modal')closePoster();});
  $('#download-poster').addEventListener('click',downloadPoster);
  $('#copy-button').addEventListener('click',copyResult);
  $('#share-button').addEventListener('click',shareResult);
  document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeAbout();closePoster();}});

  if (window.__QUIZ_TEST_MODE__) {
    window.__QUIZ_TEST_HOOKS__ = { grantSession: () => { const value = grantPaidSession(); updateCurrentResultShortcut(); return value; }, readAccess: readAccessSession, readProgress: readSavedProgress, calculate: (answerSet, preference = 'all') => { const result = window.AncientQuizScoring.calculateResult(questions, answerSet, profiles, preference); result.genderPreference = preference; return result; }, profileSummary: () => ({ total: profiles.length, male: profiles.filter(p => p.gender === 'male').length, female: profiles.filter(p => p.gender === 'female').length }), profileData: () => profiles.map(p => ({ id: p.id, gender: p.gender, vector: p.vector })), setProfileVectors: map => profiles.forEach(p => { if (map[p.id]) p.vector = map[p.id]; }), getCurrentResult: () => currentResult ? { genderPreference: currentResult.genderPreference, ranked: currentResult.ranked.map(item => ({ id: item.profile.id, name: item.profile.name, gender: item.profile.gender })) } : null, setPreference: setGenderPreference, getPreference: () => genderPreference };
  }

  initialize();

  // Basic integrity checks help catch accidental content edits during future maintenance.
  if (questions.length !== 18 || profiles.length !== 18 || profiles.filter(p=>p.gender==='male').length !== 12 || profiles.filter(p=>p.gender==='female').length !== 6 || profiles.some(p=>!['male','female'].includes(p.gender) || DIMS.some(d=>typeof p.vector[d] !== 'number'))) {
    console.error('Quiz data integrity check failed.');
  }
})();
