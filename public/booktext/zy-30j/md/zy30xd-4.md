# 第4讲 线性方程组

> 本讲已对照原书扫描件逐页校对，公式改用 LaTeX 重排；原书插图以文字图注保留。

## 基础知识结构

- ① 齐次线性方程组
  - 有解的条件
  - 解的性质
  - 基础解系和解的结构
  - ★★ 求解方法与步骤（通法）：需要熟练掌握，属于必考知识点
- ② 非齐次线性方程组
  - 有解的条件
  - 解的性质
  - 求解方法与步骤（通法）：需要熟练掌握求解步骤，注重强化计算能力
- 两个方程组的公共解
- 同解方程组

（这部分主要考查求解，平时多注意提升计算能力．）

## 基础内容精讲

### 一、线性方程组与向量组其实是一回事

我们来看一般的非齐次线性方程组

$$\begin{cases}
a_{11}x_1+a_{12}x_2+\cdots+a_{1n}x_n=b_1,\\
a_{21}x_1+a_{22}x_2+\cdots+a_{2n}x_n=b_2,\\
\cdots\cdots\\
a_{m1}x_1+a_{m2}x_2+\cdots+a_{mn}x_n=b_m,
\end{cases}$$

该方程组的系数矩阵（由未知数 $x_i$ 前的系数 $a_{ij}$ 组成的矩阵）

$$\boldsymbol{A}=\begin{bmatrix}a_{11}&a_{12}&\cdots&a_{1n}\\a_{21}&a_{22}&\cdots&a_{2n}\\\vdots&\vdots&&\vdots\\a_{m1}&a_{m2}&\cdots&a_{mn}\end{bmatrix}$$

就是若干个列向量拼成的，且其增广矩阵（系数矩阵；自由项：由方程组等号右边的 $b_i$ 组成的列向量）

$$[\boldsymbol{A}\vdots\boldsymbol{b}]=\begin{bmatrix}a_{11}&a_{12}&\cdots&a_{1n}&b_1\\a_{21}&a_{22}&\cdots&a_{2n}&b_2\\\vdots&\vdots&&\vdots&\vdots\\a_{m1}&a_{m2}&\cdots&a_{mn}&b_m\end{bmatrix}$$

就是系数矩阵再添加一个列向量拼成的，即增广矩阵 $[\boldsymbol{A}\vdots\boldsymbol{b}]=[$ 系数矩阵 $:$ 自由项 $]$．

仔细观察，把上述方程组写成向量的形式便不难看出，该方程组的未知数就是向量组中各成员的系数：

$$x_1\boldsymbol{\alpha}_1+x_2\boldsymbol{\alpha}_2+\cdots+x_n\boldsymbol{\alpha}_n=\boldsymbol{\beta},$$

即向量的线性组合．

**理解**：$(x_1,x_2,\cdots,x_n)^{\mathrm{T}}$ 为非齐次方程组的解向量，则解向量的各分量 $x_1,x_2,\cdots,x_n$ 为向量组 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_n$ 表示向量 $\boldsymbol{\beta}$ 的组合系数．

其中

$$\boldsymbol{\alpha}_j=\begin{bmatrix}a_{1j}\\a_{2j}\\\vdots\\a_{mj}\end{bmatrix},\ j=1,2,\cdots,n,\quad \boldsymbol{\beta}=\begin{bmatrix}b_1\\b_2\\\vdots\\b_m\end{bmatrix}.$$

（上一讲向量组已经解决了形式上的问题，这一讲主要落实到求解具体数字．）

所以从本质上说，方程组问题就是向量组问题，方程组和向量组是同一个问题的两种表现形式，其本质一样，所以解决方法也一样．

求解线性方程组，就是对增广矩阵作初等行变换，化成行阶梯形矩阵，然后求解．这个基本方法贯穿这门课程始终．初等行变换不改变未知数的值，属于同解变换；目的是方便得出真实约束的个数并求未知数．

（仅数学一）可用解空间表示：用线性无关的向量（在方程组中称为“基础解系”）表示；（仅数学一）即向量空间中的基；也为解向量的极大线性无关组．

接下来，该方程组有无穷多解时，如何表示出所有的解？这又是某个（无穷）向量组用什么“代表”来表示的问题，这个“代表”就是基础解系．于是，解线性方程组便成了这一部分的关键．希望考生能发现：解方程组所得到的解 $x_1,x_2,\cdots,x_n$ 就是描述向量与向量之间关系的表示系数．

> **总结** $[x_1,x_2,\cdots,x_n]^{\mathrm{T}}$ 表示：
>
> ① 自由项 $\boldsymbol{\beta}$ 被 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_n$ 线性表示的组合系数；
>
> ②（仅数学一）$\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_n$ 在基下的坐标；
>
> ③ 方程组的解．
>
> （不同场合下，有不同的名字．）

### 二、齐次线性方程组

方程组

$$\begin{cases}
a_{11}x_1+a_{12}x_2+\cdots+a_{1n}x_n=0,\\
a_{21}x_1+a_{22}x_2+\cdots+a_{2n}x_n=0,\\
\cdots\cdots\\
a_{m1}x_1+a_{m2}x_2+\cdots+a_{mn}x_n=0
\end{cases}\quad(\mathrm{I})$$

称为 $m$ 个方程，$n$ 个未知量的齐次线性方程组．

其向量形式为

$$x_1\boldsymbol{\alpha}_1+x_2\boldsymbol{\alpha}_2+\cdots+x_n\boldsymbol{\alpha}_n=\boldsymbol{0},$$

即向量组的线性组合为零向量．若只有 $x_1,x_2,\cdots,x_n$ 全为 $0$ 时才为零向量，则称向量组 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_n$ 线性无关；反之，如果 $x_1,x_2,\cdots,x_n$ 存在一组不全为 $0$ 的数，使等式成立，则称 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_n$ 线性相关．

其中

$$\boldsymbol{\alpha}_j=\begin{bmatrix}a_{1j}\\a_{2j}\\\vdots\\a_{mj}\end{bmatrix},\ j=1,2,\cdots,n.$$

其矩阵形式为

$$\boldsymbol{A}_{m\times n}\boldsymbol{x}=\boldsymbol{0},$$

其中

$$\boldsymbol{A}_{m\times n}=\begin{bmatrix}a_{11}&a_{12}&\cdots&a_{1n}\\a_{21}&a_{22}&\cdots&a_{2n}\\\vdots&\vdots&&\vdots\\a_{m1}&a_{m2}&\cdots&a_{mn}\end{bmatrix},\quad \boldsymbol{x}=\begin{bmatrix}x_1\\x_2\\\vdots\\x_n\end{bmatrix}.$$

#### 1. 有解的条件

① 当 $r(\boldsymbol{A})=n$（$\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_n$ 线性无关）时，方程组（I）有唯一零解；

**理解**：$\boldsymbol{A}_{m\times n}$（$m$ 行 $n$ 列），当 $r(\boldsymbol{A})=n$ 时，$\boldsymbol{A}$ 的列向量组满秩，所以 $\boldsymbol{A}\boldsymbol{x}=\boldsymbol{0}$ 只有唯一解，又因为齐次方程组必有零解，故方程组 $\boldsymbol{A}\boldsymbol{x}=\boldsymbol{0}$ 只有零解．此外，从向量组的线性表示的角度看，$\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_n$ 是线性无关的，故只有组合系数 $x_1,x_2,\cdots,x_n$ 全为 $0$ 时，才能表示零向量．

② 当 $r(\boldsymbol{A})=r<n$（$\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_n$ 线性相关）时，方程组（I）有非零解（无穷多解），且有 $n-r$ 个线性无关解．主要考查有非零解的情形．

**理解**：当 $r(\boldsymbol{A})<n$ 时，列向量组 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_n$ 是线性相关的，$\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_n$ 在线性表示为零向量时，$x_1,x_2,\cdots,x_n$ 可以不全为零，即 $\boldsymbol{A}\boldsymbol{x}=\boldsymbol{0}$ 存在非零解，而非零解一定有无穷多个，因为真实约束小于未知数的个数，所以有 $n-r(\boldsymbol{A})$ 个自由变量取值是不受限制的．

自由变量的个数 $s=n-r(\boldsymbol{A})$：未知量的个数（也称自由度）减真实约束的个数（一个真实约束限制一个变量）；（仅数学一）也称解空间的维数；即基础解系所含向量的个数．

#### 2. 解的性质

① 若 $\boldsymbol{A}\boldsymbol{\xi}_1=\boldsymbol{0}$，$\boldsymbol{A}\boldsymbol{\xi}_2=\boldsymbol{0}$，则 $\boldsymbol{A}(k_1\boldsymbol{\xi}_1+k_2\boldsymbol{\xi}_2)=\boldsymbol{0}$，其中 $k_1,k_2$ 是任意常数．

**理解**：齐次线性方程组的解向量线性组合后形成的新向量仍是该方程组的解．

② 类消去律：若 $\boldsymbol{A}_{m\times n}$，$r(\boldsymbol{A})=n$，$\boldsymbol{A}\boldsymbol{B}=\boldsymbol{A}\boldsymbol{C}$，则 $\boldsymbol{B}=\boldsymbol{C}$．

> **注** 证 因 $r(\boldsymbol{A})=n$，$\boldsymbol{A}$ 列满秩，于是 $n-r(\boldsymbol{A})=0$，$\boldsymbol{A}\boldsymbol{x}=\boldsymbol{0}$ 只有零解，故由 $\boldsymbol{A}\boldsymbol{B}=\boldsymbol{A}\boldsymbol{C}$，有 $\boldsymbol{A}(\boldsymbol{B}-\boldsymbol{C})=\boldsymbol{0}$，于是 $\boldsymbol{B}=\boldsymbol{C}$．形式上好像在等号两边消去 $\boldsymbol{A}$，故称类消去律．

#### 3. 基础解系和解的结构

（$r(\boldsymbol{A})<n$）

(1) 基础解系：设 $\boldsymbol{\xi}_1,\boldsymbol{\xi}_2,\cdots,\boldsymbol{\xi}_{n-r}$ 满足

① 是方程组 $\boldsymbol{A}\boldsymbol{x}=\boldsymbol{0}$ 的解；② 线性无关；③ 方程组 $\boldsymbol{A}\boldsymbol{x}=\boldsymbol{0}$ 的任一解均可由 $\boldsymbol{\xi}_1,\boldsymbol{\xi}_2,\cdots,\boldsymbol{\xi}_{n-r}$ 线性表示，则称 $\boldsymbol{\xi}_1,\boldsymbol{\xi}_2,\cdots,\boldsymbol{\xi}_{n-r}$ 为 $\boldsymbol{A}\boldsymbol{x}=\boldsymbol{0}$ 的基础解系．

（系数矩阵的秩（真实约束的个数）$<$ 未知数的个数时，出现了自由变量，即有无穷多解，这无穷多解无法一一列举，只有通过基础解系来表示．）

个数为 $s=n-r(\boldsymbol{A})$．

（仅数学一）表示“解空间”：$\boldsymbol{A}\boldsymbol{x}=\boldsymbol{0}$ 的所有解的集合构成一个“解空间”．

(2) 通解：设 $\boldsymbol{\xi}_1,\boldsymbol{\xi}_2,\cdots,\boldsymbol{\xi}_{n-r}$ 是 $\boldsymbol{A}\boldsymbol{x}=\boldsymbol{0}$ 的基础解系，则 $k_1\boldsymbol{\xi}_1+k_2\boldsymbol{\xi}_2+\cdots+k_{n-r}\boldsymbol{\xi}_{n-r}$ 是方程组 $\boldsymbol{A}\boldsymbol{x}=\boldsymbol{0}$ 的通解，其中 $k_1,k_2,\cdots,k_{n-r}$ 是任意常数．

（仅数学一）$\boldsymbol{\xi}_1,\boldsymbol{\xi}_2,\cdots,\boldsymbol{\xi}_{n-r}$ 为解空间的基，解空间内的任意一个向量都可以通过基来线性表示，所以可用基础解系来表示方程组 $\boldsymbol{A}\boldsymbol{x}=\boldsymbol{0}$ 的所有解向量，即

$$\boldsymbol{x}=k_1\boldsymbol{\xi}_1+k_2\boldsymbol{\xi}_2+\cdots+k_{n-r}\boldsymbol{\xi}_{n-r}.$$

#### 4. 求解方法与步骤

（必须是行变换，因为行变换不改变各向量间的系数，属于同解变换．）

① 将系数矩阵 $\boldsymbol{A}$ 作初等行变换化成行阶梯形矩阵 $\boldsymbol{B}$（或行最简阶梯形矩阵 $\boldsymbol{B}$），（初等行变换将方程组化为同解方程组，故 $\boldsymbol{A}\boldsymbol{x}=\boldsymbol{0}$ 和 $\boldsymbol{B}\boldsymbol{x}=\boldsymbol{0}$ 同解，只需解 $\boldsymbol{B}\boldsymbol{x}=\boldsymbol{0}$ 即可．）阶梯数为 $r$，并记 $r(\boldsymbol{A})=r$，

$$\boldsymbol{A}\xrightarrow{\text{初等行变换}}\boldsymbol{B}=\begin{bmatrix}c_{11}&c_{12}&\cdots&c_{1r}&\cdots&c_{1n}\\0&c_{22}&\cdots&c_{2r}&\cdots&c_{2n}\\\vdots&\vdots&&\vdots&&\vdots\\0&0&\cdots&c_{rr}&\cdots&c_{rm}\\0&0&\cdots&0&\cdots&0\\\vdots&\vdots&&\vdots&&\vdots\\0&0&\cdots&0&\cdots&0\end{bmatrix}_{m\times n},$$

