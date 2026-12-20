# 第2讲 一维随机变量及其分布

> 本讲已对照原书扫描件逐页校对，公式改用 LaTeX 重排；原书插图以文字图注保留。

## 基础知识结构

- 一维随机变量
  - 概念
  - 分布函数
    - 概念
    - 性质
    - 应用——求概率
- 一维离散型随机变量
  - 分布律
  - 性质
  - 应用——求概率
    - 0—1 分布
    - 二项分布
    - 泊松分布
    - 几何分布
    - 超几何分布
  - 五大分布
- 一维连续型随机变量
  - 概率密度
  - 性质
  - 应用——求概率
    - 均匀分布
    - 指数分布
    - 正态分布
  - 三大分布
- 一维随机变量函数的分布
  - 离散型→离散型
  - 连续型→连续型（或混合型）

## 基础内容精讲

### 一、随机变量及其分布函数的概念、性质及应用

#### 1. 随机变量的概念

对 $y=y(x)$ 而言，$x$ 是确定性变量，$y$ 是确定性函数值．

对 $X=X(\omega)$ 而言，$X$ 是不确定性变量．（具有可能性，例如投篮是否投中．）

随机变量就是"其值会随机而定"的变量．设随机试验 $E$ 的样本空间为 $\Omega=\{\omega\}$，如果对每一个 $\omega\in\Omega$，都有唯一的实数 $X(\omega)$ 与之对应，并且对任意实数 $x$，$\{\omega\mid X(\omega)\leqslant x,\omega\in\Omega\}$ 是随机事件，则称定义在 $\Omega$ 上的实值单值函数 $X(\omega)$ 为随机变量，简记为随机变量 $X$．一般用大写字母 $X,Y,Z,\cdots$ 或希腊字母 $\xi,\eta,\zeta,\cdots$ 来表示随机变量．

> 图：样本空间 $\Omega$ 中的样本点 $\omega$ 经映射 $X(\omega)$ 落到实数轴上的点 $X$．

> **注**（1）随机事件是从静态的观点来研究随机现象，而随机变量则是一种动态的观点，如高等数学中常量与变量的区别．
>
> （2）随机变量的实质是"实值单值函数"，这个定义不同于高等数学中函数的定义（其"定义域"一般是实数集），它的"定义域"不一定是实数集，这点需要考生注意．

#### 2. 分布函数的概念及性质

> （当 $x$ 从 $-\infty$ 到 $+\infty$ 取遍所有实数时，$\{X\leqslant x\}$ 就相应从不可能事件 $\varnothing$ 取到必然事件 $\Omega$，即分布函数完整地描述了随机变量的概率规律．）

（1）概念．

设 $X$ 是随机变量，$x$ 是任意实数，称函数 $F(x)=P\{X\leqslant x\}(x\in\mathbf{R})$ 为随机变量 $X$ 的分布函数，或称 $X$ 服从 $F(x)$ 分布，记为 $X\sim F(x)$．

> （如掷骰子，$\Omega=\{\omega_1,\omega_2,\cdots,\omega_6\}$，分布函数 $F(x)$ 图像如图所示．）

（2）性质．

① $F(x)$ 是 $x$ 的单调不减函数，即对任意实数 $x_1<x_2$，有 $F(x_1)\leqslant F(x_2)$；

② $F(x)$ 是 $x$ 的右连续函数，即对任意 $x_0\in\mathbf{R}$，有 $\lim\limits_{x\to x_0}F(x)=F(x_0+0)=F(x_0)$；

> 图：离散型随机变量分布函数阶梯图，横轴 $x$ 上标 1, 2，纵轴 $F(x)$ 上标 $0,\frac16,\frac13,1$，阶梯自左向右上升，右连续．

③ $F(-\infty)=\lim\limits_{x\to-\infty}F(x)=0$，$F(+\infty)=\lim\limits_{x\to+\infty}F(x)=1$．

> （分布函数是事件的概率，由此知 $0\leqslant F(x)\leqslant1$，即 $F(x)$ 是有界函数．）

> **注** 满足以上三条性质的函数 $F(x)$ 必是某个随机变量 $X$ 的分布函数，所以，这三条性质也是判断函数 $F(x)$ 是否为某一随机变量 $X$ 的分布函数的充要条件．

#### 3. 分布函数的应用——求概率

$$P\{X\leqslant a\}=F(a);$$

$$P\{X<a\}=F(a-0);$$

$$P\{X=a\}=F(a)-F(a-0);$$

$$P\{a<X<b\}=F(b-0)-F(a);$$

$$P\{a\leqslant X<b\}=F(b-0)-F(a-0);$$

$$P\{a<X\leqslant b\}=F(b)-F(a);$$

$$P\{a\leqslant X\leqslant b\}=F(b)-F(a-0).$$

> （★★★ $F(x)=P\{X\leqslant x\},\ x\in(-\infty,+\infty)$，针对离散型：$F(a)=P\{X\leqslant a\}=P\{X<a\}+P\{X=a\}$，$F(a-0)$，$F(a)-F(a-0)$．）

> 图：数轴上点 $O$、$a$，函数曲线在 $a$ 处取值示意．

**例 2.1** 设随机变量 $X$ 的分布函数为

$$X\sim F(x)=\begin{cases}a+be^{-x},&x>0,\\0,&x\leqslant0.\end{cases}$$

求常数 $a,b$ 及概率 $P\{|X|<2\}$．

**分析** $F(x)$ 中含有 2 个未知参数，依据分布函数的性质建立两个独立方程解之．

**解** 由分布函数的性质，有

$$F(+\infty)=\lim_{x\to+\infty}F(x)=\lim_{x\to+\infty}(a+be^{-x})=1,$$

得 $a=1$．又 $F(x)$ 在 $x=0$ 处右连续，有

$$\lim_{x\to0^+}F(x)=\lim_{x\to0^+}(a+be^{-x})=a+b=0,$$

得 $b=-1$．所以

$$F(x)=\begin{cases}1-e^{-x},&x>0,\\0,&x\leqslant0,\end{cases}$$

从而有

$$P\{|X|<2\}=P\{-2<X<2\}=F(2-0)-F(-2)=1-e^{-2}-0=1-e^{-2}.$$

> （满足：①单调不减；②右连续；③极限性质．）

### 二、常见的两类随机变量——离散型随机变量和连续型随机变量

#### 1. 离散型随机变量及其概率分布

如果随机变量 $X$ 只可能取有限个或可列无限个值 $x_1,x_2,\cdots$，则称 $X$ 为离散型随机变量，称

$$P\{X=x_i\}=p_i,\ i=1,2,\cdots$$

为 $X$ 的分布列、分布律或概率分布，记为 $X\sim p_i$，概率分布常常用表格形式或矩阵形式表示，即

$$\begin{array}{c|ccc}
X&x_1&x_2&\cdots\\\hline
P&p_1&p_2&\cdots
\end{array}\quad\text{或}\quad X\sim\begin{pmatrix}x_1&x_2&\cdots\\p_1&p_2&\cdots\end{pmatrix}.$$

> （如掷骰子，$X$ 的概率分布为 $X\sim\begin{pmatrix}1&2&3&4&5&6\\\frac16&\frac16&\frac16&\frac16&\frac16&\frac16\end{pmatrix}$．）

数列 $\{p_i\}(i=1,2,\cdots)$ 是离散型随机变量的概率分布的充要条件：$p_i\geqslant0(i=1,2,\cdots)$，且 $\sum\limits_i p_i=1$．

设离散型随机变量 $X$ 的概率分布为 $P\{X=x_i\}=p_i,\ i=1,2,\cdots$，则 $X$ 的分布函数

$$F(x)=P\{X\leqslant x\}=\sum_{x_i\leqslant x}P\{X=x_i\},$$

$$P\{X=x_i\}=P\{X\leqslant x_i\}-P\{X<x_i\}=F(x_i)-F(x_i-0),$$

并且对实数轴上的任一集合 $B$，有

$$P\{X\in B\}=\sum_{x_i\in B}P\{X=x_i\},$$

特别地，

$$P\{a<X\leqslant b\}=P\{X\leqslant b\}-P\{X\leqslant a\}=F(b)-F(a).$$

#### 2. 连续型随机变量及其概率密度

如果随机变量 $X$ 的分布函数可以表示为

$$F(x)=\int_{-\infty}^{x}f(t)\mathrm{d}t\ (x\in\mathbf{R}),$$

其中 $f(x)$ 是非负可积函数，则称 $X$ 为连续型随机变量，称 $f(x)$ 为 $X$ 的概率密度函数，简称概率密度，记为 $X\sim f(x)$．

> 图：曲线 $f(t)$ 下区间 $(-\infty,x]$ 上的曲边梯形面积，以细竖条分割示意．

> **对比** 离散型随机变量 $X\sim p_i$，$F(x)=P\{X\leqslant x\}=\sum\limits_{x_i\leqslant x}p_i$；连续型随机变量 $X\sim f(x)$，$F(x)=P\{X\leqslant x\}=\int_{-\infty}^{x}f(t)\mathrm{d}t$．

$f(x)$ 为某一随机变量 $X$ 的概率密度的充分必要条件：$f(x)\geqslant0$，且 $\int_{-\infty}^{+\infty}f(x)\mathrm{d}x=1$（由此可知，在保证非负的条件下，改变 $f(x)$ 有限个点的值，$f(x)$ 仍然是概率密度）．

> （一个点的值改变，不会改变面积．）

设 $X$ 为连续型随机变量，$X\sim f(x)$，则对任意实数 $c$，有 $P\{X=c\}=0$；对实数轴上任一集合 $B$，有

$$P\{X\in B\}=\int_B f(x)\mathrm{d}x,$$

特别地，

$$P\{a<X<b\}=P\{a\leqslant X<b\}=P\{a<X\leqslant b\}=P\{a\leqslant X\leqslant b\}=\int_a^b f(x)\mathrm{d}x=F(b)-F(a).$$

