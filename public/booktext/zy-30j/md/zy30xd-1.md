# 第1讲 行列式

> 本讲已对照原书扫描件逐页校对，公式改用 LaTeX 重排；原书插图以文字图注保留。

## 基础知识结构

- **行列式的定义与性质**
  - 本质定义（第一种定义）→ 柯西提出
  - 性质
  - 逆序数法定义（第二种定义）→ 代数学知识
  - 展开定理（第三种定义）
  - 几个重要的行列式
    - 主对角线行列式
    - 副对角线行列式
    - 拉普拉斯展开式
    - 范德蒙德行列式
    - 注：“12+1”
- **★ 行列式的计算**
  - 具体型
    - 化为基本形 → “12+1”
    - 递推法 → 有区分度的题
    - 行列式表示的函数和方程 → 如 $\begin{vmatrix}1&2\\2&x\end{vmatrix}=x-4$
  - 抽象型
    - 用性质
    - 用公式 $|AB|=|A||B|$
- **★ 余子式和代数余子式的线性组合的计算**
- **克拉默法则** → $x_i=\dfrac{D_i}{D}$

## 基础内容精讲

### 一、行列式的本质定义（第一种定义）

大多数教材都是从“纯粹”的代数学角度来定义行列式的，较为抽象，难于理解和接受．我们先详细通俗地给出行列式的本质定义，并且告诉考生，我们将要开始的线性代数这门课程到底要学什么．

先看一个式子：$D_2=\begin{vmatrix}a_{11}&a_{12}\\a_{21}&a_{22}\end{vmatrix}$．我们称其为 2 阶行列式，其中 $a_{ij}$ 的第一个下标 $i$ 表示此元素所在的行数，第二个下标 $j$ 表示此元素所在的列数，$i=1,2$，$j=1,2$，于是此行列式中有四个元素，并且

$$\begin{vmatrix}a_{11}&a_{12}\\a_{21}&a_{22}\end{vmatrix}=a_{11}a_{22}-a_{12}a_{21}.$$

这是一个什么样的计算规则？它背后有什么样的意义？

将此行列式的第 1 行的两个元素 $a_{11},a_{12}$ 看成一个 2 维向量 $[a_{11},a_{12}]\stackrel{\text{记}}{=}\boldsymbol{\alpha}_1$（线性代数中，向量不需要在字母上加箭头写成 $\vec{\boldsymbol{\alpha}}_1$，只要写 $\boldsymbol{\alpha}_1$ 即可，此后类同，不再重复）．将此行列式的第 2 行的两个元素 $a_{21},a_{22}$ 看成另一个 2 维向量 $[a_{21},a_{22}]\stackrel{\text{记}}{=}\boldsymbol{\alpha}_2$．不失一般性，将这两个向量标在直角坐标系中，且以这两个向量为邻边作出一个 $\square OABC$，则 $S_{\square OABC}=?$

不妨设 $\boldsymbol{\alpha}_1$ 的长度（模）为 $l$，$\boldsymbol{\alpha}_2$ 的长度（模）为 $m$，$\boldsymbol{\alpha}_1$ 与 $x$ 轴正向的夹角为 $\alpha$，$\boldsymbol{\alpha}_2$ 与 $x$ 轴正向的夹角为 $\beta$，如图 1-1 所示．

> 图 1-1：以 $\boldsymbol{\alpha}_1=[a_{11},a_{12}]$、$\boldsymbol{\alpha}_2=[a_{21},a_{22}]$ 为邻边的平行四边形 $OABC$．

则

$$\begin{aligned}
S_{\square OABC}&=l\cdot m\cdot\sin(\beta-\alpha)\\
&=l\cdot m(\sin\beta\cos\alpha-\cos\beta\sin\alpha)\\
&=l\cos\alpha\cdot m\sin\beta-l\sin\alpha\cdot m\cos\beta\\
&=a_{11}a_{22}-a_{12}a_{21},
\end{aligned}$$

于是

$$\begin{vmatrix}a_{11}&a_{12}\\a_{21}&a_{22}\end{vmatrix}=a_{11}a_{22}-a_{12}a_{21}=S_{\square OABC}.$$

我们看到了一个极其直观有趣的结论：**2 阶行列式是由两个 2 维向量组成的，其（运算规则的）结果为以这两个向量为邻边的平行四边形的面积．** 这不仅得出了 2 阶行列式的计算规则，也能够清楚地看到其几何意义．

**示例 1** 对于行列式 $\begin{vmatrix}1&2\\2&5\end{vmatrix}$，利用 2 阶行列式计算方式，有

$$5\times1-2\times2=1.$$

也可画出以向量 $[1,2]$ 和 $[2,5]$ 为邻边的平行四边形，求其面积，即为行列式的值，如图 1-2 所示．（求面积较复杂）

> 图 1-2

**示例 2** 行列式 $\begin{vmatrix}1&2\\2&3\end{vmatrix}=-1$．

向量 $[1,2]$，$[2,3]$ 如图 1-3 所示．这里行列式是负值，因为从向量 $[1,2]$ 到 $[2,3]$ 是顺时针走的．

> 图 1-3

**示例 3** 行列式 $\begin{vmatrix}1&2\\2&4\end{vmatrix}=0$．

向量 $[1,2]$，$[2,4]$ 如图 1-4 所示，两个向量重合，夹角为 0，故平行四边形面积为 0．

这也反映了行列式的一个性质：若行列式两行成比例，则行列式为 0．

> 图 1-4

**示例 4** 行列式 $\begin{vmatrix}1&2\\0&0\end{vmatrix}=0$．

从图 1-5 可以看出，图中只有一个向量 $[1,2]$，另一个向量缩回原点，无法组成平行四边形，此时 2 维平面退化为 1 维直线段，是没有 2 维测度的．同样地，2 维平面无 3 维测度——体积．

也就是说，低维物体是不能用高维来衡量的，用高维测度低维必然为 0．这也反映了行列式的一个性质：若行列式中有一行或一列为 0，则行列式为 0．

> 图 1-5

线性代数可以作“线性推广”——3 阶行列式 $D_3=\begin{vmatrix}a_{11}&a_{12}&a_{13}\\a_{21}&a_{22}&a_{23}\\a_{31}&a_{32}&a_{33}\end{vmatrix}$ 是什么？我希望考生能够仿照上述定义回答出：**3 阶行列式是由三个 3 维向量 $\boldsymbol{\alpha}_1=[a_{11},a_{12},a_{13}]$，$\boldsymbol{\alpha}_2=[a_{21},a_{22},a_{23}]$，$\boldsymbol{\alpha}_3=[a_{31},a_{32},a_{33}]$ 组成的，其（运算规则的）结果为以这三个向量为邻边的平行六面体的体积．** 如图 1-6 所示．

> 图 1-6：以 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3$ 为邻边的平行六面体：(a) 正方体（特殊的平行六面体）；(b) 一般的平行六面体．

**拓展** 计算 3 阶行列式：画线法（或沙路法）．

$$\begin{aligned}
\begin{vmatrix}a_{11}&a_{12}&a_{13}\\a_{21}&a_{22}&a_{23}\\a_{31}&a_{32}&a_{33}\end{vmatrix}
={}&a_{11}a_{22}a_{33}+a_{13}a_{21}a_{32}+a_{12}a_{23}a_{31}\\
&-a_{13}a_{22}a_{31}-a_{11}a_{23}a_{32}-a_{12}a_{21}a_{33}.
\end{aligned}$$

如

$$\begin{vmatrix}5&2&1\\1&2&5\\34&1&34\end{vmatrix}
=5\times2\times34+1\times1\times1+2\times5\times34-1\times2\times34-5\times5\times1-2\times1\times34=520.$$

再如

$$\begin{vmatrix}\text{我}&0&\text{生}\\0&\text{有}&0\\\text{你}&0&\text{幸}\end{vmatrix}=\text{我有幸}-\text{生有你}.$$

依次类推，我们便可以给出 $n$ 阶行列式 $D_n=\begin{vmatrix}a_{11}&\cdots&a_{1n}\\\vdots&&\vdots\\a_{n1}&\cdots&a_{nn}\end{vmatrix}$ 的本质定义：

**$n(n\geqslant3)$ 阶行列式是由 $n$ 个 $n$ 维向量 $\boldsymbol{\alpha}_1=[a_{11},a_{12},\cdots,a_{1n}]$，$\boldsymbol{\alpha}_2=[a_{21},a_{22},\cdots,a_{2n}]$，$\cdots$，$\boldsymbol{\alpha}_n=[a_{n1},a_{n2},\cdots,a_{nn}]$ 组成的，其（运算规则的）结果为以这 $n$ 个向量为邻边的 $n$ 维图形的体积．**

由此看来，一个重要观点出现了：考生一开始就应该把行列式看作是由若干个向量拼成的，并且要把这些向量作运算．以 3 阶行列式为例，若 $D_3\neq0$，则意味着体积不为 0，则称组成该行列式的三个向量线性无关；若 $D_3=0$，则称线性相关．

**拓展** 行列式的概念由矩阵而来，是变换的一种性质．如何体现这种变换的性质呢？以线性变换 $\boldsymbol{A}=\begin{bmatrix}1&0\\0&-1\end{bmatrix}$ 为例进行说明．

首先，明确矩阵 $\boldsymbol{A}$ 与行列式 $|\boldsymbol{A}|$ 之间的区别与联系．

① 矩阵 $\boldsymbol{A}$ 不表示数值，它只是在表达信息，只有作用在一个向量 $\boldsymbol{\alpha}$ 时，它才会产生对这个向量的作用．

② 行列式 $|\boldsymbol{A}|$ 是将矩阵 $\boldsymbol{A}$ 放进两竖线后，计算矩阵 $\boldsymbol{A}$ 的某个性质或某个特点．

如 $\boldsymbol{A}=\begin{bmatrix}1&0\\0&-1\end{bmatrix}$，$|\boldsymbol{A}|=\begin{vmatrix}1&0\\0&-1\end{vmatrix}=1\times(-1)-0\times0=-1$．

对于线性变换 $\boldsymbol{A}=\begin{bmatrix}1&0\\0&-1\end{bmatrix}$，将其作用在矩阵 $\begin{bmatrix}0&1&1&0\\1&1&0&0\end{bmatrix}$ 上，有

$$\begin{bmatrix}1&0\\0&-1\end{bmatrix}\begin{bmatrix}0&1&1&0\\1&1&0&0\end{bmatrix}=\begin{bmatrix}0&1&1&0\\-1&-1&0&0\end{bmatrix},$$

此线性变换 $\boldsymbol{A}$ 是关于 $x$ 轴对称的变换，如图 1-7 所示．原来图像的面积是 $1$，以常识来说，翻下去的图像面积是多少？是 $1$ 还是 $-1$ 呢？

联系高等数学中的内容，定积分与所围图像的面积是有区别的（见图 1-8）．类比可知，原来图形的面积为 $1$，翻转后的图形面积应为 $-1$．从这个角度来看，行列式的值实际上是对变换的面积改变的一个度量．

> 图 1-7：关于 $x$ 轴对称的变换（原来的图像与经过变换后的图像）．
>
> 图 1-8：$y=\sin x$ 的图像。定积分 $\int_0^\pi\sin x\,dx=2$、$\int_\pi^{2\pi}\sin x\,dx=-2$，而所围图形的面积分别为 $\int_0^\pi\sin x\,dx=2$、$\int_\pi^{2\pi}(0-\sin x)\,dx=2$．

**示例** 线性变换 $\begin{bmatrix}-1&0\\0&-1\end{bmatrix}$ 作用在 $\begin{bmatrix}0&1&1&0\\1&1&0&0\end{bmatrix}$ 上，有

$$\begin{bmatrix}-1&0\\0&-1\end{bmatrix}\begin{bmatrix}0&1&1&0\\1&1&0&0\end{bmatrix}=\begin{bmatrix}0&-1&-1&0\\-1&-1&0&0\end{bmatrix},$$

如图 1-9 所示．原来图像的面积是 $1$，向下翻转面积变为 $-1$，再向左翻转得到最终图像，面积变为 $1$．故变换后原图像的面积未改变，不难发现 $\begin{vmatrix}-1&0\\0&-1\end{vmatrix}=1$．

> 图 1-9：关于原点对称的变换（原来的图像与经过变换后的图像）．

### 二、行列式的性质

**性质 1** 行列互换，其值不变，即 $|\boldsymbol{A}|=|\boldsymbol{A}^{\mathrm{T}}|$．

> 注 该性质的几何意义是转置之后图形的测度保持不变．

**示例 1** 把 $\boldsymbol{A}=\begin{bmatrix}1&2\\2&5\end{bmatrix}$ 的行列互换，得 $\boldsymbol{A}^{\mathrm{T}}=\begin{bmatrix}1&2\\2&5\end{bmatrix}$．

一般地，$n$ 阶矩阵 $\boldsymbol{A}$ 与 $\boldsymbol{A}^{\mathrm{T}}$ 表达的系统信息不一定相同，即 $\boldsymbol{A}\neq\boldsymbol{A}^{\mathrm{T}}$，但 $|\boldsymbol{A}|=|\boldsymbol{A}^{\mathrm{T}}|$．但此例属于特殊情况，有 $\boldsymbol{A}=\boldsymbol{A}^{\mathrm{T}}$，且 $|\boldsymbol{A}|=|\boldsymbol{A}^{\mathrm{T}}|$．