（理解：矩阵的行向量组的秩与列向量组的秩是相等的，也等于矩阵的秩；阶梯数为真实约束个数，即为行向量组的秩．其中前 $r$ 列系数为非自由变量，剩余列系数为自由变量．）

其中，$m$ 是原方程组中方程个数，$n$ 是未知量个数．

② 按列找出一个秩为 $r$ 的子矩阵，剩余列位置的未知数设为自由变量，共 $n-r(\boldsymbol{A})$ 个自由变量．

③ 按基础解系定义求出 $\boldsymbol{\xi}_1,\boldsymbol{\xi}_2,\cdots,\boldsymbol{\xi}_{n-r}$，并写出通解．

即 $\boldsymbol{x}=k_1\boldsymbol{\xi}_1+k_2\boldsymbol{\xi}_2+\cdots+k_{n-r}\boldsymbol{\xi}_{n-r}$（$k_1,k_2,\cdots,k_{n-r}$ 为任意常数）．

**例 4.1** 求齐次线性方程组

$$\begin{cases}
x_1+x_2-3x_4-x_5=0,\\
x_1-x_2+2x_3-x_4=0,\\
4x_1-2x_2+6x_3+3x_4-4x_5=0,\\
2x_1+4x_2-2x_3+4x_4-7x_5=0
\end{cases}$$

的通解．

（注重掌握思路和方法，切忌用中学的消元代入法来做．）

**解** 将系数矩阵作初等行变换，化成行阶梯形矩阵．

$$\boldsymbol{A}=\begin{bmatrix}1&1&0&-3&-1\\1&-1&2&-1&0\\4&-2&6&3&-4\\2&4&-2&4&-7\end{bmatrix}\to\begin{bmatrix}1&1&0&-3&-1\\0&-2&2&2&1\\0&-6&6&15&0\\0&2&-2&10&-5\end{bmatrix}$$

$$\to\begin{bmatrix}1&1&0&-3&-1\\0&-2&2&2&1\\0&0&0&9&-3\\0&0&0&12&-4\end{bmatrix}\to\begin{bmatrix}1&1&0&-3&-1\\0&-2&2&2&1\\0&0&0&9&-3\\0&0&0&0&0\end{bmatrix}=\boldsymbol{B}.$$

（目的：化成行阶梯形矩阵后，方便看出矩阵的秩和判断哪些向量前的系数为自由变量；阶梯数为 $3$，即为真实约束的个数、矩阵的秩．确定秩为 $3$ 后，按列找出一个秩为 $3$ 的子矩阵，而其余列位置的未知数为自由变量，此阶梯数为 $3$，为行向量的秩，也等于矩阵的秩，故自由变量的个数为 $5-r(\boldsymbol{A})=5-3=2$．）

则 $\boldsymbol{A}\boldsymbol{x}=\boldsymbol{0}$ 和 $\boldsymbol{B}\boldsymbol{x}=\boldsymbol{0}$ 是同解方程组，且 $r(\boldsymbol{A})=r(\boldsymbol{B})=3$．

按列找出一个秩为 $3$ 的子矩阵，可取第一、二、四列，则剩余第三、五列位置的元素 $x_3,x_5$ 即设为自由未知量．

取自由未知量 $x_3=k_1$，$x_5=3k_2$，代入方程组得

（步骤 3：求基础解系（$\boldsymbol{\xi}_1,\boldsymbol{\xi}_2$）：① $s=n-r(\boldsymbol{A})$，确定基础解系中有几个向量；② 线性无关，取 $|\boldsymbol{A}_s|$（$s$ 阶子式）$\neq0$，即可确定线性无关的向量组；③ 是 $\boldsymbol{A}\boldsymbol{x}=\boldsymbol{0}$ 的解，$\boldsymbol{\xi}_1,\boldsymbol{\xi}_2$ 是与行向量垂直的向量．）

$$x_4=k_2,$$

$$x_2=x_3+x_4+\frac12x_5=k_1+\frac52k_2,$$

$$x_1=-x_2+3x_4+x_5=-k_1+\frac72k_2.$$

由此得通解

$$\begin{bmatrix}x_1\\x_2\\x_3\\x_4\\x_5\end{bmatrix}=\begin{bmatrix}-k_1+\frac72k_2\\k_1+\frac52k_2\\k_1+0\\0+k_2\\0+3k_2\end{bmatrix}=k_1\begin{bmatrix}-1\\1\\1\\0\\0\end{bmatrix}+k_2\begin{bmatrix}\frac72\\\frac52\\0\\1\\3\end{bmatrix},$$

其中 $k_1,k_2$ 是任意常数．

（自由变量的取值是随意的，但为保证基础解系是线性无关的，故 $x_3,x_5$ 的两次取值须不成比例，且为方便求解其他未知量，一般先定一个为 $1$，其余为 $0$．）

> **注** (1) 由阶梯形矩阵 $\boldsymbol{B}$ 知，未知量 $x_2,x_3$ 地位等同，同样 $x_4,x_5$ 的地位也等同，自由未知量也可以取为 $x_2,x_4$ 或 $x_2,x_5$ 或 $x_3,x_4$．
>
> (2) 方程组求解的回代过程也可以用初等行变换来实现，即对阶梯形矩阵 $\boldsymbol{B}$ 继续作初等行变换，化成行最简阶梯形矩阵．
>
> $$\boldsymbol{B}=\begin{bmatrix}1&1&0&-3&-1\\0&-2&2&2&1\\0&0&0&3&-1\\0&0&0&0&0\end{bmatrix}\to\begin{bmatrix}1&1&0&-3&-1\\0&1&-1&-1&-\frac12\\0&0&0&1&-\frac13\\0&0&0&0&0\end{bmatrix}$$

$$\to\begin{bmatrix}1&0&1&-2&-\frac12\\0&1&-1&-1&-\frac12\\0&0&0&1&-\frac13\\0&0&0&0&0\end{bmatrix}\to\begin{bmatrix}1&0&1&0&-\frac76\\0&1&-1&0&-\frac56\\0&0&0&1&-\frac13\\0&0&0&0&0\end{bmatrix}=\boldsymbol{C}.$$

取自由未知量 $x_3=k_1$，$x_5=3k_2$，则

$$x_4=k_2,\quad x_2=\frac52k_2+k_1,\quad x_1=\frac72k_2-k_1,$$

故通解为

$$\begin{bmatrix}x_1\\x_2\\x_3\\x_4\\x_5\end{bmatrix}=\begin{bmatrix}\frac72k_2-k_1\\\frac52k_2+k_1\\k_1\\k_2\\3k_2\end{bmatrix}=k_2\begin{bmatrix}\frac72\\\frac52\\0\\1\\3\end{bmatrix}+k_1\begin{bmatrix}-1\\1\\0\\0\\0\end{bmatrix},$$

其中 $k_1,k_2$ 是任意常数．

或者取自由未知量 $x_3=1,x_5=0$ 及 $x_3=0,x_5=3$ 分别代入，求得基础解系

$$\boldsymbol{\xi}_1=[-1,1,1,0,0]^{\mathrm{T}},\quad \boldsymbol{\xi}_2=\begin{bmatrix}\frac72\\\frac52\\0\\1\\3\end{bmatrix}^{\mathrm{T}},$$

故通解为 $k_1\boldsymbol{\xi}_1+k_2\boldsymbol{\xi}_2$，其中 $k_1,k_2$ 是任意常数．

**例 4.2** 与向量 $\boldsymbol{\alpha}_1=[2,-1,-3]$，$\boldsymbol{\alpha}_2=[-3,1,5]$ 都正交的单位向量 $\boldsymbol{\beta}^*=\underline{\hspace{2cm}}$．

**分析** 要使 $\boldsymbol{\beta}^*$ 与 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2$ 都正交，需满足 $\begin{cases}(\boldsymbol{\alpha}_1,\boldsymbol{\beta}^*)=0,\\(\boldsymbol{\alpha}_2,\boldsymbol{\beta}^*)=0.\end{cases}$

**解** 应填 $\pm\frac1{\sqrt6}[2,1,1]$．

设向量 $\boldsymbol{\beta}=[x_1,x_2,x_3]$ 与 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2$ 都正交，则有

$$\begin{cases}(\boldsymbol{\alpha}_1,\boldsymbol{\beta})=2x_1-x_2-3x_3=0,\\(\boldsymbol{\alpha}_2,\boldsymbol{\beta})=-3x_1+x_2+5x_3=0.\end{cases}\quad(*)$$

解方程组 $(*)$，由

$$\begin{bmatrix}2&-1&-3\\-3&1&5\end{bmatrix}\to\begin{bmatrix}-1&0&2\\-3&1&5\end{bmatrix}\to\begin{bmatrix}-1&0&2\\0&1&-1\end{bmatrix}$$

（初等行变换后，确定矩阵的秩和自由变量；求出基础解系：$s=3-2=1$，只有一个向量；线性无关，非零向量；是方程组的解，$\boldsymbol{\xi}_1=[2,1,1]$．）

解得 $\boldsymbol{\beta}=k[2,1,1]$，$k$ 是任意常数．

取 $\boldsymbol{\beta}^*=\frac{\pm\boldsymbol{\beta}}{\|\boldsymbol{\beta}\|}=\pm\frac1{\sqrt6}[2,1,1]$，则 $\boldsymbol{\beta}^*$ 为所求的与 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2$ 都正交的单位向量．

> 图 4-1：与 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2$ 都正交的单位向量有两个方向 $\boldsymbol{\beta}_1^*,\boldsymbol{\beta}_2^*$．

（注意：这里正交的单位向量 $\boldsymbol{\beta}^*$ 有两个方向，别忘了加正负号．）

> **注** 与 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2$ 都正交的单位向量有两个，即 $\boldsymbol{\beta}^*=\pm\frac{\boldsymbol{\beta}}{\|\boldsymbol{\beta}\|}$．

**例 4.3** 设 $\boldsymbol{A}=\begin{bmatrix}a_{11}&a_{12}&a_{13}\\a_{21}&a_{22}&a_{23}\end{bmatrix}$，$\boldsymbol{B}=\begin{bmatrix}b_{11}&b_{12}\\b_{21}&b_{22}\\b_{31}&b_{32}\end{bmatrix}$，若 $\boldsymbol{A}\boldsymbol{B}=\begin{bmatrix}1&0\\2&1\end{bmatrix}$，则齐次线性方程组 $\boldsymbol{A}\boldsymbol{x}=\boldsymbol{0}$，$\boldsymbol{B}\boldsymbol{y}=\boldsymbol{0}$ 线性无关解的个数分别是（　　）．

(A) $0,1$　　(B) $1,0$　　(C) $2,1$　　(D) $2,0$

**分析** 应熟知的重要结论：齐次线性方程组线性无关解的个数 $s=$ 未知量个数 $-$ 真实约束的个数 $=n-r$（系数矩阵的秩）．

**解** 应选 (B)．

齐次线性方程组线性无关解的个数取决于其系数矩阵的秩．

由 $\boldsymbol{A}\boldsymbol{B}=\begin{bmatrix}1&0\\2&1\end{bmatrix}$，知 $r(\boldsymbol{A}\boldsymbol{B})=2$，即有

$$2=r(\boldsymbol{A}\boldsymbol{B})\leqslant\min\{r(\boldsymbol{A}),r(\boldsymbol{B})\}\leqslant\min\{2,3\}.$$

因此 $r(\boldsymbol{A})=r(\boldsymbol{B})=2$，所以齐次线性方程组 $\boldsymbol{A}\boldsymbol{x}=\boldsymbol{0}$，$\boldsymbol{B}\boldsymbol{y}=\boldsymbol{0}$ 线性无关解的个数分别为 $3-r(\boldsymbol{A})=1$，$2-r(\boldsymbol{B})=0$，故本题应选 (B)．

**例 4.4** 设 $\boldsymbol{A}=[\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3,\boldsymbol{\alpha}_4]$ 是 4 阶矩阵，$\boldsymbol{A}^*$ 为 $\boldsymbol{A}$ 的伴随矩阵，若 $[1,0,1,0]^{\mathrm{T}}$ 是方程组 $\boldsymbol{A}\boldsymbol{x}=\boldsymbol{0}$ 的一个基础解系，则 $\boldsymbol{A}^*\boldsymbol{x}=\boldsymbol{0}$ 的基础解系可以为（　　）．

(A) $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_3$　　(B) $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2$　　(C) $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3$　　(D) $\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3,\boldsymbol{\alpha}_4$

**分析** 由题设，应想到一个重要结论：$\boldsymbol{A}\boldsymbol{A}^*=\boldsymbol{A}^*\boldsymbol{A}=|\boldsymbol{A}|\boldsymbol{E}$．

**解** 应选 (D)．

依题设，知 $r(\boldsymbol{A})=4-1=3$，$|\boldsymbol{A}|=0$，且 $r(\boldsymbol{A}^*)=1$．

又由 $\boldsymbol{A}^*\boldsymbol{A}=|\boldsymbol{A}|\boldsymbol{E}=\boldsymbol{O}$，知 $\boldsymbol{A}$ 的列向量都为方程组 $\boldsymbol{A}^*\boldsymbol{x}=\boldsymbol{0}$ 的解，由 $r(\boldsymbol{A}^*)=1$，知 $\boldsymbol{A}^*\boldsymbol{x}=\boldsymbol{0}$ 的基础解系由三个线性无关解构成．又因 $[1,0,1,0]^{\mathrm{T}}$ 是方程组 $\boldsymbol{A}\boldsymbol{x}=\boldsymbol{0}$ 的一个解，有 $1\boldsymbol{\alpha}_1+0\boldsymbol{\alpha}_2+1\boldsymbol{\alpha}_3+0\boldsymbol{\alpha}_4=\boldsymbol{0}$，知 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_3$ 线性相关，从而知 $\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3,\boldsymbol{\alpha}_4$ 或 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_4$ 是 $\boldsymbol{A}^*\boldsymbol{x}=\boldsymbol{0}$ 的一个基础解系，故选择 (D)．

