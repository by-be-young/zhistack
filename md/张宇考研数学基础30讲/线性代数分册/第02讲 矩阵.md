# 第2讲 矩阵

> 本讲已对照原书扫描件逐页校对，公式改用 LaTeX 重排；原书插图以文字图注保留。

## 基础知识结构

- 矩阵的本质
  - $n$ 维向量空间中的一个基可表达所有的信息
  - 矩阵信息表达中的关系
- 矩阵的定义及其基本运算
  - 定义
  - 基本运算
    - 相等
    - 加法
    - 数乘矩阵
    - 矩阵的乘法
    - 转置矩阵
    - 方阵的幂
    - 方阵的行列式
    - 几种重要矩阵
    - ★分块矩阵（将分好的块当作元素进行运算）
    - （中学：加、减、乘、除；大学：加、减、乘、求逆）
- 矩阵的逆
  - 定义
  - 性质与公式
  - ① 用定义法求可逆矩阵的逆矩阵
- 伴随矩阵
  - 定义
  - 性质与公式
  - ② 用伴随矩阵求可逆矩阵的逆矩阵
  - 求伴随矩阵的方法
- 初等变换与初等矩阵
  - 初等变换
  - 初等矩阵
    - 定义
    - 性质与公式
  - ③ 用初等变换（初等矩阵）求逆矩阵
  - 行阶梯形矩阵与行最简阶梯形矩阵
  - 简单分块矩阵的逆
  - ★ 求逆矩阵的三个典型方法：①②③
- 矩阵方程
  - $\boldsymbol{A}\boldsymbol{X}=\boldsymbol{B}$
  - $\boldsymbol{X}\boldsymbol{A}=\boldsymbol{B}$
  - $\boldsymbol{A}\boldsymbol{X}\boldsymbol{B}=\boldsymbol{C}$
  - （解方程是用含有未知数的等式求未知数；解矩阵方程就是利用含有未知矩阵的等式求未知矩阵）
- 等价矩阵与矩阵的秩
  - 等价矩阵（通过初等变换找到矩阵的等价标准形，两个矩阵等价是指两个矩阵可以通过初等变换互变）
  - 秩
    - 定义
    - 求法
    - 几个重要式子

## 基础内容精讲

### 一、矩阵的本质

假如英语系有 98 个女生，2 个男生；机械系有 95 个男生，5 个女生．你能把这个系统信息表达出来吗？这个问题的回答是显然而且简单的：

$$\begin{array}{c|cc}
&\text{英语系}&\text{机械系}\\\hline
\text{男生人数}&2&95\\
\text{女生人数}&98&5
\end{array}_{2\times2}$$

在这个数表中，我们可以看到：第 1 列表达了英语系的男、女生人数，第 2 列表达了机械系的男、女生人数，而第 1 行表达了不同系的男生人数，第 2 行表达了不同系的女生人数．

这就是考生对矩阵的初步认识——**表达系统信息**★．

**思考** 如何体现“系统”两字？

**示例** 已知 $\boldsymbol{A}=\begin{bmatrix}a_{11}&a_{12}\\a_{21}&a_{22}\end{bmatrix}$，则 $k\boldsymbol{A}=\begin{bmatrix}ka_{11}&ka_{12}\\ka_{21}&ka_{22}\end{bmatrix}$．

> **注**（1）数乘矩阵要将矩阵中的每一个元素都乘 $k$，保证系统性不变，即两行、两列间比例未发生变化．故对矩阵 $\boldsymbol{A}=(a_{ij})_{n\times n}$，则
>
> $$|k\boldsymbol{A}|=\begin{vmatrix}ka_{11}&ka_{12}&\cdots&ka_{1n}\\ka_{21}&ka_{22}&\cdots&ka_{2n}\\\vdots&\vdots&&\vdots\\ka_{n1}&ka_{n2}&\cdots&ka_{nn}\end{vmatrix}=k^n|\boldsymbol{A}|.$$
>
> （先用数 $k$ 乘矩阵 $\boldsymbol{A}$，再求行列式．）
>
> （2）数乘行列式只需将行列式的某一列（行）元素乘 $k$，即 $k|\boldsymbol{A}|=\begin{vmatrix}ka_{11}&ka_{12}\\a_{21}&a_{22}\end{vmatrix}$．

#### 1. $n$ 维向量空间中的一个基可表达所有信息

**示例** 现有两个研究指标 $a,b$，且取 4 组数据，构成矩阵

$$\boldsymbol{A}=\begin{bmatrix}1&0\\0&1\\2&5\\4&7\end{bmatrix}_{4\times2}.$$

将 $\boldsymbol{i}=[1,0]$，$\boldsymbol{j}=[0,1]$ 代入 2 维平面，$\boldsymbol{i}$，$\boldsymbol{j}$ 为基，可以形成任何向量，即 $\boldsymbol{i}$，$\boldsymbol{j}$ 张成一个 2 维平面（2 维空间），如图 2-1 所示．

> 图 2-1：矩阵两列分别对应基向量 $\boldsymbol{i},\boldsymbol{j}$ 的坐标系数，向量转化为平面坐标中的点 $P_1(2,5)$、$P_2(4,7)$．

此时 $\vec{OP_1}=2\boldsymbol{i}+5\boldsymbol{j}=[2,5]$，$\vec{OP_2}=4\boldsymbol{i}+7\boldsymbol{j}=[4,7]$．

> **总结** ① 只要平面上的两个向量是正交垂直的，就可以作为 2 维平面上的一个基来表达平面上的所有向量．
>
> （后续学习中，会发现不需要正交垂直，只需要两个向量线性无关（不平行），就可以作为 2 维平面的一个基．垂直只是一种特殊的情况．）
>
> ② 任何一个矩阵，一定可以通过代数的方法找到它的基，即可以找到一个矩阵中的一种信息（一组向量），这些向量（作为基）能张成一个空间，剩下的矩阵中的信息，都可以由这个基（向量）表示出来．

#### 2. 矩阵信息表达中的关系

从实际问题来讲，一个矩阵具有奇奇怪怪的形状，不一定是方形，比如矩阵 $\boldsymbol{A}$ 与转置 $\boldsymbol{A}^{\mathrm{T}}$．

> （示意：$\boldsymbol{A}$ 为 $1000\times2$ 的竖长矩阵，$\boldsymbol{A}^{\mathrm{T}}$ 为 $2\times1000$ 的横长矩阵．）

**示例** 现在取矩阵中的数据，如何求图 2-2 曲边梯形的面积？

（在高等数学中，直接积分即可，但牛顿—莱布尼茨公式往往只有理论上的意义．）

利用高等数学的方法我们直接用 $\int_0^1f(x)\mathrm{d}x=F(1)-F(0)$，但实际中并不是所有的函数都能找到原函数．

> 图 2-2：区间 $[0,1]$ 上曲线 $y=f(x)$ 下的曲边梯形，用若干窄矩形分割近似面积．

① 写出一个 $1000\times2$ 的矩阵，将 $x\in(0,1)$，$y\in(0,1)$ 的坐标放入矩阵，可得

$$\begin{bmatrix}(x_1,y_1)\\(x_2,y_2)\\\vdots\end{bmatrix}_{1000\times2}$$

② 取 1 000 个点 $(x_i,y_i)$，随机出现在 $[0,1]\times[0,1]$ 平面内，每个点等可能、均匀地分布（见图 2-3），故

$$\frac{\text{位于 }f(x)\text{ 下方的点个数}}{\text{总点个数}}$$

就是曲边梯形的面积．（精度越高，越准确）

> 图 2-3：在 $[0,1]\times[0,1]$ 正方形内均匀撒点，阴影部分为 $f(x)$ 下方区域．

$$\int_0^1f(x)\mathrm{d}x=F(1)-F(0)=1\cdot\frac{n}{1000}$$

（其中 $n$ 为曲线 $f(x)$ 下面的点的个数．）

此种方法脱离了分析法，不用去找原函数，也不用去大量计算，交给计算机处理即可（数值模拟容易实现）．

**思考** 但有些时候，数据的出现我们要求它服从某种规律，并不要求是均匀的，这种情况就需要对矩阵表达式进行信息的转换和提取，可能会涉及矩阵中数据与数据之间的关系，那么怎么去找这个关系呢？

**补充** Gram 矩阵（以下是最简单的矩阵）．

**示例 1** 已知 $\boldsymbol{A}=\begin{bmatrix}a\\b\end{bmatrix}=\boldsymbol{\alpha}$，怎么进行研究呢？

不妨取一个转置 $\boldsymbol{A}^{\mathrm{T}}=[a,b]=\boldsymbol{\alpha}^{\mathrm{T}}$，则

$$\boldsymbol{A}^{\mathrm{T}}\boldsymbol{A}=[a,b]\begin{bmatrix}a\\b\end{bmatrix}=\boldsymbol{\alpha}^{\mathrm{T}}\boldsymbol{\alpha}=\|\boldsymbol{\alpha}\|^2\quad(\text{内积}),$$

$$\|\boldsymbol{\alpha}\|^2=\|\boldsymbol{\alpha}\|\|\boldsymbol{\alpha}\|\cos\theta.$$

（$\|\boldsymbol{\alpha}\|$ 为 $\boldsymbol{\alpha}$ 的模；$\cos\theta$ 为 $\boldsymbol{\alpha}$ 与 $\boldsymbol{\alpha}$ 之间夹角的余弦，也可表示两个向量间的相关程度．）

**示例 2** 若 $\boldsymbol{A}=\begin{bmatrix}a_1&a_2\\b_1&b_2\end{bmatrix}=[\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2]$，则

$$\boldsymbol{A}^{\mathrm{T}}=\begin{bmatrix}\boldsymbol{\alpha}_1^{\mathrm{T}}\\\boldsymbol{\alpha}_2^{\mathrm{T}}\end{bmatrix}=\begin{bmatrix}a_1&b_1\\a_2&b_2\end{bmatrix},$$

此时

$$\boldsymbol{A}^{\mathrm{T}}\boldsymbol{A}=\begin{bmatrix}\boldsymbol{\alpha}_1^{\mathrm{T}}\\\boldsymbol{\alpha}_2^{\mathrm{T}}\end{bmatrix}[\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2]
=\begin{bmatrix}\|\boldsymbol{\alpha}_1\|\|\boldsymbol{\alpha}_1\|\cos\theta_{11}&\|\boldsymbol{\alpha}_1\|\|\boldsymbol{\alpha}_2\|\cos\theta_{12}\\\|\boldsymbol{\alpha}_2\|\|\boldsymbol{\alpha}_1\|\cos\theta_{21}&\|\boldsymbol{\alpha}_2\|\|\boldsymbol{\alpha}_2\|\cos\theta_{22}\end{bmatrix}.$$

> **注 1** 矩阵的转置与矩阵本身相乘，属于易考点．

> **注 2** 实际上，$\boldsymbol{A}^{\mathrm{T}}\boldsymbol{A}$ 是所要研究的这个矩阵信息中的一个非常典型的代表．因为它们相乘后，丰富的信息就出来了：在这一个矩阵中可以看到每个向量的长度，即每个向量的大小；每个向量之间的相关程度也找到了，即 $\cos\theta$．
>
> 其中，$\cos\theta$ 在分析学里叫位置关系；在代数里表示向量间的相关程度，或者叫相依程度，也称为余弦的相似度．
>
> 相似度很关键，坐标系中只能表示 2 维、3 维向量的长度和方向，但实际数据一般会出现超过 2 维、3 维的情况．比如数据指标多一点，4 维、5 维的情况就出现了，但 4 维情况下向量的大小是测量不出来的，而且这两个向量之间的关系也是未知的．在高维空间中是不可能画出这些的．
>
> 怎么研究呢？作一个矩阵的简单运算即可．把这些向量的模长划掉，就可以直接找到它们之间的相似度的一个矩阵：
>
> $$\begin{bmatrix}\|\boldsymbol{\alpha}_1\|\|\boldsymbol{\alpha}_1\|\cos\theta_{11}&\|\boldsymbol{\alpha}_1\|\|\boldsymbol{\alpha}_2\|\cos\theta_{12}\\\|\boldsymbol{\alpha}_2\|\|\boldsymbol{\alpha}_1\|\cos\theta_{21}&\|\boldsymbol{\alpha}_2\|\|\boldsymbol{\alpha}_2\|\cos\theta_{22}\end{bmatrix}
> \xrightarrow{\text{模长划掉}}
> \begin{bmatrix}\cos\theta_{11}&\cos\theta_{12}\\\cos\theta_{21}&\cos\theta_{22}\end{bmatrix}$$
>
> （余弦相似度矩阵．）此时，向量中数据之间的相关性就可以通过余弦相似度矩阵很好地分析出来了．

后续还会学习，为什么要求特征值与特征向量？因为一个矩阵，不仅可以如 $\boldsymbol{A}^{\mathrm{T}}\boldsymbol{A}$ 这样乘，还可以分解．一个矩阵分解后，就能看出哪些数据是主要的，这样可以作主成分分析，也可以去找这些数据中的最值．

在传统意义上，比如工程中的材料，它在各方向上的受力是不一样的．因为不同的材料，即使给它一个总的作用力，其内部各个方向上所产生的反应力都是不一样的．所以，其受力最值点的方向是我们最关注的．为什么呢？因为这个方向是材料最薄弱的方向．在加固材料时，要考虑怎样对它加强，而不是所有方向都要加强．有些方向加强是没有意义的，如果最弱的那个方向没有加强，则这个材料还是容易被破坏的．

同样地，经济上有经济量的最值的问题．

> **注**（1）正交矩阵其实就是作数据的一个旋转；
>
> （2）上三角矩阵、下三角矩阵，实际上是作数据的一个剪切变形；
>
> （3）矩阵 $\boldsymbol{A}+\boldsymbol{B}$、矩阵 $\boldsymbol{A}-\boldsymbol{B}$，实际上是作数据平移．

但考生对矩阵的认识不可止步于此．再看一个矩阵：

$$\begin{bmatrix}1&2&3\\6&7&9\\2&4&6\end{bmatrix}.$$

事实上，我们不必再给这个矩阵赋予具体背景了，因为可以抽象地认为这是一个系统信息的表达．以下两个重要观点，供大家在学习相关知识后参考．

**重要观点 1** 矩阵是由若干行（列）向量拼成的——上面那个矩阵可以看作是由三个行向量 $[1,2,3]$、$[6,7,9]$ 与 $[2,4,6]$ 组成的，也可以看作是由三个列向量 $[1,6,2]^{\mathrm{T}}$、$[2,7,4]^{\mathrm{T}}$ 与 $[3,9,6]^{\mathrm{T}}$ 组成的．

**重要观点 2** 矩阵不能运算，但是其若干行（列）向量之间可能存在着某种关系——你是否看到 $[1,2,3]$ 与 $[2,4,6]$ 这两个向量是平行的（存在线性关系），而 $[1,2,3]$ 与 $[6,7,9]$、$[2,4,6]$ 与 $[6,7,9]$ 之间却不存在这种线性关系．这种关系反映了矩阵的本质——矩阵的秩——这个矩阵的秩是 2．

（行列式的两竖线就相当于一个对应法则，但是矩阵没有，它只能表达系统信息，本身不涉及运算．）

### 二、矩阵的定义及其基本运算

#### 1. 矩阵的定义

由 $m\times n$ 个数 $a_{ij}$ $(i=1,2,\cdots,m;\ j=1,2,\cdots,n)$ 排成的 $m$ 行 $n$ 列的矩形表格

$$\begin{bmatrix}a_{11}&a_{12}&\cdots&a_{1n}\\a_{21}&a_{22}&\cdots&a_{2n}\\\vdots&\vdots&&\vdots\\a_{m1}&a_{m2}&\cdots&a_{mn}\end{bmatrix}$$

称为一个 $m\times n$ 矩阵，简记为 $\boldsymbol{A}$ 或 $(a_{ij})_{m\times n}$ $(i=1,2,\cdots,m;\ j=1,2,\cdots,n)$．当 $m=n$ 时，称 $\boldsymbol{A}$ 为 $n$ 阶方阵．两个矩阵 $\boldsymbol{A}=(a_{ij})_{m\times n}$，$\boldsymbol{B}=(b_{ij})_{s\times k}$，若 $m=s$，$n=k$，则称 $\boldsymbol{A}$ 与 $\boldsymbol{B}$ 为同型矩阵．（两个矩阵的行数、列数相等．）

（注意：$\boldsymbol{A}$，$\boldsymbol{B}$ 不一定是方阵，但 $\boldsymbol{A}^{\mathrm{T}}\boldsymbol{A}$，$\boldsymbol{B}^{\mathrm{T}}\boldsymbol{B}$ 一定是方阵．）

#### 2. 矩阵的基本运算

（反映出两个矩阵包含的信息完全一致．）

**（1）相等** $\boldsymbol{A}=(a_{ij})_{m\times n}=\boldsymbol{B}=(b_{ij})_{s\times k}\Leftrightarrow m=s$，$n=k$，且 $a_{ij}=b_{ij}$ $(i=1,2,\cdots,m;\ j=1,2,\cdots,n)$，即 $\boldsymbol{A}$，$\boldsymbol{B}$ 是同型矩阵，且对应元素相等．

**（2）加法** 两个矩阵是同型矩阵时，可以相加，即

$$\boldsymbol{C}=\boldsymbol{A}+\boldsymbol{B}=(a_{ij})_{m\times n}+(b_{ij})_{m\times n}=(c_{ij})_{m\times n},$$

其中 $c_{ij}=a_{ij}+b_{ij}$ $(i=1,2,\cdots,m;\ j=1,2,\cdots,n)$，即对应元素相加．

**（3）数乘矩阵** 设 $k$ 是一个数，$\boldsymbol{A}$ 是一个 $m\times n$ 矩阵．数 $k$ 和 $\boldsymbol{A}$ 的乘积称为数乘矩阵，即

$$k\boldsymbol{A}=\boldsymbol{A}k=k\begin{bmatrix}a_{11}&a_{12}&\cdots&a_{1n}\\a_{21}&a_{22}&\cdots&a_{2n}\\\vdots&\vdots&&\vdots\\a_{m1}&a_{m2}&\cdots&a_{mn}\end{bmatrix}
=\begin{bmatrix}ka_{11}&ka_{12}&\cdots&ka_{1n}\\ka_{21}&ka_{22}&\cdots&ka_{2n}\\\vdots&\vdots&&\vdots\\ka_{m1}&ka_{m2}&\cdots&ka_{mn}\end{bmatrix}
=(ka_{ij})_{m\times n},$$

即 $\boldsymbol{A}$ 的每个元素都乘以 $k$．

加法运算和数乘运算统称为矩阵的线性运算，满足下列运算规律：

① 交换律 $\boldsymbol{A}+\boldsymbol{B}=\boldsymbol{B}+\boldsymbol{A}$；

② 结合律 $(\boldsymbol{A}+\boldsymbol{B})+\boldsymbol{C}=\boldsymbol{A}+(\boldsymbol{B}+\boldsymbol{C})$；

③ 分配律 $k(\boldsymbol{A}+\boldsymbol{B})=k\boldsymbol{A}+k\boldsymbol{B}$，$(k+l)\boldsymbol{A}=k\boldsymbol{A}+l\boldsymbol{A}$；

④ 数和矩阵相乘的结合律 $k(l\boldsymbol{A})=(kl)\boldsymbol{A}=l(k\boldsymbol{A})$．

（基本运算，跟中学代数计算无区别．）

其中，$\boldsymbol{A},\boldsymbol{B},\boldsymbol{C}$ 是同型矩阵，$k,l$ 是任意常数．（使用条件）

**（4）矩阵的乘法**（作乘法的条件）

设 $\boldsymbol{A}$ 是 $m\times s$ 矩阵，$\boldsymbol{B}$ 是 $s\times n$ 矩阵（矩阵 $\boldsymbol{A}$ 的列数必须与矩阵 $\boldsymbol{B}$ 的行数相等），则 $\boldsymbol{A}$，$\boldsymbol{B}$ 可以相乘，乘积 $\boldsymbol{A}\boldsymbol{B}$ 是 $m\times n$ 矩阵，记 $\boldsymbol{C}=\boldsymbol{A}\boldsymbol{B}=(c_{ij})_{m\times n}$．$\boldsymbol{C}$ 的第 $i$ 行第 $j$ 列元素 $c_{ij}$ 是 $\boldsymbol{A}$ 的第 $i$ 行的 $s$ 个元素与 $\boldsymbol{B}$ 的第 $j$ 列的 $s$ 个对应元素两两乘积之和，即

$$c_{ij}=\sum_{k=1}^s a_{ik}b_{kj}=a_{i1}b_{1j}+a_{i2}b_{2j}+\cdots+a_{is}b_{sj}\quad(i=1,2,\cdots,m;\ j=1,2,\cdots,n).$$

$$\boldsymbol{C}=\boldsymbol{A}\times\boldsymbol{B}=
\begin{bmatrix}\cdot&\cdot&\cdot\\\cdot&\cdot&\cdot\end{bmatrix}_{3\times2}
\begin{bmatrix}\cdot&\cdot&\cdot&\cdot\\\cdot&\cdot&\cdot&\cdot\end{bmatrix}_{2\times4}
=\begin{bmatrix}c_{11}&c_{12}&c_{13}&c_{14}\\c_{21}&c_{22}&c_{23}&c_{24}\\c_{31}&c_{32}&c_{33}&c_{34}\end{bmatrix}_{3\times4}.$$

其中，$c_{11}$ 代表 $\boldsymbol{A}$ 的第 1 行与 $\boldsymbol{B}$ 的第 1 列对应元素相乘之和，$c_{ij}$ 代表 $\boldsymbol{A}$ 的第 $i$ 行与 $\boldsymbol{B}$ 的第 $j$ 列对应元素相乘之和．（多行乘多列，行向量与列向量作内积．）

回想前面的 Gram 矩阵：

$$[\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2]^{\mathrm{T}}[\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2]
=\begin{bmatrix}\boldsymbol{\alpha}_1^{\mathrm{T}}\\\boldsymbol{\alpha}_2^{\mathrm{T}}\end{bmatrix}[\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2]
=\begin{bmatrix}(\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_1)&(\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2)\\(\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_1)&(\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_2)\end{bmatrix}.$$

（乘法之后得到的每一个元素都是向量内积的结果．）

矩阵乘法满足下列运算规律：

① 结合律 $(\boldsymbol{A}_{m\times s}\boldsymbol{B}_{s\times n})\boldsymbol{C}_{n\times p}=\boldsymbol{A}_{m\times s}(\boldsymbol{B}_{s\times n}\boldsymbol{C}_{n\times p})$；

