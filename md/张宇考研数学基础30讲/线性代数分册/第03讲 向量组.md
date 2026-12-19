# 第3讲 向量组

> 本讲已对照原书扫描件逐页校对，公式改用 LaTeX 重排；原书插图以文字图注保留。

## 基础知识结构

- 向量与向量组的线性相关性
  - 向量定义
  - 向量的内积与正交
  - 正交矩阵
  - 线性组合
  - 线性表示：能表示 / 不能表示
  - 线性相关性：相关 / 无关
  - 判别的七大定理
- 极大线性无关组与向量组的秩（与矩阵的秩是一个意思）
  - 极大线性无关组：定义 / 求法
  - 向量组的秩：定义 / 重要定理和公式
- 等价向量组：定义 / 判别 / 与等价矩阵的区别
- 向量空间（仅数学一）（数学二、数学三的考生也可以看一看，有利于考生做题）
  - 概念：基 / 坐标 / 维数
  - 基变换与坐标变换：变换公式 / 过渡矩阵

## 基础内容精讲

### 一、线性代数中的一号人物——向量

有了前面行列式和矩阵这两个话题的铺垫，可以让线性代数的主人翁——向量出场了．前面指出，矩阵中的若干个行（列）都是向量，它们之间存在着某种联系，这种联系说到底就是线性无关的向量个数（独立信息的个数）的问题，也就是在若干个向量组成的向量组中，其中的某几个就足够代表这个向量组了，其他的向量都可以由这几个向量线性表示出来．

**示例** 有这样的一个矩阵

$$\boldsymbol{A}=\begin{bmatrix}1&6&2\\2&7&4\\3&9&6\end{bmatrix}.$$

> 图：矩阵三列依次为向量组 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3$．

把这些列定义为列向量，这一组向量 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3$ 称为向量组．

向量组 $[1,2,3]^{\mathrm T}$，$[6,7,9]^{\mathrm T}$ 与 $[2,4,6]^{\mathrm T}$ 是矩阵的三个成员，可是向量 $[2,4,6]^{\mathrm T}$ 可以由向量 $[1,2,3]^{\mathrm T}$ 的 2 倍来表示，于是向量 $[2,4,6]^{\mathrm T}$ 就是“多余”的，不是独立的信息．

**【问题 1】** 向量研究什么？

**答：** 要用相应的运算，研究数据和数据之间的关系，也就是研究向量和向量之间的关系．

在行列式的运算中，用初等变换，把一个行列式 $|\boldsymbol A|$ 化成“$12+1$”型行列式．

> **注**（1）从性质上来讲，用初等变换直接得出结果值，我们只在意这个值是否为零．
>
> （2）$|\boldsymbol A|=0$，则向量组线性相关；$|\boldsymbol A|\neq0$，则向量组线性无关．

在矩阵中：

（1）用矩阵运算方法（加减、数乘等）研究矩阵 $\boldsymbol A$ 中向量与向量之间的关系；

（2）用初等变换把矩阵化简．研究在空间里这两个向量的位置关系（是否平行）．

在示例中，我们可以看出 $2\boldsymbol{\alpha}_1=\boldsymbol{\alpha}_3$，$\boldsymbol{\alpha}_3$ 是 $\boldsymbol{\alpha}_1$ 的线性倍数，我们称 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_3$ 线性相关，而 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2$ 是线性无关的．

**【问题 2】** 在向量中，第一个要研究什么？

**答：** 要研究向量和向量之间能否线性表示．

从专业的角度来讲，一个向量 $\boldsymbol{\alpha}$ 如果在另一个向量 $\boldsymbol{\beta}$ 张成的空间上，$\boldsymbol{\alpha}$ 就可以被 $\boldsymbol{\beta}$ 线性表示；如果不在，$\boldsymbol{\alpha}$ 就不可以被 $\boldsymbol{\beta}$ 线性表示．

因此，首要任务是在一个矩阵或一个向量组中，找到这个向量组里所有能够表达其他向量的向量，然后剔除掉那些多余的向量．

进一步地，我们可以通过仔细排查，找到在一个向量组中，能够代表该向量组里所有成员的一组向量，比如示例的向量组的 $[1,2,3]^{\mathrm T}$ 和 $[6,7,9]^{\mathrm T}$，把它们组成的向量组叫作原向量组的**极大线性无关组**，这个向量组就是原向量组的“代表”．往后会发现，这个“代表”中的向量的个数对于同一个向量组来说，是唯一的．事实上，“代表”中向量的个数就是独立信息的个数，这个个数叫作向量组的**秩**．秩就是独立信息的个数，就是“代表”中这几个独立信息就足够表示所有的信息了．

极大线性无关组是向量组的“代表”，而矩阵是由向量组拼成的，所以**矩阵的秩、向量组的秩都反映了“代表”中向量的个数，本质完全相同**．

> **总结** 从空间的角度：一组向量中能够张成空间的那几个向量，叫作向量组的极大线性无关组，同样，这几个向量的个数叫作向量组的秩．这些向量的信息代表了向量组的信息．

考生研读完这一部分就会得出下面这个重要结论：我们致力于搞清楚的就是向量与向量之间的关系——这种关系“非黑即白”——要么线性无关（“独立”），要么线性相关（“多余”）．在充斥着诸多抽象理论和方法的向量组问题上，只有把握住上述重要结论，才不会迷失方向．

### 二、向量与向量组的线性相关性

#### 1. 向量的概念和运算

$n$ 维向量　$n$ 个数构成的一个有序数组 $[a_1,a_2,\cdots,a_n]$ 称为一个 $n$ 维向量，记成 $\boldsymbol{\alpha}=[a_1,a_2,\cdots,a_n]$，并称 $\boldsymbol{\alpha}$ 为 $n$ 维行向量，$\boldsymbol{\alpha}^{\mathrm T}=[a_1,a_2,\cdots,a_n]^{\mathrm T}$ 称为 $n$ 维列向量，其中 $a_i$ 称为向量 $\boldsymbol{\alpha}$（或 $\boldsymbol{\alpha}^{\mathrm T}$）的第 $i$ 个分量．（$n$ 维行向量可看成 1 行 $n$ 列矩阵；$n$ 维列向量可看成 $n$ 行 1 列矩阵．）

我们在研究 2 维、3 维向量时，用空间的思想很好理解，而扩大到 $n$ 维时我们很难去理解，但有这样的一个式子：

$$\cos\theta=\frac{(\boldsymbol{\alpha},\boldsymbol{\beta})}{\|\boldsymbol{\alpha}\|\cdot\|\boldsymbol{\beta}\|},$$

其中 $(\boldsymbol{\alpha},\boldsymbol{\beta})$ 为点积，$\|\boldsymbol{\alpha}\|,\|\boldsymbol{\beta}\|$ 为向量的模．

其中 $\boldsymbol{\alpha}=[a_1,a_2,\cdots,a_n]$，$\boldsymbol{\beta}=[b_1,b_2,\cdots,b_n]$，则

$$(\boldsymbol{\alpha},\boldsymbol{\beta})=a_1b_1+a_2b_2+\cdots+a_nb_n,$$

$$\|\boldsymbol{\alpha}\|=\sqrt{a_1^2+a_2^2+\cdots+a_n^2},$$

$$\|\boldsymbol{\beta}\|=\sqrt{b_1^2+b_2^2+\cdots+b_n^2},$$

由此，两向量的夹角就得出了．

**相等** 若 $\boldsymbol{\alpha}=[a_1,a_2,\cdots,a_n]$，$\boldsymbol{\beta}=[b_1,b_2,\cdots,b_n]$ 都是 $n$ 维向量，则当且仅当 $a_i=b_i(i=1,2,\cdots,n)$ 时，$\boldsymbol{\alpha}=\boldsymbol{\beta}$．（对应元素都相等）

**加法** $\boldsymbol{\alpha}+\boldsymbol{\beta}=[a_1+b_1,a_2+b_2,\cdots,a_n+b_n]$（$\boldsymbol{\alpha},\boldsymbol{\beta}$ 同上）．（对应元素相加）

**数乘** $k\boldsymbol{\alpha}=[ka_1,ka_2,\cdots,ka_n]$（$\boldsymbol{\alpha}$ 同上，$k$ 为实数）．（用常数乘向量中每一个元素）

> **注** 可以把向量看成 $n\times1$ 或 $1\times n$ 的矩阵，当然这些性质也与矩阵类似．

#### 2. 向量的内积与正交

**内积** 设 $\boldsymbol{\alpha}=[a_1,a_2,\cdots,a_n]^{\mathrm T}$，$\boldsymbol{\beta}=[b_1,b_2,\cdots,b_n]^{\mathrm T}$，则称

$$(\boldsymbol{\alpha},\boldsymbol{\beta})=\boldsymbol{\alpha}^{\mathrm T}\boldsymbol{\beta}=\sum_{i=1}^{n}a_ib_i=a_1b_1+a_2b_2+\cdots+a_nb_n$$

为向量 $\boldsymbol{\alpha},\boldsymbol{\beta}$ 的内积（或点积），记作 $(\boldsymbol{\alpha},\boldsymbol{\beta})$，即 $(\boldsymbol{\alpha},\boldsymbol{\beta})=\boldsymbol{\alpha}^{\mathrm T}\boldsymbol{\beta}$．

$$\sum_{i=1}^{n}a_ib_i=(\boldsymbol{\alpha},\boldsymbol{\beta})=\|\boldsymbol{\alpha}\|\|\boldsymbol{\beta}\|\cos\theta\Rightarrow\cos\theta=\frac{(\boldsymbol{\alpha},\boldsymbol{\beta})}{\|\boldsymbol{\alpha}\|\cdot\|\boldsymbol{\beta}\|}.$$

> **回顾知识** Gram 矩阵（以下是最简单的矩阵）．

① 设矩阵 $\boldsymbol A=[a,b]$，则

$$\boldsymbol A^{\mathrm T}\boldsymbol A=\begin{bmatrix}a\\b\end{bmatrix}[a,b]=\begin{bmatrix}a\cdot a&a\cdot b\\a\cdot b&b\cdot b\end{bmatrix}.$$

② 有这样一个非方阵 $\boldsymbol A$，为了研究方便，我们对 $\boldsymbol A$ 左边乘 $\boldsymbol A^{\mathrm T}$，则 $\boldsymbol A^{\mathrm T}\boldsymbol A$ 是一个方阵．为了好理解，不妨设 $\boldsymbol A=[\boldsymbol{\alpha},\boldsymbol{\beta}]$（$\boldsymbol{\alpha},\boldsymbol{\beta}$ 为 3 维列向量），则

$$\boldsymbol A^{\mathrm T}\boldsymbol A=\begin{bmatrix}\boldsymbol{\alpha}^{\mathrm T}\\\boldsymbol{\beta}^{\mathrm T}\end{bmatrix}[\boldsymbol{\alpha},\boldsymbol{\beta}]=\begin{bmatrix}\boldsymbol{\alpha}^{\mathrm T}\boldsymbol{\alpha}&\boldsymbol{\alpha}^{\mathrm T}\boldsymbol{\beta}\\\boldsymbol{\beta}^{\mathrm T}\boldsymbol{\alpha}&\boldsymbol{\beta}^{\mathrm T}\boldsymbol{\beta}\end{bmatrix}=\begin{bmatrix}\|\boldsymbol{\alpha}\|^2&\|\boldsymbol{\alpha}\|\|\boldsymbol{\beta}\|\cos\theta\\\|\boldsymbol{\alpha}\|\|\boldsymbol{\beta}\|\cos\theta&\|\boldsymbol{\beta}\|^2\end{bmatrix}.$$

**正交** 当 $\boldsymbol{\alpha}^{\mathrm T}\boldsymbol{\beta}=0$ 时，称向量 $\boldsymbol{\alpha},\boldsymbol{\beta}$ 是正交向量．

设 $\boldsymbol A=[\boldsymbol{\alpha},\boldsymbol{\beta}]$，若 $\boldsymbol{\alpha}\perp\boldsymbol{\beta}$，则 $\boldsymbol A^{\mathrm T}\boldsymbol A=\begin{bmatrix}\|\boldsymbol{\alpha}\|^2&0\\0&\|\boldsymbol{\beta}\|^2\end{bmatrix}$；又若 $\|\boldsymbol{\alpha}\|=\|\boldsymbol{\beta}\|=1$，则 $\boldsymbol A^{\mathrm T}\boldsymbol A=\begin{bmatrix}1&0\\0&1\end{bmatrix}=\boldsymbol E$．

**模** $\|\boldsymbol{\alpha}\|=\sqrt{\sum_{i=1}^{n}a_i^2}$ 称为向量 $\boldsymbol{\alpha}$ 的模（长度）．

当 $\|\boldsymbol{\alpha}\|=1$ 时，称 $\boldsymbol{\alpha}$ 为单位向量．

**标准正交向量组** 若列向量组 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_s$ 满足

$$\boldsymbol{\alpha}_i^{\mathrm T}\boldsymbol{\alpha}_j=\begin{cases}0,&i\neq j,\\1,&i=j,\end{cases}$$

则称 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_s$ 为标准或单位正交向量组，也叫规范正交基．

（比如 $\boldsymbol{\alpha}_1=\begin{bmatrix}1\\0\\\vdots\\0\end{bmatrix}$，$\boldsymbol{\alpha}_2=\begin{bmatrix}0\\1\\\vdots\\0\end{bmatrix}$，$\cdots$，$\boldsymbol{\alpha}_s=\begin{bmatrix}0\\0\\\vdots\\1\end{bmatrix}$，满足 $\boldsymbol{\alpha}_i^{\mathrm T}\boldsymbol{\alpha}_j=\begin{cases}0,&i\neq j,\\1,&i=j.\end{cases}$）

#### 3. 正交矩阵

行（列）向量长度为 1 的单位向量，且相互正交

设 $\boldsymbol A$ 是 $n$ 阶方阵，满足 $\boldsymbol A^{\mathrm T}\boldsymbol A=\boldsymbol E$，则称 $\boldsymbol A$ 是正交矩阵．

$\boldsymbol A$ 是正交矩阵 $\Leftrightarrow\boldsymbol A^{\mathrm T}\boldsymbol A=\boldsymbol E\Leftrightarrow\boldsymbol A^{\mathrm T}=\boldsymbol A^{-1}\Leftrightarrow\boldsymbol A$ 的行（列）向量组是规范正交基．

> **注** 设 $\boldsymbol A=\begin{bmatrix}a_1&a_2&a_3\\b_1&b_2&b_3\\c_1&c_2&c_3\end{bmatrix}$，且记
>
> $$\boldsymbol{\alpha}=[a_1,a_2,a_3]^{\mathrm T},\quad\boldsymbol{\beta}=[b_1,b_2,b_3]^{\mathrm T},\quad\boldsymbol{\gamma}=[c_1,c_2,c_3]^{\mathrm T},$$
>
> 则由
>
> $$\boldsymbol A\boldsymbol A^{\mathrm T}=\begin{bmatrix}a_1&a_2&a_3\\b_1&b_2&b_3\\c_1&c_2&c_3\end{bmatrix}\begin{bmatrix}a_1&b_1&c_1\\a_2&b_2&c_2\\a_3&b_3&c_3\end{bmatrix}=\boldsymbol E=\begin{bmatrix}1&0&0\\0&1&0\\0&0&1\end{bmatrix},$$
>
> 可得
>
> $$\begin{cases}a_1^2+a_2^2+a_3^2=1\Rightarrow\|\boldsymbol{\alpha}\|=1,\\b_1^2+b_2^2+b_3^2=1\Rightarrow\|\boldsymbol{\beta}\|=1,\\c_1^2+c_2^2+c_3^2=1\Rightarrow\|\boldsymbol{\gamma}\|=1,\\a_1b_1+a_2b_2+a_3b_3=0\Rightarrow(\boldsymbol{\alpha},\boldsymbol{\beta})=0,\text{即}\boldsymbol{\alpha}\text{与}\boldsymbol{\beta}\text{正交},\\a_1c_1+a_2c_2+a_3c_3=0\Rightarrow(\boldsymbol{\alpha},\boldsymbol{\gamma})=0,\text{即}\boldsymbol{\alpha}\text{与}\boldsymbol{\gamma}\text{正交},\\b_1c_1+b_2c_2+b_3c_3=0\Rightarrow(\boldsymbol{\beta},\boldsymbol{\gamma})=0,\text{即}\boldsymbol{\beta}\text{与}\boldsymbol{\gamma}\text{正交},\end{cases}$$
>
> 即 $\boldsymbol A$ 是由两两正交的单位向量组（称为规范正交基）组成的．