**例 4.5** 设 $\boldsymbol{\xi}_1,\boldsymbol{\xi}_2,\boldsymbol{\xi}_3$ 是方程组 $\boldsymbol{A}\boldsymbol{x}=\boldsymbol{0}$ 的基础解系，则下列向量组中也是方程组 $\boldsymbol{A}\boldsymbol{x}=\boldsymbol{0}$ 的基础解系的是（　　）．

(A) $\boldsymbol{\xi}_1-\boldsymbol{\xi}_2,\boldsymbol{\xi}_2-\boldsymbol{\xi}_3,\boldsymbol{\xi}_3-\boldsymbol{\xi}_1$
(B) $\boldsymbol{\xi}_1+\boldsymbol{\xi}_2,\boldsymbol{\xi}_2-\boldsymbol{\xi}_3,\boldsymbol{\xi}_3+\boldsymbol{\xi}_1$
(C) $\boldsymbol{\xi}_1+\boldsymbol{\xi}_2-\boldsymbol{\xi}_3,\boldsymbol{\xi}_1+2\boldsymbol{\xi}_2+\boldsymbol{\xi}_3,2\boldsymbol{\xi}_1+3\boldsymbol{\xi}_2$
(D) $\boldsymbol{\xi}_1+\boldsymbol{\xi}_2,\boldsymbol{\xi}_2+\boldsymbol{\xi}_3,\boldsymbol{\xi}_3+\boldsymbol{\xi}_1$

**分析** 向量组作为基础解系要满足的 3 个条件：向量个数 $s=n-r(\boldsymbol{A})$；★★★★ 线性无关；向量是方程组的解．

本题基础解系应由三个线性无关的解向量组成，题设的四个选项，均是三个向量，且由解的性质知，三个向量均是解向量，故关键是看哪个选项是线性无关向量组．

**解** 应选 (D)．

$$(\boldsymbol{\xi}_1-\boldsymbol{\xi}_2)+(\boldsymbol{\xi}_2-\boldsymbol{\xi}_3)+(\boldsymbol{\xi}_3-\boldsymbol{\xi}_1)=\boldsymbol{0};$$

$$-(\boldsymbol{\xi}_1+\boldsymbol{\xi}_2)+(\boldsymbol{\xi}_2-\boldsymbol{\xi}_3)+(\boldsymbol{\xi}_3+\boldsymbol{\xi}_1)=\boldsymbol{0};$$

$$(\boldsymbol{\xi}_1+\boldsymbol{\xi}_2-\boldsymbol{\xi}_3)+(\boldsymbol{\xi}_1+2\boldsymbol{\xi}_2+\boldsymbol{\xi}_3)-(2\boldsymbol{\xi}_1+3\boldsymbol{\xi}_2)=\boldsymbol{0}.$$

故 (A)，(B)，(C) 中向量组都是线性相关的，由排除法，应选 (D)．

对于 (D)，

$$[\boldsymbol{\xi}_1+\boldsymbol{\xi}_2,\boldsymbol{\xi}_2+\boldsymbol{\xi}_3,\boldsymbol{\xi}_3+\boldsymbol{\xi}_1]=[\boldsymbol{\xi}_1,\boldsymbol{\xi}_2,\boldsymbol{\xi}_3]\begin{bmatrix}1&0&1\\1&1&0\\0&1&1\end{bmatrix},$$

其中 $\boldsymbol{\xi}_1,\boldsymbol{\xi}_2,\boldsymbol{\xi}_3$ 线性无关，又

$$\begin{vmatrix}1&0&1\\1&1&0\\0&1&1\end{vmatrix}=2\neq0,$$

因此 $\boldsymbol{\xi}_1+\boldsymbol{\xi}_2,\boldsymbol{\xi}_2+\boldsymbol{\xi}_3,\boldsymbol{\xi}_3+\boldsymbol{\xi}_1$ 是线性无关的，故应选 (D)．

### 三、非齐次线性方程组

方程组（非齐次线性方程组的自由项不全为 $0$）

$$\begin{cases}
a_{11}x_1+a_{12}x_2+\cdots+a_{1n}x_n=b_1,\\
a_{21}x_1+a_{22}x_2+\cdots+a_{2n}x_n=b_2,\\
\cdots\cdots\\
a_{m1}x_1+a_{m2}x_2+\cdots+a_{mn}x_n=b_m
\end{cases}\quad(\mathrm{II})$$

称为 $m$ 个方程，$n$ 个未知量的非齐次线性方程组．

其向量形式为 $x_1\boldsymbol{\alpha}_1+x_2\boldsymbol{\alpha}_2+\cdots+x_n\boldsymbol{\alpha}_n=\boldsymbol{b}$，其中

$$\boldsymbol{\alpha}_j=\begin{bmatrix}a_{1j}\\a_{2j}\\\vdots\\a_{mj}\end{bmatrix},\ j=1,2,\cdots,n;\quad \boldsymbol{b}=\begin{bmatrix}b_1\\b_2\\\vdots\\b_m\end{bmatrix}.$$

其矩阵形式为 $\boldsymbol{A}\boldsymbol{x}=\boldsymbol{b}$，其中（系数矩阵）

$$\boldsymbol{A}=\begin{bmatrix}a_{11}&a_{12}&\cdots&a_{1n}\\a_{21}&a_{22}&\cdots&a_{2n}\\\vdots&\vdots&&\vdots\\a_{m1}&a_{m2}&\cdots&a_{mn}\end{bmatrix},\quad \boldsymbol{x}=\begin{bmatrix}x_1\\x_2\\\vdots\\x_n\end{bmatrix}.$$

矩阵

$$\begin{bmatrix}a_{11}&a_{12}&\cdots&a_{1n}&b_1\\a_{21}&a_{22}&\cdots&a_{2n}&b_2\\\vdots&\vdots&&\vdots&\vdots\\a_{m1}&a_{m2}&\cdots&a_{mn}&b_m\end{bmatrix}$$

称为矩阵 $\boldsymbol{A}$ 的增广矩阵，简记成 $[\boldsymbol{A}\vdots\boldsymbol{b}]$．（将系数矩阵和自由项拼起来即为增广矩阵．）

#### 1. 有解的条件

若 $r(\boldsymbol{A})\neq r([\boldsymbol{A},\boldsymbol{b}])$（$\boldsymbol{b}$ 不能由 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_n$ 线性表示），则方程组（II）无解；

若 $r(\boldsymbol{A})=r([\boldsymbol{A},\boldsymbol{b}])=n$（即 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_n$ 线性无关，$\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_n,\boldsymbol{b}$ 线性相关），则方程组（II）有唯一解；

若 $r(\boldsymbol{A})=r([\boldsymbol{A},\boldsymbol{b}])=r<n$，则方程组（II）有无穷多解．

#### 2. 解的性质

设 $\boldsymbol{\eta}_1,\boldsymbol{\eta}_2,\boldsymbol{\eta}$ 是非齐次线性方程组 $\boldsymbol{A}\boldsymbol{x}=\boldsymbol{b}$ 的解，$\boldsymbol{\xi}$ 是对应齐次线性方程组 $\boldsymbol{A}\boldsymbol{x}=\boldsymbol{0}$ 的解，则：(1) $\boldsymbol{\eta}_1-\boldsymbol{\eta}_2$ 是 $\boldsymbol{A}\boldsymbol{x}=\boldsymbol{0}$ 的解；(2) $k\boldsymbol{\xi}+\boldsymbol{\eta}$ 是 $\boldsymbol{A}\boldsymbol{x}=\boldsymbol{b}$ 的解．

（非齐次方程组的通解形式．）

#### 3. 求解方法与步骤

（又称非齐次方程组的导出组．）

① 写出 $\boldsymbol{A}\boldsymbol{x}=\boldsymbol{b}$ 的导出方程组 $\boldsymbol{A}\boldsymbol{x}=\boldsymbol{0}$，并求 $\boldsymbol{A}\boldsymbol{x}=\boldsymbol{0}$ 的通解 $k_1\boldsymbol{\xi}_1+k_2\boldsymbol{\xi}_2+\cdots+k_{n-r}\boldsymbol{\xi}_{n-r}$．

（齐次通解：① $\boldsymbol{A}\to$ 行阶梯形矩阵；② 确定矩阵的秩、自由变量和非自由变量；③ 求出基础解系．非齐次通解等于齐次通解加非齐次的一个特解．）

② 求出 $\boldsymbol{A}\boldsymbol{x}=\boldsymbol{b}$ 的一个特解 $\boldsymbol{\eta}$．

★★★ ③ $\boldsymbol{A}\boldsymbol{x}=\boldsymbol{b}$ 的通解为 $k_1\boldsymbol{\xi}_1+k_2\boldsymbol{\xi}_2+\cdots+k_{n-r}\boldsymbol{\xi}_{n-r}+\boldsymbol{\eta}$，其中 $k_1,k_2,\cdots,k_{n-r}$ 为任意常数．

**示例**

① $[\boldsymbol{A}\vdots\boldsymbol{b}]=\begin{bmatrix}1&2&0&\vdots&3\\0&-1&1&\vdots&-2\\0&0&0&\vdots&0\\0&0&0&\vdots&0\end{bmatrix}$，$\boldsymbol{A}\boldsymbol{x}=\boldsymbol{0}$ 的通解为 $k\boldsymbol{\xi}_1=k[-2,1,1]^{\mathrm{T}}$，其中 $k$ 为任意常数．

② 求特解 $\boldsymbol{\eta}=[3,0,-2]^{\mathrm{T}}$．（特解中令自由变量全为 $0$．）

③ 非齐次线性方程组通解 $\boldsymbol{x}=k\boldsymbol{\xi}_1+\boldsymbol{\eta}$，其中 $k$ 为任意常数．

$$\begin{bmatrix}x_1\\x_2\\x_3\end{bmatrix}=k\begin{bmatrix}-2\\1\\1\end{bmatrix}+\begin{bmatrix}3\\0\\-2\end{bmatrix}=\begin{bmatrix}-2k+3\\k\\k-2\end{bmatrix}\ (k\text{ 为任意常数}).$$

故 $\boldsymbol{b}=(-2k+3)\boldsymbol{\alpha}_1+k\boldsymbol{\alpha}_2+(k-2)\boldsymbol{\alpha}_3$．

**例 4.6** 设非齐次线性方程组为 $\boldsymbol{A}_{m\times n}\boldsymbol{x}=\boldsymbol{b}$，则（　　）．

(A) 当 $r(\boldsymbol{A})=m$ 时，方程组有解
(B) 当 $r(\boldsymbol{A})=n$ 时，方程组有唯一解
(C) 当 $m=n$ 时，方程组有唯一解
(D) 当 $r(\boldsymbol{A})<n$ 时，方程组有无穷多解

**分析** 考查非齐次线性方程组有解的条件：$r(\boldsymbol{A})=r([\boldsymbol{A},\boldsymbol{b}])=n$，唯一解；$r(\boldsymbol{A})=r([\boldsymbol{A},\boldsymbol{b}])<n$，无穷多解；$r(\boldsymbol{A})\neq r([\boldsymbol{A},\boldsymbol{b}])$，无解．

$\boldsymbol{A}\boldsymbol{x}=\boldsymbol{b}$ 有解（无解）$\Leftrightarrow r(\boldsymbol{A})=r([\boldsymbol{A},\boldsymbol{b}])$（$r(\boldsymbol{A})\neq r([\boldsymbol{A},\boldsymbol{b}])$）．

题设条件未提及 $r([\boldsymbol{A},\boldsymbol{b}])$，这正是要求考生考虑的问题．

**解** 应选 (A)．

因 $r(\boldsymbol{A})=m$ 时，$\boldsymbol{A}$ 的行向量组线性无关，增广矩阵在 $\boldsymbol{A}$ 的基础上增加一列，即行向量增加一个分量，仍线性无关，故有 $r(\boldsymbol{A})=m=r([\boldsymbol{A},\boldsymbol{b}])$，方程组有解，应选 (A)．

选项 (B)，$r(\boldsymbol{A})=n$ 时也可能无解；选项 (C)，也可能无解或有无穷多解；选项 (D)，也可能无解，均排除．

**例 4.7** 设 $\boldsymbol{A}$ 是 $m\times n$ 实矩阵，则对任意 $m$ 维列向量 $\boldsymbol{b}$，线性方程组 $\boldsymbol{A}^{\mathrm{T}}\boldsymbol{A}\boldsymbol{x}=\boldsymbol{A}^{\mathrm{T}}\boldsymbol{b}$（　　）．

(A) 无解　　(B) 有解　　(C) 必有唯一解　　(D) 必有无穷多解

**解** 应选 (B)．

对任意 $m$ 维列向量 $\boldsymbol{b}$，由于 $[\boldsymbol{A}^{\mathrm{T}}\boldsymbol{A}\vdots\boldsymbol{A}^{\mathrm{T}}\boldsymbol{b}]=\boldsymbol{A}^{\mathrm{T}}[\boldsymbol{A}\vdots\boldsymbol{b}]$，故

$$r([\boldsymbol{A}^{\mathrm{T}}\boldsymbol{A},\boldsymbol{A}^{\mathrm{T}}\boldsymbol{b}])\leqslant r(\boldsymbol{A}^{\mathrm{T}})=r(\boldsymbol{A}),$$