角度：$|\boldsymbol{A}|$ 表示以 $\boldsymbol{A}$ 的两个行向量 $[1,2]$，$[2,5]$ 为邻边拼成的平行四边形的面积，如图 1-10 所示．$|\boldsymbol{A}^{\mathrm{T}}|$ 也表示一个平行四边形的面积．如果换一个角度，把 $\boldsymbol{A}$ 的两列看成两个行向量，那这两个向量同样也是 $[1,2]$，$[2,5]$．可知两个平行四边形面积一致，故 $|\boldsymbol{A}|=|\boldsymbol{A}^{\mathrm{T}}|$．

此例中，$\boldsymbol{A}$ 满足 $\boldsymbol{A}=\boldsymbol{A}^{\mathrm{T}}$，称 $\boldsymbol{A}$ 为对称矩阵．

> 图 1-10

**示例 2** $\boldsymbol{A}=\begin{bmatrix}1&2\\3&7\end{bmatrix}$，其转置矩阵为 $\boldsymbol{A}^{\mathrm{T}}=\begin{bmatrix}1&3\\2&7\end{bmatrix}$，它们的行向量组成的平行四边形如图 1-11 所示．

> 图 1-11：(a) 行向量组成的平行四边形；(b) 列向量组成的平行四边形．

图 1-11(a)，1-11(b) 所示的平行四边形的面积分别为 $1\times7-3\times2$，$1\times7-2\times3$，即行列式行向量组成的平行四边形的面积和列向量组成的平行四边形的面积相等，故 $|\boldsymbol{A}|=|\boldsymbol{A}^{\mathrm{T}}|$．

**性质 2** 若行列式中某行（列）元素全为零，则行列式为零．

> 注 至少有 1 个零行（列）意味着 $n$ 维空间图形至少降一维，故行列式直接为零．因为高维空间中是测不出低维测度的．比如，3 维空间中测不出平面的体积，2 维平面里测不出直线的面积．

**示例** 若三个向量线性无关，则一定能拼出有体积的平行六面体，如图 1-12(a) 所示．若有一个向量为零，如图 1-12(b) 所示，则只能拼出平行四边形，是平面，无体积．

> 图 1-12：(a) 三个线性无关向量拼出平行六面体；(b) 有一个向量为零时只能拼出平行四边形．

**性质 3** 若行列式中某行（列）元素有公因子 $k(k\neq0)$，则 $k$ 可提到行列式外面，即

$$\begin{vmatrix}
a_{11}&a_{12}&\cdots&a_{1n}\\
\vdots&\vdots&&\vdots\\
ka_{i1}&ka_{i2}&\cdots&ka_{in}\\
\vdots&\vdots&&\vdots\\
a_{n1}&a_{n2}&\cdots&a_{nn}
\end{vmatrix}
=k\begin{vmatrix}
a_{11}&a_{12}&\cdots&a_{1n}\\
\vdots&\vdots&&\vdots\\
a_{i1}&a_{i2}&\cdots&a_{in}\\
\vdots&\vdots&&\vdots\\
a_{n1}&a_{n2}&\cdots&a_{nn}
\end{vmatrix}.$$

> 注 上述等式从右到左的运算称为“**倍乘**”性质．

**示例** $\begin{vmatrix}1&2\\\dfrac13&\dfrac53\end{vmatrix}=\dfrac13\begin{vmatrix}1&2\\1&5\end{vmatrix}$；逆用：$3\begin{vmatrix}1&2\\\dfrac13&\dfrac53\end{vmatrix}=\begin{vmatrix}1&2\\1&5\end{vmatrix}$．

从几何（面积）的角度来理解：将第 2 行乘以 $3$ 是将平行四边形的一条边变成 $3$ 倍，则其面积（即行列式）会相应变成原来的 $3$ 倍．如图 1-13(a)，图 1-13(b) 所示．逆用此性质时要注意：只能将 $k$ 乘到其中某一行（列）上，而不能乘到每一行（列）上．如该示例中，若将 $3$ 也乘到第 1 行上，则平行四边形的两条边都变成原来的 $3$ 倍，面积（即行列式）就会变成原来的 $3^2$ 倍了，如图 1-13(c) 所示．

> 图 1-13：(a) 原平行四边形；(b) 第 2 行乘 3，面积扩大 3 倍；(c) 第 1、2 行都乘 3，面积扩大 $3^2$ 倍．

**拓展** 注意区别 $k|\boldsymbol{A}|$ 与 $|k\boldsymbol{A}|$：$k\begin{bmatrix}a&b\\c&d\end{bmatrix}=\begin{bmatrix}ka&kb\\kc&kd\end{bmatrix}$．

**性质 4** 行列式中某行（列）元素均是两个数之和，则可拆成两个行列式之和，即

$$\begin{vmatrix}
a_{11}&a_{12}&\cdots&a_{1n}\\
\vdots&\vdots&&\vdots\\
a_{i1}+b_{i1}&a_{i2}+b_{i2}&\cdots&a_{in}+b_{in}\\
\vdots&\vdots&&\vdots\\
a_{n1}&a_{n2}&\cdots&a_{nn}
\end{vmatrix}
=\begin{vmatrix}
a_{11}&a_{12}&\cdots&a_{1n}\\
\vdots&\vdots&&\vdots\\
a_{i1}&a_{i2}&\cdots&a_{in}\\
\vdots&\vdots&&\vdots\\
a_{n1}&a_{n2}&\cdots&a_{nn}
\end{vmatrix}
+\begin{vmatrix}
a_{11}&a_{12}&\cdots&a_{1n}\\
\vdots&\vdots&&\vdots\\
b_{i1}&b_{i2}&\cdots&b_{in}\\
\vdots&\vdots&&\vdots\\
a_{n1}&a_{n2}&\cdots&a_{nn}
\end{vmatrix}.$$

> 注 等式从右到左是两个行列式相加的运算．如果两个行列式的其他元素对应相等，只有一行（列）不同时，可以相加，相加时其他元素不变，不同元素的行（列）对应相加即可．

**示例** $\begin{vmatrix}1&2&1\\2&1&4\\5&7&11\end{vmatrix}=\begin{vmatrix}1&2&1\\-1&1&2\\5&7&11\end{vmatrix}+\begin{vmatrix}1&2&1\\3&0&2\\5&7&11\end{vmatrix}$．

几何上理解：一个平行六面体的体积 $\xlongequal{\text{拆成}}$ 两个平行六面体的体积之和．

**易错** $|\boldsymbol{A}|+|\boldsymbol{B}|\neq|\boldsymbol{A}+\boldsymbol{B}|$．

**拓展** 注意与矩阵作区分．

$$\begin{bmatrix}1+2&3+4\\5+6&7+8\end{bmatrix}=\begin{bmatrix}1&3\\5&7\end{bmatrix}+\begin{bmatrix}2&4\\6&8\end{bmatrix},\qquad
\begin{vmatrix}1+2&3+4\\5+6&7+8\end{vmatrix}=\begin{vmatrix}1+2&3\\5+6&7\end{vmatrix}+\begin{vmatrix}1+2&4\\5+6&8\end{vmatrix}.$$

**性质 5** 行列式中两行（列）互换，行列式变号．

> 注 上述运算称为“**互换**”性质．

**示例** $\begin{vmatrix}1&2\\2&3\end{vmatrix}=-1$（负向面积），如图 1-14(a) 所示．

互换 1，2 行：$\begin{vmatrix}2&3\\1&2\end{vmatrix}=1$（正向面积），如图 1-14(b) 所示．

> 图 1-14：(a) 角度负向走；(b) 角度正向走．

**性质 6** 行列式中的两行（列）元素相等或对应成比例，则行列式为零．

**示例** $\begin{vmatrix}1&2\\2&4\end{vmatrix}=0$，如图 1-15 所示．

几何解释：共线的两个向量，未构成平行四边形，故面积为零．

> 图 1-15

**性质 7** 行列式中某行（列）的 $k$ 倍加到另一行（列），行列式不变．

> 注 上述运算称为“**倍加**”性质．

以 2 阶为例说明：

$$\begin{aligned}
\begin{vmatrix}a_{11}&a_{12}\\ka_{11}+a_{21}&ka_{12}+a_{22}\end{vmatrix}
&\xlongequal[\text{（拆）}]{\text{性质 4}}
\begin{vmatrix}a_{11}&a_{12}\\ka_{11}&ka_{12}\end{vmatrix}+\begin{vmatrix}a_{11}&a_{12}\\a_{21}&a_{22}\end{vmatrix}\\
&\xlongequal{\text{性质 3}}
k\begin{vmatrix}a_{11}&a_{12}\\a_{11}&a_{12}\end{vmatrix}+\begin{vmatrix}a_{11}&a_{12}\\a_{21}&a_{22}\end{vmatrix}
\xlongequal{\text{性质 6}}
\begin{vmatrix}a_{11}&a_{12}\\a_{21}&a_{22}\end{vmatrix}.
\end{aligned}$$

**示例** $\begin{vmatrix}1&2\\2&3\end{vmatrix}=1\times3-2\times2=-1$．

$\begin{vmatrix}1&2\\2&3\end{vmatrix}\xlongequal[\text{加到第 2 行}]{\text{第 1 行的 }-2\text{ 倍}}\begin{vmatrix}1&2\\0&-1\end{vmatrix}=-1$．

> 注 可以看出，以上七个性质均可由“一、行列式的本质定义（第一种定义）”所介绍的行列式的几何背景直观地得到，而无须复杂抽象的分析．

### 三、行列式的逆序数法定义（第二种定义）

#### 1. 排列和逆序

**排列** 由 $n$ 个数 $1,2,\cdots,n$ 组成的一个有序数组称为一个 $n$ 级排列，如 $23145$ 是一个 5 级排列，$41352$ 也是一个 5 级排列．$n$ 级排列共有 $n!$ 个．

**逆序** 在一个 $n$ 级排列 $i_1i_2\cdots i_s\cdots i_t\cdots i_n$ 中，若 $i_s>i_t$，且 $i_s$ 排在 $i_t$ 前面，则称这两个数构成一个逆序．

**逆序数** 一个排列中，逆序的总数称为该排列的逆序数，记作 $\tau(i_1i_2\cdots i_n)$，如 $\tau(231546)=3$，$\tau(621534)=8$．由小到大顺排的排列称为自然排序，如 $12345$，显然，自然排序的逆序数为 $0$．

**奇排列和偶排列** 排列的逆序数为奇数时，该排列称为奇排列；排列的逆序数为偶数时，该排列称为偶排列．

#### 2. $n$ 阶行列式的定义

$n(n\geqslant2)$ 阶行列式

$$\begin{vmatrix}
a_{11}&a_{12}&\cdots&a_{1n}\\
a_{21}&a_{22}&\cdots&a_{2n}\\
\vdots&\vdots&&\vdots\\
a_{n1}&a_{n2}&\cdots&a_{nn}
\end{vmatrix}
=\sum_{j_1j_2\cdots j_n}(-1)^{\tau(j_1j_2\cdots j_n)}a_{1j_1}a_{2j_2}\cdots a_{nj_n}.$$

这里 $\sum\limits_{j_1j_2\cdots j_n}$ 表示对所有 $n$ 个列下标排列求和，故为 $n!$ 项之和．注意到行下标已经顺排，而列下标是任一个 $n$ 级排列，故每项由取自不同行、不同列的 $n$ 个元素的乘积组成，每项的正、负号取决于 $(-1)^{\tau(j_1j_2\cdots j_n)}$．当列下标为奇排列时，应附加负号；当列下标为偶排列时，应附加正号．

**示例**

$$\begin{vmatrix}a_{11}&a_{12}\\a_{21}&a_{22}\end{vmatrix}=+a_{11}a_{22}-a_{12}a_{21},$$

$$\begin{vmatrix}a_{11}&a_{12}&a_{13}\\a_{21}&a_{22}&a_{23}\\a_{31}&a_{32}&a_{33}\end{vmatrix}
=+a_{11}a_{22}a_{33}+a_{13}a_{21}a_{32}+a_{12}a_{23}a_{31}-a_{13}a_{22}a_{31}-a_{12}a_{21}a_{33}-a_{11}a_{23}a_{32}.$$

> 注 （1）规定 1 阶行列式 $|a_{11}|=a_{11}$．如 $|-2|_{1\times1}=-2$．
>
> 特别注意，1 阶行列式本身为一个数字 $|a|=a$，故可正可负，这点要与绝对值符号区分开．
>
> （2）如：请确定“$a_{12}a_{31}a_{54}a_{43}a_{25}$”这一展开项前的正、负号．
>
> 答：首先将行下标顺排为 $a_{12}a_{25}a_{31}a_{43}a_{54}$，然后计算 $\tau(25134)=4$，为偶排列，故该项前为正号．

### 四、行列式的展开定理（第三种定义）

阶数超过 3 的行列式，若还用“一”“三”的方法，就太麻烦了，为此，提出行列式的展开定理．

#### 1. 余子式