正交矩阵的作用：将数据进行旋转．不妨看正交矩阵 $\begin{bmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{bmatrix}$，如果将此 2 阶正交矩阵作用在向量上，则可以理解为将向量旋转 $\theta$ 角．

**示例 1** 若 $\theta=\dfrac{\pi}{4}$，则正交矩阵为 $\begin{bmatrix}\dfrac{\sqrt2}{2}&-\dfrac{\sqrt2}{2}\\\dfrac{\sqrt2}{2}&\dfrac{\sqrt2}{2}\end{bmatrix}$，将 $\begin{bmatrix}\dfrac{\sqrt2}{2}&-\dfrac{\sqrt2}{2}\\\dfrac{\sqrt2}{2}&\dfrac{\sqrt2}{2}\end{bmatrix}\begin{bmatrix}1\\1\end{bmatrix}=\begin{bmatrix}0\\\sqrt2\end{bmatrix}$ 形象表达，如图 3-1 所示．

> 图 3-1：正交矩阵作用下向量逆时针旋转 $\dfrac{\pi}{4}$，模长不变、形状不变，仅改变位置．

**示例 2** 如图 3-2 所示，黑色图形是一个平面曲线，通过正交矩阵的作用，旋转到恰当位置（蓝色图形），此时可以通过图形，观察出最值．

> 图 3-2：椭圆经正交矩阵旋转后，坐标轴方向分别对应最大值与最小值方向．

> **注**（1）2 维坐标系下，两个坐标轴上的单位向量，同时朝着一个方向旋转，得到的仍是单位向量，且构成一个正交矩阵．
>
> （2）3 维坐标系同理．三个坐标轴上的单位向量，同时朝着一个方向旋转，得到的仍是单位向量，且构成一个正交矩阵．

#### 4. 向量组的线性表示与线性相关的概念

**线性组合** 设有 $m$ 个 $n$ 维向量 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_m$ 及 $m$ 个数 $k_1,k_2,\cdots,k_m$，则向量

$$k_1\boldsymbol{\alpha}_1+k_2\boldsymbol{\alpha}_2+\cdots+k_m\boldsymbol{\alpha}_m$$

称为向量组 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_m$ 的线性组合．

若有两个向量 $\boldsymbol{\alpha}_1=[1,0]$，$\boldsymbol{\alpha}_2=[0,1]$，对任意的 $k_1,k_2$，线性组合 $k_1\boldsymbol{\alpha}_1+k_2\boldsymbol{\alpha}_2$ 是 2 维平面内的所有向量，也就表示了平面内的所有点，称 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2$ 张成一个 2 维平面．

**线性表示** 若向量 $\boldsymbol{\beta}$ 能表示成向量组 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_m$ 的线性组合，即存在 $m$ 个数 $k_1,k_2,\cdots,k_m$，使得

$$\boldsymbol{\beta}=k_1\boldsymbol{\alpha}_1+k_2\boldsymbol{\alpha}_2+\cdots+k_m\boldsymbol{\alpha}_m,$$

则称向量 $\boldsymbol{\beta}$ 能被向量组 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_m$ 线性表示，即 $\boldsymbol{\beta}$ 就在由 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_m$ 张成的空间中．

**线性相关** 对于 $m$ 个 $n$ 维向量 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_m$，若存在一组不全为零的数 $k_1,k_2,\cdots,k_m$，使得

$$k_1\boldsymbol{\alpha}_1+k_2\boldsymbol{\alpha}_2+\cdots+k_m\boldsymbol{\alpha}_m=\boldsymbol O,$$

则称向量组 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_m$ 线性相关．

含有零向量或有成比例的向量的向量组必线性相关．

为了更好理解线性相关，即张成空间为 $\boldsymbol O$ 这个概念，不妨设 $k_i\neq0$，于是

$$-k_i\boldsymbol{\alpha}_i=k_1\boldsymbol{\alpha}_1+\cdots+k_{i-1}\boldsymbol{\alpha}_{i-1}+k_{i+1}\boldsymbol{\alpha}_{i+1}+\cdots+k_m\boldsymbol{\alpha}_m,$$

得

$$\boldsymbol{\alpha}_i=-\frac{k_1}{k_i}\boldsymbol{\alpha}_1-\cdots-\frac{k_{i-1}}{k_i}\boldsymbol{\alpha}_{i-1}-\frac{k_{i+1}}{k_i}\boldsymbol{\alpha}_{i+1}-\cdots-\frac{k_m}{k_i}\boldsymbol{\alpha}_m,$$

则称 $\boldsymbol{\alpha}_i$ 是由 $\boldsymbol{\alpha}_1,\cdots,\boldsymbol{\alpha}_{i-1},\boldsymbol{\alpha}_{i+1},\cdots,\boldsymbol{\alpha}_m$ 张成空间中的一个向量，即 $\boldsymbol{\alpha}_i$ 可被表示，亦即至少有一个向量可由其他向量线性表示．

$0\times\boldsymbol{\alpha}_1+0\times\boldsymbol{\alpha}_2+\cdots+1\times\boldsymbol O=\boldsymbol O$，则含有零向量的向量组一定线性相关．

$\boldsymbol{\beta}=k\boldsymbol{\alpha}\Rightarrow k\boldsymbol{\alpha}-\boldsymbol{\beta}=\boldsymbol O$，则有成比例的向量的向量组线性相关．

**线性无关** 若不存在不全为零的数 $k_1,k_2,\cdots,k_m$，使得 $k_1\boldsymbol{\alpha}_1+k_2\boldsymbol{\alpha}_2+\cdots+k_m\boldsymbol{\alpha}_m=\boldsymbol O$ 成立，则称向量组 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_m$ 线性无关；亦即只有当 $k_1=k_2=\cdots=k_m=0$ 时，才有 $k_1\boldsymbol{\alpha}_1+k_2\boldsymbol{\alpha}_2+\cdots+k_m\boldsymbol{\alpha}_m=\boldsymbol O$ 成立，则称向量组 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_m$ 线性无关．

单个非零向量，两个不成比例的向量均线性无关．

向量组或线性相关或线性无关，二者必居其一且仅居其一．

向量组中不存在任何一个向量可由其他向量线性表示的情况，则向量组线性无关．如果一组向量线性无关，说明这组向量没有一个是多余的，这些向量每一个都对它们张成的 $n$ 维空间有贡献．

线性无关的向量张成空间，与这些向量线性相关的向量在张成的空间中．

#### 5. 判别线性相关性的七大定理　★（不需要掌握证明）

**定理 1** 向量组 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_n(n\geqslant2)$ 线性相关的充要条件是向量组中至少有一个向量可由其余的 $n-1$ 个向量线性表示．

> **注** 证　先证必要性．设向量组 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_n(n\geqslant2)$ 线性相关，则存在 $n$ 个不全为零的数 $k_1,k_2,\cdots,k_n$，使得
>
> $$k_1\boldsymbol{\alpha}_1+k_2\boldsymbol{\alpha}_2+\cdots+k_n\boldsymbol{\alpha}_n=\boldsymbol O.$$
>
> 不妨设 $k_1\neq0$，于是由向量的线性运算规则得

$$\boldsymbol{\alpha}_1=-\frac{k_2}{k_1}\boldsymbol{\alpha}_2-\frac{k_3}{k_1}\boldsymbol{\alpha}_3-\cdots-\frac{k_n}{k_1}\boldsymbol{\alpha}_n.$$

再证充分性．不妨设 $\boldsymbol{\alpha}_1$ 可用 $\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3,\cdots,\boldsymbol{\alpha}_n$ 线性表示，即

$$\boldsymbol{\alpha}_1=l_2\boldsymbol{\alpha}_2+l_3\boldsymbol{\alpha}_3+\cdots+l_n\boldsymbol{\alpha}_n,$$

于是有

$$1\boldsymbol{\alpha}_1-l_2\boldsymbol{\alpha}_2-l_3\boldsymbol{\alpha}_3-\cdots-l_n\boldsymbol{\alpha}_n=\boldsymbol O,$$

显然 $1,-l_2,-l_3,\cdots,-l_n$ 不全为零，故向量组 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_n$ 线性相关．

其逆否命题：向量组 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_n(n\geqslant2)$ 线性无关的充要条件是 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_n$ 中任一向量都不能由其余的 $n-1$ 个向量线性表示．

设 $\boldsymbol{\alpha}_1=\begin{bmatrix}a_1\\a_2\\\vdots\\a_n\end{bmatrix}$ 是 $n$ 维空间中的一个向量，若有 $\boldsymbol{\alpha}_1=\begin{bmatrix}a_1\\a_2\\\vdots\\a_n\end{bmatrix}$ 张成一个空间，则这个空间为 $n$ 维空间里的 1 维子空间．

若有 $\boldsymbol{\alpha}_1=\begin{bmatrix}a_{11}\\a_{21}\\\vdots\\a_{n1}\end{bmatrix}$，$\boldsymbol{\alpha}_2=\begin{bmatrix}a_{12}\\a_{22}\\\vdots\\a_{n2}\end{bmatrix}$，$\cdots$，$\boldsymbol{\alpha}_m=\begin{bmatrix}a_{1m}\\a_{2m}\\\vdots\\a_{nm}\end{bmatrix}(n\geqslant m)$ 张成一个空间，则这个空间为 $n$ 维空间中的 $m$ 维子空间．

**定理 2** 若向量组 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_n$ 线性无关，而 $\boldsymbol{\beta},\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_n$ 线性相关，则 $\boldsymbol{\beta}$ 可由 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_n$ 线性表示，且表示法唯一．

> **注** 证　因为 $\boldsymbol{\beta},\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_n$ 线性相关，所以存在不全为零的数 $k,k_1,k_2,\cdots,k_n$，使得
>
> $$k\boldsymbol{\beta}+k_1\boldsymbol{\alpha}_1+k_2\boldsymbol{\alpha}_2+\cdots+k_n\boldsymbol{\alpha}_n=\boldsymbol O,$$
>
> 其中 $k\neq0$（如果 $k=0$，则由 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_n$ 线性无关，得 $k_1,k_2,\cdots,k_n$ 必须全为零，这与 $k,k_1,k_2,\cdots,k_n$ 不全为零矛盾），于是 $\boldsymbol{\beta}$ 可由 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_n$ 线性表示为
>
> $$\boldsymbol{\beta}=-\frac{k_1}{k}\boldsymbol{\alpha}_1-\frac{k_2}{k}\boldsymbol{\alpha}_2-\cdots-\frac{k_n}{k}\boldsymbol{\alpha}_n.$$
>
> 再证表示法唯一．设有两种不同的表示法，

$$\boldsymbol{\beta}=l_1\boldsymbol{\alpha}_1+l_2\boldsymbol{\alpha}_2+\cdots+l_n\boldsymbol{\alpha}_n$$

$$=h_1\boldsymbol{\alpha}_1+h_2\boldsymbol{\alpha}_2+\cdots+h_n\boldsymbol{\alpha}_n,$$

于是

$$(l_1-h_1)\boldsymbol{\alpha}_1+(l_2-h_2)\boldsymbol{\alpha}_2+\cdots+(l_n-h_n)\boldsymbol{\alpha}_n=\boldsymbol O,$$

因为 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_n$ 线性无关，所以必有

$$l_i-h_i=0,\text{即}l_i=h_i,i=1,2,\cdots,n,$$

与假设矛盾，故 $\boldsymbol{\beta}$ 由 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_n$ 线性表示的表示法唯一．

**定理 3** 如果向量组 $\boldsymbol{\beta}_1,\boldsymbol{\beta}_2,\cdots,\boldsymbol{\beta}_t$ 可由向量组 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_s$ 线性表示，且 $t>s$，则 $\boldsymbol{\beta}_1,\boldsymbol{\beta}_2,\cdots,\boldsymbol{\beta}_t$ 线性相关（以少表多，多的相关）．

由定理条件可知，若有 $\boldsymbol{\beta}_1,\boldsymbol{\beta}_2,\boldsymbol{\beta}_3;\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2$，且 $\boldsymbol{\beta}_1,\boldsymbol{\beta}_2,\boldsymbol{\beta}_3$ 在 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2$ 张成的空间中，则在同一空间中的 $\boldsymbol{\beta}_1,\boldsymbol{\beta}_2,\boldsymbol{\beta}_3$ 线性相关，无论 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2$ 是否线性相关．

若 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2$ 线性相关，则 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2$ 共线，那么由 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2$ 线性表示的 $\boldsymbol{\beta}_1,\boldsymbol{\beta}_2,\boldsymbol{\beta}_3$ 也在这条线上，即 $\boldsymbol{\beta}_1,\boldsymbol{\beta}_2,\boldsymbol{\beta}_3$ 线性相关．

> **注** 证　以 $t=3,s=2$ 来证明，便于考生理解．
>
> 设 $\begin{cases}\boldsymbol{\beta}_1=k_{11}\boldsymbol{\alpha}_1+k_{21}\boldsymbol{\alpha}_2,\\\boldsymbol{\beta}_2=k_{12}\boldsymbol{\alpha}_1+k_{22}\boldsymbol{\alpha}_2,\\\boldsymbol{\beta}_3=k_{13}\boldsymbol{\alpha}_1+k_{23}\boldsymbol{\alpha}_2,\end{cases}$ 欲证 $\boldsymbol{\beta}_1,\boldsymbol{\beta}_2,\boldsymbol{\beta}_3$ 线性相关，只需证存在不全为零的数 $l_1,l_2,l_3$，使得
>
> $$l_1\boldsymbol{\beta}_1+l_2\boldsymbol{\beta}_2+l_3\boldsymbol{\beta}_3=\boldsymbol O,$$
>
> 即
>
> $$l_1(k_{11}\boldsymbol{\alpha}_1+k_{21}\boldsymbol{\alpha}_2)+l_2(k_{12}\boldsymbol{\alpha}_1+k_{22}\boldsymbol{\alpha}_2)+l_3(k_{13}\boldsymbol{\alpha}_1+k_{23}\boldsymbol{\alpha}_2)=\boldsymbol O,$$
>
> 整理得
>
> $$(k_{11}l_1+k_{12}l_2+k_{13}l_3)\boldsymbol{\alpha}_1+(k_{21}l_1+k_{22}l_2+k_{23}l_3)\boldsymbol{\alpha}_2=\boldsymbol O.\quad(*)$$
>
> 当 $\begin{cases}k_{11}l_1+k_{12}l_2+k_{13}l_3=0,\\k_{21}l_1+k_{22}l_2+k_{23}l_3=0\end{cases}$ 时，显然 $(*)$ 式成立，而这个方程组是 3 个未知数 $l_1,l_2,l_3$，2 个方程的情形，未知数个数大于方程个数，必有非零解，即存在不全为零的数 $l_1,l_2,l_3$，故 $\boldsymbol{\beta}_1,\boldsymbol{\beta}_2,\boldsymbol{\beta}_3$ 线性相关．

其等价命题：如果向量组 $\boldsymbol{\beta}_1,\boldsymbol{\beta}_2,\cdots,\boldsymbol{\beta}_t$ 可由向量组 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_s$ 线性表示，且 $\boldsymbol{\beta}_1,\boldsymbol{\beta}_2,\cdots,\boldsymbol{\beta}_t$ 线性无关，则 $t\leqslant s$．

**定理 4** 设 $m$ 个 $n$ 维向量 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_m$，其中

$$\boldsymbol{\alpha}_1=[a_{11},a_{21},\cdots,a_{n1}]^{\mathrm T},$$

$$\boldsymbol{\alpha}_2=[a_{12},a_{22},\cdots,a_{n2}]^{\mathrm T},$$

$$\cdots\cdots$$

$$\boldsymbol{\alpha}_m=[a_{1m},a_{2m},\cdots,a_{nm}]^{\mathrm T}.$$

向量组 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_m$ 线性相关 $\Leftrightarrow$ 齐次线性方程组

$$[\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_m]\begin{bmatrix}x_1\\x_2\\\vdots\\x_m\end{bmatrix}=x_1\boldsymbol{\alpha}_1+x_2\boldsymbol{\alpha}_2+\cdots+x_m\boldsymbol{\alpha}_m=\boldsymbol O\quad(*)$$

有非零解 $\Leftrightarrow r([\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_m])<m$．

> 图：方程组形式为 $\begin{cases}a_{11}x_1+a_{12}x_2+\cdots+a_{1m}x_m=0,\\a_{21}x_1+a_{22}x_2+\cdots+a_{2m}x_m=0,\\\cdots\cdots\\a_{n1}x_1+a_{n2}x_2+\cdots+a_{nm}x_m=0,\end{cases}$ 为 $n$ 个方程、$m$ 个未知量的方程组；向量组形式为 $x_1\begin{bmatrix}a_{11}\\a_{21}\\\vdots\\a_{n1}\end{bmatrix}+x_2\begin{bmatrix}a_{12}\\a_{22}\\\vdots\\a_{n2}\end{bmatrix}+\cdots+x_m\begin{bmatrix}a_{1m}\\a_{2m}\\\vdots\\a_{nm}\end{bmatrix}=\boldsymbol O$，$x_i$ 在方程组里叫解，在向量组里叫组合的系数．

定理 4 的等价命题：$\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_m$ 线性无关的充分必要条件是齐次线性方程组 $(*)$ 只有零解．

向量组 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_m$ 线性无关

$\Leftrightarrow$ 只有全为 0 的 $x_1,x_2,\cdots,x_m$，使 $x_1\boldsymbol{\alpha}_1+x_2\boldsymbol{\alpha}_2+\cdots+x_m\boldsymbol{\alpha}_m=\boldsymbol O$ 成立

$$\Leftrightarrow[\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_m]\begin{bmatrix}x_1\\x_2\\\vdots\\x_m\end{bmatrix}=\boldsymbol O\text{ 只有零解}$$

$$\Leftrightarrow r([\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_m])=m.$$

> **注**（1）如果 $n<m$，即方程个数小于未知数个数，则齐次线性方程组 $(*)$ 求解时必有自由未知量，即必有非零解．因此，任何 $n+1$ 个 $n$ 维向量都是线性相关的．
>
> （2）$n$ 个 $n$ 维列向量 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_n$ 线性相关 $\Leftrightarrow|\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_n|=0$．
>
> （线性无关 $\Leftrightarrow|\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_n|\neq0$）

> **总结**（1）方程个数小于未知数个数，形如 $(m>n)$ 的矩阵，一定有非零解．

（2）方程个数等于未知数个数．

形如 $(m=n)$，取系数行列式，行列式为 0，有非零解；行列式不为 0，只有零解．

（3）方程个数大于未知数个数．

形如 $(m<n)$，这种形式的方程组是不存在的．

**定理 5** 向量 $\boldsymbol{\beta}$ 可由向量组 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_s$ 线性表示

$\Leftrightarrow$ 非齐次线性方程组 $[\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_s]\begin{bmatrix}x_1\\x_2\\\vdots\\x_s\end{bmatrix}=x_1\boldsymbol{\alpha}_1+x_2\boldsymbol{\alpha}_2+\cdots+x_s\boldsymbol{\alpha}_s=\boldsymbol{\beta}$ 有解

$$\Leftrightarrow r([\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_s])=r([\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_s,\boldsymbol{\beta}]).$$

反之则有，向量 $\boldsymbol{\beta}$ 不能由向量组 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_s$ 线性表示

$$\Leftrightarrow[\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_s]\begin{bmatrix}x_1\\x_2\\\vdots\\x_s\end{bmatrix}=x_1\boldsymbol{\alpha}_1+x_2\boldsymbol{\alpha}_2+\cdots+x_s\boldsymbol{\alpha}_s=\boldsymbol{\beta}\text{ 无解}$$

$$\Leftrightarrow r([\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_s])\neq r([\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_s,\boldsymbol{\beta}]).$$

**定理 6** 如果向量组 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_m$ 中有一部分向量线性相关，则整个向量组也线性相关．

> **注** 证　不妨设 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_j(j<m)$ 线性相关，于是有不全为零的数 $k_1,k_2,\cdots,k_j$，使
>
> $$k_1\boldsymbol{\alpha}_1+k_2\boldsymbol{\alpha}_2+\cdots+k_j\boldsymbol{\alpha}_j=\boldsymbol O,$$
>
> 从而有不全为零的数 $k_1,k_2,\cdots,k_j,0,\cdots,0$，使
>
> $$k_1\boldsymbol{\alpha}_1+k_2\boldsymbol{\alpha}_2+\cdots+k_j\boldsymbol{\alpha}_j+0\boldsymbol{\alpha}_{j+1}+\cdots+0\boldsymbol{\alpha}_m=\boldsymbol O,$$
>
> 故 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_m$ 也线性相关．

其逆否命题：如果 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_m$ 线性无关，则其任一部分向量组都线性无关．

$\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_m$ 线性无关，说明这 $m$ 个向量张成 $m$ 维空间，那么即使去掉 $n(n<m)$ 个向量，剩下的 $m-n$ 个向量依然张成 $m-n$ 维空间，即这 $m-n$ 个向量线性无关．

> **总结** 部分相关，整体必相关；整体无关，部分必无关．

**定理 7** 如果一组 $n$ 维向量 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_s$ 线性无关，那么把这些向量各任意添加 $m$ 个分量所得到的新向量 $(n+m)$ 维组 $\boldsymbol{\alpha}_1^*,\boldsymbol{\alpha}_2^*,\cdots,\boldsymbol{\alpha}_s^*$ 也是线性无关的．

其逆否命题：如果 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_s$ 线性相关，那么它们各去掉相同的若干个分量所得到的新向量组也是线性相关的．

> **注** 事实上，对于
>
> $$\boldsymbol A=[\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_s],\quad\boldsymbol B=[\boldsymbol{\alpha}_1^*,\boldsymbol{\alpha}_2^*,\cdots,\boldsymbol{\alpha}_s^*],$$
>
> 其中 $\boldsymbol{\alpha}_1^*,\boldsymbol{\alpha}_2^*,\cdots,\boldsymbol{\alpha}_s^*$ 是分别在 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_s$ 后面任加 $m$ 个分量得到的．如果 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_s$ 线性无关，即齐次线性方程组 $\boldsymbol A\boldsymbol x=\boldsymbol O$ 只有零解，则 $\boldsymbol B\boldsymbol x=\boldsymbol O$ 显然也只有零解（即 $\boldsymbol{\alpha}_1^*,\boldsymbol{\alpha}_2^*,\cdots,\boldsymbol{\alpha}_s^*$ 也线性无关）；反之，如果 $\boldsymbol{\alpha}_1^*,\boldsymbol{\alpha}_2^*,\cdots,\boldsymbol{\alpha}_s^*$ 线性相关，即 $\boldsymbol B\boldsymbol x=\boldsymbol O$ 有非零解，则 $\boldsymbol A\boldsymbol x=\boldsymbol O$ 也有非零解（即 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_s$ 也线性相关）．

> **总结** 原来无关，延长必无关；原来相关，缩短必相关．

**例 3.1** 已知 $\boldsymbol{\alpha}_1=[1,4,0,2]^{\mathrm T}$，$\boldsymbol{\alpha}_2=[2,7,1,3]^{\mathrm T}$，$\boldsymbol{\alpha}_3=[0,1,-1,a]^{\mathrm T}$，$\boldsymbol{\beta}=[3,10,b,4]^{\mathrm T}$，问

（1）$a,b$ 取何值时，$\boldsymbol{\beta}$ 不能由 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3$ 线性表示？$\Rightarrow r([\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3])+1=r([\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3,\boldsymbol{\beta}])$

（2）$a,b$ 取何值时，$\boldsymbol{\beta}$ 可由 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3$ 线性表示？并写出此表达式．$\Rightarrow r([\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3])=r([\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3,\boldsymbol{\beta}])$

**分析** $\boldsymbol{\beta}=x_1\boldsymbol{\alpha}_1+x_2\boldsymbol{\alpha}_2+x_3\boldsymbol{\alpha}_3$．

若 $\boldsymbol{\beta}$ 不能由 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_3$ 线性表示，则 $\boldsymbol{\beta}$ 不在由 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3$ 张成的空间中；

若 $\boldsymbol{\beta}$ 可由 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_3$ 线性表示，则 $\boldsymbol{\beta}$ 在由 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3$ 张成的空间中．

$$\begin{bmatrix}1&2&0&3\\4&7&1&10\\0&1&-1&b\\2&3&a&4\end{bmatrix}\xrightarrow{\text{化为行阶梯形矩阵}}\begin{bmatrix}1&2&0&3\\0&-1&1&-2\\0&0&a-1&0\\0&0&0&b-2\end{bmatrix},$$

再讨论 $a$ 和 $b$ 的取值．

**解** 因为

$$\begin{bmatrix}1&2&0&3\\4&7&1&10\\0&1&-1&b\\2&3&a&4\end{bmatrix}\to\begin{bmatrix}1&2&0&3\\0&-1&1&-2\\0&1&-1&b\\0&-1&a&-2\end{bmatrix}\to\begin{bmatrix}1&2&0&3\\0&-1&1&-2\\0&0&a-1&0\\0&0&0&b-2\end{bmatrix},$$

所以

（1）当 $b\neq2$ 时，线性方程组 $[\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3]\boldsymbol x=\boldsymbol{\beta}$ 无解，此时 $\boldsymbol{\beta}$ 不能由 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3$ 线性表示．

（2）当 $b=2,a\neq1$ 时，线性方程组 $[\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3]\boldsymbol x=\boldsymbol{\beta}$ 有唯一解：

$$\boldsymbol x=[x_1,x_2,x_3]^{\mathrm T}=[-1,2,0]^{\mathrm T},$$

于是 $\boldsymbol{\beta}$ 可唯一表示为 $\boldsymbol{\beta}=-\boldsymbol{\alpha}_1+2\boldsymbol{\alpha}_2$；

当 $b=2,a=1$ 时，线性方程组 $[\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3]\boldsymbol x=\boldsymbol{\beta}$ 有无穷多解：

$$\boldsymbol x=[x_1,x_2,x_3]^{\mathrm T}=k[-2,1,1]^{\mathrm T}+[-1,2,0]^{\mathrm T},$$

其中 $k$ 为任意常数，这时 $\boldsymbol{\beta}$ 可由 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3$ 线性表示为

$$\boldsymbol{\beta}=-(2k+1)\boldsymbol{\alpha}_1+(k+2)\boldsymbol{\alpha}_2+k\boldsymbol{\alpha}_3.$$

**例 3.2** 设向量组 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_s$ 线性相关，$\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3,\cdots,\boldsymbol{\alpha}_s,\boldsymbol{\alpha}_{s+1}$ 线性无关，问：

（1）$\boldsymbol{\alpha}_1$ 能否由 $\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3,\cdots,\boldsymbol{\alpha}_s$ 线性表示？证明你的结论；

（2）$\boldsymbol{\alpha}_{s+1}$ 能否由 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_s$ 线性表示？证明你的结论．

**解**（1）$\boldsymbol{\alpha}_1$ 能由 $\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3,\cdots,\boldsymbol{\alpha}_s$ 线性表示．

方法一　由已知 $\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3,\cdots,\boldsymbol{\alpha}_s,\boldsymbol{\alpha}_{s+1}$ 线性无关，得 $\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3,\cdots,\boldsymbol{\alpha}_s$ 线性无关，而 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_s$ 线性相关，故 $\boldsymbol{\alpha}_1$ 可由 $\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3,\cdots,\boldsymbol{\alpha}_s$ 线性表示（且表示法唯一）．

方法二　因 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_s$ 线性相关，故存在不全为零的数 $k_1,k_2,\cdots,k_s$，使得

$$k_1\boldsymbol{\alpha}_1+k_2\boldsymbol{\alpha}_2+\cdots+k_s\boldsymbol{\alpha}_s=\boldsymbol O,$$

其中 $k_1\neq0$，因为若 $k_1=0$，则 $k_2,k_3,\cdots,k_s$ 不全为零，可得 $\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3,\cdots,\boldsymbol{\alpha}_s$ 线性相关，从而 $\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3,\cdots,\boldsymbol{\alpha}_s,\boldsymbol{\alpha}_{s+1}$ 线性相关，这和已知矛盾，故 $k_1\neq0$，则有

$$\boldsymbol{\alpha}_1=-\frac{1}{k_1}(k_2\boldsymbol{\alpha}_2+k_3\boldsymbol{\alpha}_3+\cdots+k_s\boldsymbol{\alpha}_s)\overset{\text{记}}{=}l_2\boldsymbol{\alpha}_2+l_3\boldsymbol{\alpha}_3+\cdots+l_s\boldsymbol{\alpha}_s,\quad(*)$$

即 $\boldsymbol{\alpha}_1$ 可由 $\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3,\cdots,\boldsymbol{\alpha}_s$ 线性表示（且表示法唯一）．

（2）$\boldsymbol{\alpha}_{s+1}$ 不能由 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_s$ 线性表示．

用反证法．设 $\boldsymbol{\alpha}_{s+1}$ 可由 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_s$ 线性表示，且

$$\boldsymbol{\alpha}_{s+1}=\lambda_1\boldsymbol{\alpha}_1+\lambda_2\boldsymbol{\alpha}_2+\cdots+\lambda_s\boldsymbol{\alpha}_s,$$

由 (1)，将 $(*)$ 式代入上式，得

$$\boldsymbol{\alpha}_{s+1}=(\lambda_1l_2+\lambda_2)\boldsymbol{\alpha}_2+(\lambda_1l_3+\lambda_3)\boldsymbol{\alpha}_3+\cdots+(\lambda_1l_s+\lambda_s)\boldsymbol{\alpha}_s,$$

则 $\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3,\cdots,\boldsymbol{\alpha}_{s+1}$ 线性相关，这和已知矛盾，故 $\boldsymbol{\alpha}_{s+1}$ 不能由 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_s$ 线性表示．

> **注** 考研真题"设向量组 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3$ 线性相关，向量组 $\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3,\boldsymbol{\alpha}_4$ 线性无关．问：(1) $\boldsymbol{\alpha}_1$ 能否由 $\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3$ 线性表示？证明你的结论．(2) $\boldsymbol{\alpha}_4$ 能否由 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3$ 线性表示？证明你的结论．"是由本题改编而得，而考生做得并不理想．

**例 3.3** 设 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_s$ 是 $s$ 个 $n$ 维向量，下列论断正确的是（　　）．

（A）若 $\boldsymbol{\alpha}_s$ 不能由 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_{s-1}$ 线性表示，则向量组 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_s$ 线性无关

（B）已知存在不全为零的数 $k_1,k_2,\cdots,k_{s-1}$，使得 $k_1\boldsymbol{\alpha}_1+k_2\boldsymbol{\alpha}_2+\cdots+k_{s-1}\boldsymbol{\alpha}_{s-1}+0\boldsymbol{\alpha}_s=\boldsymbol O$，则 $\boldsymbol{\alpha}_s$ 不能由 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_{s-1}$ 线性表示

（C）若 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_s$ 线性相关，则任一向量均可由其余向量线性表示

（D）若 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_s$ 线性相关，$\boldsymbol{\alpha}_s$ 不能由 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_{s-1}$ 线性表示，则 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_{s-1}$ 线性相关

**解** 应选 (D)．

(A) 不正确．因 $\boldsymbol{\alpha}_s$ 不能由 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_{s-1}$ 线性表示，并不能排除别的向量能由其余向量线性表示，如 $\boldsymbol{\alpha}_1=[1,0]$，$\boldsymbol{\alpha}_2=[2,0]$，$\boldsymbol{\alpha}_3=[0,2]$，虽然 $\boldsymbol{\alpha}_3$ 不能由 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2$ 线性表示，但 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2$ 线性相关．

(B) 不正确．因使 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_s$ 线性相关的线性组合系数不唯一（特别是 $\boldsymbol{\alpha}_s=\boldsymbol O$ 时，显然 $\boldsymbol{\alpha}_s$ 仍可由 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_{s-1}$ 线性表示）．当存在另一组不全为零的数 $l_1,l_2,\cdots,l_s(l_s\neq0)$，使等式

$$l_1\boldsymbol{\alpha}_1+l_2\boldsymbol{\alpha}_2+\cdots+l_s\boldsymbol{\alpha}_s=\boldsymbol O$$

成立时，$\boldsymbol{\alpha}_s$ 仍可由 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_{s-1}$ 线性表示．例如：$\boldsymbol{\alpha}_1=[1,1]$，$\boldsymbol{\alpha}_2=[2,2]$，$\boldsymbol{\alpha}_3=[3,3]$，有 $2\boldsymbol{\alpha}_1-\boldsymbol{\alpha}_2+0\boldsymbol{\alpha}_3=\boldsymbol O$，但又有 $\boldsymbol{\alpha}_3=\boldsymbol{\alpha}_1+\boldsymbol{\alpha}_2$．

(C) 不正确．例如 $\boldsymbol{\alpha}_1=[0,0]$，$\boldsymbol{\alpha}_2=[1,0]$ 线性相关，$\boldsymbol{\alpha}_1$ 可由 $\boldsymbol{\alpha}_2$ 线性表示，但 $\boldsymbol{\alpha}_2$ 不能由 $\boldsymbol{\alpha}_1$ 线性表示．

(D) 正确．因若 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_{s-1}$ 线性无关，而已知 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_s$ 线性相关，故由定理 2 知，$\boldsymbol{\alpha}_s$ 必可由 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_{s-1}$ 线性表示（且表示法唯一），这和已知矛盾，故 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_{s-1}$ 线性相关．

**例 3.4** 已知 4 维列向量组 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3,\boldsymbol{\alpha}_4$ 线性无关，则下列向量组中线性无关的是（　　）．

(A) $\boldsymbol{\alpha}_1-\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_2-\boldsymbol{\alpha}_3,\boldsymbol{\alpha}_3-\boldsymbol{\alpha}_4,\boldsymbol{\alpha}_4-\boldsymbol{\alpha}_1$

(B) $\boldsymbol{\alpha}_1+\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_2+\boldsymbol{\alpha}_3,\boldsymbol{\alpha}_3+\boldsymbol{\alpha}_4,\boldsymbol{\alpha}_4+\boldsymbol{\alpha}_1$

(C) $\boldsymbol{\alpha}_1+\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_2+\boldsymbol{\alpha}_3,\boldsymbol{\alpha}_3-\boldsymbol{\alpha}_4,\boldsymbol{\alpha}_4-\boldsymbol{\alpha}_1$

(D) $\boldsymbol{\alpha}_1+\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_2+\boldsymbol{\alpha}_3,\boldsymbol{\alpha}_3+\boldsymbol{\alpha}_4,\boldsymbol{\alpha}_4-\boldsymbol{\alpha}_1$

**分析** 题目的意思是找出一个选项，它的 4 个向量也可以表示由 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3,\boldsymbol{\alpha}_4$ 张成的这个空间，即找出 4 维空间的另一个基．

**解** 应选 (D)．

方法一　排除法．

选项 (A)，$(\boldsymbol{\alpha}_1-\boldsymbol{\alpha}_2)+(\boldsymbol{\alpha}_2-\boldsymbol{\alpha}_3)+(\boldsymbol{\alpha}_3-\boldsymbol{\alpha}_4)+(\boldsymbol{\alpha}_4-\boldsymbol{\alpha}_1)=\boldsymbol O$；

选项 (B)，$(\boldsymbol{\alpha}_1+\boldsymbol{\alpha}_2)-(\boldsymbol{\alpha}_2+\boldsymbol{\alpha}_3)+(\boldsymbol{\alpha}_3+\boldsymbol{\alpha}_4)-(\boldsymbol{\alpha}_4+\boldsymbol{\alpha}_1)=\boldsymbol O$；

选项 (C)，$(\boldsymbol{\alpha}_1+\boldsymbol{\alpha}_2)-(\boldsymbol{\alpha}_2+\boldsymbol{\alpha}_3)+(\boldsymbol{\alpha}_3-\boldsymbol{\alpha}_4)+(\boldsymbol{\alpha}_4-\boldsymbol{\alpha}_1)=\boldsymbol O$．

故选项 (A)，(B)，(C) 均是线性相关的向量组，由排除法，应选 (D)．

方法二　

$$[\boldsymbol{\alpha}_1+\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_2+\boldsymbol{\alpha}_3,\boldsymbol{\alpha}_3+\boldsymbol{\alpha}_4,\boldsymbol{\alpha}_4-\boldsymbol{\alpha}_1]=[\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3,\boldsymbol{\alpha}_4]\begin{bmatrix}1&0&0&-1\\1&1&0&0\\0&1&1&0\\0&0&1&1\end{bmatrix},$$

两边取行列式，因 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3,\boldsymbol{\alpha}_4$ 线性无关，则 $|\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3,\boldsymbol{\alpha}_4|\neq0$．又

$$\begin{vmatrix}1&0&0&-1\\1&1&0&0\\0&1&1&0\\0&0&1&1\end{vmatrix}=2\neq0,$$

故 $|\boldsymbol{\alpha}_1+\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_2+\boldsymbol{\alpha}_3,\boldsymbol{\alpha}_3+\boldsymbol{\alpha}_4,\boldsymbol{\alpha}_4-\boldsymbol{\alpha}_1|\neq0$，向量组 $\boldsymbol{\alpha}_1+\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_2+\boldsymbol{\alpha}_3,\boldsymbol{\alpha}_3+\boldsymbol{\alpha}_4,\boldsymbol{\alpha}_4-\boldsymbol{\alpha}_1$ 线性无关，应选 (D)．

**例 3.5** 设 $a_1,a_2,\cdots,a_s$ 是 $s$ 个互不相同的数，试讨论 $s$ 个 $n$ 维列向量 $\boldsymbol{\alpha}_i=[1,a_i,a_i^2,\cdots,a_i^{n-1}]^{\mathrm T}$ $(i=1,2,\cdots,s)$ 的线性相关性．

**分析** 若 $s<n$，则

$$\boldsymbol A=\begin{bmatrix}1&1&\cdots&1\\a_1&a_2&\cdots&a_s\\a_1^2&a_2^2&\cdots&a_s^2\\\vdots&\vdots&&\vdots\\a_1^{s-1}&a_2^{s-1}&\cdots&a_s^{s-1}\\\vdots&\vdots&&\vdots\\a_1^{n-1}&a_2^{n-1}&\cdots&a_s^{n-1}\end{bmatrix}\xrightarrow{\text{范德蒙德行列式}}\prod_{1\leqslant j<i\leqslant s}(a_j-a_i)\neq0.$$

即 $\begin{bmatrix}1\\a_1\\a_1^2\\\vdots\\a_1^{s-1}\end{bmatrix},\begin{bmatrix}1\\a_2\\a_2^2\\\vdots\\a_2^{s-1}\end{bmatrix},\cdots,\begin{bmatrix}1\\a_s\\a_s^2\\\vdots\\a_s^{s-1}\end{bmatrix}$ 线性无关 $\Rightarrow\begin{bmatrix}1\\a_1\\a_1^2\\\vdots\\a_1^{n-1}\end{bmatrix},\cdots,\begin{bmatrix}1\\a_s\\a_s^2\\\vdots\\a_s^{n-1}\end{bmatrix}$ 线性无关 $\Rightarrow\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_s$ 线性无关．

**解** 若 $s>n$，则 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_s$ 线性相关（向量个数超过向量维数时，向量组必线性相关）．

若 $s=n$，则由范德蒙德行列式

$$|\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_n|=\begin{vmatrix}1&1&\cdots&1\\a_1&a_2&\cdots&a_n\\\vdots&\vdots&&\vdots\\a_1^{n-1}&a_2^{n-1}&\cdots&a_n^{n-1}\end{vmatrix}=\prod_{1\leqslant j<i\leqslant n}(a_i-a_j)\neq0$$

知，方程组 $x_1\boldsymbol{\alpha}_1+x_2\boldsymbol{\alpha}_2+\cdots+x_n\boldsymbol{\alpha}_n=\boldsymbol O$ 有唯一零解，故向量组 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_n$ 线性无关．

若 $s<n$，则由 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_n$ 线性无关（整体）知，$\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_s(s<n)$ 线性无关（部分）．

综上，当 $s>n$ 时，$\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_s$ 线性相关；当 $s\leqslant n$ 时，$\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_s$ 线性无关．

**例 3.6** 设 $\boldsymbol A$ 是 $n$ 阶矩阵，若存在正整数 $k$，使线性方程组 $\boldsymbol A^k\boldsymbol x=\boldsymbol O$ 有解向量 $\boldsymbol{\alpha}$，且 $\boldsymbol A^{k-1}\boldsymbol{\alpha}\neq\boldsymbol O$，证明：向量组 $\boldsymbol{\alpha},\boldsymbol A\boldsymbol{\alpha},\cdots,\boldsymbol A^{k-1}\boldsymbol{\alpha}$ 线性无关．（学习线性无关如何证明）

**证** 设有一组常数 $\lambda_1,\lambda_2,\cdots,\lambda_k$，使得

$$\lambda_1\boldsymbol{\alpha}+\lambda_2\boldsymbol A\boldsymbol{\alpha}+\cdots+\lambda_k\boldsymbol A^{k-1}\boldsymbol{\alpha}=\boldsymbol O,\quad①$$

在式 ① 的两端左边乘 $\boldsymbol A^{k-1}$，得

$$\lambda_1\boldsymbol A^{k-1}\boldsymbol{\alpha}+\lambda_2\boldsymbol A^k\boldsymbol{\alpha}+\cdots+\lambda_k\boldsymbol A^{2k-2}\boldsymbol{\alpha}=\boldsymbol O.$$

由题设条件 $\boldsymbol A^k\boldsymbol{\alpha}=\boldsymbol O$，知 $\boldsymbol A^{k+1}\boldsymbol{\alpha}=\boldsymbol A^{k+2}\boldsymbol{\alpha}=\cdots=\boldsymbol A^{2k-2}\boldsymbol{\alpha}=\boldsymbol O$，从而得 $\lambda_1\boldsymbol A^{k-1}\boldsymbol{\alpha}=\boldsymbol O$．

由于 $\boldsymbol A^{k-1}\boldsymbol{\alpha}\neq\boldsymbol O$，故 $\lambda_1=0$，代入式 ① 得

$$\lambda_2\boldsymbol A\boldsymbol{\alpha}+\lambda_3\boldsymbol A^2\boldsymbol{\alpha}+\cdots+\lambda_k\boldsymbol A^{k-1}\boldsymbol{\alpha}=\boldsymbol O.\quad②$$

在式 ② 的两端左边乘 $\boldsymbol A^{k-2}$，同上可证 $\lambda_2=0$．同理可证 $\lambda_3=\lambda_4=\cdots=\lambda_k=0$，从而得证 $\boldsymbol{\alpha},\boldsymbol A\boldsymbol{\alpha},\boldsymbol A^2\boldsymbol{\alpha},\cdots,\boldsymbol A^{k-1}\boldsymbol{\alpha}$ 线性无关．

### 三、极大线性无关组、等价向量组、向量组的秩

#### 1. 极大线性无关组

在向量组 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_s$ 中，若存在部分组 $\boldsymbol{\alpha}_{i_1},\boldsymbol{\alpha}_{i_2},\cdots,\boldsymbol{\alpha}_{i_t}$ 满足：

① $\boldsymbol{\alpha}_{i_1},\boldsymbol{\alpha}_{i_2},\cdots,\boldsymbol{\alpha}_{i_t}$ 线性无关；

② 向量组中任一向量 $\boldsymbol{\alpha}_i(i=1,2,\cdots,s)$ 均可由 $\boldsymbol{\alpha}_{i_1},\boldsymbol{\alpha}_{i_2},\cdots,\boldsymbol{\alpha}_{i_t}$ 线性表示．

则称向量组 $\boldsymbol{\alpha}_{i_1},\boldsymbol{\alpha}_{i_2},\cdots,\boldsymbol{\alpha}_{i_t}$ 是原向量组的极大线性无关组．

向量组的极大线性无关组一般不唯一，只由一个零向量组成的向量组不存在极大线性无关组，一个线性无关向量组的极大线性无关组就是该向量组本身．

#### 2. 等价向量组

设两个向量组：(Ⅰ) $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_s$，(Ⅱ) $\boldsymbol{\beta}_1,\boldsymbol{\beta}_2,\cdots,\boldsymbol{\beta}_t$．若 (Ⅰ) 中每个向量 $\boldsymbol{\alpha}_i(i=1,2,\cdots,s)$ 均可由 (Ⅱ) 中向量线性表示，则称向量组 (Ⅰ) 可由向量组 (Ⅱ) 线性表示；若向量组 (Ⅰ)，(Ⅱ) 可以相互线性表示，则称向量组 (Ⅰ) 与向量组 (Ⅱ) 是等价向量组，记作 (Ⅰ) $\cong$(Ⅱ)．

在学了极大线性无关组后，去掉向量组中“躺平”的向量，即两个向量组等价，意味着两个向量组的极大无关组等价．

等价向量组满足：

① (Ⅰ) $\cong$(Ⅰ)（反身性）；

② 若 (Ⅰ) $\cong$(Ⅱ)，则 (Ⅱ) $\cong$(Ⅰ)（对称性）；

③ 若 (Ⅰ) $\cong$(Ⅱ)，(Ⅱ) $\cong$(Ⅲ)，则 (Ⅰ) $\cong$(Ⅲ)（传递性）．

向量组和它的极大线性无关组是等价向量组．

> **注** 考生应注意等价矩阵和等价向量组概念的区别．

#### 3. 向量组的秩

向量组 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_s$ 的极大线性无关组 $\boldsymbol{\alpha}_{i_1},\boldsymbol{\alpha}_{i_2},\cdots,\boldsymbol{\alpha}_{i_t}$ 中所含向量的个数 $r$ 称为向量组的秩，记作

$$r(\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_s)=r.$$

等价向量组具有相等的秩，反之未必成立．

**示例** $\boldsymbol{\alpha}_1=\begin{bmatrix}1\\0\end{bmatrix}$，$\boldsymbol{\alpha}_2=\begin{bmatrix}0\\1\end{bmatrix}$，$r(\boldsymbol{\alpha}_1)=r(\boldsymbol{\alpha}_2)=1$，但 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2$ 线性无关，即 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2$ 不能相互线性表示，不能推出等价．

#### 4. 有关秩的重要定理和公式

(1) 三秩相等．

$r(\boldsymbol A)$（矩阵的秩）$=\boldsymbol A$ 的行秩（$\boldsymbol A$ 的行向量组的秩）$=\boldsymbol A$ 的列秩（$\boldsymbol A$ 的列向量组的秩）．

(2) 若 $\boldsymbol A\xrightarrow{\text{初等行变换}}\boldsymbol B$，则

① $\boldsymbol A$ 的行向量组和 $\boldsymbol B$ 的行向量组是等价向量组；

② $\boldsymbol A$ 和 $\boldsymbol B$ 的任何相应的部分列向量组具有相同的线性相关性．

**示例 1** $\begin{bmatrix}\boldsymbol{\alpha}_1^{\mathrm T}\\\boldsymbol{\alpha}_2^{\mathrm T}\end{bmatrix}\xrightarrow{\text{行}}\begin{bmatrix}\boldsymbol{\beta}_1^{\mathrm T}\\\boldsymbol{\beta}_2^{\mathrm T}\end{bmatrix}$

$$\Rightarrow r([\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2])=r([\boldsymbol{\beta}_1,\boldsymbol{\beta}_2])=r([\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\beta}_1,\boldsymbol{\beta}_2]).$$

