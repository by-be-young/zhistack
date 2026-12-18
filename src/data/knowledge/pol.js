export const knowledgePol = [
  {
    id: 'k-pol-001', subject: 'pol', chapterId: 'po-ch1', gid: 'POL-1.1-01',
    title: '唯物论：物质与意识', difficulty: 1, tags: ['唯物论', '物质', '意识'],
    summary: '物质唯一特性是客观实在性，意识是物质世界长期发展的产物。',
    points: [
      '物质不依赖于意识而存在，能被意识所反映。',
      '意识是人脑的机能，内容来源于客观世界。',
      '意识对物质有能动反作用，但受客观规律制约。'
    ],
    pitfalls: ['把意识的能动作用夸大为可以创造或消灭规律。'],
    bookRefs: [{ bookId: 'book-pol-outline', chapterId: 'po-ch1', page: 6, confidence: 'approx' }],
    related: ['k-pol-002', 'k-pol-004'], estMin: 12
  },
  {
    id: 'k-pol-002', subject: 'pol', chapterId: 'po-ch1', gid: 'POL-1.1-02',
    title: '辩证法：联系与发展', difficulty: 1, tags: ['辩证法', '联系', '发展'],
    summary: '世界是普遍联系与永恒发展的，联系具有客观性、普遍性与多样性。',
    points: [
      '联系是事物内部与事物之间的相互影响、相互制约。',
      '发展的实质是新事物产生与旧事物灭亡。',
      '要用整体与部分、系统与要素的关系看问题。'
    ],
    pitfalls: ['把联系主观化，任意建立不存在的因果链条。'],
    bookRefs: [{ bookId: 'book-pol-outline', chapterId: 'po-ch1', page: 12, confidence: 'approx' }],
    related: ['k-pol-003', 'k-pol-001'], estMin: 12
  },
  {
    id: 'k-pol-003', subject: 'pol', chapterId: 'po-ch1', gid: 'POL-1.1-03',
    title: '三大规律：对立统一、量变质变、否定之否定', difficulty: 2, tags: ['三大规律', '矛盾'],
    summary: '对立统一是根本规律，量变质变揭示发展形式，否定之否定揭示方向。',
    points: [
      '矛盾双方既对立又统一，推动事物发展。',
      '量变是质变的必要准备，质变是量变的必然结果。',
      '否定之否定是螺旋式上升、波浪式前进。'
    ],
    pitfalls: ['把矛盾双方的对立绝对化，忽略统一与转化。'],
    bookRefs: [{ bookId: 'book-pol-outline', chapterId: 'po-ch1', page: 18, confidence: 'approx' }],
    related: ['k-pol-002', 'k-pol-004'], estMin: 15
  },
  {
    id: 'k-pol-004', subject: 'pol', chapterId: 'po-ch1', gid: 'POL-1.1-04',
    title: '认识论：实践与真理', difficulty: 2, tags: ['认识论', '实践', '真理'],
    summary: '实践是认识的基础，真理是绝对性与相对性的统一。',
    points: [
      '实践决定认识：来源、动力、检验标准与目的。',
      '真理具有客观性、绝对性与相对性。',
      '认识运动是实践—认识—再实践—再认识的循环上升。'
    ],
    pitfalls: ['把真理的相对性等同于真理包含错误。'],
    bookRefs: [{ bookId: 'book-pol-outline', chapterId: 'po-ch1', page: 26, confidence: 'approx' }],
    related: ['k-pol-003', 'k-pol-005'], estMin: 15
  },
  {
    id: 'k-pol-005', subject: 'pol', chapterId: 'po-ch1', gid: 'POL-1.1-05',
    title: '唯物史观：社会存在与社会意识', difficulty: 2, tags: ['唯物史观', '生产力', '群众'],
    summary: '社会存在决定社会意识，生产力与生产关系、经济基础与上层建筑矛盾运动。',
    points: [
      '生产力决定生产关系，生产关系反作用于生产力。',
      '经济基础决定上层建筑，上层建筑反作用于经济基础。',
      '人民群众是历史的创造者。'
    ],
    pitfalls: ['把社会意识对社会的反作用夸大为决定作用。'],
    bookRefs: [{ bookId: 'book-pol-outline', chapterId: 'po-ch1', page: 34, confidence: 'approx' }],
    related: ['k-pol-004', 'k-pol-007'], estMin: 15
  },
  {
    id: 'k-pol-006', subject: 'pol', chapterId: 'po-ch1', gid: 'POL-1.2-01',
    title: '劳动价值论', difficulty: 2, tags: ['商品', '价值', '劳动'],
    summary: '商品二因素与劳动二重性，价值量由社会必要劳动时间决定。',
    points: [
      '使用价值是自然属性，价值是社会属性。',
      '具体劳动创造使用价值，抽象劳动形成价值。',
      '劳动生产率提高使单位商品价值量下降。'
    ],
    pitfalls: ['把个别劳动时间当作价值量的决定因素。'],
    bookRefs: [{ bookId: 'book-pol-outline', chapterId: 'po-ch1', page: 48, confidence: 'approx' }],
    related: ['k-pol-007', 'k-pol-001'], estMin: 15
  },
  {
    id: 'k-pol-007', subject: 'pol', chapterId: 'po-ch1', gid: 'POL-1.2-02',
    title: '剩余价值与资本积累', difficulty: 2, tags: ['剩余价值', '资本', '积累'],
    summary: '剩余价值来自雇佣工人的剩余劳动，资本积累加剧矛盾。',
    points: [
      '不变资本转移价值，可变资本创造剩余价值。',
      '绝对剩余价值靠延长工时，相对剩余价值靠提高效率。',
      '资本积累是有机构成提高与相对过剩人口的基础。'
    ],
    pitfalls: ['认为剩余价值由全部资本共同创造。'],
    bookRefs: [{ bookId: 'book-pol-outline', chapterId: 'po-ch1', page: 58, confidence: 'approx' }],
    related: ['k-pol-006', 'k-pol-008'], estMin: 15
  },
  {
    id: 'k-pol-008', subject: 'pol', chapterId: 'po-ch1', gid: 'POL-1.2-03',
    title: '垄断资本主义', difficulty: 2, tags: ['垄断', '金融资本', '经济全球化'],
    summary: '生产集中走向垄断，金融资本与资本输出形成帝国主义特征。',
    points: [
      '垄断没有消除竞争，反而使竞争更复杂。',
      '垄断利润主要来自垄断价格与对市场的控制。',
      '经济全球化是生产社会化在国际范围的延伸。'
    ],
    pitfalls: ['认为垄断阶段竞争消失。'],
    bookRefs: [{ bookId: 'book-pol-outline', chapterId: 'po-ch1', page: 70, confidence: 'approx' }],
    related: ['k-pol-007', 'k-pol-009'], estMin: 12
  },
  {
    id: 'k-pol-009', subject: 'pol', chapterId: 'po-ch1', gid: 'POL-1.2-04',
    title: '科学社会主义', difficulty: 1, tags: ['社会主义', '空想', '发展'],
    summary: '社会主义从空想到科学，唯物史观与剩余价值学说奠定理论基础。',
    points: [
      '空想社会主义是科学社会主义的直接思想来源。',
      '唯物史观与剩余价值学说使社会主义成为科学。',
      '社会主义发展是长期的历史过程。'
    ],
    pitfalls: ['把空想社会主义与科学社会主义混为一谈。'],
    bookRefs: [{ bookId: 'book-pol-outline', chapterId: 'po-ch1', page: 78, confidence: 'approx' }],
    related: ['k-pol-005', 'k-pol-010'], estMin: 12
  },
  {
    id: 'k-pol-010', subject: 'pol', chapterId: 'po-ch2', gid: 'POL-2.1-01',
    title: '新民主主义革命', difficulty: 2, tags: ['新民主主义', '革命', '领导权'],
    summary: '无产阶级领导的、人民大众的、反帝反封建反官僚资本主义的革命。',
    points: [
      '革命对象是帝国主义、封建主义、官僚资本主义。',
      '领导权掌握在无产阶级手中，这是新旧民主主义的分界。',
      '三大法宝：统一战线、武装斗争、党的建设。'
    ],
    pitfalls: ['把革命性质误判为社会主义革命。'],
    bookRefs: [{ bookId: 'book-pol-outline', chapterId: 'po-ch2', page: 90, confidence: 'approx' }],
    related: ['k-pol-011', 'k-pol-017'], estMin: 15
  },
  {
    id: 'k-pol-011', subject: 'pol', chapterId: 'po-ch2', gid: 'POL-2.1-02',
    title: '社会主义改造', difficulty: 2, tags: ['三大改造', '过渡时期'],
    summary: '对农业、手工业和资本主义工商业的社会主义改造。',
    points: [
      '农业与手工业走合作化道路。',
      '资本主义工商业采用和平赎买政策。',
      '改造完成标志社会主义基本制度确立。'
    ],
    pitfalls: ['把赎买政策与无偿没收混淆。'],
    bookRefs: [{ bookId: 'book-pol-outline', chapterId: 'po-ch2', page: 102, confidence: 'approx' }],
    related: ['k-pol-010', 'k-pol-012'], estMin: 12
  },
  {
    id: 'k-pol-012', subject: 'pol', chapterId: 'po-ch2', gid: 'POL-2.1-03',
    title: '改革开放与十一届三中全会', difficulty: 1, tags: ['改革开放', '三中全会'],
    summary: '十一届三中全会实现工作重心转移，开启改革开放历史新时期。',
    points: [
      '重新确立解放思想、实事求是的思想路线。',
      '把工作重心转移到经济建设上来。',
      '改革开放是决定当代中国命运的关键一招。'
    ],
    pitfalls: ['把改革开放起点误记为其它会议。'],
    bookRefs: [{ bookId: 'book-pol-outline', chapterId: 'po-ch2', page: 112, confidence: 'approx' }],
    related: ['k-pol-011', 'k-pol-013'], estMin: 12
  },
  {
    id: 'k-pol-013', subject: 'pol', chapterId: 'po-ch2', gid: 'POL-2.2-01',
    title: '新时代社会主要矛盾', difficulty: 1, tags: ['新时代', '主要矛盾'],
    summary: '人民日益增长的美好生活需要和不平衡不充分的发展之间的矛盾。',
    points: [
      '矛盾转化没有改变社会主义初级阶段的判断。',
      '发展仍是解决一切问题的基础与关键。',
      '要贯彻以人民为中心的发展思想。'
    ],
    pitfalls: ['把主要矛盾转化等同于初级阶段结束。'],
    bookRefs: [{ bookId: 'book-pol-outline', chapterId: 'po-ch2', page: 130, confidence: 'approx' }],
    related: ['k-pol-014', 'k-pol-015'], estMin: 10
  },
  {
    id: 'k-pol-014', subject: 'pol', chapterId: 'po-ch2', gid: 'POL-2.2-02',
    title: '五位一体总体布局', difficulty: 2, tags: ['总体布局', '经济', '生态'],
    summary: '经济建设、政治建设、文化建设、社会建设、生态文明建设五位一体。',
    points: [
      '经济建设是中心，但不再是唯一。',
      '生态文明建设关系人民福祉与民族未来。',
      '五个方面相互联系、相互促进。'
    ],
    pitfalls: ['把五位一体与四个全面混淆。'],
    bookRefs: [{ bookId: 'book-pol-outline', chapterId: 'po-ch2', page: 138, confidence: 'approx' }],
    related: ['k-pol-013', 'k-pol-015'], estMin: 12
  },
  {
    id: 'k-pol-015', subject: 'pol', chapterId: 'po-ch2', gid: 'POL-2.2-03',
    title: '四个全面战略布局', difficulty: 2, tags: ['四个全面', '战略'],
    summary: '全面建设社会主义现代化国家、全面深化改革、全面依法治国、全面从严治党。',
    points: [
      '全面建设社会主义现代化国家是战略目标。',
      '改革、法治、党建是三大战略举措。',
      '四个全面是相互支撑的有机整体。'
    ],
    pitfalls: ['把战略目标与战略举措的位置颠倒。'],
    bookRefs: [{ bookId: 'book-pol-outline', chapterId: 'po-ch2', page: 146, confidence: 'approx' }],
    related: ['k-pol-014', 'k-pol-013'], estMin: 12
  },
  {
    id: 'k-pol-016', subject: 'pol', chapterId: 'po-ch2', gid: 'POL-2.2-04',
    title: '人类命运共同体', difficulty: 1, tags: ['外交', '共同体'],
    summary: '倡导合作共赢，建设持久和平、普遍安全、共同繁荣、开放包容、清洁美丽的世界。',
    points: [
      '核心理念是合作共赢，而非零和博弈。',
      '坚持共商共建共享的全球治理观。',
      '推动构建新型国际关系。'
    ],
    pitfalls: ['把共同体理念理解为输出制度模式。'],
    bookRefs: [{ bookId: 'book-pol-outline', chapterId: 'po-ch2', page: 155, confidence: 'approx' }],
    related: ['k-pol-015', 'k-pol-020'], estMin: 10
  },
  {
    id: 'k-pol-017', subject: 'pol', chapterId: 'po-ch3', gid: 'POL-3.1-01',
    title: '近现代史时间线与历史选择', difficulty: 2, tags: ['史纲', '时间线'],
    summary: '1840 鸦片战争至新中国成立的重大节点与历史必然性。',
    points: [
      '1840 鸦片战争是中国近代史起点。',
      '1919 五四运动是新民主主义革命的开端。',
      '1949 新中国成立标志新民主主义革命基本胜利。'
    ],
    pitfalls: ['把 1911 辛亥革命误作新民主主义革命起点。'],
    bookRefs: [{ bookId: 'book-pol-outline', chapterId: 'po-ch3', page: 168, confidence: 'approx' }],
    related: ['k-pol-010', 'k-pol-018'], estMin: 15
  },
  {
    id: 'k-pol-018', subject: 'pol', chapterId: 'po-ch4', gid: 'POL-4.1-01',
    title: '思想道德建设', difficulty: 1, tags: ['思修', '道德', '核心价值观'],
    summary: '社会主义道德建设以为人民服务为核心、以集体主义为原则。',
    points: [
      '为人民服务是道德建设的核心。',
      '集体主义是道德建设的原则。',
      '社会主义核心价值观分国家、社会、个人三个层面。'
    ],
    pitfalls: ['把集体主义理解为否定个人正当利益。'],
    bookRefs: [{ bookId: 'book-pol-outline', chapterId: 'po-ch4', page: 208, confidence: 'approx' }],
    related: ['k-pol-019', 'k-pol-001'], estMin: 12
  },
  {
    id: 'k-pol-019', subject: 'pol', chapterId: 'po-ch4', gid: 'POL-4.1-02',
    title: '法治与宪法', difficulty: 2, tags: ['法治', '宪法'],
    summary: '宪法是国家根本法，依法治国首先是依宪治国。',
    points: [
      '宪法具有最高法律效力，是根本活动准则。',
      '法律面前人人平等，任何组织个人不得超越宪法法律。',
      '坚持党的领导、人民当家作主、依法治国有机统一。'
    ],
    pitfalls: ['把依法治国与党的领导对立起来。'],
    bookRefs: [{ bookId: 'book-pol-outline', chapterId: 'po-ch4', page: 220, confidence: 'approx' }],
    related: ['k-pol-018', 'k-pol-020'], estMin: 15
  },
  {
    id: 'k-pol-020', subject: 'pol', chapterId: 'po-ch5', gid: 'POL-5.1-01',
    title: '形势与政策：国内时政与重要会议', difficulty: 2, tags: ['时政', '国内', '重要会议'],
    summary: '国内时政热点、重要会议与纪念活动、科技与民生重大成就，是形势与政策选择题的主要材料来源。',
    points: [
      '重要会议（两会、中央全会等）的核心主题与重要提法，关注当年中央决策部署。',
      '重大纪念活动与重要讲话要点，如纪念孙中山先生诞辰等讲话中的历史评价与时代要求。',
      '国内科技自立自强、经济发展与民生领域标志性成就。'
    ],
    pitfalls: ['把国内时政与国际时政材料混淆，或只死记题目而不理解当年中央精神。'],
    bookRefs: [{ bookId: 'book-pol-outline', chapterId: 'po-ch5', page: 245, confidence: 'approx' }],
    related: ['k-pol-013', 'k-pol-038'], estMin: 12
  },
  {
    id: 'k-pol-021', subject: 'pol', chapterId: 'po-ch3-2', gid: 'POL-3.2-01',
    title: '史纲·旧民主主义革命（1840—1919）', difficulty: 2, tags: ['史纲', '旧民主主义', '近代史'],
    summary: '鸦片战争到五四运动前的反侵略斗争与救亡探索：洋务运动、戊戌维新、辛亥革命，理解两大历史任务与各阶级探索的局限。',
    points: [
      '1840 年鸦片战争后中国逐步沦为半殖民地半封建社会；两大历史任务：民族独立和人民解放、国家富强和人民幸福。',
      '太平天国（农民阶级）、洋务运动（地主阶级洋务派）、戊戌维新（资产阶级维新派）均未能救国；辛亥革命推翻君主专制，但未改变社会性质。',
      '1915 年新文化运动、1917 年十月革命、1919 年五四运动成为新旧民主主义革命的转折。'
    ],
    pitfalls: ['把辛亥革命说成彻底反帝反封建，或混淆洋务运动（器物）与戊戌维新（制度）的层次。'],
    bookRefs: [{ bookId: 'book-pol-outline', chapterId: 'po-ch3-2', page: 180, confidence: 'approx' }],
    related: ['k-pol-010', 'k-pol-017'], estMin: 18
  },
  {
    id: 'k-pol-022', subject: 'pol', chapterId: 'po-ch3-3', gid: 'POL-3.3-01',
    title: '史纲·新民主主义革命（1919—1949）', difficulty: 2, tags: ['史纲', '新民主主义革命', '党史'],
    summary: '五四运动、中国共产党成立、国民大革命、土地革命、抗日战争与解放战争的历史进程与基本经验。',
    points: [
      '1921 年中国共产党成立；1924—1927 年国共合作进行大革命；土地革命走农村包围城市、武装夺取政权的道路。',
      '1935 年遵义会议是长征途中的转折点；瓦窑堡会议确立抗日民族统一战线策略；中国共产党是全民族抗战的中流砥柱。',
      '新民主主义革命三大法宝：统一战线、武装斗争、党的建设；1949 年新中国成立标志新民主主义革命胜利。'
    ],
    pitfalls: ['混淆不同时期中国社会的主要矛盾，或记错五四运动与辛亥革命的历史意义。'],
    bookRefs: [{ bookId: 'book-pol-outline', chapterId: 'po-ch3-3', page: 192, confidence: 'approx' }],
    related: ['k-pol-010', 'k-pol-021'], estMin: 22
  },
  {
    id: 'k-pol-023', subject: 'pol', chapterId: 'po-ch3-4', gid: 'POL-3.4-01',
    title: '史纲·社会主义革命和建设（1949—1978）', difficulty: 2, tags: ['史纲', '三大改造', '社会主义建设'],
    summary: '新中国成立后的国民经济恢复、三大改造、社会主义基本制度确立与社会主义建设道路的艰辛探索。',
    points: [
      '1949—1956 年过渡时期总路线（一化三改）；1956 年三大改造基本完成，社会主义基本制度确立，进入社会主义初级阶段。',
      '中共八大正确分析国内主要矛盾；《论十大关系》提出独立自主地走适合国情的建设道路；《关于正确处理人民内部矛盾的问题》区分两类矛盾。',
      '探索中的曲折（大跃进、人民公社化、文化大革命）与 1964 年首颗原子弹爆炸、三线建设等成就并存。'
    ],
    pitfalls: ['混淆「社会主义改造完成」与「社会主义制度建立」的时间节点，或割裂改革开放前后两个历史时期。'],
    bookRefs: [{ bookId: 'book-pol-outline', chapterId: 'po-ch3-4', page: 215, confidence: 'approx' }],
    related: ['k-pol-011', 'k-pol-025'], estMin: 18
  },
  {
    id: 'k-pol-024', subject: 'pol', chapterId: 'po-ch3-5', gid: 'POL-3.5-01',
    title: '史纲·改革开放与新时代（1978 至今）', difficulty: 2, tags: ['史纲', '改革开放', '新时代'],
    summary: '十一届三中全会开启改革开放、南方谈话与社会主义市场经济体制确立、新时代的历史性成就与变革。',
    points: [
      '1978 年十一届三中全会重新确立实事求是的思想路线，把工作重心转移到经济建设上来；改革从农村家庭联产承包起步。',
      '1992 年南方谈话与党的十四大确立社会主义市场经济体制的改革目标；2001 年加入世界贸易组织。',
      '新时代社会主要矛盾转化，脱贫攻坚全面胜利、全面建成小康社会，踏上以中国式现代化全面推进强国建设的新征程。'
    ],
    pitfalls: ['混淆十一届三中全会、十四大、十八大的定位与主题。'],
    bookRefs: [{ bookId: 'book-pol-outline', chapterId: 'po-ch3-5', page: 232, confidence: 'approx' }],
    related: ['k-pol-012', 'k-pol-013'], estMin: 16
  },
  {
    id: 'k-pol-025', subject: 'pol', chapterId: 'po-ch2-1', gid: 'POL-2.1-04',
    title: '毛泽东思想与社会主义建设道路的初步探索', difficulty: 2, tags: ['毛中特', '毛泽东思想', '论十大关系'],
    summary: '毛泽东思想活的灵魂以及社会主义建设道路初步探索的理论成果《论十大关系》《关于正确处理人民内部矛盾的问题》。',
    points: [
      '毛泽东思想活的灵魂：实事求是、群众路线、独立自主。',
      '《论十大关系》以苏为鉴探索适合中国国情的社会主义建设道路；《关于正确处理人民内部矛盾的问题》区分敌我矛盾与人民内部矛盾。',
      '初步探索成果：中共八大对主要矛盾的论断、走中国工业化道路、发展商品生产、统筹兼顾、正确处理两类不同性质矛盾。'
    ],
    pitfalls: ['把毛泽东思想与毛泽东晚年错误混同，或混淆两类矛盾的处理方法。'],
    bookRefs: [{ bookId: 'book-pol-outline', chapterId: 'po-ch2-1', page: 95, confidence: 'approx' }],
    related: ['k-pol-010', 'k-pol-011'], estMin: 18
  },
  {
    id: 'k-pol-026', subject: 'pol', chapterId: 'po-ch2-2', gid: 'POL-2.2-05',
    title: '新时代党的建设与全面从严治党', difficulty: 2, tags: ['习概', '党建', '自我革命'],
    summary: '新时代党的建设总要求，以党的自我革命引领社会革命，加强党的长期执政能力建设。',
    points: [
      '坚持和加强党的全面领导，以党的政治建设为统领，推进新时代党的建设新的伟大工程。',
      '自我革命是中国共产党跳出历史周期率的第二个答案；坚持「两个确立」、做到「两个维护」。',
      '全面从严治党永远在路上，全面推进政治建设、思想建设、组织建设、作风建设、纪律建设，把制度建设贯穿其中。'
    ],
    pitfalls: ['把政治建设与思想建设的地位颠倒，或割裂人民监督与自我革命的关系。'],
    bookRefs: [{ bookId: 'book-pol-outline', chapterId: 'po-ch2-2', page: 130, confidence: 'approx' }],
    related: ['k-pol-015', 'k-pol-028'], estMin: 14
  },
  {
    id: 'k-pol-027', subject: 'pol', chapterId: 'po-ch2-2', gid: 'POL-2.2-06',
    title: '高质量发展与现代化经济体系', difficulty: 2, tags: ['习概', '高质量发展', '新质生产力'],
    summary: '高质量发展是全面建设社会主义现代化国家的首要任务，建设现代化经济体系、发展新质生产力、构建新发展格局。',
    points: [
      '新发展理念：创新、协调、绿色、开放、共享；新发展格局：以国内大循环为主体、国内国际双循环相互促进。',
      '新质生产力由技术革命性突破、生产要素创新性配置、产业深度转型升级催生，核心标志是全要素生产率大幅提升。',
      '以供给侧结构性改革为主线，建设现代化产业体系，推动数字经济与实体经济深度融合。'
    ],
    pitfalls: ['把新发展格局理解为封闭的国内循环，或混淆新发展理念五个维度的内涵。'],
    bookRefs: [{ bookId: 'book-pol-outline', chapterId: 'po-ch2-2', page: 140, confidence: 'approx' }],
    related: ['k-pol-014', 'k-pol-033'], estMin: 16
  },
  {
    id: 'k-pol-028', subject: 'pol', chapterId: 'po-ch2-2', gid: 'POL-2.2-07',
    title: '全过程人民民主与统一战线', difficulty: 2, tags: ['习概', '全过程人民民主', '统一战线'],
    summary: '全过程人民民主的内涵与制度载体、党的领导与人民当家作主、统一战线的法宝作用。',
    points: [
      '全过程人民民主是最广泛、最真实、最管用的民主；制度载体包括人民代表大会制度、协商民主、基层群众自治。',
      '统一战线是党克敌制胜、执政兴国的重要法宝；新型政党制度是中国共产党领导的多党合作和政治协商制度。',
      '巩固和发展最广泛的爱国统一战线，铸牢中华民族共同体意识。'
    ],
    pitfalls: ['把协商民主局限于人民政协，或混淆社会主义民主与西方民主的本质区别。'],
    bookRefs: [{ bookId: 'book-pol-outline', chapterId: 'po-ch2-2', page: 146, confidence: 'approx' }],
    related: ['k-pol-015', 'k-pol-006'], estMin: 14
  },
  {
    id: 'k-pol-029', subject: 'pol', chapterId: 'po-ch2-2', gid: 'POL-2.2-08',
    title: '文化强国建设与中华优秀传统文化', difficulty: 2, tags: ['习概', '文化自信', '传统文化'],
    summary: '坚持文化自信、建设社会主义文化强国，推动中华优秀传统文化创造性转化、创新性发展。',
    points: [
      '意识形态工作是为国家立心、为民族立魂的工作，必须牢牢掌握意识形态工作领导权。',
      '社会主义核心价值观：国家层面富强民主文明和谐，社会层面自由平等公正法治，个人层面爱国敬业诚信友善。',
      '坚持「两个结合」，推动中华优秀传统文化创造性转化、创新性发展。'
    ],
    pitfalls: ['把社会主义核心价值观三个层面的内容对应错，或对传统文化采取全盘肯定或全盘否定的态度。'],
    bookRefs: [{ bookId: 'book-pol-outline', chapterId: 'po-ch2-2', page: 152, confidence: 'approx' }],
    related: ['k-pol-014', 'k-pol-035'], estMin: 14
  },
  {
    id: 'k-pol-030', subject: 'pol', chapterId: 'po-ch2-2', gid: 'POL-2.2-09',
    title: '民生保障、社会治理与共同富裕', difficulty: 2, tags: ['习概', '民生', '共同富裕'],
    summary: '在发展中保障和改善民生，健全共建共治共享的社会治理制度，扎实推进共同富裕。',
    points: [
      '完善分配制度，初次分配、再分配、第三次分配协调配套；努力提高居民收入在国民收入分配中的比重。',
      '实施就业优先战略，健全多层次社会保障体系，推动基本公共服务均等化。',
      '社会治理坚持共建共治共享，健全党委领导、政府负责、民主协商、社会协同、公众参与、法治保障、科技支撑的治理体系。'
    ],
    pitfalls: ['把共同富裕理解为「均贫富」或同步富裕，或混淆公有制与非公有制经济的地位。'],
    bookRefs: [{ bookId: 'book-pol-outline', chapterId: 'po-ch2-2', page: 158, confidence: 'approx' }],
    related: ['k-pol-013', 'k-pol-014'], estMin: 14
  },
  {
    id: 'k-pol-031', subject: 'pol', chapterId: 'po-ch2-2', gid: 'POL-2.2-10',
    title: '生态文明与美丽中国建设', difficulty: 2, tags: ['习概', '生态文明', '绿色发展'],
    summary: '绿水青山就是金山银山，坚持人与自然和谐共生，推动绿色发展方式和生活方式。',
    points: [
      '生态文明建设是关系中华民族永续发展的根本大计；坚持节约优先、保护优先、自然恢复为主的方针。',
      '统筹山水林田湖草沙一体化保护和系统治理；积极稳妥推进碳达峰碳中和。',
      '绿水青山就是金山银山；长江经济带共抓大保护、不搞大开发。'
    ],
    pitfalls: ['把生态保护与经济发展对立起来，或记错碳达峰、碳中和的时间节点。'],
    bookRefs: [{ bookId: 'book-pol-outline', chapterId: 'po-ch2-2', page: 164, confidence: 'approx' }],
    related: ['k-pol-027'], estMin: 12
  },
  {
    id: 'k-pol-032', subject: 'pol', chapterId: 'po-ch2-2', gid: 'POL-2.2-11',
    title: '总体国家安全观与中国特色大国外交', difficulty: 2, tags: ['习概', '国家安全', '大国外交'],
    summary: '总体国家安全观、统筹发展和安全，推动构建人类命运共同体与「一带一路」建设。',
    points: [
      '总体国家安全观以人民安全为宗旨、以政治安全为根本、以经济安全为基础，以军事、科技、文化、社会安全为保障。',
      '统筹发展和安全，坚持走中国特色国家安全道路。',
      '坚持独立自主的和平外交政策，推动建设相互尊重、公平正义、合作共赢的新型国际关系，推动共建「一带一路」高质量发展。'
    ],
    pitfalls: ['混淆总体国家安全观的「根本」与「基础」，或颠倒人类命运共同体与「一带一路」的关系。'],
    bookRefs: [{ bookId: 'book-pol-outline', chapterId: 'po-ch2-2', page: 170, confidence: 'approx' }],
    related: ['k-pol-016', 'k-pol-015'], estMin: 15
  },
  {
    id: 'k-pol-033', subject: 'pol', chapterId: 'po-ch2-2', gid: 'POL-2.2-12',
    title: '教育、科技、人才强国建设', difficulty: 2, tags: ['习概', '科教兴国', '人才强国'],
    summary: '教育、科技、人才是全面建设社会主义现代化国家的基础性、战略性支撑，一体统筹推进三大强国建设。',
    points: [
      '教育、科技、人才统筹推进、一体化部署；教育是基础，科技是关键，人才是根本。',
      '加快实现高水平科技自立自强，打赢关键核心技术攻坚战，强化国家战略科技力量，企业是创新主体。',
      '实施人才强国战略，深化人才发展体制机制改革，做到聚天下英才而用之。'
    ],
    pitfalls: ['把科技与人才的地位写反，或忽视教育在三大强国建设中的先导作用。'],
    bookRefs: [{ bookId: 'book-pol-outline', chapterId: 'po-ch2-2', page: 176, confidence: 'approx' }],
    related: ['k-pol-027'], estMin: 12
  },
  {
    id: 'k-pol-034', subject: 'pol', chapterId: 'po-ch4-2', gid: 'POL-4.2-01',
    title: '人生观、理想信念与人生价值', difficulty: 1, tags: ['思修', '人生观', '人生价值'],
    summary: '人生观的核心（人生目的、人生态度、人生价值）与理想信念的作用，在奋斗中实现人生价值。',
    points: [
      '人生观包含人生目的（核心）、人生态度、人生价值；人生价值分为自我价值与社会价值，社会价值是根本。',
      '理想信念是精神之钙，指引人生方向、提供前进动力、提高精神境界。',
      '个人理想与社会理想相统一，在实现中华民族伟大复兴的奋斗中实现人生价值。'
    ],
    pitfalls: ['把自我价值与社会价值并列甚至颠倒，或认为个人理想可以脱离社会条件。'],
    bookRefs: [{ bookId: 'book-pol-outline', chapterId: 'po-ch4-2', page: 210, confidence: 'approx' }],
    related: ['k-pol-018', 'k-pol-035'], estMin: 12
  },
  {
    id: 'k-pol-035', subject: 'pol', chapterId: 'po-ch4-2', gid: 'POL-4.2-02',
    title: '中华传统美德、革命道德与社会主义核心价值观', difficulty: 1, tags: ['思修', '传统美德', '核心价值观'],
    summary: '中华传统美德的创造性转化、革命道德的传承，以及社会主义核心价值观的培育与践行。',
    points: [
      '中华传统美德是中华文化的精髓：重视整体利益、推崇仁爱、强调责任与修身。',
      '革命道德：坚定理想信念、艰苦奋斗、为人民服务；红色资源是党史学习教育的生动教材。',
      '社会主义核心价值观共 24 字：富强民主文明和谐、自由平等公正法治、爱国敬业诚信友善。'
    ],
    pitfalls: ['把核心价值观三个层面的内容混淆，或认为传统美德可以直接照搬而无需转化。'],
    bookRefs: [{ bookId: 'book-pol-outline', chapterId: 'po-ch4-2', page: 222, confidence: 'approx' }],
    related: ['k-pol-018', 'k-pol-029'], estMin: 12
  },
  {
    id: 'k-pol-036', subject: 'pol', chapterId: 'po-ch4-2', gid: 'POL-4.2-03',
    title: '公民道德建设与青年修养', difficulty: 1, tags: ['思修', '公民道德', '青年'],
    summary: '公民道德建设的着力点（社会公德、职业道德、家庭美德、个人品德）与新时代青年的成长成才。',
    points: [
      '社会公德：文明礼貌、助人为乐、爱护公物、保护环境、遵纪守法；职业道德：爱岗敬业、诚实守信、办事公道、服务群众、奉献社会。',
      '家庭美德：尊老爱幼、男女平等、夫妻和睦、勤俭持家、邻里互助；个人品德是公民道德建设的基础。',
      '青年要立志做有理想、敢担当、能吃苦、肯奋斗的新时代好青年。'
    ],
    pitfalls: ['社会公德、职业道德与家庭美德的具体内容张冠李戴。'],
    bookRefs: [{ bookId: 'book-pol-outline', chapterId: 'po-ch4-2', page: 228, confidence: 'approx' }],
    related: ['k-pol-034', 'k-pol-035'], estMin: 12
  },
  {
    id: 'k-pol-037', subject: 'pol', chapterId: 'po-ch4-3', gid: 'POL-4.3-01',
    title: '法治思维与法律权利义务', difficulty: 2, tags: ['思修', '法治思维', '宪法'],
    summary: '习近平法治思想、法治思维与法治素养、宪法与公民基本权利义务、全面依法治国。',
    points: [
      '全面依法治国坚持党的领导、人民当家作主、依法治国有机统一，坚持法治国家、法治政府、法治社会一体建设。',
      '法治思维包括法律至上、权力制约、公平正义、权利保障、正当程序。',
      '宪法是国家的根本法；公民基本权利与义务相统一，法律面前人人平等，权利与义务不可放弃。'
    ],
    pitfalls: ['把党的领导与依法治国对立，或混淆「法制」与「法治」、权力与权利。'],
    bookRefs: [{ bookId: 'book-pol-outline', chapterId: 'po-ch4-3', page: 232, confidence: 'approx' }],
    related: ['k-pol-019', 'k-pol-036'], estMin: 15
  },
  {
    id: 'k-pol-038', subject: 'pol', chapterId: 'po-ch5-2', gid: 'POL-5.2-01',
    title: '国际时政与全球治理', difficulty: 2, tags: ['时政', '国际', '全球治理'],
    summary: '全球治理倡议、构建人类命运共同体、「一带一路」与大国关系、国际热点问题。',
    points: [
      '全球治理倡议的核心理念：主权平等、国际法治、多边主义、以人为本、行动导向，其中主权平等是首要前提。',
      '全球发展倡议、全球安全倡议、全球文明倡议与「一带一路」：坚持共商共建共享。',
      '世界正处于百年未有之大变局，维护以联合国为核心的国际体系，践行真正的多边主义。'
    ],
    pitfalls: ['混淆主权平等与多边主义在全球治理倡议中的地位，或对当年国际大事记忆模糊。'],
    bookRefs: [{ bookId: 'book-pol-outline', chapterId: 'po-ch5-2', page: 255, confidence: 'approx' }],
    related: ['k-pol-016', 'k-pol-032'], estMin: 12
  }
]