在 $n$ 阶行列式中，去掉元素 $a_{ij}$ 所在的第 $i$ 行、第 $j$ 列元素，由剩下的元素按原来的位置与顺序组成的 $n-1$ 阶行列式称为元素 $a_{ij}$ 的余子式，记作 $M_{ij}$，即

$$M_{ij}=\begin{vmatrix}
a_{11}&\cdots&a_{1,j-1}&a_{1,j+1}&\cdots&a_{1n}\\
\vdots&&\vdots&\vdots&&\vdots\\
a_{i-1,1}&\cdots&a_{i-1,j-1}&a_{i-1,j+1}&\cdots&a_{i-1,n}\\
a_{i+1,1}&\cdots&a_{i+1,j-1}&a_{i+1,j+1}&\cdots&a_{i+1,n}\\
\vdots&&\vdots&\vdots&&\vdots\\
a_{n1}&\cdots&a_{n,j-1}&a_{n,j+1}&\cdots&a_{nn}
\end{vmatrix}_{(n-1)\times(n-1)}.$$

**示例** $\begin{vmatrix}1&2&1\\2&5&7\\-6&4&9\end{vmatrix}$，$a_{23}$ 的余子式 $M_{23}=\begin{vmatrix}1&2\\-6&4\end{vmatrix}$．

#### 2. 代数余子式

余子式 $M_{ij}$ 乘 $(-1)^{i+j}$ 后称为 $a_{ij}$ 的代数余子式，记作 $A_{ij}$，即

$$A_{ij}=(-1)^{i+j}M_{ij},$$

显然也有 $M_{ij}=(-1)^{i+j}A_{ij}$．

**示例** $\begin{vmatrix}1&2&1\\2&5&7\\-6&4&9\end{vmatrix}$，$a_{23}$ 的代数余子式 $A_{23}=(-1)^{2+3}M_{23}=-M_{23}$．

#### 3. 行列式按某一行（列）展开的展开公式

行列式等于行列式的某行（列）元素分别乘其相应的代数余子式后再求和，即

$$|\boldsymbol{A}|=\begin{cases}
a_{i1}A_{i1}+a_{i2}A_{i2}+\cdots+a_{in}A_{in}=\sum\limits_{j=1}^n a_{ij}A_{ij} & (i=1,2,\cdots,n),\\
a_{1j}A_{1j}+a_{2j}A_{2j}+\cdots+a_{nj}A_{nj}=\sum\limits_{i=1}^n a_{ij}A_{ij} & (j=1,2,\cdots,n).
\end{cases}$$

**示例**

$$|\boldsymbol{A}|_{3\times3}\xlongequal{\text{按第 1 行展开}}a_{11}A_{11}+a_{12}A_{12}+a_{13}A_{13},$$

1 个 3 阶 $\xlongequal{\text{代价：个数增多}}$ 3 个 2 阶．

$$|\boldsymbol{A}|_{4\times4}\xlongequal{\text{按第 2 行展开}}a_{21}A_{21}+a_{22}A_{22}+a_{23}A_{23}+a_{24}A_{24},$$

1 个 4 阶 $\xlongequal{\text{代价：个数增多}}$ 4 个 3 阶．

> 注 行列式的某行（列）元素分别乘另一行（列）元素的代数余子式后再求和，结果为零．即
>
> $$a_{i1}A_{k1}+a_{i2}A_{k2}+\cdots+a_{in}A_{kn}=0,\quad i\neq k;$$
>
> $$a_{1j}A_{1k}+a_{2j}A_{2k}+\cdots+a_{nj}A_{nk}=0,\quad j\neq k.$$

**例 1.1** $D_4=\begin{vmatrix}2&-1&0&0\\0&2&-1&0\\0&0&2&-1\\-1&0&0&2\end{vmatrix}=(\quad)$．

(A) 17　　(B) 15　　(C) 13　　(D) 11

**解** 应选 (B)．

$$\begin{aligned}
D_4&=\begin{vmatrix}2&-1&0&0\\0&2&-1&0\\0&0&2&-1\\-1&0&0&2\end{vmatrix}\\
&=2\begin{vmatrix}2&-1&0\\0&2&-1\\0&0&2\end{vmatrix}+0\times(-1)^{2+1}\begin{vmatrix}-1&0&0\\0&2&-1\\0&0&2\end{vmatrix}+0\times(-1)^{3+1}\begin{vmatrix}-1&0&0\\2&-1&0\\0&0&2\end{vmatrix}-1\times(-1)^{4+1}\begin{vmatrix}-1&0&0\\2&-1&0\\0&2&-1\end{vmatrix}\\
&=16-1=15,
\end{aligned}$$

故选 (B)．

**方法总结** 高阶具体型行列式，通常找 0 元素最多的行（列），运用行列式的展开定理．

当展开到“12+1”型行列式时，就不用再展开了，用“12+1”型行列式公式即可．

### 五、几个重要的行列式

#### 1. 主对角线行列式（上（下）三角形行列式）

$$\begin{vmatrix}a_{11}&a_{12}&\cdots&a_{1n}\\0&a_{22}&\cdots&a_{2n}\\\vdots&\vdots&&\vdots\\0&0&\cdots&a_{nn}\end{vmatrix}
=\begin{vmatrix}a_{11}&0&\cdots&0\\a_{21}&a_{22}&\cdots&0\\\vdots&\vdots&&\vdots\\a_{n1}&a_{n2}&\cdots&a_{nn}\end{vmatrix}
=\begin{vmatrix}a_{11}&0&\cdots&0\\0&a_{22}&\cdots&0\\\vdots&\vdots&&\vdots\\0&0&\cdots&a_{nn}\end{vmatrix}
=\prod_{i=1}^n a_{ii}.$$

可用逆序数法证明：

$$\sum_{j_1j_2\cdots j_n}(-1)^{\tau(j_1j_2\cdots j_n)}a_{1j_1}a_{2j_2}\cdots a_{nj_n},$$

除了主对角线外，剩下所有的项，至少都会有 1 个 0 元素，故只有 1 项，且为

$$a_{11}a_{22}\cdots a_{nn}=\prod_{i=1}^n a_{ii}.$$

以 3 阶为例：

$$\begin{vmatrix}a_{11}&a_{12}&a_{13}\\0&a_{22}&a_{23}\\0&0&a_{33}\end{vmatrix}=+a_{11}a_{22}a_{33}+a_{12}a_{23}\cdot0+a_{13}\cdot0\cdot0-a_{13}a_{22}\cdot0-a_{12}\cdot0\cdot a_{33}-a_{11}\cdot a_{23}\cdot0=a_{11}a_{22}a_{33}.$$

$$\begin{vmatrix}a_{11}&0&0\\a_{21}&a_{22}&0\\a_{31}&a_{32}&a_{33}\end{vmatrix}=+a_{11}a_{22}a_{33}+0\cdot0\cdot a_{31}+0\cdot a_{21}\cdot a_{32}-0\cdot a_{22}\cdot a_{31}-0\cdot a_{21}\cdot a_{33}-a_{11}\cdot0\cdot a_{32}=a_{11}a_{22}a_{33}.$$

$$\begin{vmatrix}a_{11}&0&0\\0&a_{22}&0\\0&0&a_{33}\end{vmatrix}=+a_{11}a_{22}a_{33}+0\cdot0\cdot0+0\cdot0\cdot0-0\cdot a_{22}\cdot0-0\cdot0\cdot a_{33}-a_{11}\cdot0\cdot0=a_{11}a_{22}a_{33}.$$

#### 2. 副对角线行列式

$$\begin{vmatrix}a_{11}&\cdots&a_{1,n-1}&a_{1n}\\a_{21}&\cdots&a_{2,n-1}&0\\\vdots&&\vdots&\vdots\\a_{n1}&\cdots&0&0\end{vmatrix}
=\begin{vmatrix}0&\cdots&0&a_{1n}\\0&\cdots&a_{2,n-1}&a_{2n}\\\vdots&&\vdots&\vdots\\a_{n1}&\cdots&a_{n,n-1}&a_{nn}\end{vmatrix}
=\begin{vmatrix}0&\cdots&0&a_{1n}\\0&\cdots&a_{2,n-1}&0\\\vdots&&\vdots&\vdots\\a_{n1}&\cdots&0&0\end{vmatrix}
=(-1)^{\frac{n(n-1)}{2}}a_{1n}a_{2,n-1}\cdots a_{n1}.$$

同样，可用逆序数法证明．

除了副对角线外，剩下的所有项，至少都会有一个 0 元素，故只有一项，且为

$$(-1)^{\tau(n(n-1)\cdots1)}a_{1n}a_{2,n-1}\cdots a_{n1}=(-1)^{\frac{n(n-1)}{2}}a_{1n}a_{2,n-1}\cdots a_{n1},$$

其中

$$\tau(n(n-1)\cdots1)=(n-1)+(n-2)+\cdots+1=\frac{(n-1+1)(n-1)}{2}=\frac{n(n-1)}{2}.$$

#### 3. 拉普拉斯展开式

设 $\boldsymbol{A}$ 为 $m$ 阶矩阵，$\boldsymbol{B}$ 为 $n$ 阶矩阵，则

$$\begin{vmatrix}\boldsymbol{A}&\boldsymbol{O}\\\boldsymbol{O}&\boldsymbol{B}\end{vmatrix}
=\begin{vmatrix}\boldsymbol{A}&\boldsymbol{C}\\\boldsymbol{O}&\boldsymbol{B}\end{vmatrix}
=\begin{vmatrix}\boldsymbol{A}&\boldsymbol{O}\\\boldsymbol{C}&\boldsymbol{B}\end{vmatrix}
=|\boldsymbol{A}||\boldsymbol{B}|,$$

$$\begin{vmatrix}\boldsymbol{O}&\boldsymbol{A}\\\boldsymbol{B}&\boldsymbol{O}\end{vmatrix}
=\begin{vmatrix}\boldsymbol{C}&\boldsymbol{A}\\\boldsymbol{B}&\boldsymbol{O}\end{vmatrix}
=\begin{vmatrix}\boldsymbol{O}&\boldsymbol{A}\\\boldsymbol{B}&\boldsymbol{C}\end{vmatrix}
=(-1)^{mn}|\boldsymbol{A}||\boldsymbol{B}|.$$

**示例**

$$\begin{bmatrix}
\begin{matrix}1&0&1\\2&0&4\\5&1&1\end{matrix}&\begin{matrix}0&0\\0&0\\0&0\end{matrix}\\
\begin{matrix}0&0&0\\0&0&0\end{matrix}&\begin{matrix}2&3\\7&9\end{matrix}
\end{bmatrix}
=\begin{bmatrix}\boldsymbol{A}_{3\times3}&\boldsymbol{O}\\\boldsymbol{O}&\boldsymbol{B}_{2\times2}\end{bmatrix}.$$

> 注 1　$\begin{bmatrix}0&0&0\\0&0&0\end{bmatrix}$ 与 $\begin{bmatrix}0&0\\0&0\end{bmatrix}$ 均可用矩阵 $\boldsymbol{O}$ 表示．
>
> 注 2　以后称以上 12 个行列式为“基本形”行列式，加上下面的“4. 范德蒙德行列式”，简称为“12+1”型行列式．

#### 4. 范德蒙德行列式

$$\begin{vmatrix}
1&1&\cdots&1\\
x_1&x_2&\cdots&x_n\\
x_1^2&x_2^2&\cdots&x_n^2\\
\vdots&\vdots&&\vdots\\
x_1^{n-1}&x_2^{n-1}&\cdots&x_n^{n-1}
\end{vmatrix}
=\prod_{1\leqslant j<i\leqslant n}(x_i-x_j).$$

**示例 1**

$$D_3=\begin{vmatrix}1&1&1\\x_1&x_2&x_3\\x_1^2&x_2^2&x_3^2\end{vmatrix}
=\begin{vmatrix}x_1^0&x_2^0&x_3^0\\x_1^1&x_2^1&x_3^1\\x_1^2&x_2^2&x_3^2\end{vmatrix}
=(x_3-x_2)(x_3-x_1)(x_2-x_1).$$

**示例 2**

$$\begin{vmatrix}1&a&a^2\\1&b&b^2\\1&c&c^2\end{vmatrix}
\xlongequal{\text{性质 1}}
\begin{vmatrix}1&1&1\\a&b&c\\a^2&b^2&c^2\end{vmatrix}
=(c-b)(c-a)(b-a).$$

**总结** 行列式的计算方法

- （1）几何画图，基本行不通，一般是定性分析．（不推荐）
- （2）行列式的七大性质．
- （3）逆序数法 → 某一项．
- （4）展开公式
  - ① 用性质：化出尽可能多的 0；
  - ② 通过性质 + 展开公式 → 基本形（“12+1”型）；
  - ③ 找差别不大的行作变换；
  - ④ 找规律（比如范德蒙德行列式）；
  - ⑤ 归纳法／递推法：低阶 → 高阶（a. $n=1$；b. $n=k$；c. $n=k+1$）；高阶 → 低阶（$D_n$ 与 $D_{n-1}$ 的关系）．

### 六、具体型行列式的计算

#### 1. 化为基本形 → “12+1”型

**例 1.2** 计算行列式 $\begin{vmatrix}1&1&1&1\\1&2&0&0\\1&0&3&0\\1&0&0&4\end{vmatrix}$．