$\boldsymbol{\beta}_1^{\mathrm T}$ 和 $\boldsymbol{\beta}_2^{\mathrm T}$ 都是 $\boldsymbol{\alpha}_1^{\mathrm T}$ 和 $\boldsymbol{\alpha}_2^{\mathrm T}$ 经互换、倍乘、一行的 $k$ 倍加至另一行而来的，而 $\boldsymbol{\beta}_1^{\mathrm T}$ 和 $\boldsymbol{\beta}_2^{\mathrm T}$ 又可以变回去，即可相互表示．

**示例 2** $[\boldsymbol{\gamma}_1,\boldsymbol{\gamma}_2]\xrightarrow{\text{行}}[\boldsymbol{\tau}_1,\boldsymbol{\tau}_2]$，

$$[\boldsymbol{\gamma}_1,\boldsymbol{\gamma}_2]\begin{bmatrix}x_1\\x_2\end{bmatrix}=\boldsymbol O,[\boldsymbol{\tau}_1,\boldsymbol{\tau}_2]\begin{bmatrix}x_1\\x_2\end{bmatrix}=\boldsymbol O\Rightarrow x_1\boldsymbol{\gamma}_1+x_2\boldsymbol{\gamma}_2=x_1\boldsymbol{\tau}_1+x_2\boldsymbol{\tau}_2.$$