又 $r(\boldsymbol{A})=r(\boldsymbol{A}^{\mathrm{T}}\boldsymbol{A})\leqslant r([\boldsymbol{A}^{\mathrm{T}}\boldsymbol{A},\boldsymbol{A}^{\mathrm{T}}\boldsymbol{b}])$，故 $r(\boldsymbol{A}^{\mathrm{T}}\boldsymbol{A})=r([\boldsymbol{A}^{\mathrm{T}}\boldsymbol{A},\boldsymbol{A}^{\mathrm{T}}\boldsymbol{b}])$，因此 $\boldsymbol{A}^{\mathrm{T}}\boldsymbol{A}\boldsymbol{x}=\boldsymbol{A}^{\mathrm{T}}\boldsymbol{b}$ 有解．由于不知 $\boldsymbol{A}^{\mathrm{T}}\boldsymbol{A}$ 是否满秩，故 (C)，(D) 不正确，选 (B)．

**例 4.8** 设 $\boldsymbol{A}=\begin{bmatrix}\lambda&1&1\\0&\lambda-1&0\\1&1&\lambda\end{bmatrix}$，$\boldsymbol{b}=\begin{bmatrix}a\\1\\1\end{bmatrix}$．已知线性方程组 $\boldsymbol{A}\boldsymbol{x}=\boldsymbol{b}$ 存在两个不同的解．

（说明 $\boldsymbol{A}\boldsymbol{x}=\boldsymbol{b}$ 有无穷多解 $\Rightarrow r(\boldsymbol{A})=r([\boldsymbol{A},\boldsymbol{b}])<3$．）

(1) 求 $\lambda,a$ 的值；

(2) 求方程组 $\boldsymbol{A}\boldsymbol{x}=\boldsymbol{b}$ 的通解．

**解** (1) 因为非齐次线性方程组 $\boldsymbol{A}\boldsymbol{x}=\boldsymbol{b}$ 有两个不同的解，所以系数行列式

$$|\boldsymbol{A}|=\begin{vmatrix}\lambda&1&1\\0&\lambda-1&0\\1&1&\lambda\end{vmatrix}=(\lambda-1)^2(\lambda+1)=0,$$

解得 $\lambda=-1$ 或 $1$．

当 $\lambda=1$ 时，对方程组 $\boldsymbol{A}\boldsymbol{x}=\boldsymbol{b}$ 的增广矩阵作初等行变换，有

$$[\boldsymbol{A}\vdots\boldsymbol{b}]=\begin{bmatrix}1&1&1&\vdots&a\\0&0&0&\vdots&1\\1&1&1&\vdots&1\end{bmatrix}\to\begin{bmatrix}1&1&1&\vdots&1\\0&0&0&\vdots&1\\1&1&1&\vdots&a\end{bmatrix}\to\begin{bmatrix}1&1&1&\vdots&1\\0&0&0&\vdots&1\\0&0&0&\vdots&a-1\end{bmatrix},$$

则其增广矩阵的秩为 2，系数矩阵 $\boldsymbol{A}$ 的秩为 1，方程组 $\boldsymbol{A}\boldsymbol{x}=\boldsymbol{b}$ 无解，故 $\lambda=1$ 应舍去．

当 $\lambda=-1$ 时，对方程组 $\boldsymbol{A}\boldsymbol{x}=\boldsymbol{b}$ 的增广矩阵作初等行变换，有

$$[\boldsymbol{A}\vdots\boldsymbol{b}]=\begin{bmatrix}-1&1&1&\vdots&a\\0&-2&0&\vdots&1\\1&1&-1&\vdots&1\end{bmatrix}\to\begin{bmatrix}1&1&-1&\vdots&1\\0&-2&0&\vdots&1\\-1&1&1&\vdots&a\end{bmatrix}$$

$$\to\begin{bmatrix}1&1&-1&\vdots&1\\0&-2&0&\vdots&1\\0&0&0&\vdots&a+2\end{bmatrix}\xrightarrow{\times(-1)}\begin{bmatrix}1&1&-1&\vdots&1\\0&2&0&\vdots&-1\\0&0&0&\vdots&a+2\end{bmatrix}=\boldsymbol{B}.$$

因为方程组 $\boldsymbol{A}\boldsymbol{x}=\boldsymbol{b}$ 有解，所以 $a+2=0$，即 $a=-2$．

综上，$\lambda=-1,a=-2$．

(2) 当 $\lambda=-1,a=-2$ 时，继续对 (1) 中的矩阵 $\boldsymbol{B}$ 作初等行变换，得

$$\boldsymbol{B}\to\begin{bmatrix}1&0&-1&\vdots&\frac32\\0&1&0&\vdots&-\frac12\\0&0&0&\vdots&0\end{bmatrix},$$

于是方程组 $\boldsymbol{A}\boldsymbol{x}=\boldsymbol{b}$ 的通解为

$$\boldsymbol{x}=\frac12\begin{bmatrix}3\\-1\\0\end{bmatrix}+k\begin{bmatrix}1\\0\\1\end{bmatrix},$$

其中 $k$ 为任意常数．

**例 4.9** 设 $r(\boldsymbol{A}_{4\times4})=2$，$\boldsymbol{\eta}_1,\boldsymbol{\eta}_2,\boldsymbol{\eta}_3$ 是 $\boldsymbol{A}\boldsymbol{x}=\boldsymbol{b}$ 的 3 个解向量，其中

$$\begin{cases}\boldsymbol{\eta}_1-\boldsymbol{\eta}_2=[-1,0,3,-4]^{\mathrm{T}},\\\boldsymbol{\eta}_1+\boldsymbol{\eta}_2=[3,2,1,-2]^{\mathrm{T}},\\\boldsymbol{\eta}_3+2\boldsymbol{\eta}_2=[5,1,0,3]^{\mathrm{T}},\end{cases}$$

（$\boldsymbol{\eta}_1-\boldsymbol{\eta}_2$ 为齐次方程组 $\boldsymbol{A}\boldsymbol{x}=\boldsymbol{0}$ 的解）

则 $\boldsymbol{A}\boldsymbol{x}=\boldsymbol{b}$ 的通解是 $\underline{\hspace{2cm}}$．

**解** 应填 $k_1[-1,0,3,-4]^{\mathrm{T}}+k_2[-1,4,3,-12]^{\mathrm{T}}+\begin{bmatrix}\frac32\\1\\\frac12\\-1\end{bmatrix}$，其中 $k_1,k_2$ 是任意常数．

由题设 $\boldsymbol{A}\boldsymbol{x}=\boldsymbol{b}$，$r(\boldsymbol{A})=2$，$n=4$，知 $\boldsymbol{A}\boldsymbol{x}=\boldsymbol{b}$ 的通解结构为

$$k_1\boldsymbol{\xi}_1+k_2\boldsymbol{\xi}_2+\boldsymbol{\eta},$$

其中 $\boldsymbol{\xi}_1,\boldsymbol{\xi}_2$ 是 $\boldsymbol{A}\boldsymbol{x}=\boldsymbol{0}$ 的基础解系，$\boldsymbol{\eta}$ 是 $\boldsymbol{A}\boldsymbol{x}=\boldsymbol{b}$ 的一个特解．

因 $\boldsymbol{A}(\boldsymbol{\eta}_1-\boldsymbol{\eta}_2)=\boldsymbol{b}-\boldsymbol{b}=\boldsymbol{0}$，$\boldsymbol{A}[3(\boldsymbol{\eta}_1+\boldsymbol{\eta}_2)-2(\boldsymbol{\eta}_3+2\boldsymbol{\eta}_2)]=6\boldsymbol{b}-6\boldsymbol{b}=\boldsymbol{0}$，故 $\boldsymbol{\eta}_1-\boldsymbol{\eta}_2$，$3(\boldsymbol{\eta}_1+\boldsymbol{\eta}_2)-2(\boldsymbol{\eta}_3+2\boldsymbol{\eta}_2)$ 为 $\boldsymbol{A}\boldsymbol{x}=\boldsymbol{0}$ 的解向量，因此可取

$$\boldsymbol{\xi}_1=\boldsymbol{\eta}_1-\boldsymbol{\eta}_2=[-1,0,3,-4]^{\mathrm{T}},$$

$$\boldsymbol{\xi}_2=3(\boldsymbol{\eta}_1+\boldsymbol{\eta}_2)-2(\boldsymbol{\eta}_3+2\boldsymbol{\eta}_2)=[9,6,3,-6]^{\mathrm{T}}-[10,2,0,6]^{\mathrm{T}}=[-1,4,3,-12]^{\mathrm{T}},$$

显然 $\boldsymbol{\xi}_1,\boldsymbol{\xi}_2$ 线性无关．

又因 $\boldsymbol{A}\left[\frac12(\boldsymbol{\eta}_1+\boldsymbol{\eta}_2)\right]=\frac12(\boldsymbol{b}+\boldsymbol{b})=\boldsymbol{b}$，故 $\frac12(\boldsymbol{\eta}_1+\boldsymbol{\eta}_2)$ 为 $\boldsymbol{A}\boldsymbol{x}=\boldsymbol{b}$ 的一个特解，因此可取

$$\boldsymbol{\eta}=\frac12(\boldsymbol{\eta}_1+\boldsymbol{\eta}_2)=\begin{bmatrix}\frac32\\1\\\frac12\\-1\end{bmatrix}^{\mathrm{T}},$$

故 $\boldsymbol{A}\boldsymbol{x}=\boldsymbol{b}$ 的通解为

$$k_1\boldsymbol{\xi}_1+k_2\boldsymbol{\xi}_2+\boldsymbol{\eta}=k_1[-1,0,3,-4]^{\mathrm{T}}+k_2[-1,4,3,-12]^{\mathrm{T}}+\begin{bmatrix}\frac32\\1\\\frac12\\-1\end{bmatrix}^{\mathrm{T}},$$

其中 $k_1,k_2$ 是任意常数．

> **注** 还可以尝试使用如下方法解答：
>
> 因 $[\boldsymbol{\eta}_1-\boldsymbol{\eta}_2,\boldsymbol{\eta}_1+\boldsymbol{\eta}_2,\boldsymbol{\eta}_3+2\boldsymbol{\eta}_2]=[\boldsymbol{\eta}_1,\boldsymbol{\eta}_2,\boldsymbol{\eta}_3]\begin{bmatrix}1&1&0\\-1&1&2\\0&0&1\end{bmatrix}$，故
>
> $$[\boldsymbol{\eta}_1,\boldsymbol{\eta}_2,\boldsymbol{\eta}_3]=[\boldsymbol{\eta}_1-\boldsymbol{\eta}_2,\boldsymbol{\eta}_1+\boldsymbol{\eta}_2,\boldsymbol{\eta}_3+2\boldsymbol{\eta}_2]\begin{bmatrix}1&1&0\\-1&1&2\\0&0&1\end{bmatrix}^{-1},$$
>
> 由此可以直接求出 $\boldsymbol{\eta}_1,\boldsymbol{\eta}_2,\boldsymbol{\eta}_3$，从而得到通解为 $k_1(\boldsymbol{\eta}_1-\boldsymbol{\eta}_2)+k_2(\boldsymbol{\eta}_2-\boldsymbol{\eta}_3)+\boldsymbol{\eta}_3$，其中 $k_1,k_2$ 是任意常数．

**例 4.10** 已知 $\boldsymbol{A}=[\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3,\boldsymbol{\alpha}_4]$，其中 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3,\boldsymbol{\alpha}_4$ 是 4 维列向量，且 $\boldsymbol{\alpha}_1=2\boldsymbol{\alpha}_2+\boldsymbol{\alpha}_3$，$r(\boldsymbol{A})=3$．若 $\boldsymbol{\beta}=\boldsymbol{\alpha}_1+2\boldsymbol{\alpha}_2+3\boldsymbol{\alpha}_3+4\boldsymbol{\alpha}_4$，则线性方程组 $\boldsymbol{A}\boldsymbol{x}=\boldsymbol{\beta}$ 的通解是 $\underline{\hspace{2cm}}$．

**分析** 属于抽象型方程组求解，考查向量间的表示关系和非齐次方程组解的结构．

**解** 应填 $k[1,-2,-1,0]^{\mathrm{T}}+[1,2,3,4]^{\mathrm{T}}$，其中 $k$ 是任意常数．

因 $\boldsymbol{\alpha}_1-2\boldsymbol{\alpha}_2-\boldsymbol{\alpha}_3=\boldsymbol{\alpha}_1-2\boldsymbol{\alpha}_2-\boldsymbol{\alpha}_3+0\boldsymbol{\alpha}_4=\boldsymbol{0}$，故 $\boldsymbol{\xi}=[1,-2,-1,0]^{\mathrm{T}}$ 是对应齐次线性方程组的非零解，又 $\boldsymbol{\eta}=[1,2,3,4]^{\mathrm{T}}$ 是 $\boldsymbol{A}\boldsymbol{x}=\boldsymbol{\beta}$ 的特解，$r(\boldsymbol{A})=3$，故线性方程组 $\boldsymbol{A}\boldsymbol{x}=\boldsymbol{\beta}$ 的通解为 $k\boldsymbol{\xi}+\boldsymbol{\eta}$，其中 $k$ 是任意常数．

> **注** 线性方程组系数矩阵列向量和解的关系．
>
> (1) 齐次线性方程组
>
> $$\boldsymbol{\alpha}_1x_1+\boldsymbol{\alpha}_2x_2+\cdots+\boldsymbol{\alpha}_nx_n=\boldsymbol{0}$$
>
> 的解是使 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_n$ 的线性组合为零向量时的线性组合的系数．
>
> (2) 非齐次线性方程组
>
> $$\boldsymbol{\alpha}_1x_1+\boldsymbol{\alpha}_2x_2+\cdots+\boldsymbol{\alpha}_nx_n=\boldsymbol{\beta}$$
>
> 的解是 $\boldsymbol{\beta}$ 由 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_n$ 线性表示时的表示系数．
>
> ★★★★★ 简而言之，“方程组的解就是描述列向量组中各向量之间数量关系的系数”这个观点对于解题很有用处．

**例 4.11** 已知线性方程组