**分析** 此为爪形行列式，与三角行列式相似，属于必会题目．

**解**

$$\begin{aligned}
\begin{vmatrix}1&1&1&1\\1&2&0&0\\1&0&3&0\\1&0&0&4\end{vmatrix}
&=2\times3\times4\begin{vmatrix}1&1&1&1\\\frac12&1&0&0\\\frac13&0&1&0\\\frac14&0&0&1\end{vmatrix}\\
&=24\begin{vmatrix}1-\frac12-\frac13-\frac14&0&0&0\\\frac12&1&0&0\\\frac13&0&1&0\\\frac14&0&0&1\end{vmatrix}\\
&=24\times\left(1-\frac12-\frac13-\frac14\right)=24-12-8-6=-2.
\end{aligned}$$

**方法总结** 本题的行列式是“爪形行列式”（除了第 1 列、第 1 行及主对角线元素，其余元素均为零的行列式），这种行列式都可以利用行列式的性质化为“基本形”行列式．→ 利用斜爪消竖爪或平爪，即用 $a_{ii}$ 消 $a_{i1}$ 或 $a_{1i}$ 为 0．

**必背行列式** 四种爪形行列式．

**例 1.3** 行列式

$$\begin{vmatrix}1&-1&1&x-1\\1&-1&x+1&-1\\1&x-1&1&-1\\x+1&-1&1&-1\end{vmatrix}=\underline{\hspace{2cm}}.$$

**分析** 此行列式中虽包含未知数 $x$，但仍可将其看作常数，计算此 4 阶具体型行列式．不难发现，此行列式非爪形行列式，且每行元素差别不大，可考虑用行列式“倍加”性质解题，属于必会题目．

**解** 应填 $x^4$．

$$\begin{aligned}
\begin{vmatrix}1&-1&1&x-1\\1&-1&x+1&-1\\1&x-1&1&-1\\x+1&-1&1&-1\end{vmatrix}
&\xlongequal{\text{第 1 行的 }1\text{ 倍加至第 4 行，}(-1)\text{ 倍分别加至第 2、3、4 行}}
\begin{vmatrix}1&-1&1&x-1\\0&0&x&-x\\0&x&0&-x\\x&0&0&0\end{vmatrix}\\
&=(-1)^{\frac{4(4-1)}{2}}\cdot x^4=x^4.
\end{aligned}$$

**方法总结** 当行列式的行元素差别不大，且第 1 列元素大部分相同时，则：

① 将第 1 行的 $(-1)$ 倍加至其余行，化简行列式；

② 对化简整理后的行列式利用行列式的性质，将其化为“12+1”型行列式．

**必背行列式** （*）处来自

$$\begin{vmatrix}a_{11}&a_{12}&\cdots&a_{1,n-1}&a_{1n}\\a_{21}&a_{22}&\cdots&a_{2,n-1}&0\\\vdots&\vdots&&\vdots&\vdots\\a_{n1}&0&\cdots&0&0\end{vmatrix}=(-1)^{\frac{n(n-1)}{2}}a_{1n}a_{2,n-1}\cdots a_{n1}.$$

**例 1.4** 计算 $n$ 阶行列式

$$D_n=\begin{vmatrix}a&b&b&\cdots&b\\b&a&b&\cdots&b\\b&b&a&\cdots&b\\\vdots&\vdots&\vdots&&\vdots\\b&b&b&\cdots&a\end{vmatrix}.$$

**分析** 先找行列式规律．不难发现，此 $n$ 阶行列式每行元素差别不大，故可用上题思路解题．但更精确一点，会发现每行元素都是由 1 个 $a$，$n-1$ 个 $b$ 构成，故每行元素相加，和都相等，即此为“行和相等”行列式．

**解**（主流方法）

把各列都加到第 1 列，提出公因子 $[a+(n-1)b]$，再把第 1 行的 $(-1)$ 倍加至其余各行，化为上三角形行列式：

$$\begin{aligned}
D_n&=\begin{vmatrix}a&b&b&\cdots&b\\b&a&b&\cdots&b\\b&b&a&\cdots&b\\\vdots&\vdots&\vdots&&\vdots\\b&b&b&\cdots&a\end{vmatrix}
=\begin{vmatrix}a+(n-1)b&b&b&\cdots&b\\a+(n-1)b&a&b&\cdots&b\\a+(n-1)b&b&a&\cdots&b\\\vdots&\vdots&\vdots&&\vdots\\a+(n-1)b&b&b&\cdots&a\end{vmatrix}\\
&=[a+(n-1)b]\begin{vmatrix}1&b&b&\cdots&b\\1&a&b&\cdots&b\\1&b&a&\cdots&b\\\vdots&\vdots&\vdots&&\vdots\\1&b&b&\cdots&a\end{vmatrix}
=[a+(n-1)b]\begin{vmatrix}1&b&b&\cdots&b\\0&a-b&0&\cdots&0\\0&0&a-b&\cdots&0\\\vdots&\vdots&\vdots&&\vdots\\0&0&0&\cdots&a-b\end{vmatrix}\\
&=[a+(n-1)b](a-b)^{n-1}.
\end{aligned}$$

**方法总结** 当行列式中每行（列）元素之和相等时，将其余各列（行）加到第 1 列（行），然后提出公因子是可取的方法．

**必背行列式** 这类字母抽象型行列式具有代表性．如

（1）当 $a=0$，$b=1$ 时，

$$\begin{vmatrix}0&1&1&\cdots&1\\1&0&1&\cdots&1\\1&1&0&\cdots&1\\\vdots&\vdots&\vdots&&\vdots\\1&1&1&\cdots&0\end{vmatrix}_{n\times n}=(n-1)(-1)^{n-1};$$

（注：此类行列式对应方程组的系数矩阵行列式，即 $0\cdot x_1+1\cdot x_2+\cdots+1\cdot x_n=0$，$1\cdot x_1+0\cdot x_2+\cdots+1\cdot x_n=0$，……，$1\cdot x_1+1\cdot x_2+\cdots+0\cdot x_n=0$ 的系数矩阵．）

当 $a=2$，$b=1$ 时，

$$\begin{vmatrix}2&1&1&\cdots&1\\1&2&1&\cdots&1\\1&1&2&\cdots&1\\\vdots&\vdots&\vdots&&\vdots\\1&1&1&\cdots&2\end{vmatrix}_{n\times n}=n+1.$$

（2）当 $a=x$ 时，

$$\begin{vmatrix}x&b&b&\cdots&b\\b&x&b&\cdots&b\\b&b&x&\cdots&b\\\vdots&\vdots&\vdots&&\vdots\\b&b&b&\cdots&x\end{vmatrix}_{n\times n}=[x+(n-1)b](x-b)^{n-1}.$$

若视 $x$ 为变量，$b$ 为常数，则行列式是 $x$ 的 $n$ 次多项式，其根是 $x_1=x_2=\cdots=x_{n-1}=b$，$x_n=(1-n)b$．

当 $a$ 取 $\lambda-a$ 时，

$$\begin{vmatrix}\lambda-a&b&b&\cdots&b\\b&\lambda-a&b&\cdots&b\\b&b&\lambda-a&\cdots&b\\\vdots&\vdots&\vdots&&\vdots\\b&b&b&\cdots&\lambda-a\end{vmatrix}_{n\times n}=[\lambda-a+(n-1)b](\lambda-a-b)^{n-1}.$$

若视 $\lambda$ 为变量，$a,b$ 为常数，则行列式是 $\lambda$ 的 $n$ 次多项式，其根是 $\lambda_1=\lambda_2=\cdots=\lambda_{n-1}=a+b$，$\lambda_n=a-(n-1)b$．

（3）当 $a$ 在副对角线上时，

$$G_n=\begin{vmatrix}b&b&\cdots&b&a\\b&b&\cdots&a&b\\\vdots&\vdots&\iddots&\vdots&\vdots\\b&a&\cdots&b&b\\a&b&\cdots&b&b\end{vmatrix}
\xlongequal{(*)}
(-1)^{\frac{n(n-1)}{2}}\begin{vmatrix}a&b&\cdots&b&b\\b&a&\cdots&b&b\\\vdots&\vdots&&\vdots&\vdots\\b&b&\cdots&a&b\\b&b&\cdots&b&a\end{vmatrix}
=(-1)^{\frac{n(n-1)}{2}}[a+(n-1)b](a-b)^{n-1}.$$

（*）处是将最后 1 列和前面相邻列对换，对换 $n-1$ 次到第 1 列，再将最新的行列式的最后 1 列和相邻列对换，对换 $n-2$ 次到第 2 列，……，直到换成 $D_n$，共交换

$$(n-1)+(n-2)+\cdots+1=\frac{n(n-1)}{2}$$

次，故得

$$G_n=(-1)^{\frac{n(n-1)}{2}}[a+(n-1)b](a-b)^{n-1}.$$

注意，上述结果不要当作公式去记忆，而是要会分析行列式中元素分布的规律性，并掌握相应的计算方法．

> **总结**　行列式只有 2 个方面的问题：
>
> ① 有规律的：考试考 $n$ 阶（$n$ 可以很大）→ 可总结规律 ⇒ 得到公式．★ 所有有规律的行列式，将公式总结出来，记住即可，推理不用掌握．
>
> ② 无规律的：以 3 阶为主，最多 4 阶 → 不需要公式 ⇒ 化为“12+1”型即可．

**例 1.5** 计算行列式

$$D_4=\begin{vmatrix}a_1&0&0&b_1\\0&a_2&b_2&0\\0&b_3&a_3&0\\b_4&0&0&a_4\end{vmatrix}.$$

**分析** 此行列式属于“有规律的”，称为“X”型，属于必会题目．不难看出，“0”元素是分散的，想办法集中起来，方法不唯一．行列式的问题不必担心，要么有规律，要么低阶无规律，不会在行列式的计算上为难大家．

**解**

$$\begin{aligned}
D_4&=\begin{vmatrix}a_1&0&0&b_1\\0&a_2&b_2&0\\0&b_3&a_3&0\\b_4&0&0&a_4\end{vmatrix}
=(-1)\begin{vmatrix}a_1&b_1&0&0\\0&0&b_2&a_2\\0&0&a_3&b_3\\b_4&a_4&0&0\end{vmatrix}
=(-1)\times(-1)\begin{vmatrix}a_1&b_1&0&0\\b_4&a_4&0&0\\0&0&a_3&b_3\\0&0&b_2&a_2\end{vmatrix}\\
&=\begin{vmatrix}a_1&b_1\\b_4&a_4\end{vmatrix}\begin{vmatrix}a_3&b_3\\b_2&a_2\end{vmatrix}\\
&=(a_1a_4-b_1b_4)(a_2a_3-b_2b_3)\\
&=a_1a_2a_3a_4+b_1b_2b_3b_4-a_1b_2b_3a_4-b_1a_2a_3b_4.
\end{aligned}$$

> **注** 注意，
>
> $$\begin{vmatrix}a_1&0&0&b_1\\0&a_2&b_2&0\\0&b_3&a_3&0\\b_4&0&0&a_4\end{vmatrix}=a_1a_2a_3a_4-b_1b_2b_3b_4$$
>
> 是错误的．不要当作 2 阶行列式计算．展开式共有 4 项，且副对角线元素乘积的那一项取正号．

**总结** ① 若行列式为“X”型，则

a. 主副对角线上元素相同，

$$\begin{vmatrix}a&&&b\\&\ddots&\iddots&\\&\iddots&\ddots&\\b&&&a\end{vmatrix}_{2n}=(a^2-b^2)^n.$$

b. 主副对角线上元素不同，

$$\begin{vmatrix}a_1&&&b_1\\&\ddots&\iddots&\\&b_k&a_k&\\&b_{k+1}&a_{k+1}&\\\iddots&\ddots&&\\b_{2k}&&&a_{2k}\end{vmatrix}_{2k}=\prod_{i=1}^k(a_i a_{2k+1-i}-b_i b_{2k+1-i}).$$

当 $2k=4$，即 $k=2$ 时，$D_4=\prod\limits_{i=1}^2(a_i a_{5-i}-b_i b_{5-i})=(a_1a_4-b_1b_4)(a_2a_3-b_2b_3)$．

以上两个公式通常用于后续矩阵的正定问题、二次型问题，而非只用于计算行列式．

② 如类对称（主对角线元素相同，左下、右上各元素相同）行列式，可通过递推法、归纳法计算．

$$\begin{vmatrix}a&b&\cdots&b\\c&a&\cdots&b\\\vdots&\vdots&&\vdots\\c&c&\cdots&a\end{vmatrix}_n=
\begin{cases}
[a+(n-1)b](a-b)^{n-1},&b=c,\\[6pt]
\dfrac{b(a-c)^n-c(a-b)^n}{b-c},&b\neq c.
\end{cases}$$

（行和相等：其余所有列加到第 1 列，提出公因式，然后从上面往下加，化为右上三角形行列式．不需要背诵结果，多用几次就记住了．）

例如，当 $x+1\neq0$ 时，

$$\begin{vmatrix}1&x&\cdots&x\\-1&1&\cdots&x\\\vdots&\vdots&&\vdots\\-1&-1&\cdots&1\end{vmatrix}_n=\frac{x\cdot2^n+1\cdot(1-x)^n}{x+1}.$$