② 分配律 $\boldsymbol{A}_{m\times s}(\boldsymbol{B}_{s\times n}+\boldsymbol{C}_{s\times n})=\boldsymbol{A}_{m\times s}\boldsymbol{B}_{s\times n}+\boldsymbol{A}_{m\times s}\boldsymbol{C}_{s\times n}$，$(\boldsymbol{A}_{m\times s}+\boldsymbol{B}_{m\times s})\boldsymbol{C}_{s\times n}=\boldsymbol{A}_{m\times s}\boldsymbol{C}_{s\times n}+\boldsymbol{B}_{m\times s}\boldsymbol{C}_{s\times n}$；

③ 数乘与矩阵乘积的结合律 $(k\boldsymbol{A}_{m\times s})\boldsymbol{B}_{s\times n}=\boldsymbol{A}_{m\times s}(k\boldsymbol{B}_{s\times n})=k(\boldsymbol{A}_{m\times s}\boldsymbol{B}_{s\times n})$．

> **注**（1）矩阵的乘法一般情况下不满足交换律，即 $\boldsymbol{A}\boldsymbol{B}\neq\boldsymbol{B}\boldsymbol{A}$．★（一定要牢记，极易弄错）
>
> 例如 $\boldsymbol{A}=\begin{bmatrix}1&1\\-1&-1\end{bmatrix}$，$\boldsymbol{B}=\begin{bmatrix}1&-1\\-1&1\end{bmatrix}$，则
>
> $$\boldsymbol{A}\boldsymbol{B}=\begin{bmatrix}1&1\\-1&-1\end{bmatrix}\begin{bmatrix}1&-1\\-1&1\end{bmatrix}=\begin{bmatrix}0&0\\0&0\end{bmatrix},$$
>
> $$\boldsymbol{B}\boldsymbol{A}=\begin{bmatrix}1&-1\\-1&1\end{bmatrix}\begin{bmatrix}1&1\\-1&-1\end{bmatrix}=\begin{bmatrix}2&2\\-2&-2\end{bmatrix},\quad\boldsymbol{A}\boldsymbol{B}\neq\boldsymbol{B}\boldsymbol{A}.$$
>
> （2）由上面的例子知，存在 $\boldsymbol{A}\neq\boldsymbol{O}$，$\boldsymbol{B}\neq\boldsymbol{O}$，而 $\boldsymbol{A}\boldsymbol{B}=\boldsymbol{O}$ 的情况，故 $\boldsymbol{A}\boldsymbol{B}=\boldsymbol{O}\nRightarrow\boldsymbol{A}=\boldsymbol{O}$ 或 $\boldsymbol{B}=\boldsymbol{O}$．★★★（经常出考题）
>
> （3）$\boldsymbol{A}\boldsymbol{B}=\boldsymbol{A}\boldsymbol{C}\Rightarrow\boldsymbol{A}(\boldsymbol{B}-\boldsymbol{C})=\boldsymbol{O}$，此时即使有 $\boldsymbol{A}\neq\boldsymbol{O}$，一般也得不出 $\boldsymbol{B}=\boldsymbol{C}$．（不满足消去律）

**（5）转置矩阵** 将 $m\times n$ 矩阵 $\boldsymbol{A}=(a_{ij})_{m\times n}$ 的行与列互换得到的 $n\times m$ 矩阵，称为矩阵 $\boldsymbol{A}$ 的转置矩阵，记为 $\boldsymbol{A}^{\mathrm{T}}$，即

$$\boldsymbol{A}^{\mathrm{T}}=\begin{bmatrix}a_{11}&a_{21}&\cdots&a_{m1}\\a_{12}&a_{22}&\cdots&a_{m2}\\\vdots&\vdots&&\vdots\\a_{1n}&a_{2n}&\cdots&a_{mn}\end{bmatrix}.$$

若 $\boldsymbol{A}=\begin{bmatrix}a_{11}&a_{12}&a_{13}\\a_{21}&a_{22}&a_{23}\end{bmatrix}$，则 $\boldsymbol{A}^{\mathrm{T}}=\begin{bmatrix}a_{11}&a_{21}\\a_{12}&a_{22}\\a_{13}&a_{23}\end{bmatrix}$，

$$\boldsymbol{A}^{\mathrm{T}}\boldsymbol{A}=\begin{bmatrix}a_{11}&a_{21}\\a_{12}&a_{22}\\a_{13}&a_{23}\end{bmatrix}\begin{bmatrix}a_{11}&a_{12}&a_{13}\\a_{21}&a_{22}&a_{23}\end{bmatrix}
=\begin{bmatrix}(\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_1)&(\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2)&(\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_3)\\(\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_1)&(\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_2)&(\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3)\\(\boldsymbol{\alpha}_3,\boldsymbol{\alpha}_1)&(\boldsymbol{\alpha}_3,\boldsymbol{\alpha}_2)&(\boldsymbol{\alpha}_3,\boldsymbol{\alpha}_3)\end{bmatrix}.$$

转置矩阵满足下列运算规律：

① $(\boldsymbol{A}^{\mathrm{T}})^{\mathrm{T}}=\boldsymbol{A}$；② $(k\boldsymbol{A})^{\mathrm{T}}=k\boldsymbol{A}^{\mathrm{T}}$；③ $(\boldsymbol{A}+\boldsymbol{B})^{\mathrm{T}}=\boldsymbol{A}^{\mathrm{T}}+\boldsymbol{B}^{\mathrm{T}}$；④ $(\boldsymbol{A}\boldsymbol{B})^{\mathrm{T}}=\boldsymbol{B}^{\mathrm{T}}\boldsymbol{A}^{\mathrm{T}}$．

★ $(\boldsymbol{A}\boldsymbol{B}\boldsymbol{C})^{\mathrm{T}}=\boldsymbol{C}^{\mathrm{T}}\boldsymbol{B}^{\mathrm{T}}\boldsymbol{A}^{\mathrm{T}}$（“穿脱”原则：先穿内再穿外，先脱外再脱内．）

**（6）方阵的幂** $\boldsymbol{A}$ 是一个 $n$ 阶方阵，$\boldsymbol{A}^m=\underbrace{\boldsymbol{A}\boldsymbol{A}\cdots\boldsymbol{A}}_{m\text{ 个}}$ 称为 $\boldsymbol{A}$ 的 $m$ 次幂．

> **注**（1）因矩阵乘法不满足交换律，故一般地，
>
> $$(\boldsymbol{A}+\boldsymbol{B})^2=(\boldsymbol{A}+\boldsymbol{B})(\boldsymbol{A}+\boldsymbol{B})=\boldsymbol{A}^2+\boldsymbol{A}\boldsymbol{B}+\boldsymbol{B}\boldsymbol{A}+\boldsymbol{B}^2\neq\boldsymbol{A}^2+2\boldsymbol{A}\boldsymbol{B}+\boldsymbol{B}^2,$$
>
> $$(\boldsymbol{A}-\boldsymbol{B})^2=\boldsymbol{A}^2-\boldsymbol{A}\boldsymbol{B}-\boldsymbol{B}\boldsymbol{A}+\boldsymbol{B}^2\neq\boldsymbol{A}^2-2\boldsymbol{A}\boldsymbol{B}+\boldsymbol{B}^2,$$
>
> $$(\boldsymbol{A}+\boldsymbol{B})(\boldsymbol{A}-\boldsymbol{B})=\boldsymbol{A}^2+\boldsymbol{B}\boldsymbol{A}-\boldsymbol{A}\boldsymbol{B}-\boldsymbol{B}^2\neq\boldsymbol{A}^2-\boldsymbol{B}^2,$$
>
> $$(\boldsymbol{A}\boldsymbol{B})^m=\underbrace{(\boldsymbol{A}\boldsymbol{B})(\boldsymbol{A}\boldsymbol{B})\cdots(\boldsymbol{A}\boldsymbol{B})}_{m\text{ 个}}\neq\boldsymbol{A}^m\boldsymbol{B}^m.$$
>
> ★（2）若 $f(x)=a_0+a_1x+\cdots+a_mx^m$，则
>
> $$f(\boldsymbol{A})=a_0\boldsymbol{E}+a_1\boldsymbol{A}+\cdots+a_m\boldsymbol{A}^m.$$
>
> （因为 $\boldsymbol{A}\boldsymbol{E}=\boldsymbol{E}\boldsymbol{A}=\boldsymbol{A}$，满足交换律．）

**（7）方阵的行列式**

当用 $n$ 阶方阵 $\boldsymbol{A}$ 计算行列式时，记成 $|\boldsymbol{A}|$．

> **注** ① $|k\boldsymbol{A}|=k^n|\boldsymbol{A}|\neq k|\boldsymbol{A}|$ $(n\geqslant2,\ k\neq0,1)$；
>
> ② 一般地，$|\boldsymbol{A}+\boldsymbol{B}|\neq|\boldsymbol{A}|+|\boldsymbol{B}|$；
>
> ★★ ③ $\boldsymbol{A}\neq\boldsymbol{O}\nRightarrow|\boldsymbol{A}|\neq0$；（理解：对应法则不相等，不能推出它们的某个测度不相等．）
>
> ④ $\boldsymbol{A}\neq\boldsymbol{B}\nRightarrow|\boldsymbol{A}|\neq|\boldsymbol{B}|$；
>
> ⑤ $|\boldsymbol{A}^{\mathrm{T}}|=|\boldsymbol{A}|$；
>
> ⑥ 设 $\boldsymbol{A},\boldsymbol{B}$ 是同阶方阵，则 $|\boldsymbol{A}\boldsymbol{B}|=|\boldsymbol{A}||\boldsymbol{B}|$．

**总结** 矩阵的加减法需要是同型矩阵，数乘矩阵要乘到矩阵的每个元素上，加减法和数乘运算与中学的代数运算是一样的，都满足加法的交换律、结合律还有分配律，但矩阵乘法不满足交换律．$\boldsymbol{A}\boldsymbol{B}$ 相当于 $\boldsymbol{A}$ 矩阵的每一行都要乘上 $\boldsymbol{B}$ 矩阵的每一列，而每一行乘每一列都是内积，结果体现出向量的大小，也体现出向量夹角的余弦（即位置关系）．

**（8）几种重要矩阵**

① **零矩阵** 每个元素均为零的矩阵，记为 $\boldsymbol{O}$．

② **单位矩阵** 主对角线元素均为 1，其余元素全为零的 $n$ 阶方阵，称为 $n$ 阶单位矩阵，记成 $\boldsymbol{E}$（或 $\boldsymbol{I}$）．（$\boldsymbol{E}_n$：代表 $n$ 阶单位矩阵．）

③ **数量矩阵** 数 $k$ 和单位矩阵的乘积称为数量矩阵．（与任何矩阵相乘都可交换，$k\boldsymbol{E}\boldsymbol{A}=\boldsymbol{A}k\boldsymbol{E}$．）

★★★ ④ **对角矩阵** 非主对角线元素均为零的矩阵称为对角矩阵，即 $\boldsymbol{\Lambda}=\begin{bmatrix}\lambda_1&&&\\&\lambda_2&&\\&&\ddots&\\&&&\lambda_n\end{bmatrix}$．

⑤ **上（下）三角矩阵** 当 $i>(<)j$ 时，$a_{ij}=0$ 的矩阵称为上（下）三角矩阵．

> （示意：左下三角矩阵、右上三角矩阵、右下三角矩阵、左上三角矩阵．）

★★★ ⑥ **对称矩阵** 满足条件 $\boldsymbol{A}^{\mathrm{T}}=\boldsymbol{A}$ 的矩阵 $\boldsymbol{A}$ 称为对称矩阵，$\boldsymbol{A}^{\mathrm{T}}=\boldsymbol{A}\Leftrightarrow a_{ij}=a_{ji}$．

（如 $\boldsymbol{A}=\begin{bmatrix}1&-2&1\\-2&0&3\\1&3&-1\end{bmatrix}$；$(\boldsymbol{A}^{\mathrm{T}}\boldsymbol{A})^{\mathrm{T}}=\boldsymbol{A}^{\mathrm{T}}(\boldsymbol{A}^{\mathrm{T}})^{\mathrm{T}}=\boldsymbol{A}^{\mathrm{T}}\boldsymbol{A}$，$\boldsymbol{A}^{\mathrm{T}}\boldsymbol{A}$ 必为对称矩阵，无论 $\boldsymbol{A}$ 是不是方阵．后面经常会遇到，有很多性质．）

⑦ **反对称矩阵** 满足条件 $\boldsymbol{A}^{\mathrm{T}}=-\boldsymbol{A}$ 的矩阵 $\boldsymbol{A}$ 称为反对称矩阵，即

$$\boldsymbol{A}^{\mathrm{T}}=-\boldsymbol{A}\Leftrightarrow\begin{cases}a_{ij}=-a_{ji},&i\neq j,\\a_{ii}=0.&\end{cases}$$

（如 $\boldsymbol{A}=\begin{bmatrix}0&-2&1\\2&0&3\\-1&-3&0\end{bmatrix}$；主对角线元素都是零，对称位置互为相反数．）

⑧ **行矩阵** 只有一行元素的矩阵，也称行向量．

⑨ **列矩阵** 只有一列元素的矩阵，也称列向量．

（线性代数中，向量 $\boldsymbol{\alpha}$ 一般为列向量，$\boldsymbol{\alpha}^{\mathrm{T}}$ 为行向量；$(\boldsymbol{\alpha},\boldsymbol{\alpha})=\boldsymbol{\alpha}^{\mathrm{T}}\boldsymbol{\alpha}$ 为 $1\times n$ 乘 $n\times1$ 得 $1\times1$，$\boldsymbol{\alpha}\boldsymbol{\alpha}^{\mathrm{T}}$ 为 $n\times1$ 乘 $1\times n$ 得 $n\times n$．）

★★★ **（9）分块矩阵**

① **矩阵的分块** 用几条纵线和横线把一个矩阵分成若干小块，每一小块称为原矩阵的子块．把子块看作原矩阵的一个元素，就得到了分块矩阵．

如 $\boldsymbol{A}$ 按行分块：

$$\boldsymbol{A}=\begin{bmatrix}a_{11}&a_{12}&\cdots&a_{1n}\\a_{21}&a_{22}&\cdots&a_{2n}\\\vdots&\vdots&&\vdots\\a_{m1}&a_{m2}&\cdots&a_{mn}\end{bmatrix}
=\begin{bmatrix}\boldsymbol{A}_1\\\boldsymbol{A}_2\\\vdots\\\boldsymbol{A}_m\end{bmatrix},$$

（把子块当作元素 $\boldsymbol{A}_i$ 看．）

其中，$\boldsymbol{A}_i=[a_{i1},a_{i2},\cdots,a_{in}]$ $(i=1,2,\cdots,m)$ 是 $\boldsymbol{A}$ 的一个子块．

$\boldsymbol{B}$ 按列分块：

$$\boldsymbol{B}=\begin{bmatrix}b_{11}&b_{12}&\cdots&b_{1n}\\b_{21}&b_{22}&\cdots&b_{2n}\\\vdots&\vdots&&\vdots\\b_{m1}&b_{m2}&\cdots&b_{mn}\end{bmatrix}=[\boldsymbol{B}_1,\boldsymbol{B}_2,\cdots,\boldsymbol{B}_n],$$

其中，$\boldsymbol{B}_j=[b_{1j},b_{2j},\cdots,b_{mj}]^{\mathrm{T}}$ $(j=1,2,\cdots,n)$ 是 $\boldsymbol{B}$ 的一个子块．

② **分块矩阵的基本运算**（以 $2\times2$ 型分块矩阵为例）

加法：同型，且分法一致，则

$$\begin{bmatrix}\boldsymbol{A}_1&\boldsymbol{A}_2\\\boldsymbol{A}_3&\boldsymbol{A}_4\end{bmatrix}+\begin{bmatrix}\boldsymbol{B}_1&\boldsymbol{B}_2\\\boldsymbol{B}_3&\boldsymbol{B}_4\end{bmatrix}
=\begin{bmatrix}\boldsymbol{A}_1+\boldsymbol{B}_1&\boldsymbol{A}_2+\boldsymbol{B}_2\\\boldsymbol{A}_3+\boldsymbol{B}_3&\boldsymbol{A}_4+\boldsymbol{B}_4\end{bmatrix}$$

（其中 $\boldsymbol{A}_i,\boldsymbol{B}_i$ 同型，各分块必须也是同型的；把 $\boldsymbol{A}_i,\boldsymbol{B}_i$ 当作元素相加．）

数乘：$k\begin{bmatrix}\boldsymbol{A}&\boldsymbol{B}\\\boldsymbol{C}&\boldsymbol{D}\end{bmatrix}=\begin{bmatrix}k\boldsymbol{A}&k\boldsymbol{B}\\k\boldsymbol{C}&k\boldsymbol{D}\end{bmatrix}$．

★★★ 乘法（常用）：

$$\begin{bmatrix}\boldsymbol{A}&\boldsymbol{B}\\\boldsymbol{C}&\boldsymbol{D}\end{bmatrix}\begin{bmatrix}\boldsymbol{X}&\boldsymbol{Y}\\\boldsymbol{Z}&\boldsymbol{W}\end{bmatrix}
=\begin{bmatrix}\boldsymbol{A}\boldsymbol{X}+\boldsymbol{B}\boldsymbol{Z}&\boldsymbol{A}\boldsymbol{Y}+\boldsymbol{B}\boldsymbol{W}\\\boldsymbol{C}\boldsymbol{X}+\boldsymbol{D}\boldsymbol{Z}&\boldsymbol{C}\boldsymbol{Y}+\boldsymbol{D}\boldsymbol{W}\end{bmatrix},$$

要可乘、可加．注意顺序不要错，矩阵无交换律；分块相乘后，左边的矩阵仍在左边，右边的矩阵仍在右边．

若 $\boldsymbol{A},\boldsymbol{B}$ 分别为 $m,n$ 阶方阵，则分块对角矩阵的幂为

$$\begin{bmatrix}\boldsymbol{A}&\boldsymbol{O}\\\boldsymbol{O}&\boldsymbol{B}\end{bmatrix}^n=\begin{bmatrix}\boldsymbol{A}^n&\boldsymbol{O}\\\boldsymbol{O}&\boldsymbol{B}^n\end{bmatrix}.$$

**例 2.1** 设 $\boldsymbol{\alpha}=[a_1,a_2,a_3]^{\mathrm{T}}$，$\boldsymbol{\beta}=[b_1,b_2,b_3]^{\mathrm{T}}$，$\boldsymbol{A}=\boldsymbol{\alpha}\boldsymbol{\beta}^{\mathrm{T}}$，则 $\boldsymbol{A}^n=\underline{\hspace{2cm}}$．

**解** 应填 $\left(\sum\limits_{i=1}^3 a_ib_i\right)^{n-1}\boldsymbol{A}$．

$$\begin{aligned}
\boldsymbol{A}^n&=(\boldsymbol{\alpha}\boldsymbol{\beta}^{\mathrm{T}})(\boldsymbol{\alpha}\boldsymbol{\beta}^{\mathrm{T}})\cdots(\boldsymbol{\alpha}\boldsymbol{\beta}^{\mathrm{T}})
=\boldsymbol{\alpha}(\boldsymbol{\beta}^{\mathrm{T}}\boldsymbol{\alpha})(\boldsymbol{\beta}^{\mathrm{T}}\boldsymbol{\alpha})\cdots(\boldsymbol{\beta}^{\mathrm{T}}\boldsymbol{\alpha})\boldsymbol{\beta}^{\mathrm{T}}\\
&=(\boldsymbol{\beta}^{\mathrm{T}}\boldsymbol{\alpha})^{n-1}\boldsymbol{\alpha}\boldsymbol{\beta}^{\mathrm{T}}
=(\boldsymbol{\beta}^{\mathrm{T}}\boldsymbol{\alpha})^{n-1}\boldsymbol{A}\\
&=\left(\sum_{i=1}^3 a_ib_i\right)^{n-1}\boldsymbol{A}.
\end{aligned}$$

> **注**（1）矩阵乘法没有交换律，但结合律、分配律是成立的，要充分运用．利用结合律是本题简化运算的关键，因 $\boldsymbol{\beta}^{\mathrm{T}}\boldsymbol{\alpha}$ 是数（1 阶矩阵），故可提到前面．
>
> （2）本题显然具有代表性．
>
> 若 $\boldsymbol{\alpha}=[1,2,3]^{\mathrm{T}}$，$\boldsymbol{\beta}=\left[1,\dfrac12,\dfrac13\right]^{\mathrm{T}}$，则
>
> $$(\boldsymbol{\alpha}\boldsymbol{\beta}^{\mathrm{T}})^n=(\boldsymbol{\beta}^{\mathrm{T}}\boldsymbol{\alpha})^{n-1}\boldsymbol{\alpha}\boldsymbol{\beta}^{\mathrm{T}}=3^{n-1}\begin{bmatrix}1&\frac12&\frac13\\2&1&\frac23\\3&\frac32&1\end{bmatrix}.$$
>
> 若 $\boldsymbol{\alpha}=\boldsymbol{\beta}=[a_1,a_2,a_3]^{\mathrm{T}}$，则
>
> $$(\boldsymbol{\alpha}\boldsymbol{\alpha}^{\mathrm{T}})^n=(\boldsymbol{\alpha}^{\mathrm{T}}\boldsymbol{\alpha})^{n-1}\boldsymbol{\alpha}\boldsymbol{\alpha}^{\mathrm{T}}=\left(\sum_{i=1}^3 a_i^2\right)^{n-1}\boldsymbol{\alpha}\boldsymbol{\alpha}^{\mathrm{T}}.$$
>
> （3）$r(\boldsymbol{A})=r\begin{bmatrix}a_1b_1&a_1b_2&a_1b_3\\a_2b_1&a_2b_2&a_2b_3\\a_3b_1&a_3b_2&a_3b_3\end{bmatrix}=1$，行向量（或列向量）成比例，列向量与 $\boldsymbol{\alpha}=[a_1,a_2,a_3]^{\mathrm{T}}$ 成比例，比例系数为 $b_1,b_2,b_3$，提出比例系数，有
>
> $$\boldsymbol{A}=\begin{bmatrix}a_1b_1&a_1b_2&a_1b_3\\a_2b_1&a_2b_2&a_2b_3\\a_3b_1&a_3b_2&a_3b_3\end{bmatrix}=\begin{bmatrix}a_1\\a_2\\a_3\end{bmatrix}[b_1,b_2,b_3].$$
>
> （也叫矩阵 $\boldsymbol{A}$ 的满秩分解．）上式从右到左是作乘法，从左到右是将 $\boldsymbol{A}$ 分解．当 $r(\boldsymbol{A})=1$ 时，都可作这种分解．以后可以看到，众多题目用到这种分解方法，考生需牢记．
>
> （秩为 1 的方阵，几何意义是 3 维空间的某条直线，非常重要．）
>
> **例 2.1~例 2.3，求 $\boldsymbol{A}^n$ 的基本功：**
>
> ① $\boldsymbol{A}$ 是方阵，$r(\boldsymbol{A})=1\Rightarrow\boldsymbol{A}^n=[\operatorname{tr}(\boldsymbol{A})]^{n-1}\boldsymbol{A}$；
>
> ② 试算 $\boldsymbol{A}^2,\boldsymbol{A}^3$ 等，归纳出结果；
>
> ③ $\boldsymbol{A}^n=(\boldsymbol{B}+\boldsymbol{C})^n$，且满足 $\boldsymbol{B}\boldsymbol{C}=\boldsymbol{C}\boldsymbol{B}$，用二项展开式．