两个方程组的解 $\begin{bmatrix}x_1\\x_2\end{bmatrix}$ 是相同的，也就是说 $\boldsymbol{\gamma}_1,\boldsymbol{\gamma}_2$ 与 $\boldsymbol{\tau}_1,\boldsymbol{\tau}_2$ 前的系数相同，也就意味着它们拥有相同的线性相关性．

(3) 设向量组 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_s$ 及 $\boldsymbol{\beta}_1,\boldsymbol{\beta}_2,\cdots,\boldsymbol{\beta}_t$．若任一 $\boldsymbol{\beta}_i(i=1,2,\cdots,t)$ 均可由 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_s$ 线性表示，则

$$r(\boldsymbol{\beta}_1,\boldsymbol{\beta}_2,\cdots,\boldsymbol{\beta}_t)\leqslant r(\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_s).$$

**例 3.7** 设向量组

$\boldsymbol{\alpha}_1=[1,-1,2,4]^{\mathrm T}$，$\boldsymbol{\alpha}_2=[0,3,1,2]^{\mathrm T}$，$\boldsymbol{\alpha}_3=[3,0,7,14]^{\mathrm T}$，$\boldsymbol{\alpha}_4=[1,-2,2,0]^{\mathrm T}$，$\boldsymbol{\alpha}_5=[2,1,5,10]^{\mathrm T}$，

则该向量组的极大线性无关组是（　　）．

(A) $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3$　　(B) $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_4$　　(C) $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_5$　　(D) $\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3,\boldsymbol{\alpha}_5$

**分析** 将 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3,\boldsymbol{\alpha}_4,\boldsymbol{\alpha}_5$ 拼成四行五列的矩阵，化成行阶梯形矩阵．

**解** 应选 (B)．

将向量组合并成矩阵 $\boldsymbol A$，并作初等行变换，化成行阶梯形矩阵．（本题化成了行最简阶梯形矩阵）

$$\boldsymbol A=[\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3,\boldsymbol{\alpha}_4,\boldsymbol{\alpha}_5]=\begin{bmatrix}1&0&3&1&2\\-1&3&0&-2&1\\2&1&7&2&5\\4&2&14&0&10\end{bmatrix}\to\begin{bmatrix}1&0&3&1&2\\0&3&3&-1&3\\0&1&1&0&1\\0&2&2&-4&2\end{bmatrix}$$