**例 1.6** 计算行列式

$$\begin{vmatrix}a&b&c\\a^2&b^2&c^2\\b+c&a+c&a+b\end{vmatrix}.$$

**分析** 将第 1 行加到第 3 行，即可产生规律．

**解**

$$\begin{aligned}
\begin{vmatrix}a&b&c\\a^2&b^2&c^2\\b+c&a+c&a+b\end{vmatrix}
&\xlongequal{\text{第 1 行加到第 3 行}}
\begin{vmatrix}a&b&c\\a^2&b^2&c^2\\a+b+c&a+b+c&a+b+c\end{vmatrix}\\
&=(a+b+c)\begin{vmatrix}a&b&c\\a^2&b^2&c^2\\1&1&1\end{vmatrix}
=(a+b+c)(-1)^2\begin{vmatrix}1&1&1\\a&b&c\\a^2&b^2&c^2\end{vmatrix}\\
&=(a+b+c)(b-a)(c-b)(c-a).
\end{aligned}$$

> **拓展**　范德蒙德行列式实际用处：研究二次函数 $f(x)$（可表示质点的运动轨迹、发射导弹的运动轨迹）的表达式．
>
> 例如，已知质点 $(x,y)$ 的运动轨迹为 $f(x)=a+bx+cx^2$，现有 3 个点 $(x_1,y_1)$、$(x_2,y_2)$、$(x_3,y_3)$ 在曲线 $y=f(x)$ 上，求 $f(x)$ 表达式．
>
> 代入 3 个点得到方程组：
>
> $$\begin{cases}a+bx_1+cx_1^2=y_1,\\a+bx_2+cx_2^2=y_2,\\a+bx_3+cx_3^2=y_3,\end{cases}$$
>
> 由点积法
>
> $$\begin{bmatrix}1&x_1&x_1^2\\1&x_2&x_2^2\\1&x_3&x_3^2\end{bmatrix}\begin{bmatrix}a\\b\\c\end{bmatrix}=\begin{bmatrix}y_1\\y_2\\y_3\end{bmatrix},$$
>
> 记作 $\boldsymbol{A}\boldsymbol{x}=\boldsymbol{b}$（矩阵作用于向量，得到的新向量）．若 $\boldsymbol{A}$ 可逆，两端同时左乘 $\boldsymbol{A}^{-1}$，可得 $\boldsymbol{A}^{-1}\boldsymbol{A}\boldsymbol{x}=\boldsymbol{A}^{-1}\boldsymbol{b}$，即 $\boldsymbol{x}=\boldsymbol{A}^{-1}\boldsymbol{b}$．
>
> 其中系数行列式为 $\begin{vmatrix}1&x_1&x_1^2\\1&x_2&x_2^2\\1&x_3&x_3^2\end{vmatrix}$，且 $\begin{bmatrix}a\\b\\c\end{bmatrix}$ 相当于自变量．

#### 2. 递推法 → 建立 $D_n$ 与 $D_{n-1}$ 的关系式，实现递推

① 元素分布规律相同；② $D_{n-1}$ 比 $D_n$ 少一阶．

- **递推法**（涉及更复杂的情况用此方法）：给出 $n$ 阶，推 $n-1$ 阶、$n-2$ 阶，……，一直往下推，推到首项的表达式（即 1 阶的情况）．
- **数学归纳法**：从 1 阶、2 阶，……，找到基本规律，然后往上（即高阶）假设，假设命题对 $n=k-1$ 时成立，最后证明命题对 $n=k$ 时成立．

递推法和数学归纳法 是两个方向．

**例 1.7**

$$D_4=\begin{vmatrix}1-a&a&0&0\\-1&1-a&a&0\\0&-1&1-a&a\\0&0&-1&1-a\end{vmatrix}=(\quad).$$

(A) $a^4+2a^3+6a^2+2a+1$　　(B) $a^4-2a^3+6a^2+a$

(C) $a^4+a^3+a^2+a+1$　　　　(D) $a^4-a^3+a^2-a+1$

**分析** 称此类型行列式为宽对角行列式．

**解** 应选 (D)．

对这类行列式，适宜采用递推法计算．计算的关键是找到上、下阶行列式之间的关系式，即递推公式．

经“倍加”后按第 4 行展开，得

$$\begin{aligned}
D_4&=(-1)^{4+1}\cdot(-a)\begin{vmatrix}a&0&0\\1-a&a&0\\-1&1-a&a\end{vmatrix}+D_3\\
&=a^4+D_3=a^4-a^3+D_2=a^4-a^3+a^2+D_1\\
&=a^4-a^3+a^2-a+1,
\end{aligned}$$

故选 (D)．

> **注 1**　本题也可考虑用归纳法．考虑到行列式排列有序，可以从低阶计算，逐步升阶找出规律．由
>
> $$D_1=1-a,\quad D_2=\begin{vmatrix}1-a&a\\-1&1-a\end{vmatrix}=1-a+a^2,$$
>
> $$D_3=\begin{vmatrix}1-a&a&0\\-1&1-a&a\\0&-1&1-a\end{vmatrix}=(1-a)D_2-1\times(-1)^{2+1}a(1-a)=1-a+a^2-a^3,$$
>
> 可类推得 $D_4=a^4-a^3+a^2-a+1$，故选 (D)．

> **注 2**　对于 $n$ 阶行列式，记 $\Delta=k^2-4bc$，有
>
> $$\begin{vmatrix}k&b&&\\c&\ddots&\ddots&\\&\ddots&\ddots&b\\&&c&k\end{vmatrix}_n=
> \begin{cases}
> (n+1)\left(\dfrac{k}{2}\right)^n,&k^2=4bc,\\[8pt]
> \dfrac{(k+\sqrt{\Delta})^{n+1}-(k-\sqrt{\Delta})^{n+1}}{2^{n+1}\sqrt{\Delta}},&k^2\neq4bc.
> \end{cases}$$
>
> 将此结论用于例 1.7，当 $a=-1$ 时，$(1-a)^2=-4a$，$D_4=(4+1)\left(\dfrac{1-a}{2}\right)^4=5$．当 $a\neq-1$ 时，$(1-a)^2\neq-4a$，$\Delta=(1-a)^2+4a=(1+a)^2$，则
>
> $$D_4=\frac{(1-a+|1+a|)^5-(1-a-|1+a|)^5}{2^5|1+a|}=\frac{2^5+2^5a^5}{2^5(1+a)}=\frac{1+a^5}{1+a}.$$
>
> 再如（真题中考过），
>
> $$\begin{vmatrix}2a&a^2&&\\1&\ddots&\ddots&\\&\ddots&\ddots&a^2\\&&1&2a\end{vmatrix}_n=(n+1)\left(\frac{2a}{2}\right)^n=(n+1)a^n.$$

#### 3. 行列式表示的函数和方程

（行列式在特殊情况下是数字，考研线代试题中大多是 $\lambda$ 的函数，即关于 $\lambda$ 的多项式．）

这类问题的行列式元素 $a_{ij}$ 往往不是具体数值，而是含 $x$ 或 $\lambda$ 等的函数，可能会在计算之外给考生带来新的困难和麻烦，自然也会给命题人带来新的角度．请考生重视对此类问题的研究．

（若 $a_{ij}$ 是具体数值，则行列式也是一个具体数值．若 $a_{ij}$ 是含有 $x$ 或 $\lambda$ 等的函数，则行列式可能是自变量为 $x$ 或 $\lambda$ 等的函数．）

**例 1.8** 设 $f(x)=\begin{vmatrix}1&0&x\\1&2&x^2\\1&3&x^3\end{vmatrix}$，求 $f(x+1)-f(x)$．

**分析** 属于无规律的行列式．

**解**

$$\begin{aligned}
f(x+1)-f(x)&=\begin{vmatrix}1&0&x+1\\1&2&(x+1)^2\\1&3&(x+1)^3\end{vmatrix}-\begin{vmatrix}1&0&x\\1&2&x^2\\1&3&x^3\end{vmatrix}\\
&=\begin{vmatrix}1&0&x+1\\1&2&x^2+2x+1\\1&3&x^3+3x^2+3x+1\end{vmatrix}-\begin{vmatrix}1&0&x\\1&2&x^2\\1&3&x^3\end{vmatrix}\\
&=\begin{vmatrix}1&0&1\\1&2&2x+1\\1&3&3x^2+3x+1\end{vmatrix}\\
&=\begin{vmatrix}1&0&0\\1&2&0\\1&3&3x^2\end{vmatrix}=6x^2.
\end{aligned}$$

（注意：行列式只有对应的某一列（行）不同时才可加减（单行（列）的可加/拆性）．）

> **注** 函数可以用含有变量的行列式表示，因此，对这类行列式当然也可以求极限、导数、积分等，如本题 $[f(x+1)-f(x)]'=(6x^2)'=12x$，$\int[f(x+1)-f(x)]\mathrm{d}x=2x^3+C$．

**例 1.9** 设关于 $\lambda$ 的方程

$$\begin{vmatrix}\lambda-1&-2&3\\1&\lambda-4&3\\-1&a&\lambda-5\end{vmatrix}=0$$

有二重根，求参数 $a$ 的值．

**分析** （1）涉及后面矩阵关于特征值、特征向量的问题．

★★★（2）特征值、特征向量的出现才会真正展现线性代数的用途．

（3）3 阶无规律的行列式需要自己找相同的或相反的元素，优先处理变成 0．

**解**

$$\begin{aligned}
\begin{vmatrix}\lambda-1&-2&3\\1&\lambda-4&3\\-1&a&\lambda-5\end{vmatrix}
&\xlongequal{\text{第 2 行 }(-1)\text{ 倍加至第 1 行}}
\begin{vmatrix}\lambda-2&2-\lambda&0\\1&\lambda-4&3\\-1&a&\lambda-5\end{vmatrix}\\
&\xlongequal{\text{第 2 列加到第 3 列}}
\begin{vmatrix}\lambda-2&0&0\\1&\lambda-3&3\\-1&a-1&\lambda-5\end{vmatrix}\\
&=(\lambda-2)\left[(\lambda-3)(\lambda-5)-3(a-1)\right]\\
&=(\lambda-2)(\lambda^2-8\lambda+18-3a)=0.
\end{aligned}$$

① 若 $\lambda=2$ 是二重根，则

$$(\lambda^2-8\lambda+18-3a)\big|_{\lambda=2}=4-16+18-3a=0,$$

得 $a=2$，经验证 $\lambda=2$ 是二重根．

② 若 $\lambda=2$ 不是二重根，则 $\lambda^2-8\lambda+18-3a=0$ 有两个相等的根，故

$$\Delta=(-8)^2-4(18-3a)=0,$$

得 $a=\dfrac{2}{3}$．此时，$\lambda=4$ 是二重根．

综上所述，$a=2$ 或 $a=\dfrac{2}{3}$．

### 七、抽象型行列式的计算

（函数可以用含有变量的行列式表示，因此，对这类行列式当然也可以求极限、导数、积分等．）

对于公式 $|\boldsymbol{A}\boldsymbol{B}|=|\boldsymbol{A}||\boldsymbol{B}|$，从变换的角度来看：

- $\boldsymbol{B}\boldsymbol{X}$：$\boldsymbol{B}$ 作用在 $\boldsymbol{X}$ 上，相当于作一次图像的变换；
- $\boldsymbol{A}(\boldsymbol{B}\boldsymbol{X})$：$\boldsymbol{A}$ 作用在 $\boldsymbol{B}\boldsymbol{X}$ 上，相当于再作一次图像的变换．

上述过程相似于高等数学中的复合函数 $f[g(x)]$：$g$ 先作用在 $x$ 上，$f$ 再作用在 $g(x)$ 上，作用顺序都是从右向左．

**示例 1** 对于第 0 讲中讲过的拉伸变换 $\boldsymbol{A}=\begin{bmatrix}2&0\\0&1\end{bmatrix}$ 和对称变换 $\boldsymbol{B}=\begin{bmatrix}1&0\\0&-1\end{bmatrix}$，若先把 $\boldsymbol{B}$ 作用在图片 $\boldsymbol{X}$ 上，相当于作了一次对称变换，如图 1-16(a) 所示，再把 $\boldsymbol{A}$ 作用在图片 $\boldsymbol{B}\boldsymbol{X}$ 上，相当于作了一次拉伸变换，如图 1-16(b) 所示．若调换作用顺序，先把 $\boldsymbol{A}$ 作用在 $\boldsymbol{X}$ 上，作一次拉伸变换，如图 1-16(c) 所示，再把 $\boldsymbol{B}$ 作用在 $\boldsymbol{A}\boldsymbol{X}$ 上，作一次对称变换，如图 1-16(d) 所示．

> 图 1-16：对称变换与拉伸变换的复合顺序（a）$B$ 作用在 $X$ 上（对称变换）；（b）$A$ 作用在 $BX$ 上，再作拉伸变换；（c）$A$ 作用在 $X$ 上（拉伸变换）；（d）$B$ 作用在 $AX$ 上，再作对称变换．