$$\boldsymbol{\alpha}_1x_1+\boldsymbol{\alpha}_2x_2+\boldsymbol{\alpha}_3x_3+\boldsymbol{\alpha}_4x_4=\boldsymbol{\alpha}_5$$

有通解 $[2,0,0,1]^{\mathrm{T}}+k[1,-1,2,0]^{\mathrm{T}}$，则下列说法正确的是（　　）．

（$1=s=4-r([\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3,\boldsymbol{\alpha}_4])\Rightarrow r([\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3,\boldsymbol{\alpha}_4])=3$．）

(A) $\boldsymbol{\alpha}_5$ 可由 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3$ 线性表示
(B) $\boldsymbol{\alpha}_4$ 不能由 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3$ 线性表示
(C) $\boldsymbol{\alpha}_5$ 不能由 $\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3,\boldsymbol{\alpha}_4$ 线性表示
(D) $\boldsymbol{\alpha}_4$ 不能由 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_5$ 线性表示

**解** 应选 (B)．

由题设条件知

$$\boldsymbol{\alpha}_5=(k+2)\boldsymbol{\alpha}_1-k\boldsymbol{\alpha}_2+2k\boldsymbol{\alpha}_3+\boldsymbol{\alpha}_4.$$

$\boldsymbol{\alpha}_5$ 的表示式中必定有 $\boldsymbol{\alpha}_4$，故 $\boldsymbol{\alpha}_5$ 不可由 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3$ 线性表示，排除 (A)；

$\boldsymbol{\alpha}_5$ 可由 $\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3,\boldsymbol{\alpha}_4$ 线性表示，取 $k=-2$，即有 $\boldsymbol{\alpha}_5=2\boldsymbol{\alpha}_2-4\boldsymbol{\alpha}_3+\boldsymbol{\alpha}_4$，排除 (C)；

$\boldsymbol{\alpha}_4$ 可由 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_5$ 线性表示，取 $k=0$，即有 $\boldsymbol{\alpha}_4=\boldsymbol{\alpha}_5-2\boldsymbol{\alpha}_1+0\boldsymbol{\alpha}_2$，排除 (D)．

由排除法，应选 (B)．

对于 (B)，由题设条件知 $r([\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3,\boldsymbol{\alpha}_4])=3$．若 $\boldsymbol{\alpha}_4$ 可由 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3$ 线性表示，因 $\boldsymbol{\alpha}_1-\boldsymbol{\alpha}_2+2\boldsymbol{\alpha}_3=\boldsymbol{0}$，则 $r([\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3,\boldsymbol{\alpha}_4])\leqslant2$，这和 $r([\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3,\boldsymbol{\alpha}_4])=3$ 矛盾，故 (B) 成立．

### 四、两个方程组的公共解

齐次线性方程组 $\boldsymbol{A}_{m\times n}\boldsymbol{x}=\boldsymbol{0}$ 和 $\boldsymbol{B}_{m\times n}\boldsymbol{x}=\boldsymbol{0}$ 的公共解是满足方程组 $\begin{bmatrix}\boldsymbol{A}\\\boldsymbol{B}\end{bmatrix}\boldsymbol{x}=\boldsymbol{0}$ 的解，即联立求解．同理，可求 $\boldsymbol{A}\boldsymbol{x}=\boldsymbol{\alpha}$ 与 $\boldsymbol{B}\boldsymbol{x}=\boldsymbol{\beta}$ 的公共解．当给出 $\boldsymbol{A},\boldsymbol{B},\boldsymbol{\alpha},\boldsymbol{\beta}$ 的具体表达式时，对考生的计算能力要求较高，理论上没有什么难点．即求方程组 $\begin{cases}\boldsymbol{A}\boldsymbol{x}=\boldsymbol{\alpha},\\\boldsymbol{B}\boldsymbol{x}=\boldsymbol{\beta}\end{cases}$，即 $\begin{bmatrix}\boldsymbol{A}\\\boldsymbol{B}\end{bmatrix}\boldsymbol{x}=\begin{bmatrix}\boldsymbol{\alpha}\\\boldsymbol{\beta}\end{bmatrix}$ 的解．

★★★ 方程组求解的思路比较简单，但对计算能力要求高，平时要勤做练习，加强计算能力．

> **注** 还有两种考查 $\boldsymbol{A}\boldsymbol{x}=\boldsymbol{0}$ 与 $\boldsymbol{B}\boldsymbol{x}=\boldsymbol{0}$ 公共解的角度：
>
> ① 若给出 $\boldsymbol{A}_{m\times n}\boldsymbol{x}=\boldsymbol{0}$ 的基础解系 $\boldsymbol{\xi}_1,\boldsymbol{\xi}_2,\cdots,\boldsymbol{\xi}_s$ 和 $\boldsymbol{B}$ 的具体表达式，则先写出 $\boldsymbol{A}\boldsymbol{x}=\boldsymbol{0}$ 的通解 $k_1\boldsymbol{\xi}_1+k_2\boldsymbol{\xi}_2+\cdots+k_s\boldsymbol{\xi}_s$，代入 $\boldsymbol{B}_{m\times n}\boldsymbol{x}=\boldsymbol{0}$，求出 $k_i(i=1,2,\cdots,s)$ 之间的关系，代回 $\boldsymbol{A}_{m\times n}\boldsymbol{x}=\boldsymbol{0}$ 的通解，即可得 $\boldsymbol{A}\boldsymbol{x}=\boldsymbol{0}$ 与 $\boldsymbol{B}\boldsymbol{x}=\boldsymbol{0}$ 的公共解．
>
> ② 若给出 $\boldsymbol{A}_{m\times n}\boldsymbol{x}=\boldsymbol{0}$ 的基础解系 $\boldsymbol{\xi}_1,\boldsymbol{\xi}_2,\cdots,\boldsymbol{\xi}_s$ 与 $\boldsymbol{B}_{m\times n}\boldsymbol{x}=\boldsymbol{0}$ 的基础解系 $\boldsymbol{\eta}_1,\boldsymbol{\eta}_2,\cdots,\boldsymbol{\eta}_t$，则 $\boldsymbol{A}\boldsymbol{x}=\boldsymbol{0}$ 与 $\boldsymbol{B}\boldsymbol{x}=\boldsymbol{0}$ 的公共解 $\boldsymbol{\gamma}=k_1\boldsymbol{\xi}_1+k_2\boldsymbol{\xi}_2+\cdots+k_s\boldsymbol{\xi}_s=l_1\boldsymbol{\eta}_1+l_2\boldsymbol{\eta}_2+\cdots+l_t\boldsymbol{\eta}_t$，即
>
> $$k_1\boldsymbol{\xi}_1+k_2\boldsymbol{\xi}_2+\cdots+k_s\boldsymbol{\xi}_s-l_1\boldsymbol{\eta}_1-l_2\boldsymbol{\eta}_2-\cdots-l_t\boldsymbol{\eta}_t=\boldsymbol{0},$$
>
> 解此式，求出 $k_i$ 或 $l_j$，$i=1,2,\cdots,s$；$j=1,2,\cdots,t$，即可求出 $\boldsymbol{\gamma}$．

**例 4.12** 已知线性方程组

$$\text{(I)}\begin{cases}x_1+x_2=0,\\x_2-x_4=0,\end{cases}\quad \text{(II)}\begin{cases}x_1-x_2+x_3=0,\\x_2-x_3+x_4=0.\end{cases}$$

(1) 分别求方程组（I），（II）的基础解系；

(2) 求方程组（I），（II）的公共解．

**解** (1) 由方程组（I）得其系数矩阵为

$$\boldsymbol{A}=\begin{bmatrix}1&1&0&0\\0&1&0&-1\end{bmatrix},$$

解得其基础解系为

$$\boldsymbol{\xi}_1=[0,0,1,0]^{\mathrm{T}},\ \boldsymbol{\xi}_2=[-1,1,0,1]^{\mathrm{T}}.$$

同理，方程组（II）的系数矩阵为

$$\boldsymbol{B}=\begin{bmatrix}1&-1&1&0\\0&1&-1&1\end{bmatrix},$$

其基础解系为

$$\boldsymbol{\eta}_1=[0,1,1,0]^{\mathrm{T}},\ \boldsymbol{\eta}_2=[-1,-1,0,1]^{\mathrm{T}}.$$

(2) 方法一 直接解（I），（II）的联立方程组，即求解 $\begin{bmatrix}\boldsymbol{A}\\\boldsymbol{B}\end{bmatrix}\boldsymbol{x}=\boldsymbol{0}$．因

$$\begin{bmatrix}\boldsymbol{A}\\\boldsymbol{B}\end{bmatrix}=\begin{bmatrix}1&1&0&0\\0&1&0&-1\\1&-1&1&0\\0&1&-1&1\end{bmatrix}\to\begin{bmatrix}1&1&0&0\\0&1&0&-1\\0&-2&1&0\\0&0&-1&2\end{bmatrix}$$

$$\to\begin{bmatrix}1&1&0&0\\0&1&0&-1\\0&0&1&-2\\0&0&-1&2\end{bmatrix}\to\begin{bmatrix}1&1&0&0\\0&1&0&-1\\0&0&1&-2\\0&0&0&0\end{bmatrix}\to\begin{bmatrix}1&0&0&1\\0&1&0&-1\\0&0&1&-2\\0&0&0&0\end{bmatrix},$$

故得方程组（I），（II）的公共解为 $k[-1,1,2,1]^{\mathrm{T}}$，其中 $k$ 是任意常数．

方法二 在方程组（I）的通解中找出满足方程组（II）的解（或在（II）的通解中找出满足（I）的解），即是（I），（II）的公共解．

方程组（I）的通解为 $k_1\boldsymbol{\xi}_1+k_2\boldsymbol{\xi}_2=[-k_2,k_2,k_1,k_2]^{\mathrm{T}}$，代入方程组（II），得

$$\begin{cases}-k_2-k_2+k_1=0,\\k_2-k_1+k_2=0.\end{cases}$$

解得 $k_1=2k_2$，代入方程组（I）的通解，得方程组（I），（II）的公共解是

$$[-k_2,k_2,2k_2,k_2]^{\mathrm{T}}=k_2[-1,1,2,1]^{\mathrm{T}},$$

其中 $k_2$ 是任意常数．

方法三 从方程组（I），（II）的通解中找出公共解．

（I）的通解为 $k_1\boldsymbol{\xi}_1+k_2\boldsymbol{\xi}_2$，（II）的通解为 $l_1\boldsymbol{\eta}_1+l_2\boldsymbol{\eta}_2$，则公共解应满足 $k_1\boldsymbol{\xi}_1+k_2\boldsymbol{\xi}_2=l_1\boldsymbol{\eta}_1+l_2\boldsymbol{\eta}_2$，即

$$k_1\begin{bmatrix}0\\0\\1\\0\end{bmatrix}+k_2\begin{bmatrix}-1\\1\\0\\1\end{bmatrix}=l_1\begin{bmatrix}0\\1\\1\\0\end{bmatrix}+l_2\begin{bmatrix}-1\\-1\\0\\1\end{bmatrix}.$$

由上式可得 $k_2=l_2$，$k_2=l_1-l_2$，$k_1=l_1$．故

$$k_2=l_1-l_2=k_1-k_2,\ \text{得}\ k_1=2k_2,$$

或

$$k_2=l_2=l_1-l_2,\ \text{得}\ l_1=2l_2.$$

因此，公共解为

$$2k_2\boldsymbol{\xi}_1+k_2\boldsymbol{\xi}_2=k_2(2\boldsymbol{\xi}_1+\boldsymbol{\xi}_2)=k_2[-1,1,2,1]^{\mathrm{T}},$$

其中 $k_2$ 是任意常数；

$$2l_2\boldsymbol{\eta}_1+l_2\boldsymbol{\eta}_2=l_2(2\boldsymbol{\eta}_1+\boldsymbol{\eta}_2)=l_2[-1,1,2,1]^{\mathrm{T}},$$

其中 $l_2$ 是任意常数．

### 五、同解方程组

（重要！！！经常用来证明秩相等的问题．证 $r(\boldsymbol{A})\leqslant r(\boldsymbol{B})$，常用向量组来证明；证 $a\leqslant\cdots\leqslant r(\boldsymbol{A})\leqslant r(\boldsymbol{B})\leqslant\cdots\leqslant a$ 或 $\boldsymbol{A}\boldsymbol{x}=\boldsymbol{0}$ 与 $\boldsymbol{B}\boldsymbol{x}=\boldsymbol{0}$ 同解；（仅数学一）解空间完全一样；此方法较方便．）

若两个方程组 $\boldsymbol{A}_{m\times n}\boldsymbol{x}=\boldsymbol{0}$ 和 $\boldsymbol{B}_{s\times n}\boldsymbol{x}=\boldsymbol{0}$ 有完全相同的解，则称它们为同解方程组．

于是，$\boldsymbol{A}\boldsymbol{x}=\boldsymbol{0}$，$\boldsymbol{B}\boldsymbol{x}=\boldsymbol{0}$ 是同解方程组

$\Leftrightarrow\boldsymbol{A}\boldsymbol{x}=\boldsymbol{0}$ 的解满足 $\boldsymbol{B}\boldsymbol{x}=\boldsymbol{0}$，且 $\boldsymbol{B}\boldsymbol{x}=\boldsymbol{0}$ 的解满足 $\boldsymbol{A}\boldsymbol{x}=\boldsymbol{0}$（互相把解代入求出结果即可）

$\Leftrightarrow r(\boldsymbol{A})=r(\boldsymbol{B})$，且 $\boldsymbol{A}\boldsymbol{x}=\boldsymbol{0}$ 的解满足 $\boldsymbol{B}\boldsymbol{x}=\boldsymbol{0}$（或 $\boldsymbol{B}\boldsymbol{x}=\boldsymbol{0}$ 的解满足 $\boldsymbol{A}\boldsymbol{x}=\boldsymbol{0}$）