**例 2.2** 设 $\boldsymbol{A}=\begin{bmatrix}1&-1&-1&-1\\-1&1&-1&-1\\-1&-1&1&-1\\-1&-1&-1&1\end{bmatrix}$，则 $\boldsymbol{A}^9=\underline{\hspace{2cm}}$．

**分析** 计算 $\boldsymbol{A}^2$ 或 $\boldsymbol{A}^3$ 等寻找规律．

如对于 2 阶矩阵 $\begin{bmatrix}0&-1\\1&0\end{bmatrix}$，把它作用在向量 $\begin{bmatrix}1\\1\end{bmatrix}$ 上可得

$$\begin{bmatrix}0&-1\\1&0\end{bmatrix}\begin{bmatrix}1\\1\end{bmatrix}=\begin{bmatrix}-1\\1\end{bmatrix},\quad
\begin{bmatrix}0&-1\\1&0\end{bmatrix}\begin{bmatrix}1\\-1\end{bmatrix}=\begin{bmatrix}1\\1\end{bmatrix},$$

即向量 $\begin{bmatrix}1\\1\end{bmatrix}$ 经过变换 $\begin{bmatrix}0&-1\\1&0\end{bmatrix}$ 后旋转了 $90^\circ$，那么 $\begin{bmatrix}0&-1\\1&0\end{bmatrix}^4$ 的效果相当于旋转了 4 次 $90^\circ$，又回到原来的位置，所以 $\begin{bmatrix}0&-1\\1&0\end{bmatrix}^4=\begin{bmatrix}1&0\\0&1\end{bmatrix}$．

**解** 应填 $256\boldsymbol{A}$．因为

$$\boldsymbol{A}^2=\boldsymbol{A}\boldsymbol{A}=\begin{bmatrix}1&-1&-1&-1\\-1&1&-1&-1\\-1&-1&1&-1\\-1&-1&-1&1\end{bmatrix}\begin{bmatrix}1&-1&-1&-1\\-1&1&-1&-1\\-1&-1&1&-1\\-1&-1&-1&1\end{bmatrix}
=\begin{bmatrix}4&0&0&0\\0&4&0&0\\0&0&4&0\\0&0&0&4\end{bmatrix}=4\boldsymbol{E},$$

故有 $\boldsymbol{A}^9=(\boldsymbol{A}^2)^4\boldsymbol{A}=4^4\boldsymbol{A}=256\boldsymbol{A}$．

**例 2.3** 已知 $\boldsymbol{A}=\begin{bmatrix}1&1&0\\0&1&1\\0&0&1\end{bmatrix}$，求 $\boldsymbol{A}^n$．

**分析** 通过计算 $\boldsymbol{A}^2$ 或 $\boldsymbol{A}^3$ 发现没有规律，但我们发现 $\begin{bmatrix}1&1&0\\0&1&1\\0&0&1\end{bmatrix}$ 可以拆成 $\begin{bmatrix}1&0&0\\0&1&0\\0&0&1\end{bmatrix}+\begin{bmatrix}0&1&0\\0&0&1\\0&0&0\end{bmatrix}$，对这两个简单的矩阵，再利用二项式展开式求 $\boldsymbol{A}^n$．

**解**

$$\boldsymbol{A}=\begin{bmatrix}1&1&0\\0&1&1\\0&0&1\end{bmatrix}=\begin{bmatrix}1&0&0\\0&1&0\\0&0&1\end{bmatrix}+\begin{bmatrix}0&1&0\\0&0&1\\0&0&0\end{bmatrix}=\boldsymbol{E}+\boldsymbol{B},$$

（$\boldsymbol{A}^n=(\boldsymbol{B}+\boldsymbol{C})^n$，当 $\boldsymbol{C}=k\boldsymbol{E}$ 时，$\boldsymbol{B}\boldsymbol{C}=\boldsymbol{C}\boldsymbol{B}$，是可交换的．）

则

$$\boldsymbol{A}^n=(\boldsymbol{E}+\boldsymbol{B})^n=\boldsymbol{E}^n+n\boldsymbol{E}^{n-1}\boldsymbol{B}+\frac{n(n-1)}{2!}\boldsymbol{E}^{n-2}\boldsymbol{B}^2+\frac{n(n-1)(n-2)}{3!}\boldsymbol{E}^{n-3}\boldsymbol{B}^3+\cdots+\boldsymbol{B}^n,$$

因 $\boldsymbol{E}$ 和任何矩阵可交换，故展开式和初等代数中的展开式一样．又因为

$$\boldsymbol{B}=\begin{bmatrix}0&1&0\\0&0&1\\0&0&0\end{bmatrix},\quad
\boldsymbol{B}^2=\begin{bmatrix}0&1&0\\0&0&1\\0&0&0\end{bmatrix}\begin{bmatrix}0&1&0\\0&0&1\\0&0&0\end{bmatrix}=\begin{bmatrix}0&0&1\\0&0&0\\0&0&0\end{bmatrix},$$

$$\boldsymbol{B}^3=\boldsymbol{B}^2\boldsymbol{B}=\begin{bmatrix}0&0&1\\0&0&0\\0&0&0\end{bmatrix}\begin{bmatrix}0&1&0\\0&0&1\\0&0&0\end{bmatrix}=\begin{bmatrix}0&0&0\\0&0&0\\0&0&0\end{bmatrix},$$

故 $\boldsymbol{B}^k=\boldsymbol{O}$，$k\geqslant3$，所以

$$\begin{aligned}
\boldsymbol{A}^n&=\boldsymbol{E}+n\boldsymbol{B}+\frac{n(n-1)}{2}\boldsymbol{B}^2\\
&=\begin{bmatrix}1&0&0\\0&1&0\\0&0&1\end{bmatrix}+\begin{bmatrix}0&n&0\\0&0&n\\0&0&0\end{bmatrix}+\begin{bmatrix}0&0&\frac{n(n-1)}{2}\\0&0&0\\0&0&0\end{bmatrix}\\
&=\begin{bmatrix}1&n&\frac{n(n-1)}{2}\\0&1&n\\0&0&1\end{bmatrix}.
\end{aligned}$$

> **注** 因单位矩阵和任何同阶方阵可交换，故本题将 $\boldsymbol{A}$ 分解成 $\boldsymbol{A}=\boldsymbol{E}+\boldsymbol{B}$，再利用主对角线元素为零的上三角矩阵 $\boldsymbol{B}$，有 $\boldsymbol{B}^n=\boldsymbol{O}(n\geqslant3)$ 的特性，来求解 $\boldsymbol{A}^n$ 是非常方便的．

### 三、矩阵的逆

#### 1. 逆矩阵的定义

（$\boldsymbol{A}_{m\times n}$ 可以作加法、减法、乘法，此时 $m$ 不一定等于 $n$，但涉及逆矩阵时，必须满足矩阵 $\boldsymbol{A}$ 为方阵，即 $\boldsymbol{A}_{n\times n}$．）

（1）$\boldsymbol{A}$，$\boldsymbol{B}$ 是 $n$ 阶方阵，$\boldsymbol{E}$ 是 $n$ 阶单位矩阵，若 $\boldsymbol{A}\boldsymbol{B}=\boldsymbol{B}\boldsymbol{A}=\boldsymbol{E}$，则称 $\boldsymbol{A}$ 是可逆矩阵，并称 $\boldsymbol{B}$ 是 $\boldsymbol{A}$ 的逆矩阵，且逆矩阵是唯一的，记作 $\boldsymbol{A}^{-1}$．

（$\boldsymbol{A}^{-1}=\boldsymbol{B}$，$\boldsymbol{B}^{-1}=\boldsymbol{A}$．）

（2）$\boldsymbol{A}$ 可逆的充分必要条件是 $|\boldsymbol{A}|\neq0$．

（$|\boldsymbol{A}|\neq0$，则 $\boldsymbol{A}$ 可逆 $\Rightarrow\boldsymbol{A}^{-1}\boldsymbol{A}=\boldsymbol{E}$，$\boldsymbol{A}\boldsymbol{A}^{-1}=\boldsymbol{E}$．）

#### 2. 逆矩阵的性质与重要公式

设 $\boldsymbol{A}$，$\boldsymbol{B}$ 是同阶可逆方阵，则

（1）$(\boldsymbol{A}^{-1})^{-1}=\boldsymbol{A}$．

（同记：$(\boldsymbol{A}^{\mathrm{T}})^{\mathrm{T}}=\boldsymbol{A}$，$(\boldsymbol{A}^{-1})^{-1}=\boldsymbol{A}$，$\bigl||\boldsymbol{A}|\bigr|=|\boldsymbol{A}|$．）

（2）若 $k\neq0$，则 $(k\boldsymbol{A})^{-1}=\dfrac{1}{k}\boldsymbol{A}^{-1}$．

（同记：$(k\boldsymbol{A})^{\mathrm{T}}=k\boldsymbol{A}^{\mathrm{T}}$，$(k\boldsymbol{A})^{-1}=\dfrac{1}{k}\boldsymbol{A}^{-1}$，$k\neq0$，$|k\boldsymbol{A}|=k^n|\boldsymbol{A}|$．）

（3）$\boldsymbol{A}\boldsymbol{B}$ 也可逆，且 $(\boldsymbol{A}\boldsymbol{B})^{-1}=\boldsymbol{B}^{-1}\boldsymbol{A}^{-1}$．

（4）$\boldsymbol{A}^{\mathrm{T}}$ 也可逆，且 $(\boldsymbol{A}^{\mathrm{T}})^{-1}=(\boldsymbol{A}^{-1})^{\mathrm{T}}$．

（“穿脱”原则：$(\boldsymbol{A}\boldsymbol{B})^{\mathrm{T}}=\boldsymbol{B}^{\mathrm{T}}\boldsymbol{A}^{\mathrm{T}}$，$(\boldsymbol{A}\boldsymbol{B})^{-1}=\boldsymbol{B}^{-1}\boldsymbol{A}^{-1}$，$|\boldsymbol{A}\boldsymbol{B}|=|\boldsymbol{A}||\boldsymbol{B}|=|\boldsymbol{B}||\boldsymbol{A}|$．）

（5）$|\boldsymbol{A}^{-1}|=|\boldsymbol{A}|^{-1}=\dfrac{1}{|\boldsymbol{A}|}$．

（$\boldsymbol{A}^{\mathrm{T}}\cdot\square=\boldsymbol{E}$，因 $(\boldsymbol{A}^{-1})^{\mathrm{T}}\cdot\boldsymbol{A}^{\mathrm{T}}=\boldsymbol{E}$，故 $(\boldsymbol{A}^{\mathrm{T}})^{-1}=(\boldsymbol{A}^{-1})^{\mathrm{T}}$．）

> **注** $\boldsymbol{A}+\boldsymbol{B}$ 不一定可逆，且 $(\boldsymbol{A}+\boldsymbol{B})^{-1}\neq\boldsymbol{A}^{-1}+\boldsymbol{B}^{-1}$．★ $(\boldsymbol{A}+\boldsymbol{B})^{\mathrm{T}}=\boldsymbol{A}^{\mathrm{T}}+\boldsymbol{B}^{\mathrm{T}}$；$|\boldsymbol{A}+\boldsymbol{B}|\neq|\boldsymbol{A}|+|\boldsymbol{B}|$．

#### 3. 用定义法求可逆矩阵的逆矩阵

**方法一** 定义法．依定义进行求解，即求一个矩阵 $\boldsymbol{B}$，使 $\boldsymbol{A}\boldsymbol{B}=\boldsymbol{E}$，则 $\boldsymbol{A}$ 可逆，且 $\boldsymbol{A}^{-1}=\boldsymbol{B}$．

**方法二** 将 $\boldsymbol{A}$ 分解成若干个可逆矩阵的乘积．因两个可逆矩阵的积仍是可逆矩阵，即若 $\boldsymbol{A}=\boldsymbol{B}\boldsymbol{C}$，其中 $\boldsymbol{B},\boldsymbol{C}$ 均可逆，则 $\boldsymbol{A}$ 可逆，且

$$\boldsymbol{A}^{-1}=(\boldsymbol{B}\boldsymbol{C})^{-1}=\boldsymbol{C}^{-1}\boldsymbol{B}^{-1}.$$

（用“穿脱”原则．）

**例 2.4** 设 $\boldsymbol{A},\boldsymbol{B}$ 均是 $n$ 阶矩阵，且 $\boldsymbol{A}\boldsymbol{B}=\boldsymbol{A}+\boldsymbol{B}$，则（　　）．

（A）$\boldsymbol{A}-\boldsymbol{E}$ 为可逆矩阵　　（B）$\boldsymbol{A}+\boldsymbol{E}$ 为可逆矩阵

（C）$\boldsymbol{A}-2\boldsymbol{E}$ 为可逆矩阵　　（D）$\boldsymbol{B}+\boldsymbol{E}$ 为可逆矩阵

**分析** $ab=a+b\Rightarrow ab-a-b=0\Rightarrow a(b-1)-b=0\Rightarrow a(b-1)-(b-1)=1\Rightarrow(a-1)(b-1)=1$．

$\boldsymbol{A}\boldsymbol{B}=\boldsymbol{A}+\boldsymbol{B}\Rightarrow\boldsymbol{A}\boldsymbol{B}-\boldsymbol{A}-\boldsymbol{B}=\boldsymbol{O}\Rightarrow\boldsymbol{A}(\boldsymbol{B}-\boldsymbol{E})-\boldsymbol{B}=\boldsymbol{O}\Rightarrow\boldsymbol{A}(\boldsymbol{B}-\boldsymbol{E})-(\boldsymbol{B}-\boldsymbol{E})=\boldsymbol{E}\Rightarrow(\boldsymbol{A}-\boldsymbol{E})(\boldsymbol{B}-\boldsymbol{E})=\boldsymbol{E}$．

**解** 应选（A）．

因 $\boldsymbol{A}\boldsymbol{B}=\boldsymbol{A}+\boldsymbol{B}$，即

$$\boldsymbol{A}\boldsymbol{B}-\boldsymbol{A}-\boldsymbol{B}=\boldsymbol{O},\quad\boldsymbol{A}\boldsymbol{B}-\boldsymbol{A}-\boldsymbol{B}+\boldsymbol{E}=\boldsymbol{E},$$

$$\boldsymbol{A}(\boldsymbol{B}-\boldsymbol{E})-(\boldsymbol{B}-\boldsymbol{E})=\boldsymbol{E},$$

即

$$(\boldsymbol{A}-\boldsymbol{E})(\boldsymbol{B}-\boldsymbol{E})=\boldsymbol{E},\tag{$*$}$$

故 $\boldsymbol{A}-\boldsymbol{E}$ 可逆，且 $(\boldsymbol{A}-\boldsymbol{E})^{-1}=\boldsymbol{B}-\boldsymbol{E}$，应选（A）．

对于其他选项，可举反例排除．

取 $\boldsymbol{A}=-\boldsymbol{E}$，$\boldsymbol{B}=\dfrac{\boldsymbol{E}}{2}$，则 $\boldsymbol{A}\boldsymbol{B}=\boldsymbol{A}+\boldsymbol{B}$，而 $\boldsymbol{A}+\boldsymbol{E}$ 不是可逆矩阵，故（B）不成立．

取 $\boldsymbol{A}=2\boldsymbol{E}$，$\boldsymbol{B}=2\boldsymbol{E}$，则 $\boldsymbol{A}\boldsymbol{B}=\boldsymbol{A}+\boldsymbol{B}$，而 $\boldsymbol{A}-2\boldsymbol{E}$ 不是可逆矩阵，故（C）不成立．

取 $\boldsymbol{A}=\dfrac{\boldsymbol{E}}{2}$，$\boldsymbol{B}=-\boldsymbol{E}$，则 $\boldsymbol{A}\boldsymbol{B}=\boldsymbol{A}+\boldsymbol{B}$，而 $\boldsymbol{B}+\boldsymbol{E}$ 不是可逆矩阵，故（D）不成立．

> **注**（1）利用定义求逆矩阵，要求将矩阵满足的关系式 $\boldsymbol{A}\boldsymbol{B}=\boldsymbol{A}+\boldsymbol{B}$ 作恒等变形，化成“左端为待求逆的矩阵与另一个矩阵的乘积，右端为单位矩阵”的形式．
>
> （2）把矩阵的和、差关系化成乘积的一种方法是提取公因子，提公因子时，左边的矩阵（如 $\boldsymbol{A}$）往左边提，右边的矩阵（如 $\boldsymbol{B}-\boldsymbol{E}$）往右边提．
>
> （3）本题中（*）式成立已经说明 $\boldsymbol{A}-\boldsymbol{E}$ 可逆，当然也可在（*）式两边取行列式，说明 $|\boldsymbol{A}-\boldsymbol{E}|\neq0$，从而先证 $\boldsymbol{A}-\boldsymbol{E}$ 可逆，再求 $(\boldsymbol{A}-\boldsymbol{E})^{-1}$．

**例 2.5** 设 $\boldsymbol{A},\boldsymbol{B}$ 是同阶可逆方阵，且 $\boldsymbol{A}^{-1}+\boldsymbol{B}^{-1}$ 可逆，证明 $\boldsymbol{A}+\boldsymbol{B}$ 是可逆矩阵，并求 $(\boldsymbol{A}+\boldsymbol{B})^{-1}$．

**分析** $a+b=a(1+a^{-1}b)=a(b^{-1}+a^{-1})b\Rightarrow\boldsymbol{A}+\boldsymbol{B}=\boldsymbol{A}(\boldsymbol{E}+\boldsymbol{A}^{-1}\boldsymbol{B})=\boldsymbol{A}(\boldsymbol{B}^{-1}+\boldsymbol{A}^{-1})\boldsymbol{B}$，而

$$|\boldsymbol{A}+\boldsymbol{B}|=|\boldsymbol{A}||\boldsymbol{B}^{-1}+\boldsymbol{A}^{-1}||\boldsymbol{B}|\neq0\Rightarrow(\boldsymbol{A}+\boldsymbol{B})^{-1}=\boldsymbol{B}^{-1}(\boldsymbol{B}^{-1}+\boldsymbol{A}^{-1})^{-1}\boldsymbol{A}^{-1}.$$

**证** 因 $\boldsymbol{A},\boldsymbol{B}$ 是可逆矩阵，故

$$\boldsymbol{A}+\boldsymbol{B}=\boldsymbol{A}(\boldsymbol{E}+\boldsymbol{A}^{-1}\boldsymbol{B})=\boldsymbol{A}(\boldsymbol{B}^{-1}+\boldsymbol{A}^{-1})\boldsymbol{B}.$$

又因 $\boldsymbol{A}$，$\boldsymbol{A}^{-1}+\boldsymbol{B}^{-1}$，$\boldsymbol{B}$ 可逆，故 $\boldsymbol{A}+\boldsymbol{B}$ 可逆，且

$$(\boldsymbol{A}+\boldsymbol{B})^{-1}=\bigl[\boldsymbol{A}(\boldsymbol{B}^{-1}+\boldsymbol{A}^{-1})\boldsymbol{B}\bigr]^{-1}=\boldsymbol{B}^{-1}(\boldsymbol{A}^{-1}+\boldsymbol{B}^{-1})^{-1}\boldsymbol{A}^{-1}.$$

> **注**（1）要证 $\boldsymbol{A}+\boldsymbol{B}$ 可逆，并求 $(\boldsymbol{A}+\boldsymbol{B})^{-1}$，应设法将 $\boldsymbol{A}+\boldsymbol{B}$ 化成已知可逆矩阵 $\boldsymbol{A},\boldsymbol{B},\boldsymbol{A}^{-1}+\boldsymbol{B}^{-1}$ 的乘积．这里表面上 $\boldsymbol{A}+\boldsymbol{B}$ 没有公因子，但由于 $\boldsymbol{A}$ 可逆，故有
>
> $$\boldsymbol{A}+\boldsymbol{B}=\boldsymbol{A}+\boldsymbol{E}\boldsymbol{B}=\boldsymbol{A}+\boldsymbol{A}\boldsymbol{A}^{-1}\boldsymbol{B}=\boldsymbol{A}(\boldsymbol{E}+\boldsymbol{A}^{-1}\boldsymbol{B}).$$
>
> 同理，$\boldsymbol{B}$ 可逆，有
>
> $$\boldsymbol{A}(\boldsymbol{E}+\boldsymbol{A}^{-1}\boldsymbol{B})=\boldsymbol{A}(\boldsymbol{B}^{-1}\boldsymbol{B}+\boldsymbol{A}^{-1}\boldsymbol{B})=\boldsymbol{A}(\boldsymbol{B}^{-1}+\boldsymbol{A}^{-1})\boldsymbol{B},$$
>
> 从而将 $\boldsymbol{A}+\boldsymbol{B}$ 化成了已知可逆矩阵的乘积．提公因子是和、差化积的一个好办法．
>
> （2）由 $\boldsymbol{A},\boldsymbol{B}$ 均可逆，并不能得出 $\boldsymbol{A}+\boldsymbol{B}$ 可逆，在增加条件 $\boldsymbol{A}^{-1}+\boldsymbol{B}^{-1}$ 可逆时，才能保证 $\boldsymbol{A}+\boldsymbol{B}$ 可逆．

### 四、伴随矩阵

#### 1. 伴随矩阵的定义

将行列式 $|\boldsymbol{A}|$ 的 $n^2$ 个元素的代数余子式按如下形式排成的矩阵称为 $\boldsymbol{A}$ 的伴随矩阵，记作 $\boldsymbol{A}^*$，即

$$\boldsymbol{A}^*=\begin{bmatrix}A_{11}&A_{21}&\cdots&A_{n1}\\A_{12}&A_{22}&\cdots&A_{n2}\\\vdots&\vdots&&\vdots\\A_{1n}&A_{2n}&\cdots&A_{nn}\end{bmatrix},$$