$$\to\begin{bmatrix}1&0&3&1&2\\0&1&1&0&1\\0&3&3&-1&3\\0&2&2&-4&2\end{bmatrix}\to\begin{bmatrix}1&0&3&1&2\\0&1&1&0&1\\0&0&0&-1&0\\0&0&0&-4&0\end{bmatrix}\to\begin{bmatrix}1&0&3&0&2\\0&1&1&0&1\\0&0&0&-1&0\\0&0&0&0&0\end{bmatrix}.$$

$$=[\boldsymbol{\beta}_1,\boldsymbol{\beta}_2,\boldsymbol{\beta}_3,\boldsymbol{\beta}_4,\boldsymbol{\beta}_5]=\boldsymbol B.$$

故 $r(\boldsymbol A)=3$，又 $\boldsymbol B$ 的极大线性无关组为 $\boldsymbol{\beta}_1,\boldsymbol{\beta}_2,\boldsymbol{\beta}_4$ 或 $\boldsymbol{\beta}_1,\boldsymbol{\beta}_3,\boldsymbol{\beta}_4$ 或 $\boldsymbol{\beta}_1,\boldsymbol{\beta}_4,\boldsymbol{\beta}_5$ 或 $\boldsymbol{\beta}_2,\boldsymbol{\beta}_3,\boldsymbol{\beta}_4$ 或 $\boldsymbol{\beta}_2,\boldsymbol{\beta}_4,\boldsymbol{\beta}_5$ 或 $\boldsymbol{\beta}_3,\boldsymbol{\beta}_4,\boldsymbol{\beta}_5$，故 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3,\boldsymbol{\alpha}_4,\boldsymbol{\alpha}_5$ 对应的极大线性无关组为 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_4$ 或 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_3,\boldsymbol{\alpha}_4$ 或 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_4,\boldsymbol{\alpha}_5$ 或 $\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3,\boldsymbol{\alpha}_4$ 或 $\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_4,\boldsymbol{\alpha}_5$ 或 $\boldsymbol{\alpha}_3,\boldsymbol{\alpha}_4,\boldsymbol{\alpha}_5$．对照选项可知，应选 (B)．

> **注**（1）列向量组经初等行变换，化成新的列向量组，即
>
> $$[\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_s]\xrightarrow{\text{初等行变换}}[\boldsymbol{\beta}_1,\boldsymbol{\beta}_2,\cdots,\boldsymbol{\beta}_s],$$
>
> 因 $[\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_s]\boldsymbol x=\boldsymbol O$ 和 $[\boldsymbol{\beta}_1,\boldsymbol{\beta}_2,\cdots,\boldsymbol{\beta}_s]\boldsymbol x=\boldsymbol O$ 是同解方程组，故 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_s$ 和 $\boldsymbol{\beta}_1,\boldsymbol{\beta}_2,\cdots,\boldsymbol{\beta}_s$ 有相同的线性相关性．同样，任何对应的部分向量组
>
> $$[\boldsymbol{\alpha}_{i_1},\boldsymbol{\alpha}_{i_2},\cdots,\boldsymbol{\alpha}_{i_t}]\xrightarrow{\text{初等行变换}}[\boldsymbol{\beta}_{i_1},\boldsymbol{\beta}_{i_2},\cdots,\boldsymbol{\beta}_{i_t}],$$
>
> 因 $[\boldsymbol{\alpha}_{i_1},\boldsymbol{\alpha}_{i_2},\cdots,\boldsymbol{\alpha}_{i_t}]\boldsymbol x=\boldsymbol O$ 和 $[\boldsymbol{\beta}_{i_1},\boldsymbol{\beta}_{i_2},\cdots,\boldsymbol{\beta}_{i_t}]\boldsymbol x=\boldsymbol O$ 同解，故 $\boldsymbol{\alpha}_{i_1},\boldsymbol{\alpha}_{i_2},\cdots,\boldsymbol{\alpha}_{i_t}$ 和 $\boldsymbol{\beta}_{i_1},\boldsymbol{\beta}_{i_2},\cdots,\boldsymbol{\beta}_{i_t}$ 有相同的线性相关性．
>
> （2）将向量组处理成行向量组并作初等列变换，其效果和将向量组处理成列向量组并作初等行变换是一样的．
>
> （3）向量组（或矩阵）的秩是唯一的，其极大线性无关组可以是不唯一的．本题中除 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_4$ 之外，$\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_3,\boldsymbol{\alpha}_4$ 等均是向量组的极大线性无关组，其余向量由极大线性无关组表示时，表示法唯一．
>
> （4）求向量组的极大线性无关组时，只能都作初等行变换（或都作初等列变换），不能既作初等行变换又作初等列变换．
>
> ★★★（5）事实上，本题 $\boldsymbol A=\begin{bmatrix}1&0&1\\-1&3&-2\\2&1&2\\4&2&0\end{bmatrix}\begin{bmatrix}1&0&3&0&2\\0&1&1&0&1\\0&0&0&-1&0\end{bmatrix}$．你是否看出来其中的道理了？若未看出，请看例 3.8．

**例 3.8** 设 $\boldsymbol A=\begin{bmatrix}1&-2&-1&2\\2&-3&-2&3\\2&-2&-2&2\\1&-1&-1&1\end{bmatrix}=\boldsymbol{BC}$，$\boldsymbol B=\begin{bmatrix}-1&-2\\-2&-3\\-2&-2\\-1&-1\end{bmatrix}$，则 $\boldsymbol{CB}=$（　　）．

(A) $\begin{bmatrix}1&0\\-1&2\end{bmatrix}$　　(B) $\begin{bmatrix}1&0\\-1&-2\end{bmatrix}$　　(C) $\begin{bmatrix}-1&0\\-1&2\end{bmatrix}$　　(D) $\begin{bmatrix}-1&0\\-1&-2\end{bmatrix}$

**分析** $\boldsymbol A=[\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3,\boldsymbol{\alpha}_4]=[\boldsymbol{\alpha}_3,\boldsymbol{\alpha}_2]\boldsymbol C$，则 $\boldsymbol C=\begin{bmatrix}-1&0&1&0\\0&1&0&-1\end{bmatrix}$．

**解** 应选 (D)．

$$\boldsymbol A\overset{\text{记}}{=}[\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3,\boldsymbol{\alpha}_4]\xrightarrow{\text{初等行变换}}\begin{bmatrix}1&0&-1&0\\0&1&0&-1\\0&0&0&0\\0&0&0&0\end{bmatrix},$$

由此可知 $\boldsymbol{\alpha}_3,\boldsymbol{\alpha}_2$ 是 $\boldsymbol A$ 的一个极大线性无关组，且 $\boldsymbol{\alpha}_3=-\boldsymbol{\alpha}_1$，$\boldsymbol{\alpha}_2=-\boldsymbol{\alpha}_4$．故

$$\boldsymbol A=[\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3,\boldsymbol{\alpha}_4]=[\boldsymbol{\alpha}_3,\boldsymbol{\alpha}_2]\begin{bmatrix}-1&0&1&0\\0&1&0&-1\end{bmatrix}$$

$$=\begin{bmatrix}-1&-2\\-2&-3\\-2&-2\\-1&-1\end{bmatrix}\begin{bmatrix}-1&0&1&0\\0&1&0&-1\end{bmatrix}=\boldsymbol{BC},$$

于是 $\boldsymbol{CB}=\begin{bmatrix}-1&0&1&0\\0&1&0&-1\end{bmatrix}\begin{bmatrix}-1&-2\\-2&-3\\-2&-2\\-1&-1\end{bmatrix}=\begin{bmatrix}-1&0\\-1&-2\end{bmatrix}$，故选 (D)．

> **注** 本题的新意在于表面上给出矩阵方程 $\boldsymbol A=\boldsymbol{BC}$，又告之 $\boldsymbol A,\boldsymbol B$，让考生求出 $\boldsymbol C$，由于形状“怪异”，导致无从下手．但其实 $\boldsymbol B$ 是由 $\boldsymbol A$ 的极大线性无关组 $\boldsymbol{\alpha}_3,\boldsymbol{\alpha}_2$ 组成的，$\boldsymbol C$ 的第 $i(i=1,2,3,4)$ 列是 $\boldsymbol{\alpha}_i$ 由 $\boldsymbol{\alpha}_3,\boldsymbol{\alpha}_2$ 表示的系数．命题时未直接求 $\boldsymbol C$，是防止考生直接将选项代入，计算 $\boldsymbol{BC}$ 来排除，失去考查功能．更深层的，还可进一步考查
>
> $$\boldsymbol A^9=(\boldsymbol{BC})^9=\boldsymbol B(\boldsymbol{CB})^8\boldsymbol C$$
>
> $$=\boldsymbol B\begin{bmatrix}-1&0\\-1&-2\end{bmatrix}^8\boldsymbol C.$$
>
> 至此，例 3.7 的注 (5) 你也应该看懂了．至于如何求 $\begin{bmatrix}-1&0\\-1&-2\end{bmatrix}^8$，留到第 5 讲再研究．

**例 3.9** 证明：$r(\boldsymbol{AB})\leqslant\min\{r(\boldsymbol A),r(\boldsymbol B)\}$．（秩的不等式证明，结论要记住）

**分析** 证明秩的不等式，一般用向量组作为载体．对于向量组 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_s$ 及 $\boldsymbol{\beta}_1,\boldsymbol{\beta}_2,\cdots,\boldsymbol{\beta}_t$，若任一 $\boldsymbol{\beta}_i(i=1,2,\cdots,t)$ 均可由 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_s$ 线性表示，则 $r(\boldsymbol{\beta}_1,\boldsymbol{\beta}_2,\cdots,\boldsymbol{\beta}_t)\leqslant r(\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_s)$．这是本题证明的依据．

**证** 不妨设 $\boldsymbol A_{m\times n}$，$\boldsymbol B_{n\times s}$．将 $\boldsymbol B$，$\boldsymbol{AB}$ 按行分块为 $\boldsymbol B=\begin{bmatrix}\boldsymbol{\beta}_1\\\boldsymbol{\beta}_2\\\vdots\\\boldsymbol{\beta}_n\end{bmatrix}$，$\boldsymbol{AB}=\boldsymbol C=\begin{bmatrix}\boldsymbol{\gamma}_1\\\boldsymbol{\gamma}_2\\\vdots\\\boldsymbol{\gamma}_m\end{bmatrix}$，于是

$$\boldsymbol{AB}=\begin{bmatrix}a_{11}&a_{12}&\cdots&a_{1n}\\a_{21}&a_{22}&\cdots&a_{2n}\\\vdots&\vdots&&\vdots\\a_{m1}&a_{m2}&\cdots&a_{mn}\end{bmatrix}\begin{bmatrix}\boldsymbol{\beta}_1\\\boldsymbol{\beta}_2\\\vdots\\\boldsymbol{\beta}_n\end{bmatrix}=\begin{bmatrix}a_{11}\boldsymbol{\beta}_1+a_{12}\boldsymbol{\beta}_2+\cdots+a_{1n}\boldsymbol{\beta}_n\\a_{21}\boldsymbol{\beta}_1+a_{22}\boldsymbol{\beta}_2+\cdots+a_{2n}\boldsymbol{\beta}_n\\\vdots\\a_{m1}\boldsymbol{\beta}_1+a_{m2}\boldsymbol{\beta}_2+\cdots+a_{mn}\boldsymbol{\beta}_n\end{bmatrix}=\begin{bmatrix}\boldsymbol{\gamma}_1\\\boldsymbol{\gamma}_2\\\vdots\\\boldsymbol{\gamma}_m\end{bmatrix},$$

所以 $\boldsymbol{AB}$ 的行向量 $\boldsymbol{\gamma}_i(i=1,2,\cdots,m)$ 均可由 $\boldsymbol B$ 的行向量线性表示，故

$$r(\boldsymbol{AB})\leqslant r(\boldsymbol B).$$

同理可证 $r(\boldsymbol{AB})\leqslant r(\boldsymbol A)$，故有 $r(\boldsymbol{AB})\leqslant\min\{r(\boldsymbol A),r(\boldsymbol B)\}$．

**例 3.10** 设 $\boldsymbol A,\boldsymbol B$ 均是 $m\times s$ 矩阵，证明：$r(\boldsymbol A+\boldsymbol B)\leqslant r([\boldsymbol A,\boldsymbol B])\leqslant r(\boldsymbol A)+r(\boldsymbol B)$．（不考证明，直接用）

**分析** 证明秩的不等式，一般用向量组作为载体．为方便理解，假设 $\boldsymbol A$，$\boldsymbol B$ 为 2 个列向量组成的矩阵．

① 令 $\boldsymbol A+\boldsymbol B=[\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2]+[\boldsymbol{\beta}_1,\boldsymbol{\beta}_2]=[\boldsymbol{\alpha}_1+\boldsymbol{\beta}_1,\boldsymbol{\alpha}_2+\boldsymbol{\beta}_2]$，$[\boldsymbol A,\boldsymbol B]=[\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\beta}_1,\boldsymbol{\beta}_2]$，且

$$[\boldsymbol{\alpha}_1+\boldsymbol{\beta}_1,\boldsymbol{\alpha}_2+\boldsymbol{\beta}_2]=[\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\beta}_1,\boldsymbol{\beta}_2]\begin{bmatrix}1&0\\0&1\\1&0\\0&1\end{bmatrix},$$

则

$$r(\boldsymbol A+\boldsymbol B)\leqslant r([\boldsymbol A,\boldsymbol B]).$$

② 秩的不等式的背景：本质上是空间维数的不等，因为空间中的向量间存在互相线性表示的关系．

若 $r(\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\beta}_1,\boldsymbol{\beta}_2)=r(\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2)+r(\boldsymbol{\beta}_1,\boldsymbol{\beta}_2)$，说明在 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2$ 的基础上添加 $\boldsymbol{\beta}_1,\boldsymbol{\beta}_2$ 两个向量，整体的秩就在原来的基础上增加了，说明 $\boldsymbol{\beta}_1,\boldsymbol{\beta}_2$ 独立于 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2$ 而存在．但更多的情况是添进来的 $\boldsymbol{\beta}_1,\boldsymbol{\beta}_2$ 与 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2$ 线性相关，即 $r(\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\beta}_1,\boldsymbol{\beta}_2)<r(\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2)+r(\boldsymbol{\beta}_1,\boldsymbol{\beta}_2)\Rightarrow r([\boldsymbol A,\boldsymbol B])\leqslant r(\boldsymbol A)+r(\boldsymbol B)$．

**证** 设 $r(\boldsymbol A)=p$，$r(\boldsymbol B)=q$，将 $\boldsymbol A,\boldsymbol B$ 按列分块为

$$\boldsymbol A=[\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_s],\quad\boldsymbol B=[\boldsymbol{\beta}_1,\boldsymbol{\beta}_2,\cdots,\boldsymbol{\beta}_s],$$

于是

$$[\boldsymbol A,\boldsymbol B]=[\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_s,\boldsymbol{\beta}_1,\boldsymbol{\beta}_2,\cdots,\boldsymbol{\beta}_s],$$

$$\boldsymbol A+\boldsymbol B=[\boldsymbol{\alpha}_1+\boldsymbol{\beta}_1,\boldsymbol{\alpha}_2+\boldsymbol{\beta}_2,\cdots,\boldsymbol{\alpha}_s+\boldsymbol{\beta}_s].$$

因 $\boldsymbol{\alpha}_i+\boldsymbol{\beta}_i(i=1,2,\cdots,s)$ 均可由向量组 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_s,\boldsymbol{\beta}_1,\boldsymbol{\beta}_2,\cdots,\boldsymbol{\beta}_s$ 线性表示，故

$$r(\boldsymbol A+\boldsymbol B)\leqslant r([\boldsymbol A,\boldsymbol B]).$$

不妨设 $\boldsymbol A,\boldsymbol B$ 的列向量组的极大线性无关组分别为 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_p$ 和 $\boldsymbol{\beta}_1,\boldsymbol{\beta}_2,\cdots,\boldsymbol{\beta}_q$，将 $\boldsymbol A$ 的极大线性无关组 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_p$ 扩充成 $[\boldsymbol A,\boldsymbol B]$ 的极大线性无关组，不妨设为 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_p,\boldsymbol{\beta}_1,\boldsymbol{\beta}_2,\cdots,\boldsymbol{\beta}_w$，显然 $w\leqslant q$，故有

$$r([\boldsymbol A,\boldsymbol B])=p+w\leqslant p+q=r(\boldsymbol A)+r(\boldsymbol B),$$

故 $r(\boldsymbol A+\boldsymbol B)\leqslant r([\boldsymbol A,\boldsymbol B])\leqslant r(\boldsymbol A)+r(\boldsymbol B)$．

**例 3.11** 设 $\boldsymbol A$ 是 $n(n\geqslant2)$ 阶方阵，$\boldsymbol A^*$ 是 $\boldsymbol A$ 的伴随矩阵．证明：