$\Leftrightarrow r(\boldsymbol{A})=r(\boldsymbol{B})=r\left(\begin{bmatrix}\boldsymbol{A}\\\boldsymbol{B}\end{bmatrix}\right)$（三秩相同）．★★★ 主要用该结论来证明方程组是否同解．

> **注** (1) 以上三条是理论分析，着眼于客观试题．
>
> (2) 对于齐次线性方程组 $\boldsymbol{A}\boldsymbol{x}=\boldsymbol{0}$ 和 $\boldsymbol{B}\boldsymbol{x}=\boldsymbol{0}$，因其必有零公共解，故要求公共解，主要着眼于求非零公共解，联立方程组求解是基本办法．

**例 4.13** 设线性方程组

$$\text{(I)}\begin{cases}x_1+3x_3+5x_4=0,\\x_1-x_2-2x_3+2x_4=0,\\2x_1-x_2+x_3+3x_4=0.\end{cases}$$

在（I）的基础上，添加一个方程 $4x_1+ax_2+bx_3+13x_4=0$，得

$$\text{(II)}\begin{cases}x_1+3x_3+5x_4=0,\\x_1-x_2-2x_3+2x_4=0,\\2x_1-x_2+x_3+3x_4=0,\\4x_1+ax_2+bx_3+13x_4=0.\end{cases}$$

(1) 求方程组（I）的通解；

(2) $a,b$ 满足什么条件时，方程组（I），（II）是同解方程组？

**解** (1) 对方程组（I）的系数矩阵作初等行变换，即

$$\begin{bmatrix}1&0&3&5\\1&-1&-2&2\\2&-1&1&3\end{bmatrix}\to\begin{bmatrix}1&0&3&5\\0&-1&-5&-3\\0&-1&-5&-7\end{bmatrix}\to\begin{bmatrix}1&0&3&5\\0&-1&-5&-3\\0&0&0&-4\end{bmatrix}.$$

将自由未知量 $x_3$ 赋值为 $1$，代回方程组，得基础解系 $\boldsymbol{\xi}=[-3,-5,1,0]^{\mathrm{T}}$，故方程组（I）的通解为 $k[-3,-5,1,0]^{\mathrm{T}}$，$k$ 是任意常数．

(2) 由方程组（I），（II）同解，知（I）的解应满足（II）．因（I），（II）前 3 个方程相同，故只需满足第 4 个方程即可，将（I）的通解代入（II）的第 4 个方程，得

$$4(-3k)+a(-5k)+bk+13(0k)=0,$$

即 $(-12-5a+b)k=0$，$k$ 是任意常数．故 $a,b$ 满足

$$b-5a=12.$$

当 $b-5a=12$ 时，（I）的解满足（II），又（II）的前 3 个方程即是（I），所以（II）的解也满足（I），方程组（I），（II）是同解方程组．

**例 4.14** 设方程组 $\boldsymbol{A}\boldsymbol{x}=\boldsymbol{b}$ 有解，证明：$\boldsymbol{A}^{\mathrm{T}}\boldsymbol{x}=\boldsymbol{0}$ 和 $\begin{bmatrix}\boldsymbol{A}^{\mathrm{T}}\\\boldsymbol{b}^{\mathrm{T}}\end{bmatrix}\boldsymbol{x}=\boldsymbol{0}$ 是同解方程组．

**证** ① 显然 $\begin{bmatrix}\boldsymbol{A}^{\mathrm{T}}\\\boldsymbol{b}^{\mathrm{T}}\end{bmatrix}\boldsymbol{x}=\boldsymbol{0}$ 的解必满足 $\boldsymbol{A}^{\mathrm{T}}\boldsymbol{x}=\boldsymbol{0}$．

② 因 $\boldsymbol{A}\boldsymbol{x}=\boldsymbol{b}$ 有解，故 $r(\boldsymbol{A})=r([\boldsymbol{A},\boldsymbol{b}])$，得 $r\left(\begin{bmatrix}\boldsymbol{A}^{\mathrm{T}}\\\boldsymbol{b}^{\mathrm{T}}\end{bmatrix}\right)=r(\boldsymbol{A}^{\mathrm{T}})$．故 $\boldsymbol{A}^{\mathrm{T}}\boldsymbol{x}=\boldsymbol{0}$ 和 $\begin{bmatrix}\boldsymbol{A}^{\mathrm{T}}\\\boldsymbol{b}^{\mathrm{T}}\end{bmatrix}\boldsymbol{x}=\boldsymbol{0}$ 的基础解系中所含解向量个数相等．

由①，②知，方程组 $\boldsymbol{A}^{\mathrm{T}}\boldsymbol{x}=\boldsymbol{0}$ 和 $\begin{bmatrix}\boldsymbol{A}^{\mathrm{T}}\\\boldsymbol{b}^{\mathrm{T}}\end{bmatrix}\boldsymbol{x}=\boldsymbol{0}$ 是同解方程组．

> **注** 由 $r(\boldsymbol{A})=r([\boldsymbol{A},\boldsymbol{b}])$，得 $r(\boldsymbol{A}^{\mathrm{T}})=r\left(\begin{bmatrix}\boldsymbol{A}^{\mathrm{T}}\\\boldsymbol{b}^{\mathrm{T}}\end{bmatrix}\right)$，此时 $\boldsymbol{b}$ 是一个列向量，但即便是 $r(\boldsymbol{A})=r([\boldsymbol{A},\boldsymbol{B}])$，其中 $\boldsymbol{A}_{m\times n}$，$\boldsymbol{B}_{m\times s}$，也有 $r(\boldsymbol{A}^{\mathrm{T}})=r\left(\begin{bmatrix}\boldsymbol{A}^{\mathrm{T}}\\\boldsymbol{B}^{\mathrm{T}}\end{bmatrix}\right)$．由 $r(\boldsymbol{A})=r(\boldsymbol{A},\boldsymbol{B})$，知 $\boldsymbol{B}$ 的每一列均可由 $\boldsymbol{A}$ 的列向量线性表示，于是 $\begin{bmatrix}\boldsymbol{A}^{\mathrm{T}}\\\boldsymbol{B}^{\mathrm{T}}\end{bmatrix}$ 表明 $\boldsymbol{B}^{\mathrm{T}}$ 的每一行均可由 $\boldsymbol{A}^{\mathrm{T}}$ 的行向量线性表示，故有 $r(\boldsymbol{A}^{\mathrm{T}})=r\left(\begin{bmatrix}\boldsymbol{A}^{\mathrm{T}}\\\boldsymbol{B}^{\mathrm{T}}\end{bmatrix}\right)$，由此 $r([\boldsymbol{A},\boldsymbol{B}])=r\left(\begin{bmatrix}\boldsymbol{A}^{\mathrm{T}}\\\boldsymbol{B}^{\mathrm{T}}\end{bmatrix}\right)$，但要注意，$r([\boldsymbol{A},\boldsymbol{B}])$ 与 $r([\boldsymbol{A}^{\mathrm{T}},\boldsymbol{B}^{\mathrm{T}}])$ 却不一定相等．如 $\boldsymbol{A}=\begin{bmatrix}1&0\\0&0\end{bmatrix}$，$\boldsymbol{B}=\begin{bmatrix}0&1\\0&0\end{bmatrix}$，则 $r([\boldsymbol{A},\boldsymbol{B}])=r\left(\begin{bmatrix}1&0&0&1\\0&0&0&0\end{bmatrix}\right)=1$，而 $r([\boldsymbol{A}^{\mathrm{T}},\boldsymbol{B}^{\mathrm{T}}])=r\left(\begin{bmatrix}1&0&0&0\\0&0&1&0\end{bmatrix}\right)=2$．究其原因，$[\boldsymbol{A}^{\mathrm{T}},\boldsymbol{B}^{\mathrm{T}}]$ 并不是 $[\boldsymbol{A},\boldsymbol{B}]^{\mathrm{T}}$，这一点可能会迷惑考生．（注意：$[\boldsymbol{A},\boldsymbol{B}]^{\mathrm{T}}=\begin{bmatrix}\boldsymbol{A}^{\mathrm{T}}\\\boldsymbol{B}^{\mathrm{T}}\end{bmatrix}$，而不是 $[\boldsymbol{A}^{\mathrm{T}},\boldsymbol{B}^{\mathrm{T}}]$，易错点．）

**例 4.15** 设 $\boldsymbol{A}$ 是 $n$ 阶实矩阵，$\boldsymbol{A}^{\mathrm{T}}$ 是 $\boldsymbol{A}$ 的转置矩阵．证明：方程组（I）$\boldsymbol{A}\boldsymbol{x}=\boldsymbol{0}$ 和（II）$\boldsymbol{A}^{\mathrm{T}}\boldsymbol{A}\boldsymbol{x}=\boldsymbol{0}$ 是同解方程组．

**证** ① 若存在 $\boldsymbol{x}$，使 $\boldsymbol{A}\boldsymbol{x}=\boldsymbol{0}$，则在两端左边乘 $\boldsymbol{A}^{\mathrm{T}}$，得 $\boldsymbol{A}^{\mathrm{T}}\boldsymbol{A}\boldsymbol{x}=\boldsymbol{0}$，故方程组（I）的解必是方程组

（II）的解．

② 若存在 $\boldsymbol{x}$，使 $\boldsymbol{A}^{\mathrm{T}}\boldsymbol{A}\boldsymbol{x}=\boldsymbol{0}$，则在两端左边乘 $\boldsymbol{x}^{\mathrm{T}}$，得 $\boldsymbol{x}^{\mathrm{T}}\boldsymbol{A}^{\mathrm{T}}\boldsymbol{A}\boldsymbol{x}=(\boldsymbol{A}\boldsymbol{x})^{\mathrm{T}}\boldsymbol{A}\boldsymbol{x}=0$．

因 $\boldsymbol{A}$ 是实矩阵，故 $\boldsymbol{A}\boldsymbol{x}$ 是实向量．设 $\boldsymbol{A}\boldsymbol{x}=[a_1,a_2,\cdots,a_n]^{\mathrm{T}}$，则 $(\boldsymbol{A}\boldsymbol{x})^{\mathrm{T}}\boldsymbol{A}\boldsymbol{x}=\sum_{i=1}^na_i^2=0$，得 $a_i=0(i=1,2,\cdots,n)$，故 $\boldsymbol{A}\boldsymbol{x}=\boldsymbol{0}$，从而知方程组（II）的解必是方程组（I）的解．

由①，②知，方程组（I），（II）是同解方程组．

> **注** (1) 若 $\boldsymbol{A}$ 是 $m\times n$ 实矩阵，则 $\boldsymbol{A}\boldsymbol{x}=\boldsymbol{0}$ 和 $\boldsymbol{A}^{\mathrm{T}}\boldsymbol{A}\boldsymbol{x}=\boldsymbol{0}$ 也是同解方程组．
>
> (2) 方程组 $\boldsymbol{A}\boldsymbol{x}=\boldsymbol{0}$ 和 $\boldsymbol{A}^{\mathrm{T}}\boldsymbol{A}\boldsymbol{x}=\boldsymbol{0}$ 是同解方程组，从而有 $r(\boldsymbol{A})=r(\boldsymbol{A}^{\mathrm{T}}\boldsymbol{A})$．
>
> ★★★ (3) 因 $r(\boldsymbol{A})=r(\boldsymbol{A}^{\mathrm{T}})$，故 $r(\boldsymbol{A})=r(\boldsymbol{A}^{\mathrm{T}})=r(\boldsymbol{A}^{\mathrm{T}}\boldsymbol{A})=r(\boldsymbol{A}\boldsymbol{A}^{\mathrm{T}})$（四秩相同）．
>
> （经常用到，要牢记．）

### 基础习题精练

**习题**

**4.1** 设线性方程组 $\begin{cases}x_1+2x_2+\lambda x_3=\mu+1,\\x_1-4x_3=\mu-1,\\x_1+2x_2-2x_3=0\end{cases}$ 无解，则 $\lambda,\mu$ 应满足条件（　　）．

(A) $\lambda=-2,\ \mu\neq-1$　　(B) $\mu=0,\ \lambda\neq0$
(C) $\lambda=0,\ \mu\neq1$　　(D) $\lambda=0,\ \mu\neq-1$

**4.2** 设 $\boldsymbol{A}$ 是 $m\times n$ 矩阵，$\boldsymbol{A}\boldsymbol{x}=\boldsymbol{0}$ 是非齐次线性方程组 $\boldsymbol{A}\boldsymbol{x}=\boldsymbol{b}$ 所对应的齐次线性方程组，则下列结论正确的是（　　）．

(A) 若 $\boldsymbol{A}\boldsymbol{x}=\boldsymbol{0}$ 仅有零解，则 $\boldsymbol{A}\boldsymbol{x}=\boldsymbol{b}$ 有唯一解
(B) 若 $\boldsymbol{A}\boldsymbol{x}=\boldsymbol{0}$ 有非零解，则 $\boldsymbol{A}\boldsymbol{x}=\boldsymbol{b}$ 有无穷多解
(C) 若 $\boldsymbol{A}\boldsymbol{x}=\boldsymbol{b}$ 有无穷多解，则 $\boldsymbol{A}\boldsymbol{x}=\boldsymbol{0}$ 仅有零解
(D) 若 $\boldsymbol{A}\boldsymbol{x}=\boldsymbol{b}$ 有无穷多解，则 $\boldsymbol{A}\boldsymbol{x}=\boldsymbol{0}$ 有非零解

**4.3** 已知线性方程组 $\boldsymbol{A}_{4\times4}\boldsymbol{x}=\boldsymbol{0}$ 有基础解系