> **注**（1）"概率密度"这个名词的由来可解释如下：取定一个点 $x$，则按分布函数的定义，事件 $\{x<X\leqslant x+h\}(h>0$，为常数$)$ 的概率应为 $F(x+h)-F(x)$．所以，比值 $[F(x+h)-F(x)]/h$ 可以解释为在点 $x$ 附近长为 $h$ 的区间 $(x,x+h]$ 内，单位长所占的概率．令 $h\to0$，则这个比值的极限，即 $F'(x)=f(x)$，也就是在点 $x$ 处（无穷小区间内）单位长的概率．或者说，它反映了概率在点 $x$ 处的"密集程度"．设想一条极细的无穷长的金属杆，总质量为 1，概率密度相当于杆上各点的质量密度．
>
> （2）$P\{a<X<b\}=\int_a^b f(x)\mathrm{d}x$ 意味着 $X$ 落入某一区间的概率等于该区间上概率密度曲线之下的曲边梯形的面积．应用概率的这种几何意义，常常有助于问题的分析与求解．
>
> （3）设 $X\sim f(x)$，则 $X$ 的分布函数 $F(x)$ 是 $x$ 的连续函数，在 $f(x)$ 的连续点 $x_0$ 处有 $F'(x_0)=f(x_0)$．如果 $F(x)$ 是连续函数，除有限个点外，$F'(x)$ 存在且连续，则 $X$ 为连续型随机变量，且 $f(x)=F'(x)$（在 $F'(x)$ 不存在的地方可以令 $f(x)=0$ 或取其他值）．

**例 2.2** 设 $F_1(x),F_2(x)$ 是随机变量的分布函数，$f_1(x),f_2(x)$ 是相应的概率密度，则（　）．

(A) $F_1(x)+F_2(x)$ 是分布函数　　　　(B) $F_1(x)\cdot F_2(x)$ 是分布函数

(C) $f_1(x)+f_2(x)$ 是概率密度　　　　(D) $f_1(x)\cdot f_2(x)$ 是概率密度

**分析**

$$F(x)\text{ 是分布函数}\Longleftrightarrow\begin{cases}
① F(x)\text{ 单调不减},\\
② F(x_0+0)=F(x_0),\\
③ \begin{cases}F(+\infty)=1,\\F(-\infty)=0.\end{cases}
\end{cases}$$

$$f(x)\text{ 是概率密度}\Longleftrightarrow\begin{cases}
① f(x)\geqslant0,\\
② \int_{-\infty}^{+\infty}f(x)\mathrm{d}x=1.
\end{cases}$$

**解** 应选 (B)．

根据连续型随机变量分布函数和概率密度的性质，有

$$F_1(+\infty)+F_2(+\infty)=2,\ \int_{-\infty}^{+\infty}[f_1(x)+f_2(x)]\mathrm{d}x=2,$$

$$\int_{-\infty}^{+\infty}f_1(x)f_2(x)\mathrm{d}x\neq\int_{-\infty}^{+\infty}f_1(x)\mathrm{d}x\int_{-\infty}^{+\infty}f_2(x)\mathrm{d}x=1,$$

应排除选项 (A)，(C)，(D)，故选择 (B)．事实上，由于 $F_1(x)\cdot F_2(x)$ 是单调不减的右连续函数，且

$$F_1(-\infty)\cdot F_2(-\infty)=0,\ F_1(+\infty)\cdot F_2(+\infty)=1,$$

可直接判断选项 (B) 正确．

> **注** 判断 $\sqrt{f_1(x)f_2(x)}$ 是不是概率密度．易知 $\frac{f_1(x)+f_2(x)}{2}\geqslant\sqrt{f_1(x)f_2(x)}$，$f_1(x)\neq f_2(x)$，故
>
> $$1>\int_{-\infty}^{+\infty}\sqrt{f_1(x)f_2(x)}\mathrm{d}x,$$
>
> 不满足归一性，所以 $\sqrt{f_1(x)f_2(x)}$ 不是概率密度．

**例 2.3** 已知随机变量 $X$ 的概率分布为

$$\begin{array}{c|ccc}
X&1&2&3\\\hline
P\{X=k\}&\theta^2&2\theta(1-\theta)&(1-\theta)^2
\end{array}$$

且 $P\{X\geqslant2\}=\frac34$，求未知参数 $\theta$ 及 $X$ 的分布函数 $F(x)$．

**分析** 此题若利用归一性，$\theta^2+2\theta(1-\theta)+(1-\theta)^2=1$，发现解不出 $\theta$．

**解** 由 $P\{X\geqslant2\}=P\{X=2\}+P\{X=3\}=2\theta(1-\theta)+(1-\theta)^2=1-\theta^2=\frac34$，解得 $\theta=\pm\frac12$．

又 $P\{X=2\}=2\theta(1-\theta)\geqslant0$，故取 $\theta=\frac12$，从而得 $X$ 的概率分布为（利用概率不能为负值）

$$\begin{array}{c|ccc}
X&1&2&3\\\hline
P\{X=k\}&\frac14&\frac12&\frac14
\end{array}$$

$X$ 的分布函数

$$F(x)=P\{X\leqslant x\}=\sum_{i\leqslant x}P\{X=i\}=\begin{cases}
0,&x<1,\\
\frac14,&1\leqslant x<2,\\
\frac34,&2\leqslant x<3,\\
1,&x\geqslant3.
\end{cases}$$

> 图：离散型分布函数阶梯图，横轴 $x$ 上标 1, 2, 3，纵轴 $F(x)$ 上标 $\frac14,\frac34,1$，阶梯自左向右上升，右连续．

**例 2.4** 已知 $X$ 的分布函数为 $F(x)$，概率密度为 $f(x)$．当 $x\leqslant0$ 时，$f(x)$ 连续，且 $f(x)=F(x)$，若 $F(0)=1$，则 $f(x)=$______．

**解** 应填 $\begin{cases}e^x,&x\leqslant0,\\0,&x>0.\end{cases}$

由于 $F(x)$ 是单调不减的函数，且 $F(0)=1$，故对任意的 $x>0$，均有 $F(x)=1$．又当 $x\leqslant0$ 时，$f(x)$ 连续，故 $f(x)=F'(x)$．已知 $f(x)=F(x)$，由微分方程 $F'(x)=F(x)$ 及 $F(0)=1$，解得 $F(x)=e^x(x\leqslant0)$，从而得

$$F(x)=\begin{cases}e^x,&x<0,\\1,&x\geqslant0,\end{cases}\qquad f(x)=\begin{cases}e^x,&x\leqslant0,\\0,&x>0.\end{cases}$$

> 图：$x<0$ 时曲线 $e^x$，$x\geqslant0$ 时 $F(x)=1$ 的水平直线，阴影为 $e^x$ 与 $x$ 轴之间的区域．

> **注** 当分布函数是不连续的分段函数时，为保证其右连续性，自变量 $x$ 的分段小区间除第一个区间之外，其余都应是左闭右开的，即等号跟着大于号．（连续情况下等号跟谁都可以．）

**例 2.5** 已知随机变量 $X$ 的概率密度为

$$f(x)=\begin{cases}2\left(1-\frac1{x^2}\right),&1\leqslant x\leqslant2,\\0,&\text{其他}.\end{cases}$$

求 $X$ 的分布函数 $F(x)$．

**解** 当 $x<1$ 时，

$$F(x)=\int_{-\infty}^{x}f(t)\mathrm{d}t=\int_{-\infty}^{x}0\mathrm{d}t=0;$$

当 $1\leqslant x<2$ 时，

$$F(x)=\int_{-\infty}^{x}f(t)\mathrm{d}t=\int_1^x2\left(1-\frac1{t^2}\right)\mathrm{d}t=2\left(t+\frac1t\right)\Big|_1^x=2\left(x+\frac1x\right)-4=2\left(x+\frac1x-2\right);$$

当 $x\geqslant2$ 时，

$$F(x)=\int_{-\infty}^{x}f(t)\mathrm{d}t=\int_1^22\left(1-\frac1{t^2}\right)\mathrm{d}t=2\left(t+\frac1t\right)\Big|_1^2=2\times\frac12=1.$$

故

$$F(x)=\begin{cases}
0,&x<1,\\
2\left(x+\frac1x-2\right),&1\leqslant x<2,\\
1,&x\geqslant2.
\end{cases}$$

### 三、常见的随机变量分布类型

#### 1. 离散型

（1）0—1 分布 $B(1,p)(\mathrm{Ber}-E_1)$．

> （只有 0 与 1 两个点，0—1 分布是二项分布的一种特殊情况．）

如果 $X$ 的概率分布为 $X\sim\begin{pmatrix}1&0\\p&1-p\end{pmatrix}$，即 $P\{X=1\}=p,\ P\{X=0\}=1-p$，则称 $X$ 服从参数为 $p$ 的 0—1 分布，记为 $X\sim B(1,p)\ (0<p<1)$．

> （伯努利计数变量——发生计 1，不发生计 0．）

（2）二项分布 $B(n,p)(\mathrm{Ber}-E_n)$．

> （$n$ 重伯努利试验中事件 $A$ 发生的次数，其中 $p=P(A)$．）

如果 $X$ 的概率分布为 $P\{X=k\}=C_n^kp^k(1-p)^{n-k}(k=0,1,\cdots,n;\ 0<p<1)$，则称 $X$ 服从参数为 $(n,p)$ 的二项分布，记为 $X\sim B(n,p)$．

> 举例：投篮投中打√，投不中打×，$X=k$ 即表示有 $k$ 个√，$n-k$ 个×．
>
> 则 $X\sim B(n,p)$，$P\{X=k\}=C_n^kp^k(1-p)^{n-k},\ k=0,1,\cdots,n$．
>
> 若 $n=1$，则 $X_i\sim B(1,p),\ i=1,2,\cdots,n,\ X=X_1+X_2+\cdots+X_n$（随机变量的分解）．

（3）泊松分布 $P(\lambda)$．

> （稀有事件发生概率；单位时间源源不断的质点来流的个数，也常用于描述稀有事件发生的次数；$\lambda$ 表示来流强度，$EX=\lambda$，期望代表随机变量取值的中心水平，可以理解为强度；定义 $k$ 为非负整数．）

如果 $X$ 的概率分布为

$$P\{X=k\}=\frac{\lambda^k}{k!}e^{-\lambda}\ (k=0,1,\cdots;\ \lambda>0),$$

则称 $X$ 服从参数为 $\lambda$ 的泊松分布，记为 $X\sim P(\lambda)$．

> **注** 泊松定理 若 $X\sim B(n,p)$，当 $n$ 很大，$p$ 很小，$\lambda=np$ 适中时，二项分布可用泊松分布近似表示，即
>
> $$C_n^kp^k(1-p)^{n-k}\approx\frac{\lambda^k}{k!}e^{-\lambda}.$$
>
> （例如，$C_{100}^1\left(\frac1{500}\right)^1\left(1-\frac1{500}\right)^{99}\approx\frac{\left(\frac15\right)^1}{1!}e^{-\frac15}=\frac15e^{-\frac15}$．）
>
> 一般地，当 $n\geqslant20,\ p\leqslant0.05$ 时，用泊松近似公式逼近二项分布效果比较好，特别当 $n\geqslant100,\ np\leqslant10$ 时，逼近效果更佳．
>
> 此处《全国硕士研究生招生考试数学考试大纲》的要求是"会用泊松分布近似表示二项分布"，考生应予以重视．