$$r(\boldsymbol A^*)=\begin{cases}n,&r(\boldsymbol A)=n,\\1,&r(\boldsymbol A)=n-1,\\0,&r(\boldsymbol A)<n-1.\end{cases}$$

**分析** 运用 $\boldsymbol A\boldsymbol A^*=|\boldsymbol A|\boldsymbol E$ 证明．

**证** 当 $r(\boldsymbol A)=n$ 时，$\boldsymbol A$ 可逆，$|\boldsymbol A|\neq0$，由 $\boldsymbol A\boldsymbol A^*=|\boldsymbol A|\boldsymbol E$ 知，$\boldsymbol A$ 和 $\boldsymbol A^*$ 均是可逆矩阵，故 $r(\boldsymbol A^*)=n$．（或两边取行列式，得 $|\boldsymbol A\boldsymbol A^*|=|\boldsymbol A||\boldsymbol A^*|=|\boldsymbol A||\boldsymbol E|=|\boldsymbol A|^n$，$|\boldsymbol A^*|=|\boldsymbol A|^{n-1}\neq0$，$r(\boldsymbol A^*)=n$．）

当 $r(\boldsymbol A)=n-1$ 时，由矩阵的秩的定义知，$|\boldsymbol A|$ 中存在 $n-1$ 阶子式不等于零，而 $\boldsymbol A^*$ 由 $|\boldsymbol A|$ 的元素 $a_{ij}$ 的代数余子式 $A_{ij}$ 组成，故 $r(\boldsymbol A^*)\geqslant1$．又 $r(\boldsymbol A)=n-1,|\boldsymbol A|=0$，$\boldsymbol A\boldsymbol A^*=|\boldsymbol A|\boldsymbol E=\boldsymbol O$，得 $r(\boldsymbol A)+r(\boldsymbol A^*)\leqslant n$，而 $r(\boldsymbol A)=n-1$，故 $r(\boldsymbol A^*)\leqslant1$（或 $\boldsymbol A^*$ 的每一列均是 $\boldsymbol A\boldsymbol x=\boldsymbol O$ 的解向量，因 $r(\boldsymbol A)=n-1$，故 $r(\boldsymbol A^*)\leqslant1$），所以 $r(\boldsymbol A^*)=1$．

当 $r(\boldsymbol A)<n-1$ 时，由 $\boldsymbol A$ 的秩的定义知，$|\boldsymbol A|$ 的代数余子式全部为零，即 $\boldsymbol A^*$ 的全部元素为零，$\boldsymbol A^*=\boldsymbol O$，故 $r(\boldsymbol A^*)=0$．

> **注**（1）上述过程是可逆的，即 $r(\boldsymbol A)=n\Leftrightarrow r(\boldsymbol A^*)=n$，$r(\boldsymbol A)=n-1\Leftrightarrow r(\boldsymbol A^*)=1$，$r(\boldsymbol A)<n-1\Leftrightarrow r(\boldsymbol A^*)=0$．考研也考过这些．
>
> （2）由本题可知，$\boldsymbol A^*$ 的秩只有三种情况：$n,1,0$．对 $\boldsymbol A^*$ 的行（列）向量组而言，只有三种情况：$n$ 行（列）线性无关；$n$ 行（列）两两成比例；行（列）向量全部是零向量．

### 四、等价矩阵和等价向量组

(1) 向量组等价和矩阵等价是两个不同的概念．矩阵等价要同型，当然行数、列数都要相等；向量组等价要同维，但向量个数可以不等．

(2) $\boldsymbol A,\boldsymbol B$ 同型时，$\boldsymbol A\cong\boldsymbol B\Leftrightarrow r(\boldsymbol A)=r(\boldsymbol B)\Leftrightarrow\boldsymbol P\boldsymbol A\boldsymbol Q=\boldsymbol B(\boldsymbol P,\boldsymbol Q$ 是可逆矩阵$)$．

(3) $\boldsymbol{\alpha}_i,\boldsymbol{\beta}_j(i=1,2,\cdots,s;j=1,2,\cdots,t)$ 同维，则

$$\{\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_s\}\cong\{\boldsymbol{\beta}_1,\boldsymbol{\beta}_2,\cdots,\boldsymbol{\beta}_t\}$$

$\Leftrightarrow\{\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_s\}$ 与 $\{\boldsymbol{\beta}_1,\boldsymbol{\beta}_2,\cdots,\boldsymbol{\beta}_t\}$ 可以相互表示

$$\Leftrightarrow r(\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_s)=r(\boldsymbol{\beta}_1,\boldsymbol{\beta}_2,\cdots,\boldsymbol{\beta}_t),\text{且可单方向表示，即只需知 }\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_s\text{ 与 }\boldsymbol{\beta}_1,\boldsymbol{\beta}_2,\cdots,\boldsymbol{\beta}_t$$

这两个向量组中的某一个向量组可由另一个向量组线性表示

$$\Leftrightarrow r(\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_s)=r(\boldsymbol{\beta}_1,\boldsymbol{\beta}_2,\cdots,\boldsymbol{\beta}_t)=r(\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_s,\boldsymbol{\beta}_1,\boldsymbol{\beta}_2,\cdots,\boldsymbol{\beta}_t)\text{（三秩相同）}.$$

**例 3.12** 设向量组 (Ⅰ) $\boldsymbol{\alpha}_1=[1,0,2]^{\mathrm T}$，$\boldsymbol{\alpha}_2=[0,1,1]^{\mathrm T}$，$\boldsymbol{\alpha}_3=[2,-1,a+4]^{\mathrm T}$，向量组 (Ⅱ) $\boldsymbol{\beta}_1=[1,2,4]^{\mathrm T}$，$\boldsymbol{\beta}_2=[1,-1,a+2]^{\mathrm T}$，$\boldsymbol{\beta}_3=[3,3,10]^{\mathrm T}$，矩阵 $\boldsymbol A=\begin{bmatrix}1&0&2\\0&1&-1\\2&1&a+4\end{bmatrix}$，$\boldsymbol B=\begin{bmatrix}1&1&3\\2&-1&3\\4&a+2&10\end{bmatrix}$．问：

(1) $\boldsymbol A,\boldsymbol B$ 是否等价？说明理由；

(2) 向量组 (Ⅰ) $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3$ 与 (Ⅱ) $\boldsymbol{\beta}_1,\boldsymbol{\beta}_2,\boldsymbol{\beta}_3$ 是否等价？说明理由．

**分析** (1) 矩阵是否等价，求 $\boldsymbol A$ 和 $\boldsymbol B$ 的秩即可，看 $r(\boldsymbol A)$ 与 $r(\boldsymbol B)$ 是否相等；

(2) 向量组 (Ⅰ)，(Ⅱ) 要等价，需要 $r(Ⅰ)=r(Ⅱ)=r(Ⅰ,Ⅱ)$．

**解** 将 $\boldsymbol A,\boldsymbol B$ 合并，一起作初等行变换．

$$[\boldsymbol A:\boldsymbol B]=\begin{bmatrix}1&0&2&\vdots&1&1&3\\0&1&-1&\vdots&2&-1&3\\2&1&a+4&\vdots&4&a+2&10\end{bmatrix}\to\begin{bmatrix}1&0&2&\vdots&1&1&3\\0&1&-1&\vdots&2&-1&3\\0&1&a&\vdots&2&a&4\end{bmatrix}$$

$$\to\begin{bmatrix}1&0&2&\vdots&1&1&3\\0&1&-1&\vdots&2&-1&3\\0&0&a+1&\vdots&0&a+1&1\end{bmatrix},$$

$$[\boldsymbol B:\boldsymbol A]=\begin{bmatrix}1&1&3&\vdots&1&0&2\\2&-1&3&\vdots&0&1&-1\\4&a+2&10&\vdots&2&1&a+4\end{bmatrix}\to\begin{bmatrix}1&1&3&\vdots&1&0&2\\0&-3&-3&\vdots&-2&1&-5\\0&a-2&-2&\vdots&-2&1&a-4\end{bmatrix}$$

$$\to\begin{bmatrix}1&1&3&\vdots&1&0&2\\0&1&1&\vdots&\dfrac23&-\dfrac13&\dfrac53\\0&a-2&-2&\vdots&-2&1&a-4\end{bmatrix}\to\begin{bmatrix}1&1&3&\vdots&1&0&2\\0&1&1&\vdots&\dfrac23&-\dfrac13&\dfrac53\\0&a&0&\vdots&-\dfrac23&\dfrac13&a-\dfrac23\end{bmatrix}.$$

(1) 当 $a\neq-1$ 且 $a\neq0$ 时，$r(\boldsymbol A)=r(\boldsymbol B)=3\Leftrightarrow\boldsymbol A\cong\boldsymbol B$；

当 $a=-1$ 时，$r(\boldsymbol A)=2\neq r(\boldsymbol B)=3$，$\boldsymbol A$ 不等价于 $\boldsymbol B$；

当 $a=0$ 时，$r(\boldsymbol A)=3\neq r(\boldsymbol B)=2$，$\boldsymbol A$ 不等价于 $\boldsymbol B$．

(2) 当 $a\neq-1$ 且 $a\neq0$ 时，$r(\boldsymbol A)=r(\boldsymbol B)=3$，故由克拉默法则知 $[\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3]\boldsymbol x=\boldsymbol{\beta}_i(i=1,2,3)$，以及 $[\boldsymbol{\beta}_1,\boldsymbol{\beta}_2,\boldsymbol{\beta}_3]\boldsymbol y=\boldsymbol{\alpha}_j(j=1,2,3)$ 均有解，故 (Ⅰ)，(Ⅱ) 可相互表示，即 (Ⅰ) $\cong$(Ⅱ)；

当 $a=-1$ 时，$r(\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3)=2$，$r(\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3,\boldsymbol{\beta}_3)=3$，$\boldsymbol{\beta}_3$ 不能由 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3$ 线性表示，(Ⅰ) 与 (Ⅱ) 不等价；

当 $a=0$ 时，$r(\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3)=3$，$r(\boldsymbol{\beta}_1,\boldsymbol{\beta}_2,\boldsymbol{\beta}_3)=2$，$r(\boldsymbol{\beta}_1,\boldsymbol{\beta}_2,\boldsymbol{\beta}_3,\boldsymbol{\alpha}_j)=3(j=1,2,3)$，$\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3$ 均不能由 $\boldsymbol{\beta}_1,\boldsymbol{\beta}_2,\boldsymbol{\beta}_3$ 线性表示，故 (Ⅰ) 与 (Ⅱ) 不等价．

### 五、向量空间（仅数学一）

（数学二、数学三的考生也要看）

#### 1. 基本概念

若 $\boldsymbol{\xi}_1,\boldsymbol{\xi}_2,\cdots,\boldsymbol{\xi}_n$ 是 $n$ 维向量空间 $\boldsymbol R^n$ 中的线性无关的有序向量组，则任一向量 $\boldsymbol{\alpha}\in\boldsymbol R^n$ 均可由 $\boldsymbol{\xi}_1,\boldsymbol{\xi}_2,\cdots,\boldsymbol{\xi}_n$ 线性表示，记为

$$\boldsymbol{\alpha}=a_1\boldsymbol{\xi}_1+a_2\boldsymbol{\xi}_2+\cdots+a_n\boldsymbol{\xi}_n,$$

称有序向量组 $\boldsymbol{\xi}_1,\boldsymbol{\xi}_2,\cdots,\boldsymbol{\xi}_n$ 是 $\boldsymbol R^n$ 的一个基，基向量的个数 $n$ 称为向量空间的维数，而 $[a_1,a_2,\cdots,a_n]$（$[a_1,a_2,\cdots,a_n]^{\mathrm T}$）称为向量 $\boldsymbol{\alpha}$ 在基 $\boldsymbol{\xi}_1,\boldsymbol{\xi}_2,\cdots,\boldsymbol{\xi}_n$ 下的坐标，或称为 $\boldsymbol{\alpha}$ 的坐标行（列）向量．

#### 2. 基变换、坐标变换

**定理 8** 若 $\boldsymbol{\eta}_1,\boldsymbol{\eta}_2,\cdots,\boldsymbol{\eta}_n$ 和 $\boldsymbol{\xi}_1,\boldsymbol{\xi}_2,\cdots,\boldsymbol{\xi}_n$ 是 $\boldsymbol R^n$ 中的两个基，且有关系

$$[\boldsymbol{\eta}_1,\boldsymbol{\eta}_2,\cdots,\boldsymbol{\eta}_n]=[\boldsymbol{\xi}_1,\boldsymbol{\xi}_2,\cdots,\boldsymbol{\xi}_n]\begin{bmatrix}c_{11}&c_{12}&\cdots&c_{1n}\\c_{21}&c_{22}&\cdots&c_{2n}\\\vdots&\vdots&&\vdots\\c_{n1}&c_{n2}&\cdots&c_{nn}\end{bmatrix}=[\boldsymbol{\xi}_1,\boldsymbol{\xi}_2,\cdots,\boldsymbol{\xi}_n]\boldsymbol C,\quad(*)$$

其中 $\boldsymbol C$ 的第 $j$ 列 $[c_{1j},c_{2j},\cdots,c_{nj}]^{\mathrm T}$ 为 $\boldsymbol{\eta}_j$ 在基 $\boldsymbol{\xi}_1,\boldsymbol{\xi}_2,\cdots,\boldsymbol{\xi}_n$ 下的坐标．

则 $(*)$ 式称为由基 $\boldsymbol{\xi}_1,\boldsymbol{\xi}_2,\cdots,\boldsymbol{\xi}_n$ 到基 $\boldsymbol{\eta}_1,\boldsymbol{\eta}_2,\cdots,\boldsymbol{\eta}_n$ 的基变换公式，矩阵 $\boldsymbol C$ 称为由基 $\boldsymbol{\xi}_1,\boldsymbol{\xi}_2,\cdots,\boldsymbol{\xi}_n$ 到基 $\boldsymbol{\eta}_1,\boldsymbol{\eta}_2,\cdots,\boldsymbol{\eta}_n$ 的过渡矩阵，$\boldsymbol C$ 的第 $i$ 列即是 $\boldsymbol{\eta}_i$ 在基 $\boldsymbol{\xi}_1,\boldsymbol{\xi}_2,\cdots,\boldsymbol{\xi}_n$ 下的坐标，且过渡矩阵 $\boldsymbol C$ 是可逆矩阵．

**定理 9** 设 $\boldsymbol{\alpha}$ 在基 $\boldsymbol{\xi}_1,\boldsymbol{\xi}_2,\cdots,\boldsymbol{\xi}_n$ 和基 $\boldsymbol{\eta}_1,\boldsymbol{\eta}_2,\cdots,\boldsymbol{\eta}_n$ 下的坐标分别是 $\boldsymbol x=[x_1,x_2,\cdots,x_n]^{\mathrm T}$，$\boldsymbol y=[y_1,y_2,\cdots,y_n]^{\mathrm T}$，即

$$\boldsymbol{\alpha}=[\boldsymbol{\xi}_1,\boldsymbol{\xi}_2,\cdots,\boldsymbol{\xi}_n]\boldsymbol x=[\boldsymbol{\eta}_1,\boldsymbol{\eta}_2,\cdots,\boldsymbol{\eta}_n]\boldsymbol y.$$

又由基 $\boldsymbol{\xi}_1,\boldsymbol{\xi}_2,\cdots,\boldsymbol{\xi}_n$ 到基 $\boldsymbol{\eta}_1,\boldsymbol{\eta}_2,\cdots,\boldsymbol{\eta}_n$ 的过渡矩阵为 $\boldsymbol C$，即

$$[\boldsymbol{\eta}_1,\boldsymbol{\eta}_2,\cdots,\boldsymbol{\eta}_n]=[\boldsymbol{\xi}_1,\boldsymbol{\xi}_2,\cdots,\boldsymbol{\xi}_n]\boldsymbol C,$$

则

$$\boldsymbol{\alpha}=[\boldsymbol{\xi}_1,\boldsymbol{\xi}_2,\cdots,\boldsymbol{\xi}_n]\boldsymbol x=[\boldsymbol{\eta}_1,\boldsymbol{\eta}_2,\cdots,\boldsymbol{\eta}_n]\boldsymbol y=[\boldsymbol{\xi}_1,\boldsymbol{\xi}_2,\cdots,\boldsymbol{\xi}_n]\boldsymbol C\boldsymbol y,$$

得

$$\boldsymbol x=\boldsymbol C\boldsymbol y\text{ 或 }\boldsymbol y=\boldsymbol C^{-1}\boldsymbol x.\quad(**)$$

$(**)$ 式称为坐标变换公式．