$$\boldsymbol{\xi}_1=[1,2,-3,0]^{\mathrm{T}},\ \boldsymbol{\xi}_2=[2,-1,0,1]^{\mathrm{T}},\ \boldsymbol{\xi}_3=[1,0,-2,1]^{\mathrm{T}},$$

则下列向量是该方程组的解的是（　　）．

(A) $[-1,5,3,7]^{\mathrm{T}}$　　(B) $[0,4,-9,1]^{\mathrm{T}}$　　(C) $[1,2,-3,1]^{\mathrm{T}}$　　(D) $[2,-1,-2,0]^{\mathrm{T}}$

**4.4** 设 $\boldsymbol{\xi}_1,\boldsymbol{\xi}_2,\boldsymbol{\xi}_3$ 是 $\boldsymbol{A}\boldsymbol{x}=\boldsymbol{0}$ 的基础解系，则该方程组的基础解系还可以表示成（　　）．

(A) $\boldsymbol{\xi}_1,\boldsymbol{\xi}_2,\boldsymbol{\xi}_3$ 的一个等价向量组
(B) $\boldsymbol{\xi}_1,\boldsymbol{\xi}_2,\boldsymbol{\xi}_3$ 的一个等秩向量组
(C) $\boldsymbol{\xi}_1+\boldsymbol{\xi}_2,\boldsymbol{\xi}_2+\boldsymbol{\xi}_3,\boldsymbol{\xi}_3+\boldsymbol{\xi}_1$
(D) $\boldsymbol{\xi}_1-\boldsymbol{\xi}_2,\boldsymbol{\xi}_2-\boldsymbol{\xi}_3,\boldsymbol{\xi}_3-\boldsymbol{\xi}_1$

**4.5** 设 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3$ 是四元非齐次线性方程组 $\boldsymbol{A}\boldsymbol{x}=\boldsymbol{b}$ 的三个解向量，且 $r(\boldsymbol{A})=3$，$\boldsymbol{\alpha}_1=[1,2,3,4]^{\mathrm{T}}$，$\boldsymbol{\alpha}_2+\boldsymbol{\alpha}_3=[0,1,2,3]^{\mathrm{T}}$，$C$ 表示任意常数，则线性方程组 $\boldsymbol{A}\boldsymbol{x}=\boldsymbol{b}$ 的通解 $\boldsymbol{x}=$（　　）．

(A) $\begin{bmatrix}1\\2\\3\\4\end{bmatrix}+C\begin{bmatrix}1\\1\\1\\1\end{bmatrix}$　(B) $\begin{bmatrix}1\\2\\3\\4\end{bmatrix}+C\begin{bmatrix}0\\1\\2\\3\end{bmatrix}$　(C) $\begin{bmatrix}1\\2\\3\\4\end{bmatrix}+C\begin{bmatrix}2\\3\\4\\5\end{bmatrix}$　(D) $\begin{bmatrix}1\\2\\3\\4\end{bmatrix}+C\begin{bmatrix}3\\4\\5\\6\end{bmatrix}$

**4.6** 已知 $\boldsymbol{\xi}_1=[-9,1,2,11]^{\mathrm{T}}$，$\boldsymbol{\xi}_2=[1,-5,13,0]^{\mathrm{T}}$，$\boldsymbol{\xi}_3=[-7,-9,24,11]^{\mathrm{T}}$ 是方程组

$$\begin{cases}2x_1+a_2x_2+3x_3+a_4x_4=d_1,\\3x_1+b_2x_2+2x_3+b_4x_4=4,\\9x_1+4x_2+x_3+c_4x_4=d_3\end{cases}$$

的三个解，则此方程组的通解为 $\underline{\hspace{2cm}}$．

**4.7** 设 $\boldsymbol{\xi}_1=[1,3,-2]^{\mathrm{T}}$，$\boldsymbol{\xi}_2=[2,-1,3]^{\mathrm{T}}$ 是 $\boldsymbol{A}\boldsymbol{x}=\boldsymbol{0}$ 的基础解系，已知 $\boldsymbol{\eta}=[2,a,b]^{\mathrm{T}}$ 是方程组 $\begin{cases}\boldsymbol{A}\boldsymbol{x}=\boldsymbol{0},\\x_1+2x_2+x_3=-2\end{cases}$ 的解，则 $\boldsymbol{\eta}=\underline{\hspace{2cm}}$．

**4.8** 求解非齐次线性方程组

$$\begin{cases}x_1+5x_2-x_3-x_4=-1,\\x_1-2x_2+x_3+3x_4=3,\\3x_1+8x_2-x_3+x_4=1,\\x_1-9x_2+3x_3+7x_4=7,\end{cases}$$

并用对应的齐次线性方程组的基础解系表示通解．

**4.9** 设

$$\boldsymbol{A}=\begin{bmatrix}1&-1&-1\\-1&1&1\\0&-4&-2\end{bmatrix},\ \boldsymbol{\xi}_1=\begin{bmatrix}-1\\1\\-2\end{bmatrix}.$$

(1) 求满足 $\boldsymbol{A}\boldsymbol{\xi}_2=\boldsymbol{\xi}_1$，$\boldsymbol{A}^2\boldsymbol{\xi}_3=\boldsymbol{\xi}_1$ 的所有向量 $\boldsymbol{\xi}_2,\boldsymbol{\xi}_3$；

(2) 对 (1) 中的任意向量 $\boldsymbol{\xi}_2,\boldsymbol{\xi}_3$，证明 $\boldsymbol{\xi}_1,\boldsymbol{\xi}_2,\boldsymbol{\xi}_3$ 线性无关．

**4.10** 已知方程组（I）$\begin{cases}x_1+x_2-2x_4=-6,\\4x_1-x_2-x_3-x_4=1,\\3x_1-x_2-x_3=3\end{cases}$，和方程组（II）$\begin{cases}x_1+mx_2-x_3-x_4=-5,\\nx_2-x_3-2x_4=-11,\\x_3-2x_4=1-t.\end{cases}$

(1) 求解方程组（I）；

(2) 求 $m,n,t$ 为何值时，方程组（I）与方程组（II）同解．

### 解答

**4.1**（A）**分析** 对方程组的增广矩阵施以初等行变换，在此基础上依据 $r([\boldsymbol{A},\boldsymbol{b}])\neq r(\boldsymbol{A})$ 确定 $\lambda,\mu$ 应满足的条件．

**解** 对方程组的增广矩阵施以初等行变换，有

$$[\boldsymbol{A}\vdots\boldsymbol{b}]=\begin{bmatrix}1&2&\lambda&\vdots&\mu+1\\1&0&-4&\vdots&\mu-1\\1&2&-2&\vdots&0\end{bmatrix}\to\begin{bmatrix}1&2&\lambda&\vdots&\mu+1\\0&-2&-4-\lambda&\vdots&-2\\0&0&-2-\lambda&\vdots&-\mu-1\end{bmatrix}\to\begin{bmatrix}1&2&\lambda&\vdots&\mu+1\\0&1&\frac{\lambda}{2}+2&\vdots&1\\0&0&2+\lambda&\vdots&\mu+1\end{bmatrix}.$$

若方程组无解，则 $r([\boldsymbol{A},\boldsymbol{b}])\neq r(\boldsymbol{A})$，故有 $\lambda=-2$，且 $\mu\neq-1$，故本题应选 (A)．

**4.2**（D）**解** 若 $\boldsymbol{A}\boldsymbol{x}=\boldsymbol{0}$ 仅有零解，则 $r(\boldsymbol{A})=n$，此时 $r([\boldsymbol{A},\boldsymbol{b}])$ 可能是 $n$，也可能是 $n+1$，故 (A) 不成立；

若 $\boldsymbol{A}\boldsymbol{x}=\boldsymbol{0}$ 有非零解，则 $r(\boldsymbol{A})<n$，此时 $r([\boldsymbol{A},\boldsymbol{b}])$ 可能等于 $r(\boldsymbol{A})$，也可能不等于 $r(\boldsymbol{A})$，故 (B) 不成立；

若 $\boldsymbol{A}\boldsymbol{x}=\boldsymbol{b}$ 有无穷多解，则 $r(\boldsymbol{A})=r([\boldsymbol{A},\boldsymbol{b}])<n$，故此时 $\boldsymbol{A}\boldsymbol{x}=\boldsymbol{0}$ 有无穷多解，即有非零解，故 (C) 不成立．应选 (D)．

> **注** (1) 若 $\boldsymbol{A}\boldsymbol{x}=\boldsymbol{0}$ 只有零解，则 $r(\boldsymbol{A})=n$（列满秩）不能推出 $r([\boldsymbol{A},\boldsymbol{b}])=n$，故 $\boldsymbol{A}\boldsymbol{x}=\boldsymbol{b}$ 可能有解，可能无解．
>
> (2) 若 $\boldsymbol{A}\boldsymbol{x}=\boldsymbol{0}$ 有无穷多解（有非零解），则 $r(\boldsymbol{A})<n$（列不满秩）不能推出 $r(\boldsymbol{A})=r([\boldsymbol{A},\boldsymbol{b}])$，故 $\boldsymbol{A}\boldsymbol{x}=\boldsymbol{b}$ 可能有解，可能无解．
>
> (3) 若 $\boldsymbol{A}$ 行满秩，则 $r(\boldsymbol{A})=r([\boldsymbol{A},\boldsymbol{b}])$，故 $\boldsymbol{A}\boldsymbol{x}=\boldsymbol{b}$ 必有解．
>
> (4) 若 $\boldsymbol{A}\boldsymbol{x}=\boldsymbol{b}$ 有唯一解，则 $r(\boldsymbol{A})=r([\boldsymbol{A},\boldsymbol{b}])=\boldsymbol{A}$ 的列数，故 $\boldsymbol{A}\boldsymbol{x}=\boldsymbol{0}$ 只有零解．
>
> (5) 若 $\boldsymbol{A}\boldsymbol{x}=\boldsymbol{b}$ 有无穷多解，则 $r(\boldsymbol{A})=r([\boldsymbol{A},\boldsymbol{b}])<\boldsymbol{A}$ 的列数，故 $\boldsymbol{A}\boldsymbol{x}=\boldsymbol{0}$ 有非零解．
>
> 由 (1)，(2) 可知，(4)，(5) 不能倒推．

**4.3**（B）**解** $\boldsymbol{A}\boldsymbol{x}=\boldsymbol{0}$ 的解向量可由基础解系线性表示，选项中的向量分别记为 $\boldsymbol{\beta}_1,\boldsymbol{\beta}_2,\boldsymbol{\beta}_3,\boldsymbol{\beta}_4$．对于 $\boldsymbol{\beta}_i(i=1,2,3,4)$，若存在 $x_1,x_2,x_3$，使得

$$x_1\boldsymbol{\xi}_1+x_2\boldsymbol{\xi}_2+x_3\boldsymbol{\xi}_3=\boldsymbol{\beta}_i,$$

则 $\boldsymbol{\beta}_i$ 可由 $\boldsymbol{\xi}_1,\boldsymbol{\xi}_2,\boldsymbol{\xi}_3$ 线性表示，即是解向量．因

$$[\boldsymbol{\xi}_1,\boldsymbol{\xi}_2,\boldsymbol{\xi}_3:\boldsymbol{\beta}_1,\boldsymbol{\beta}_2,\boldsymbol{\beta}_3,\boldsymbol{\beta}_4]=\begin{bmatrix}1&2&1&\vdots&-1&0&1&2\\2&-1&0&\vdots&5&4&2&-1\\-3&0&-2&\vdots&3&-9&-3&-2\\0&1&1&\vdots&7&1&1&0\end{bmatrix}$$

$$\to\begin{bmatrix}1&2&1&\vdots&-1&0&1&2\\0&-5&-2&\vdots&7&4&0&-5\\0&6&1&\vdots&0&-9&0&4\\0&1&1&\vdots&7&1&1&0\end{bmatrix}\to\begin{bmatrix}1&2&1&\vdots&-1&0&1&2\\0&-5&-2&\vdots&7&4&0&-5\\0&0&1&\vdots&7&-5&0&-1\\0&-5&0&\vdots&7&10&1&-4\end{bmatrix}$$

$$\to\begin{bmatrix}1&2&1&\vdots&-1&0&1&2\\0&-5&-2&\vdots&7&4&0&-5\\0&1&-1&\vdots&7&-5&0&-1\\0&0&2&\vdots&6&1&1&1\end{bmatrix}\to\begin{bmatrix}1&2&1&\vdots&-1&0&1&2\\0&1&-1&\vdots&7&-5&0&-1\\0&-5&-2&\vdots&7&4&0&-5\\0&0&2&\vdots&6&1&1&1\end{bmatrix}$$

$$\to\begin{bmatrix}1&2&1&\vdots&-1&0&1&2\\0&1&-1&\vdots&7&-5&0&-1\\0&0&-1&\vdots&42&-3&3&-7\\0&0&2&\vdots&0&6&1&1\end{bmatrix}\to\begin{bmatrix}1&2&1&\vdots&-1&0&1&2\\0&1&-1&\vdots&7&-5&0&-1\\0&0&-1&\vdots&42&-3&3&-7\\0&0&0&\vdots&84&0&7&-13\end{bmatrix},$$

故 $[\boldsymbol{\xi}_1,\boldsymbol{\xi}_2,\boldsymbol{\xi}_3]\boldsymbol{x}=\boldsymbol{\beta}_2$ 有解，其他无解，应选 (B)．