且有

$$\boldsymbol{A}\boldsymbol{A}^*=\boldsymbol{A}^*\boldsymbol{A}=|\boldsymbol{A}|\boldsymbol{E}.$$

（注意下标：（1）$A_{ij}=(-1)^{i+j}M_{ij}$，$M_{ij}$ 是去掉 $i$ 行 $j$ 列的行列式；（2）注意 $A_{ij}$ 在 $\boldsymbol{A}^*$ 中的位置：$\boldsymbol{A}$ 的第 $i$ 行元素的代数余子式写在 $\boldsymbol{A}^*$ 的第 $i$ 列上．）

**例 2.6** 已知 $\boldsymbol{A}=\begin{bmatrix}a_{11}&a_{12}\\a_{21}&a_{22}\end{bmatrix}$，$\boldsymbol{A}^*=\begin{bmatrix}A_{11}&A_{21}\\A_{12}&A_{22}\end{bmatrix}$，计算 $\boldsymbol{A}\boldsymbol{A}^*$．

**解** 由行列式展开定理，有

$$\begin{cases}a_{11}A_{11}+a_{12}A_{12}=|\boldsymbol{A}|,\\a_{21}A_{21}+a_{22}A_{22}=|\boldsymbol{A}|,\end{cases}$$

又 $a_{11}A_{21}+a_{12}A_{22}=\begin{vmatrix}a_{11}&a_{12}\\a_{11}&a_{12}\end{vmatrix}=0$，$a_{21}A_{11}+a_{22}A_{12}=\begin{vmatrix}a_{21}&a_{22}\\a_{21}&a_{22}\end{vmatrix}=0$，故

$$\boldsymbol{A}\boldsymbol{A}^*=\begin{bmatrix}|\boldsymbol{A}|&0\\0&|\boldsymbol{A}|\end{bmatrix}=|\boldsymbol{A}|\begin{bmatrix}1&0\\0&1\end{bmatrix}=|\boldsymbol{A}|\boldsymbol{E}.$$

#### 2. 伴随矩阵的性质与重要公式

（1）对任意 $n$ 阶方阵 $\boldsymbol{A}$，都有伴随矩阵 $\boldsymbol{A}^*$，且有公式

$$\boldsymbol{A}\boldsymbol{A}^*=\boldsymbol{A}^*\boldsymbol{A}=|\boldsymbol{A}|\boldsymbol{E},\quad |\boldsymbol{A}^*|=|\boldsymbol{A}|^{n-1}.$$

（可交换的公式：$\boldsymbol{A}\cdot k\boldsymbol{E}=k\boldsymbol{E}\cdot\boldsymbol{A}$，$\boldsymbol{A}\boldsymbol{A}^{-1}=\boldsymbol{A}^{-1}\boldsymbol{A}=\boldsymbol{E}$，$\boldsymbol{A}\boldsymbol{A}^*=\boldsymbol{A}^*\boldsymbol{A}=|\boldsymbol{A}|\boldsymbol{E}$．）

当 $|\boldsymbol{A}|\neq0$ 时，有（$\boldsymbol{A}$ 可逆）

（$\boldsymbol{A}\boldsymbol{A}^*=|\boldsymbol{A}|\boldsymbol{E}\Rightarrow|\boldsymbol{A}||\boldsymbol{A}^*|=||\boldsymbol{A}|\boldsymbol{E}|=|\boldsymbol{A}|^n\Rightarrow|\boldsymbol{A}^*|=|\boldsymbol{A}|^{n-1}$．）

$$\boldsymbol{A}^*=|\boldsymbol{A}|\boldsymbol{A}^{-1},\quad \boldsymbol{A}^{-1}=\frac{1}{|\boldsymbol{A}|}\boldsymbol{A}^*,\quad \boldsymbol{A}=\frac{1}{|\boldsymbol{A}|}\boldsymbol{A}^*\cdot|\boldsymbol{A}|=|\boldsymbol{A}|(\boldsymbol{A}^*)^{-1};$$

（当 $\boldsymbol{A}$ 可逆时，$\boldsymbol{A}^*$ 与 $\boldsymbol{A}^{-1}$ 只差了非零的倍数．）

推导：

$$\boldsymbol{A}\boldsymbol{A}^*=\boldsymbol{A}^*\boldsymbol{A}\Rightarrow\boldsymbol{A}^{-1}\boldsymbol{A}\boldsymbol{A}^*=\boldsymbol{A}^{-1}\boldsymbol{A}^*\boldsymbol{A}\Rightarrow\boldsymbol{E}\boldsymbol{A}^*=|\boldsymbol{A}|\boldsymbol{E}\boldsymbol{A}^{-1}\Rightarrow\boldsymbol{A}^*=|\boldsymbol{A}|\boldsymbol{A}^{-1};$$

$$\boldsymbol{A}\boldsymbol{A}^*=|\boldsymbol{A}|\boldsymbol{E}\Rightarrow\boldsymbol{A}\boldsymbol{A}^*=|\boldsymbol{A}|\boldsymbol{E}\boldsymbol{A}^{-1}\Rightarrow\boldsymbol{A}\boldsymbol{A}^*=|\boldsymbol{A}|\boldsymbol{E}\boldsymbol{A}^{-1}\Rightarrow\boldsymbol{A}^*=|\boldsymbol{A}|\boldsymbol{A}^{-1}.$$

另有

$$(k\boldsymbol{A})(k\boldsymbol{A})^*=|k\boldsymbol{A}|\boldsymbol{E};\qquad \boldsymbol{A}^{\mathrm{T}}(\boldsymbol{A}^{\mathrm{T}})^*=|\boldsymbol{A}^{\mathrm{T}}|\boldsymbol{E};\qquad \boldsymbol{A}^{-1}(\boldsymbol{A}^{-1})^*=|\boldsymbol{A}^{-1}|\boldsymbol{E};\qquad \boldsymbol{A}^*(\boldsymbol{A}^*)^*=|\boldsymbol{A}^*|\boldsymbol{E}.$$

（$(k\boldsymbol{A})^*=k^{n-1}\boldsymbol{A}^*$，$(k\boldsymbol{A})^{\mathrm{T}}=k\boldsymbol{A}^{\mathrm{T}}$，$(k\boldsymbol{A})^{-1}=\dfrac1k\boldsymbol{A}^{-1}$，$(k\boldsymbol{A})^*=k^{n-1}\boldsymbol{A}^*$．）

（2）$(\boldsymbol{A}^{\mathrm{T}})^*=(\boldsymbol{A}^*)^{\mathrm{T}}$，$(\boldsymbol{A}^{-1})^*=(\boldsymbol{A}^*)^{-1}$，$(\boldsymbol{A}\boldsymbol{B})^*=\boldsymbol{B}^*\boldsymbol{A}^*$，$(\boldsymbol{A}^*)^*=|\boldsymbol{A}|^{n-2}\boldsymbol{A}$．

（当且仅当 $n=2$ 时，有 $(\boldsymbol{A}^*)^*=\boldsymbol{A}$．）

推导旁记：

$$\begin{cases}\boldsymbol{A}^{\mathrm{T}}(\boldsymbol{A}^{\mathrm{T}})^*=|\boldsymbol{A}^{\mathrm{T}}|\boldsymbol{E},\\(\boldsymbol{A}^{\mathrm{T}})^{-1}\boldsymbol{A}^{\mathrm{T}}(\boldsymbol{A}^{\mathrm{T}})^*=(\boldsymbol{A}^{\mathrm{T}})^{-1}|\boldsymbol{A}^{\mathrm{T}}|,\\(\boldsymbol{A}^{\mathrm{T}})^*=\bigl(|\boldsymbol{A}|\cdot\boldsymbol{A}^{-1}\bigr)^{\mathrm{T}}=(\boldsymbol{A}^*)^{\mathrm{T}},\end{cases}\qquad
\begin{cases}|\boldsymbol{A}\boldsymbol{B}|=|\boldsymbol{A}||\boldsymbol{B}|,\\(\boldsymbol{A}\boldsymbol{B})^{\mathrm{T}}=\boldsymbol{B}^{\mathrm{T}}\boldsymbol{A}^{\mathrm{T}},\\(\boldsymbol{A}\boldsymbol{B})^{-1}=\boldsymbol{B}^{-1}\boldsymbol{A}^{-1},\\(\boldsymbol{A}\boldsymbol{B})^*=\boldsymbol{B}^*\boldsymbol{A}^*,\end{cases}$$

$$\begin{cases}||\boldsymbol{A}||=|\boldsymbol{A}|,\\(\boldsymbol{A}^{\mathrm{T}})^{\mathrm{T}}=\boldsymbol{A},\\(\boldsymbol{A}^{-1})^{-1}=\boldsymbol{A},\\(\boldsymbol{A}^*)^*=|\boldsymbol{A}|^{n-2}\boldsymbol{A},\end{cases}\qquad
\begin{cases}|\boldsymbol{A}^{-1}|=|\boldsymbol{A}|^{-1},\\(\boldsymbol{A}^{-1})^{\mathrm{T}}=(\boldsymbol{A}^{\mathrm{T}})^{-1},\\(|\boldsymbol{A}|)^{\mathrm{T}}=|\boldsymbol{A}|,\\(\boldsymbol{A}^*)^{\mathrm{T}}=(\boldsymbol{A}^{\mathrm{T}})^*,\\(\boldsymbol{A}^{-1})^*=(\boldsymbol{A}^*)^{-1},\\|\boldsymbol{A}^*|=|\boldsymbol{A}|^{n-1}.\end{cases}$$

> **注** $(\boldsymbol{A}+\boldsymbol{B})^*\neq\boldsymbol{A}^*+\boldsymbol{B}^*$，$|\boldsymbol{A}+\boldsymbol{B}|\neq|\boldsymbol{A}|+|\boldsymbol{B}|$，$(\boldsymbol{A}+\boldsymbol{B})^{-1}\neq\boldsymbol{A}^{-1}+\boldsymbol{B}^{-1}$，$(\boldsymbol{A}+\boldsymbol{B})^{\mathrm{T}}=\boldsymbol{A}^{\mathrm{T}}+\boldsymbol{B}^{\mathrm{T}}$．

#### 3. 用伴随矩阵求可逆矩阵的逆矩阵

步骤：① 判断 $|\boldsymbol{A}|$ 是否为 0；② 写出 $\boldsymbol{A}^*$；

③ $\boldsymbol{A}^{-1}=\dfrac{1}{|\boldsymbol{A}|}\boldsymbol{A}^*=\dfrac{1}{|\boldsymbol{A}|}\begin{bmatrix}A_{11}&A_{21}&\cdots&A_{n1}\\A_{12}&A_{22}&\cdots&A_{n2}\\\vdots&\vdots&&\vdots\\A_{1n}&A_{2n}&\cdots&A_{nn}\end{bmatrix}$．

注意 $A_{ij}$ 的位置及正、负号．

**例 2.7** 已知 $\boldsymbol{A}=\begin{bmatrix}a&b\\c&d\end{bmatrix}$，写出 $\boldsymbol{A}$ 可逆的一个充要条件，当 $\boldsymbol{A}$ 可逆时，求 $\boldsymbol{A}^{-1}$．（即 $|\boldsymbol{A}|\neq0$）

**分析** 利用 $\boldsymbol{A}$ 可逆 $\Leftrightarrow|\boldsymbol{A}|\neq0$ 解题即可．

**解** $\boldsymbol{A}$ 可逆 $\Leftrightarrow|\boldsymbol{A}|=\begin{vmatrix}a&b\\c&d\end{vmatrix}=ad-bc\neq0$，且当 $ad-bc\neq0$ 时，

$$\boldsymbol{A}^{-1}=\frac{1}{|\boldsymbol{A}|}\boldsymbol{A}^*=\frac{1}{ad-bc}\begin{bmatrix}d&-b\\-c&a\end{bmatrix}.$$

（$A_{11}=(-1)^{1+1}|d|=d$，$A_{12}=(-1)^{1+2}|c|=-c$，$A_{21}=(-1)^{2+1}|b|=-b$，$A_{22}=(-1)^{2+2}|a|=a$．）

> **注** 利用公式 $\boldsymbol{A}^{-1}=\dfrac{1}{|\boldsymbol{A}|}\boldsymbol{A}^*$ 求 $\boldsymbol{A}^{-1}$ 时，应注意：
>
> （1）不要忘记 $\boldsymbol{A}^*$ 要除以 $|\boldsymbol{A}|$；
>
> （2）$\boldsymbol{A}^*$ 的元素是 $|\boldsymbol{A}|$ 中元素的代数余子式，注意正、负号；
>
> （3）$A_{ij}$ 位于矩阵 $\boldsymbol{A}^*$ 中相对于矩阵 $\boldsymbol{A}$ 的元素 $a_{ij}$ 的位置上．
>
> 对于 2 阶矩阵求 $\boldsymbol{A}^*$，只需将 $a_{11}$，$a_{22}$ 互换，$a_{12}$，$a_{21}$ 上添加负号（主对调，副变号），所以对于 2 阶矩阵，有 $(\boldsymbol{A}^*)^*=\boldsymbol{A}$．

**例 2.8** 求矩阵 $\boldsymbol{A}=\begin{bmatrix}1&0&1\\2&1&0\\-3&2&-5\end{bmatrix}$ 的逆矩阵．

**分析** 利用公式 $\boldsymbol{A}^{-1}=\dfrac{1}{|\boldsymbol{A}|}\boldsymbol{A}^*$ 解题即可．

**解** 由 $|\boldsymbol{A}|=\begin{vmatrix}1&0&1\\2&1&0\\-3&2&-5\end{vmatrix}=2\neq0$，知 $\boldsymbol{A}$ 可逆．

（伴随法求逆矩阵的关键：求 $\boldsymbol{A}^*$．）

$$A_{11}=\begin{vmatrix}1&0\\2&-5\end{vmatrix}=-5,\quad A_{12}=-\begin{vmatrix}2&0\\-3&-5\end{vmatrix}=10,\quad A_{13}=\begin{vmatrix}2&1\\-3&2\end{vmatrix}=7,$$

$$A_{21}=-\begin{vmatrix}0&1\\2&-5\end{vmatrix}=2,\quad A_{22}=\begin{vmatrix}1&1\\-3&-5\end{vmatrix}=-2,\quad A_{23}=-\begin{vmatrix}1&0\\-3&2\end{vmatrix}=-2,$$

$$A_{31}=\begin{vmatrix}0&1\\1&0\end{vmatrix}=-1,\quad A_{32}=-\begin{vmatrix}1&1\\2&0\end{vmatrix}=2,\quad A_{33}=\begin{vmatrix}1&0\\2&1\end{vmatrix}=1,$$

因此

$$\boldsymbol{A}^{-1}=\frac{1}{|\boldsymbol{A}|}\boldsymbol{A}^*=\frac12\begin{bmatrix}-5&2&-1\\10&-2&2\\7&-2&1\end{bmatrix}
=\begin{bmatrix}-\dfrac52&1&-\dfrac12\\5&-1&1\\\dfrac72&-1&\dfrac12\end{bmatrix}.$$

#### 4. 求伴随矩阵的方法

**方法一** 用定义．先求 $A_{ij}$，再拼成 $\boldsymbol{A}^*$．

**方法二** 用公式．若 $\boldsymbol{A}$ 可逆，则 $\boldsymbol{A}^*=|\boldsymbol{A}|\boldsymbol{A}^{-1}$．

（$(\boldsymbol{A}^*)^{-1}=\bigl(|\boldsymbol{A}|\boldsymbol{A}^{-1}\bigr)^{-1}=\dfrac{1}{|\boldsymbol{A}|}\boldsymbol{A}$．）

**例 2.9** 设 $\boldsymbol{A}=\begin{bmatrix}1&2&0\\2&2&0\\3&4&5\end{bmatrix}$，$\boldsymbol{A}^*$ 是 $\boldsymbol{A}$ 的伴随矩阵，则 $(\boldsymbol{A}^*)^{-1}=\underline{\hspace{2cm}}$．

**分析** 利用公式 $\boldsymbol{A}\boldsymbol{A}^*=|\boldsymbol{A}|\boldsymbol{E}$．当 $|\boldsymbol{A}|\neq0$ 时，有 $\dfrac{\boldsymbol{A}}{|\boldsymbol{A}|}\boldsymbol{A}^*=\boldsymbol{E}$，故 $(\boldsymbol{A}^*)^{-1}=\dfrac{\boldsymbol{A}}{|\boldsymbol{A}|}$，这样不需要先求出 $\boldsymbol{A}^*$，再求 $(\boldsymbol{A}^*)^{-1}$．

**解** 应填 $-\dfrac{1}{10}\begin{bmatrix}1&2&0\\2&2&0\\3&4&5\end{bmatrix}$．

$$|\boldsymbol{A}|=\begin{vmatrix}1&2&0\\2&2&0\\3&4&5\end{vmatrix}=-10\neq0,$$

由公式 $\boldsymbol{A}\boldsymbol{A}^*=|\boldsymbol{A}|\boldsymbol{E}$，得 $\dfrac{\boldsymbol{A}}{|\boldsymbol{A}|}\boldsymbol{A}^*=\boldsymbol{E}$，故 $\boldsymbol{A}^*$ 可逆，且 $(\boldsymbol{A}^*)^{-1}=\dfrac{\boldsymbol{A}}{|\boldsymbol{A}|}=-\dfrac{1}{10}\begin{bmatrix}1&2&0\\2&2&0\\3&4&5\end{bmatrix}$．

**例 2.10** 设 $\boldsymbol{A},\boldsymbol{B}$ 均为 2 阶方阵，$\boldsymbol{A}^*,\boldsymbol{B}^*$ 分别为 $\boldsymbol{A},\boldsymbol{B}$ 的伴随矩阵，若 $|\boldsymbol{A}|=2$，$|\boldsymbol{B}|=3$，则分块矩阵 $\begin{bmatrix}\boldsymbol{O}&\boldsymbol{A}\\\boldsymbol{B}&\boldsymbol{O}\end{bmatrix}$ 的伴随矩阵为（　　）．

（A）$\begin{bmatrix}\boldsymbol{O}&3\boldsymbol{B}^*\\2\boldsymbol{A}^*&\boldsymbol{O}\end{bmatrix}$　　（B）$\begin{bmatrix}\boldsymbol{O}&2\boldsymbol{B}^*\\3\boldsymbol{A}^*&\boldsymbol{O}\end{bmatrix}$

（C）$\begin{bmatrix}\boldsymbol{O}&3\boldsymbol{A}^*\\2\boldsymbol{B}^*&\boldsymbol{O}\end{bmatrix}$　　（D）$\begin{bmatrix}\boldsymbol{O}&2\boldsymbol{A}^*\\3\boldsymbol{B}^*&\boldsymbol{O}\end{bmatrix}$

**分析** 令 $\boldsymbol{C}=\begin{bmatrix}\boldsymbol{O}&\boldsymbol{A}\\\boldsymbol{B}&\boldsymbol{O}\end{bmatrix}$，设 $\boldsymbol{C}^{-1}=\begin{bmatrix}\boldsymbol{X}_1&\boldsymbol{X}_2\\\boldsymbol{X}_3&\boldsymbol{X}_4\end{bmatrix}$，则 $\boldsymbol{C}^*=|\boldsymbol{C}|\boldsymbol{C}^{-1}$．

① $|\boldsymbol{C}|=(-1)^{2\times2}|\boldsymbol{A}||\boldsymbol{B}|$；

② 由 $\begin{bmatrix}\boldsymbol{O}&\boldsymbol{A}\\\boldsymbol{B}&\boldsymbol{O}\end{bmatrix}\begin{bmatrix}\boldsymbol{X}_1&\boldsymbol{X}_2\\\boldsymbol{X}_3&\boldsymbol{X}_4\end{bmatrix}=\begin{bmatrix}\boldsymbol{E}&\boldsymbol{O}\\\boldsymbol{O}&\boldsymbol{E}\end{bmatrix}$，得 $\begin{cases}\boldsymbol{A}\boldsymbol{X}_3=\boldsymbol{E},\\\boldsymbol{B}\boldsymbol{X}_1=\boldsymbol{O},\\\boldsymbol{A}\boldsymbol{X}_4=\boldsymbol{O},\\\boldsymbol{B}\boldsymbol{X}_2=\boldsymbol{E},\end{cases}$ 则 $\begin{cases}\boldsymbol{X}_1=\boldsymbol{O},\\\boldsymbol{X}_2=\boldsymbol{B}^{-1},\\\boldsymbol{X}_3=\boldsymbol{A}^{-1},\\\boldsymbol{X}_4=\boldsymbol{O},\end{cases}$ 故 $\boldsymbol{C}^{-1}=\begin{bmatrix}\boldsymbol{O}&\boldsymbol{B}^{-1}\\\boldsymbol{A}^{-1}&\boldsymbol{O}\end{bmatrix}$．

**解** 应选（B）．

$$\begin{vmatrix}\boldsymbol{O}&\boldsymbol{A}\\\boldsymbol{B}&\boldsymbol{O}\end{vmatrix}=(-1)^{2\times2}|\boldsymbol{A}|\cdot|\boldsymbol{B}|=6,$$

则 $\begin{bmatrix}\boldsymbol{O}&\boldsymbol{A}\\\boldsymbol{B}&\boldsymbol{O}\end{bmatrix}$ 可逆，于是

$$\begin{bmatrix}\boldsymbol{O}&\boldsymbol{A}\\\boldsymbol{B}&\boldsymbol{O}\end{bmatrix}^*=\begin{vmatrix}\boldsymbol{O}&\boldsymbol{A}\\\boldsymbol{B}&\boldsymbol{O}\end{vmatrix}\begin{bmatrix}\boldsymbol{O}&\boldsymbol{A}\\\boldsymbol{B}&\boldsymbol{O}\end{bmatrix}^{-1}=6\begin{bmatrix}\boldsymbol{O}&\boldsymbol{B}^{-1}\\\boldsymbol{A}^{-1}&\boldsymbol{O}\end{bmatrix}=\begin{bmatrix}\boldsymbol{O}&6\boldsymbol{B}^{-1}\\6\boldsymbol{A}^{-1}&\boldsymbol{O}\end{bmatrix}=\begin{bmatrix}\boldsymbol{O}&2\times3\boldsymbol{B}^{-1}\\3\times2\boldsymbol{A}^{-1}&\boldsymbol{O}\end{bmatrix}=\begin{bmatrix}\boldsymbol{O}&2\boldsymbol{B}^*\\3\boldsymbol{A}^*&\boldsymbol{O}\end{bmatrix},$$

选（B）．