**例 3.13** 设 $\boldsymbol R^3$ 中两个基 (Ⅰ) $\boldsymbol{\alpha}_1=[1,1,0]^{\mathrm T}$，$\boldsymbol{\alpha}_2=[0,1,1]^{\mathrm T}$，$\boldsymbol{\alpha}_3=[1,0,1]^{\mathrm T}$，(Ⅱ) $\boldsymbol{\beta}_1=[1,0,0]^{\mathrm T}$，$\boldsymbol{\beta}_2=[1,1,0]^{\mathrm T}$，$\boldsymbol{\beta}_3=[1,1,1]^{\mathrm T}$．

(1) 求由基 $\boldsymbol{\beta}_1,\boldsymbol{\beta}_2,\boldsymbol{\beta}_3$ 到基 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3$ 的过渡矩阵；

(2) 已知 $\boldsymbol{\xi}$ 在基 (Ⅱ) $\boldsymbol{\beta}_1,\boldsymbol{\beta}_2,\boldsymbol{\beta}_3$ 下的坐标为 $[1,0,2]^{\mathrm T}$，求 $\boldsymbol{\xi}$ 在基 (Ⅰ) $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3$ 下的坐标．

**解** (1) 设 $[\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3]=[\boldsymbol{\beta}_1,\boldsymbol{\beta}_2,\boldsymbol{\beta}_3]\boldsymbol C$，其中 $\boldsymbol C$ 是过渡矩阵，则

$$\boldsymbol C=[\boldsymbol{\beta}_1,\boldsymbol{\beta}_2,\boldsymbol{\beta}_3]^{-1}[\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3]=\begin{bmatrix}1&1&1\\0&1&1\\0&0&1\end{bmatrix}^{-1}\begin{bmatrix}1&0&1\\1&1&0\\0&1&1\end{bmatrix}=\begin{bmatrix}0&-1&1\\1&0&-1\\0&1&1\end{bmatrix}.$$

(2) 设 $\boldsymbol{\xi}=[\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3]\begin{bmatrix}x_1\\x_2\\x_3\end{bmatrix}=[\boldsymbol{\beta}_1,\boldsymbol{\beta}_2,\boldsymbol{\beta}_3]\begin{bmatrix}1\\0\\2\end{bmatrix}$，则

$$\begin{bmatrix}x_1\\x_2\\x_3\end{bmatrix}=[\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3]^{-1}[\boldsymbol{\beta}_1,\boldsymbol{\beta}_2,\boldsymbol{\beta}_3]\begin{bmatrix}1\\0\\2\end{bmatrix}$$

$$=\begin{bmatrix}1&0&1\\1&1&0\\0&1&1\end{bmatrix}^{-1}\begin{bmatrix}1&1&1\\0&1&1\\0&0&1\end{bmatrix}\begin{bmatrix}1\\0\\2\end{bmatrix}$$

$$=\frac12\begin{bmatrix}1&1&-1\\-1&1&1\\1&-1&1\end{bmatrix}\begin{bmatrix}1&1&1\\0&1&1\\0&0&1\end{bmatrix}\begin{bmatrix}1\\0\\2\end{bmatrix}=\frac12\begin{bmatrix}3\\1\\3\end{bmatrix},$$

得 $\boldsymbol{\xi}$ 在基 (Ⅰ) $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3$ 下的坐标为 $\begin{bmatrix}\dfrac32\\\dfrac12\\\dfrac32\end{bmatrix}$．

**例 3.14** 设向量空间 $V$ 是由向量 $\boldsymbol{\alpha}_1=\begin{bmatrix}1\\0\\1\end{bmatrix}$，$\boldsymbol{\alpha}_2=\begin{bmatrix}1\\2\\3\end{bmatrix}$，$\boldsymbol{\alpha}_3=\begin{bmatrix}2\\2\\4\end{bmatrix}$ 张成的，即 $V=\operatorname{span}\{\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3\}=\{k_1\boldsymbol{\alpha}_1+k_2\boldsymbol{\alpha}_2+k_3\boldsymbol{\alpha}_3\mid k_1,k_2,k_3\in\boldsymbol R\}$，则 $V$ 的一个规范正交基为______．

**分析** $\boldsymbol{\alpha}_3=\boldsymbol{\alpha}_1+\boldsymbol{\alpha}_2$，且 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2$ 不成比例，则 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3$ 可张成 3 维空间中的 2 维子空间．

★施密特正交化：

$$\boldsymbol{\beta}_1=\boldsymbol{\alpha}_1,\quad\boldsymbol{\beta}_2=\boldsymbol{\alpha}_2-\frac{(\boldsymbol{\alpha}_2,\boldsymbol{\beta}_1)}{(\boldsymbol{\beta}_1,\boldsymbol{\beta}_1)}\boldsymbol{\beta}_1.$$

如何理解施密特正交化的过程呢？给出两个原向量 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2$，如何构造一个与 $\boldsymbol{\alpha}_1$ 垂直的向量呢？可以结合向量内积的定义加以理解．如图 3-3 所示，从向量 $\boldsymbol{\alpha}_2$ 向向量 $\boldsymbol{\alpha}_1$ 作垂线，得向量 $\boldsymbol{\gamma}$，则向量 $\boldsymbol{\gamma}$ 的长度为 $\|\boldsymbol{\alpha}_2\|\cos\theta$，方向为 $\dfrac{\boldsymbol{\alpha}_1}{\|\boldsymbol{\alpha}_1\|}$，故向量 $\boldsymbol{\gamma}$ 为 $\|\boldsymbol{\alpha}_2\|\cos\theta\cdot\dfrac{\boldsymbol{\alpha}_1}{\|\boldsymbol{\alpha}_1\|}$，向量 $\boldsymbol{\beta}_2=\boldsymbol{\alpha}_2-\boldsymbol{\gamma}=\boldsymbol{\alpha}_2-\|\boldsymbol{\alpha}_2\|\cos\theta\cdot\dfrac{\boldsymbol{\alpha}_1}{\|\boldsymbol{\alpha}_1\|}$ 即为与 $\boldsymbol{\alpha}_1$ 垂直的向量，又因为

$$\boldsymbol{\beta}_2=\boldsymbol{\alpha}_2-\|\boldsymbol{\alpha}_2\|\cos\theta\cdot\frac{\boldsymbol{\alpha}_1}{\|\boldsymbol{\alpha}_1\|}$$

$$=\boldsymbol{\alpha}_2-\|\boldsymbol{\alpha}_1\|\|\boldsymbol{\alpha}_2\|\cos\theta\cdot\frac{\boldsymbol{\alpha}_1}{\|\boldsymbol{\alpha}_1\|^2}$$

$$=\boldsymbol{\alpha}_2-\frac{(\boldsymbol{\alpha}_2,\boldsymbol{\beta}_1)}{(\boldsymbol{\beta}_1,\boldsymbol{\beta}_1)}\boldsymbol{\beta}_1,$$

> 图 3-3：向量 $\boldsymbol{\alpha}_2$ 向 $\boldsymbol{\alpha}_1$ 作垂线，$\boldsymbol{\gamma}$ 长度为 $\|\boldsymbol{\alpha}_2\|\cos\theta$，加方向为 $\|\boldsymbol{\alpha}_2\|\cos\theta\cdot\dfrac{\boldsymbol{\alpha}_1}{\|\boldsymbol{\alpha}_1\|}$．

便得到了施密特正交化中的 $\boldsymbol{\beta}_2$．

**解** 应填 $\dfrac1{\sqrt2}\begin{bmatrix}1\\0\\1\end{bmatrix}$，$\dfrac1{\sqrt6}\begin{bmatrix}-1\\2\\1\end{bmatrix}$．

由题设可得 $\boldsymbol{\alpha}_3=\boldsymbol{\alpha}_1+\boldsymbol{\alpha}_2$，所以 $V$ 中的任意向量均可由 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2$ 线性表示，又 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2$ 线性无关，故 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2$ 为向量空间 $V$ 的一个基，将其标准正交化，得

$$\boldsymbol{\beta}_1=\boldsymbol{\alpha}_1=\begin{bmatrix}1\\0\\1\end{bmatrix},\quad\boldsymbol{\beta}_2=\boldsymbol{\alpha}_2-\frac{(\boldsymbol{\beta}_1,\boldsymbol{\alpha}_2)}{(\boldsymbol{\beta}_1,\boldsymbol{\beta}_1)}\boldsymbol{\beta}_1=\begin{bmatrix}-1\\2\\1\end{bmatrix},$$

$$\boldsymbol{\gamma}_1=\frac1{\|\boldsymbol{\beta}_1\|}\boldsymbol{\beta}_1=\frac1{\sqrt2}\begin{bmatrix}1\\0\\1\end{bmatrix},\quad\boldsymbol{\gamma}_2=\frac1{\|\boldsymbol{\beta}_2\|}\boldsymbol{\beta}_2=\frac1{\sqrt6}\begin{bmatrix}-1\\2\\1\end{bmatrix},$$

从而 $\dfrac1{\sqrt2}\begin{bmatrix}1\\0\\1\end{bmatrix}$，$\dfrac1{\sqrt6}\begin{bmatrix}-1\\2\\1\end{bmatrix}$ 为向量空间 $V$ 的一个规范正交基．

### 基础习题精练

**习题**

**3.1** 设 $\boldsymbol A$ 是 4 阶矩阵，且 $|\boldsymbol A|=0$，则 $\boldsymbol A$ 中（　　）．

(A) 必有一列元素全为 0

(B) 必有两列元素对应成比例

(C) 必有一列向量是其余列向量的线性组合

(D) 任一列向量是其余列向量的线性组合

**3.2** 设 $\boldsymbol{\alpha}_1=\begin{bmatrix}0\\0\\c_1\end{bmatrix}$，$\boldsymbol{\alpha}_2=\begin{bmatrix}0\\1\\c_2\end{bmatrix}$，$\boldsymbol{\alpha}_3=\begin{bmatrix}1\\-1\\c_3\end{bmatrix}$，$\boldsymbol{\alpha}_4=\begin{bmatrix}-1\\1\\c_4\end{bmatrix}$，其中 $c_1,c_2,c_3,c_4$ 为任意常数，则下列向量组线性相关的为（　　）．

(A) $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3$　　(B) $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_4$

(C) $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_3,\boldsymbol{\alpha}_4$　　(D) $\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3,\boldsymbol{\alpha}_4$

**3.3** 设 $\boldsymbol{\alpha}_1=\begin{bmatrix}\lambda\\1\\1\end{bmatrix}$，$\boldsymbol{\alpha}_2=\begin{bmatrix}1\\\lambda\\1\end{bmatrix}$，$\boldsymbol{\alpha}_3=\begin{bmatrix}1\\1\\\lambda\end{bmatrix}$，$\boldsymbol{\alpha}_4=\begin{bmatrix}1\\\lambda\\\lambda^2\end{bmatrix}$．若向量组 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3$ 可由 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_4$ 线性表示，则 $\lambda$ 的取值范围是（　　）．

(A) $\{1,-1\}$　　(B) $\{\lambda\mid\lambda\in\boldsymbol R,\lambda\neq1\}$

(C) $\{\lambda\mid\lambda\in\boldsymbol R,\lambda\neq-1\}$　　(D) $\{\lambda\mid\lambda\in\boldsymbol R,\lambda\neq1,\lambda\neq-1\}$

**3.4** 设 $n(n\geqslant3)$ 维向量组 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3$ 线性无关，若向量组 $l\boldsymbol{\alpha}_2-\boldsymbol{\alpha}_1,m\boldsymbol{\alpha}_3-2\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_1-3\boldsymbol{\alpha}_3$ 线性相关，则 $m,l$ 应满足条件（　　）．

(A) $lm=6$　　(B) $lm=-6$　　(C) $l+m=6$　　(D) $l+m=-6$

**3.5** 设向量组 (Ⅰ) $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_s$ 的秩为 $r_1$，向量组 (Ⅱ) $\boldsymbol{\beta}_1,\boldsymbol{\beta}_2,\cdots,\boldsymbol{\beta}_t$ 的秩为 $r_2$，向量组 (Ⅲ) $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_s,\boldsymbol{\beta}_1,\boldsymbol{\beta}_2,\cdots,\boldsymbol{\beta}_t$ 的秩为 $r_3$，则下列结论不正确的是（　　）．

(A) 若 (Ⅰ) 可由 (Ⅱ) 线性表示，则 $r_2=r_3$

(B) 若 (Ⅱ) 可由 (Ⅰ) 线性表示，则 $r_1=r_3$

(C) 若 $r_1=r_3$，则 $r_2>r_1$

(D) 若 $r_2=r_3$，则 $r_1\leqslant r_2$

**3.6** 设 $n$ 维向量组 (Ⅰ) $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_s$，(Ⅱ) $\boldsymbol{\beta}_1,\boldsymbol{\beta}_2,\cdots,\boldsymbol{\beta}_t$，记

$$\boldsymbol A=[\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_s],\quad\boldsymbol B=[\boldsymbol{\beta}_1,\boldsymbol{\beta}_2,\cdots,\boldsymbol{\beta}_t].$$

则下列结论正确的是（　　）．

(A) 若 $r(Ⅰ)=r(Ⅱ)$，则 $\boldsymbol A\cong\boldsymbol B$

(B) 若 (Ⅰ) 可由 (Ⅱ) 线性表示，则 (Ⅰ) $\cong$(Ⅱ)

(C) 若 $r(\boldsymbol A)=r(\boldsymbol B)$，且 (Ⅱ) 可由 (Ⅰ) 线性表示，则 (Ⅰ) $\cong$(Ⅱ)

(D) 若 $r(\boldsymbol A)=r(\boldsymbol B)$，则 (Ⅰ) $\cong$(Ⅱ)

**3.7** 设向量组 $\boldsymbol{\alpha}_1=[1,0,-1,2]^{\mathrm T}$，$\boldsymbol{\alpha}_2=[2,-1,-2,6]^{\mathrm T}$，$\boldsymbol{\alpha}_3=[3,1,t,4]^{\mathrm T}$ 线性无关，则参数 $t$ 满足______．

**3.8** 已知 $\boldsymbol{\alpha}_1=[1,0,2,3]^{\mathrm T}$，$\boldsymbol{\alpha}_2=[1,1,3,5]^{\mathrm T}$，$\boldsymbol{\alpha}_3=[1,-1,a+2,1]^{\mathrm T}$，$\boldsymbol{\alpha}_4=[1,2,4,a+8]^{\mathrm T}$ 及 $\boldsymbol{\beta}_1=[1,1,b+3,5]^{\mathrm T}$．

(1) $a,b$ 为何值时，$\boldsymbol{\beta}$ 不能表示成 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3,\boldsymbol{\alpha}_4$ 的线性组合？

(2) $a,b$ 为何值时，$\boldsymbol{\beta}$ 有 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3,\boldsymbol{\alpha}_4$ 唯一的线性表示式？并写出该表示式．

**3.9** 求向量组

$$\boldsymbol{\alpha}_1=[1,2,-5]^{\mathrm T},\boldsymbol{\alpha}_2=[2,-1,2]^{\mathrm T},\boldsymbol{\alpha}_3=[4,3,-8]^{\mathrm T},\boldsymbol{\alpha}_4=[7,-1,1]^{\mathrm T}$$

的秩、极大线性无关组，并将其余向量由极大线性无关组线性表示．

**3.10** 已知向量组 $\boldsymbol{\beta}_1=\begin{bmatrix}0\\1\\-1\end{bmatrix}$，$\boldsymbol{\beta}_2=\begin{bmatrix}a\\2\\1\end{bmatrix}$，$\boldsymbol{\beta}_3=\begin{bmatrix}b\\1\\0\end{bmatrix}$ 与向量组 $\boldsymbol{\alpha}_1=\begin{bmatrix}1\\2\\-3\end{bmatrix}$，$\boldsymbol{\alpha}_2=\begin{bmatrix}3\\0\\1\end{bmatrix}$，$\boldsymbol{\alpha}_3=\begin{bmatrix}9\\6\\-7\end{bmatrix}$ 具有相同的秩，且 $\boldsymbol{\beta}_3$ 可由 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3$ 线性表示，求 $a,b$ 的值．

**3.11** 设 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3$ 为两两正交的非零向量，证明：$\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3$ 线性无关．

**3.12**（仅数学一）已知 $\boldsymbol R^3$ 的两个基 $\boldsymbol{\alpha}_1=[1,0,-1]^{\mathrm T}$，$\boldsymbol{\alpha}_2=[2,1,1]^{\mathrm T}$，$\boldsymbol{\alpha}_3=[1,1,1]^{\mathrm T}$ 与 $\boldsymbol{\beta}_1=[0,1,1]^{\mathrm T}$，$\boldsymbol{\beta}_2=[-1,1,0]^{\mathrm T}$，$\boldsymbol{\beta}_3=[1,2,1]^{\mathrm T}$．

(1) 求由基 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3$ 到基 $\boldsymbol{\beta}_1,\boldsymbol{\beta}_2,\boldsymbol{\beta}_3$ 的过渡矩阵；

(2) 求 $\boldsymbol{\gamma}=[9,6,5]^{\mathrm T}$ 在这两个基下的坐标；