**4.4**（C）**解** 和 $\boldsymbol{\xi}_1,\boldsymbol{\xi}_2,\boldsymbol{\xi}_3$ 等价的向量组不一定线性无关（此时向量个数大于秩），和 $\boldsymbol{\xi}_1,\boldsymbol{\xi}_2,\boldsymbol{\xi}_3$ 等秩的向量组中的向量不一定是解向量，由 $(\boldsymbol{\xi}_1-\boldsymbol{\xi}_2)+(\boldsymbol{\xi}_2-\boldsymbol{\xi}_3)+(\boldsymbol{\xi}_3-\boldsymbol{\xi}_1)=\boldsymbol{0}$，知 $\boldsymbol{\xi}_1-\boldsymbol{\xi}_2,\boldsymbol{\xi}_2-\boldsymbol{\xi}_3,\boldsymbol{\xi}_3-\boldsymbol{\xi}_1$ 线性相关，故 (A)，(B)，(D) 均应排除．而

$$[\boldsymbol{\xi}_1+\boldsymbol{\xi}_2,\boldsymbol{\xi}_2+\boldsymbol{\xi}_3,\boldsymbol{\xi}_3+\boldsymbol{\xi}_1]=[\boldsymbol{\xi}_1,\boldsymbol{\xi}_2,\boldsymbol{\xi}_3]\begin{bmatrix}1&0&1\\1&1&0\\0&1&1\end{bmatrix},\ \text{其中}\begin{vmatrix}1&0&1\\1&1&0\\0&1&1\end{vmatrix}=2\neq0,$$

又 $\boldsymbol{\xi}_1,\boldsymbol{\xi}_2,\boldsymbol{\xi}_3$ 线性无关，则 $\boldsymbol{\xi}_1+\boldsymbol{\xi}_2,\boldsymbol{\xi}_2+\boldsymbol{\xi}_3,\boldsymbol{\xi}_3+\boldsymbol{\xi}_1$ 线性无关，且均是解向量，故选 (C)．

**4.5**（C）**解** 由于 $r(\boldsymbol{A})=3$，故线性方程组 $\boldsymbol{A}\boldsymbol{x}=\boldsymbol{0}$ 的基础解系的个数为 $4-r(\boldsymbol{A})=1$．

由于 $\boldsymbol{A}\boldsymbol{\alpha}_1=\boldsymbol{b}$，$\boldsymbol{A}\boldsymbol{\alpha}_2=\boldsymbol{b}$，$\boldsymbol{A}\boldsymbol{\alpha}_3=\boldsymbol{b}$，故

$$\boldsymbol{A}\left(\boldsymbol{\alpha}_1-\frac{\boldsymbol{\alpha}_2+\boldsymbol{\alpha}_3}{2}\right)=\boldsymbol{0},$$

所以 $2\left(\boldsymbol{\alpha}_1-\frac{\boldsymbol{\alpha}_2+\boldsymbol{\alpha}_3}{2}\right)=[2,3,4,5]^{\mathrm{T}}$ 是 $\boldsymbol{A}\boldsymbol{x}=\boldsymbol{0}$ 的解．

根据 $\boldsymbol{A}\boldsymbol{x}=\boldsymbol{b}$ 的解的结构理论，选项 (C) 为 $\boldsymbol{A}\boldsymbol{x}=\boldsymbol{b}$ 的通解．

**4.6** $[-9,1,2,11]^{\mathrm{T}}+k_1[-10,6,-11,11]^{\mathrm{T}}+k_2[8,4,-11,-11]^{\mathrm{T}}$，其中 $k_1,k_2$ 为任意常数

**分析** 求 $\boldsymbol{A}\boldsymbol{x}=\boldsymbol{b}$ 的通解关键是求 $\boldsymbol{A}\boldsymbol{x}=\boldsymbol{0}$ 的基础解系，$\boldsymbol{\xi}_1-\boldsymbol{\xi}_2$，$\boldsymbol{\xi}_2-\boldsymbol{\xi}_3$ 都是 $\boldsymbol{A}\boldsymbol{x}=\boldsymbol{0}$ 的解，关键是要求出 $r(\boldsymbol{A})$，以确定基础解系中解向量的个数．

**解** 系数矩阵 $\boldsymbol{A}$ 是 $3\times4$ 矩阵，$r(\boldsymbol{A})\leqslant3$，由于 $\boldsymbol{A}$ 中第 2，3 行不成比例，故 $r(\boldsymbol{A})\geqslant2$，又因

$$\boldsymbol{\eta}_1=\boldsymbol{\xi}_1-\boldsymbol{\xi}_2=[-10,6,-11,11]^{\mathrm{T}},\ \boldsymbol{\eta}_2=\boldsymbol{\xi}_2-\boldsymbol{\xi}_3=[8,4,-11,-11]^{\mathrm{T}}$$

是 $\boldsymbol{A}\boldsymbol{x}=\boldsymbol{0}$ 的两个线性无关的解，于是 $4-r(\boldsymbol{A})\geqslant2$，因此 $r(\boldsymbol{A})=2$，所以 $\boldsymbol{\xi}_1+k_1\boldsymbol{\eta}_1+k_2\boldsymbol{\eta}_2$ 是此方程组的通解，其中 $k_1,k_2$ 为任意常数．

**4.7** $[2,-6,8]^{\mathrm{T}}$ **解** 将 $\boldsymbol{\eta}=[2,a,b]^{\mathrm{T}}$ 代入 $x_1+2x_2+x_3=-2$，得 $2+2a+b=-2$．

又 $\boldsymbol{\eta}=[2,a,b]^{\mathrm{T}}$ 也是 $\boldsymbol{A}\boldsymbol{x}=\boldsymbol{0}$ 的解，于是 $\boldsymbol{\eta}=[2,a,b]^{\mathrm{T}}$ 能由 $\boldsymbol{\xi}_1,\boldsymbol{\xi}_2$ 表示，于是 $\boldsymbol{\xi}_1,\boldsymbol{\xi}_2,\boldsymbol{\eta}$ 线性相关，进而 $|\boldsymbol{\xi}_1,\boldsymbol{\xi}_2,\boldsymbol{\eta}|=\begin{vmatrix}1&2&2\\3&-1&a\\-2&3&b\end{vmatrix}=0$．于是 $a+b-2=0$，解得 $a=-6,b=8$，从而 $\boldsymbol{\eta}=[2,-6,8]^{\mathrm{T}}$．

**4.8** **解** 对增广矩阵作初等行变换化成阶梯形矩阵．

$$[\boldsymbol{A}\vdots\boldsymbol{b}]=\begin{bmatrix}1&5&-1&-1&\vdots&-1\\1&-2&1&3&\vdots&3\\3&8&-1&1&\vdots&1\\1&-9&3&7&\vdots&7\end{bmatrix}\to\begin{bmatrix}1&5&-1&-1&\vdots&-1\\0&-7&2&4&\vdots&4\\0&-7&2&4&\vdots&4\\0&-14&4&8&\vdots&8\end{bmatrix}$$

$$\to\begin{bmatrix}1&5&-1&-1&\vdots&-1\\0&-7&2&4&\vdots&4\\0&0&0&0&\vdots&0\\0&0&0&0&\vdots&0\end{bmatrix}.$$

取自由未知量 $x_3=k_1$，$x_4=k_2$，代入得

$$x_2=-\frac17(4-2k_1-4k_2)=-\frac47+\frac27k_1+\frac47k_2,$$

$$x_1=-1+k_1+k_2-5\left(-\frac47+\frac27k_1+\frac47k_2\right)=\frac{13}{7}-\frac37k_1-\frac{13}{7}k_2,$$

得通解为

$$\begin{bmatrix}x_1\\x_2\\x_3\\x_4\end{bmatrix}=\begin{bmatrix}\frac{13}{7}-\frac37k_1-\frac{13}{7}k_2\\-\frac47+\frac27k_1+\frac47k_2\\k_1\\k_2\end{bmatrix}=\begin{bmatrix}\frac{13}{7}\\-\frac47\\0\\0\end{bmatrix}+k_1\begin{bmatrix}-\frac37\\\frac27\\1\\0\end{bmatrix}+k_2\begin{bmatrix}-\frac{13}{7}\\\frac47\\0\\1\end{bmatrix},$$

其中 $k_1,k_2$ 是任意常数，$\begin{bmatrix}-\frac37\\\frac27\\1\\0\end{bmatrix}^{\mathrm{T}}$，$\begin{bmatrix}-\frac{13}{7}\\\frac47\\0\\1\end{bmatrix}^{\mathrm{T}}$ 为对应的齐次线性方程组的基础解系．

**4.9** (1) **解** 首先，对增广矩阵 $[\boldsymbol{A}:\boldsymbol{\xi}_1]$ 作初等行变换：

$$[\boldsymbol{A}:\boldsymbol{\xi}_1]=\begin{bmatrix}1&-1&-1&\vdots&-1\\-1&1&1&\vdots&1\\0&-4&-2&\vdots&-2\end{bmatrix}\to\begin{bmatrix}1&-1&-1&\vdots&-1\\0&2&1&\vdots&1\\0&0&0&\vdots&0\end{bmatrix},$$

故得其基础解系为 $[1,-1,2]^{\mathrm{T}}$，一个特解为 $\begin{bmatrix}-\frac12\\\frac12\\0\end{bmatrix}^{\mathrm{T}}$，从而

$$\boldsymbol{\xi}_2=\begin{bmatrix}-\frac12\\\frac12\\0\end{bmatrix}^{\mathrm{T}}+C_1[1,-1,2]^{\mathrm{T}}\ \text{或}\ \boldsymbol{\xi}_2=\begin{bmatrix}-\frac12+C_1\\\frac12-C_1\\2C_1\end{bmatrix},$$

其中 $C_1$ 为任意常数．

其次，$\boldsymbol{A}^2=\begin{bmatrix}2&2&0\\-2&-2&0\\4&4&0\end{bmatrix}$，对增广矩阵 $[\boldsymbol{A}^2:\boldsymbol{\xi}_1]$ 作初等行变换：

$$[\boldsymbol{A}^2:\boldsymbol{\xi}_1]=\begin{bmatrix}2&2&0&\vdots&-1\\-2&-2&0&\vdots&1\\4&4&0&\vdots&-2\end{bmatrix}\to\begin{bmatrix}1&1&0&\vdots&-\frac12\\0&0&0&\vdots&0\\0&0&0&\vdots&0\end{bmatrix},$$

故得基础解系为 $[-1,1,0]^{\mathrm{T}}$，$[0,0,1]^{\mathrm{T}}$，一个特解为 $\begin{bmatrix}-\frac12\\0\\0\end{bmatrix}^{\mathrm{T}}$，从而

$$\boldsymbol{\xi}_3=C_2[-1,1,0]^{\mathrm{T}}+C_3[0,0,1]^{\mathrm{T}}+\begin{bmatrix}-\frac12\\0\\0\end{bmatrix}^{\mathrm{T}}\ \text{或}\ \boldsymbol{\xi}_3=\begin{bmatrix}-\frac12-C_2\\C_2\\C_3\end{bmatrix},$$

其中 $C_2,C_3$ 为任意常数．

(2) **证明** 只需证明行列式 $|\boldsymbol{\xi}_1,\boldsymbol{\xi}_2,\boldsymbol{\xi}_3|\neq0$ 即可．事实上，

$$|\boldsymbol{\xi}_1,\boldsymbol{\xi}_2,\boldsymbol{\xi}_3|=\begin{vmatrix}-1&-\frac12+C_1&-\frac12-C_2\\1&\frac12-C_1&C_2\\-2&2C_1&C_3\end{vmatrix}=\begin{vmatrix}-1&-\frac12&-\frac12-C_2\\1&\frac12&C_2\\-2&0&C_3\end{vmatrix}=\begin{vmatrix}0&0&-\frac12\\1&\frac12&C_2\\-2&0&C_3\end{vmatrix}=-\frac12\neq0,$$

故 $\boldsymbol{\xi}_1,\boldsymbol{\xi}_2,\boldsymbol{\xi}_3$ 线性无关．

**4.10** **分析** (1) 对（I）的增广矩阵作初等行变换，计算它的通解．

(2) 将（I）的通解代入（II）的各个方程，即可得出参数 $m,n,t$ 的值．

**解** (1) 对（I）的增广矩阵 $\overline{\boldsymbol{A}}$ 作初等行变换，有

$$\overline{\boldsymbol{A}}=\begin{bmatrix}1&1&0&-2&\vdots&-6\\4&-1&-1&-1&\vdots&1\\3&-1&-1&0&\vdots&3\end{bmatrix}\to\begin{bmatrix}1&0&0&-1&\vdots&-2\\0&1&0&-1&\vdots&-4\\0&0&1&-2&\vdots&-5\end{bmatrix},$$

所以（I）的通解为

$$[x_1,x_2,x_3,x_4]^{\mathrm{T}}=C[1,1,2,1]^{\mathrm{T}}+[-2,-4,-5,0]^{\mathrm{T}},$$

其中 $C$ 为任意常数．

(2) 由 (1) 知 $x_1=C-2$，$x_2=C-4$，$x_3=2C-5$，$x_4=C$，将其代入（II）的各个方程，整理得

$$\begin{cases}(m-2)C+(8-4m)=0,\\(n-4)C+(16-4n)=0,\\t-6=0,\end{cases}$$

令 $C=0$，解得 $m=2$，$n=4$，$t=6$．

当 $m=2$，$n=4$，$t=6$ 时，代入方程组（II），有

$$\begin{cases}x_1+2x_2-x_3-x_4=-5,\\4x_2-x_3-2x_4=-11,\\x_3-2x_4=-5.\end{cases}$$

对其增广矩阵作初等行变换，有

$$\begin{bmatrix}1&2&-1&-1&\vdots&-5\\0&4&-1&-2&\vdots&-11\\0&0&1&-2&\vdots&-5\end{bmatrix}\to\begin{bmatrix}1&0&0&-1&\vdots&-2\\0&1&0&-1&\vdots&-4\\0&0&1&-2&\vdots&-5\end{bmatrix},$$

由此可知，当 $m=2$，$n=4$，$t=6$ 时，方程组（I）与（II）同解．