（$2\times|\boldsymbol{B}|\boldsymbol{B}^{-1}=2\boldsymbol{B}^*$，$3\times|\boldsymbol{A}|\boldsymbol{A}^{-1}=3\boldsymbol{A}^*$．）

**例 2.11** 设 $\boldsymbol{A},\boldsymbol{B}$ 是 $n$ 阶方阵，$|\boldsymbol{A}|=2$，$|\boldsymbol{B}|=-4$，则 $|2\boldsymbol{B}^*\boldsymbol{A}^{-1}|=\underline{\hspace{2cm}}$．

**解** 应填 $(-8)^{n-1}$．

因 $|k\boldsymbol{A}|=k^n|\boldsymbol{A}|$，$|\boldsymbol{A}\boldsymbol{B}|=|\boldsymbol{A}||\boldsymbol{B}|$，$|\boldsymbol{A}^{-1}|=\dfrac{1}{|\boldsymbol{A}|}$，$|\boldsymbol{B}^*|=|\boldsymbol{B}|^{n-1}$，故

$$|2\boldsymbol{B}^*\boldsymbol{A}^{-1}|=2^n|\boldsymbol{B}^*||\boldsymbol{A}|^{-1}=2^n|\boldsymbol{B}|^{n-1}\cdot\frac{1}{|\boldsymbol{A}|}=(-8)^{n-1}.$$

### 五、初等变换与初等矩阵

（矩阵作用在一个向量或者一个矩阵上，相当于一个对应法则，这个对应法则，在代数学里是怎样提出来的呢？实际上，就像高等数学里学初等函数一样．初等函数是由基本初等函数（如常函数，三角函数，幂函数，对数函数，指数函数，反三角函数）经过有限次的四则运算或有限次的函数复合所构成，并可以用一个解析式表示的函数．那么，初等变换就是代数学里的对应法则，它也有最基本的三种初等变换．）

#### 1. 初等变换

（1）一个非零常数乘矩阵的某一行（列）；

（2）互换矩阵中某两行（列）的位置；

（3）将矩阵的某一行（列）的 $k$ 倍加到另一行（列）．

以上三种变换称为矩阵的初等行（列）变换，且分别称为倍乘、互换、倍加初等行（列）变换．

> **注** 不要把矩阵的初等变换与矩阵的运算相混，也不要与行列式的性质、运算相混．要掌握矩阵的初等变换，应能熟练地用来求秩（行、列变换可混用），求逆矩阵（只用行或只用列变换），求线性方程组的解（只能用行变换）．

#### 2. 初等矩阵的定义

由单位矩阵经过一次初等变换得到的矩阵称为初等矩阵．以 3 阶矩阵为例．

（1）$E_2(k)=\begin{bmatrix}1&0&0\\0&k&0\\0&0&1\end{bmatrix}$，$\boldsymbol{E}$ 的第 2 行（或第 2 列）乘 $k$ 倍，称为倍乘初等矩阵．（用它去作变换）

**定义**：$E_i(k)(k\neq0)$ 表示单位矩阵 $\boldsymbol{E}$ 的第 $i$ 行（或第 $i$ 列）乘以非零常数 $k$ 所得的初等矩阵．

> **示例** ① $\begin{bmatrix}1&0\\0&2\end{bmatrix}\begin{bmatrix}1\\1\end{bmatrix}=\begin{bmatrix}1\\2\end{bmatrix}$；
>
> ② $\begin{bmatrix}1&0\\0&2\end{bmatrix}\begin{bmatrix}1&1\\1&1\end{bmatrix}=\begin{bmatrix}1&1\\2&2\end{bmatrix}$；（乘在左边是行变换，将矩阵的第 2 行，即两个列向量的第 2 个元素乘 2）
>
> ③ $\begin{bmatrix}1&1\\1&1\end{bmatrix}\begin{bmatrix}1&0\\0&2\end{bmatrix}=\begin{bmatrix}1&2\\1&2\end{bmatrix}$．（乘在右边是列变换，将矩阵的第 2 列乘 2）

（作用在任何向量上，等于无作用，如 $\begin{bmatrix}1&0\\0&1\end{bmatrix}\begin{bmatrix}1\\1\end{bmatrix}=\begin{bmatrix}1\\1\end{bmatrix}$．）

（2）对 $n$ 阶矩阵 $\boldsymbol{A}$ 进行初等行变换，相当于在矩阵 $\boldsymbol{A}$ 的左边乘相应的初等矩阵．同样，对 $\boldsymbol{A}$ 进行初等列变换，相当于在矩阵 $\boldsymbol{A}$ 的右边乘相应的初等矩阵．

（3）$E_{12}=\begin{bmatrix}0&1&0\\1&0&0\\0&0&1\end{bmatrix}$，$\boldsymbol{E}$ 的第 1，2 行（或第 1，2 列）互换，称为互换初等矩阵．

**定义**：$E_{ij}$ 表示单位矩阵 $\boldsymbol{E}$ 交换第 $i$ 行与第 $j$ 行（或交换第 $i$ 列与第 $j$ 列）所得的初等矩阵．

> **示例** $\begin{bmatrix}0&1\\1&0\end{bmatrix}\begin{bmatrix}1&2\\3&4\end{bmatrix}=\begin{bmatrix}3&4\\1&2\end{bmatrix}$，$\begin{bmatrix}1&2\\3&4\end{bmatrix}\begin{bmatrix}0&1\\1&0\end{bmatrix}=\begin{bmatrix}2&1\\4&3\end{bmatrix}$；
>
> （使右边矩阵的第 1 行与第 2 行互换；使左边矩阵的第 1 列与第 2 列互换．）
>
> $\begin{bmatrix}1&2&-4\\2&3&2\\-1&-2&0\end{bmatrix}\begin{bmatrix}1&0&0\\0&0&1\\0&1&0\end{bmatrix}=\begin{bmatrix}1&-4&2\\2&2&3\\-1&0&-2\end{bmatrix}$．（使左边矩阵的第 2 列与第 3 列互换．）

（4）$E_{31}(k)=\begin{bmatrix}1&0&0\\0&1&0\\k&0&1\end{bmatrix}$，$\boldsymbol{E}$ 的第 1 行的 $k$ 倍加到第 3 行（或第 3 列的 $k$ 倍加到第 1 列），称为倍加初等矩阵．

**定义**：$E_{ij}(k)$ 表示单位矩阵 $\boldsymbol{E}$ 的第 $j$ 行的 $k$ 倍加到第 $i$ 行（或第 $i$ 列的 $k$ 倍加到第 $j$ 列）所得的初等矩阵．

> **示例** $\begin{bmatrix}1&0\\-1&1\end{bmatrix}\begin{bmatrix}1&2\\3&4\end{bmatrix}=\begin{bmatrix}1&2\\2&2\end{bmatrix}$．（使右边矩阵的第 1 行的 $-1$ 倍加到第 2 行．）

#### 3. 初等矩阵的性质与重要公式

（1）初等矩阵的转置仍是初等矩阵．

（$E_{ij}^{\mathrm{T}}=E_{ij}$，$E_i^{\mathrm{T}}(k)=E_i(k)$，$E_{ij}^{\mathrm{T}}(k)=E_{ji}(k)$．）

如 $\begin{bmatrix}0&1\\1&0\end{bmatrix}^{\mathrm{T}}=\begin{bmatrix}0&1\\1&0\end{bmatrix}$，$\begin{bmatrix}1&0\\0&2\end{bmatrix}^{\mathrm{T}}=\begin{bmatrix}1&0\\0&2\end{bmatrix}$，$\begin{bmatrix}1&0\\1&1\end{bmatrix}^{\mathrm{T}}=\begin{bmatrix}1&1\\0&1\end{bmatrix}$．

（2）因

$$|E_i(k)|=k\neq0,\quad |E_{ij}|=-1\neq0,\quad |E_{ij}(k)|=1\neq0,$$

如 $\begin{vmatrix}1&0\\0&k\end{vmatrix}=k$，$\begin{vmatrix}0&1\\1&0\end{vmatrix}=-1$，$\begin{vmatrix}1&0\\k&1\end{vmatrix}=1$，

故初等矩阵都是可逆矩阵，且

$$[E_i(k)]^{-1}=E_i\left(\frac1k\right),\quad E_{ij}^{-1}=E_{ij},\quad [E_{ij}(k)]^{-1}=E_{ij}(-k),$$

如 $\begin{bmatrix}1&0\\0&2\end{bmatrix}^{-1}=\frac12\begin{bmatrix}2&0\\0&1\end{bmatrix}=\begin{bmatrix}1&0\\0&\frac12\end{bmatrix}$，$\begin{bmatrix}0&1\\1&0\end{bmatrix}^{-1}=\begin{bmatrix}0&1\\1&0\end{bmatrix}$，$\begin{bmatrix}1&0\\k&1\end{bmatrix}^{-1}=\begin{bmatrix}1&0\\-k&1\end{bmatrix}$．

其逆矩阵仍是同一类型的初等矩阵．

（3）若 $\boldsymbol{A}$ 是可逆矩阵，则 $\boldsymbol{A}$ 可以表示成有限个初等矩阵的乘积，即 $\boldsymbol{A}=\boldsymbol{P}_1\boldsymbol{P}_2\cdots\boldsymbol{P}_s$，其中 $\boldsymbol{P}_1,\boldsymbol{P}_2,\cdots,\boldsymbol{P}_s$ 是初等矩阵．（矩阵分解）

（若 $\boldsymbol{A}$ 可逆，则 $\boldsymbol{A}$ 一定可以通过若干（有限）次初等行变换化为同阶单位矩阵 $\boldsymbol{E}$，即 $\boldsymbol{Q}_s\cdots\boldsymbol{Q}_2\boldsymbol{Q}_1\boldsymbol{A}=\boldsymbol{E}$．）

（$\boldsymbol{A}\boldsymbol{\alpha}=\boldsymbol{P}_1\boldsymbol{P}_2\cdots\boldsymbol{P}_s\boldsymbol{\alpha}$，其中 $\boldsymbol{P}_i$ 结合，可产生对图形的各种变换手段，如剪切、旋转、平移、压缩．）

#### 4. 用初等变换求逆矩阵的方法

$$[\boldsymbol{A}\vdots\boldsymbol{E}]\xrightarrow{\text{初等行变换}}[\boldsymbol{E}\vdots\boldsymbol{A}^{-1}]$$

（$\Rightarrow\boldsymbol{Q}_s\cdots\boldsymbol{Q}_2\boldsymbol{Q}_1\boldsymbol{A}=\boldsymbol{E}\Rightarrow\boldsymbol{Q}_s\cdots\boldsymbol{Q}_2\boldsymbol{Q}_1\boldsymbol{A}\boldsymbol{A}^{-1}=\boldsymbol{A}^{-1}\Rightarrow\boldsymbol{Q}_s\cdots\boldsymbol{Q}_2\boldsymbol{Q}_1\boldsymbol{E}=\boldsymbol{A}^{-1}$．）

$$\begin{bmatrix}\boldsymbol{A}\\\boldsymbol{E}\end{bmatrix}\xrightarrow{\text{初等列变换}}\begin{bmatrix}\boldsymbol{E}\\\boldsymbol{A}^{-1}\end{bmatrix}.$$

★★★ **例 2.12** 设 $\boldsymbol{A}=\begin{bmatrix}0&2&-1\\1&1&2\\-1&-1&-1\end{bmatrix}$，求 $\boldsymbol{A}^{-1}$．

**分析** 利用 $[\boldsymbol{A}\vdots\boldsymbol{E}]\xrightarrow{\text{初等行变换}}[\boldsymbol{E}\vdots\boldsymbol{A}^{-1}]$ 解题即可．

**解**

$$[\boldsymbol{A}\vdots\boldsymbol{E}]=\begin{bmatrix}0&2&-1&1&0&0\\1&1&2&0&1&0\\-1&-1&-1&0&0&1\end{bmatrix}$$

互换（第 1、2 行互换）得

$$\xrightarrow{\text{互换}}\begin{bmatrix}1&1&2&0&1&0\\0&2&-1&1&0&0\\-1&-1&-1&0&0&1\end{bmatrix}
\xrightarrow{\text{1 倍加至}}\begin{bmatrix}1&1&2&0&1&0\\0&2&-1&1&0&0\\0&0&1&0&1&1\end{bmatrix}$$

$$\xrightarrow[(-2)\text{ 倍加至}]{1\text{ 倍加至}}\begin{bmatrix}1&1&0&0&-1&-2\\0&2&0&1&1&1\\0&0&1&0&1&1\end{bmatrix}
\xrightarrow{\times\frac12}\begin{bmatrix}1&1&0&0&-1&-2\\0&1&0&\frac12&\frac12&\frac12\\0&0&1&0&1&1\end{bmatrix}$$

$$\xrightarrow{(-1)\text{ 倍加至}}\begin{bmatrix}1&0&0&-\frac12&-\frac32&-\frac52\\0&1&0&\frac12&\frac12&\frac12\\0&0&1&0&1&1\end{bmatrix},$$

故

$$\boldsymbol{A}^{-1}=\begin{bmatrix}-\dfrac12&-\dfrac32&-\dfrac52\\\dfrac12&\dfrac12&\dfrac12\\0&1&1\end{bmatrix}.$$

> **注**（1）关于用公式求数值矩阵的逆矩阵，由于求解 $\boldsymbol{A}^*$ 要计算 $n^2$ 个 $n-1$ 阶行列式，同时还要计算 $|\boldsymbol{A}|$，计算量较大，一般只适用于一些特殊的或阶数较低的矩阵．但公式本身及矩阵可逆的充要条件在理论上很重要，要充分重视，且无论 $|\boldsymbol{A}|$ 是否为零，$\boldsymbol{A}\boldsymbol{A}^* = |\boldsymbol{A}|\boldsymbol{E}$ 总是成立的．用初等行变换求逆矩阵则是一种更方便且实用的方法，应熟练掌握．注意运算正确，每年的试卷中这类数值运算的出错率是很高的．
>
> （2）为了保证计算正确，求出的逆矩阵应予以验证：$\boldsymbol{A}\boldsymbol{A}^{-1}=\boldsymbol{E}$ 或 $\boldsymbol{A}^{-1}\boldsymbol{A}=\boldsymbol{E}$．

#### 5. 行阶梯形矩阵与行最简阶梯形矩阵

（1）具有如下特征的矩阵称为行阶梯形矩阵：

① 若有零行（即元素全为零的行），则零行全部位于非零行的下方；

② 各非零行左起第一个非零元素的列指标由上至下是严格增大的．

（2）一个行阶梯形矩阵称为行最简阶梯形矩阵，如果其非零行的第一个非零元素为 1，并且这些非零元素所在列的其他元素均为 0．

（在求线性方程组时，不必将系数矩阵化为行最简阶梯形矩阵，化为行阶梯形矩阵即可．）

> **注** 对于任何非零矩阵 $\boldsymbol{A}$，总可以经过有限次初等行变换把它化为行阶梯形矩阵和行最简阶梯形矩阵．对于可逆矩阵，它的行最简阶梯形矩阵为单位矩阵．

#### 6. 简单分块矩阵的逆

若 $\boldsymbol{A},\boldsymbol{B}$ 均是可逆方阵，则

$$\begin{bmatrix}\boldsymbol{A}&\boldsymbol{O}\\\boldsymbol{O}&\boldsymbol{B}\end{bmatrix}^{-1}=\begin{bmatrix}\boldsymbol{A}^{-1}&\boldsymbol{O}\\\boldsymbol{O}&\boldsymbol{B}^{-1}\end{bmatrix},\quad
\begin{bmatrix}\boldsymbol{O}&\boldsymbol{A}\\\boldsymbol{B}&\boldsymbol{O}\end{bmatrix}^{-1}=\begin{bmatrix}\boldsymbol{O}&\boldsymbol{B}^{-1}\\\boldsymbol{A}^{-1}&\boldsymbol{O}\end{bmatrix}.$$

（副对角线注意换位置．验证：$\begin{bmatrix}\boldsymbol{O}&\boldsymbol{A}\\\boldsymbol{B}&\boldsymbol{O}\end{bmatrix}\begin{bmatrix}\boldsymbol{O}&\boldsymbol{B}^{-1}\\\boldsymbol{A}^{-1}&\boldsymbol{O}\end{bmatrix}=\begin{bmatrix}\boldsymbol{E}&\boldsymbol{O}\\\boldsymbol{O}&\boldsymbol{E}\end{bmatrix}$．）

**例 2.13** 设 $\boldsymbol{A}$ 是 3 阶可逆矩阵，将 $\boldsymbol{A}$ 的第 1 行和第 2 行互换后得到矩阵 $\boldsymbol{B}$，其中 $\boldsymbol{A}^{-1}=\begin{bmatrix}a_{11}&a_{12}&a_{13}\\a_{21}&a_{22}&a_{23}\\a_{31}&a_{32}&a_{33}\end{bmatrix}$，则 $\boldsymbol{B}^{-1}=\underline{\hspace{2cm}}$．

**分析** 左乘是行变换，右乘是列变换．

**解** 应填 $\begin{bmatrix}a_{12}&a_{11}&a_{13}\\a_{22}&a_{21}&a_{23}\\a_{32}&a_{31}&a_{33}\end{bmatrix}$．

因

$$\boldsymbol{B}=E_{12}\boldsymbol{A},$$

（1 行，2 行互换，其中 $E_{12}=\begin{bmatrix}0&1&0\\1&0&0\\0&0&1\end{bmatrix}$．）

故 $\boldsymbol{B}^{-1}=(E_{12}\boldsymbol{A})^{-1}=\boldsymbol{A}^{-1}E_{12}^{-1}=\boldsymbol{A}^{-1}E_{12}=\begin{bmatrix}a_{12}&a_{11}&a_{13}\\a_{22}&a_{21}&a_{23}\\a_{32}&a_{31}&a_{33}\end{bmatrix}$．

（题目给了 $\boldsymbol{A}^{-1}$，要求 $\boldsymbol{B}^{-1}$，直接两边同时求逆．$\boldsymbol{A}^{-1}E_{12}$ 是 $\boldsymbol{A}^{-1}$ 右乘 $E_{12}$，所以是 $\boldsymbol{A}^{-1}$ 的第 1，2 列互换．）

**例 2.14** 设 $\boldsymbol{A}$ 是 3 阶矩阵，将 $\boldsymbol{A}$ 的第 1 列与第 2 列互换得到 $\boldsymbol{B}$，再将 $\boldsymbol{B}$ 的第 2 列加到第 3 列得到 $\boldsymbol{C}$，则满足 $\boldsymbol{A}\boldsymbol{Q}=\boldsymbol{C}$ 的可逆矩阵 $\boldsymbol{Q}$ 为（　　）．

（A）$\begin{bmatrix}0&1&0\\1&0&0\\1&0&1\end{bmatrix}$　　（B）$\begin{bmatrix}0&1&0\\1&0&1\\0&0&1\end{bmatrix}$　　（C）$\begin{bmatrix}0&1&0\\1&0&0\\0&1&1\end{bmatrix}$　　（D）$\begin{bmatrix}0&1&1\\1&0&0\\0&0&1\end{bmatrix}$

**解** 应选（D）．

将 $\boldsymbol{A}$ 的第 1 列与第 2 列互换得到 $\boldsymbol{B}$，即

$$\boldsymbol{A}E_{12}=\boldsymbol{A}\begin{bmatrix}0&1&0\\1&0&0\\0&0&1\end{bmatrix}=\boldsymbol{B}.$$

再将 $\boldsymbol{B}$ 的第 2 列加到第 3 列得到 $\boldsymbol{C}$，即

$$BE_{23}(1)=\boldsymbol{B}\begin{bmatrix}1&0&0\\0&1&1\\0&0&1\end{bmatrix}=\boldsymbol{C},$$

（$E_{ij}(k)$：第 $i$ 列的 $k$ 倍加到第 $j$ 列，或第 $j$ 行的 $k$ 倍加到第 $i$ 行．）

从而有

$$(\boldsymbol{A}E_{12})E_{23}(1)=\boldsymbol{A}E_{12}E_{23}(1)=\boldsymbol{A}\begin{bmatrix}0&1&0\\1&0&0\\0&0&1\end{bmatrix}\begin{bmatrix}1&0&0\\0&1&1\\0&0&1\end{bmatrix}=\boldsymbol{A}\begin{bmatrix}0&1&1\\1&0&0\\0&0&1\end{bmatrix}=\boldsymbol{A}\boldsymbol{Q}=\boldsymbol{C},$$

其中 $\boldsymbol{Q}=\begin{bmatrix}0&1&1\\1&0&0\\0&0&1\end{bmatrix}$，故应选（D）．

**例 2.15** 设

$$\boldsymbol{A}=\begin{bmatrix}0&0&0&2&-1\\0&0&1&1&2\\0&0&-1&-1&-1\\1&3&0&0&0\\-1&2&0&0&0\end{bmatrix},$$

求 $\boldsymbol{A}^{-1}$．

**分析** 观察发现矩阵左上方一块和右下方一块都为零矩阵，我们可以运用分块矩阵的知识求逆，将矩阵分为 $\begin{bmatrix}\boldsymbol{O}&\boldsymbol{B}\\\boldsymbol{C}&\boldsymbol{O}\end{bmatrix}$，则 $\begin{bmatrix}\boldsymbol{O}&\boldsymbol{B}\\\boldsymbol{C}&\boldsymbol{O}\end{bmatrix}^{-1}=\begin{bmatrix}\boldsymbol{O}&\boldsymbol{C}^{-1}\\\boldsymbol{B}^{-1}&\boldsymbol{O}\end{bmatrix}$．

**解** 将 $\boldsymbol{A}$ 分块如下，

$$\boldsymbol{A}=\left[\begin{array}{ccc|cc}0&0&0&2&-1\\0&0&1&1&2\\0&0&-1&-1&-1\\\hline1&3&0&0&0\\-1&2&0&0&0\end{array}\right]\overset{\text{记}}{=}\begin{bmatrix}\boldsymbol{O}&\boldsymbol{B}\\\boldsymbol{C}&\boldsymbol{O}\end{bmatrix},$$

其中，

$$\boldsymbol{B}=\begin{bmatrix}0&2&-1\\1&1&2\\-1&-1&-1\end{bmatrix},\quad\boldsymbol{C}=\begin{bmatrix}1&3\\-1&2\end{bmatrix}.$$

由例 2.12 知

$$\boldsymbol{B}^{-1}=\begin{bmatrix}-\dfrac12&-\dfrac32&-\dfrac52\\\dfrac12&\dfrac12&\dfrac12\\0&1&1\end{bmatrix},$$