比较图 1-16(b) 与图 1-16(d) 可以看出，两种变换顺序的效果是一样的，即 $\boldsymbol{A}\boldsymbol{B}\boldsymbol{X}=\boldsymbol{B}\boldsymbol{A}\boldsymbol{X}$，这是因为此时恰好有 $\boldsymbol{A}\boldsymbol{B}=\boldsymbol{B}\boldsymbol{A}$，即

$$\begin{bmatrix}2&0\\0&1\end{bmatrix}\begin{bmatrix}1&0\\0&-1\end{bmatrix}=\begin{bmatrix}2&0\\0&-1\end{bmatrix}=\begin{bmatrix}1&0\\0&-1\end{bmatrix}\begin{bmatrix}2&0\\0&1\end{bmatrix}.$$

那么，对于任意的两个变换，调整顺序前后，是不是都有相同的效果呢？当然不是了．

**示例 2** 对于第 0 讲中讲过的拉伸变换 $\boldsymbol{A}=\begin{bmatrix}2&0\\0&1\end{bmatrix}$ 和剪切变换 $\boldsymbol{B}=\begin{bmatrix}1&0\\-1&1\end{bmatrix}$，先剪切变换再拉伸变换（即 $\boldsymbol{A}\boldsymbol{B}$）和先拉伸变换再剪切变换（即 $\boldsymbol{B}\boldsymbol{A}$）的作用效果是不同的，如图 1-17 所示．这是因为

$$\boldsymbol{A}\boldsymbol{B}=\begin{bmatrix}2&0\\0&1\end{bmatrix}\begin{bmatrix}1&0\\-1&1\end{bmatrix}=\begin{bmatrix}2&0\\-1&1\end{bmatrix},$$

而

$$\boldsymbol{B}\boldsymbol{A}=\begin{bmatrix}1&0\\-1&1\end{bmatrix}\begin{bmatrix}2&0\\0&1\end{bmatrix}=\begin{bmatrix}2&0\\-2&1\end{bmatrix},$$

显然 $\boldsymbol{A}\boldsymbol{B}\neq\boldsymbol{B}\boldsymbol{A}$．

> 图 1-17：剪切变换与拉伸变换的复合顺序（a）$B$ 作用在 $X$ 上（剪切变换）；（b）$A$ 作用在 $BX$ 上，再作拉伸变换；（c）$A$ 作用在 $X$ 上（拉伸变换）；（d）$B$ 作用在 $AX$ 上，再作剪切变换．

**总结** 矩阵中的运算，$\boldsymbol{A}\boldsymbol{B}=\boldsymbol{B}\boldsymbol{A}$ 不一定成立，这从变换的角度来看很容易理解．而中学代数中，$ab=ba$ 一定成立．

若 $\boldsymbol{A},\boldsymbol{B}$ 均为方阵，则 $|\boldsymbol{A}\boldsymbol{B}|=|\boldsymbol{A}||\boldsymbol{B}|$ 的意义为

$$\begin{aligned}
\text{复合变换之后的面积测度 }|\boldsymbol{A}\boldsymbol{B}|&=\boldsymbol{A}\text{ 的面积值 }|\boldsymbol{A}|\times\boldsymbol{B}\text{ 的面积值 }|\boldsymbol{B}|\\
&=\boldsymbol{B}\text{ 的面积值 }|\boldsymbol{B}|\times\boldsymbol{A}\text{ 的面积值 }|\boldsymbol{A}|\\
&=|\boldsymbol{B}\boldsymbol{A}|.
\end{aligned}$$

**例 1.10** 已知 4 阶行列式 $|\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3,\boldsymbol{\beta}|=a$，$|\boldsymbol{\beta}+\boldsymbol{\gamma},\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3,\boldsymbol{\alpha}_1|=b$，则 $|\boldsymbol{\alpha}_2+\boldsymbol{\alpha}_3,\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_3,\boldsymbol{\gamma}|=\underline{\hspace{2cm}}$．

**分析** 此题为抽象型行列式（行列式中元素未知，仅仅把 4 个列用向量表示）．已知两个抽象型行列式的值，去求另一个抽象型行列式的值，属于抽象型行列式的基本问题．现在寻找列与列之间的关系，显然，所求的行列式可以利用行列式的单列可拆性．

**解** 应填 $a+b$．

$$|\boldsymbol{\alpha}_2+\boldsymbol{\alpha}_3,\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_3,\boldsymbol{\gamma}|=|\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_3,\boldsymbol{\gamma}|+|\boldsymbol{\alpha}_3,\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_3,\boldsymbol{\gamma}|,\tag{*}$$

同理，$|\boldsymbol{\beta}+\boldsymbol{\gamma},\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3,\boldsymbol{\alpha}_1|=|\boldsymbol{\beta},\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3,\boldsymbol{\alpha}_1|+|\boldsymbol{\gamma},\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3,\boldsymbol{\alpha}_1|=b$，其中 $|\boldsymbol{\beta},\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3,\boldsymbol{\alpha}_1|$ 与题干中 $|\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3,\boldsymbol{\beta}|$ 的顺序不同，但可通过行列式性质把列互换．

对于 $|\boldsymbol{\beta},\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3,\boldsymbol{\alpha}_1|=-|\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3,\boldsymbol{\beta}|=-a$，故有 $b=-a+|\boldsymbol{\gamma},\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3,\boldsymbol{\alpha}_1|$，即

$$|\boldsymbol{\gamma},\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3,\boldsymbol{\alpha}_1|=a+b.\tag{**}$$

对（*）式等号右边第一个式子作列变换，

$$|\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_3,\boldsymbol{\gamma}|=-|\boldsymbol{\gamma},\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_3,\boldsymbol{\alpha}_2|=|\boldsymbol{\gamma},\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3,\boldsymbol{\alpha}_1|\xlongequal{\text{结合（**）式}}=a+b.$$

然后，看（*）式等号右边第二个式子 $|\boldsymbol{\alpha}_3,\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_3,\boldsymbol{\gamma}|$，第 1，3 列相等，根据行列式性质，两列成比例，行列式为 0，故（*）式等号右边第二个式子为 0．

综上，本题结果为 $a+b$．

**总结** 线性代数比高等数学的解题方法更容易训练．盯住要求的，转化为与已知有联系的，一步步去解决．

> **注** 高阶带字母行列式，通常指 4 阶及 4 阶以上带字母的行列式，比较抽象．有两种基本类型，一种与高阶数值型行列式类似，元素排列有序，有一定规律性，且计算有一定规律，可通过初等变换最终化为三角形行列式定值，这类题一般阶数不大，即使大一些，但计算量不大，大家通过一定练习即可掌握．另一种如本题，主要通过行、列变换，与已知行列式对应，代值计算．

**例 1.11** 设 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3$ 均为 3 维列向量，已知

$$\boldsymbol{A}=[\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3],\quad \boldsymbol{B}=[\boldsymbol{\alpha}_1-\boldsymbol{\alpha}_2+2\boldsymbol{\alpha}_3,\ 2\boldsymbol{\alpha}_1+3\boldsymbol{\alpha}_2-5\boldsymbol{\alpha}_3,\ \boldsymbol{\alpha}_1+2\boldsymbol{\alpha}_2-\boldsymbol{\alpha}_3],$$

且 $|\boldsymbol{A}|=2$，则 $|\boldsymbol{B}-\boldsymbol{A}|=\underline{\hspace{2cm}}$．

**分析** 本题 $\boldsymbol{A}$，$\boldsymbol{B}$ 都是 3 维列向量拼起来的矩阵，虽然也是抽象的列与列之间的关系，但与上题不同，本题希望考生掌握向量与向量之间点积（内积）的情况．来实践一下，如果能够凑出来两个方阵相乘，那么 $|\boldsymbol{A}\boldsymbol{B}|=|\boldsymbol{A}|\cdot|\boldsymbol{B}|$（此公式考试常用）．

**解** 应填 10．

$$\boldsymbol{B}-\boldsymbol{A}=[-\boldsymbol{\alpha}_2+2\boldsymbol{\alpha}_3,\ 2\boldsymbol{\alpha}_1+2\boldsymbol{\alpha}_2-5\boldsymbol{\alpha}_3,\ \boldsymbol{\alpha}_1+2\boldsymbol{\alpha}_2-2\boldsymbol{\alpha}_3],$$

$$\begin{aligned}
|\boldsymbol{B}-\boldsymbol{A}|&=|-\boldsymbol{\alpha}_2+2\boldsymbol{\alpha}_3,\ 2\boldsymbol{\alpha}_1+2\boldsymbol{\alpha}_2-5\boldsymbol{\alpha}_3,\ \boldsymbol{\alpha}_1+2\boldsymbol{\alpha}_2-2\boldsymbol{\alpha}_3|\\
&\xlongequal{(*)}|\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3|\begin{vmatrix}0&2&1\\-1&2&2\\2&-5&-2\end{vmatrix}\\
&=|\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3|\begin{vmatrix}0&2&1\\-1&2&2\\2&-5&-2\end{vmatrix},
\end{aligned}$$

其中 $|\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3|=|\boldsymbol{A}|=2$．又

$$\begin{vmatrix}0&2&1\\-1&2&2\\2&-5&-2\end{vmatrix}
\xlongequal{\text{第 2 行的 2 倍加到第 3 行}}
\begin{vmatrix}0&2&1\\-1&2&2\\0&-1&2\end{vmatrix}
=\begin{vmatrix}2&1\\-1&2\end{vmatrix}=5,$$

故 $|\boldsymbol{B}-\boldsymbol{A}|=10$．

> **补充** 设 $\boldsymbol{A}=\begin{bmatrix}a&b\\c&d\end{bmatrix}$，$\boldsymbol{B}=\begin{bmatrix}x_1&x_2\\x_3&x_4\end{bmatrix}$．
>
> 对于 $\boldsymbol{A}$，$\boldsymbol{B}$ 两个矩阵，若 $\boldsymbol{A}=\boldsymbol{B}$，则两个表格存储的数据相同，与 $\boldsymbol{A}-\boldsymbol{B}=\boldsymbol{O}$ 相同，即 $\boldsymbol{A}=\boldsymbol{B}\Leftrightarrow\boldsymbol{A}-\boldsymbol{B}=\boldsymbol{O}$，有
>
> $$\begin{cases}a-x_1=0,\\b-x_2=0,\\c-x_3=0,\\d-x_4=0,\end{cases}$$
>
> 故 $\boldsymbol{A}-\boldsymbol{B}=\begin{bmatrix}a&b\\c&d\end{bmatrix}-\begin{bmatrix}a&b\\c&d\end{bmatrix}=\begin{bmatrix}0&0\\0&0\end{bmatrix}$．
>
> 注意，要区别于矩阵的加减法，行列式加减要求两个行列式只有对应的某一行（列）不同，加减的是元素不同的行（列），其他元素不动．

> **注 1**　分块矩阵：例 $\begin{bmatrix}\cdot&\cdot\\\cdot&\cdot\end{bmatrix}=\begin{bmatrix}\boldsymbol{A}&\boldsymbol{B}\\\boldsymbol{C}&\boldsymbol{D}\end{bmatrix}$，当作 $\begin{bmatrix}1&2\\3&4\end{bmatrix}$ 类似具体的数来计算．
>
> 要习惯这种记法，代数学有这种形式上运算的变化，跟高等数学的计算不是一个方向上的．
>
> 本题中，向量 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3$ 是列矩阵，即三个列分块．
>
> ★ 即（*）处的处理，一定要搞清楚，解释了背景，但没完全理解也正常，后边要讲线性空间，变换是它的主旋律．

> **注 2**　能够熟练地将线性组合表示成矩阵乘积的形式：
>
> $$x_1\boldsymbol{\alpha}_1+x_2\boldsymbol{\alpha}_2+x_3\boldsymbol{\alpha}_3=[\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3]\begin{bmatrix}x_1\\x_2\\x_3\end{bmatrix}.$$
>
> 本题中，
>
> $$0\boldsymbol{\alpha}_1-\boldsymbol{\alpha}_2+2\boldsymbol{\alpha}_3=[\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3]\begin{bmatrix}0\\-1\\2\end{bmatrix},\quad 2\boldsymbol{\alpha}_1+2\boldsymbol{\alpha}_2-5\boldsymbol{\alpha}_3=[\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3]\begin{bmatrix}2\\2\\-5\end{bmatrix},$$
>
> $$\boldsymbol{\alpha}_1+2\boldsymbol{\alpha}_2-2\boldsymbol{\alpha}_3=[\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3]\begin{bmatrix}1\\2\\-2\end{bmatrix},$$
>
> 再合并成矩阵乘积的行列式，其中（*）处是解决此类问题的关键．

> **拓展** 线性代数与高等数学学习思路和方法不一样，线性代数更多的是讲一种规则，每一个章节出现的概念和方法都是通过某种规则在处理数据，随着不断学习，处理数据的工具和方法会越来越多，那么对数据的处理就会越来越精彩，现在需掌握计算规则．

### 八、余子式和代数余子式的线性组合的计算

（基础公式：$A_{ij}=(-1)^{i+j}M_{ij}$）

从右往左看，可考如下考题：① 代数余子式线性组合 $A_{11}-2A_{12}+A_{13}$；② 余子式组合 $M_{11}+2M_{12}+M_{13}$；③ 余子式和代数余子式混合组合 $A_{11}+2M_{12}+M_{13}$．

由