(4) 几何分布 $G(p)(\mathrm{Ber}-E_\infty)$．

（旁注：参数只有 $p$，首中即停止。）

（旁注：$n$ 重伯努利试验中，事件 $A$ 首次出现即停止时的试验次数，其中 $p=P(A)$。）

如果 $X$ 的概率分布为

$$P\{X=k\}=(1-p)^{k-1}p\ (k=1,2,\cdots;\ 0<p<1),$$

（旁注：记投篮投中为 $\surd$，投不中为 $\times$，即 $\times\cdots\cdots\times\surd$，前 $k-1$ 次未投中，第 $k$ 次投中。）

则称 $X$ 服从参数为 $p$ 的几何分布，记为 $X\sim G(p)$．（旁注：离散型等待分布：守株待兔。）

(5) 超几何分布 $H(n,N,M)$．（旁注：见注。）

如果 $X$ 的概率分布为 $P\{X=k\}=\dfrac{\mathrm{C}_M^k\mathrm{C}_{N-M}^{n-k}}{\mathrm{C}_N^n}\ (\max\{0,n-N+M\}\le k\le\min\{M,n\};\ M,N,n$ 为正整数且 $M\le N,\ n\le N,\ k$ 为整数$)$，则称 $X$ 服从参数为 $(n,N,M)$ 的超几何分布，记为 $X\sim H(n,N,M)$．

> **注**（旁注：古典概型。）设由 $N$ 个产品组成的总体，其中含有 $M$ 个不合格品．若从中随机不放回地抽取 $n$ 个，则其中含有不合格品的个数 $X$ 是一个离散型随机变量．假如 $n\le M$，则 $X$ 可能取 $0,1,\cdots,n$；若 $n>M$，则 $X$ 可能取 $0,1,\cdots,M$．由古典概型概率公式容易算得
>
> $$P\{X=k\}=\frac{\mathrm{C}_M^k\mathrm{C}_{N-M}^{n-k}}{\mathrm{C}_N^n},$$
>
> 其中 $\max\{0,n-N+M\}\le k\le\min\{M,n\}$；$M,N,n$ 为正整数且 $M\le N,\ n\le N,\ k$ 为整数．
>
> 这个分布就是超几何分布，它含有三个参数 $N$，$M$ 和 $n$，记为 $H(n,N,M)$．
>
> 当 $n\ll N$（即抽取个数 $n$ 远远小于产品总数 $N$）时，每次抽取后，总体中的不合格品率 $p=\dfrac{M}{N}$ 改变甚微，这时不放回抽样可近似看作放回抽样，超几何分布可用二项分布近似．

#### 2. 连续型

(1) 均匀分布 $U(a,b)$．

如果随机变量 $X$ 的概率密度和分布函数（见图 2-1，图 2-2）分别为

$$f(x)=\begin{cases}\dfrac{1}{b-a},&a<x<b,\\0,&\text{其他},\end{cases}\quad F(x)=\begin{cases}0,&x<a,\\\dfrac{x-a}{b-a},&a\le x<b,\\1,&x\ge b,\end{cases}$$

（旁注：$F(x)=\displaystyle\int_{-\infty}^{x}f(t)\mathrm{d}t$，面积的思想。）

则称 $X$ 在区间 $(a,b)$ 上服从均匀分布，记为 $X\sim U(a,b)$．

> 图 2-1：均匀分布概率密度 $f(x)$ 在 $[a,b]$ 上为高度 $\dfrac{1}{b-a}$ 的水平线，其余区间为 $0$．
>
> 图 2-2：均匀分布分布函数 $F(x)$ 在 $[a,b]$ 上为从 $0$ 上升到 $1$ 的直线，$x<a$ 时为 $0$，$x\ge b$ 时为 $1$．

> **注** 区间 $(a,b)$ 可以是闭区间 $[a,b]$，记为 $X\sim U[a,b]$；几何概型是均匀分布的实际背景，几何概型可以用均匀分布函数计算概率．对于连续型随机变量，取一点的概率是测不到的．

(2) 指数分布 $E(\lambda)$．（旁注：连续型等待分布。）

如果 $X$ 的概率密度和分布函数（见图 2-3，图 2-4）分别为

$$f(x)=\begin{cases}\lambda e^{-\lambda x},&x>0,\\0,&\text{其他},\end{cases}\quad F(x)=\begin{cases}1-e^{-\lambda x},&x\ge0,\\0,&x<0,\end{cases}\ (\lambda>0),$$

则称 $X$ 服从参数为 $\lambda$ 的指数分布，记为 $X\sim E(\lambda)$．

（旁注：$\lambda$ 叫失效频率，后面会知道 $EX=\dfrac{1}{\lambda}$。）

（旁注：记 $\{N_t,\ t\ge0\}$，$N_t$——质点来流的个数．泊松分布中 $\lambda$ 表示单位时间质点来流的强度，所以 $t$ 时间内质点来流的强度为 $\lambda t$．令 $T$ 表示等待时间（第一个质点出现），则 $T\sim F(t)=P\{T\le t\}=1-P\{T>t\}$，由 $\{N_t,\ t\ge0\}$ 知 $[0,t]$ 时，
$$P\{T>t\}=P\{N_t=0\}=e^{-\lambda t},$$
故 $T\sim F(t)=P\{T<t\}=1-P\{T>t\}$
$$=\begin{cases}1-e^{-\lambda t},&t>0,\\0,&t<0.\end{cases}$$）

> 图 2-3：指数分布概率密度 $f(x)$ 从纵轴截距 $\lambda$ 起单调衰减的曲线．
>
> 图 2-4：指数分布分布函数 $F(x)$ 从原点起单调上升、趋近于 $1$ 的曲线．

> **注** 当 $t>0,\ s>0$ 时，$P\{X\ge t+s\mid X\ge t\}=P\{X\ge s\}$ 称为指数分布的无记忆性 (Memoryless Property)．

(3) 正态分布 $N(\mu,\sigma^2)$．

（旁注：这是由于 $\lambda$ 是常数，失效频率不变，也即研究对象（如元件、产品等）被视为理想状态，无任何损耗．）

如果 $X$ 的概率密度为

$$f(x)=\frac{1}{\sqrt{2\pi}\sigma}e^{-\frac{1}{2}\left(\frac{x-\mu}{\sigma}\right)^2}\quad(-\infty<x<+\infty),$$

其中 $-\infty<\mu<+\infty,\ \sigma>0$，则称 $X$ 服从参数为 $(\mu,\sigma^2)$ 的正态分布或称 $X$ 为正态变量，记为 $X\sim N(\mu,\sigma^2)$．此时 $f(x)$ 的图形关于直线 $x=\mu$ 对称，即 $f(\mu-x)=f(\mu+x)$，并在 $x=\mu$ 处有唯一最大值 $f(\mu)=\dfrac{1}{\sqrt{2\pi}\sigma}$．如图 2-5 所示．

> 图 2-5：正态分布概率密度曲线，对称轴 $x=\mu$，峰值 $\dfrac{1}{\sqrt{2\pi}\sigma}$，并标注 $\mu-\sigma$、$\mu+\sigma$．

称 $\mu=0,\ \sigma=1$ 时的正态分布 $N(0,1)$ 为标准正态分布，通常记标准正态分布的概率密度为 $\varphi(x)=\dfrac{1}{\sqrt{2\pi}}e^{-\frac{1}{2}x^2}$，分布函数为 $\Phi(x)=\dfrac{1}{\sqrt{2\pi}}\displaystyle\int_{-\infty}^{x}e^{-\frac{t^2}{2}}\mathrm{d}t$．显然 $\varphi(x)$ 为偶函数，则

$$\Phi(0)=\frac{1}{2},\ \Phi(-x)=1-\Phi(x).$$

如图 2-6 所示．

> 图 2-6：标准正态分布概率密度 $\varphi(x)$，关于纵轴对称，标注横坐标 $\pm1$．

若 $X\sim N(0,1)$，$P\{X>u_\alpha\}=\alpha$，则称 $u_\alpha$ 为标准正态分布的上侧 $\alpha$ 分位数（上 $\alpha$ 分位点）．

如果 $X\sim N(\mu,\sigma^2)$，则（旁注：为了查表方便，所以将正态分布标准化。）

$$F(x)=P\{X\le x\}=\Phi\left(\frac{x-\mu}{\sigma}\right),$$

$$F(\mu-x)+F(\mu+x)=1,$$

$$P\{a<X<b\}=\Phi\left(\frac{b-\mu}{\sigma}\right)-\Phi\left(\frac{a-\mu}{\sigma}\right),$$

（旁注：$P\left\{\dfrac{a-\mu}{\sigma}<\dfrac{x-\mu}{\sigma}<\dfrac{b-\mu}{\sigma}\right\}$．）

$$aX+b\sim N(a\mu+b,\ a^2\sigma^2)\ (a\ne0).$$

**例 2.6** 通过某交叉路口的汽车流可以看作服从泊松分布．已知在 1 分钟内有汽车通过的概率为 0.7，则 1 分钟内最多有 1 辆汽车通过的概率为（ ）．

(A) $0.7(1-\ln 0.7)$　　(B) $0.3(1-\ln 0.7)$　　(C) $0.3(1-\ln 0.3)$　　(D) $0.7(1-\ln 0.3)$

**解** 应选 (C)．

1 分钟内通过路口的汽车数量 $X$ 服从参数为 $\lambda$ 的泊松分布．由已知，

$$P\{X\ge1\}=1-\frac{\lambda^0}{0!}e^{-\lambda}=0.7,$$

（旁注：首先求出参数 $\lambda$，再根据具体问题分析。）

得 $\lambda=-\ln 0.3$，于是

$$P\{X\le1\}=\frac{\lambda^0}{0!}e^{-\lambda}+\frac{\lambda^1}{1!}e^{-\lambda}=e^{\ln0.3}(1-\ln0.3)=0.3(1-\ln0.3),$$

故选择 (C)．

**例 2.7** 设随机变量 $X$ 的概率密度为 $f(x)=\begin{cases}2^{-x}\ln2,&x>0,\\0,&\text{其他},\end{cases}$ 对 $X$ 进行独立重复的观测，直到第 2 个大于 3 的观测值出现时停止，记 $Y$ 为观测次数．求 $Y$ 的概率分布．

（旁注：首中停止。）

**分析** $2^{-x}\ln2=e^{-x\ln2}\cdot\ln2$．先求大于 3 的概率．

**解** 记 $p$ 为“观测值大于 3”的概率，则 $p=P\{X>3\}=\displaystyle\int_3^{+\infty}2^{-x}\ln2\,\mathrm{d}x=\frac{1}{8}$．