（利用 $[\boldsymbol{B}\vdots\boldsymbol{E}]\xrightarrow{\text{将 }\boldsymbol{B}\text{ 化成 }\boldsymbol{E}\text{，此时 }\boldsymbol{E}\text{ 就变成 }\boldsymbol{B}^{-1}}[\boldsymbol{E}\vdots\boldsymbol{B}^{-1}]$．）

又

$$\boldsymbol{C}^{-1}=\frac{\boldsymbol{C}^*}{|\boldsymbol{C}|},\quad \boldsymbol{C}^{-1}=\begin{bmatrix}\dfrac25&-\dfrac35\\\dfrac15&\dfrac15\end{bmatrix},\quad \boldsymbol{C}^{-1}=\frac15\begin{bmatrix}2&-3\\1&1\end{bmatrix}.$$

（主对调，副变号，乘行列式的倒数．）

故

$$\boldsymbol{A}^{-1}=\begin{bmatrix}\boldsymbol{O}&\boldsymbol{C}^{-1}\\\boldsymbol{B}^{-1}&\boldsymbol{O}\end{bmatrix}
=\begin{bmatrix}0&0&0&\dfrac25&-\dfrac35\\0&0&0&\dfrac15&\dfrac15\\-\dfrac12&-\dfrac32&-\dfrac52&0&0\\\dfrac12&\dfrac12&\dfrac12&0&0\\0&1&1&0&0\end{bmatrix}.$$

（注意零矩阵的形状．）

> **注** 副对角线分块矩阵的逆，可推广如下：
>
> $$\boldsymbol{A}=\begin{bmatrix}&&&\boldsymbol{A}_1\\&&\boldsymbol{A}_2&\\&\iddots&&\\\boldsymbol{A}_s&&&\end{bmatrix},$$
>
> 其中 $\boldsymbol{A}_i(i=1,2,\cdots,s)$ 可逆，则 $\boldsymbol{A}$ 可逆，且
>
> $$\boldsymbol{A}^{-1}=\begin{bmatrix}&&&\boldsymbol{A}_s^{-1}\\&&\iddots&\\&\boldsymbol{A}_2^{-1}&&\\\boldsymbol{A}_1^{-1}&&&\end{bmatrix}.$$
>
> 若
>
> $$\boldsymbol{A}=\begin{bmatrix}\boldsymbol{A}_1&&&\\&\boldsymbol{A}_2&&\\&&\ddots&\\&&&\boldsymbol{A}_s\end{bmatrix},$$
>
> 则
>
> $$\boldsymbol{A}^{-1}=\begin{bmatrix}\boldsymbol{A}_1^{-1}&&&\\&\boldsymbol{A}_2^{-1}&&\\&&\ddots&\\&&&\boldsymbol{A}_s^{-1}\end{bmatrix}.$$

**例 2.16** 已知 $\boldsymbol{A}=\begin{bmatrix}\boldsymbol{B}&\boldsymbol{O}\\\boldsymbol{D}&\boldsymbol{C}\end{bmatrix}$，其中 $\boldsymbol{B}$ 是 $r\times r$ 可逆矩阵，$\boldsymbol{C}$ 是 $s\times s$ 可逆矩阵．证明 $\boldsymbol{A}$ 可逆，并求 $\boldsymbol{A}^{-1}$．（分块三角矩阵）

**分析** ① 证明 $\boldsymbol{A}$ 可逆，只需证 $|\boldsymbol{A}|\neq0$ 即可．

② 用定义法求 $\boldsymbol{A}^{-1}$．因为 $\boldsymbol{A}\boldsymbol{A}^{-1}=\boldsymbol{E}$，即

$$\begin{bmatrix}\boldsymbol{B}&\boldsymbol{O}\\\boldsymbol{D}&\boldsymbol{C}\end{bmatrix}\boldsymbol{A}^{-1}=\begin{bmatrix}\boldsymbol{E}&\boldsymbol{O}\\\boldsymbol{O}&\boldsymbol{E}\end{bmatrix},$$

所以只需设 $\boldsymbol{A}^{-1}=\begin{bmatrix}\boldsymbol{X}&\boldsymbol{Y}\\\boldsymbol{Z}&\boldsymbol{W}\end{bmatrix}$，上式左侧进行乘法运算，与右侧对应相等，即可求出 $\boldsymbol{A}^{-1}$．

**解** 因 $|\boldsymbol{A}|=\begin{vmatrix}\boldsymbol{B}&\boldsymbol{O}\\\boldsymbol{D}&\boldsymbol{C}\end{vmatrix}=|\boldsymbol{B}||\boldsymbol{C}|\neq0$，故 $\boldsymbol{A}$ 可逆．设 $\boldsymbol{A}^{-1}=\begin{bmatrix}\boldsymbol{X}&\boldsymbol{Y}\\\boldsymbol{Z}&\boldsymbol{W}\end{bmatrix}$，由定义，有

$$\boldsymbol{A}\boldsymbol{A}^{-1}=\begin{bmatrix}\boldsymbol{B}&\boldsymbol{O}\\\boldsymbol{D}&\boldsymbol{C}\end{bmatrix}\begin{bmatrix}\boldsymbol{X}&\boldsymbol{Y}\\\boldsymbol{Z}&\boldsymbol{W}\end{bmatrix}=\begin{bmatrix}\boldsymbol{B}\boldsymbol{X}&\boldsymbol{B}\boldsymbol{Y}\\\boldsymbol{D}\boldsymbol{X}+\boldsymbol{C}\boldsymbol{Z}&\boldsymbol{D}\boldsymbol{Y}+\boldsymbol{C}\boldsymbol{W}\end{bmatrix}=\begin{bmatrix}\boldsymbol{E}&\boldsymbol{O}\\\boldsymbol{O}&\boldsymbol{E}\end{bmatrix},$$

（矩阵乘法运算，牢记推导过程．）

得

$$\boldsymbol{B}\boldsymbol{X}=\boldsymbol{E},\text{ 即 }\boldsymbol{X}=\boldsymbol{B}^{-1},\quad\boldsymbol{B}\boldsymbol{Y}=\boldsymbol{O},\text{ 即 }\boldsymbol{Y}=\boldsymbol{O}\ (\boldsymbol{B}\text{ 可逆}),$$

$$\boldsymbol{D}\boldsymbol{X}+\boldsymbol{C}\boldsymbol{Z}=\boldsymbol{O},\text{ 即 }\boldsymbol{Z}=-\boldsymbol{C}^{-1}\boldsymbol{D}\boldsymbol{B}^{-1}\ (\boldsymbol{X}=\boldsymbol{B}^{-1}),\quad\boldsymbol{D}\boldsymbol{Y}+\boldsymbol{C}\boldsymbol{W}=\boldsymbol{E},\text{ 即 }\boldsymbol{W}=\boldsymbol{C}^{-1}\ (\boldsymbol{Y}=\boldsymbol{O}),$$

故

$$\boldsymbol{A}^{-1}=\begin{bmatrix}\boldsymbol{B}^{-1}&\boldsymbol{O}\\-\boldsymbol{C}^{-1}\boldsymbol{D}\boldsymbol{B}^{-1}&\boldsymbol{C}^{-1}\end{bmatrix}.$$

> **注** 若
>
> $$\boldsymbol{A}_1=\begin{bmatrix}\boldsymbol{B}&\boldsymbol{D}\\\boldsymbol{O}&\boldsymbol{C}\end{bmatrix},\quad\boldsymbol{A}_2=\begin{bmatrix}\boldsymbol{O}&\boldsymbol{B}\\\boldsymbol{C}&\boldsymbol{D}\end{bmatrix},\quad\boldsymbol{A}_3=\begin{bmatrix}\boldsymbol{D}&\boldsymbol{B}\\\boldsymbol{C}&\boldsymbol{O}\end{bmatrix},$$
>
> 其中 $\boldsymbol{B},\boldsymbol{C}$ 可逆，则有
>
> $$\boldsymbol{A}_1^{-1}=\begin{bmatrix}\boldsymbol{B}^{-1}&-\boldsymbol{B}^{-1}\boldsymbol{D}\boldsymbol{C}^{-1}\\\boldsymbol{O}&\boldsymbol{C}^{-1}\end{bmatrix},\quad
> \boldsymbol{A}_2^{-1}=\begin{bmatrix}-\boldsymbol{C}^{-1}\boldsymbol{D}\boldsymbol{B}^{-1}&\boldsymbol{C}^{-1}\\\boldsymbol{B}^{-1}&\boldsymbol{O}\end{bmatrix},\quad
> \boldsymbol{A}_3^{-1}=\begin{bmatrix}\boldsymbol{O}&\boldsymbol{C}^{-1}\\\boldsymbol{B}^{-1}&-\boldsymbol{B}^{-1}\boldsymbol{D}\boldsymbol{C}^{-1}\end{bmatrix}.$$
>
> 请考生用本题的方法推得此类求逆公式，不必记忆，但应理解推导方法，要用时，临时推导即可．

（含有未知函数的，是函数方程；含有未知函数的导数，称为导数方程，导数也可以写成微商，所以我们也称之为微分方程；含有未知函数的积分的等式，称为积分方程；含有偏导函数的，称为偏导数方程，即偏微分方程．一个等式中未知对象是什么，就把那个等式称为未知对象的方程．）

### 六、矩阵方程

含有未知矩阵的方程称为矩阵方程．

解矩阵方程，应先根据题设条件和矩阵的运算规则，将方程进行恒等变形，使方程化成 $\boldsymbol{A}\boldsymbol{X}=\boldsymbol{B}$，$\boldsymbol{X}\boldsymbol{A}=\boldsymbol{B}$ 或 $\boldsymbol{A}\boldsymbol{X}\boldsymbol{B}=\boldsymbol{C}$ 的形式．

（若 $\boldsymbol{A}\boldsymbol{X}=\boldsymbol{B}$，两边同时左乘 $\boldsymbol{A}^{-1}$：$\boldsymbol{A}^{-1}\boldsymbol{A}\boldsymbol{X}\boldsymbol{B}\boldsymbol{B}^{-1}=\boldsymbol{A}^{-1}\boldsymbol{C}\boldsymbol{B}^{-1}\Rightarrow\boldsymbol{E}\boldsymbol{X}\boldsymbol{E}=\boldsymbol{A}^{-1}\boldsymbol{C}\boldsymbol{B}^{-1}\Rightarrow\boldsymbol{X}=\boldsymbol{A}^{-1}\boldsymbol{C}\boldsymbol{B}^{-1}$．）

（若 $\boldsymbol{X}\boldsymbol{A}=\boldsymbol{B}$，两边同时右乘 $\boldsymbol{A}^{-1}$：$\boldsymbol{X}\boldsymbol{A}\boldsymbol{A}^{-1}=\boldsymbol{B}\boldsymbol{A}^{-1}\Rightarrow\boldsymbol{X}\boldsymbol{E}=\boldsymbol{B}\boldsymbol{A}^{-1}\Rightarrow\boldsymbol{X}=\boldsymbol{B}\boldsymbol{A}^{-1}$．）

（矩阵乘法没有交换律，若想求 $\boldsymbol{X}$，就要两边同时左乘 $\boldsymbol{A}^{-1}$；$\boldsymbol{A}^{-1}\boldsymbol{A}\boldsymbol{X}=\boldsymbol{A}^{-1}\boldsymbol{B}\Rightarrow\boldsymbol{E}\boldsymbol{X}=\boldsymbol{A}^{-1}\boldsymbol{B}\Rightarrow\boldsymbol{X}=\boldsymbol{A}^{-1}\boldsymbol{B}$．）

若 $\boldsymbol{A}$ 可逆，或 $\boldsymbol{A}$，$\boldsymbol{B}$ 均可逆，则分别可得解为 $\boldsymbol{X}=\boldsymbol{A}^{-1}\boldsymbol{B}$，$\boldsymbol{X}=\boldsymbol{B}\boldsymbol{A}^{-1}$，$\boldsymbol{X}=\boldsymbol{A}^{-1}\boldsymbol{C}\boldsymbol{B}^{-1}$．

**例 2.17** 设矩阵 $\boldsymbol{A}$ 的伴随矩阵

$$\boldsymbol{A}^*=\begin{bmatrix}1&0&0&0\\0&1&0&0\\1&0&1&0\\0&-3&0&8\end{bmatrix},$$

且 $\boldsymbol{A}\boldsymbol{B}\boldsymbol{A}^{-1}=\boldsymbol{B}\boldsymbol{A}^{-1}+3\boldsymbol{E}$，其中 $\boldsymbol{E}$ 是 4 阶单位矩阵，求矩阵 $\boldsymbol{B}$．

（典型的矩阵方程问题，但是现在的考研中不可能当大题来出题，不过填空题是可以出的；现阶段遇到伴随矩阵应想到的公式：$\boldsymbol{A}^*=|\boldsymbol{A}|\boldsymbol{A}^{-1}$，$|\boldsymbol{A}^*|=|\boldsymbol{A}|^{n-1}$，$(\boldsymbol{A}^*)^{-1}=(\boldsymbol{A}^{-1})^*$，$(\boldsymbol{A}^*)^{\mathrm{T}}=(\boldsymbol{A}^{\mathrm{T}})^*$，$(\boldsymbol{A}^*)^*=|\boldsymbol{A}|^{n-2}\boldsymbol{A}$，$(\boldsymbol{A}\boldsymbol{B})^*=\boldsymbol{B}^*\boldsymbol{A}^*$，$(k\boldsymbol{A})^*=k^{n-1}\boldsymbol{A}^*$．）

**分析** 先化简再计算．

**解** 由题设条件得

$$(\boldsymbol{A}-\boldsymbol{E})\boldsymbol{B}\boldsymbol{A}^{-1}=3\boldsymbol{E},$$

$$B=3(\boldsymbol{A}-\boldsymbol{E})^{-1}\boldsymbol{A}\tag{①}$$

（同时左乘 $(\boldsymbol{A}-\boldsymbol{E})^{-1}$，右乘 $(\boldsymbol{A}^{-1})^{-1}$．）

$$=3(\boldsymbol{A}-\boldsymbol{E})^{-1}(\boldsymbol{A}^{-1})^{-1}$$

$$=3\bigl[\boldsymbol{A}^{-1}(\boldsymbol{A}-\boldsymbol{E})\bigr]^{-1}=3(\boldsymbol{E}-\boldsymbol{A}^{-1})^{-1}\tag{②}$$

$$=3\left(\boldsymbol{E}-\frac{\boldsymbol{A}^*}{|\boldsymbol{A}|}\right)^{-1},$$

（伴随矩阵和逆矩阵关系更紧密：$\boldsymbol{A}^*=|\boldsymbol{A}|\boldsymbol{A}^{-1}$，$\boldsymbol{A}^{-1}=\dfrac{\boldsymbol{A}^*}{|\boldsymbol{A}|}$．）

由 $\boldsymbol{A}\boldsymbol{A}^*=|\boldsymbol{A}|\boldsymbol{E}$，$|\boldsymbol{A}^*|=|\boldsymbol{A}|^{n-1}$，得 $|\boldsymbol{A}|^3=|\boldsymbol{A}^*|=8$，即 $|\boldsymbol{A}|=2$，故

$$\boldsymbol{B}=3\left(\boldsymbol{E}-\frac{\boldsymbol{A}^*}{|\boldsymbol{A}|}\right)^{-1}=6(2\boldsymbol{E}-\boldsymbol{A}^*)^{-1}.$$

由

$$2\boldsymbol{E}-\boldsymbol{A}^*=\begin{bmatrix}1&0&0&0\\0&1&0&0\\-1&0&1&0\\0&3&0&-6\end{bmatrix},\quad
(2\boldsymbol{E}-\boldsymbol{A}^*)^{-1}=\begin{bmatrix}1&0&0&0\\0&1&0&0\\1&0&1&0\\0&\frac12&0&-\frac16\end{bmatrix},$$

可得

$$\boldsymbol{B}=\begin{bmatrix}6&0&0&0\\0&6&0&0\\6&0&6&0\\0&3&0&-1\end{bmatrix}.$$

> **注** 化简到表达式①或②，即可直接计算 $\boldsymbol{B}$，但要先求出 $\boldsymbol{A}$ 或 $\boldsymbol{A}^{-1}$，此时还必须利用 $\boldsymbol{A}\boldsymbol{A}^*=|\boldsymbol{A}|\boldsymbol{E}$ 及 $|\boldsymbol{A}|^3=|\boldsymbol{A}^*|$ 求出 $|\boldsymbol{A}|$，并由 $\boldsymbol{A}^*$ 求出 $\boldsymbol{A}$ 或 $\boldsymbol{A}^{-1}$．

### 七、等价矩阵和矩阵的等价标准形

（$\boldsymbol{A}$ 经过初等变换后得到 $\boldsymbol{B}$，则 $\boldsymbol{A}$，$\boldsymbol{B}$ 等价．）

设 $\boldsymbol{A}$，$\boldsymbol{B}$ 均是 $m\times n$ 矩阵，若存在可逆矩阵 $\boldsymbol{P}_{m\times m}$，$\boldsymbol{Q}_{n\times n}$，使得 $\boldsymbol{P}\boldsymbol{A}\boldsymbol{Q}=\boldsymbol{B}$，则称 $\boldsymbol{A}$，$\boldsymbol{B}$ 是等价矩阵，记作 $\boldsymbol{A}\cong\boldsymbol{B}$．（$\boldsymbol{P}$ 行变换，$\boldsymbol{Q}$ 列变换．）

$\boldsymbol{A}$ 是一个 $m\times n$ 矩阵，则 $\boldsymbol{A}$ 等价于形如 $\begin{bmatrix}\boldsymbol{E}_r&\boldsymbol{O}\\\boldsymbol{O}&\boldsymbol{O}\end{bmatrix}$ 的矩阵（$\boldsymbol{E}_r$ 中的 $r$ 恰是 $r(\boldsymbol{A})$），后者称为 $\boldsymbol{A}$ 的等价标准形．等价标准形是唯一的，即若 $r(\boldsymbol{A})=r$，则存在可逆矩阵 $\boldsymbol{P}$，$\boldsymbol{Q}$，使得

$$\boldsymbol{P}\boldsymbol{A}\boldsymbol{Q}=\begin{bmatrix}\boldsymbol{E}_r&\boldsymbol{O}\\\boldsymbol{O}&\boldsymbol{O}\end{bmatrix}.$$

（$\boldsymbol{P}\boldsymbol{A}\boldsymbol{Q}$ 不再看成 3 个矩阵相乘，而是看作将 $\boldsymbol{P}$ 作用在 $\boldsymbol{A}$ 上，使得 $\boldsymbol{A}$ 作相应的初等行变换，得到新矩阵 $\boldsymbol{P}\boldsymbol{A}$．再将 $\boldsymbol{Q}$ 作用在新矩阵 $\boldsymbol{P}\boldsymbol{A}$ 上，使得作了行变换的矩阵继续作列变换．关于秩，在前面讲过．）

> **示例** 已知可逆矩阵 $\boldsymbol{P}_1$，$\boldsymbol{P}_2$，$\boldsymbol{P}_3$，$\boldsymbol{Q}_1$，$\boldsymbol{Q}_2$，$\boldsymbol{Q}_3$，若 $\boldsymbol{P}_1\boldsymbol{A}\boldsymbol{Q}_1=\begin{bmatrix}\boldsymbol{E}_r&\boldsymbol{O}\\\boldsymbol{O}&\boldsymbol{O}\end{bmatrix}$，且 $\boldsymbol{P}_2\boldsymbol{A}\boldsymbol{Q}_2=\boldsymbol{B}$，$\boldsymbol{P}_3\boldsymbol{B}\boldsymbol{Q}_3=\begin{bmatrix}\boldsymbol{E}_r&\boldsymbol{O}\\\boldsymbol{O}&\boldsymbol{O}\end{bmatrix}$，则有
>
> $$\boldsymbol{P}_1\boldsymbol{A}\boldsymbol{Q}_1=\boldsymbol{P}_3\boldsymbol{B}\boldsymbol{Q}_3\Rightarrow\boldsymbol{P}_3^{-1}\boldsymbol{P}_1\boldsymbol{A}\boldsymbol{Q}_1\boldsymbol{Q}_3^{-1}=\boldsymbol{B}\Rightarrow\boldsymbol{P}_2=\boldsymbol{P}_3^{-1}\boldsymbol{P}_1,\ \boldsymbol{Q}_2=\boldsymbol{Q}_1\boldsymbol{Q}_3^{-1}.$$

**例 2.18** 设矩阵

$$\boldsymbol{A}=\begin{bmatrix}1&0&1\\-1&-1&1\\0&2&a\end{bmatrix},\quad\boldsymbol{B}=\begin{bmatrix}1&0&1\\0&-1&2\\0&0&0\end{bmatrix}.$$

（1）当 $a$ 为何值时，矩阵 $\boldsymbol{A}$ 和 $\boldsymbol{B}$ 等价；

（2）当 $\boldsymbol{A}$ 和 $\boldsymbol{B}$ 等价时，求一个可逆矩阵 $\boldsymbol{P}$，使得 $\boldsymbol{P}\boldsymbol{A}=\boldsymbol{B}$．

**分析** 当 $\boldsymbol{A}$ 和 $\boldsymbol{B}$ 等价时，$\boldsymbol{A}$ 的秩和 $\boldsymbol{B}$ 的秩相同．

我们可以算出 $\boldsymbol{B}$ 的秩，发现 $r(\boldsymbol{B})=2$，则 $|\boldsymbol{B}|=0$，故 $|\boldsymbol{A}|=0$，计算 $\boldsymbol{A}$ 的行列式，可以算出 $a$，再把 $a$ 代入 $\boldsymbol{A}$，计算 $\boldsymbol{A}$ 的秩，看是否符合 $r(\boldsymbol{A})=2$，有的题目会求出多个 $a$，但并不是每个 $a$ 都符合题目中的条件．

也可以利用等价标准形来求 $a$．因为

$$\boldsymbol{B}=\begin{bmatrix}1&0&1\\0&-1&2\\0&0&0\end{bmatrix}\to\begin{bmatrix}1&0&0\\0&1&0\\0&0&0\end{bmatrix}=\begin{bmatrix}\boldsymbol{E}_2&\boldsymbol{O}\\\boldsymbol{O}&\boldsymbol{O}\end{bmatrix},$$

$$\boldsymbol{A}=\begin{bmatrix}1&0&1\\-1&-1&1\\0&2&a\end{bmatrix}\to\begin{bmatrix}1&0&0\\0&1&0\\0&0&a+4\end{bmatrix},$$

所以 $a+4=0$，故 $a=-4$．

**解**（1）$\boldsymbol{A},\boldsymbol{B}$ 同型，$\boldsymbol{A}$ 等价于 $\boldsymbol{B}\Leftrightarrow r(\boldsymbol{A})=r(\boldsymbol{B})$．