(3) 求向量 $\boldsymbol{\delta}$，使它在这两个基下有相同的坐标．

### 解答

**3.1** (C) **解** 对于方阵 $\boldsymbol A$，由于 $|\boldsymbol A|=0\Leftrightarrow\boldsymbol A$ 的列（行）向量组线性相关，由向量组线性相关的充要条件即知 (C) 正确．

**3.2** (C) **解** 首先，当 $c_1=1$ 时，行列式 $|\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3|=-1$，$|\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_4|=1$，所以此时向量组 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3$ 与 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_4$ 都线性无关，即选项 (A) 与 (B) 排除．

其次，当 $c_2=0$，$c_3=c_4=1$ 时，行列式 $|\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3,\boldsymbol{\alpha}_4|=-2$，即此时向量组 $\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3,\boldsymbol{\alpha}_4$ 也是线性无关的，选项 (D) 排除，故选 (C)．

事实上，当 $c_1=0$ 时，知 $\boldsymbol{\alpha}_1$ 为零向量，故 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_3,\boldsymbol{\alpha}_4$ 线性相关；当 $c_1\neq0$ 时，有

$$(c_3+c_4)\boldsymbol{\alpha}_1-c_1(\boldsymbol{\alpha}_3+\boldsymbol{\alpha}_4)=\boldsymbol O,$$

所以，对任意的常数 $c_1,c_3,c_4$ 而言，$\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_3,\boldsymbol{\alpha}_4$ 都是线性相关的．选 (C)．

**3.3** (C) **解** 若向量组 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3$ 可由 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_4$ 线性表示，可知 $\boldsymbol{\alpha}_3$ 可由 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_4$ 线性表示，所以方程组 $x_1\boldsymbol{\alpha}_1+x_2\boldsymbol{\alpha}_2+x_3\boldsymbol{\alpha}_4=\boldsymbol{\alpha}_3$ 有解，其系数行列式

$$|\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_4|=\begin{vmatrix}\lambda&1&1\\1&\lambda&\lambda\\1&1&\lambda^2\end{vmatrix}=(\lambda^2-1)^2,$$

当 $|\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_4|=(\lambda^2-1)^2\neq0$，即 $\lambda\neq1,\lambda\neq-1$ 时，$\boldsymbol{\alpha}_3$ 可由 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_4$ 线性表示．

当 $\lambda=1$ 时，有 $\boldsymbol{\alpha}_1=\boldsymbol{\alpha}_2=\boldsymbol{\alpha}_3=\boldsymbol{\alpha}_4=\begin{bmatrix}1\\1\\1\end{bmatrix}$，可知 $\boldsymbol{\alpha}_3$ 仍可由 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_4$ 线性表示；

当 $\lambda=-1$ 时，对增广矩阵 $\bar{\boldsymbol A}$ 作初等行变换：

$$\bar{\boldsymbol A}=[\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_4:\boldsymbol{\alpha}_3]=\begin{bmatrix}-1&1&1&1\\1&-1&-1&1\\1&1&1&-1\end{bmatrix}\to\begin{bmatrix}-1&1&1&1\\-1&1&1&1\\1&1&1&-1\end{bmatrix}\to\begin{bmatrix}1&-1&-1&1\\0&0&0&2\\0&2&2&-2\end{bmatrix}$$

$$\to\begin{bmatrix}1&-1&-1&1\\0&1&1&-1\\0&0&0&1\end{bmatrix}\to\begin{bmatrix}1&0&0&0\\0&1&1&0\\0&0&0&1\end{bmatrix},$$

可知 $r(\bar{\boldsymbol A})=3$，$r(\boldsymbol A)=2$，此时 $\boldsymbol{\alpha}_3$ 不能由 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_4$ 线性表示．

**3.4** (A) **解** $[l\boldsymbol{\alpha}_2-\boldsymbol{\alpha}_1,m\boldsymbol{\alpha}_3-2\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_1-3\boldsymbol{\alpha}_3]=[\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3]\begin{bmatrix}-1&0&1\\l&-2&0\\0&m&-3\end{bmatrix}$．

因为 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3$ 线性无关，所以 $r([\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3])=3$，则

$$r([l\boldsymbol{\alpha}_2-\boldsymbol{\alpha}_1,m\boldsymbol{\alpha}_3-2\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_1-3\boldsymbol{\alpha}_3])=r\left(\begin{bmatrix}-1&0&1\\l&-2&0\\0&m&-3\end{bmatrix}\right)<3\text{（相关）},$$

$$\text{所以 }\begin{vmatrix}-1&0&1\\l&-2&0\\0&m&-3\end{vmatrix}=0,\text{ 则 }lm=6.$$

> **注** 本题与例 3.4 的方法二很相似，但这里 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3$ 是 $n(n\geqslant3)$ 维列向量，故使用 $|\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3|$ 是不妥的，这里用到一个更一般的秩的结论：
>
> 若 $r(\boldsymbol A_{m\times n})=n$（列满秩），则 $r(\boldsymbol A_{m\times n}\boldsymbol B_{n\times s})=r(\boldsymbol B_{n\times s})$．

**3.5** (C) **解** 这里 (Ⅰ) 显然可由 (Ⅲ) 线性表示，若再有 $r_1=r_3$，则 (Ⅰ) 和 (Ⅲ) 等价，此时 (Ⅲ) 便可由 (Ⅰ) 线性表示，即此时 (Ⅱ) 便可由 (Ⅰ) 线性表示，则 $r_2\leqslant r_1$，故 (C) 错误，同理可知 (D) 正确，而 (A) 和 (B) 显然是正确的．

**3.6** (C) **解** $\boldsymbol A\cong\boldsymbol B$ 有一个大前提，要求同型．尽管 $r(\boldsymbol A)=r(Ⅰ)$，$r(\boldsymbol B)=r(Ⅱ)$，由 $r(Ⅰ)=r(Ⅱ)$ 可知 $r(\boldsymbol A)=r(\boldsymbol B)$，但 $\boldsymbol A,\boldsymbol B$ 未必同型，所以 $\boldsymbol A,\boldsymbol B$ 无等价可言，故 (A) 不成立．

(Ⅰ) $\cong$(Ⅱ) $\Leftrightarrow$(Ⅰ)，(Ⅱ) 可以相互线性表示．仅由 (Ⅰ) 可由 (Ⅱ) 线性表示不能说明 (Ⅰ) $\cong$(Ⅱ)，故 (B) 不成立．

取 $\boldsymbol A=\begin{bmatrix}1&0\\0&1\\0&0\end{bmatrix}=[\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2]$，$\boldsymbol B=\begin{bmatrix}0&1&-1\\0&0&0\\1&1&1\end{bmatrix}=[\boldsymbol{\beta}_1,\boldsymbol{\beta}_2,\boldsymbol{\beta}_3]$，$r(\boldsymbol A)=r(\boldsymbol B)=2$，但 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2$ 和 $\boldsymbol{\beta}_1,\boldsymbol{\beta}_2,\boldsymbol{\beta}_3$ 之间不能相互表示，故 (D) 不成立．

由排除法可知，应选 (C)．

对于 (C)，由 $r(\boldsymbol A)=r(\boldsymbol B)$，知 $r(Ⅰ)=r(Ⅱ)$，并设其秩为 $r$，且设 (Ⅰ)，(Ⅱ) 的极大线性无关组分别为 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_r$；$\boldsymbol{\beta}_1,\boldsymbol{\beta}_2,\cdots,\boldsymbol{\beta}_r$．

记向量组 (Ⅲ) 为 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_s,\boldsymbol{\beta}_1,\boldsymbol{\beta}_2,\cdots,\boldsymbol{\beta}_t$．由于 (Ⅱ) 可由 (Ⅰ) 线性表示，故 (Ⅰ) 的极大线性无关组也是 (Ⅲ) 的极大线性无关组，$r(Ⅲ)=r$，又任意 $r$ 个线性无关的向量为向量组 (Ⅲ) 的一个极大线性无关组，则 (Ⅱ) 的极大线性无关组也是 (Ⅲ) 的极大线性无关组，故 (Ⅰ) 中任一向量均可由 (Ⅱ) 的极大线性无关组线性表示，故 (Ⅰ)，(Ⅱ) 可相互表示，(Ⅰ) $\cong$(Ⅱ) 得证．

**3.7** $t\neq-3$ **解** $[\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3]=\begin{bmatrix}1&2&3\\0&-1&1\\-1&-2&t\\2&6&4\end{bmatrix}\to\begin{bmatrix}1&2&3\\0&1&-1\\0&0&t+3\\0&2&-2\end{bmatrix}\to\begin{bmatrix}1&2&3\\0&1&-1\\0&0&t+3\\0&0&0\end{bmatrix}$，$\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3$ 线性无关 $\Leftrightarrow t\neq-3$．

**3.8** **解** 设 $\boldsymbol{\beta}=x_1\boldsymbol{\alpha}_1+x_2\boldsymbol{\alpha}_2+x_3\boldsymbol{\alpha}_3+x_4\boldsymbol{\alpha}_4$，即

$$\begin{cases}x_1+x_2+x_3+x_4=1,\\x_2-x_3+2x_4=1,\\2x_1+3x_2+(a+2)x_3+4x_4=b+3,\\3x_1+5x_2+x_3+(a+8)x_4=5,\end{cases}\quad(*)$$

对方程组的增广矩阵作初等行变换

$$\begin{bmatrix}1&1&1&1&\vdots&1\\0&1&-1&2&\vdots&1\\2&3&a+2&4&\vdots&b+3\\3&5&2&a+8&\vdots&5\end{bmatrix}\to\begin{bmatrix}1&1&1&1&\vdots&1\\0&1&-1&2&\vdots&1\\0&1&a&2&\vdots&b+1\\0&2&2&a+5&\vdots&2\end{bmatrix}\to\begin{bmatrix}1&1&1&1&\vdots&1\\0&1&-1&2&\vdots&1\\0&0&a+1&0&\vdots&b\\0&0&0&a+1&\vdots&0\end{bmatrix}.$$

(1) 当 $a=-1$ 且 $b\neq0$ 时，方程组 $(*)$ 无解，此时 $\boldsymbol{\beta}$ 不能表示成 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3,\boldsymbol{\alpha}_4$ 的线性组合．

(2) 当 $a\neq-1$ 时，因为方程组 $(*)$ 的系数行列式不等于零，所以该方程组有唯一解，即 $\boldsymbol{\beta}$ 可由 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3,\boldsymbol{\alpha}_4$ 线性表示，且表示式唯一．易求得

$$\boldsymbol{\beta}=-\frac{2b}{a+1}\boldsymbol{\alpha}_1+\frac{a+b+1}{a+1}\boldsymbol{\alpha}_2+\frac{b}{a+1}\boldsymbol{\alpha}_3+0\cdot\boldsymbol{\alpha}_4.$$

**3.9** **解** $[\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3,\boldsymbol{\alpha}_4]=\begin{bmatrix}1&2&4&7\\2&-1&3&-1\\-5&2&-8&1\end{bmatrix}\to\begin{bmatrix}1&2&4&7\\0&-5&-5&-15\\0&12&12&36\end{bmatrix}\to\begin{bmatrix}1&2&4&7\\0&1&1&3\\0&1&1&3\end{bmatrix}=[\boldsymbol{\alpha}_1',\boldsymbol{\alpha}_2',\boldsymbol{\alpha}_3',\boldsymbol{\alpha}_4'].$

由 $\boldsymbol{\alpha}_1',\boldsymbol{\alpha}_2',\boldsymbol{\alpha}_3',\boldsymbol{\alpha}_4'$ 知 $r(\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3,\boldsymbol{\alpha}_4)=2$，极大线性无关组为 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2$（不唯一），且 $\boldsymbol{\alpha}_3=2\boldsymbol{\alpha}_1+\boldsymbol{\alpha}_2$，$\boldsymbol{\alpha}_4=\boldsymbol{\alpha}_1+3\boldsymbol{\alpha}_2$．

**3.10** **解** 因为 $\boldsymbol{\alpha}_1$ 和 $\boldsymbol{\alpha}_2$ 线性无关，$\boldsymbol{\alpha}_3=3\boldsymbol{\alpha}_1+2\boldsymbol{\alpha}_2$，所以向量组 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3$ 线性相关，且秩为 2，$\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2$ 是它的一个极大线性无关组．

由于向量组 $\boldsymbol{\beta}_1,\boldsymbol{\beta}_2,\boldsymbol{\beta}_3$ 与 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3$ 具有相同的秩，故 $\boldsymbol{\beta}_1,\boldsymbol{\beta}_2,\boldsymbol{\beta}_3$ 线性相关，从而

$$\begin{vmatrix}0&a&b\\1&2&1\\-1&1&0\end{vmatrix}=0,$$

由此解得 $a=3b$．

又 $\boldsymbol{\beta}_3$ 可由 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3$ 线性表示，从而可由 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2$ 线性表示，所以 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\beta}_3$ 线性相关．于是

$$\begin{vmatrix}1&3&b\\2&0&1\\-3&1&0\end{vmatrix}=0,$$

解得 $2b-10=0$，于是得 $a=15,b=5$．

**3.11** **证明** 设有一组常数 $k_1,k_2,k_3$，使

$$k_1\boldsymbol{\alpha}_1+k_2\boldsymbol{\alpha}_2+k_3\boldsymbol{\alpha}_3=\boldsymbol O,$$

两边与 $\boldsymbol{\alpha}_1$ 作内积，由 $(\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2)=0$，$(\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_3)=0$ 得

$$k_1(\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_1)+k_2(\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2)+k_3(\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_3)=k_1(\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_1)=0,$$

又因为 $\boldsymbol{\alpha}_1\neq\boldsymbol O$，$(\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_1)>0$，故 $k_1=0$．

同理可得 $k_2=0$，$k_3=0$，故 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3$ 线性无关．

**3.12** **解** (1) 设从基 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3$ 到基 $\boldsymbol{\beta}_1,\boldsymbol{\beta}_2,\boldsymbol{\beta}_3$ 的过渡矩阵是 $\boldsymbol C$，则

$$[\boldsymbol{\beta}_1,\boldsymbol{\beta}_2,\boldsymbol{\beta}_3]=[\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3]\boldsymbol C,$$

故

$$\boldsymbol C=[\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3]^{-1}[\boldsymbol{\beta}_1,\boldsymbol{\beta}_2,\boldsymbol{\beta}_3]$$

$$=\begin{bmatrix}1&2&1\\0&1&1\\-1&1&1\end{bmatrix}^{-1}\begin{bmatrix}0&-1&1\\1&1&2\\1&0&1\end{bmatrix}=\begin{bmatrix}0&1&1\\-1&-3&-2\\2&4&4\end{bmatrix}.$$

(2) 设 $\boldsymbol{\gamma}$ 在基 $\boldsymbol{\beta}_1,\boldsymbol{\beta}_2,\boldsymbol{\beta}_3$ 下的坐标是 $[y_1,y_2,y_3]^{\mathrm T}$，即 $y_1\boldsymbol{\beta}_1+y_2\boldsymbol{\beta}_2+y_3\boldsymbol{\beta}_3=\boldsymbol{\gamma}$，亦即

$$\begin{cases}-y_2+y_3=9,\\y_1+y_2+2y_3=6,\\y_1+y_3=5,\end{cases}\text{ 解得 }y_1=0,y_2=-4,y_3=5.$$

设 $\boldsymbol{\gamma}$ 在基 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3$ 下的坐标是 $[x_1,x_2,x_3]^{\mathrm T}$，按坐标变换公式 $\boldsymbol x=\boldsymbol C\boldsymbol y$，有

$$\begin{bmatrix}x_1\\x_2\\x_3\end{bmatrix}=\begin{bmatrix}0&1&1\\-1&-3&-2\\2&4&4\end{bmatrix}\begin{bmatrix}0\\-4\\5\end{bmatrix}=\begin{bmatrix}1\\2\\4\end{bmatrix},$$

可见 $\boldsymbol{\gamma}$ 在这两个基下的坐标分别是 $[1,2,4]^{\mathrm T}$ 和 $[0,-4,5]^{\mathrm T}$．

(3) 设 $\boldsymbol{\delta}=x_1\boldsymbol{\alpha}_1+x_2\boldsymbol{\alpha}_2+x_3\boldsymbol{\alpha}_3=x_1\boldsymbol{\beta}_1+x_2\boldsymbol{\beta}_2+x_3\boldsymbol{\beta}_3$，即

$$x_1(\boldsymbol{\alpha}_1-\boldsymbol{\beta}_1)+x_2(\boldsymbol{\alpha}_2-\boldsymbol{\beta}_2)+x_3(\boldsymbol{\alpha}_3-\boldsymbol{\beta}_3)=\boldsymbol O,$$

亦即

$$\begin{cases}x_1+3x_2=0,\\-x_1-x_3=0,\\-2x_1+x_2=0,\end{cases}\text{ 解得 }x_1=x_2=x_3=0.$$

所以，仅零向量在这两个基下有相同的坐标．