$$a_{i1}A_{i1}+a_{i2}A_{i2}+\cdots+a_{in}A_{in}=\begin{vmatrix}&&*&&\\a_{i1}&a_{i2}&\cdots&a_{in}\\&&*&&\end{vmatrix},\tag{1}$$

（大 $A$ 配小 $a$，逆用展开式）

则

$$k_1A_{i1}+k_2A_{i2}+\cdots+k_nA_{in}=\begin{vmatrix}&&*&&\\k_1&k_2&\cdots&k_n\\&&*&&\end{vmatrix},\tag{2}$$

（大 $A$ 配小 $k$，$k$ 把小 $a$ 吃；此为降阶运算，$A_{i1},A_{i2},\cdots,A_{in}$ 为 $n$ 个 $n-1$ 阶行列式；从右往左是展开）

其中 $*$ 处表示元素不变，（1），（2）的区别仅仅在于第 $i$ 行的元素 $a_{i1},a_{i2},\cdots,a_{in}$ 换成了 $k_1,k_2,\cdots,k_n$，这样，给出不同的系数 $k_1,k_2,\cdots,k_n$，即得到了不同的行列式．而若要求 $k_1M_{i1}+k_2M_{i2}+\cdots+k_nM_{in}$，只需用 $M_{ij}=(-1)^{i+j}A_{ij}$ 化为关于 $A_{ij}$ 的线性组合即可．

**例 1.12** 设 $|\boldsymbol{A}|=\begin{vmatrix}2&-1&2&3\\0&1&-1&0\\2&3&4&5\\1&1&1&1\end{vmatrix}$，则 $A_{31}+A_{32}+A_{33}+M_{34}=(\quad)$．

(A) 8　　(B) 6　　(C) 4　　(D) 2

**分析** 本题代数余子式前面的系数与行列式第 3 行不一样，所以本题属于大 $A$ 配小 $k$，$k$ 把小 $a$ 吃．

**解** 应选 (B)．

本题即计算 $A_{31}+A_{32}+A_{33}-A_{34}$，结果是将组合系数置换行列式中第 3 行元素后的行列式．

$$A_{31}+A_{32}+A_{33}+M_{34}=A_{31}+A_{32}+A_{33}-A_{34}$$

$$\begin{aligned}
&=\begin{vmatrix}2&-1&2&3\\0&1&-1&0\\1&1&1&-1\\1&1&1&1\end{vmatrix}\\
&=\begin{vmatrix}0&-3&0&5\\0&1&-1&0\\1&1&1&-1\\0&0&0&2\end{vmatrix}=6,
\end{aligned}$$

故选 (B)．

> **注** 与余子式、代数余子式相关的问题主要有两个角度：一是余子式与代数余子式之间的转换，注意符号上的变换；二是计算某行（列）的余子式或代数余子式的线性组合，关键查看其组合系数与其他行（列）的元素是否一致，若一致，则取值为零，否则，将代数余子式的线性组合系数置换行列式中对应行（列）的元素后计算行列式．

### 九、克拉默法则

（随着计算机的发展，克拉默法则的地位逐渐降低，能对结论作简单识记即可）

（1）对 $n$ 个方程 $n$ 个未知数（这是前提）的非齐次线性方程组

$$\begin{cases}
a_{11}x_1+a_{12}x_2+\cdots+a_{1n}x_n=b_1,\\
a_{21}x_1+a_{22}x_2+\cdots+a_{2n}x_n=b_2,\\
\cdots\cdots\\
a_{n1}x_1+a_{n2}x_2+\cdots+a_{nn}x_n=b_n,
\end{cases}$$

（指自由项 $b_1,b_2,\cdots,b_n$ 不全为 0 的线性方程组）

若系数行列式 $D=\begin{vmatrix}a_{11}&a_{12}&\cdots&a_{1n}\\a_{21}&a_{22}&\cdots&a_{2n}\\\vdots&\vdots&&\vdots\\a_{n1}&a_{n2}&\cdots&a_{nn}\end{vmatrix}\neq0$，则方程组有唯一解，且解为

$$x_i=\frac{D_i}{D},\quad i=1,2,\cdots,n,$$

式中，$D_i$ 是由常数项 $b_1,b_2,\cdots,b_n$ 替换 $D$ 中第 $i$ 列元素得到的行列式．（即用 $\begin{bmatrix}b_1\\b_2\\\vdots\\b_n\end{bmatrix}$ 替换 $\begin{bmatrix}a_{1i}\\a_{2i}\\\vdots\\a_{ni}\end{bmatrix}$ 得 $D_i$．）

> **注** 若行列式 $D=0$，则非齐次方程组无解或有无穷多解，这一点要切记．

**示例**

$$\begin{cases}
x_1-2x_2+x_3=1,\\
x_1+0x_2+0x_3=2,\\
0x_1+x_2+0x_3=5,
\end{cases}$$

由 $D=|\boldsymbol{A}|=\begin{vmatrix}1&-2&1\\1&0&0\\0&1&0\end{vmatrix}=1\neq0$，推出这个方程组有唯一解 $x_i=\dfrac{D_i}{D}$，则

$$x_1=\frac{D_1}{D}=\frac{\begin{vmatrix}1&-2&1\\2&0&0\\5&1&0\end{vmatrix}}{1}=2,\quad
x_2=\frac{D_2}{D}=\frac{\begin{vmatrix}1&1&1\\1&2&0\\0&5&0\end{vmatrix}}{1}=5,\quad
x_3=\frac{D_3}{D}=\frac{\begin{vmatrix}1&-2&1\\1&0&2\\0&1&5\end{vmatrix}}{1}=9.$$

（2）对 $n$ 个方程 $n$ 个未知数（这是前提）的齐次线性方程组

$$\begin{cases}
a_{11}x_1+a_{12}x_2+\cdots+a_{1n}x_n=0,\\
a_{21}x_1+a_{22}x_2+\cdots+a_{2n}x_n=0,\\
\cdots\cdots\\
a_{n1}x_1+a_{n2}x_2+\cdots+a_{nn}x_n=0,
\end{cases}$$

（$b_1,b_2,\cdots,b_n$ 都为 0，我们称这样的方程组为齐次线性方程组．）

若 $D\neq0$，则齐次方程组只有零解；若 $D=0$，则齐次方程组有非零解．

（如果用克拉默法则，$x_i=\dfrac{D_i}{D}$ 中 $D_i$ 的第 $i$ 列都为 0，由行列式的线性性质可知 $D_i=0\Rightarrow x_i=0\Rightarrow$ 只有零解；$D=0$ 为以后研究的问题（有无穷多解），克拉默不解决它．）

> **注** 以上两个关于齐次方程组的结论实际上反过来也成立，也就是说它们之间是充分必要关系．
>
> 就近几年考试风格来看，线性代数的考法越来越与现代技术发展相结合．
>
> 在学习线性代数时，要转变以往学习高等数学的学习方式，善用线性代数的技巧与思考方式．

**例 1.13** 已知 3 阶矩阵 $\boldsymbol{B}\neq\boldsymbol{O}$，且 $\boldsymbol{B}$ 的每一个列向量都是以下方程组的解：

$$\begin{cases}
x_1+2x_2-2x_3=0,\\
2x_1-x_2+\lambda x_3=0,\\
3x_1+x_2-x_3=0.
\end{cases}$$

（1）求 $\lambda$ 的值；

（2）证明 $|\boldsymbol{B}|=0$．

> **补充** 解的概念：对于方程而言（无论方程、方程组、线性方程组、微分方程和积分方程），把解代入方程中，使得等式恒成立，就被称为解．
>
> $\boldsymbol{B}$ 是 3 阶非零矩阵，像这样有 9 个元素的矩阵 $\boldsymbol{B}=[\,\cdot\mid\cdot\mid\cdot\,]$，每块都是一个列向量，且每个列向量都是方程组的解．

**分析** 由于 $\boldsymbol{B}$ 的每个列向量都是方程组的解，根据解的性质，把矩阵列分块代入方程组，方程组成立．

（1）**解** 把齐次线性方程组记为 $\boldsymbol{A}\boldsymbol{x}=\boldsymbol{0}$，并记 $\boldsymbol{B}=[\boldsymbol{\beta}_1,\boldsymbol{\beta}_2,\boldsymbol{\beta}_3]$．

系数矩阵 $\boldsymbol{A}=\begin{bmatrix}1&2&-2\\2&-1&\lambda\\3&1&-1\end{bmatrix}$，$\boldsymbol{x}=\begin{bmatrix}x_1\\x_2\\x_3\end{bmatrix}$，则

$$\boldsymbol{A}\boldsymbol{x}=\begin{bmatrix}1&2&-2\\2&-1&\lambda\\3&1&-1\end{bmatrix}\begin{bmatrix}x_1\\x_2\\x_3\end{bmatrix}=\begin{bmatrix}0\\0\\0\end{bmatrix}\Rightarrow[1,2,-2]\begin{bmatrix}x_1\\x_2\\x_3\end{bmatrix}=0.$$

又 $\boldsymbol{B}$ 的每一列都是方程组 $\boldsymbol{A}\begin{bmatrix}x_1\\x_2\\x_3\end{bmatrix}=\boldsymbol{0}$ 的解，故应有 $\boldsymbol{A}\boldsymbol{\beta}_i=\boldsymbol{0}$ $(i=1,2,3)$．

由于 $\boldsymbol{B}\neq\boldsymbol{O}$，故 $\boldsymbol{\beta}_1,\boldsymbol{\beta}_2,\boldsymbol{\beta}_3$ 不全为零向量，即 $\boldsymbol{A}\boldsymbol{x}=\boldsymbol{0}$ 有非零解，则其系数行列式为零，即

$$\begin{aligned}
|\boldsymbol{A}|&=\begin{vmatrix}1&2&-2\\2&-1&\lambda\\3&1&-1\end{vmatrix}
=\begin{vmatrix}1&2&0\\2&-1&\lambda-1\\3&1&0\end{vmatrix}
=(-1)^{2+3}(\lambda-1)(1-6)=5(\lambda-1)=0,
\end{aligned}$$

得 $\lambda=1$．

（2）**证**

$$\boldsymbol{O}=[\boldsymbol{A}\boldsymbol{\beta}_1,\boldsymbol{A}\boldsymbol{\beta}_2,\boldsymbol{A}\boldsymbol{\beta}_3]=\boldsymbol{A}[\boldsymbol{\beta}_1,\boldsymbol{\beta}_2,\boldsymbol{\beta}_3]=\boldsymbol{A}\boldsymbol{B},$$

即 $\boldsymbol{A}\boldsymbol{B}=\boldsymbol{O}$．

（反证法）设 $|\boldsymbol{B}|\neq0$，则 $\boldsymbol{B}$ 可逆，在 $\boldsymbol{A}\boldsymbol{B}=\boldsymbol{O}$ 的两端右边乘 $\boldsymbol{B}^{-1}$，得 $\boldsymbol{A}=\boldsymbol{O}$，这与 $\boldsymbol{A}=\begin{bmatrix}1&2&-2\\2&-1&1\\3&1&-1\end{bmatrix}\neq\boldsymbol{O}$ 矛盾，故必有 $|\boldsymbol{B}|=0$．

> **注** ① $\boldsymbol{A}\boldsymbol{\beta}$ 形状是一列，把矩阵当成作用于 $\boldsymbol{\beta}$ 上的函数（对应法则）．
>
> ② $|\boldsymbol{A}\boldsymbol{B}|=0\Rightarrow|\boldsymbol{A}||\boldsymbol{B}|=0$，从正面解是解不出来的，因为 $|\boldsymbol{A}|=0$，无法判断 $|\boldsymbol{B}|$ 是否为 0．当从正面无计可施时，不妨考虑反证法．
>
> （类比数：若 $b\neq0$，则 $bb^{-1}=1$（1 阶）⇒ $ab=0\Rightarrow ab\cdot b^{-1}=0\cdot b^{-1}=0\Rightarrow a=0$；对于矩阵：若 $|\boldsymbol{B}|\neq0$，则 $\boldsymbol{B}\boldsymbol{B}^{-1}=\boldsymbol{E}$（$n$ 阶）⇒ $\boldsymbol{A}\boldsymbol{B}=\boldsymbol{O}\Rightarrow\boldsymbol{A}\boldsymbol{B}\cdot\boldsymbol{B}^{-1}=\boldsymbol{O}\cdot\boldsymbol{B}^{-1}=\boldsymbol{O}\Rightarrow\boldsymbol{A}=\boldsymbol{O}$（矛盾），所以 $|\boldsymbol{B}|=0$．）

**必背结论** ① $\boldsymbol{A}\boldsymbol{B}=\boldsymbol{O}\Rightarrow\boldsymbol{B}$ 的列向量均是方程组 $\boldsymbol{A}\boldsymbol{x}=\boldsymbol{0}$ 的解．

② $\boldsymbol{A}\boldsymbol{B}=\boldsymbol{O}\Rightarrow$ 若 $|\boldsymbol{B}|\neq0$，则 $\boldsymbol{A}=\boldsymbol{O}$．

---

### 基础习题精练

**1.1** 设

$$f(x)=\begin{vmatrix}x-2&x-1&x-2&x-3\\2x-2&2x-1&2x-2&2x-3\\3x-3&3x-2&4x-5&3x-5\\4x&4x-3&5x-7&4x-3\end{vmatrix},$$