对于 $\boldsymbol{B}$，显然有 $r(\boldsymbol{B})=2$．

对于 $\boldsymbol{A}$，因 $\begin{vmatrix}1&0\\-1&-1\end{vmatrix}\neq0$，要求 $r(\boldsymbol{A})=r(\boldsymbol{B})=2$，故应有（设 $\boldsymbol{A}_{n\times n}$，若 $r(\boldsymbol{A})<n$，则 $|\boldsymbol{A}|=0$）

$$|\boldsymbol{A}|=\begin{vmatrix}1&0&1\\-1&-1&1\\0&2&a\end{vmatrix}\xrightarrow[1\text{ 倍加至}]{}\begin{vmatrix}1&0&1\\0&-1&2\\0&2&a\end{vmatrix}\xrightarrow{2\text{ 倍加至}}\begin{vmatrix}1&0&1\\0&-1&2\\0&0&a+4\end{vmatrix}=-(a+4)=0,$$

解得 $a=-4$．

因此，当 $a=-4$ 时，有 $r(\boldsymbol{A})=r(\boldsymbol{B})=2$，矩阵 $\boldsymbol{A}$ 和 $\boldsymbol{B}$ 等价．

（2）当 $a=-4$ 时，

$$\boldsymbol{A}=\begin{bmatrix}1&0&1\\-1&-1&1\\0&2&-4\end{bmatrix}.$$

对 $\boldsymbol{A}$ 作初等行变换，消 $a_{21}$，$a_{32}$ 为零．因

$$E_{21}(1)\boldsymbol{A}=\begin{bmatrix}1&0&0\\1&1&0\\0&0&1\end{bmatrix}\boldsymbol{A}=\begin{bmatrix}1&0&0\\1&1&0\\0&0&1\end{bmatrix}\begin{bmatrix}1&0&1\\-1&-1&1\\0&2&-4\end{bmatrix}=\begin{bmatrix}1&0&1\\0&-1&2\\0&2&-4\end{bmatrix}=\boldsymbol{C},$$

$$E_{32}(2)\boldsymbol{C}=\begin{bmatrix}1&0&0\\0&1&0\\0&2&1\end{bmatrix}\begin{bmatrix}1&0&1\\0&-1&2\\0&2&-4\end{bmatrix}=\begin{bmatrix}1&0&1\\0&-1&2\\0&0&0\end{bmatrix}=\boldsymbol{B},$$

故有

$$\boldsymbol{B}=E_{32}(2)\boldsymbol{C}=E_{32}(2)E_{21}(1)\boldsymbol{A}.$$

取

$$\boldsymbol{P}=E_{32}(2)E_{21}(1)=\begin{bmatrix}1&0&0\\0&1&0\\0&2&1\end{bmatrix}\begin{bmatrix}1&0&0\\1&1&0\\0&0&1\end{bmatrix}=\begin{bmatrix}1&0&0\\1&1&0\\2&2&1\end{bmatrix},$$

使得 $\boldsymbol{P}\boldsymbol{A}=\boldsymbol{B}$．

> **注** 本题（2）若改为求满足条件的全部可逆矩阵 $\boldsymbol{P}$，可用下述方法．（以后方程组再讲．）
>
> **解** 考虑 $\boldsymbol{A}^{\mathrm{T}}\boldsymbol{P}^{\mathrm{T}}=\boldsymbol{B}^{\mathrm{T}}$，将 $\boldsymbol{P}^{\mathrm{T}}$ 按列分块为 $[\boldsymbol{\xi}_1,\boldsymbol{\xi}_2,\boldsymbol{\xi}_3]$．
>
> $$[\boldsymbol{A}^{\mathrm{T}}\vdots\boldsymbol{B}^{\mathrm{T}}]=\left[\begin{array}{ccc|ccc}1&-1&0&1&0&0\\0&-1&2&0&-1&0\\1&1&-4&1&2&0\end{array}\right]\xrightarrow{(-1)\text{ 倍加至}}\left[\begin{array}{ccc|ccc}1&-1&0&1&0&0\\0&-1&2&0&-1&0\\0&2&-4&0&2&0\end{array}\right]$$
>
> $$\xrightarrow{2\text{ 倍加至}}\left[\begin{array}{ccc|ccc}1&-1&0&1&0&0\\0&-1&2&0&-1&0\\0&0&0&0&0&0\end{array}\right]\xrightarrow{\times(-1)}\left[\begin{array}{ccc|ccc}1&-1&0&1&0&0\\0&1&-2&0&1&0\\0&0&0&0&0&0\end{array}\right],$$
>
> 解得
>
> $$\boldsymbol{\xi}_1=k_1\begin{bmatrix}2\\2\\1\end{bmatrix}+\begin{bmatrix}1\\0\\0\end{bmatrix},\quad\boldsymbol{\xi}_2=k_2\begin{bmatrix}2\\2\\1\end{bmatrix}+\begin{bmatrix}1\\1\\0\end{bmatrix},\quad\boldsymbol{\xi}_3=k_3\begin{bmatrix}2\\2\\1\end{bmatrix},$$
>
> 则有
>
> $$\boldsymbol{P}^{\mathrm{T}}=\begin{bmatrix}2k_1+1&2k_2+1&2k_3\\2k_1&2k_2+1&2k_3\\k_1&k_2&k_3\end{bmatrix},$$
>
> 此时，
>
> $$\boldsymbol{P}=\begin{bmatrix}2k_1+1&2k_1&k_1\\2k_2+1&2k_2+1&k_2\\2k_3&2k_3&k_3\end{bmatrix}.$$
>
> 其中，因为 $\boldsymbol{P}$ 可逆，则 $k_3\neq0$，即 $k_1,k_2$ 为任意常数，$k_3$ 为任意非零常数．

### 八、矩阵的秩

#### 1. 定义

设 $\boldsymbol{A}$ 是 $m\times n$ 矩阵，若存在 $k$ 阶子式不为零，而任意 $k+1$ 阶子式（如果有的话）全为零，则 $r(\boldsymbol{A})=k$，且若 $\boldsymbol{A}$ 为 $n\times n$ 矩阵，则

$$r(\boldsymbol{A}_{n\times n})=n\Leftrightarrow|\boldsymbol{A}|\neq0\Leftrightarrow\boldsymbol{A}\text{ 可逆}.$$

（只要有一个就行；任取 $k$ 行、$k$ 列构成的 $k$ 阶行列式．换言之，若矩阵 $\boldsymbol{A}$ 存在 $k$ 个线性无关的行（列）向量，任意 $k+1$ 个向量线性相关，则 $r(\boldsymbol{A})=k$．如 $\boldsymbol{A}=\begin{bmatrix}1&2&3\\4&5&6\end{bmatrix}$，则 $k=2$，2 阶子式表示从矩阵中任取 2 行，2 列组成的行列式，$\boldsymbol{A}$ 的 2 阶子式为 $\begin{vmatrix}1&2\\4&5\end{vmatrix}$，$\begin{vmatrix}1&3\\4&6\end{vmatrix}$，$\begin{vmatrix}2&3\\5&6\end{vmatrix}$．）

#### 2. 求法

将 $\boldsymbol{A}$ 用初等行变换化为行阶梯形矩阵，其非零行数便为 $\boldsymbol{A}$ 的秩．（阶梯数）

#### 3. 有关秩的几个重要式子

设 $\boldsymbol{A}$ 是 $m\times n$ 矩阵，$\boldsymbol{B}$ 是满足有关矩阵运算要求的矩阵，则

① $0\leqslant r(\boldsymbol{A})\leqslant\min\{m,n\}$（由定义）；$r(\boldsymbol{A})=0\Leftrightarrow\boldsymbol{A}=\boldsymbol{O}$

② $r(k\boldsymbol{A})=r(\boldsymbol{A})(k\neq0)$（由定义）；

★ ③ $r(\boldsymbol{A}\boldsymbol{B})\leqslant\min\{r(\boldsymbol{A}),r(\boldsymbol{B})\}$（见例 3.9）；

★ ④ $r(\boldsymbol{A}+\boldsymbol{B})\leqslant r(\boldsymbol{A})+r(\boldsymbol{B})$（见例 3.10）；

★ ⑤ $r(\boldsymbol{A}^*)=\begin{cases}n,&r(\boldsymbol{A})=n,\\1,&r(\boldsymbol{A})=n-1,\\0,&r(\boldsymbol{A})<n-1,\end{cases}$ 其中 $\boldsymbol{A}$ 为 $n(n\geqslant2)$ 阶方阵（见例 3.11）；

（$\boldsymbol{A}\boldsymbol{A}^*=|\boldsymbol{A}|\boldsymbol{E}$，$\dfrac{1}{|\boldsymbol{A}|}\boldsymbol{A}\boldsymbol{A}^*=\boldsymbol{E}$，若 $\boldsymbol{A}$ 可逆，则 $\boldsymbol{A}^*$ 可逆．）

⑥ 设 $\boldsymbol{A}$ 是 $m\times n$ 矩阵，$\boldsymbol{P}$，$\boldsymbol{Q}$ 分别是 $m$ 阶、$n$ 阶可逆矩阵，则

$$r(\boldsymbol{A})=r(\boldsymbol{P}\boldsymbol{A})=r(\boldsymbol{A}\boldsymbol{Q})=r(\boldsymbol{P}\boldsymbol{A}\boldsymbol{Q});$$

（对 $\boldsymbol{A}$ 进行行变换；对 $\boldsymbol{A}$ 进行列变换．）

★ ⑦ 若 $\boldsymbol{A}_{m\times n}\boldsymbol{B}_{n\times s}=\boldsymbol{O}$，则 $r(\boldsymbol{A})+r(\boldsymbol{B})\leqslant n$；

★ ⑧ $r(\boldsymbol{A})=r(\boldsymbol{A}^{\mathrm{T}})=r(\boldsymbol{A}^{\mathrm{T}}\boldsymbol{A})=r(\boldsymbol{A}\boldsymbol{A}^{\mathrm{T}})$．

**例 2.19** 若矩阵 $\begin{bmatrix}1&2&-1&1\\2&0&t&0\\0&-4&5&-2\end{bmatrix}$ 的秩为 2，则 $t=$（　　）．

（A）0　　（B）1　　（C）2　　（D）3

**解** 应选（D）．

**方法一** 已知该矩阵的秩为 2，因此，它的所有 3 阶子式都为零，于是只要计算出其中含待定常数 $t$ 的一个 3 阶子式即可求出 $t$ 的值．

由 $\begin{vmatrix}1&2&-1\\2&0&t\\0&-4&5\end{vmatrix}=-12+4t=0$，得 $t=3$．

**方法二** 对该矩阵作初等变换，有

$$\begin{bmatrix}1&2&-1&1\\2&0&t&0\\0&-4&5&-2\end{bmatrix}\xrightarrow{(-2)\text{ 倍加至}}\begin{bmatrix}1&2&-1&1\\0&-4&t+2&-2\\0&-4&5&-2\end{bmatrix}\to\begin{bmatrix}1&2&-1&1\\0&-4&t+2&-2\\0&0&3-t&0\end{bmatrix}$$

（$(-1)$ 倍加至）

知当 $t=3$ 时，该矩阵的秩为 2．

**例 2.20** 设 $\boldsymbol{A}$ 为 $m\times n$ 矩阵，$\boldsymbol{B}$ 为 $n\times m$ 矩阵，$\boldsymbol{E}$ 为 $m$ 阶单位矩阵．若 $\boldsymbol{A}\boldsymbol{B}=\boldsymbol{E}$，则（　　）．

（A）$r(\boldsymbol{A})=m,r(\boldsymbol{B})=m$　　（B）$r(\boldsymbol{A})=m,r(\boldsymbol{B})=n$

（C）$r(\boldsymbol{A})=n,r(\boldsymbol{B})=m$　　（D）$r(\boldsymbol{A})=n,r(\boldsymbol{B})=n$

**解** 应选（A）．

（不妨设 $\boldsymbol{A}=[\boldsymbol{E}_m\ \ \boldsymbol{O}]$，$\boldsymbol{B}=\begin{bmatrix}\boldsymbol{E}_m\\\boldsymbol{O}\end{bmatrix}$，则 $\boldsymbol{A}\boldsymbol{B}=[\boldsymbol{E}_m\ \ \boldsymbol{O}]\begin{bmatrix}\boldsymbol{E}_m\\\boldsymbol{O}\end{bmatrix}=\boldsymbol{E}_m\Rightarrow r(\boldsymbol{A})=m,r(\boldsymbol{B})=m$．）

由已知可得 $r(\boldsymbol{A})\leqslant\min\{m,n\}\leqslant m$，$r(\boldsymbol{B})\leqslant\min\{m,n\}\leqslant m$，又 $m=r(\boldsymbol{E})=r(\boldsymbol{A}\boldsymbol{B})\leqslant\min\{r(\boldsymbol{A}),r(\boldsymbol{B})\}$，即有 $r(\boldsymbol{A})\geqslant m$ 及 $r(\boldsymbol{B})\geqslant m$．所以 $r(\boldsymbol{A})=r(\boldsymbol{B})=m$，应选（A）．

### 基础习题精练

**习题**

**2.1** 设 $\boldsymbol{A}=\begin{bmatrix}3&4\\-1&-2\end{bmatrix}$，$\boldsymbol{B}=\begin{bmatrix}1&1\\-3&-2\end{bmatrix}$，则 $\boldsymbol{A}^2-\boldsymbol{B}^2$，$(\boldsymbol{A}-\boldsymbol{B})(\boldsymbol{A}+\boldsymbol{B})$ 的结果分别是（　　）．

（A）$\begin{bmatrix}7&5\\-4&-1\end{bmatrix}$，$\begin{bmatrix}7&5\\-4&-1\end{bmatrix}$　　（B）$\begin{bmatrix}-4&-2\\8&10\end{bmatrix}$，$\begin{bmatrix}-4&-2\\8&10\end{bmatrix}$

（C）$\begin{bmatrix}7&5\\-4&-1\end{bmatrix}$，$\begin{bmatrix}-4&-2\\8&10\end{bmatrix}$　　（D）$\begin{bmatrix}-4&-2\\8&10\end{bmatrix}$，$\begin{bmatrix}7&5\\-4&-1\end{bmatrix}$

**2.2** 设 $f(x)=x^2-5x+3$，$\boldsymbol{A}=\begin{bmatrix}2&-1\\-3&3\end{bmatrix}$，定义 $f(\boldsymbol{A})=\boldsymbol{A}^2-5\boldsymbol{A}+3\boldsymbol{E}$，称其为矩阵 $\boldsymbol{A}$ 的多项式，则 $f(\boldsymbol{A})=$（　　）．

（A）$\begin{bmatrix}3&0\\0&2\end{bmatrix}$　　（B）$\begin{bmatrix}2&0\\3&3\end{bmatrix}$　　（C）$\begin{bmatrix}0&0\\0&0\end{bmatrix}$　　（D）$\begin{bmatrix}2&3\\-1&0\end{bmatrix}$

**2.3** 设 $n$ 阶方阵 $\boldsymbol{A}$，$\boldsymbol{B}$，$\boldsymbol{C}$ 满足关系式 $\boldsymbol{A}\boldsymbol{B}\boldsymbol{C}=\boldsymbol{E}$，其中 $\boldsymbol{E}$ 是 $n$ 阶单位阵，则必有（　　）．

（A）$\boldsymbol{A}\boldsymbol{C}\boldsymbol{B}=\boldsymbol{E}$　　（B）$\boldsymbol{C}\boldsymbol{B}\boldsymbol{A}=\boldsymbol{E}$　　（C）$\boldsymbol{B}\boldsymbol{A}\boldsymbol{C}=\boldsymbol{E}$　　（D）$\boldsymbol{B}\boldsymbol{C}\boldsymbol{A}=\boldsymbol{E}$

**2.4** 设 $\boldsymbol{A}$ 为 3 阶矩阵，将 $\boldsymbol{A}$ 的第 2 行加到第 1 行得到 $\boldsymbol{B}$，再将 $\boldsymbol{B}$ 的第 1 列的 $-1$ 倍加到第 2 列得到 $\boldsymbol{C}$，记

$$\boldsymbol{P}=\begin{bmatrix}1&1&0\\0&1&0\\0&0&1\end{bmatrix},$$

则（　　）．

（A）$\boldsymbol{C}=\boldsymbol{P}^{-1}\boldsymbol{A}\boldsymbol{P}$　　（B）$\boldsymbol{C}=\boldsymbol{P}\boldsymbol{A}\boldsymbol{P}^{-1}$　　（C）$\boldsymbol{C}=\boldsymbol{P}^{\mathrm{T}}\boldsymbol{A}\boldsymbol{P}$　　（D）$\boldsymbol{C}=\boldsymbol{P}\boldsymbol{A}\boldsymbol{P}^{\mathrm{T}}$

**2.5** 设 3 阶矩阵 $\boldsymbol{A}=\begin{bmatrix}a&b&b\\b&a&b\\b&b&a\end{bmatrix}$，其中 $b\neq0$，已知 $\boldsymbol{A}$ 的伴随矩阵 $\boldsymbol{A}^*$ 的秩为 $r(\boldsymbol{A}^*)=1$，则 $a,b$ 应满足关系（　　）．

（A）$a=b$　　（B）$a=-2b$　　（C）$a=0$　　（D）$a=2b$

**2.6** 设 $\boldsymbol{A}$ 是 $4\times3$ 矩阵，$\boldsymbol{B}$ 是 $3\times4$ 的非零矩阵，且满足 $\boldsymbol{A}\boldsymbol{B}=\boldsymbol{O}$，其中

$$\boldsymbol{A}=\begin{bmatrix}1&2&t\\3&t&18\\2&4&2t\\1&8-t&4t-18\end{bmatrix},$$

则（　　）．

（A）当 $t\neq6$ 时，必有 $r(\boldsymbol{B})=1$　　（B）当 $t=6$ 时，必有 $r(\boldsymbol{B})=2$

（C）当 $t\neq6$ 时，必有 $r(\boldsymbol{B})=2$　　（D）当 $t=6$ 时，必有 $r(\boldsymbol{B})=1$

**2.7** 设 $\boldsymbol{A}=\begin{bmatrix}1&2&-1\\-2&-4&2\\3&6&-3\end{bmatrix}$，则 $\boldsymbol{A}^n=\underline{\hspace{2cm}}$．

**2.8** 设 $\boldsymbol{A}=\begin{bmatrix}0&1&0\\1&0&-1\\0&-1&0\end{bmatrix}$，则当 $n\geqslant2$ 时，$\boldsymbol{A}^n=\underline{\hspace{2cm}}$．

**2.9** 设矩阵 $\boldsymbol{A}$ 满足 $\boldsymbol{A}^2+\boldsymbol{A}-4\boldsymbol{E}=\boldsymbol{O}$，其中 $\boldsymbol{E}$ 为单位矩阵，则 $(\boldsymbol{A}-\boldsymbol{E})^{-1}=\underline{\hspace{2cm}}$．

**2.10** 设 $\boldsymbol{A}=\begin{bmatrix}1&0&0&0\\-2&3&0&0\\0&-4&5&0\\0&0&-6&7\end{bmatrix}$，$\boldsymbol{E}$ 为 4 阶单位矩阵，且 $\boldsymbol{B}=(\boldsymbol{E}+\boldsymbol{A})^{-1}(\boldsymbol{E}-\boldsymbol{A})$，则 $(\boldsymbol{E}+\boldsymbol{B})^{-1}=\underline{\hspace{2cm}}$．

**2.11** 设矩阵 $\boldsymbol{A}=(a_{ij})_{3\times3}$ 满足 $\boldsymbol{A}^*=\boldsymbol{A}^{\mathrm{T}}$，其中 $\boldsymbol{A}^*$ 为 $\boldsymbol{A}$ 的伴随矩阵，$\boldsymbol{A}^{\mathrm{T}}$ 为 $\boldsymbol{A}$ 的转置矩阵．若 $a_{11}$，$a_{12}$，$a_{13}$ 为三个相等的正数，则 $a_{11}=\underline{\hspace{2cm}}$．

**2.12** 设矩阵 $\begin{bmatrix}a&-1&-1\\-1&a&-1\\-1&-1&a\end{bmatrix}$ 与 $\begin{bmatrix}1&1&0\\0&-1&1\\1&0&1\end{bmatrix}$ 等价，则 $a=\underline{\hspace{2cm}}$．

**2.13** 设 $\boldsymbol{A}=\boldsymbol{E}-2\boldsymbol{\xi}\boldsymbol{\xi}^{\mathrm{T}}$，其中 $\boldsymbol{\xi}=[x_1,x_2,\cdots,x_n]^{\mathrm{T}}$，且 $\boldsymbol{\xi}^{\mathrm{T}}\boldsymbol{\xi}=1$．证明：

（1）$\boldsymbol{A}$ 是对称矩阵；

（2）$\boldsymbol{A}^2=\boldsymbol{E}$．

**2.14** 设 3 阶方阵 $\boldsymbol{A}$，$\boldsymbol{B}$ 满足 $\boldsymbol{A}^{-1}\boldsymbol{B}\boldsymbol{A}=6\boldsymbol{A}+\boldsymbol{B}\boldsymbol{A}$，且

$$\boldsymbol{A}=\begin{bmatrix}\dfrac13&0&0\\0&\dfrac14&0\\0&0&\dfrac15\end{bmatrix},$$

求 $\boldsymbol{B}$．

**2.15** 设 4 阶矩阵

$$\boldsymbol{B}=\begin{bmatrix}0&-1&0&0\\0&0&-1&0\\0&0&0&-1\\0&0&0&0\end{bmatrix},\quad
\boldsymbol{C}=\begin{bmatrix}2&1&3&4\\0&2&1&3\\0&0&2&1\\0&0&0&2\end{bmatrix},$$

且矩阵 $\boldsymbol{A}$ 满足关系式 $\boldsymbol{A}(\boldsymbol{E}-\boldsymbol{C}^{-1}\boldsymbol{B})^{\mathrm{T}}\boldsymbol{C}^{\mathrm{T}}=\boldsymbol{E}+\boldsymbol{A}$，求矩阵 $\boldsymbol{A}$．

### 解答

**2.1**（C）**解** 本题涉及矩阵的乘法运算，需严格按照相关的运算律进行，尤其要注意相乘时矩阵的左右位置．

$$\boldsymbol{A}^2-\boldsymbol{B}^2=\begin{bmatrix}3&4\\-1&-2\end{bmatrix}\begin{bmatrix}3&4\\-1&-2\end{bmatrix}-\begin{bmatrix}1&1\\-3&-2\end{bmatrix}\begin{bmatrix}1&1\\-3&-2\end{bmatrix}$$