依题意，$Y$ 为离散型随机变量，而且取值为 $2,3,\cdots$，则 $Y$ 的概率分布为

$$P\{Y=k\}=\mathrm{C}_{k-1}^1 p(1-p)^{k-2}\cdot p=\mathrm{C}_{k-1}^1 p^2(1-p)^{k-2}=(k-1)\left(\frac{1}{8}\right)^2\left(\frac{7}{8}\right)^{k-2},\ k=2,3,\cdots.$$

> **注** $k$ 只能从 2 开始．$\times\cdots\cdots\times\surd\cdots\cdots\times\surd$，前 $k-1$ 次包含一个 $\surd$，第 $k$ 次出现第 2 个 $\surd$（下标为 $k-1$）．

**例 2.8** 已知 $X\sim U(a,b)(a>0)$，且 $P\{0<X<3\}=\dfrac{1}{4}$，$P\{X>4\}=\dfrac{1}{2}$，求 $X$ 的概率密度及 $P\{1<X<5\}$．

**解** 如图 2-7 所示，$X\sim U(a,b)$．

由 $P\{X>4\}=\dfrac{1}{2}$，且 $P\left\{X>\dfrac{a+b}{2}\right\}=\dfrac{1}{2}$，得 $\dfrac{a+b}{2}=4$，即 $a+b=8$．

由于 $P\{3<X<4\}=1-P\{X\ge4\}-P\{X\le3\}=1-P\{X>4\}-P\{0<X<3\}=1-\dfrac{1}{2}-\dfrac{1}{4}=\dfrac{1}{4}$，又 $P\{3<X<4\}=\dfrac{4-3}{b-a}$，故 $\dfrac{4-3}{b-a}=\dfrac{1}{4}$，得 $b-a=4$．

（旁注：$a,b$ 值的另一种解法：因为只在 $(a,b)$ 内取值且 $P\{0<X<3\}$ 不为 $0$，所以 $3$ 只能大于 $a$，$4$ 同理只能小于 $b$，则有）

$$\begin{cases}P\{0<X<3\}=P\{a<X<3\}=\frac{1}{4},\\ P\{X>4\}=P\{4<X<b\}=\frac{1}{2},\end{cases}\quad\text{即}\quad\begin{cases}\dfrac{3-a}{b-a}=\frac{1}{4},\text{①}\\ \dfrac{b-4}{b-a}=\frac{1}{2},\text{②}\end{cases}$$

（旁注：①与②联立，解得 $a=2$，$b=6$。）

联立得 $\begin{cases}a+b=8,\\ b-a=4,\end{cases}$ 解得 $\begin{cases}a=2,\\ b=6.\end{cases}$

所以 $X$ 的概率密度为

$$f(x)=\begin{cases}\dfrac{1}{4},&2<x<6,\\0,&\text{其他}.\end{cases}$$

于是

$$P\{1<X<5\}=P\{2<X<5\}=\frac{5-2}{6-2}=\frac{3}{4}.$$

> 图 2-7：均匀分布区间示意，$(0,a)$ 与 $(b,+\infty)$ 内无取值，$(a,3)$ 段概率 $\dfrac{1}{4}$，$(4,b)$ 段概率 $\dfrac{1}{2}$．

**例 2.9** 某元件的工作寿命 $X$（小时）服从参数为 $\lambda(\lambda>0)$ 的指数分布．

(1) 求该元件正常工作 $t$ 小时的概率；

（旁注：正常工作 $t$ 小时，即工作寿命肯定大于 $t$ 小时．）

(2) 已知该元件已正常工作 10 小时，求在此基础上再工作 10 小时的概率 $(\lambda=0.01)$．

**解** 由题意 $X\sim F(x)=\begin{cases}1-e^{-\lambda x},&x\ge0,\\0,&\text{其他}.\end{cases}$

(1) $P\{X>t\}=1-P\{X\le t\}=1-F(t)=1-(1-e^{-\lambda t})=e^{-\lambda t}$．

(2)

$$P\{X>20\mid X>10\}=\frac{P\{X>20,\ X>10\}}{P\{X>10\}}$$

$$=\frac{P\{X>20\}}{P\{X>10\}}=\frac{e^{-0.01\times20}}{e^{-0.01\times10}}=e^{-0.1},$$

（旁注：由无记忆性，上式 $=P\{X>10\}$．）

> **注** 本题第 (2) 问的结果，$P\{X>20\mid X>10\}=P\{X>10\}$，即元件正常工作 10 小时的概率与在这之前的工作状态无关，说明指数分布具有无记忆性．

**例 2.10** 设 $X\sim N(2,\sigma^2)$，且 $P\{2<X<4\}=0.3$，则 $P\{X<0\}=$ ______．

**解** 应填 0.2．

（旁注：把正态分布进行标准化处理：）

已知 $X\sim N(2,\sigma^2)$，故

$$P\{2<X<4\}=P\left\{\frac{2-2}{\sigma}<\frac{x-2}{\sigma}<\frac{4-2}{\sigma}\right\}$$

$$P\{2<X<4\}=\Phi\left(\frac{4-2}{\sigma}\right)-\Phi\left(\frac{2-2}{\sigma}\right)=\Phi\left(\frac{2}{\sigma}\right)-0.5=0.3,\ \Phi\left(\frac{2}{\sigma}\right)=0.8,$$

所以 $P\{X<0\}=\Phi\left(\frac{0-2}{\sigma}\right)=1-\Phi\left(\frac{2}{\sigma}\right)=0.2$．

> **注** 结合图 2-8，本题应用面积求解更为直观、简便．
>
> 已知 $P\{2<X<4\}=0.3$，故（旁注：也可利用对称性解题。）
>
> $$P\{X<0\}=0.5-0.3=0.2.$$

> 图 2-8：正态密度曲线，对称轴 $x=2$，$(2,4)$ 段阴影概率 $0.3$，其对称左侧阴影对应 $P\{X<0\}$．

**例 2.11** 设随机变量 $X$ 服从正态分布 $N(\mu,\sigma^2)$，则随着 $\sigma$ 的增大，$P\{|X-\mu|<1\}$（ ）．

(A) 单调增加　　(B) 单调减少　　(C) 保持不变　　(D) 先增后减

**解** 应选 (B)．（旁注：只要不是标准正态分布，就往标准正态上想：$\dfrac{X-\mu}{\sigma}\sim N(0,1)$．）

讨论 $P\{|X-\mu|<1\}$ 的单调性应在将其标准化之后进行．由 $P\{|X-\mu|<1\}=P\left\{\left|\dfrac{X-\mu}{\sigma}\right|<\dfrac{1}{\sigma}\right\}=$

$$2\Phi\left(\frac{1}{\sigma}\right)-1,$$

又 $\Phi(u)$ 为单调增加函数，$u=\dfrac{1}{\sigma}$ 为单调减少函数，则随着 $\sigma$ 的增大，$\Phi\left(\dfrac{1}{\sigma}\right)$ 单调减少，从而知，随着 $\sigma$ 的增大，$P\{|X-\mu|<1\}$ 单调减少，故选择 (B)．

**例 2.12** 设随机变量 $X$ 服从正态分布 $N(0,1)$，对给定的 $\alpha(0<\alpha<1)$，数 $u_\alpha$ 满足 $P\{X>u_\alpha\}=\alpha$，若 $P\{|X|<x\}=\alpha$，则 $x$ 等于（ ）．

(A) $u_{\frac{\alpha}{2}}$　　(B) $u_{1-\frac{\alpha}{2}}$　　(C) $u_{\frac{1-\alpha}{2}}$　　(D) $u_{1-\alpha}$

**解** 应选 (C)．

如图 2-9 所示，从几何直观看，条件中给出的 $u_\alpha$ 即为上侧 $\alpha$ 分位数．类比可得 $P\left\{|X|<u_{\frac{1-\alpha}{2}}\right\}=\alpha$，故选择 (C)．

> 图 2-9：标准正态分布上侧 $\alpha$ 分位数示意：(a) 右侧尾部面积为 $\alpha$，临界值 $u_\alpha$；(b) 左右两侧尾部面积各为 $\dfrac{1-\alpha}{2}$，临界值 $u_{\frac{1-\alpha}{2}}$．

**例 2.13** 设随机变量 $X$ 满足不等式 $1\le X\le4$，且 $P\{X=1\}=\dfrac{1}{4}$，$P\{X=4\}=\dfrac{1}{3}$，当 $X$ 在区间 $(1,4)$ 时，$X$ 服从均匀分布．求 $X$ 的分布函数．

（旁注：离散型的。）

**分析** $X$ 的分布是混合型的，则用定义法求分布函数．

（旁注：连续型的；条件分布。）

**解** 当 $x<1$ 时，$F(x)=P\{X\le x\}=0$；

当 $x=1$ 时，$F(x)=P\{X\le x\}=\dfrac{1}{4}$；

当 $1<x<4$ 时，（旁注：分布函数 $F(x)=P\{X\le x\}$，且 $x$ 需取遍 $-\infty$ 到 $+\infty$。）

$$F(x)=P\{X\le1\}+P\{1<X\le x\},$$

其中

$$P\{1<X\le x\}=P\{1<X\le x,\ \Omega\}=P\{1<X\le x,\ 1<X<4\}+P\{1<X\le x,\ \overline{1<X<4}\}$$

$$=P\{1<X\le x\mid1<X<4\}P\{1<X<4\}+P\{1<X\le x\mid\overline{1<X<4}\}P\{\overline{1<X<4}\}$$

$$=\frac{x-1}{4-1}\cdot\frac{5}{12}+0=\frac{5(x-1)}{36},$$

（旁注：注意到 $X$ 只在 $[1,4]$ 取值，所以 $X$ 在 $(1,4)$ 内的概率即为 $X$ 在 $[1,4]$ 的概率减去两个端点．）

（旁注：$P\{1<X<4\}=1-P\{X=1\}-P\{X=4\}=1-\dfrac{7}{12}=\dfrac{5}{12}$．）

故

$$F(x)=\frac{1}{4}+\frac{5(x-1)}{36}=\frac{1}{9}+\frac{5}{36}x;$$

当 $x\ge4$ 时，$F(x)=1$．

从而得 $X$ 的分布函数为

$$F(x)=\begin{cases}0,&x<1,\\ \dfrac{1}{9}+\dfrac{5}{36}x,&1\le x<4,\\ 1,&x\ge4.\end{cases}$$

