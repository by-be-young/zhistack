export const knowledgeMath = [
  {
    id: 'k-math-001', subject: 'math', chapterId: 'm-ch1', gid: 'MATH-1.1-01',
    title: '极限的定义与存在性', difficulty: 2, tags: ['极限', 'ε-N', '夹逼'],
    summary: '数列与函数极限的 ε-N / ε-δ 定义，存在性的夹逼与单调有界准则。',
    points: [
      '极限存在与函数在该点是否有定义无关，只看去心邻域。',
      '夹逼准则要求两侧数列/函数同趋于同一极限。',
      '单调有界数列必收敛，是递推数列求极限的常用依据。'
    ],
    pitfalls: ['把「函数值等于极限值」误当成极限存在的条件。'],
    bookRefs: [{ bookId: 'book-math-calculus', chapterId: 'm-ch1', page: 5, confidence: 'approx' }],
    related: ['k-math-002', 'k-math-003'], estMin: 20
  },
  {
    id: 'k-math-002', subject: 'math', chapterId: 'm-ch1', gid: 'MATH-1.2-01',
    title: '无穷小阶的比较', difficulty: 2, tags: ['无穷小', '等价替换', '泰勒'],
    summary: '高阶、低阶、同阶与等价无穷小的判定，常用等价量替换的条件。',
    points: [
      'β/α → 0 表示 β 是 α 的高阶无穷小，记作 o(α)。',
      '等价替换只适用于乘除因子，加减项替换需谨慎。',
      '1-cos x ~ x²/2，x-sin x ~ x³/6，tan x - x ~ x³/3。'
    ],
    pitfalls: ['在加减法中直接替换等价无穷小导致阶数丢失。'],
    bookRefs: [{ bookId: 'book-math-calculus', chapterId: 'm-ch1', page: 32, confidence: 'approx' }],
    related: ['k-math-001', 'k-math-006'], estMin: 18
  },
  {
    id: 'k-math-003', subject: 'math', chapterId: 'm-ch1', gid: 'MATH-1.2-02',
    title: '连续与间断点分类', difficulty: 1, tags: ['连续', '间断点'],
    summary: '连续的三个等价条件，第一类与第二类间断点的判别。',
    points: [
      '连续要求极限存在、函数值存在且两者相等。',
      '可去与跳跃间断点属于第一类，左右极限都存在。',
      '无穷与振荡间断点属于第二类，至少一侧极限不存在。'
    ],
    pitfalls: ['把左右极限存在但不相等的点误判为可去间断点。'],
    bookRefs: [{ bookId: 'book-math-calculus', chapterId: 'm-ch1', page: 48, confidence: 'approx' }],
    related: ['k-math-001', 'k-math-004'], estMin: 15
  },
  {
    id: 'k-math-004', subject: 'math', chapterId: 'm-ch2', gid: 'MATH-2.1-01',
    title: '导数定义与可导性', difficulty: 2, tags: ['导数', '可导', '连续'],
    summary: '导数定义式、左右导数与「可导必连续」的单向关系。',
    points: [
      '可导的充要条件是左右导数存在且相等。',
      '可导一定连续，连续不一定可导，如 |x| 在 0 点。',
      '分段函数分点处必须用定义或左右导数判断。'
    ],
    pitfalls: ['用求导公式直接代入分段点，忽略分点处定义。'],
    bookRefs: [{ bookId: 'book-math-calculus', chapterId: 'm-ch2', page: 64, confidence: 'approx' }],
    related: ['k-math-003', 'k-math-005'], estMin: 18
  },
  {
    id: 'k-math-005', subject: 'math', chapterId: 'm-ch2', gid: 'MATH-2.2-01',
    title: '微分中值定理', difficulty: 3, tags: ['罗尔', '拉格朗日', '柯西'],
    summary: '罗尔、拉格朗日、柯西三定理的条件与结论，辅助函数的构造。',
    points: [
      '罗尔定理三条件：闭区间连续、开区间可导、端点值相等。',
      '拉格朗日定理给出 f(b)-f(a)=f′(ξ)(b-a)。',
      '柯西定理用于两个函数增量之比，是洛必达法则的基础。'
    ],
    pitfalls: ['忽略「开区间可导」条件，或把 ξ 误认为区间中点。'],
    bookRefs: [{ bookId: 'book-math-calculus', chapterId: 'm-ch2', page: 98, confidence: 'approx' }],
    related: ['k-math-006', 'k-math-004'], estMin: 25
  },
  {
    id: 'k-math-006', subject: 'math', chapterId: 'm-ch2', gid: 'MATH-2.2-02',
    title: '洛必达法则与泰勒展开', difficulty: 3, tags: ['洛必达', '泰勒', '极限'],
    summary: '0/0 与 ∞/∞ 型的处理，泰勒公式在极限与估值中的使用。',
    points: [
      '洛必达每次求导后需重新检查是否仍为未定式。',
      '泰勒展开的阶数要与分母同阶，否则余项无法抵消。',
      '常用展开：e^x、sin x、ln(1+x)、1/(1-x)。'
    ],
    pitfalls: ['对非未定式反复使用洛必达，或展开阶数不足。'],
    bookRefs: [{ bookId: 'book-math-calculus', chapterId: 'm-ch2', page: 122, confidence: 'approx' }],
    related: ['k-math-002', 'k-math-005'], estMin: 25
  },
  {
    id: 'k-math-007', subject: 'math', chapterId: 'm-ch3', gid: 'MATH-3.1-01',
    title: '不定积分的换元与分部', difficulty: 2, tags: ['换元', '分部积分'],
    summary: '第一类与第二类换元法，分部积分的选 u 与 dv 顺序。',
    points: [
      '凑微分是第一类换元的核心，注意回代与常数 C。',
      '分部积分按「反对幂指三」选 u，降低复杂度。',
      '有理函数先做多项式除法与部分分式分解。'
    ],
    pitfalls: ['换元后忘记换回原变量，或漏写积分常数。'],
    bookRefs: [{ bookId: 'book-math-calculus', chapterId: 'm-ch3', page: 145, confidence: 'approx' }],
    related: ['k-math-008', 'k-math-004'], estMin: 22
  },
  {
    id: 'k-math-008', subject: 'math', chapterId: 'm-ch3', gid: 'MATH-3.2-01',
    title: '定积分的概念、性质与对称性', difficulty: 2, tags: ['定积分', '奇偶性', '变上限'],
    summary: '定积分的线性、区间可加性，奇偶函数在对称区间的简化。',
    points: [
      '奇函数在对称区间积分为 0，偶函数为半区间两倍。',
      '变上限积分求导时注意上限是复合函数需乘链式因子。',
      '换元时上下限必须同步替换，不用回代。'
    ],
    pitfalls: ['换元后仍用原上下限，导致符号或数值错误。'],
    bookRefs: [{ bookId: 'book-math-calculus', chapterId: 'm-ch3', page: 180, confidence: 'approx' }],
    related: ['k-math-007', 'k-math-009'], estMin: 20
  },
  {
    id: 'k-math-009', subject: 'math', chapterId: 'm-ch3', gid: 'MATH-3.2-02',
    title: '反常积分的计算与敛散性', difficulty: 2, tags: ['反常积分', 'p 积分'],
    summary: '无穷限与瑕积分的定义，p 积分与比较判别法。',
    points: [
      '∫₁^∞ 1/x^p 在 p>1 时收敛，p≤1 时发散。',
      '瑕积分在奇点附近用极限定义，需拆成单侧极限。',
      '比较判别法要求被积函数非负，极限形式需有限非零。'
    ],
    pitfalls: ['忽略瑕点，直接把奇点当普通端点计算。'],
    bookRefs: [{ bookId: 'book-math-calculus', chapterId: 'm-ch3', page: 205, confidence: 'approx' }],
    related: ['k-math-008', 'k-math-013'], estMin: 18
  },
  {
    id: 'k-math-010', subject: 'math', chapterId: 'm-ch4', gid: 'MATH-4.1-01',
    title: '偏导数与全微分', difficulty: 2, tags: ['偏导', '全微分', '链式法则'],
    summary: '偏导存在与可微的关系，全微分形式不变性与复合求导。',
    points: [
      '偏导存在不一定可微；偏导连续是可微的充分条件。',
      '可微则偏导存在且连续，反之不成立。',
      '复合函数求导用链式法则，注意中间变量层级。'
    ],
    pitfalls: ['把「偏导存在」当作「可微」的充要条件。'],
    bookRefs: [{ bookId: 'book-math-calculus', chapterId: 'm-ch4', page: 235, confidence: 'approx' }],
    related: ['k-math-011', 'k-math-005'], estMin: 22
  },
  {
    id: 'k-math-011', subject: 'math', chapterId: 'm-ch4', gid: 'MATH-4.2-01',
    title: '多元极值与条件极值', difficulty: 3, tags: ['极值', '拉格朗日乘子'],
    summary: '无条件极值的驻点判别，条件极值的拉格朗日乘子法。',
    points: [
      '驻点处用 AC-B² 判别：大于 0 有极值，小于 0 为鞍点。',
      '条件极值构造 L=f+λg，解方程组后比较函数值。',
      '闭区域最值需同时比较内部驻点与边界。'
    ],
    pitfalls: ['只求内部驻点，漏掉边界与不可导点。'],
    bookRefs: [{ bookId: 'book-math-calculus', chapterId: 'm-ch4', page: 268, confidence: 'approx' }],
    related: ['k-math-010', 'k-math-012'], estMin: 25
  },
  {
    id: 'k-math-012', subject: 'math', chapterId: 'm-ch5', gid: 'MATH-5.1-01',
    title: '二重积分的计算', difficulty: 2, tags: ['二重积分', '极坐标', '换序'],
    summary: '直角坐标与极坐标下的累次积分，交换积分次序与对称性。',
    points: [
      '先画区域再定限，X 型与 Y 型的选择影响计算量。',
      '极坐标面积元为 r dr dθ，不要漏掉 r。',
      '轮换对称性与奇偶性可大幅简化对称区域上的积分。'
    ],
    pitfalls: ['极坐标变换漏乘 r，或角度范围判断错误。'],
    bookRefs: [{ bookId: 'book-math-calculus', chapterId: 'm-ch5', page: 295, confidence: 'approx' }],
    related: ['k-math-011', 'k-math-008'], estMin: 22
  },
  {
    id: 'k-math-013', subject: 'math', chapterId: 'm-ch6', gid: 'MATH-6.1-01',
    title: '数项级数的敛散判别', difficulty: 2, tags: ['级数', '比值法', '比较法'],
    summary: '正项级数的比较、比值、根值判别，交错级数与绝对收敛。',
    points: [
      'p 级数 Σ1/n^p 在 p>1 收敛，调和级数发散。',
      '比值法与根值法在极限等于 1 时失效，需换方法。',
      '绝对收敛必收敛，条件收敛需另判原级数。'
    ],
    pitfalls: ['用比值法极限为 1 就断定收敛。'],
    bookRefs: [{ bookId: 'book-math-calculus', chapterId: 'm-ch6', page: 335, confidence: 'approx' }],
    related: ['k-math-009', 'k-math-014'], estMin: 20
  },
  {
    id: 'k-math-014', subject: 'math', chapterId: 'm-ch6', gid: 'MATH-6.2-01',
    title: '幂级数的收敛域与和函数', difficulty: 3, tags: ['幂级数', '收敛半径'],
    summary: '收敛半径的求法、端点单独讨论，逐项求导与积分求和。',
    points: [
      '收敛半径 R=1/lim|a_{n+1}/a_n|，端点必须单独判敛。',
      '逐项求导与逐项积分不改变收敛半径，可能改变端点。',
      '和函数常通过已知展开式积分或求导回到目标形式。'
    ],
    pitfalls: ['只写开区间，漏掉收敛端点的讨论。'],
    bookRefs: [{ bookId: 'book-math-calculus', chapterId: 'm-ch6', page: 360, confidence: 'approx' }],
    related: ['k-math-013', 'k-math-006'], estMin: 25
  },
  {
    id: 'k-math-015', subject: 'math', chapterId: 'm-ch7', gid: 'MATH-7.1-01',
    title: '一阶微分方程', difficulty: 2, tags: ['可分离', '一阶线性', '伯努利'],
    summary: '可分离变量、齐次、一阶线性与伯努利方程的识别与求解。',
    points: [
      '一阶线性方程用通解公式 y=e^{-∫P}(∫Qe^{∫P}dx+C)。',
      '齐次方程令 u=y/x 化为可分离。',
      '伯努利方程令 z=y^{1-n} 化为一阶线性。'
    ],
    pitfalls: ['求通解后忘记用初值条件确定常数。'],
    bookRefs: [{ bookId: 'book-math-calculus', chapterId: 'm-ch7', page: 385, confidence: 'approx' }],
    related: ['k-math-016', 'k-math-007'], estMin: 20
  },
  {
    id: 'k-math-016', subject: 'math', chapterId: 'm-ch7', gid: 'MATH-7.2-01',
    title: '高阶线性微分方程', difficulty: 3, tags: ['特征方程', '通解', '特解'],
    summary: '二阶常系数齐次与非齐次方程的解结构，特解形式设定。',
    points: [
      '齐次通解由特征根类型决定：实单根、重根、共轭复根。',
      '非齐次特解按自由项形式设定，遇特征根需乘 x^k。',
      '通解 = 齐次通解 + 一个非齐次特解。'
    ],
    pitfalls: ['自由项与特征根重根时，特解未乘足够的 x 因子。'],
    bookRefs: [{ bookId: 'book-math-calculus', chapterId: 'm-ch7', page: 402, confidence: 'approx' }],
    related: ['k-math-015', 'k-math-014'], estMin: 25
  },
  {
    id: 'k-math-017', subject: 'math', chapterId: 'ml-ch1', gid: 'MATH-LA-1.1',
    title: '行列式的性质与计算', difficulty: 2, tags: ['行列式', '秩', '初等变换'],
    summary: '行列式的性质与展开，矩阵秩的定义与初等变换求法。',
    points: [
      '行列式互换两行变号，某行乘 k 行列式乘 k。',
      '秩等于非零子式的最高阶数，也等于行阶梯形的非零行数。',
      '初等行变换不改变秩，但会改变行列式的值。'
    ],
    pitfalls: ['用行变换求秩时误把行列式性质一起套用。'],
    bookRefs: [{ bookId: 'book-math-linear', chapterId: 'ml-ch1', page: 6, confidence: 'approx' }],
    related: ['k-math-018', 'k-math-019'], estMin: 18
  },
  {
    id: 'k-math-018', subject: 'math', chapterId: 'ml-ch3', gid: 'MATH-LA-3.2',
    title: '线性方程组解的结构', difficulty: 3, tags: ['基础解系', '通解', '秩'],
    summary: '齐次与非齐次方程组有解的判定，基础解系与通解写法。',
    points: [
      'Ax=0 的基础解系含 n-r(A) 个线性无关解。',
      '非齐次有解要求 r(A)=r(A|b)，通解为特解加齐次通解。',
      '解空间维数等于未知数个数减秩。'
    ],
    pitfalls: ['非齐次通解漏写齐次部分，或基础解系个数算成 r。'],
    bookRefs: [{ bookId: 'book-math-linear', chapterId: 'ml-ch3', page: 115, confidence: 'approx' }],
    related: ['k-math-017', 'k-math-019'], estMin: 22
  },
  {
    id: 'k-math-019', subject: 'math', chapterId: 'ml-ch4', gid: 'MATH-LA-4.1',
    title: '特征值与相似对角化', difficulty: 3, tags: ['特征值', '对角化', '实对称'],
    summary: '特征多项式、特征向量，可对角化的条件与实对称矩阵性质。',
    points: [
      'n 个互异特征值必可对角化；重根需检查几何重数。',
      '实对称矩阵必可正交对角化，不同特征值的特征向量正交。',
      'A^k 可通过 PΛ^kP^{-1} 快速计算。'
    ],
    pitfalls: ['只看代数重数，忽略几何重数不足导致不可对角化。'],
    bookRefs: [{ bookId: 'book-math-linear', chapterId: 'ml-ch4', page: 140, confidence: 'approx' }],
    related: ['k-math-018', 'k-math-020'], estMin: 25
  },
  {
    id: 'k-math-020', subject: 'math', chapterId: 'mp-ch4', gid: 'MATH-PR-4.1',
    title: '随机变量的数字特征', difficulty: 2, tags: ['期望', '方差', '正态分布'],
    summary: '期望与方差的性质、常见分布的数字特征与正态分布对称性。',
    points: [
      'D(X)=E(X²)-[E(X)]²，线性变换下 D(aX+b)=a²D(X)。',
      'X~N(μ,σ²) 时 P(X>μ)=0.5，标准化后查表。',
      '独立时 E(XY)=E(X)E(Y)，协方差为 0。'
    ],
    pitfalls: ['把 D(X+Y)=D(X)+D(Y) 无条件使用，忽略相关性。'],
    bookRefs: [{ bookId: 'book-math-prob', chapterId: 'mp-ch4', page: 110, confidence: 'approx' }],
    related: ['k-math-013', 'k-math-018'], estMin: 20
  },
  {
    id: 'k-math-021', subject: 'math', chapterId: 'm-ch1-3', gid: 'MATH-1.0-01',
    title: '考研预备知识：初等数学基础', difficulty: 1, tags: ['初等数学', '不等式', '三角公式'],
    summary: '最值不等式、三角公式、指数对数与数列等初等工具，是极限与积分计算的基础。',
    points: [
      '常用不等式：均值不等式 (a+b)/2≥√(ab)、绝对值三角不等式、当 0<x<π/2 时 sin x<x<tan x。',
      '常用三角恒等变换（和差化积、二倍角、降幂公式）与等价无穷小配合使用。',
      '对数换底公式、指数运算法则是化简指数型极限与积分的基础。'
    ],
    pitfalls: ['忽略偶次根号下的取值范围，不等式两边乘负数时忘记变号。'],
    bookRefs: [{ bookId: 'book-math-calculus', chapterId: 'm-ch1-3', page: 1, confidence: 'approx' }],
    related: ['k-math-001', 'k-math-002'], estMin: 12
  },
  {
    id: 'k-math-022', subject: 'math', chapterId: 'm-ch1', gid: 'MATH-1.1-02',
    title: '数列极限与单调有界准则', difficulty: 2, tags: ['数列极限', '单调有界', '夹逼'],
    summary: '数列极限的定义、夹逼准则与单调有界准则，以及递推数列求极限的套路。',
    points: [
      '单调有界准则：单调增有上界（或单调减有下界）的数列必收敛；先证单调有界，再对递推式两边取极限。',
      '夹逼准则常用于 n 项和型极限：放缩出同极限的上下界，或写成积分和再用定积分求极限。',
      '递推数列 x_{n+1}=f(x_n) 求极限时，先解 a=f(a) 得候选值，再结合单调性与初值确定取舍。'
    ],
    pitfalls: ['直接对递推式两边取极限求出候选值，却不验证数列收敛。'],
    bookRefs: [{ bookId: 'book-math-calculus', chapterId: 'm-ch1', page: 12, confidence: 'approx' }],
    related: ['k-math-001', 'k-math-002'], estMin: 18
  },
  {
    id: 'k-math-023', subject: 'math', chapterId: 'm-ch2', gid: 'MATH-2.1-02',
    title: '导数的计算：四则、复合与隐函数', difficulty: 1, tags: ['导数计算', '复合函数', '隐函数'],
    summary: '导数的四则运算法则、复合函数求导、隐函数与参数方程求导以及高阶导数。',
    points: [
      '复合函数链式法则 dy/dx=f\'(u)·u\'(x)，多层复合逐层求导，不漏内层因子。',
      '隐函数求导两边对 x 求导并把 y 看成 x 的函数再解出 y\'；参数方程 dy/dx=(dy/dt)/(dx/dt)。',
      '高阶导数的常用公式、莱布尼茨公式；幂指函数用对数求导法。'
    ],
    pitfalls: ['隐函数求导时漏掉 y\' 项，或对抽象函数 f(u) 忘记乘内层导数。'],
    bookRefs: [{ bookId: 'book-math-calculus', chapterId: 'm-ch2', page: 60, confidence: 'approx' }],
    related: ['k-math-004', 'k-math-024'], estMin: 16
  },
  {
    id: 'k-math-024', subject: 'math', chapterId: 'm-ch2', gid: 'MATH-2.2-03',
    title: '导数的几何应用与函数性态', difficulty: 2, tags: ['单调性', '极值', '渐近线'],
    summary: '切线与法线、单调性与极值、凹凸性与拐点、渐近线等用导数研究函数性态的题型。',
    points: [
      '切线斜率 k=f\'(x0)，法线斜率 −1/k；过曲线上点与过曲线外点的切线问题要注意设切点。',
      '极值判定：一阶导数左右变号，或驻点处二阶导数小于 0（大于 0）；闭区间最值还要与端点值比较。',
      '凹凸性看 f\'\' 的符号；渐近线分水平、铅直与斜渐近线 k=lim f(x)/x 三类。'
    ],
    pitfalls: ['求凹凸区间时漏掉 f\'\'=0 的点，或漏求斜渐近线。'],
    bookRefs: [{ bookId: 'book-math-calculus', chapterId: 'm-ch2', page: 92, confidence: 'approx' }],
    related: ['k-math-004', 'k-math-023'], estMin: 20
  },
  {
    id: 'k-math-025', subject: 'math', chapterId: 'm-ch2', gid: 'MATH-2.2-04',
    title: '微积分在物理与工程中的应用', difficulty: 2, tags: ['物理应用', '变力做功', '相关变化率'],
    summary: '导数与积分在速度、加速度、相关变化率、变力做功、水压力与质心等物理、工程问题中的应用。',
    points: [
      '导数型：速度 v=s\'(t)、加速度 a=s\'\'(t)；相关变化率问题先列几何或体积关系再对 t 求导。',
      '积分型：变力做功 W=∫F(x)dx，抽水做功 ∫ρg·πr²(x)·x dx，水压力 ∫ρg·x·L(x)dx。',
      '物理背景题的积分限由过程起止位置确定，常用微元法先写出典型微元再积分。'
    ],
    pitfalls: ['抽水或压力题未统一坐标系导致高度写反，或漏掉密度与重力加速度的单位换算。'],
    bookRefs: [{ bookId: 'book-math-calculus', chapterId: 'm-ch2', page: 92, confidence: 'approx' }],
    related: ['k-math-024', 'k-math-026'], estMin: 20
  },
  {
    id: 'k-math-026', subject: 'math', chapterId: 'm-ch3', gid: 'MATH-3.2-03',
    title: '定积分的计算', difficulty: 2, tags: ['定积分', '变限积分', '牛顿-莱布尼茨'],
    summary: '定积分的换元与分部、变限积分求导以及利用奇偶性与周期性简化计算。',
    points: [
      '换元时同步更换积分上下限，换元函数在区间上需连续可导；分部积分选取与不定积分类似。',
      '变限积分求导：d/dx ∫[a,x] f(t)dt=f(x)，上下限为函数时再用链式法则。',
      '对称区间上偶倍奇零；周期函数在整数个周期上的积分相等。'
    ],
    pitfalls: ['换元后仍用旧积分限，或对含参变上限积分求导时忽略上限是 x 的函数。'],
    bookRefs: [{ bookId: 'book-math-calculus', chapterId: 'm-ch3', page: 175, confidence: 'approx' }],
    related: ['k-math-007', 'k-math-027', 'k-math-028'], estMin: 18
  },
  {
    id: 'k-math-027', subject: 'math', chapterId: 'm-ch3', gid: 'MATH-3.2-04',
    title: '定积分的几何应用', difficulty: 2, tags: ['几何应用', '面积', '旋转体体积'],
    summary: '用定积分求平面图形面积、旋转体体积、弧长与旋转曲面面积，掌握微元法与区域拆分。',
    points: [
      '面积 S=∫|f(x)−g(x)|dx，先求交点划分上下曲线；参数方程用 ∫y(t)|x\'(t)|dt。',
      '旋转体体积：绕 x 轴 V=π∫[f(x)]²dx；柱壳法 V=2π∫x f(x)dx。',
      '弧长：直角坐标 ∫√(1+y\'²)dx，参数方程 ∫√(x\'²+y\'²)dt，极坐标 ∫√(r²+r\'²)dθ。'
    ],
    pitfalls: ['两曲线交点未找全导致积分区间拆分错误，或柱壳法的半径与高写反。'],
    bookRefs: [{ bookId: 'book-math-calculus', chapterId: 'm-ch3', page: 175, confidence: 'approx' }],
    related: ['k-math-026', 'k-math-028'], estMin: 18
  },
  {
    id: 'k-math-028', subject: 'math', chapterId: 'm-ch3', gid: 'MATH-3.2-05',
    title: '积分等式与积分不等式', difficulty: 3, tags: ['积分不等式', '中值定理', '变限积分'],
    summary: '含积分式的证明题：用积分中值定理、估值与柯西不等式、变限积分构造函数并求导。',
    points: [
      '积分中值定理 ∫[a,b] f(x)dx=f(ξ)(b−a)；变限积分 F(x)=∫[a,x] f(t)dt 是构造辅助函数的关键。',
      '定积分不等式常用：估值 m(b−a)≤∫f(x)dx≤M(b−a)、|∫f|≤∫|f|，以及柯西不等式 (∫fg)²≤∫f²·∫g²。',
      '证明含积分的等式可用换元、分部积分、零点存在定理与积分中值定理结合。'
    ],
    pitfalls: ['被积函数变号时直接套积分中值定理，或构造辅助函数后不检验端点值。'],
    bookRefs: [{ bookId: 'book-math-calculus', chapterId: 'm-ch3', page: 175, confidence: 'approx' }],
    related: ['k-math-005', 'k-math-026'], estMin: 20
  },
  {
    id: 'k-math-029', subject: 'math', chapterId: 'm-ch4', gid: 'MATH-4.2-02',
    title: '多元微分学的几何应用、方向导数与场论', difficulty: 2, tags: ['切平面', '方向导数', '梯度', '旋度'],
    summary: '空间曲线的切线与法平面、曲面的切平面与法线，以及方向导数、梯度、散度与旋度。',
    points: [
      '曲面 F(x,y,z)=0 的法向量为 (Fx,Fy,Fz)，切平面 Fx(x−x0)+Fy(y−y0)+Fz(z−z0)=0；空间曲线用切向量写切线与法平面。',
      '方向导数 ∂f/∂l=∇f·e_l，沿梯度方向最大；梯度 ∇f=(fx,fy,fz)。',
      '散度 div F=∂P/∂x+∂Q/∂y+∂R/∂z，旋度 curl F=∇×F；梯度场无旋。'
    ],
    pitfalls: ['曲面隐式与显式方程的法向量写错，或把方向导数（数）与梯度（向量）混淆。'],
    bookRefs: [{ bookId: 'book-math-calculus', chapterId: 'm-ch4', page: 262, confidence: 'approx' }],
    related: ['k-math-010', 'k-math-011'], estMin: 18
  },
  {
    id: 'k-math-030', subject: 'math', chapterId: 'm-ch5-2', gid: 'MATH-5.2-01',
    title: '三重积分的计算', difficulty: 2, tags: ['三重积分', '柱坐标', '球坐标'],
    summary: '三重积分的直角坐标、柱面坐标、球面坐标计算方法以及投影法与截面法。',
    points: [
      '直角坐标的先一后二（投影法）与先二后一（截面法）；利用奇偶对称或轮换对称可大幅化简。',
      '柱坐标 x=r cosθ, y=r sinθ, z=z，体积元 r dz dr dθ，被积函数含 x²+y²、z² 时常用。',
      '球坐标 x=r sinφ cosθ, y=r sinφ sinθ, z=r cosφ，体积元 r² sinφ dr dφ dθ。'
    ],
    pitfalls: ['球坐标的 r 上下限或 φ 范围（0 到 π）写错，或忽略 z 的对称性。'],
    bookRefs: [{ bookId: 'book-math-calculus', chapterId: 'm-ch5-2', page: 310, confidence: 'approx' }],
    related: ['k-math-012', 'k-math-031'], estMin: 18
  },
  {
    id: 'k-math-031', subject: 'math', chapterId: 'm-ch5-3', gid: 'MATH-5.3-01',
    title: '曲线积分与曲面积分', difficulty: 3, tags: ['格林公式', '高斯公式', '曲线积分'],
    summary: '第一、二类曲线积分与曲面积分的计算，格林公式、高斯公式、斯托克斯公式及路径无关条件。',
    points: [
      '第一类曲线积分 ∫f ds 用参数化代入；第二类 ∫P dx+Q dy 注意方向，闭曲线用格林公式联系二重积分。',
      '曲面积分：第一类 ∫∫f dS，第二类 ∫∫P dydz+Q dzdx+R dxdy；闭合曲面用高斯公式化为三重积分。',
      '平面曲线积分与路径无关等价于 ∂Q/∂x=∂P/∂y（单连通区域）；用补线、挖洞处理非闭合曲线与奇点。'
    ],
    pitfalls: ['闭曲线方向取反使格林公式差一个负号，或补面时忘记减去所补面的积分。'],
    bookRefs: [{ bookId: 'book-math-calculus', chapterId: 'm-ch5-3', page: 318, confidence: 'approx' }],
    related: ['k-math-012', 'k-math-030'], estMin: 30
  },
  {
    id: 'k-math-032', subject: 'math', chapterId: 'm-ch7', gid: 'MATH-7.3-01',
    title: '微分方程综合应用与可降阶方程', difficulty: 2, tags: ['可降阶', '欧拉方程', '微分方程应用'],
    summary: '可降阶的高阶方程、欧拉方程、积分方程转化与几何物理应用类微分方程建模。',
    points: [
      '可降阶：y^(n)=f(x) 逐次积分；缺 y 型令 y\'=p(x)；缺 x 型令 y\'=p(y) 且 y\'\'=p·dp/dy。',
      '欧拉方程 x^n y^(n)+…：当 x>0 时令 x=e^t 化为常系数线性方程求解。',
      '应用题先按几何或物理条件列方程，含变上限积分的积分方程先求导化为微分方程。'
    ],
    pitfalls: ['缺 x 型降阶时忘记 y\'\'=p·dp/dy，或积分方程求导后遗漏原式给出的初始条件。'],
    bookRefs: [{ bookId: 'book-math-calculus', chapterId: 'm-ch7', page: 398, confidence: 'approx' }],
    related: ['k-math-015', 'k-math-016'], estMin: 22
  },
  {
    id: 'k-math-033', subject: 'math', chapterId: 'm-ch6-3', gid: 'MATH-6.3-01',
    title: '傅里叶级数', difficulty: 2, tags: ['傅里叶级数', '狄利克雷', '和函数'],
    summary: '周期函数的傅里叶级数展开、狄利克雷收敛定理与和函数在间断点与端点的取值。',
    points: [
      '傅里叶系数 a_n=(1/π)∫[-π,π]f(x)cos nx dx，b_n=(1/π)∫f(x)sin nx dx；周期 2l 时做相应变换。',
      '狄利克雷定理：连续点处和函数等于 f(x)，第一类间断点处等于左右极限的平均值，端点处等于两端极限的平均值。',
      '奇函数展开为正弦级数，偶函数展开为余弦级数；正弦或余弦级数可由半个周期上的延拓得到。'
    ],
    pitfalls: ['求 x=±π 或间断点处的和函数时直接代入 f(x) 而漏掉平均值。'],
    bookRefs: [{ bookId: 'book-math-calculus', chapterId: 'm-ch6-3', page: 375, confidence: 'approx' }],
    related: ['k-math-013', 'k-math-014'], estMin: 12
  },
  {
    id: 'k-math-034', subject: 'math', chapterId: 'ml-ch2-1', gid: 'MATH-LA-2.1-03',
    title: '矩阵运算与逆矩阵', difficulty: 1, tags: ['矩阵', '伴随矩阵', '逆矩阵'],
    summary: '矩阵的乘法与转置、逆矩阵的存在条件与求法、伴随矩阵以及分块矩阵。',
    points: [
      '一般 AB≠BA，但 (AB)^T=B^T A^T、(AB)^{-1}=B^{-1}A^{-1}、|AB|=|A||B|。',
      'A* 满足 AA*=A*A=|A|E；当 |A|≠0 时 A^{-1}=A*/|A|，常考 |A*|=|A|^{n−1}。',
      '初等变换求逆 (A|E) 经行变换化为 (E|A^{-1})；r(A*) 在 r(A)=n、n−1、小于 n−1 时分别为 n、1、0。'
    ],
    pitfalls: ['套用实数交换律而写 AB=BA，或把 (A+B)^{-1} 误写成 A^{-1}+B^{-1}。'],
    bookRefs: [{ bookId: 'book-math-linear', chapterId: 'ml-ch2-1', page: 30, confidence: 'approx' }],
    related: ['k-math-017', 'k-math-035'], estMin: 16
  },
  {
    id: 'k-math-035', subject: 'math', chapterId: 'ml-ch2-2', gid: 'MATH-LA-2.2-01',
    title: '矩阵的秩', difficulty: 2, tags: ['矩阵的秩', '等价标准形', '秩不等式'],
    summary: '矩阵的秩（最高阶非零子式或行阶梯形非零行数）、初等变换求秩及常见秩不等式。',
    points: [
      '初等变换不改变矩阵的秩；行阶梯形中非零行的个数就是 r(A)。',
      '常用结论：r(A)=r(A^T)=r(A^T A)，r(AB)≤min{r(A),r(B)}，r(A+B)≤r(A)+r(B)。',
      '若 A 为 m×n、B 为 n×s，则 r(A)+r(B)−n≤r(AB)；r(A)=n（列满秩）时 AX=0 只有零解。'
    ],
    pitfalls: ['忘记 r(A*)=1 只在 r(A)=n−1 时成立，或把乘积的秩直接相加。'],
    bookRefs: [{ bookId: 'book-math-linear', chapterId: 'ml-ch2-2', page: 60, confidence: 'approx' }],
    related: ['k-math-017', 'k-math-036'], estMin: 14
  },
  {
    id: 'k-math-036', subject: 'math', chapterId: 'ml-ch3-1', gid: 'MATH-LA-3.1-02',
    title: '向量组的线性相关性', difficulty: 2, tags: ['线性相关', '极大无关组', '向量空间'],
    summary: '向量的线性表示、线性相关性的判定、极大线性无关组与向量组等价。',
    points: [
      '向量组线性相关等价于对应齐次方程有非零解，等价于向量组的秩小于向量个数。',
      'n 个 n 维向量线性相关等价于它们排成的方阵行列式为 0；线性无关组添加分量后仍无关。',
      '极大无关组所含向量个数等于向量组的秩；求极大无关组时把向量按列排成矩阵做行简化，主元列对应原向量。'
    ],
    pitfalls: ['把向量按行排成矩阵做初等变换判相关，或判断秩时忘记向量个数与维数的关系。'],
    bookRefs: [{ bookId: 'book-math-linear', chapterId: 'ml-ch3-1', page: 85, confidence: 'approx' }],
    related: ['k-math-018', 'k-math-035'], estMin: 18
  },
  {
    id: 'k-math-037', subject: 'math', chapterId: 'ml-ch4-2', gid: 'MATH-LA-4.2-02',
    title: '二次型与正定矩阵', difficulty: 2, tags: ['二次型', '正定', '合同变换'],
    summary: '二次型的矩阵表示、正交变换法与配方法化标准形、惯性定理与正定性判定。',
    points: [
      '二次型 f=x^T Ax（A 取对称矩阵）；正交变换 x=Qy 化为 λ1y1²+…+λnyn²，系数为特征值。',
      '配方法化标准形；合同变换保持秩与正、负惯性指数不变。',
      '正定判定：全部特征值大于 0，等价于全部顺序主子式大于 0，等价于与单位矩阵合同；A^T A 正定等价于 A 列满秩。'
    ],
    pitfalls: ['写二次型矩阵时把交叉项系数忘记除以 2，或判定正定时只检查部分主子式。'],
    bookRefs: [{ bookId: 'book-math-linear', chapterId: 'ml-ch4-2', page: 165, confidence: 'approx' }],
    related: ['k-math-019', 'k-math-036'], estMin: 20
  },
  {
    id: 'k-math-038', subject: 'math', chapterId: 'mp-ch1', gid: 'MATH-PR-1.1-02',
    title: '随机事件与概率', difficulty: 1, tags: ['条件概率', '全概率', '贝叶斯'],
    summary: '事件关系与运算、概率加法与乘法公式、全概率公式与贝叶斯公式、独立性与伯努利概型。',
    points: [
      'P(A∪B)=P(A)+P(B)−P(AB)；条件概率 P(B|A)=P(AB)/P(A)，乘法公式逐级展开。',
      '全概率公式由完备事件组分解，贝叶斯公式由结果反推原因；先设事件再套公式。',
      '独立等价于 P(AB)=P(A)P(B)；n 重伯努利试验中恰好成功 k 次的概率为 C(n,k)p^k(1−p)^{n−k}。'
    ],
    pitfalls: ['把互斥与独立混为一谈，或分不清「至少一个」与「恰有一个」。'],
    bookRefs: [{ bookId: 'book-math-prob', chapterId: 'mp-ch1', page: 1, confidence: 'approx' }],
    related: ['k-math-020', 'k-math-039'], estMin: 14
  },
  {
    id: 'k-math-039', subject: 'math', chapterId: 'mp-ch2', gid: 'MATH-PR-2.1-02',
    title: '一维随机变量及其分布', difficulty: 2, tags: ['分布函数', '概率密度', '常见分布'],
    summary: '分布函数的性质、离散型分布律与连续型概率密度、常见分布及随机变量函数的分布。',
    points: [
      '分布函数 F(x)=P(X≤x) 单调不减、右连续，F(−∞)=0、F(+∞)=1；连续型时 F\'(x)=f(x)。',
      '常见分布：二项、泊松、均匀、指数（无记忆性）、正态（标准化）。',
      'Y=g(X) 的分布：连续型先用分布函数法 FY(y)=P(g(X)≤y) 再求导；g 单调时可用公式法。'
    ],
    pitfalls: ['把概率密度值当作概率值，或正态标准化时忘记除以标准差。'],
    bookRefs: [{ bookId: 'book-math-prob', chapterId: 'mp-ch2', page: 35, confidence: 'approx' }],
    related: ['k-math-038', 'k-math-040'], estMin: 16
  },
  {
    id: 'k-math-040', subject: 'math', chapterId: 'mp-ch3', gid: 'MATH-PR-3.1-02',
    title: '多维随机变量及其分布', difficulty: 2, tags: ['联合分布', '边缘分布', '独立性'],
    summary: '二维随机变量的联合分布、边缘分布、条件分布与独立性，常见二维分布及卷积公式。',
    points: [
      '联合分布函数求边缘：FX(x)=F(x,+∞)；连续型边缘密度对另一个变量积分，先画区域再定限。',
      '独立性等价于联合分布等于边缘分布的乘积（对任意 x,y 成立）；条件密度 fX|Y(x|y)=f(x,y)/fY(y)。',
      '独立正态变量可加；最大值与最小值的分布 Fmax=F1·F2；和的密度用卷积公式 fZ(z)=∫fX(x)fY(z−x)dx。'
    ],
    pitfalls: ['求边缘密度时积分限写成固定区间而忽略区域依赖，或把「不相关」当成「独立」。'],
    bookRefs: [{ bookId: 'book-math-prob', chapterId: 'mp-ch3', page: 75, confidence: 'approx' }],
    related: ['k-math-039', 'k-math-020'], estMin: 20
  },
  {
    id: 'k-math-041', subject: 'math', chapterId: 'mp-ch5-1', gid: 'MATH-PR-5.1-03',
    title: '大数定律与中心极限定理', difficulty: 2, tags: ['大数定律', '中心极限定理', '切比雪夫'],
    summary: '切比雪夫、辛钦大数定律与列维-林德伯格、棣莫弗-拉普拉斯中心极限定理及其应用。',
    points: [
      '切比雪夫大数定律：相互独立、方差有界时样本均值依概率收敛到期望；辛钦大数定律：独立同分布且期望存在即可。',
      '中心极限定理：独立同分布且期望、方差存在时，ΣXi 近似服从 N(nμ, nσ²)。',
      '应用：求独立同分布和的近似概率，标准化后查 Φ 表；二项分布做正态近似时可加连续性校正。'
    ],
    pitfalls: ['标准化时忘记减均值再除标准差，或混淆大数定律与切比雪夫不等式的使用条件。'],
    bookRefs: [{ bookId: 'book-math-prob', chapterId: 'mp-ch5-1', page: 150, confidence: 'approx' }],
    related: ['k-math-020', 'k-math-042'], estMin: 12
  },
  {
    id: 'k-math-042', subject: 'math', chapterId: 'mp-ch5-2', gid: 'MATH-PR-5.2-01',
    title: '统计量与抽样分布', difficulty: 2, tags: ['χ²分布', 't分布', 'F分布'],
    summary: '总体与样本、统计量、样本均值与样本方差，三大抽样分布（χ²、t、F）及正态总体下的抽样分布。',
    points: [
      '样本均值 X̄ 与样本方差 S²=1/(n−1)·Σ(Xi−X̄)²，且 E(X̄)=μ、E(S²)=σ²。',
      '(n−1)S²/σ² 近似服从 χ²(n−1)；当总体方差未知时 (X̄−μ)/(S/√n) 服从 t(n−1)；两样本方差比构造 F 分布。',
      'χ² 分布独立时具有可加性（自由度相加）；t 分布与 F 分布的分位数有对称关系 t_{1−α}(n)=−t_α(n)、F_{1−α}(n1,n2)=1/F_α(n2,n1)。'
    ],
    pitfalls: ['样本方差分母误写成 n，或总体方差已知时仍用 t 分布。'],
    bookRefs: [{ bookId: 'book-math-prob', chapterId: 'mp-ch5-2', page: 190, confidence: 'approx' }],
    related: ['k-math-041', 'k-math-043'], estMin: 14
  },
  {
    id: 'k-math-043', subject: 'math', chapterId: 'mp-ch5-3', gid: 'MATH-PR-5.3-01',
    title: '参数估计与假设检验', difficulty: 2, tags: ['点估计', '极大似然', '置信区间', '假设检验'],
    summary: '矩估计与最大似然估计、无偏性与有效性、置信区间及假设检验的两类错误。',
    points: [
      '矩估计用样本矩替换总体矩解参数；最大似然估计写似然函数取对数求导令其为 0。',
      '无偏性 E(θ̂)=θ；有效性比较方差；相合性要求依概率收敛；X̄ 是 μ 的无偏估计，S² 是 σ² 的无偏估计。',
      '置信区间由枢轴量分布（u、t、χ²）构造；假设检验先设 H0，选统计量，按显著性水平确定拒绝域。'
    ],
    pitfalls: ['求最大似然估计时忽略参数定义域导致似然函数单调取边界，或假设检验单侧与双侧的拒绝域写反。'],
    bookRefs: [{ bookId: 'book-math-prob', chapterId: 'mp-ch5-3', page: 205, confidence: 'approx' }],
    related: ['k-math-042', 'k-math-020'], estMin: 22
  }
]