$$=\begin{bmatrix}5&4\\-1&0\end{bmatrix}-\begin{bmatrix}-2&-1\\3&1\end{bmatrix}=\begin{bmatrix}7&5\\-4&-1\end{bmatrix},$$

$$(\boldsymbol{A}-\boldsymbol{B})(\boldsymbol{A}+\boldsymbol{B})=\left(\begin{bmatrix}3&4\\-1&-2\end{bmatrix}-\begin{bmatrix}1&1\\-3&-2\end{bmatrix}\right)\left(\begin{bmatrix}3&4\\-1&-2\end{bmatrix}+\begin{bmatrix}1&1\\-3&-2\end{bmatrix}\right)$$

$$=\begin{bmatrix}2&3\\2&0\end{bmatrix}\begin{bmatrix}4&5\\-4&-4\end{bmatrix}=\begin{bmatrix}-4&-2\\8&10\end{bmatrix}.$$

> **注** 本题的结果表明 $\boldsymbol{A}^2-\boldsymbol{B}^2\neq(\boldsymbol{A}-\boldsymbol{B})(\boldsymbol{A}+\boldsymbol{B})$，这是因为由乘法的分配律，有
>
> $$(\boldsymbol{A}-\boldsymbol{B})(\boldsymbol{A}+\boldsymbol{B})=\boldsymbol{A}^2+\boldsymbol{A}\boldsymbol{B}-\boldsymbol{B}\boldsymbol{A}-\boldsymbol{B}^2.$$
>
> 由于矩阵乘法无交换律，即在一般情况下，$\boldsymbol{A}\boldsymbol{B}\neq\boldsymbol{B}\boldsymbol{A}$，故有上面不等式．类似地，一般情况下，对于任意 $n$ 阶矩阵 $\boldsymbol{A},\boldsymbol{B}$，有
>
> $$(\boldsymbol{A}\pm\boldsymbol{B})^2\neq\boldsymbol{A}^2\pm2\boldsymbol{A}\boldsymbol{B}+\boldsymbol{B}^2,$$
>
> $$(\boldsymbol{A}\pm\boldsymbol{B})^3\neq\boldsymbol{A}^3\pm3\boldsymbol{A}^2\boldsymbol{B}+3\boldsymbol{A}\boldsymbol{B}^2\pm\boldsymbol{B}^3.$$
>
> 但任意 $n$ 阶矩阵 $\boldsymbol{A}$ 与 $n$ 阶单位矩阵 $\boldsymbol{E}$ 可交换，故总有

$$\boldsymbol{A}^2-\boldsymbol{E}=(\boldsymbol{A}-\boldsymbol{E})(\boldsymbol{A}+\boldsymbol{E}),$$

$$(\boldsymbol{A}\pm\boldsymbol{E})^2=\boldsymbol{A}^2\pm2\boldsymbol{A}+\boldsymbol{E},$$

$$(\boldsymbol{A}\pm\boldsymbol{E})^3=\boldsymbol{A}^3\pm3\boldsymbol{A}^2+3\boldsymbol{A}\pm\boldsymbol{E}.$$

可见当且仅当矩阵乘积可交换时，我们学习过的代数公式才可扩展到矩阵的情况．

**2.2**（C）**解** 矩阵 $\boldsymbol{A}$ 的多项式是将多项式 $f(x)$ 中变量 $x$ 用矩阵 $\boldsymbol{A}$ 置换得到，注意其中常数项改为 $3\boldsymbol{A}^0=3\boldsymbol{E}$，计算要严格按照先做幂和数乘运算，再做加法运算的顺序．

$$f(\boldsymbol{A})=\begin{bmatrix}2&-1\\-3&3\end{bmatrix}\begin{bmatrix}2&-1\\-3&3\end{bmatrix}-5\begin{bmatrix}2&-1\\-3&3\end{bmatrix}+3\begin{bmatrix}1&0\\0&1\end{bmatrix}$$

$$=\begin{bmatrix}7&-5\\-15&12\end{bmatrix}-\begin{bmatrix}10&-5\\-15&15\end{bmatrix}+\begin{bmatrix}3&0\\0&3\end{bmatrix}=\begin{bmatrix}0&0\\0&0\end{bmatrix},$$

故选（C）．

**2.3**（D）**解** 因为 $\boldsymbol{A}\boldsymbol{B}\boldsymbol{C}=\boldsymbol{E}$，即 $\boldsymbol{A}(\boldsymbol{B}\boldsymbol{C})=\boldsymbol{E}$，故方阵 $\boldsymbol{A}$ 与 $\boldsymbol{B}\boldsymbol{C}$ 互为逆矩阵，从而有 $(\boldsymbol{B}\boldsymbol{C})\boldsymbol{A}=\boldsymbol{E}$，即 $\boldsymbol{B}\boldsymbol{C}\boldsymbol{A}=\boldsymbol{E}$．

> **注** 实际上，$\boldsymbol{A}\boldsymbol{B}\boldsymbol{C}=\boldsymbol{E}\Leftrightarrow\boldsymbol{B}\boldsymbol{C}\boldsymbol{A}=\boldsymbol{E}\Leftrightarrow\boldsymbol{C}\boldsymbol{A}\boldsymbol{B}=\boldsymbol{E}$，把 $\boldsymbol{A}$，$\boldsymbol{B}$，$\boldsymbol{C}$ 顺时针围成一圈，任意三者顺时针相乘都等于 $\boldsymbol{E}$．

**2.4**（B）**解** 将 $\boldsymbol{A}$ 的第 2 行加到第 1 行得到 $\boldsymbol{B}$，即

$$\boldsymbol{B}=\begin{bmatrix}1&1&0\\0&1&0\\0&0&1\end{bmatrix}\boldsymbol{A}=\boldsymbol{P}\boldsymbol{A}.$$

将 $\boldsymbol{B}$ 的第 1 列的 $-1$ 倍加到第 2 列得到 $\boldsymbol{C}$，即

$$\boldsymbol{C}=\boldsymbol{B}\begin{bmatrix}1&-1&0\\0&1&0\\0&0&1\end{bmatrix}\overset{\text{记}}{=}\boldsymbol{B}\boldsymbol{Q}.$$

因

$$\boldsymbol{P}\boldsymbol{Q}=\begin{bmatrix}1&1&0\\0&1&0\\0&0&1\end{bmatrix}\begin{bmatrix}1&-1&0\\0&1&0\\0&0&1\end{bmatrix}=\begin{bmatrix}1&0&0\\0&1&0\\0&0&1\end{bmatrix}=\boldsymbol{E},$$

故 $\boldsymbol{Q}=\boldsymbol{P}^{-1}$，从而有 $\boldsymbol{C}=\boldsymbol{B}\boldsymbol{Q}=\boldsymbol{B}\boldsymbol{P}^{-1}=\boldsymbol{P}\boldsymbol{A}\boldsymbol{P}^{-1}$，故应选（B）．

**2.5**（B）**解** 由 $r(\boldsymbol{A}^*)=1$，则 $r(\boldsymbol{A})=2$．对 $\boldsymbol{A}$ 作初等变换，有

$$\boldsymbol{A}=\begin{bmatrix}a&b&b\\b&a&b\\b&b&a\end{bmatrix}\xrightarrow[(-1)\text{ 倍加至}]{(-1)\text{ 倍加至}}\begin{bmatrix}a&b&b\\b-a&a-b&0\\b-a&0&a-b\end{bmatrix}\xrightarrow{1\text{ 倍加至}}\begin{bmatrix}a+2b&b&b\\0&a-b&0\\0&0&a-b\end{bmatrix}.$$

$r(\boldsymbol{A})=2\Leftrightarrow a\neq b$ 且 $a=-2b$，因 $b\neq0$，故 $a=-2b(a\neq0)$．

**2.6**（A）**解** 由 $\boldsymbol{A}\boldsymbol{B}=\boldsymbol{O}$，得 $r(\boldsymbol{A})+r(\boldsymbol{B})\leqslant3$，$\boldsymbol{B}$ 是非零矩阵，故 $r(\boldsymbol{B})\geqslant1$．

$$\boldsymbol{A}=\begin{bmatrix}1&2&t\\3&t&18\\2&4&2t\\1&8-t&4t-18\end{bmatrix}\xrightarrow[(-2)\text{ 倍加至}]{(-3)\text{ 倍加至},(-1)\text{ 倍加至}}\begin{bmatrix}1&2&t\\0&t-6&18-3t\\0&0&0\\0&6-t&3t-18\end{bmatrix}\xrightarrow{1\text{ 倍加至}}\begin{bmatrix}1&2&t\\0&t-6&18-3t\\0&0&0\\0&0&0\end{bmatrix}.$$

当 $t\neq6$ 时，$r(\boldsymbol{A})=2$，则 $r(\boldsymbol{B})=1$，故（A）成立，（C）不成立；

当 $t=6$ 时，$r(\boldsymbol{A})=1$，则 $r(\boldsymbol{B})=1$ 或 $r(\boldsymbol{B})=2$，故（B），（D）不成立．

**2.7** $(-6)^{n-1}\begin{bmatrix}1&2&-1\\-2&-4&2\\3&6&-3\end{bmatrix}$　**解**

$$\boldsymbol{A}=\begin{bmatrix}1&2&-1\\-2&-4&2\\3&6&-3\end{bmatrix}=\begin{bmatrix}1\\-2\\3\end{bmatrix}[1,2,-1]\overset{\text{记}}{=}\boldsymbol{\alpha}\boldsymbol{\beta}^{\mathrm{T}},$$

则

$$\boldsymbol{A}^n=(\boldsymbol{\alpha}\boldsymbol{\beta}^{\mathrm{T}})^n=(\boldsymbol{\alpha}\boldsymbol{\beta}^{\mathrm{T}})(\boldsymbol{\alpha}\boldsymbol{\beta}^{\mathrm{T}})\cdots(\boldsymbol{\alpha}\boldsymbol{\beta}^{\mathrm{T}})=\boldsymbol{\alpha}(\boldsymbol{\beta}^{\mathrm{T}}\boldsymbol{\alpha})\cdots(\boldsymbol{\beta}^{\mathrm{T}}\boldsymbol{\alpha})\boldsymbol{\beta}^{\mathrm{T}}=(\boldsymbol{\beta}^{\mathrm{T}}\boldsymbol{\alpha})^{n-1}\boldsymbol{\alpha}\boldsymbol{\beta}^{\mathrm{T}},$$

其中 $\boldsymbol{\beta}^{\mathrm{T}}\boldsymbol{\alpha}=[1,2,-1]\begin{bmatrix}1\\-2\\3\end{bmatrix}=-6$，故 $\boldsymbol{A}^n=(-6)^{n-1}\begin{bmatrix}1&2&-1\\-2&-4&2\\3&6&-3\end{bmatrix}$．

**2.8** $\begin{cases}2^{k-1}\begin{bmatrix}1&0&-1\\0&2&0\\-1&0&1\end{bmatrix},&n=2k,\\2^k\begin{bmatrix}0&1&0\\1&0&-1\\0&-1&0\end{bmatrix},&n=2k+1,\end{cases}\quad k=1,2,\cdots.$　**解** 因为

$$\boldsymbol{A}^2=\boldsymbol{A}\boldsymbol{A}=\begin{bmatrix}0&1&0\\1&0&-1\\0&-1&0\end{bmatrix}\begin{bmatrix}0&1&0\\1&0&-1\\0&-1&0\end{bmatrix}=\begin{bmatrix}1&0&-1\\0&2&0\\-1&0&1\end{bmatrix},$$

$$\boldsymbol{A}^3=\boldsymbol{A}^2\boldsymbol{A}=\begin{bmatrix}1&0&-1\\0&2&0\\-1&0&1\end{bmatrix}\begin{bmatrix}0&1&0\\1&0&-1\\0&-1&0\end{bmatrix}=\begin{bmatrix}0&2&0\\2&0&-2\\0&-2&0\end{bmatrix}=2\boldsymbol{A},$$

$$\boldsymbol{A}^4=\boldsymbol{A}^3\boldsymbol{A}=2\boldsymbol{A}\boldsymbol{A}=2\boldsymbol{A}^2,$$

所以

$$\boldsymbol{A}^n=\begin{cases}2^{k-1}\boldsymbol{A}^2,&n=2k,\\2^k\boldsymbol{A},&n=2k+1,\end{cases}\quad k=1,2,\cdots.$$

**2.9** $\dfrac12(\boldsymbol{A}+2\boldsymbol{E})$　**解** 本题考查的要点是矩阵的简单运算．给出某矩阵方程，来求某矩阵（或其逆矩阵）的表达式，或给出某数值矩阵，来求另一个与此相关的矩阵或其逆矩阵的具体答案，是常考题．本题是其中比较容易的一种形式．最简单的做法是，将一定倍数的 $\boldsymbol{E}$ 移到等号右边，使左边留下的项能提出因式 $\boldsymbol{A}-\boldsymbol{E}$．按此思路，将原式写成 $\boldsymbol{A}^2+\boldsymbol{A}-2\boldsymbol{E}=2\boldsymbol{E}$，即 $(\boldsymbol{A}-\boldsymbol{E})(\boldsymbol{A}+2\boldsymbol{E})=2\boldsymbol{E}$．从而

$$(\boldsymbol{A}-\boldsymbol{E})^{-1}=\frac12(\boldsymbol{A}+2\boldsymbol{E}).$$

**2.10** $\begin{bmatrix}1&0&0&0\\-1&2&0&0\\0&-2&3&0\\0&0&-3&4\end{bmatrix}$　**解** 因为

$$\boldsymbol{B}+\boldsymbol{E}=(\boldsymbol{E}+\boldsymbol{A})^{-1}(\boldsymbol{E}-\boldsymbol{A})+\boldsymbol{E}$$

$$=(\boldsymbol{E}+\boldsymbol{A})^{-1}(\boldsymbol{E}-\boldsymbol{A}+\boldsymbol{E}+\boldsymbol{A})$$

$$=2(\boldsymbol{E}+\boldsymbol{A})^{-1},$$

所以

$$(\boldsymbol{E}+\boldsymbol{B})^{-1}=\frac12(\boldsymbol{E}+\boldsymbol{A})=\begin{bmatrix}1&0&0&0\\-1&2&0&0\\0&-2&3&0\\0&0&-3&4\end{bmatrix}.$$

**2.11** $\dfrac{\sqrt3}{3}$　**解** 由矩阵 $\boldsymbol{A}$ 与 $\boldsymbol{A}^*$ 之间的关系，有 $\boldsymbol{A}\boldsymbol{A}^*=\boldsymbol{A}^*\boldsymbol{A}=|\boldsymbol{A}|\boldsymbol{E}$，其中 $\boldsymbol{E}$ 为 3 阶单位矩阵．由题设 $\boldsymbol{A}^*=\boldsymbol{A}^{\mathrm{T}}$，得 $\boldsymbol{A}\boldsymbol{A}^{\mathrm{T}}=\boldsymbol{A}^{\mathrm{T}}\boldsymbol{A}=|\boldsymbol{A}|\boldsymbol{E}$．两边取行列式有 $|\boldsymbol{A}|^2=|\boldsymbol{A}|^3$，从而 $|\boldsymbol{A}|=0$ 或 1．又由题设 $a_{11}=a_{12}=a_{13}>0$ 知，将 $|\boldsymbol{A}|$ 按第一行展开，得 $|\boldsymbol{A}|=a_{11}^2+a_{12}^2+a_{13}^2=3a_{11}^2$，从而 $|\boldsymbol{A}|\neq0$，即 $|\boldsymbol{A}|=1$．故 $3a_{11}^2=1$，即 $a_{11}=\dfrac{\sqrt3}{3}$．

**2.12** $2$　**解** 矩阵 $\boldsymbol{A}$，$\boldsymbol{B}$ 等价 $\Leftrightarrow r(\boldsymbol{A})=r(\boldsymbol{B})$．

因为 $r(\boldsymbol{B})=r\begin{bmatrix}1&1&0\\0&-1&1\\1&0&1\end{bmatrix}=2$，所以 $|\boldsymbol{A}|=\begin{vmatrix}a&-1&-1\\-1&a&-1\\-1&-1&a\end{vmatrix}=(a-2)(a+1)^2=0$．

当 $a=-1$ 时，$r(\boldsymbol{A})=1$；当 $a=2$ 时，$r(\boldsymbol{A})=2$．所以当 $a=2$ 时，矩阵 $\boldsymbol{A}$ 和 $\boldsymbol{B}$ 等价．

**2.13** **证明**（1）$\boldsymbol{A}^{\mathrm{T}}=(\boldsymbol{E}-2\boldsymbol{\xi}\boldsymbol{\xi}^{\mathrm{T}})^{\mathrm{T}}=\boldsymbol{E}^{\mathrm{T}}-2(\boldsymbol{\xi}\boldsymbol{\xi}^{\mathrm{T}})^{\mathrm{T}}=\boldsymbol{E}-2\boldsymbol{\xi}\boldsymbol{\xi}^{\mathrm{T}}=\boldsymbol{A}$，故 $\boldsymbol{A}$ 是对称矩阵．

（2）

$$\boldsymbol{A}^2=(\boldsymbol{E}-2\boldsymbol{\xi}\boldsymbol{\xi}^{\mathrm{T}})(\boldsymbol{E}-2\boldsymbol{\xi}\boldsymbol{\xi}^{\mathrm{T}})=\boldsymbol{E}-2\boldsymbol{\xi}\boldsymbol{\xi}^{\mathrm{T}}-2\boldsymbol{\xi}\boldsymbol{\xi}^{\mathrm{T}}+4\boldsymbol{\xi}\boldsymbol{\xi}^{\mathrm{T}}\boldsymbol{\xi}\boldsymbol{\xi}^{\mathrm{T}}$$

$$=\boldsymbol{E}-4\boldsymbol{\xi}\boldsymbol{\xi}^{\mathrm{T}}+4\boldsymbol{\xi}(\boldsymbol{\xi}^{\mathrm{T}}\boldsymbol{\xi})\boldsymbol{\xi}^{\mathrm{T}}=\boldsymbol{E}.$$

> **注** 由这个例子知，$\boldsymbol{A}^{\mathrm{T}}=\boldsymbol{A}$，$\boldsymbol{A}^2=\boldsymbol{E}$，得 $\boldsymbol{A}\boldsymbol{A}^{\mathrm{T}}=\boldsymbol{E}$，这便是第 3 讲中要介绍的正交矩阵．

**2.14** **解** 显然 $\boldsymbol{A}$ 可逆，在方程两端右边乘 $\boldsymbol{A}^{-1}$，得

$$\boldsymbol{A}^{-1}\boldsymbol{B}=6\boldsymbol{E}+\boldsymbol{B},$$

即

$$(\boldsymbol{A}^{-1}-\boldsymbol{E})\boldsymbol{B}=6\boldsymbol{E},\quad\boldsymbol{B}=6(\boldsymbol{A}^{-1}-\boldsymbol{E})^{-1}.$$

又

$$\boldsymbol{A}^{-1}=\begin{bmatrix}3&0&0\\0&4&0\\0&0&5\end{bmatrix},\quad\boldsymbol{A}^{-1}-\boldsymbol{E}=\begin{bmatrix}2&0&0\\0&3&0\\0&0&4\end{bmatrix},\quad(\boldsymbol{A}^{-1}-\boldsymbol{E})^{-1}=\begin{bmatrix}\dfrac12&0&0\\0&\dfrac13&0\\0&0&\dfrac14\end{bmatrix},$$

故

$$\boldsymbol{B}=6(\boldsymbol{A}^{-1}-\boldsymbol{E})^{-1}=\begin{bmatrix}3&0&0\\0&2&0\\0&0&\dfrac32\end{bmatrix}.$$

**2.15** **解** 因 $(\boldsymbol{E}-\boldsymbol{C}^{-1}\boldsymbol{B})^{\mathrm{T}}\boldsymbol{C}^{\mathrm{T}}=\bigl[\boldsymbol{C}(\boldsymbol{E}-\boldsymbol{C}^{-1}\boldsymbol{B})\bigr]^{\mathrm{T}}=(\boldsymbol{C}-\boldsymbol{B})^{\mathrm{T}}$，故

$$\boldsymbol{A}(\boldsymbol{E}-\boldsymbol{C}^{-1}\boldsymbol{B})^{\mathrm{T}}\boldsymbol{C}^{\mathrm{T}}=\boldsymbol{A}(\boldsymbol{C}-\boldsymbol{B})^{\mathrm{T}},$$

从而

$$\boldsymbol{A}(\boldsymbol{C}-\boldsymbol{B})^{\mathrm{T}}-\boldsymbol{A}=\boldsymbol{E},$$

则

$$\boldsymbol{A}\bigl[(\boldsymbol{C}-\boldsymbol{B})^{\mathrm{T}}-\boldsymbol{E}\bigr]=\boldsymbol{A}(\boldsymbol{C}-\boldsymbol{B}-\boldsymbol{E})^{\mathrm{T}}=\boldsymbol{E}.$$

故

$$\boldsymbol{A}=\bigl[(\boldsymbol{C}-\boldsymbol{B}-\boldsymbol{E})^{\mathrm{T}}\bigr]^{-1},$$

将 $\boldsymbol{C}$，$\boldsymbol{B}$，$\boldsymbol{E}$ 代入上式，得

$$\boldsymbol{A}=\left[\left(\begin{bmatrix}2&1&3&4\\0&2&1&3\\0&0&2&1\\0&0&0&2\end{bmatrix}-\begin{bmatrix}0&-1&0&0\\0&0&-1&0\\0&0&0&-1\\0&0&0&0\end{bmatrix}-\begin{bmatrix}1&0&0&0\\0&1&0&0\\0&0&1&0\\0&0&0&1\end{bmatrix}\right)^{\mathrm{T}}\right]^{-1}$$

$$=\left(\begin{bmatrix}1&2&3&4\\0&1&2&3\\0&0&1&2\\0&0&0&1\end{bmatrix}^{\mathrm{T}}\right)^{-1}=\begin{bmatrix}1&0&0&0\\2&1&0&0\\3&2&1&0\\4&3&2&1\end{bmatrix}^{-1}=\begin{bmatrix}1&0&0&0\\-2&1&0&0\\1&-2&1&0\\0&1&-2&1\end{bmatrix}.$$

> **注** 再次提醒考生：解这类矩阵方程，应先将方程变形，再化简，最后代入具体数值矩阵进行运算．因为通过化简可使步骤清晰，并减少计算量．评分标准也是化简有化简的分数，计算有计算的分数，按步骤给分．