则方程 $f(x)=0$ 的根的个数为（　　）．

(A) 1　　(B) 2　　(C) 3　　(D) 4

**1.2** 设 $|\boldsymbol{A}|=\begin{vmatrix}1&-1&0&1\\-2&1&-1&1\\3&-2&2&-1\\0&0&3&4\end{vmatrix}$，$A_{1j}$ 是元素 $a_{1j}$ $(j=1,2,3,4)$ 的代数余子式，则 $A_{11}-A_{12}=(\quad)$．

(A) 4　　(B) $-4$　　(C) 2　　(D) $-2$

**1.3** 多项式 $f(x)=\begin{vmatrix}x&x&1&2x\\1&x&2&-1\\2&1&x&1\\2&-1&1&x\end{vmatrix}$ 中 $x^3$ 项的系数为 $\underline{\hspace{2cm}}$．

**1.4** 行列式

$$D_4=\begin{vmatrix}1&a&0&0\\0&1&a&0\\0&0&1&a\\a&0&0&1\end{vmatrix}=\underline{\hspace{2cm}}.$$

**1.5** 行列式

$$D_4=\begin{vmatrix}4&1&2&3\\3&4&1&2\\2&3&4&1\\1&2&3&4\end{vmatrix}=\underline{\hspace{2cm}}.$$

**1.6** 行列式

$$D_4=\begin{vmatrix}1&a&0&0\\-1&2-a&b&0\\0&-2&3-b&c\\0&0&-3&4-c\end{vmatrix}=\underline{\hspace{2cm}}.$$

**1.7** 已知 $\begin{vmatrix}\lambda&2&2\\-2&\lambda-2&2\\2&2&\lambda-2\end{vmatrix}=0$，则 $\lambda=\underline{\hspace{2cm}}$．

**1.8** 已知 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3,\boldsymbol{\beta},\boldsymbol{\gamma}$ 均为 4 维列向量，且

$$|\boldsymbol{\gamma},\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3|=n,\quad |\boldsymbol{\alpha}_1,\boldsymbol{\beta}+\boldsymbol{\gamma},\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3|=m,$$

则 $|\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3,3\boldsymbol{\beta}|=\underline{\hspace{2cm}}$．

**1.9** 已知 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3$ 是 3 维列向量，且 $|\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3|\neq0$，$\boldsymbol{A}$ 是 3 阶矩阵，满足

$$\boldsymbol{A}\boldsymbol{\alpha}_1=\boldsymbol{\alpha}_2-2\boldsymbol{\alpha}_3,\quad \boldsymbol{A}\boldsymbol{\alpha}_2=\boldsymbol{\alpha}_1-\boldsymbol{\alpha}_2+2\boldsymbol{\alpha}_3,\quad \boldsymbol{A}\boldsymbol{\alpha}_3=2\boldsymbol{\alpha}_1+\boldsymbol{\alpha}_2,$$

则 $|\boldsymbol{A}|=\underline{\hspace{2cm}}$．

**1.10** 若齐次线性方程组

$$\begin{cases}\lambda x_1+x_2+x_3=0,\\x_1+\lambda x_2+x_3=0,\\x_1+x_2+x_3=0\end{cases}$$

只有零解，则 $\lambda$ 应满足的条件是 $\underline{\hspace{2cm}}$．

**1.11** 设线性方程组

$$\begin{cases}x_1+2x_2-2x_3=0,\\2x_1-x_2+\lambda x_3=0,\\3x_1+x_2-x_3=0\end{cases}$$

的系数矩阵为 $\boldsymbol{A}$，3 阶矩阵 $\boldsymbol{B}\neq\boldsymbol{O}$，且 $\boldsymbol{A}\boldsymbol{B}=\boldsymbol{O}$，则 $\lambda=\underline{\hspace{2cm}}$．

---

### 解答

**1.1** (B)　**解** 此题实质上是计算行列式，观察计算出的关于 $x$ 的多项式的次数．在计算过程中要充分运用行列式的性质．

$$\begin{aligned}
f(x)&=\begin{vmatrix}x-2&x-1&x-2&x-3\\2x-2&2x-1&2x-2&2x-3\\3x-3&3x-2&4x-5&3x-5\\4x&4x-3&5x-7&4x-3\end{vmatrix}\\
&=\begin{vmatrix}x-2&x-1&x-2&x-3\\2x-2&1&0&-1\\3x-3&1&x-2&-2\\4x&-3&x-7&-3\end{vmatrix}
=\begin{vmatrix}x-2&1&0&0\\2x-2&1&0&0\\3x-3&1&x-2&-1\\4x&-3&x-7&-6\end{vmatrix}\\
&=\begin{vmatrix}x-2&1\\2x-2&1\end{vmatrix}\begin{vmatrix}x-2&-1\\x-7&-6\end{vmatrix}=5x(x-1),
\end{aligned}$$

由此可知 $f(x)$ 是二次多项式，故选 (B)．

> **注** 不要错误地认为 $f(x)$ 一定是四次多项式．

**1.2** (B)　**解**

$$A_{11}-A_{12}=A_{11}-A_{12}+0A_{13}+0A_{14}=\begin{vmatrix}1&-1&0&0\\-2&1&-1&1\\3&-2&2&-1\\0&0&3&4\end{vmatrix}
=\begin{vmatrix}1&0&0&0\\-2&-1&-1&1\\3&1&2&-1\\0&0&3&4\end{vmatrix}
=\begin{vmatrix}-1&-1&1\\1&2&-1\\0&3&4\end{vmatrix}=-4.$$

**1.3** $-5$　**解** 将 $f(x)$ 按第一行展开，有

$$\begin{aligned}
f(x)&=\begin{vmatrix}x&x&1&2x\\1&x&2&-1\\2&1&x&1\\2&-1&1&x\end{vmatrix}\\
&=x\begin{vmatrix}x&2&-1\\1&x&1\\-1&1&x\end{vmatrix}-x\begin{vmatrix}1&2&-1\\2&x&1\\2&1&x\end{vmatrix}+1\begin{vmatrix}1&x&-1\\2&1&1\\2&-1&x\end{vmatrix}-2x\begin{vmatrix}1&x&2\\2&1&x\\2&-1&1\end{vmatrix}.
\end{aligned}$$

只有在第二项与第四项中含有 $x^3$ 的项，而

$$-x\begin{vmatrix}1&2&-1\\2&x&1\\2&1&x\end{vmatrix}\quad\text{和}\quad-2x\begin{vmatrix}1&x&2\\2&1&x\\2&-1&1\end{vmatrix}$$

中含有 $x^3$ 的项分别为 $-x^3$ 和 $-4x^3$，所以 $f(x)$ 中 $x^3$ 项的系数为 $-5$．

**1.4** $1-a^4$　**解**

$$\begin{vmatrix}1&a&0&0\\0&1&a&0\\0&0&1&a\\a&0&0&1\end{vmatrix}
=\begin{vmatrix}1&a&0\\0&1&a\\0&0&1\end{vmatrix}-a\begin{vmatrix}0&a&0\\0&1&a\\a&0&1\end{vmatrix}=1-a^4.$$

**1.5** $160$　**解** 将各行加到第 1 行，提出公因子 10，再化为上三角形行列式：

$$D_4=\begin{vmatrix}4&1&2&3\\3&4&1&2\\2&3&4&1\\1&2&3&4\end{vmatrix}
=10\begin{vmatrix}1&1&1&1\\3&4&1&2\\2&3&4&1\\1&2&3&4\end{vmatrix}
=10\begin{vmatrix}1&1&1&1\\0&1&-2&-1\\0&1&2&-1\\0&1&2&3\end{vmatrix}
=160.$$

**1.6** $24$　**解** 由第 1 行起依次往上（下）加，化为上三角形行列式：

$$D_4=\begin{vmatrix}1&a&0&0\\-1&2-a&b&0\\0&-2&3-b&c\\0&0&-3&4-c\end{vmatrix}
=\begin{vmatrix}1&a&0&0\\0&2&b&0\\0&-2&3-b&c\\0&0&-3&4-c\end{vmatrix}
=\begin{vmatrix}1&a&0&0\\0&2&b&0\\0&0&3&c\\0&0&-3&4-c\end{vmatrix}
=\begin{vmatrix}1&a&0&0\\0&2&b&0\\0&0&3&c\\0&0&0&4\end{vmatrix}=24.$$

**1.7** $0$ 或 $4$　**解**

$$\begin{aligned}
\begin{vmatrix}\lambda&2&2\\-2&\lambda-2&2\\2&2&\lambda-2\end{vmatrix}
&\xlongequal{\text{第 1 行加至第 2、3 行}}
\begin{vmatrix}\lambda&2&2\\0&\lambda&\lambda\\2&2&\lambda-2\end{vmatrix}
=\lambda\begin{vmatrix}\lambda&2&2\\0&1&1\\2&2&\lambda-2\end{vmatrix}\\
&=\lambda\begin{vmatrix}\lambda&0&0\\0&1&1\\2&2&\lambda-2\end{vmatrix}=\lambda^2(\lambda-4)=0,
\end{aligned}$$

故 $\lambda=0$ 或 $4$．

**1.8** $3(m+n)$　**解** 因为

$$\begin{aligned}
m&=|\boldsymbol{\alpha}_1,\boldsymbol{\beta}+\boldsymbol{\gamma},\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3|
=|\boldsymbol{\alpha}_1,\boldsymbol{\beta},\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3|+|\boldsymbol{\alpha}_1,\boldsymbol{\gamma},\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3|\\
&=-|\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\beta},\boldsymbol{\alpha}_3|-|\boldsymbol{\gamma},\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3|\\
&=|\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3,\boldsymbol{\beta}|-|\boldsymbol{\gamma},\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3|\\
&=|\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3,\boldsymbol{\beta}|-n,
\end{aligned}$$

所以 $|\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3,\boldsymbol{\beta}|=m+n$，故

$$|\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3,3\boldsymbol{\beta}|=3|\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3,\boldsymbol{\beta}|=3(m+n).$$

> **注** 利用行列式的性质将未知行列式化成已知行列式是解决此类问题的关键．

**1.9** $-2$　**解**

$$\boldsymbol{A}[\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3]=[\boldsymbol{A}\boldsymbol{\alpha}_1,\boldsymbol{A}\boldsymbol{\alpha}_2,\boldsymbol{A}\boldsymbol{\alpha}_3]=[\boldsymbol{\alpha}_2-2\boldsymbol{\alpha}_3,\ \boldsymbol{\alpha}_1-\boldsymbol{\alpha}_2+2\boldsymbol{\alpha}_3,\ 2\boldsymbol{\alpha}_1+\boldsymbol{\alpha}_2],$$

等式两边取行列式，有

$$|\boldsymbol{A}||\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3|=|\boldsymbol{\alpha}_2-2\boldsymbol{\alpha}_3,\ \boldsymbol{\alpha}_1-\boldsymbol{\alpha}_2+2\boldsymbol{\alpha}_3,\ 2\boldsymbol{\alpha}_1+\boldsymbol{\alpha}_2|$$

$$=|\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3|\begin{vmatrix}0&1&2\\1&-1&1\\-2&2&0\end{vmatrix}.$$

因 $|\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3|\neq0$，故

$$|\boldsymbol{A}|=\begin{vmatrix}0&1&2\\1&-1&1\\-2&2&0\end{vmatrix}
\xlongequal{\text{第 2 行的 2 倍加到第 3 行}}
\begin{vmatrix}0&1&2\\1&-1&1\\0&0&2\end{vmatrix}=-2.$$

**1.10** $\lambda\neq1$　**解** 方程组的系数行列式为

$$D=\begin{vmatrix}\lambda&1&1\\1&\lambda&1\\1&1&1\end{vmatrix}
=\begin{vmatrix}\lambda-1&0&0\\0&\lambda-1&0\\1&1&1\end{vmatrix}=(\lambda-1)^2.$$

由于该齐次线性方程组只有零解 $\Leftrightarrow D\neq0$，故得 $\lambda\neq1$．

**1.11** $1$　**解** 设 $\boldsymbol{B}=[\boldsymbol{\beta}_1,\boldsymbol{\beta}_2,\boldsymbol{\beta}_3]$，其中 $\boldsymbol{\beta}_1,\boldsymbol{\beta}_2,\boldsymbol{\beta}_3$ 是 3 维列向量．由于 $\boldsymbol{B}\neq\boldsymbol{O}$，故至少存在一个非零的列向量，不妨设 $\boldsymbol{\beta}_1\neq\boldsymbol{0}$．由 $\boldsymbol{A}\boldsymbol{B}=\boldsymbol{A}[\boldsymbol{\beta}_1,\boldsymbol{\beta}_2,\boldsymbol{\beta}_3]=\boldsymbol{O}$，知 $\boldsymbol{A}\boldsymbol{\beta}_1=\boldsymbol{0}$．因此线性方程组有非零解 $\boldsymbol{\beta}_1$，所以

$$|\boldsymbol{A}|=\begin{vmatrix}1&2&-2\\2&-1&\lambda\\3&1&-1\end{vmatrix}=5(\lambda-1)=0,$$

从而解得 $\lambda=1$．