> 图 2-10：例 2.13 混合型随机变量分布函数的折线—阶梯图：$x=1$ 处实心点纵坐标 $\dfrac{1}{4}$（跳跃值 $\dfrac{1}{4}$），$x=4$ 处开圈纵坐标 $\dfrac{2}{3}$、实心点纵坐标 $1$（跳跃值 $\dfrac{1}{3}$），横坐标端点为 $1$、$4$．

> **注** (1) 将 $\{1<X\le x\}$ 写成 $\{1<X\le x,\ \Omega\}$，然后作全集分解，是解决本题的关键．
>
> (2) 由图可知，$X$ 既不是离散型随机变量，也不是连续型随机变量，称为混合型随机变量．
>
> (3) 还可知，当 $1<x<4$ 时，记 $A=\{1<X<4\}$，则
>
> $$f(x)=f(x\mid A)P(A)+f(x\mid\overline A)P(\overline A)=\frac{1}{3}\times\frac{5}{12}+0\times\frac{7}{12}=\frac{5}{36}.$$
>
> （旁注：对立事件，所以概率为 $0$。）
>
> 或在 $1<x<4$ 时，$f(x)=F'(x)=\dfrac{5}{36}$．

### 四、一维随机变量函数的分布

#### 1. 概念

设 $X$ 为随机变量，函数 $y=g(x)$，则以随机变量 $X$ 作为自变量的函数 $Y=g(X)$ 也是随机变量，称为随机变量 $X$ 的函数．例如：$Y=aX^2+bX+c,\ Y=|X-a|,\ Y=\begin{cases}X,&X\le1,\\1,&X>1,\end{cases}$ 等等．

**示例** 设随机变量 $X\sim\begin{pmatrix}1&2&5\\ \frac{1}{2}&\frac{1}{3}&\frac{1}{6}\end{pmatrix}$，令 $Y=10\,000X+8$，则 $Y\sim\begin{pmatrix}10\,008&20\,008&50\,008\\ \frac{1}{2}&\frac{1}{3}&\frac{1}{6}\end{pmatrix}$．

#### 2. 随机变量函数的分布

(1) 离散型→离散型．

设 $X$ 为离散型随机变量，其概率分布为 $P\{X=x_i\}=p_i(i=1,2,\cdots)$，则 $X$ 的函数 $Y=g(X)$ 也是离散型随机变量，其概率分布为 $P\{Y=g(x_i)\}=p_i(i=1,2,\cdots)$，即

$$Y\sim\begin{pmatrix}g(x_1)&g(x_2)&\cdots\\ p_1&p_2&\cdots\end{pmatrix}.$$

如果有若干个 $g(x_i)$ 值相同，则合并诸项为一项 $g(x_k)$，并将相应概率相加作为 $Y$ 取 $g(x_k)$ 值的概率．

**示例** 设随机变量 $X\sim\begin{pmatrix}-1&0&1\\ \frac{1}{3}&\frac{1}{3}&\frac{1}{3}\end{pmatrix}$，令 $Y=X^2$，则 $Y\sim\begin{pmatrix}0&1\\ \frac{1}{3}&\frac{2}{3}\end{pmatrix}$．

（2）连续型→连续型（或混合型）．

> 注意下标的书写，说明是谁的分布函数．

设 $X$ 为连续型随机变量，其分布函数、概率密度分别为 $F_X(x)$ 与 $f_X(x)$，随机变量 $Y=g(X)$ 是 $X$ 的函数，则 $Y$ 的分布函数或概率密度可用下面两种方法求得．

**① 分布函数法（定义法）．**（最可靠）

> 此不等式的几何意义：曲线 $Y=g(X)$ 在直线 $Y=y$ 下方，由此可通过作图得出 $X$ 的取值范围，在 $Y=g(X)$ 是非单调函数时，一般比解析法方便．

直接由定义求 $Y$ 的分布函数

$$F_Y(y)=P\{Y\le y\}=P\{g(X)\le y\}=\int_{g(x)\le y} f_X(x)\mathrm{d}x,$$

> 反解出 $X$ 即可．

如果 $F_Y(y)$ 连续，且除有限个点外，$F_Y'(y)$ 存在且连续，则 $Y$ 的概率密度 $f_Y(y)=F_Y'(y)$．

**② 公式法．**

根据上面的分布函数法，若 $y=g(x)$ 在 $(a,b)$ 上是关于 $x$ 的严格单调可导函数，则存在 $x=h(y)$ 是 $y=g(x)$ 在 $(a,b)$ 上的可导反函数．

若 $y=g(x)$ 严格单调增加，则 $x=h(y)$ 也严格单调增加，即 $h'(y)>0$，且

$$F_Y(y)=P\{Y\le y\}=P\{g(X)\le y\}=P\{X\le h(y)\}=\int_{-\infty}^{h(y)} f_X(x)\mathrm{d}x,$$

故 $f_Y(y)=F_Y'(y)=f_X[h(y)]\cdot h'(y)$．

若 $y=g(x)$ 严格单调减少，则 $x=h(y)$ 也严格单调减少，即 $h'(y)<0$，且

$$F_Y(y)=P\{Y\le y\}=P\{g(X)\le y\}=P\{X\ge h(y)\}=\int_{h(y)}^{+\infty} f_X(x)\mathrm{d}x,$$

故 $f_Y(y)=F_Y'(y)=-f_X[h(y)]\cdot h'(y)=f_X[h(y)]\cdot[-h'(y)]$．

综上，

$$f_Y(y)=\begin{cases}f_X[h(y)]\cdot|h'(y)|,&\alpha<y<\beta,\\0,&\text{其他},\end{cases}$$

> 图：区间 $(a,b)$ 内曲线 $y=g(x)$，标注端点 $a,b$ 与值域上下界 $\alpha,\beta$．

其中 $\alpha=\min\left\{\lim_{x\to a^+}g(x),\lim_{x\to b^-}g(x)\right\}$，$\beta=\max\left\{\lim_{x\to a^+}g(x),\lim_{x\to b^-}g(x)\right\}$．

**例 2.14** 设随机变量 $X$ 的分布律为

$$P\{X=-1\}=\frac14,\ P\{X=0\}=\frac12,\ P\{X=1\}=\frac14,$$

求 $Y=X^2$ 的分布．

**分析** 离散型随机变量的函数仍属于离散型随机变量范畴，求解其分布问题仍然按照计算离散型随机变量分布的三个步骤进行．

**解** 注意到 $Y$ 的可能取值为 $0$，$1$，于是有

$$P\{Y=0\}=P\{X^2=0\}=P\{X=0\}=\frac12,$$

$$P\{Y=1\}=P\{X^2=1\}=P\{X=\pm1\}$$

$$=P\{X=1\}+P\{X=-1\}=\frac14+\frac14=\frac12,$$

或

$$P\{Y=1\}=1-P\{Y=0\}=\frac12,$$

即有

$$Y\sim\begin{pmatrix}0&1\\ \frac12&\frac12\end{pmatrix}.$$

**例 2.15** ★★★ 设随机变量 $X$ 的分布函数 $F_X(x)$ 是严格单调增加函数，其反函数 $F_X^{-1}(y)$ 存在，$Y=F_X(X)$．证明：$Y$ 服从区间 $(0,1)$ 上的均匀分布．

**证** $Y=F_X(X)$ 是在区间 $(0,1)$ 上取值的随机变量，故

当 $y<0$ 时，$F_Y(y)=0$；

当 $y\ge1$ 时，$F_Y(y)=1$；

当 $0\le y<1$ 时，

$$F_Y(y)=P\{Y\le y\}=P\{F_X(X)\le y\}=P\{X\le F_X^{-1}(y)\}=F_X[F_X^{-1}(y)]=y.$$

综上所述，$Y=F_X(X)$ 的分布函数为

$$F_Y(y)=\begin{cases}0,&y<0,\\y,&0\le y<1,\\1,&y\ge1,\end{cases}$$

> 注意到分布函数处处右连续．

这是在区间 $(0,1)$ 上的均匀分布函数，所以 $Y\sim U(0,1)$．

> **注** （1）题设条件中的“$F_X(x)$ 严格单调增加”是充分条件，事实上只需要 $F_X(x)$ 在 $X$ 的正概率密度区间上严格单调增加即可．
>
> （2）本题是一个重要结论，即在满足 $F_X(x)$ 在 $X$ 的正概率密度区间上严格单调增加时，若 $X\sim F_X(x)$，则 $Y=F_X(X)\sim U(0,1)$．这一结论考研中常用．

**例 2.16** 在区间 $(0,2)$ 上随机取一点，将该区间分成两段，较短一段的长度记为 $X$，较长一段的长度记为 $Y$．令 $Z=\frac{Y}{X}$．

（1）求 $X$ 的概率密度；

（2）求 $Z$ 的概率密度．

> 用已知来表示未知．

**解** （1）设随机取的点的坐标记为 $V$，则 $V\sim U(0,2)$，$X=\min\{V,2-V\}$，$X$ 的分布函数记为 $F_X(x)$．由于 $P\{0\le X\le1\}=1$，故

> 图：区间 $[0,2]$ 上一点 $V$，两段长度分别为 $V$ 与 $2-V$；$V$ 为已知，$Y=2-X$ 为未知．

当 $x<0$ 时，$F_X(x)=0$；

当 $x\ge1$ 时，$F_X(x)=1$；

当 $0\le x<1$ 时，

$$F_X(x)=P\{X\le x\}$$

$$=P\{\min\{V,2-V\}\le x\}$$

$$=1-P\{\min\{V,2-V\}>x\}$$

> 边际批注：$V>x$ 且 $2-V>x\Rightarrow x<V<2-x$；数轴标注 $0,x,2-x,2$．

$$=1-P\{x<V<2-x\}$$

$$=1-\frac{(2-x)-x}{2}=x.\quad \frac{2-2x}{2}=1-x$$

所以 $X$ 的分布函数为 $F_X(x)=\begin{cases}0,&x<0,\\x,&0\le x<1,\\1,&x\ge1.\end{cases}$

故 $X$ 的概率密度为 $f_X(x)=\begin{cases}1,&0<x<1,\\0,&\text{其他}.\end{cases}$

> 能用一元表示就不要用多元．

（2）由条件知，$Z=\frac{Y}{X}=\frac{2-X}{X}$．由于函数 $z=\frac{2-x}{x}$ 在 $(0,1)$ 内严格单调减少且可导，反函数为 $x=\frac{2}{1+z}$，且 $\frac{\mathrm{d}x}{\mathrm{d}z}=-\frac{2}{(1+z)^2}$，故 $Z$ 的概率密度为

$$f_Z(z)=\begin{cases}f_X\left(\frac{2}{1+z}\right)\left|-\frac{2}{(1+z)^2}\right|,&z>1,\\0,&\text{其他},\end{cases}$$

> 边际批注：$z(0)\to\infty,\ z(1)=1$．

$$=\begin{cases}\frac{2}{(1+z)^2},&z>1,\\0,&\text{其他}.\end{cases}$$

**例 2.17** 设随机变量 $X$ 的概率密度为 $f_X(x)=\begin{cases}\frac12,&-1<x<0,\\\frac14,&0\le x<2,\\0,&\text{其他}.\end{cases}$ 令 $Y=X^2$，求 $Y$ 的概率密度 $f_Y(y)$．

**分析** 利用定义来做．

$$Y\sim F_Y(y)=P\{Y\le y\}=P\{X^2\le y\},$$

$$F_Y(y)=\begin{cases}0,&y<0,\\P\{-\sqrt{y}\le X\le\sqrt{y}\},&0\le y<1,\\P\{-1\le X\le\sqrt{y}\},&1\le y<4,\\1,&y\ge4.\end{cases}$$

> 图：抛物线 $Y=X^2$，横坐标范围 $-1\le X\le2$，纵坐标范围 $0\le Y\le4$．

**解** $Y$ 的分布函数为 $F_Y(y)=P\{Y\le y\}=P\{X^2\le y\}$．

① 当 $y<0$ 时，$F_Y(y)=0$；

② 当 $0\le y<1$ 时，

$$F_Y(y)=P\{-\sqrt{y}\le X\le\sqrt{y}\}=P\{-\sqrt{y}\le X<0\}+P\{0\le X\le\sqrt{y}\}$$

$$=\frac12\sqrt{y}+\frac14\sqrt{y}=\frac34\sqrt{y};$$

> 边际批注：$\int_{-\sqrt{y}}^0\frac12\mathrm{d}x+\int_0^{\sqrt{y}}\frac14\mathrm{d}x$．

③ 当 $1\le y<4$ 时，

$$F_Y(y)=P\{-1\le X<0\}+P\{0\le X\le\sqrt{y}\}=\frac12+\frac14\sqrt{y};$$

> 边际批注：$\int_{-1}^0\frac12\mathrm{d}x+\int_0^{\sqrt{y}}\frac14\mathrm{d}x$．

④ 当 $y\ge4$ 时，$F_Y(y)=1$．

所以 $Y$ 的分布函数为

$$F_Y(y)=\begin{cases}0,&y<0,\\ \frac34\sqrt{y},&0\le y<1,\\ \frac12+\frac{\sqrt{y}}4,&1\le y<4,\\1,&y\ge4.\end{cases}$$

> 图：四种情形下抛物线 $Y=X^2$ 与水平直线 $Y=y$ 的位置关系：① $y<0$；② $0\le y<1$；③ $1\le y<4$；④ $y\ge4$．

故 $Y$ 的概率密度为

$$f_Y(y)=\begin{cases}\frac{3}{8\sqrt{y}},&0<y<1,\\ \frac{1}{8\sqrt{y}},&1<y<4,\\0,&\text{其他}.\end{cases}$$

### 五、综合题举例

**例 2.18** 投保人的损失事件发生时，保险公司的赔付额 $Y$ 与投保人的损失额 $X$ 的关系为

$$Y=\begin{cases}0,&X\le100,\\ X-100,&X>100.\end{cases}$$

设损失事件发生时，投保人的损失额 $X$ 的概率密度为

$$f(x)=\begin{cases}\frac{2\times100^2}{(100+x)^3},&x>0,\\0,&x\le0.\end{cases}$$

（1）求 $P\{Y>0\}$ 及 $EY$；

（2）这种损失事件在一年内发生的次数记为 $N$，保险公司在一年内就这种损失事件产生的理赔次数记为 $M$．假设 $N$ 服从参数为 8 的泊松分布，在 $N=n(n\ge1)$ 的条件下，$M$ 服从二项分布 $B(n,p)$，其中 $p=P\{Y>0\}$，求 $M$ 的概率分布．

**解** （1）$P\{Y>0\}=P\{X-100>0\}=P\{X>100\}=\int_{100}^{+\infty}\frac{2\times100^2}{(100+x)^3}\mathrm{d}x=\frac14.$

$$EY=\int_{100}^{+\infty}(x-100)\frac{2\times100^2}{(100+x)^3}\mathrm{d}x=50.$$

（2）由题知，$N\sim P(8)$，$P\{M=m\mid N=n\}=\mathrm{C}_n^m\left(\frac14\right)^m\left(\frac34\right)^{n-m}$，由乘法公式可得

$$P\{M=m,N=n\}=P\{N=n\}P\{M=m\mid N=n\}$$

$$=\frac{8^n}{n!}\mathrm{e}^{-8}\cdot\mathrm{C}_n^m\left(\frac14\right)^m\left(\frac34\right)^{n-m},$$

其中 $m=0,1,\cdots,n;n=1,2,\cdots$．

故 $M$ 的概率分布为

$$P\{M=m\}=\sum_{n=m}^{\infty}P\{M=m,N=n\}=\sum_{n=m}^{\infty}\frac{8^n}{n!}\mathrm{e}^{-8}\cdot\mathrm{C}_n^m\left(\frac14\right)^m\left(\frac34\right)^{n-m}$$

$$=\sum_{n=m}^{\infty}\frac{8^n}{n!}\mathrm{e}^{-8}\cdot\frac{n!}{m!(n-m)!}\left(\frac14\right)^m\left(\frac34\right)^{n-m}$$

$$=\left(\frac14\right)^m\mathrm{e}^{-8}\frac{8^m}{m!}\sum_{n=m}^{\infty}\frac{8^{n-m}}{(n-m)!}\left(\frac34\right)^{n-m}$$

$$=\left(\frac14\right)^m\mathrm{e}^{-8}\frac{8^m}{m!}\sum_{n=m}^{\infty}\frac{6^{n-m}}{(n-m)!}=\frac{2^m}{m!}\mathrm{e}^{-8}\cdot\mathrm{e}^6=\frac{2^m}{m!}\mathrm{e}^{-2},$$

即 $P\{M=m\}=\frac{2^m}{m!}\mathrm{e}^{-2},m=0,1,2,\cdots$，即 $M\sim P(2)$．

> **注** 本题第（2）问在 2001 年考研真题中出现过其中一部分，如下．
>
> 设某班车起点站上车人数 $X$ 服从参数为 $\lambda(\lambda>0)$ 的泊松分布，每位乘客在中途下车的概率为 $p(0<p<1)$，且中途下车与否相互独立．以 $Y$ 表示在中途下车的人数，求：
>
> （1）在发车时有 $n$ 个乘客的条件下，中途有 $m$ 人下车的概率；
>
> （2）二维随机变量 $(X,Y)$ 的概率分布．
>
> **解** （1）$P\{Y=m\mid X=n\}=\mathrm{C}_n^m p^m(1-p)^{n-m},0\le m\le n,n=0,1,2,\cdots$．
>
> （2）$P\{X=n,Y=m\}=P\{Y=m\mid X=n\}P\{X=n\}$
>
> $$=\mathrm{C}_n^m p^m(1-p)^{n-m}\cdot\frac{\mathrm{e}^{-\lambda}}{n!}\lambda^n,0\le m\le n,n=0,1,2,\cdots.$$

### 基础习题精练

**习题**

**2.1** 已知 $F(x)$ 是分布函数，下列函数中：

① $aF(x)(a>0,a\neq1)$；② $F(x)+F(-x)$；③ $F(x)-F(-x)$；④ $F(x)\cdot F(-x)$．

不能作为分布函数的个数是（ ）．

（A）1　　　　　　（B）2　　　　　　（C）3　　　　　　（D）4

**2.2** 设 $X\sim B(2,p)$，$Y\sim B(4,p)$，且 $P\{X\ge1\}=\frac59$，则 $P\{Y\ge1\}=$（ ）．

（A）$\frac{65}{81}$　　　　　　（B）$\frac{16}{81}$　　　　　　（C）1　　　　　　（D）$\frac47$

**2.3** 设随机变量 $X$ 服从正态分布 $N(\mu_1,\sigma_1^2)$，随机变量 $Y$ 服从正态分布 $N(\mu_2,\sigma_2^2)$，$\sigma_1,\sigma_2>0$，且 $P\{|X-\mu_1|<1\}>P\{|Y-\mu_2|<1\}$，则必有（ ）．

（A）$\sigma_1<\sigma_2$　　　　　　（B）$\sigma_1>\sigma_2$　　　　　　（C）$\mu_1<\mu_2$　　　　　　（D）$\mu_1>\mu_2$

**2.4** 设随机变量 $X$ 的分布函数 $F(x)=\begin{cases}0,&x<0,\\ \frac12,&0\le x<1,\\ 1-\mathrm{e}^{-x},&x\ge1,\end{cases}$ 则 $P\{0\le X\le1\}=$ ______，$P\{0<X<1\}=$ ______．

**2.5** 离散型随机变量 $X$ 的分布函数为

$$F(x)=\begin{cases}0,&x<-1,\\0.4,&-1\le x<2,\\0.8,&2\le x<3,\\1,&x\ge3,\end{cases}$$

则 $X$ 的分布列为 ______，$P\{X\le3.2\}=$ ______，方程 $x^2+Xx+1=0$ 有实根的概率为 ______．

**2.6** 设连续型随机变量 $X$ 的分布函数为

$$F(x)=\begin{cases}0,&x<-a,\\ A+B\arcsin\frac{x}{a},&-a\le x<a,\\1,&x\ge a,\end{cases}$$

则 $A=$ ______，$B=$ ______，$X$ 的概率密度 $f(x)=$ ______，$P\left\{-\frac{a}{2}<X<\frac{a}{2}\right\}=$ ______．

**2.7** 设连续型随机变量 $X$ 的概率密度为

$$f(x)=\begin{cases}\frac{A}{x^2},&x>100,\\0,&x\le100,\end{cases}$$

则 $A=$ ______，$P\{100<X\le150\}=$ ______，$P\{X\ge1000\}=$ ______，$P\{X=1000\}=$ ______，$X$ 的分布函数 $F(x)=$ ______．

**2.8** 设随机变量 $X$ 服从正态分布 $N(\mu,\sigma^2)(\sigma>0)$，且二次方程 $y^2+4y+X=0$ 无实根的概率为 $\frac12$，则 $\mu=$ ______．

**2.9** 设随机变量 $X$ 服从区间 $(2,5)$ 上的均匀分布，则对 $X$ 进行 3 次独立观测中，至少有 2 次的观测值大于 3 的概率为 ______．

**2.10** 设随机变量 $X$ 的概率密度为 $f(x)=\begin{cases}2x,&0<x<1,\\0,&\text{其他},\end{cases}$ $Y$ 表示对 $X$ 的 3 次独立重复试验中事件 $\left\{X\le\frac12\right\}$ 出现的次数，则 $P\{Y=2\}=$ ______．

**2.11** 设随机变量 $X$ 和 $Y$ 同分布，$X$ 的概率密度为

$$f(x)=\begin{cases}\frac38x^2,&0<x<2,\\0,&\text{其他}.\end{cases}$$

已知事件 $A=\{X>a\}$ 和 $B=\{Y>a\}$ 独立，且 $P(A\cup B)=\frac34$，则常数 $a=$ ______．

**2.12** 已知 $X$ 为随机变量，$Y=X^2+X+1$，已知 $X$ 的概率分布为 $P\{X=-1\}=P\{X=0\}=P\{X=1\}=\frac13$，则 $Y$ 的分布函数 $F_Y(y)=$ ______．

**2.13** 已知离散型随机变量 $X$ 的正概率点为 $-1,0,2$，它们各自的概率互不相等且成等差数列．

（1）求 $X$ 的分布律；

（2）求 $X$ 的分布函数；

（3）求 $P\{|X|\le1\mid X\ge0\}$．

**2.14** 随机变量 $X$ 的概率密度为

$$f(x)=\begin{cases}x,&0\le x<1,\\2-x,&1\le x<2,\\0,&\text{其他}.\end{cases}$$

求 $X$ 的分布函数 $F(x)$．

**2.15** 设连续型随机变量 $X$ 的概率密度 $f(x)$ 是一个偶函数，$F(x)$ 为 $X$ 的分布函数，证明：对任意实数 $a>0$，有

(1) $F(-a)=1-F(a)=0.5-\int_0^a f(x)\mathrm{d}x$；

(2) $P\{|X|<a\}=2F(a)-1$；

(3) $P\{|X|>a\}=2[1-F(a)]$．

**2.16** 设随机变量 $X$ 的概率密度为 $f_X(x)=\dfrac{k}{1+x^2}(x\in\mathbf{R})$．求：

(1) 常数 $k$；

(2) 随机变量 $Y=1-\sqrt[3]{X}$ 的概率密度 $f_Y(y)$．

**2.17** 设随机变量 $X$ 的概率密度为 $f(x)=\dfrac{\mathrm{e}^x}{(1+\mathrm{e}^x)^2}$，$-\infty<x<+\infty$，令 $Y=\mathrm{e}^x$．

(1) 求 $X$ 的分布函数；

(2) 求 $Y$ 的概率密度．

**2.18** 设随机变量 $X\sim U(-1,2)$，求 $Y=|X|$ 的概率密度．

### 解答

**2.1** (D)　**解** 应用分布函数的充要条件求解．由于

① $aF(+\infty)=a\neq 1$，

② $F(-\infty)+F(+\infty)=1\neq 0$，

③ $F(-\infty)-F(+\infty)=-1\neq 0$，

④ $F(+\infty)\cdot F(-\infty)=0\neq 1$，

因此①，②，③，④都不能作为分布函数，故选 (D)．

**2.2** (A)　**解** 由题设 $P\{X\geqslant1\}=\dfrac{5}{9}=1-P\{X=0\}=1-\mathrm{C}_2^0p^0(1-p)^2$，即 $(1-p)^2=\dfrac{4}{9}$，解得 $p=\dfrac{1}{3}$，从而有

$$P\{Y\geqslant1\}=1-P\{Y=0\}=1-\mathrm{C}_4^0p^0(1-p)^4=1-\left(\dfrac{2}{3}\right)^4=\dfrac{65}{81},$$

故选 (A)．

**2.3** (A)　**解** 所有有关正态分布不等式的判别都应先标准化，即由

$$P\{|X-\mu_1|<1\}>P\{|Y-\mu_2|<1\},$$

有

$$P\left\{\dfrac{|X-\mu_1|}{\sigma_1}<\dfrac{1}{\sigma_1}\right\}>P\left\{\dfrac{|Y-\mu_2|}{\sigma_2}<\dfrac{1}{\sigma_2}\right\},$$

从而有

$$\Phi\left(\dfrac{1}{\sigma_1}\right)>\Phi\left(\dfrac{1}{\sigma_2}\right).$$

又由函数 $\Phi(x)$ 的单调增加性，有 $\dfrac{1}{\sigma_1}>\dfrac{1}{\sigma_2}>0$，即 $\sigma_1<\sigma_2$，故选 (A)．

**2.4** $1-\mathrm{e}^{-1}$；$0$　**解** $P\{0\leqslant X\leqslant1\}=P\{X\leqslant1\}-P\{X<0\}=F(1)-F(0-0)$

$$=1-\mathrm{e}^{-1}-0=1-\mathrm{e}^{-1};$$

$$P\{0<X<1\}=P\{X<1\}-P\{X\leqslant0\}=F(1-0)-F(0)=\dfrac{1}{2}-\dfrac{1}{2}=0.$$

**2.5** $X\sim\begin{pmatrix}-1&2&3\\0.4&0.4&0.2\end{pmatrix}$；$1$；$0.6$　**解** 分布函数的分段点即为离散型随机变量的正概率点，正概率点的概率即为对应点的跃度，即 $X=-1,2,3$，分布列为

$$X\sim\begin{pmatrix}-1&2&3\\0.4&0.4&0.2\end{pmatrix},$$

$$P\{X\leqslant3.2\}=F(3.2)=1.$$

方程 $x^2+Xx+1=0$ 有实根，即 $X^2-4\geqslant0$，从而有

$$P\{X^2-4\geqslant0\}=P\{X\leqslant-2\}+P\{X\geqslant2\}=F(-2)+1-F(2-0)=1-0.4=0.6.$$

**2.6** $\dfrac{1}{2}$；$\dfrac{1}{\pi}$；$\begin{cases}\dfrac{1}{\pi\sqrt{a^2-x^2}},&-a<x<a,\\0,&\text{其他};\end{cases}$ $\dfrac{1}{3}$　**解** 根据连续型随机变量分布函数的连续性，有

$$F(-a)=F(-a-0),\quad F(a)=F(a-0),$$

即有

$$\begin{cases}A+B\cdot\left(-\dfrac{\pi}{2}\right)=0,\\A+B\cdot\dfrac{\pi}{2}=1,\end{cases}$$

解得 $A=\dfrac{1}{2}$，$B=\dfrac{1}{\pi}$．

于是

$$f(x)=\begin{cases}F'(x),&-a<x<a,\\0,&\text{其他}\end{cases}=\begin{cases}\dfrac{1}{\pi\sqrt{a^2-x^2}},&-a<x<a,\\0,&\text{其他}.\end{cases}$$

$$P\left\{-\dfrac{a}{2}<X<\dfrac{a}{2}\right\}=\int_{-\frac{a}{2}}^{\frac{a}{2}}f(x)\mathrm{d}x=\int_{-\frac{a}{2}}^{\frac{a}{2}}\dfrac{1}{\pi\sqrt{a^2-x^2}}\mathrm{d}x=\dfrac{1}{3},$$

或

$$P\left\{-\dfrac{a}{2}<X<\dfrac{a}{2}\right\}=F\left(\dfrac{a}{2}-0\right)-F\left(-\dfrac{a}{2}\right)=\dfrac{1}{\pi}\left[\arcsin\dfrac{1}{2}-\arcsin\left(-\dfrac{1}{2}\right)\right]=\dfrac{1}{3}.$$

**2.7** $100$；$\dfrac{1}{3}$；$\dfrac{1}{10}$；$0$；$\begin{cases}0,&x<100,\\1-\dfrac{100}{x},&x\geqslant100.\end{cases}$　**解** 根据连续型随机变量概率密度的性质，有

$$\int_{-\infty}^{+\infty}f(x)\mathrm{d}x=\int_{100}^{+\infty}\dfrac{A}{x^2}\mathrm{d}x=-\left.\dfrac{A}{x}\right|_{100}^{+\infty}=\dfrac{A}{100}=1,\ A=100,$$

于是

$$P\{100<X\leqslant150\}=\int_{100}^{150}\dfrac{100}{x^2}\mathrm{d}x=-\left.\dfrac{100}{x}\right|_{100}^{150}=\dfrac{1}{3},$$

$$P\{X\geqslant1000\}=\int_{1000}^{+\infty}\dfrac{100}{x^2}\mathrm{d}x=-\left.\dfrac{100}{x}\right|_{1000}^{+\infty}=\dfrac{1}{10},$$

$$P\{X=1000\}=0,$$

$$F(x)=\int_{-\infty}^x f(t)\mathrm{d}t=\begin{cases}0,&x<100,\\\int_{100}^x\dfrac{100}{t^2}\mathrm{d}t,&x\geqslant100\end{cases}=\begin{cases}0,&x<100,\\1-\dfrac{100}{x},&x\geqslant100.\end{cases}$$

**2.8** $4$　**解** 二次方程 $y^2+4y+X=0$ 无实根的充要条件是 $4-X<0$．故由条件知

$$P\{X>4\}=\dfrac{1}{2},$$

于是有

$$\dfrac{1}{2}=P\{X>4\}=1-P\{X\leqslant4\}=1-P\left\{\dfrac{X-\mu}{\sigma}\leqslant\dfrac{4-\mu}{\sigma}\right\}=1-P\left\{Y\leqslant\dfrac{4-\mu}{\sigma}\right\}=1-\Phi\left(\dfrac{4-\mu}{\sigma}\right),$$

$$\Phi\left(\dfrac{4-\mu}{\sigma}\right)=\dfrac{1}{2},$$

其中 $Y=\dfrac{X-\mu}{\sigma}\sim N(0,1)$，$\Phi(x)=\dfrac{1}{\sqrt{2\pi}}\int_{-\infty}^x\mathrm{e}^{-\frac{t^2}{2}}\mathrm{d}t$．又 $\Phi(0)=\dfrac{1}{2}$，所以 $\dfrac{4-\mu}{\sigma}=0$，$\mu=4$．

> **注** 事实上，根据正态分布的对称性，可直接得 $\mu=4$．

**2.9** $\dfrac{20}{27}$　**解** 在一次观测中，观测值大于 3 的概率为

$$p=P\{X>3\}=\int_3^5\dfrac{1}{3}\mathrm{d}x=\dfrac{2}{3}.$$

记 $Y=\{3$ 次独立观测中 $X$ 的观测值大于 3 的次数 $\}$，由 $Y\sim B\left(3,\dfrac{2}{3}\right)$ 得

$$P\{Y\geqslant2\}=1-P\{Y=0\}-P\{Y=1\}=1-\left(\dfrac{1}{3}\right)^3-3\times\dfrac{2}{3}\times\left(\dfrac{1}{3}\right)^2=\dfrac{20}{27}.$$

**2.10** $\dfrac{9}{64}$　**解** 依题意得 $Y\sim B(3,p)$，其中 $p=P\left\{X\leqslant\dfrac{1}{2}\right\}=\int_0^{\frac{1}{2}}2x\mathrm{d}x=\dfrac{1}{4}$，故

$$P\{Y=2\}=\mathrm{C}_3^2p^2(1-p)=\dfrac{9}{64}.$$

**2.11** $\sqrt[3]{4}$　**解** 由 $X$ 和 $Y$ 同分布可得 $P(A)=P(B)$，从而

$$\dfrac{3}{4}=P(A\cup B)=P(A)+P(B)-P(AB)=2P(A)-[P(A)]^2,$$

由此解得 $P(A)=\dfrac{1}{2}$，则 $0<a<2$．又

$$\dfrac{1}{2}=P(A)=P\{X>a\}=\int_a^2\dfrac{3}{8}x^2\mathrm{d}x=\dfrac{1}{8}x^3\bigg|_a^2=1-\dfrac{1}{8}a^3,$$

解得 $a=\sqrt[3]{4}$．

> **注** 随机变量 $X$ 与 $Y$ 同分布，并不意味着 $X=Y$，但反之成立，即若 $X=Y$，则 $X$ 与 $Y$ 同分布．

**2.12** $\begin{cases}0,&y<1,\\\dfrac{2}{3},&1\leqslant y<3,\\1,&y\geqslant3\end{cases}$　**解** 由题设知 $Y$ 为离散型随机变量，当 $X=-1$ 时，$Y$ 取 1；当 $X=0$ 时，$Y$ 取 1；当 $X=1$ 时，$Y$ 取 3．则 $Y$ 的概率分布为

$$P\{Y=1\}=P\{X=-1\}+P\{X=0\}=\dfrac{2}{3},\ P\{Y=3\}=P\{X=1\}=\dfrac{1}{3}.$$

故 $Y$ 的分布函数为

$$F_Y(y)=P\{Y\leqslant y\}=\begin{cases}0,&y<1,\\\dfrac{2}{3},&1\leqslant y<3,\\1,&y\geqslant3.\end{cases}$$

**2.13** **解** (1) 设 $P\{X=-1\}=a+d,\ P\{X=0\}=a,\ P\{X=2\}=a-d$，其中 $0<a+d<1,\ 0<a<1,\ 0<a-d<1$，由离散型随机变量 $X$ 分布律的性质，有

$$a+d+a+a-d=3a=1,$$

解得 $a=\dfrac{1}{3}$，且 $-\dfrac{1}{3}<d<\dfrac{1}{3},\ d\neq0$，因此 $X\sim\begin{pmatrix}-1&0&2\\\dfrac{1}{3}+d&\dfrac{1}{3}&\dfrac{1}{3}-d\end{pmatrix}$，其中 $-\dfrac{1}{3}<d<\dfrac{1}{3},\ d\neq0$．

(2) 由 (1) 可知，

$$F(x)=\begin{cases}0,&x<-1,\\\dfrac{1}{3}+d,&-1\leqslant x<0,\\\dfrac{2}{3}+d,&0\leqslant x<2,\\1,&x\geqslant2.\end{cases}$$

(3) 由条件概率公式及 (1) 可知，$P\{|X|\leqslant1\mid X\geqslant0\}=\dfrac{P\{0\leqslant X\leqslant1\}}{P\{X\geqslant0\}}=\dfrac{1}{2-3d}$．

**2.14** **解** 由题设知，当 $x<0$ 时，$F(x)=0$；

当 $0\leqslant x<1$ 时，

$$F(x)=\int_{-\infty}^x f(t)\mathrm{d}t=\int_0^x t\mathrm{d}t=\dfrac{1}{2}t^2\bigg|_0^x=\dfrac{x^2}{2};$$

当 $1\leqslant x<2$ 时，

$$F(x)=\int_{-\infty}^x f(t)\mathrm{d}t=\int_1^x(2-t)\mathrm{d}t+\int_0^1 t\mathrm{d}t$$

$$=\left(2t-\dfrac{t^2}{2}\right)\bigg|_1^x+\dfrac{t^2}{2}\bigg|_0^1=2x-\dfrac{x^2}{2}-1;$$

当 $x\geqslant2$ 时，

$$F(x)=\int_{-\infty}^x f(t)\mathrm{d}t=\int_0^1 t\mathrm{d}t+\int_1^2(2-t)\mathrm{d}t$$

$$=\dfrac{t^2}{2}\bigg|_0^1+\left(2t-\dfrac{t^2}{2}\right)\bigg|_1^2=1.$$

所以

$$F(x)=\begin{cases}0,&x<0,\\\dfrac{x^2}{2},&0\leqslant x<1,\\2x-\dfrac{x^2}{2}-1,&1\leqslant x<2,\\1,&x\geqslant2.\end{cases}$$

**2.15** **证明** 因为 $f(x)$ 是一个偶函数，所以 $f(-x)=f(x)$，且 $1=\int_{-\infty}^{+\infty}f(x)\mathrm{d}x=2\int_0^{+\infty}f(x)\mathrm{d}x$，可得

$$\int_0^{+\infty}f(x)\mathrm{d}x=0.5.$$

(1) $F(-a)=\int_{-\infty}^{-a}f(x)\mathrm{d}x$，令 $x=-t$，则 $F(-a)=\int_{+\infty}^a f(t)(-\mathrm{d}t)=\int_a^{+\infty}f(t)\mathrm{d}t=1-F(a)$．

$$F(-a)=\int_a^{+\infty}f(t)\mathrm{d}t=\int_0^{+\infty}f(t)\mathrm{d}t-\int_0^a f(t)\mathrm{d}t$$

$$=0.5-\int_0^a f(x)\mathrm{d}x.$$

(2)

$$P\{|X|<a\}=P\{-a<X<a\}=F(a-0)-F(-a)$$

$$=F(a)-[1-F(a)]$$

$$=2F(a)-1.$$

(3)

$$P\{|X|>a\}=P\{X<-a\}+P\{X>a\}=F(-a-0)+1-F(a)$$

$$=1-F(a)+1-F(a)$$

$$=2[1-F(a)].$$

**2.16** **解** (1) 由于

$$\int_{-\infty}^{+\infty}f_X(x)\mathrm{d}x=\int_{-\infty}^{+\infty}\dfrac{k}{1+x^2}\mathrm{d}x=k\arctan x\bigg|_{-\infty}^{+\infty}=k\pi=1,$$

因此 $k=\dfrac{1}{\pi}$．

(2) $X$ 的概率密度为 $f_X(x)=\dfrac{1}{\pi(1+x^2)}(x\in\mathbf{R})$．随机变量 $Y=1-\sqrt[3]{X}$ 的分布函数为

$$F_Y(y)=P\{Y\leqslant y\}=P\{1-\sqrt[3]{X}\leqslant y\}=P\{X\geqslant(1-y)^3\}$$

$$=\int_{(1-y)^3}^{+\infty}f_X(x)\mathrm{d}x=\int_{(1-y)^3}^{+\infty}\dfrac{1}{\pi(1+x^2)}\mathrm{d}x$$

$$=\dfrac{1}{\pi}\arctan x\bigg|_{(1-y)^3}^{+\infty}=\dfrac{1}{\pi}\left[\dfrac{\pi}{2}-\arctan(1-y)^3\right](y\in\mathbf{R}),$$

由此可得 $Y=1-\sqrt[3]{X}$ 的概率密度为 $f_Y(y)=F_Y'(y)=\dfrac{3(1-y)^2}{\pi[1+(1-y)^6]}(y\in\mathbf{R})$．

**2.17** **解** (1) $X$ 的分布函数为

$$F(x)=\int_{-\infty}^x f(t)\mathrm{d}t=\int_{-\infty}^x\dfrac{\mathrm{e}^t}{(1+\mathrm{e}^t)^2}\mathrm{d}t=\int_{-\infty}^x\dfrac{\mathrm{d}(1+\mathrm{e}^t)}{(1+\mathrm{e}^t)^2}.$$

$$=-\left.\dfrac{1}{1+\mathrm{e}^t}\right|_{-\infty}^x=1-\dfrac{1}{1+\mathrm{e}^x}(-\infty<x<+\infty).$$

(2) 函数 $y=\mathrm{e}^x$ 单调且反函数为 $x=\ln y(y>0)$，从而 $Y$ 的概率密度为

$$f_Y(y)=\begin{cases}\dfrac{1}{y}f(\ln y),&y>0,\\0,&\text{其他}\end{cases}$$

$$=\begin{cases}\dfrac{1}{(1+y)^2},&y>0,\\0,&\text{其他}.\end{cases}$$

**2.18** **解** $X$ 的概率密度为

$$f_X(x)=\begin{cases}\dfrac{1}{3},&-1<x<2,\\0,&\text{其他}.\end{cases}$$

记 $X$ 的分布函数为 $F_X(x)$，先求 $Y$ 的分布函数 $F_Y(y)$．

当 $y<0$ 时，$F_Y(y)=P\{Y\leqslant y\}=0$；

当 $y\geqslant0$ 时，$F_Y(y)=P\{|X|\leqslant y\}=P\{-y\leqslant X\leqslant y\}=F_X(y)-F_X(-y-0)$．

将 $F_Y(y)$ 关于 $y$ 求导可得 $Y$ 的概率密度为

$$f_Y(y)=\begin{cases}f_X(y)+f_X(-y),&y>0,\\0,&\text{其他}.\end{cases}$$

当 $0\leqslant y<1$ 时，$-1<-y\leqslant0$，因而 $f_X(y)=\dfrac{1}{3},\ f_X(-y)=\dfrac{1}{3}$，此时

$$f_Y(y)=\dfrac{1}{3}+\dfrac{1}{3}=\dfrac{2}{3};$$

当 $1\leqslant y<2$ 时，$-2<-y\leqslant-1$，因而 $f_X(y)=\dfrac{1}{3},\ f_X(-y)=0$，此时

$$f_Y(y)=\dfrac{1}{3};$$

当 $y\geqslant2$ 时，$-y\leqslant-2$，因而 $f_X(y)=0,\ f_X(-y)=0$，此时 $f_Y(y)=0$．故 $Y$ 的概率密度为

$$f_Y(y)=\begin{cases}\dfrac{2}{3},&0\leqslant y<1,\\\dfrac{1}{3},&1\leqslant y<2,\\0,&\text{其他}.\end{cases}$$
