# 第5讲 特征值与特征向量

> 本讲已对照原书扫描件逐页校对，公式改用 LaTeX 重排；原书插图以文字图注保留。

## 基础知识结构

- 特征值与特征向量
  - 定义
  - 求法
  - 性质与重要结论
- 相似
  - 矩阵的相似
    - 定义（什么是相似？为什么相似？怎么相似？）
    - 性质
    - 重要结论
    - 两个矩阵是否相似的判别
    - 反求参数
  - 矩阵的相似对角化
    - 定义
    - 可相似对角化的条件
      - 两个充要
      - 两个充分
    - 基本步骤
    - 反求 $\boldsymbol{A}$
    - 求 $\boldsymbol{A}^k$ 与 $f(\boldsymbol{A})$
  - 实对称矩阵的相似对角化
- ① 初等变换化标准形

$$\boldsymbol{A}\to\boldsymbol{B}_1\to\boldsymbol{B}_2\to\cdots\to\begin{bmatrix}\boldsymbol{E}_r&\boldsymbol{O}\\\boldsymbol{O}&\boldsymbol{O}\end{bmatrix}$$

- ② 相似对角化

$$\boldsymbol{A}\sim\boldsymbol{B}_1\sim\boldsymbol{B}_2\sim\begin{bmatrix}\lambda_1&&\\&\ddots&\\&&\lambda_n\end{bmatrix}$$

## 基础内容精讲

### 一、特征值与特征向量的定义

设 $\boldsymbol{A}$ 是 $n$ 阶矩阵，$\lambda$ 是一个数，若存在 $n$ 维非零列向量 $\boldsymbol{\xi}$，使得

$$\boldsymbol{A}\boldsymbol{\xi}=\lambda\boldsymbol{\xi},$$

则称 $\lambda$ 是 $\boldsymbol{A}$ 的特征值，$\boldsymbol{\xi}$ 是 $\boldsymbol{A}$ 的对应于特征值 $\lambda$ 的特征向量．

### 二、矩阵的特征值与特征向量的求法

由①式，得 $(\lambda\boldsymbol{E}-\boldsymbol{A})\boldsymbol{\xi}=\boldsymbol{0}$，因 $\boldsymbol{\xi}\neq\boldsymbol{0}$，故齐次方程组 $(\lambda\boldsymbol{E}-\boldsymbol{A})\boldsymbol{x}=\boldsymbol{0}$ 有非零解，于是

$$|\lambda\boldsymbol{E}-\boldsymbol{A}|=\begin{vmatrix}\lambda-a_{11}&-a_{12}&\cdots&-a_{1n}\\-a_{21}&\lambda-a_{22}&\cdots&-a_{2n}\\\vdots&\vdots&&\vdots\\-a_{n1}&-a_{n2}&\cdots&\lambda-a_{nn}\end{vmatrix}=0.$$  ②

②式称为 $\boldsymbol{A}$ 的特征方程，是未知量 $\lambda$ 的 $n$ 次方程，有 $n$ 个根（重根按照重数计），$\lambda\boldsymbol{E}-\boldsymbol{A}$ 称为特征矩阵，$|\lambda\boldsymbol{E}-\boldsymbol{A}|$ 称为特征多项式．

由此可知，上、下三角矩阵与对角矩阵的特征值就是其主对角线元素，如 $\boldsymbol{A}=\begin{bmatrix}a_{11}&0&0\\0&a_{22}&0\\0&0&a_{33}\end{bmatrix}$，则 $|\lambda\boldsymbol{E}-\boldsymbol{A}|=\begin{vmatrix}\lambda-a_{11}&0&0\\0&\lambda-a_{22}&0\\0&0&\lambda-a_{33}\end{vmatrix}=0$，于是 $\lambda_1=a_{11}$，$\lambda_2=a_{22}$，$\lambda_3=a_{33}$．

于是，求解具体型矩阵的特征值与特征向量，一般先用特征方程 $|\lambda\boldsymbol{E}-\boldsymbol{A}|=0$ 求出 $\lambda$，再解齐次线性方程组 $(\lambda\boldsymbol{E}-\boldsymbol{A})\boldsymbol{x}=\boldsymbol{0}$，求出特征向量．

**例 5.1** 求矩阵 $\boldsymbol{A}=\begin{bmatrix}2&2&-2\\2&5&-4\\-2&-4&5\end{bmatrix}$ 的特征值与特征向量．

**分析** 考研中求特征值，若矩阵无规律，基本上考 2 阶；若矩阵有规律，可考 $n$ 阶（递推，数学归纳）．

**解** 由特征方程

$$|\lambda\boldsymbol{E}-\boldsymbol{A}|=\begin{vmatrix}\lambda-2&-2&2\\-2&\lambda-5&4\\2&4&\lambda-5\end{vmatrix}=\begin{vmatrix}\lambda-2&-2&0\\-2&\lambda-5&\lambda-1\\2&4&\lambda-1\end{vmatrix}=\begin{vmatrix}\lambda-2&-2&0\\-4&\lambda-9&0\\2&4&\lambda-1\end{vmatrix}=(\lambda-1)(\lambda^2-11\lambda+10)=(\lambda-1)^2(\lambda-10)=0,$$

知 $\boldsymbol{A}$ 有特征值 $\lambda_1=\lambda_2=1$，$\lambda_3=10$．

当 $\lambda_1=\lambda_2=1$ 时，有

$$(\boldsymbol{E}-\boldsymbol{A})\boldsymbol{x}=\begin{bmatrix}-1&-2&2\\-2&-4&4\\2&4&-4\end{bmatrix}\begin{bmatrix}x_1\\x_2\\x_3\end{bmatrix}=\boldsymbol{0},$$

解得基础解系为 $\boldsymbol{\xi}_1=[-2,1,0]^{\mathrm{T}}$，$\boldsymbol{\xi}_2=[2,0,1]^{\mathrm{T}}$，则 $k_1\boldsymbol{\xi}_1+k_2\boldsymbol{\xi}_2$ 即为 $\lambda_1=\lambda_2=1$ 的全部特征向量，$k_1,k_2$ 不全为 $0$．

当 $\lambda_3=10$ 时，有

$$(10\boldsymbol{E}-\boldsymbol{A})\boldsymbol{x}=\begin{bmatrix}8&-2&2\\-2&5&4\\2&4&5\end{bmatrix}\begin{bmatrix}x_1\\x_2\\x_3\end{bmatrix}=\boldsymbol{0}, \tag{*}$$

解得基础解系为 $\boldsymbol{\xi}_3=[1,2,-2]^{\mathrm{T}}$，则 $k_3\boldsymbol{\xi}_3$ 即为 $\lambda_3=10$ 的全部特征向量，$k_3\neq0$．

> **注 1** 解方程组 (*) 的技巧：
>
> $\lambda_3=10$ 是单根，$\boldsymbol{A}$ 是实对称矩阵，必可相似对角化，故 $r(10\boldsymbol{E}-\boldsymbol{A})=2$，必有一个方程是多余方程．因 $10\boldsymbol{E}-\boldsymbol{A}$ 中 3 行均不成比例，任一方程均是另外两个方程的线性组合，故可去除任一方程，例如去掉第一个方程，剩下的仍是同解方程组，
>
> $$\begin{bmatrix}-2&5&4\\2&4&5\\0&0&0\end{bmatrix}\to\begin{bmatrix}-2&5&4\\0&9&9\\0&0&0\end{bmatrix}\to\begin{bmatrix}-2&5&4\\0&1&1\\0&0&0\end{bmatrix}\to\begin{bmatrix}-2&0&-1\\0&1&1\\0&0&0\end{bmatrix},$$
>
> 解得 $\boldsymbol{\xi}_3=[1,2,-2]^{\mathrm{T}}$．

> **注 2** 用 $|\lambda\boldsymbol{E}-\boldsymbol{A}|=0$ 求出全部的 $\lambda$ 是起步，也是关键．上面的例子都是用行列式的性质写成了 $|\lambda\boldsymbol{E}-\boldsymbol{A}|=(\lambda-\lambda_1)(\lambda-\lambda_2)\cdots(\lambda-\lambda_n)$ 的形式，但如果有些技巧想不到，而直接展开成 $\lambda$ 的 $n$ 次多项式 $f(\lambda)$，那又该如何求特征根呢？
>
> 例如，设 $\boldsymbol{A}=\begin{bmatrix}2&-2&0\\-2&1&-2\\0&-2&0\end{bmatrix}$，求矩阵 $\boldsymbol{A}$ 的特征多项式 $|\lambda\boldsymbol{E}-\boldsymbol{A}|$ 及 $\boldsymbol{A}$ 的全部特征值．
>
> **解**
>
> $$|\lambda\boldsymbol{E}-\boldsymbol{A}|=\begin{vmatrix}\lambda-2&2&0\\2&\lambda-1&2\\0&2&\lambda\end{vmatrix}=\begin{vmatrix}\lambda+2&2&0\\2(\lambda+2)&\lambda-1&2\\2(\lambda+2)&2&\lambda\end{vmatrix}=(\lambda+2)\begin{vmatrix}1&2&0\\2&\lambda-1&2\\2&2&\lambda\end{vmatrix}=(\lambda+2)\begin{vmatrix}1&0&0\\2&\lambda-5&2\\2&-2&\lambda\end{vmatrix}=(\lambda+2)\begin{vmatrix}\lambda-5&2\\-2&\lambda\end{vmatrix}=(\lambda+2)(\lambda^2-5\lambda+4)=(\lambda+2)(\lambda-1)(\lambda-4),$$
>
> 所以 $\boldsymbol{A}$ 的特征值为 $-2,1,4$．
>
> 但以上过程可能有的考生一时想不到，而直接展开：
>
> $$\begin{vmatrix}\lambda-2&2&0\\2&\lambda-1&2\\0&2&\lambda\end{vmatrix}=\lambda(\lambda-1)(\lambda-2)-4(\lambda-2)-4\lambda=\lambda^3-3\lambda^2-6\lambda+8.$$
>
> 矩阵 $\boldsymbol{A}$ 的特征多项式 $f(\lambda)=|\lambda\boldsymbol{E}-\boldsymbol{A}|$ 求出来了，但 $f(\lambda)$ 是 $\lambda$ 的三次多项式，求特征根有些困难．为此介绍三个简单而有效的 $k$ 次多项式方程
>
> $$f(\lambda)=a_k\lambda^k+\cdots+a_1\lambda+a_0=0$$
>
> 的求根方法：
>
> ① 若 $a_0=0$，则 $f(0)=0$，所以此时 $0$ 是 $f(\lambda)=0$ 的根．
>
> ② 若 $a_k+a_{k-1}+\cdots+a_1+a_0=0$，则 $f(1)=0$，所以此时 $1$ 是 $f(\lambda)=0$ 的根．
>
> ③ 若 $f(\lambda)$ 的偶次项（包括 $a_0$）系数之和等于奇次项系数之和，则 $f(-1)=0$，所以此时 $-1$ 是 $f(\lambda)=0$ 的根．

> 据此，在本例中 $f(\lambda)=\lambda^3-3\lambda^2-6\lambda+8$，因 $1+(-3)+(-6)+8=0$，所以 $1$ 是 $f(\lambda)=0$ 的根．从而 $\lambda-1$ 是 $f(\lambda)$ 的一个因式，进一步分解 $f(\lambda)$，可用多项式的带余除法
>
> $$\begin{array}{ll} \lambda^2-2\lambda-8 \\ \lambda-1\ \overline{)\ \lambda^3-3\lambda^2-6\lambda+8} \\ \lambda^3-\lambda^2 \\ \hline -2\lambda^2-6\lambda \\ -2\lambda^2+2\lambda \\ \hline -8\lambda+8 \\ -8\lambda+8 \\ \hline 0 \end{array}$$
>
> 则 $f(\lambda)=(\lambda-1)(\lambda^2-2\lambda-8)$．而 $\lambda^2-2\lambda-8$ 作为二次三项式的因式分解考生是熟悉的，故有
>
> $$f(\lambda)=(\lambda-1)(\lambda+2)(\lambda-4),$$
>
> 所以 $\boldsymbol{A}$ 的 3 个特征值为 $-2,1,4$．
>
> 这里所说的三个求根方法常称为试根法．多项式的带余除法和常数的带余除法形式上基本相同．上述这些原理浅显易懂，很容易掌握，且很实用，再看一题．
>
> 设
>
> $$\boldsymbol{A}=\begin{bmatrix}5&6&-10\\-6&1&6\\-2&3&0\end{bmatrix},$$
>
> 求矩阵 $\boldsymbol{A}$ 的特征多项式和全部特征值．
>
> **解**
>
> $$|\lambda\boldsymbol{E}-\boldsymbol{A}|=\begin{vmatrix}\lambda-5&-6&10\\6&\lambda-1&-6\\2&-3&\lambda\end{vmatrix}=\begin{vmatrix}\lambda-5&-6&\lambda+5\\6&\lambda-1&-6\\2&-3&\lambda+2\end{vmatrix}=\begin{vmatrix}\lambda-9&0&-\lambda+1\\6&\lambda-1&0\\2&-3&\lambda+2\end{vmatrix}=\begin{vmatrix}\lambda-9&0&-\lambda+1\\6&\lambda-1&0\\0&-\frac{\lambda}{3}-\frac{8}{3}&\lambda+2\end{vmatrix}=(\lambda-9)(\lambda-1)(\lambda+2)+6(-\lambda+1)\left(-\frac{\lambda}{3}-\frac{8}{3}\right)$$
>
> $$\overset{(*)}{=}(\lambda-1)\bigl[(\lambda-9)(\lambda+2)+(2\lambda+16)\bigr]=(\lambda-1)(\lambda^2-5\lambda-2)=(\lambda-1)\left(\lambda-\frac{5+\sqrt{33}}{2}\right)\left(\lambda-\frac{5-\sqrt{33}}{2}\right).$$
>
> 所以 $\boldsymbol{A}$ 的 3 个特征值为 $1,\dfrac{5+\sqrt{33}}{2},\dfrac{5-\sqrt{33}}{2}$．

> (*) 处提出公因子 $\lambda-1$ 是重要的，有了这一步下面就能将特征多项式完全分解，从而求出 $\boldsymbol{A}$ 的全部特征值．如有考生忽略了提出公因子，或在计算 $|\lambda\boldsymbol{E}-\boldsymbol{A}|$ 时用其他方法得出
>
> $$f(\lambda)=|\lambda\boldsymbol{E}-\boldsymbol{A}|=\lambda^3-6\lambda^2+3\lambda+2,$$
>
> 可利用上面介绍的试根法求根．因
>
> $$1+(-6)+3+2=0,$$
>
> 故 $1$ 是 $f(\lambda)=0$ 的一个根，从而 $\lambda-1$ 是 $f(\lambda)$ 的一个因式．再用多项式的带余除法
>
> $$\begin{array}{ll} \lambda^2-5\lambda-2 \\ \lambda-1\ \overline{)\ \lambda^3-6\lambda^2+3\lambda+2} \\ \lambda^3-\lambda^2 \\ \hline -5\lambda^2+3\lambda \\ -5\lambda^2+5\lambda \\ \hline -2\lambda+2 \\ -2\lambda+2 \\ \hline 0 \end{array}$$
>
> 可得
>
> $$f(\lambda)=(\lambda-1)(\lambda^2-5\lambda-2),$$
>
> 同样可求得 $\boldsymbol{A}$ 的 3 个特征值为 $1,\dfrac{5+\sqrt{33}}{2},\dfrac{5-\sqrt{33}}{2}$．
>
> 其实，还有一个定理可供考生试根：
>
> **定理** 设
>
> $$f(x)=1\cdot x^k+a_{k-1}x^{k-1}+\cdots+a_1x+a_0$$
>
> 是系数 $a_i$ $(i=0,1,2,\cdots,k-1)$ 都是整数的多项式，则 $f(x)=0$ 的有理根都是整数，且均是 $a_0$ 的因子．
>
> 例如，设 3 阶方阵 $\boldsymbol{A}$ 的特征多项式为
>
> $$f(\lambda)=|\lambda\boldsymbol{E}-\boldsymbol{A}|=\lambda^3-4\lambda^2+3\lambda+2,$$
>
> 求矩阵 $\boldsymbol{A}$ 的特征值．
>
> **解** 根据上述定理，$f(\lambda)=0$ 的有理根只可能是 $\pm1,\pm2$．计算得
>
> $$f(1)=2\neq0,\ f(-1)=-6\neq0,\ f(2)=0,\ f(-2)=-28\neq0,$$
>
> 故 $f(\lambda)=0$ 的有理根只有一个，即 $\lambda_1=2$．从而 $\lambda-2$ 是 $f(\lambda)$ 的一个因式．用多项式的带余除法可得
>
> $$f(\lambda)=(\lambda-2)(\lambda^2-2\lambda-1).$$
>
> 对二次多项式方程 $\lambda^2-2\lambda-1=0$ 用求根公式得出两个根为
>
> $$\lambda_2=1+\sqrt2,\ \lambda_3=1-\sqrt2.$$
>
> 综上可知，$\boldsymbol{A}$ 的 3 个特征值为 $2,1+\sqrt2,1-\sqrt2$．

### 三、特征值、特征向量的性质与重要结论

#### 1. 特征值的性质与重要结论

(1) $\lambda_0$ 是 $\boldsymbol{A}$ 的特征值 $\Leftrightarrow |\lambda_0\boldsymbol{E}-\boldsymbol{A}|=0$（建立方程求参数或证明行列式 $|\lambda_0\boldsymbol{E}-\boldsymbol{A}|=0$）；$\lambda_0$ 不是 $\boldsymbol{A}$ 的特征值 $\Leftrightarrow |\lambda_0\boldsymbol{E}-\boldsymbol{A}|\neq0$（矩阵可逆，满秩）．

> **注** 这里常见的命题方法：若 $|a\boldsymbol{A}+b\boldsymbol{E}|=0$（或 $a\boldsymbol{A}+b\boldsymbol{E}$ 不可逆），$a\neq0$，则 $-\dfrac{b}{a}$ 是 $\boldsymbol{A}$ 的特征值．

(2) 若 $\lambda_1,\lambda_2,\cdots,\lambda_n$ 是 $\boldsymbol{A}$ 的 $n$ 个特征值，则

$$\begin{cases}|\boldsymbol{A}|=\lambda_1\lambda_2\cdots\lambda_n,\\ \mathrm{tr}(\boldsymbol{A})=\lambda_1+\lambda_2+\cdots+\lambda_n.\end{cases}$$

> **注** 以 3 阶矩阵为例，证明并作推广．
>
> 设 $\boldsymbol{A}=\begin{bmatrix}a_{11}&a_{12}&a_{13}\\a_{21}&a_{22}&a_{23}\\a_{31}&a_{32}&a_{33}\end{bmatrix}$，并定义 3 阶矩阵的 $k$ 阶主子式为 $\begin{vmatrix}a_{i_1i_1}&\cdots&a_{i_1i_k}\\\vdots&&\vdots\\a_{i_ki_1}&\cdots&a_{i_ki_k}\end{vmatrix}$，则 $|\lambda\boldsymbol{E}-\boldsymbol{A}|=\begin{vmatrix}\lambda-a_{11}&-a_{12}&-a_{13}\\-a_{21}&\lambda-a_{22}&-a_{23}\\-a_{31}&-a_{32}&\lambda-a_{33}\end{vmatrix}$ 是 $\lambda$ 的一元三次多项式，且 1 阶主子式为 $a_{11},a_{22},a_{33}$；2 阶主子式为 $\begin{vmatrix}a_{22}&a_{23}\\a_{32}&a_{33}\end{vmatrix}=A_{11},\begin{vmatrix}a_{11}&a_{13}\\a_{31}&a_{33}\end{vmatrix}=A_{22},\begin{vmatrix}a_{11}&a_{12}\\a_{21}&a_{22}\end{vmatrix}=A_{33}$；3 阶主子式为 $|\boldsymbol{A}|$，则
>
> $$|\lambda\boldsymbol{E}-\boldsymbol{A}|=\begin{vmatrix}\lambda-a_{11}&-a_{12}&-a_{13}\\-a_{21}&\lambda-a_{22}&-a_{23}\\-a_{31}&-a_{32}&\lambda-a_{33}\end{vmatrix}=\begin{vmatrix}\lambda-a_{11}&0-a_{12}&0-a_{13}\\0-a_{21}&\lambda-a_{22}&0-a_{23}\\0-a_{31}&0-a_{32}&\lambda-a_{33}\end{vmatrix},$$
>
> 将上述行列式全部拆开，得
>
> $$|\lambda\boldsymbol{E}-\boldsymbol{A}|=\lambda^3-(a_{11}+a_{22}+a_{33})\lambda^2+(A_{11}+A_{22}+A_{33})\lambda-|\boldsymbol{A}|.$$  ①

> 设
>
> $$|\lambda\boldsymbol{E}-\boldsymbol{A}|=(\lambda-\lambda_1)(\lambda-\lambda_2)(\lambda-\lambda_3)=\lambda^3-(\lambda_1+\lambda_2+\lambda_3)\lambda^2+(\lambda_1\lambda_2+\lambda_1\lambda_3+\lambda_2\lambda_3)\lambda-\lambda_1\lambda_2\lambda_3.$$  ②
>
> 比较①，②两式，得
>
> $$\begin{cases}a_{11}+a_{22}+a_{33}=\lambda_1+\lambda_2+\lambda_3,\\ A_{11}+A_{22}+A_{33}=\lambda_1\lambda_2+\lambda_1\lambda_3+\lambda_2\lambda_3,\\ |\boldsymbol{A}|=\lambda_1\lambda_2\lambda_3.\end{cases}$$（$k$ 阶主子式之和 = 任意 $k$ 个特征值乘积之和）
>
> 以后会经常用到这里的结论．

#### 2. 特征向量的性质与重要结论

(1) $\boldsymbol{\xi}(\neq\boldsymbol{0})$ 是 $\boldsymbol{A}$ 的属于 $\lambda_0$ 的特征向量 $\Leftrightarrow \boldsymbol{\xi}$ 是 $(\lambda_0\boldsymbol{E}-\boldsymbol{A})\boldsymbol{x}=\boldsymbol{0}$ 的非零解．

(2) 重要结论．

① $k$ 重特征值 $\lambda$ 至多只有 $k$ 个线性无关的特征向量（不用证明）．

② 若 $\boldsymbol{\xi}_1,\boldsymbol{\xi}_2$ 是 $\boldsymbol{A}$ 的属于不同特征值 $\lambda_1,\lambda_2$ 的特征向量，则 $\boldsymbol{\xi}_1,\boldsymbol{\xi}_2$ 线性无关．

> **注** 证明：$n$ 阶方阵 $\boldsymbol{A}$ 的任意两个不同特征值 $\lambda_1,\lambda_2$ 对应的两个特征向量线性无关．
>
> **证** 设 $\boldsymbol{A}$ 的特征值 $\lambda_1,\lambda_2(\lambda_1\neq\lambda_2)$ 对应的特征向量分别是 $\boldsymbol{\xi}_1,\boldsymbol{\xi}_2$（$\boldsymbol{\xi}_i\neq\boldsymbol{0}$，$i=1,2$），即
>
> $$\boldsymbol{A}\boldsymbol{\xi}_1=\lambda_1\boldsymbol{\xi}_1,\ \boldsymbol{A}\boldsymbol{\xi}_2=\lambda_2\boldsymbol{\xi}_2.$$
>
> 考查
>
> $$k_1\boldsymbol{\xi}_1+k_2\boldsymbol{\xi}_2=\boldsymbol{0}.$$  ①
>
> 式①两端左边乘 $\boldsymbol{A}$，得
>
> $$\boldsymbol{A}(k_1\boldsymbol{\xi}_1+k_2\boldsymbol{\xi}_2)=k_1\boldsymbol{A}\boldsymbol{\xi}_1+k_2\boldsymbol{A}\boldsymbol{\xi}_2=k_1\lambda_1\boldsymbol{\xi}_1+k_2\lambda_2\boldsymbol{\xi}_2=\boldsymbol{0}.$$  ②
>
> 式①两边乘 $\lambda_1$，得
>
> $$k_1\lambda_1\boldsymbol{\xi}_1+k_2\lambda_1\boldsymbol{\xi}_2=\boldsymbol{0}.$$  ③
>
> 式③减式②，得 $k_2(\lambda_1-\lambda_2)\boldsymbol{\xi}_2=\boldsymbol{0}$．因 $\lambda_1\neq\lambda_2$，$\boldsymbol{\xi}_2\neq\boldsymbol{0}$，故 $k_2=0$．
>
> 将 $k_2=0$ 代入式①，因 $\boldsymbol{\xi}_1\neq\boldsymbol{0}$，得 $k_1=0$，故不同特征值 $\lambda_1,\lambda_2$ 对应的特征向量线性无关．

**拓展** 从几何上来理解性质②．

(1) 若特征值 $\lambda$ 对应有 2 个线性无关的特征向量 $\boldsymbol{\xi}_1,\boldsymbol{\xi}_2$，则由 $\boldsymbol{\xi}_1,\boldsymbol{\xi}_2$ 张成的平面 $\pi$ 上的所有向量都是 $\lambda$ 对应的特征向量，即 $\boldsymbol{\xi}=k_1\boldsymbol{\xi}_1+k_2\boldsymbol{\xi}_2$ 也是 $\lambda$ 对应的特征向量．

> 图 5-1：由两个线性无关特征向量 $\boldsymbol{\xi}_1,\boldsymbol{\xi}_2$ 张成的平面示意图．

假设 $\lambda=3$，即 $\boldsymbol{A}\boldsymbol{\xi}=3\boldsymbol{\xi}$，从几何上来看，就是：线性变换 $\boldsymbol{A}$ 作用到平面 $\pi$ 的向量 $\boldsymbol{\xi}$ 上，其作用结果为将向量 $\boldsymbol{\xi}$ 变为原来的 3 倍．

需要注意的是：线性变换 $\boldsymbol{A}$ 只有作用到这样一个特定的平面 $\pi$ 上时，才会有这样的效果，并不是作用到其他平面上时，都有这样的效果．

(2) 类似地，若特征值 $\lambda$ 对应 1 个线性无关的特征向量 $\boldsymbol{\xi}$，则由 $\boldsymbol{\xi}$ 张成一条线，此时 $\boldsymbol{A}\boldsymbol{\xi}=3\boldsymbol{\xi}$ 的几何意义为：线性变换 $\boldsymbol{A}$ 作用到这条线上的向量上时，其作用结果为将向量 $\boldsymbol{\xi}$ 变为原来的 3 倍．

> 图 5-2：由单个特征向量 $\boldsymbol{\xi}$ 张成的直线示意图．

同样地，$\boldsymbol{A}$ 只有作用到这样一个特定的直线上时，才会有这样的效果，并不是作用到其他直线上时，都有这样的效果．

(3) 一个特征值 $\lambda$ 只能与自己对应的特定子空间（特征向量张成的子空间）配对，也就是说 $\lambda$ 只能作用到这个特定的子空间上，作用不到别的空间上．

(4) 至此，就可以从几何意义的角度来理解性质②了．

设 $\lambda_1=2,\lambda_2=3$，若 $\boldsymbol{\xi}_1,\boldsymbol{\xi}_2$ 线性相关，则 $\lambda_1,\lambda_2$ 都能和 $\boldsymbol{\xi}_1$ 配对了．这样，在线性变换 $\boldsymbol{A}$ 的作用下，$\boldsymbol{\xi}_1$ 既变为原来的 2 倍，又变为原来的 3 倍，这是不可能的．

③ 若 $\boldsymbol{\xi}_1,\boldsymbol{\xi}_2$ 是 $\boldsymbol{A}$ 的属于同一特征值 $\lambda$ 的特征向量，则非零向量 $k_1\boldsymbol{\xi}_1+k_2\boldsymbol{\xi}_2$ 仍是 $\boldsymbol{A}$ 的属于特征值 $\lambda$ 的特征向量．（常考其中一个系数（如 $k_2$）等于 0 的情形）

④ 若 $\boldsymbol{\xi}_1,\boldsymbol{\xi}_2$ 是 $\boldsymbol{A}$ 的属于不同特征值 $\lambda_1,\lambda_2$ 的特征向量，则当 $k_1\neq0,k_2\neq0$ 时，$k_1\boldsymbol{\xi}_1+k_2\boldsymbol{\xi}_2$ 不是 $\boldsymbol{A}$ 的任何特征值的特征向量．（常考 $k_1=k_2=1$ 的情形）

> **注** **证** 反证法．假设 $k_1\boldsymbol{\xi}_1+k_2\boldsymbol{\xi}_2$ 是 $\boldsymbol{A}$ 的特征向量，则存在数 $\lambda$，有
>
> $$\boldsymbol{A}(k_1\boldsymbol{\xi}_1+k_2\boldsymbol{\xi}_2)=\lambda(k_1\boldsymbol{\xi}_1+k_2\boldsymbol{\xi}_2),$$
>
> 即
>
> $$k_1\boldsymbol{A}\boldsymbol{\xi}_1+k_2\boldsymbol{A}\boldsymbol{\xi}_2=k_1\lambda\boldsymbol{\xi}_1+k_2\lambda\boldsymbol{\xi}_2,$$
>
> 也即
>
> $$k_1\lambda_1\boldsymbol{\xi}_1+k_2\lambda_2\boldsymbol{\xi}_2=k_1\lambda\boldsymbol{\xi}_1+k_2\lambda\boldsymbol{\xi}_2,$$
>
> 移项，得
>
> $$k_1(\lambda_1-\lambda)\boldsymbol{\xi}_1+k_2(\lambda_2-\lambda)\boldsymbol{\xi}_2=\boldsymbol{0}.$$
>
> 由于 $\boldsymbol{\xi}_1,\boldsymbol{\xi}_2$ 线性无关，则
>
> $$\begin{cases}k_1(\lambda_1-\lambda)=0,\\ k_2(\lambda_2-\lambda)=0.\end{cases}$$
>
> 又 $k_1\neq0,k_2\neq0$，则 $\lambda_1=\lambda_2=\lambda$，与 $\lambda_1\neq\lambda_2$ 矛盾，故 $k_1\boldsymbol{\xi}_1+k_2\boldsymbol{\xi}_2$ 不是 $\boldsymbol{A}$ 的任何特征值的特征向量．

⑤ 设 $\lambda_1,\lambda_2$ 是 $\boldsymbol{A}$ 的两个不同的特征值，$\boldsymbol{\xi}$ 是对应于 $\lambda_1$ 的特征向量，则 $\boldsymbol{\xi}$ 不是对应于 $\lambda_2$ 的特征向量（即一个特征向量不能属于两个不同的特征值）．

> **注** **证** 用反证法．由题设知 $\boldsymbol{A}\boldsymbol{\xi}=\lambda_1\boldsymbol{\xi}$．若 $\boldsymbol{\xi}$ 也是 $\boldsymbol{A}$ 的对应于 $\lambda_2$ 的特征向量，则有 $\boldsymbol{A}\boldsymbol{\xi}=\lambda_2\boldsymbol{\xi}$，即得 $\lambda_1\boldsymbol{\xi}=\lambda_2\boldsymbol{\xi}$，即 $(\lambda_1-\lambda_2)\boldsymbol{\xi}=\boldsymbol{0}$．由于 $\boldsymbol{\xi}\neq\boldsymbol{0}$，故 $\lambda_1=\lambda_2$，这与已知 $\lambda_1\neq\lambda_2$ 矛盾，故一个特征向量不能属于两个不同的特征值．

#### 3. 常用矩阵的特征值与特征向量

$\boldsymbol{A}$ 以及与 $\boldsymbol{A}$ 有关的常用矩阵的特征值和特征向量总结如下：

$$\begin{array}{c|ccccccc}
\text{矩阵} & \boldsymbol{A} & k\boldsymbol{A} & \boldsymbol{A}^k & f(\boldsymbol{A}) & \boldsymbol{A}^{-1} & \boldsymbol{A}^* & \boldsymbol{P}^{-1}\boldsymbol{A}\boldsymbol{P}\\
\hline
\text{特征值} & \lambda & k\lambda & \lambda^k & f(\lambda) & \frac{1}{\lambda} & \frac{|\boldsymbol{A}|}{\lambda} & \lambda\\
\text{对应的特征向量} & \boldsymbol{\xi} & \boldsymbol{\xi} & \boldsymbol{\xi} & \boldsymbol{\xi} & \boldsymbol{\xi} & \boldsymbol{\xi} & \boldsymbol{P}^{-1}\boldsymbol{\xi}
\end{array}$$

> **注** (1) 表中若 $\lambda$ 在分母上，设 $\lambda\neq0$．
>
> (2) 第 3，4，5 列的证明．设 $n$ 阶矩阵 $\boldsymbol{A}$ 有特征值 $\lambda$，对应的特征向量为 $\boldsymbol{\xi}$．求 $k\boldsymbol{A},\boldsymbol{A}^k,f(\boldsymbol{A})$ 的特征值和特征向量，其中 $f(x)=a_0+a_1x+\cdots+a_nx^n$．
>
> **解** 利用定义，由题设条件，有 $\boldsymbol{\xi}\neq\boldsymbol{0}$，且
>
> $$\boldsymbol{A}\boldsymbol{\xi}=\lambda\boldsymbol{\xi}.$$  ①
>
> 式①两端乘 $k$，得
>
> $$k\boldsymbol{A}\boldsymbol{\xi}=k\lambda\boldsymbol{\xi},\ (k\boldsymbol{A})\boldsymbol{\xi}=(k\lambda)\boldsymbol{\xi},$$  ②
>
> 故由式②知，$k\boldsymbol{A}$ 有特征值 $k\lambda$，对应的特征向量仍是 $\boldsymbol{\xi}$．
>
> 式①两端左边连着乘 $k-1$ 个 $\boldsymbol{A}$，并逐个代入式①，得
>
> $$\boldsymbol{A}^k\boldsymbol{\xi}=\lambda\boldsymbol{A}^{k-1}\boldsymbol{\xi}=\lambda^2\boldsymbol{A}^{k-2}\boldsymbol{\xi}=\cdots=\lambda^k\boldsymbol{\xi},$$  ③
>
> 由式③知，$\boldsymbol{A}^k$ 有特征值 $\lambda^k$，对应的特征向量仍是 $\boldsymbol{\xi}$．
>
> 由式①，②，③得
>
> $$f(\boldsymbol{A})\boldsymbol{\xi}=(a_0\boldsymbol{E}+a_1\boldsymbol{A}+a_2\boldsymbol{A}^2+\cdots+a_n\boldsymbol{A}^n)\boldsymbol{\xi}=a_0\boldsymbol{\xi}+a_1\boldsymbol{A}\boldsymbol{\xi}+a_2\boldsymbol{A}^2\boldsymbol{\xi}+\cdots+a_n\boldsymbol{A}^n\boldsymbol{\xi}=a_0\boldsymbol{\xi}+a_1\lambda\boldsymbol{\xi}+a_2\lambda^2\boldsymbol{\xi}+\cdots+a_n\lambda^n\boldsymbol{\xi}=f(\lambda)\boldsymbol{\xi},$$  ④
>
> 由式④知，$f(\boldsymbol{A})$ 有特征值 $f(\lambda)$，对应的特征向量仍是 $\boldsymbol{\xi}$．

> (3) 第 6，7，8 列的证明．设 $n$ 阶可逆矩阵 $\boldsymbol{A}$ 有特征值 $\lambda$，对应的特征向量为 $\boldsymbol{\xi}$．求 $\boldsymbol{A}^{-1},\boldsymbol{A}^*,\boldsymbol{P}^{-1}\boldsymbol{A}\boldsymbol{P}$（$\boldsymbol{P}$ 为可逆矩阵）的特征值和特征向量．
>
> **解** 由题设条件知，
>
> $$\boldsymbol{A}\boldsymbol{\xi}=\lambda\boldsymbol{\xi},\ \boldsymbol{\xi}\neq\boldsymbol{0}.$$  (*)
>
> (*) 式两端左边乘 $\boldsymbol{A}^{-1}$，且由 $|\boldsymbol{A}|=\lambda_1\lambda_2\cdots\lambda_n\neq0$，知 $\lambda\neq0$，得
>
> $$\boldsymbol{A}^{-1}\boldsymbol{A}\boldsymbol{\xi}=\boldsymbol{\xi}=\lambda\boldsymbol{A}^{-1}\boldsymbol{\xi},\ \boldsymbol{A}^{-1}\boldsymbol{\xi}=\frac{1}{\lambda}\boldsymbol{\xi},$$
>
> 故 $\boldsymbol{A}^{-1}$ 有特征值 $\dfrac{1}{\lambda}$，对应的特征向量仍是 $\boldsymbol{\xi}$．
>
> (*) 式两端左边乘 $\boldsymbol{A}^*$，得
>
> $$\boldsymbol{A}^*\boldsymbol{A}\boldsymbol{\xi}=|\boldsymbol{A}|\boldsymbol{E}\boldsymbol{\xi}=\lambda\boldsymbol{A}^*\boldsymbol{\xi},\ \boldsymbol{A}^*\boldsymbol{\xi}=\frac{|\boldsymbol{A}|}{\lambda}\boldsymbol{\xi},$$
>
> 故 $\boldsymbol{A}^*$ 有特征值 $\dfrac{|\boldsymbol{A}|}{\lambda}$，对应的特征向量仍是 $\boldsymbol{\xi}$．（若 $\boldsymbol{A}$ 有特征值 $\lambda_1,\lambda_2,\cdots,\lambda_n$，因 $|\boldsymbol{A}|=\prod\limits_{i=1}^n\lambda_i$，故 $\boldsymbol{A}^*$ 的特征值为 $\lambda_2\lambda_3\cdots\lambda_n,\lambda_1\lambda_3\cdots\lambda_n,\cdots,\lambda_1\lambda_2\cdots\lambda_{n-1}$．）
>
> 因为 $\boldsymbol{P}^{-1}\boldsymbol{A}\boldsymbol{P}\boldsymbol{P}^{-1}\boldsymbol{\xi}=\lambda\boldsymbol{P}^{-1}\boldsymbol{\xi}$，即 $\boldsymbol{P}^{-1}\boldsymbol{A}\boldsymbol{P}(\boldsymbol{P}^{-1}\boldsymbol{\xi})=\lambda(\boldsymbol{P}^{-1}\boldsymbol{\xi})$，故 $\lambda$ 是 $\boldsymbol{P}^{-1}\boldsymbol{A}\boldsymbol{P}$ 的特征值，对应的特征向量是 $\boldsymbol{P}^{-1}\boldsymbol{\xi}$．
>
> (4) $f(x)$ 为多项式，若矩阵 $\boldsymbol{A}$ 满足 $f(\boldsymbol{A})=\boldsymbol{O}$，$\lambda$ 是 $\boldsymbol{A}$ 的任一特征值，则 $\lambda$ 满足 $f(\lambda)=0$．
>
> (5) 虽然 $\boldsymbol{A}^{\mathrm{T}}$ 的特征值与 $\boldsymbol{A}$ 相同，但特征向量不再是 $\boldsymbol{\xi}$．

**例 5.2** 证明：对于秩为 1 的 $n$ 阶矩阵 $\boldsymbol{A}$ 或 $\boldsymbol{A}=\boldsymbol{\alpha}\boldsymbol{\beta}^{\mathrm{T}}$（或 $\boldsymbol{\beta}\boldsymbol{\alpha}^{\mathrm{T}}$）（$\boldsymbol{\alpha},\boldsymbol{\beta}$ 都是 $n$ 维非零列向量），其特征值为 $\lambda_1=\lambda_2=\cdots=\lambda_{n-1}=0$，$\lambda_n=\sum\limits_{i=1}^n a_{ii}=\boldsymbol{\beta}^{\mathrm{T}}\boldsymbol{\alpha}$（或 $\boldsymbol{\alpha}^{\mathrm{T}}\boldsymbol{\beta}$）．

**分析** 因为 $r(\boldsymbol{A})=1$，所以 $|\boldsymbol{A}|=0$，则 $|0\boldsymbol{E}-\boldsymbol{A}|=0$，故 $0$ 为 $\boldsymbol{A}$ 的特征值．

$s=n-r(0\boldsymbol{E}-\boldsymbol{A})=n-1$，运用前面特征向量的性质，可知 $0$ 至少为 $n-1$ 重特征值．又 $\lambda_1+\lambda_2+\cdots+\lambda_{n-1}+\lambda_n=\boldsymbol{\beta}^{\mathrm{T}}\boldsymbol{\alpha}$，假设前面 $n-1$ 个特征值为 $0$，则 $\lambda_n$ 是否为 $0$ 取决于 $\boldsymbol{\beta}^{\mathrm{T}}\boldsymbol{\alpha}$．

**证** 由于 $r(\boldsymbol{A})=1$，则 $\boldsymbol{A}\boldsymbol{x}=\boldsymbol{0}$ 有 $n-1$ 个线性无关的解 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_{n-1}$，于是 $\boldsymbol{A}\boldsymbol{\alpha}_1=\boldsymbol{0}=0\boldsymbol{\alpha}_1,\boldsymbol{A}\boldsymbol{\alpha}_2=\boldsymbol{0}=0\boldsymbol{\alpha}_2,\cdots,\boldsymbol{A}\boldsymbol{\alpha}_{n-1}=\boldsymbol{0}=0\boldsymbol{\alpha}_{n-1}$，故 $\lambda=0$ 至少是 $\boldsymbol{A}$ 的 $n-1$ 重特征值，又 $\sum\limits_{i=1}^n\lambda_i=\sum\limits_{i=1}^n a_{ii}$，则 $\lambda_n=\sum\limits_{i=1}^n a_{ii}=\boldsymbol{\beta}^{\mathrm{T}}\boldsymbol{\alpha}$，故 $\boldsymbol{A}$ 的特征值为 $\lambda_1=\lambda_2=\cdots=\lambda_{n-1}=0$，$\lambda_n=\sum\limits_{i=1}^n a_{ii}=\boldsymbol{\beta}^{\mathrm{T}}\boldsymbol{\alpha}$．

**例 5.3** 设 $\boldsymbol{A}$ 是 $n$ 阶矩阵，且满足 $\boldsymbol{A}^2=\boldsymbol{A}$．

(1) 求 $\boldsymbol{A}$ 的特征值可能的取值；

(2) 证明：$\boldsymbol{E}+\boldsymbol{A}$ 是可逆矩阵．

(1) **解** 由 $\boldsymbol{A}^2=\boldsymbol{A}$ 知 $\boldsymbol{A}^2-\boldsymbol{A}=\boldsymbol{O}$，设 $\lambda$ 是 $\boldsymbol{A}$ 的特征值，由"三、3"的注 (4) 知，$\lambda^2-\lambda=0$，解得 $\lambda=0$ 或 $\lambda=1$．

(2) **证** 由 (1) 知，满足 $\boldsymbol{A}^2=\boldsymbol{A}$ 的矩阵 $\boldsymbol{A}$ 的特征值可能的取值是 $\lambda=0$ 或 $\lambda=1$，则 $\boldsymbol{E}+\boldsymbol{A}$ 的特征值可能的取值是 1 或 2，均不为 $0$，故 $|\boldsymbol{E}+\boldsymbol{A}|\neq0$（或假设 $|\boldsymbol{E}+\boldsymbol{A}|=0$，则 $-1$ 是 $\boldsymbol{A}$ 的特征值，这与 (1) 中的结论矛盾），则 $\boldsymbol{E}+\boldsymbol{A}$ 是可逆矩阵．

> **注** 满足条件 $\boldsymbol{A}^2=\boldsymbol{A}$ 的矩阵有很多，例如，$\boldsymbol{A}=\begin{bmatrix}1&0\\0&1\end{bmatrix}$ 或 $\begin{bmatrix}1&0\\0&0\end{bmatrix}$ 或 $\begin{bmatrix}0&0\\0&0\end{bmatrix}$，均有 $\boldsymbol{A}^2=\boldsymbol{A}$，而它们的特征值分别是 $1,1$；$1,0$；$0,0$．

**例 5.4** 已知 $\boldsymbol{A}$ 是 3 阶方阵，特征值为 $1,2,3$，则 $|\boldsymbol{A}|$ 的元素 $a_{11},a_{22},a_{33}$ 的代数余子式 $A_{11},A_{22},A_{33}$ 的和 $\sum\limits_{i=1}^3 A_{ii}=$____．

**分析** $\mathrm{tr}(\boldsymbol{A}^*)=\lambda_1^*+\lambda_2^*+\lambda_3^*$，其中，$\lambda_1^*=\dfrac{|\boldsymbol{A}|}{\lambda_1}=\lambda_2\lambda_3$，$\lambda_2^*=\dfrac{|\boldsymbol{A}|}{\lambda_2}=\lambda_1\lambda_3$，$\lambda_3^*=\dfrac{|\boldsymbol{A}|}{\lambda_3}=\lambda_1\lambda_2$．

**解** 应填 $11$．

3 阶矩阵 $\boldsymbol{A}$ 的特征值 $\lambda=1,2,3$，由 2 阶主子式之和等于任意两个特征值乘积之和，得

$$\sum_{i=1}^3 A_{ii}=2\times3+1\times3+1\times2=11.$$

**例 5.5** 设 $\boldsymbol{A}=(a_{ij})$ 为 3 阶矩阵，$A_{ij}$ 为元素 $a_{ij}$ 的代数余子式．若 $\boldsymbol{A}$ 的每行元素之和均为 2，且 $|\boldsymbol{A}|=3$，则 $A_{11}+A_{21}+A_{31}=$____．

**解** 应填 $\dfrac{3}{2}$．

由 $\boldsymbol{A}\begin{bmatrix}1\\1\\1\end{bmatrix}=2\begin{bmatrix}1\\1\\1\end{bmatrix}$，得 $\boldsymbol{A}$ 的一个特征值 $\lambda=2$，其对应的特征向量为 $\boldsymbol{\alpha}=\begin{bmatrix}1\\1\\1\end{bmatrix}$，则 $\boldsymbol{A}^*$ 的一个特征值为 $\dfrac{|\boldsymbol{A}|}{\lambda}$，其对应的特征向量也为 $\boldsymbol{\alpha}=\begin{bmatrix}1\\1\\1\end{bmatrix}$．由 $\boldsymbol{A}^*\boldsymbol{\alpha}=\dfrac{|\boldsymbol{A}|}{\lambda}\boldsymbol{\alpha}$，$\boldsymbol{A}^*=\begin{bmatrix}A_{11}&A_{21}&A_{31}\\A_{12}&A_{22}&A_{32}\\A_{13}&A_{23}&A_{33}\end{bmatrix}$，得 $\boldsymbol{A}^*\begin{bmatrix}1\\1\\1\end{bmatrix}=\begin{bmatrix}A_{11}+A_{21}+A_{31}\\A_{12}+A_{22}+A_{32}\\A_{13}+A_{23}+A_{33}\end{bmatrix}=\dfrac{|\boldsymbol{A}|}{\lambda}\begin{bmatrix}1\\1\\1\end{bmatrix}$，即

$$A_{11}+A_{21}+A_{31}=\frac{3}{2}.$$

### 四、矩阵的相似

#### 1. 定义

设 $\boldsymbol{A},\boldsymbol{B}$ 是两个 $n$ 阶方阵，若存在 $n$ 阶可逆矩阵 $\boldsymbol{P}$，使得 $\boldsymbol{P}^{-1}\boldsymbol{A}\boldsymbol{P}=\boldsymbol{B}$，则称 $\boldsymbol{A}$ 相似于 $\boldsymbol{B}$，记成 $\boldsymbol{A}\sim\boldsymbol{B}$．

> **注** (1) $\boldsymbol{A}\sim\boldsymbol{A}$；（反身性）
>
> (2) 若 $\boldsymbol{A}\sim\boldsymbol{B}$，则 $\boldsymbol{B}\sim\boldsymbol{A}$；（对称性）
>
> (3) 若 $\boldsymbol{A}\sim\boldsymbol{B}$，$\boldsymbol{B}\sim\boldsymbol{C}$，则 $\boldsymbol{A}\sim\boldsymbol{C}$．（传递性）这个性质以后常用．

#### 2. 相似矩阵的性质

若 $\boldsymbol{A}\sim\boldsymbol{B}$，则

① $|\boldsymbol{A}|=|\boldsymbol{B}|$．

② $r(\boldsymbol{A})=r(\boldsymbol{B})$．

③ $\mathrm{tr}(\boldsymbol{A})=\mathrm{tr}(\boldsymbol{B})$．

④ $\lambda_{\boldsymbol{A}}=\lambda_{\boldsymbol{B}}$（或 $|\lambda\boldsymbol{E}-\boldsymbol{A}|=|\lambda\boldsymbol{E}-\boldsymbol{B}|$）．

$$|\lambda\boldsymbol{E}-\boldsymbol{B}|=|\lambda\boldsymbol{E}-\boldsymbol{P}^{-1}\boldsymbol{A}\boldsymbol{P}|=|\boldsymbol{P}^{-1}\lambda\boldsymbol{E}\boldsymbol{P}-\boldsymbol{P}^{-1}\boldsymbol{A}\boldsymbol{P}|=|\boldsymbol{P}^{-1}(\lambda\boldsymbol{E}-\boldsymbol{A})\boldsymbol{P}|=|\boldsymbol{P}^{-1}||\lambda\boldsymbol{E}-\boldsymbol{A}||\boldsymbol{P}|=|\lambda\boldsymbol{E}-\boldsymbol{A}|.$$

⑤ $r(\lambda\boldsymbol{E}-\boldsymbol{A})=r(\lambda\boldsymbol{E}-\boldsymbol{B})$．

⑥ $\boldsymbol{A},\boldsymbol{B}$ 的各阶主子式之和分别相等．

> **注** (1) 若①，②，③，④，⑤，⑥中至少有一个不成立，则 $\boldsymbol{A}$ 不相似于 $\boldsymbol{B}$．
>
> (2) 性质⑤的证明方法如下．
>
> **证** 若 $\boldsymbol{A}\sim\boldsymbol{B}$，则 $\lambda\boldsymbol{E}-\boldsymbol{A}\sim\lambda\boldsymbol{E}-\boldsymbol{B}$，所以 $r(\lambda\boldsymbol{E}-\boldsymbol{A})=r(\lambda\boldsymbol{E}-\boldsymbol{B})$．事实上，由 $\boldsymbol{A}\sim\boldsymbol{B}$，知存在可逆矩阵 $\boldsymbol{P}$，使得 $\boldsymbol{P}^{-1}\boldsymbol{A}\boldsymbol{P}=\boldsymbol{B}$，若 $\boldsymbol{A}$ 属于 $\lambda$ 的线性无关的特征向量是 $\boldsymbol{\xi}_1,\boldsymbol{\xi}_2,\cdots,\boldsymbol{\xi}_s$，则 $\boldsymbol{B}$ 属于 $\lambda$ 的线性无关的特征向量是 $\boldsymbol{P}^{-1}\boldsymbol{\xi}_1,\boldsymbol{P}^{-1}\boldsymbol{\xi}_2,\cdots,\boldsymbol{P}^{-1}\boldsymbol{\xi}_s$，故 $\boldsymbol{A}$ 和 $\boldsymbol{B}$ 对应于特征值 $\lambda$ 的线性无关的特征向量的个数相同，即 $n-r(\lambda\boldsymbol{E}-\boldsymbol{A})=n-r(\lambda\boldsymbol{E}-\boldsymbol{B})$，也即 $r(\lambda\boldsymbol{E}-\boldsymbol{A})=r(\lambda\boldsymbol{E}-\boldsymbol{B})$．
>
> (3) 性质⑥的说明：在"三、1.(2)"注中已经给出了 $\boldsymbol{A}$ 的各阶主子式，由于 $\boldsymbol{A},\boldsymbol{B}$ 相似，因此④成立，故⑥成立．这里也说明了一个深刻的事实：相似变换的不变量是"各阶主子式之和"．如矩阵 $\boldsymbol{A}=\begin{bmatrix}1&1&0\\0&1&1\\1&0&1\end{bmatrix}$，其 2 阶主子式之和为 $A_{11}+A_{22}+A_{33}=1+1+1=3$；$\boldsymbol{B}=\begin{bmatrix}1&1&-1\\0&1&0\\1&0&1\end{bmatrix}$，其 2 阶主子式之和为 $\widetilde{A}_{11}+\widetilde{A}_{22}+\widetilde{A}_{33}=1+2+1=4$，故 $\boldsymbol{A}$ 与 $\boldsymbol{B}$ 不相似．
>
> 但是，即使①～⑥全成立，也不能说 $\boldsymbol{A}$ 相似于 $\boldsymbol{B}$．如：
>
> 设 $\boldsymbol{A}=\begin{bmatrix}1&0&0&0\\1&1&0&0\\0&0&1&0\\0&0&1&1\end{bmatrix}$，$\boldsymbol{B}=\begin{bmatrix}1&0&0&0\\0&1&0&0\\0&1&1&0\\0&0&1&1\end{bmatrix}$，可轻易验证①～⑥均成立．
>
> 现设 $\boldsymbol{A}\sim\boldsymbol{B}$，则 $\boldsymbol{A}-\boldsymbol{E}\sim\boldsymbol{B}-\boldsymbol{E}$．
>
> 记 $\boldsymbol{A}-\boldsymbol{E}=\boldsymbol{A}_1$，$\boldsymbol{B}-\boldsymbol{E}=\boldsymbol{B}_1$，即 $\boldsymbol{A}_1\sim\boldsymbol{B}_1$，也即存在可逆矩阵 $\boldsymbol{P}$，使得 $\boldsymbol{P}^{-1}\boldsymbol{A}_1\boldsymbol{P}=\boldsymbol{B}_1$，于是 $\boldsymbol{A}_1\boldsymbol{P}=\boldsymbol{P}\boldsymbol{B}_1$．
>
> 设 $\boldsymbol{P}=(p_{ij})$，$1\leqslant i,j\leqslant4$，故
>
> $$\begin{bmatrix}0&0&0&0\\1&0&0&0\\0&0&0&0\\0&0&1&0\end{bmatrix}\begin{bmatrix}p_{11}&p_{12}&p_{13}&p_{14}\\p_{21}&p_{22}&p_{23}&p_{24}\\p_{31}&p_{32}&p_{33}&p_{34}\\p_{41}&p_{42}&p_{43}&p_{44}\end{bmatrix}=\begin{bmatrix}p_{11}&p_{12}&p_{13}&p_{14}\\p_{21}&p_{22}&p_{23}&p_{24}\\p_{31}&p_{32}&p_{33}&p_{34}\\p_{41}&p_{42}&p_{43}&p_{44}\end{bmatrix}\begin{bmatrix}0&0&0&0\\0&0&0&0\\0&1&0&0\\0&0&1&0\end{bmatrix},$$
>
> 即
>
> $$\begin{bmatrix}0&0&0&0\\p_{11}&p_{12}&p_{13}&p_{14}\\0&0&0&0\\p_{31}&p_{32}&p_{33}&p_{34}\end{bmatrix}=\begin{bmatrix}0&p_{13}&p_{14}&0\\0&p_{23}&p_{24}&0\\0&p_{33}&p_{34}&0\\0&p_{43}&p_{44}&0\end{bmatrix},$$
>
> 得
>
> $$\begin{cases}p_{13}=p_{14}=0,\\ p_{13}=p_{24},\\ p_{33}=p_{34}=0,\\ p_{33}=p_{44},\end{cases}$$
>
> 解得 $p_{14}=0,p_{24}=0,p_{34}=0,p_{44}=0$，即 $\boldsymbol{P}$ 的第 4 列元素全为 0，故 $|\boldsymbol{P}|=0$，$\boldsymbol{P}$ 不可逆，矛盾．于是 $\boldsymbol{A}_1$ 与 $\boldsymbol{B}_1$ 不相似，即 $\boldsymbol{A}$ 与 $\boldsymbol{B}$ 不相似．

#### 3. 重要结论

(1) 若 $\boldsymbol{A}\sim\boldsymbol{B}$，则 $\boldsymbol{A}^k\sim\boldsymbol{B}^k$，$f(\boldsymbol{A})\sim f(\boldsymbol{B})$（其中 $f(x)$ 是多项式）．

> **注** **证** ① 因 $\boldsymbol{A},\boldsymbol{B}$ 相似，故有可逆矩阵 $\boldsymbol{P}$，使得 $\boldsymbol{P}^{-1}\boldsymbol{A}\boldsymbol{P}=\boldsymbol{B}$．
>
> 由
>
> $$\boldsymbol{B}^k=\overbrace{\boldsymbol{B}\boldsymbol{B}\cdots\boldsymbol{B}}^{k\text{个}}=(\boldsymbol{P}^{-1}\boldsymbol{A}\boldsymbol{P})(\boldsymbol{P}^{-1}\boldsymbol{A}\boldsymbol{P})\cdots(\boldsymbol{P}^{-1}\boldsymbol{A}\boldsymbol{P})=\boldsymbol{P}^{-1}\boldsymbol{A}(\boldsymbol{P}\boldsymbol{P}^{-1})\boldsymbol{A}(\boldsymbol{P}\boldsymbol{P}^{-1})\cdots\boldsymbol{A}\boldsymbol{P}=\boldsymbol{P}^{-1}\boldsymbol{A}^k\boldsymbol{P},$$
>
> 知 $\boldsymbol{A}^k\sim\boldsymbol{B}^k$．
>
> ② 设 $f(x)=a_kx^k+a_{k-1}x^{k-1}+\cdots+a_1x+a_0$，由于
>
> $$\boldsymbol{P}^{-1}(a_0\boldsymbol{E})\boldsymbol{P}=a_0\boldsymbol{E},$$
>
> 并且由①可知
>
> $$\boldsymbol{P}^{-1}(a_1\boldsymbol{A})\boldsymbol{P}=a_1\boldsymbol{B},\ \cdots,\ \boldsymbol{P}^{-1}(a_k\boldsymbol{A}^k)\boldsymbol{P}=a_k\boldsymbol{B}^k.$$
>
> 等式两边全部相加，得
>
> $$\boldsymbol{P}^{-1}(a_k\boldsymbol{A}^k+\cdots+a_1\boldsymbol{A}+a_0\boldsymbol{E})\boldsymbol{P}=a_k\boldsymbol{B}^k+\cdots+a_1\boldsymbol{B}+a_0\boldsymbol{E},$$
>
> 即 $\boldsymbol{P}^{-1}f(\boldsymbol{A})\boldsymbol{P}=f(\boldsymbol{B})$，故 $f(\boldsymbol{A})\sim f(\boldsymbol{B})$．

(2) 若 $\boldsymbol{A}\sim\boldsymbol{B}$，且 $\boldsymbol{A}$ 可逆，则 $\boldsymbol{A}^{-1}\sim\boldsymbol{B}^{-1}$，$f(\boldsymbol{A}^{-1})\sim f(\boldsymbol{B}^{-1})$（其中 $f(x)$ 是多项式）．

> **注** **证** 若 $\boldsymbol{A}\sim\boldsymbol{B}$，则存在可逆矩阵 $\boldsymbol{P}$，使得 $\boldsymbol{P}^{-1}\boldsymbol{A}\boldsymbol{P}=\boldsymbol{B}$，两边取逆，有 $\boldsymbol{P}^{-1}\boldsymbol{A}^{-1}\boldsymbol{P}=\boldsymbol{B}^{-1}$，故 $\boldsymbol{A}^{-1}\sim\boldsymbol{B}^{-1}$，由 (1) 知 $f(\boldsymbol{A}^{-1})\sim f(\boldsymbol{B}^{-1})$．

(3) 若 $\boldsymbol{A}\sim\boldsymbol{B}$，则 $\boldsymbol{A}^*\sim\boldsymbol{B}^*$．

> **注** ① **证** 若 $\boldsymbol{A}\sim\boldsymbol{B}$，则存在可逆矩阵 $\boldsymbol{P}$，使得 $\boldsymbol{P}^{-1}\boldsymbol{A}\boldsymbol{P}=\boldsymbol{B}$，两边取伴随，有 $\boldsymbol{P}^*\boldsymbol{A}^*(\boldsymbol{P}^{-1})^*=\boldsymbol{B}^*$，即 $\boldsymbol{P}^*\boldsymbol{A}^*(\boldsymbol{P}^*)^{-1}=\boldsymbol{B}^*$，故 $\boldsymbol{A}^*\sim\boldsymbol{B}^*$．事实上，由于 $\boldsymbol{P}^*=|\boldsymbol{P}|\boldsymbol{P}^{-1}$，即 $|\boldsymbol{P}||\boldsymbol{P}|^{-1}\boldsymbol{A}^*\dfrac{1}{|\boldsymbol{P}|}\boldsymbol{P}=\boldsymbol{B}^*$，也即 $\boldsymbol{P}^{-1}\boldsymbol{A}^*\boldsymbol{P}=\boldsymbol{B}^*$．
>
> ② 由 (1)～(3) 可知，若 $\boldsymbol{P}^{-1}\boldsymbol{A}\boldsymbol{P}=\boldsymbol{B}$，则 $\boldsymbol{P}^{-1}f(\boldsymbol{A})\boldsymbol{P}=f(\boldsymbol{B})$，$\boldsymbol{P}^{-1}\boldsymbol{A}^{-1}\boldsymbol{P}=\boldsymbol{B}^{-1}$，$\boldsymbol{P}^{-1}\boldsymbol{A}^*\boldsymbol{P}=\boldsymbol{B}^*$，即 $f(\boldsymbol{A})$ 与 $f(\boldsymbol{B})$，$\boldsymbol{A}^{-1}$ 与 $\boldsymbol{B}^{-1}$，$\boldsymbol{A}^*$ 与 $\boldsymbol{B}^*$ 相似的手段相同，也即 $\boldsymbol{P}^{-1}[af(\boldsymbol{A})+b\boldsymbol{A}^{-1}+c\boldsymbol{A}^*]\boldsymbol{P}=af(\boldsymbol{B})+b\boldsymbol{B}^{-1}+c\boldsymbol{B}^*$．

(4) 若 $\boldsymbol{A}\sim\boldsymbol{B}$，则 $\boldsymbol{A}^{\mathrm{T}}\sim\boldsymbol{B}^{\mathrm{T}}$．

> **注** **证** 若 $\boldsymbol{A}\sim\boldsymbol{B}$，则存在可逆矩阵 $\boldsymbol{P}$，使得 $\boldsymbol{P}^{-1}\boldsymbol{A}\boldsymbol{P}=\boldsymbol{B}$，两边取转置，有 $\boldsymbol{P}^{\mathrm{T}}\boldsymbol{A}^{\mathrm{T}}(\boldsymbol{P}^{-1})^{\mathrm{T}}=\boldsymbol{B}^{\mathrm{T}}$，即 $\boldsymbol{P}^{\mathrm{T}}\boldsymbol{A}^{\mathrm{T}}(\boldsymbol{P}^{\mathrm{T}})^{-1}=\boldsymbol{B}^{\mathrm{T}}$，故 $\boldsymbol{A}^{\mathrm{T}}\sim\boldsymbol{B}^{\mathrm{T}}$．由此可知，$\boldsymbol{A}^{\mathrm{T}}$ 与 $\boldsymbol{B}^{\mathrm{T}}$ 相似的手段与 (1)～(3) 不同．

(5) 若 $\boldsymbol{A}\sim\boldsymbol{C}$，$\boldsymbol{B}\sim\boldsymbol{D}$，则 $\begin{bmatrix}\boldsymbol{A}&\boldsymbol{O}\\\boldsymbol{O}&\boldsymbol{B}\end{bmatrix}\sim\begin{bmatrix}\boldsymbol{C}&\boldsymbol{O}\\\boldsymbol{O}&\boldsymbol{D}\end{bmatrix}$．

> **注** **证** 若 $\boldsymbol{A}\sim\boldsymbol{C}$，则存在可逆矩阵 $\boldsymbol{P}_1$，使得 $\boldsymbol{P}_1^{-1}\boldsymbol{A}\boldsymbol{P}_1=\boldsymbol{C}$；若 $\boldsymbol{B}\sim\boldsymbol{D}$，则存在可逆矩阵 $\boldsymbol{P}_2$，使得 $\boldsymbol{P}_2^{-1}\boldsymbol{B}\boldsymbol{P}_2=\boldsymbol{D}$．
>
> 故 $\begin{bmatrix}\boldsymbol{P}_1^{-1}&\boldsymbol{O}\\\boldsymbol{O}&\boldsymbol{P}_2^{-1}\end{bmatrix}\begin{bmatrix}\boldsymbol{A}&\boldsymbol{O}\\\boldsymbol{O}&\boldsymbol{B}\end{bmatrix}\begin{bmatrix}\boldsymbol{P}_1&\boldsymbol{O}\\\boldsymbol{O}&\boldsymbol{P}_2\end{bmatrix}=\begin{bmatrix}\boldsymbol{C}&\boldsymbol{O}\\\boldsymbol{O}&\boldsymbol{D}\end{bmatrix}$，则 $\begin{bmatrix}\boldsymbol{A}&\boldsymbol{O}\\\boldsymbol{O}&\boldsymbol{B}\end{bmatrix}\sim\begin{bmatrix}\boldsymbol{C}&\boldsymbol{O}\\\boldsymbol{O}&\boldsymbol{D}\end{bmatrix}$．

#### 4. 两个矩阵是否相似的判别与证明

(1) 定义法．若存在可逆矩阵 $\boldsymbol{P}$，使得 $\boldsymbol{P}^{-1}\boldsymbol{A}\boldsymbol{P}=\boldsymbol{B}$，则 $\boldsymbol{A}\sim\boldsymbol{B}$．

(2) 传递性．若 $\boldsymbol{A}\sim\boldsymbol{A}$，$\boldsymbol{A}\sim\boldsymbol{B}$，则 $\boldsymbol{A}\sim\boldsymbol{B}$．（重点）

(3) 性质．若 $\boldsymbol{A}\sim\boldsymbol{B}$，则 $r(\boldsymbol{A})=r(\boldsymbol{B})$，$|\boldsymbol{A}|=|\boldsymbol{B}|$，$\mathrm{tr}(\boldsymbol{A})=\mathrm{tr}(\boldsymbol{B})$，$\lambda_{\boldsymbol{A}}=\lambda_{\boldsymbol{B}}$，$r(\lambda\boldsymbol{E}-\boldsymbol{A})=r(\lambda\boldsymbol{E}-\boldsymbol{B})$，$\boldsymbol{A}$ 与 $\boldsymbol{B}$ 的各阶主子式之和分别相等．

> **注** 可在 $\boldsymbol{A}\sim\boldsymbol{B}$ 的条件下，用性质反求参数，但如前所述，所有的性质都只是 $\boldsymbol{A}\sim\boldsymbol{B}$ 的必要条件．

**例 5.6** 设 $\boldsymbol{W}=\begin{bmatrix}1&1&1\\2&2&2\\3&3&3\end{bmatrix}$，则与 $\boldsymbol{W}$ 相似的矩阵是（　　）．

(A) $\boldsymbol{A}=\begin{bmatrix}1&0&1\\0&2&0\\0&0&0\end{bmatrix}$　(B) $\boldsymbol{B}=\begin{bmatrix}1&0&0\\0&0&2\\0&3&0\end{bmatrix}$　(C) $\boldsymbol{C}=\begin{bmatrix}1&1&1\\2&2&2\\-3&-3&-3\end{bmatrix}$　(D) $\boldsymbol{D}=\begin{bmatrix}1&2&1\\2&4&2\\1&2&1\end{bmatrix}$

**分析** 判断两个矩阵是否相似：① 用相似的性质进行排除；② 用相似传递性验证两个矩阵是否相似．

**解** 应选 (D)．

$r(\boldsymbol{W})=1\neq r(\boldsymbol{A})=2$，$\boldsymbol{W}$ 与 $\boldsymbol{A}$ 不相似，排除 (A)；$|\boldsymbol{W}|=0\neq|\boldsymbol{B}|=-6$，$\boldsymbol{W}$ 与 $\boldsymbol{B}$ 不相似，排除 (B)；$\mathrm{tr}(\boldsymbol{W})=6\neq\mathrm{tr}(\boldsymbol{C})=0$，$\boldsymbol{W}$ 与 $\boldsymbol{C}$ 不相似，排除 (C)．由排除法知，应选 (D)．

对于 (D)，$r(\boldsymbol{W})=r(\boldsymbol{D})=1$，$\lambda=0$ 均为二重特征值，$r(0\boldsymbol{E}-\boldsymbol{W})=r(0\boldsymbol{E}-\boldsymbol{D})=1$，即它们均有 2 个线性无关的特征向量，又 $\lambda_3=\sum\limits_{i=1}^3 w_{ii}=\sum\limits_{i=1}^3 d_{ii}=6$，故 $\boldsymbol{W}\sim\boldsymbol{D}$，即

$$\begin{bmatrix}1&1&1\\2&2&2\\3&3&3\end{bmatrix}\sim\begin{bmatrix}1&2&1\\2&4&2\\1&2&1\end{bmatrix},$$

应选 (D)．

> **注** 选项 (A)，(B)，(C) 均不满足与 $\boldsymbol{W}$ 相似的必要条件，应排除，利用必要条件来排除不成立的结论是选择题常用的方法，此题在考场上不必验证 (D)．

**例 5.7** 已知

$$\boldsymbol{A}=\begin{bmatrix}2&0&0\\0&0&1\\0&1&a\end{bmatrix},\ \boldsymbol{B}=\begin{bmatrix}2&&\\&b&\\&&-1\end{bmatrix},$$

且 $\boldsymbol{A}\sim\boldsymbol{B}$，则 $(a,b)=$____．

**分析** 由 $\boldsymbol{A}\sim\boldsymbol{B}$，利用 $\mathrm{tr}(\boldsymbol{A})=\mathrm{tr}(\boldsymbol{B})$，$|\boldsymbol{A}|=|\boldsymbol{B}|$ 来解决问题．

**解** 应填 $(0,1)$．

因为 $\boldsymbol{A}\sim\boldsymbol{B}$，所以 $|\boldsymbol{A}|=|\boldsymbol{B}|$，$\mathrm{tr}(\boldsymbol{A})=\mathrm{tr}(\boldsymbol{B})$，得 $|\boldsymbol{A}|=-2=|\boldsymbol{B}|=-2b$，则 $b=1$；$\mathrm{tr}(\boldsymbol{A})=2+a=\mathrm{tr}(\boldsymbol{B})=1+b$，则 $a=0$．

**例 5.8** 已知可逆矩阵 $\boldsymbol{A}$ 相似于 $\boldsymbol{B}$，则下列选项不正确的是（　　）．

(A) $\boldsymbol{A}^*+\boldsymbol{A}^{-1}$ 与 $\boldsymbol{B}^*+\boldsymbol{B}^{-1}$ 相似　(B) $\boldsymbol{A}^2+\boldsymbol{A}^{-1}$ 与 $\boldsymbol{B}^2+\boldsymbol{B}^{-1}$ 相似

(C) $\boldsymbol{A}^2+\boldsymbol{A}^*$ 与 $\boldsymbol{B}^2+\boldsymbol{B}^*$ 相似　(D) $\boldsymbol{A}^2+\boldsymbol{A}^{\mathrm{T}}$ 与 $\boldsymbol{B}^2+\boldsymbol{B}^{\mathrm{T}}$ 相似

**解** 应选 (D)．

由"四、3. 重要结论"的 (1)～(4) 可知，选项 (A)，(B)，(C) 正确，(D) 不正确．故选 (D)．

### 五、矩阵的相似对角化

#### 1. 定义

设 $\boldsymbol{A}$ 为 $n$ 阶矩阵，若存在 $n$ 阶可逆矩阵 $\boldsymbol{P}$，使得 $\boldsymbol{P}^{-1}\boldsymbol{A}\boldsymbol{P}=\boldsymbol{\Lambda}$，其中 $\boldsymbol{\Lambda}$ 是对角矩阵，则称 $\boldsymbol{A}$ 可相似对角化，记 $\boldsymbol{A}\sim\boldsymbol{\Lambda}$，称 $\boldsymbol{\Lambda}$ 是 $\boldsymbol{A}$ 的相似标准形．

#### 2. 矩阵可相似对角化的条件

由定义可知，若 $\boldsymbol{A}$ 可相似对角化，即 $\boldsymbol{P}^{-1}\boldsymbol{A}\boldsymbol{P}=\boldsymbol{\Lambda}$，其中 $\boldsymbol{P}$ 可逆，等式两边同时左边乘 $\boldsymbol{P}$，有 $\boldsymbol{A}\boldsymbol{P}=\boldsymbol{P}\boldsymbol{\Lambda}$，记

$$\boldsymbol{P}=[\boldsymbol{\xi}_1,\boldsymbol{\xi}_2,\cdots,\boldsymbol{\xi}_n],\ \boldsymbol{\Lambda}=\begin{bmatrix}\lambda_1&&\\&\lambda_2&\\&&\ddots\\&&&\lambda_n\end{bmatrix},$$

则

$$\boldsymbol{A}[\boldsymbol{\xi}_1,\boldsymbol{\xi}_2,\cdots,\boldsymbol{\xi}_n]=[\boldsymbol{\xi}_1,\boldsymbol{\xi}_2,\cdots,\boldsymbol{\xi}_n]\begin{bmatrix}\lambda_1&&\\&\lambda_2&\\&&\ddots\\&&&\lambda_n\end{bmatrix},$$

即

$$[\boldsymbol{A}\boldsymbol{\xi}_1,\boldsymbol{A}\boldsymbol{\xi}_2,\cdots,\boldsymbol{A}\boldsymbol{\xi}_n]=[\lambda_1\boldsymbol{\xi}_1,\lambda_2\boldsymbol{\xi}_2,\cdots,\lambda_n\boldsymbol{\xi}_n],$$

也即

$$\boldsymbol{A}\boldsymbol{\xi}_i=\lambda_i\boldsymbol{\xi}_i,\ i=1,2,\cdots,n.$$

由 $\boldsymbol{P}$ 可逆，则 $\boldsymbol{\xi}_1,\boldsymbol{\xi}_2,\cdots,\boldsymbol{\xi}_n$ 线性无关．上述过程可逆，于是

① $n$ 阶矩阵 $\boldsymbol{A}$ 可相似对角化 $\Leftrightarrow \boldsymbol{A}$ 有 $n$ 个线性无关的特征向量．

由"三、2.(2)①"，$k$ 重特征值 $\lambda$ 至多只有 $k$ 个线性无关的特征向量，得

② $n$ 阶矩阵 $\boldsymbol{A}$ 可相似对角化 $\Leftrightarrow \boldsymbol{A}$ 对应于每个 $k_i$ 重特征值都有 $k_i$ 个线性无关的特征向量．

由"三、2.(2)②"，对应于不同特征值的特征向量线性无关，得

③ $n$ 阶矩阵 $\boldsymbol{A}$ 有 $n$ 个不同特征值 $\Rightarrow \boldsymbol{A}$ 可相似对角化．

由下面的"六"可知：

④ $n$ 阶矩阵 $\boldsymbol{A}$ 为实对称矩阵 $\Rightarrow \boldsymbol{A}$ 可相似对角化．

以上①，②为 $\boldsymbol{A}$ 可相似对角化的充要条件；③，④为 $\boldsymbol{A}$ 可相似对角化的充分条件．

#### 3. 求可逆矩阵 $\boldsymbol{P}$，使得 $\boldsymbol{P}^{-1}\boldsymbol{A}\boldsymbol{P}=\boldsymbol{\Lambda}$

在已知 $n$ 阶矩阵 $\boldsymbol{A}$ 可相似对角化的条件下，其基本步骤如下．

① 求 $\boldsymbol{A}$ 的特征值 $\lambda_1,\lambda_2,\cdots,\lambda_n$．

② 求 $\boldsymbol{A}$ 的对应于特征值 $\lambda_1,\lambda_2,\cdots,\lambda_n$ 的线性无关的特征向量 $\boldsymbol{\xi}_1,\boldsymbol{\xi}_2,\cdots,\boldsymbol{\xi}_n$．

③ 令 $\boldsymbol{P}=[\boldsymbol{\xi}_1,\boldsymbol{\xi}_2,\cdots,\boldsymbol{\xi}_n]$，则 $\boldsymbol{P}^{-1}\boldsymbol{A}\boldsymbol{P}=\boldsymbol{\Lambda}=\begin{bmatrix}\lambda_1&&\\&\lambda_2&\\&&\ddots\\&&&\lambda_n\end{bmatrix}$．

需要注意的是，$\boldsymbol{P}$ 中特征向量 $\boldsymbol{\xi}_i$ 与 $\boldsymbol{\Lambda}$ 中特征值 $\lambda_i$ 对应，且 $\boldsymbol{P}$ 没有唯一性．

#### 4. 由特征值、特征向量反求 $\boldsymbol{A}$

若有可逆矩阵 $\boldsymbol{P}$，使得 $\boldsymbol{P}^{-1}\boldsymbol{A}\boldsymbol{P}=\boldsymbol{\Lambda}$，则 $\boldsymbol{A}=\boldsymbol{P}\boldsymbol{\Lambda}\boldsymbol{P}^{-1}$，这是反求 $\boldsymbol{A}$ 的一个基本思路．

#### 5. 求 $\boldsymbol{A}^k$ 及 $f(\boldsymbol{A})$

按照 4，进一步地，当 $\boldsymbol{A}\sim\boldsymbol{\Lambda}=\begin{bmatrix}\lambda_1&&\\&\lambda_2&\\&&\ddots\\&&&\lambda_n\end{bmatrix}$ 时，有

$$\boldsymbol{P}^{-1}\boldsymbol{A}^k\boldsymbol{P}=\boldsymbol{\Lambda}^k,\ \boldsymbol{A}^k=\boldsymbol{P}\boldsymbol{\Lambda}^k\boldsymbol{P}^{-1}=\boldsymbol{P}\begin{bmatrix}\lambda_1^k&&\\&\lambda_2^k&\\&&\ddots\\&&&\lambda_n^k\end{bmatrix}\boldsymbol{P}^{-1},$$

$$\boldsymbol{P}^{-1}f(\boldsymbol{A})\boldsymbol{P}=f(\boldsymbol{\Lambda}),\ f(\boldsymbol{A})=\boldsymbol{P}f(\boldsymbol{\Lambda})\boldsymbol{P}^{-1}=\boldsymbol{P}\begin{bmatrix}f(\lambda_1)&&\\&f(\lambda_2)&\\&&\ddots\\&&&f(\lambda_n)\end{bmatrix}\boldsymbol{P}^{-1}.$$

**例 5.9** 下列矩阵中，不能相似于对角矩阵的是（　　）．

(A) $\boldsymbol{A}=\begin{bmatrix}0&0&1\\0&1&0\\1&0&0\end{bmatrix}$　(B) $\boldsymbol{B}=\begin{bmatrix}1&1&1\\0&2&2\\0&0&3\end{bmatrix}$

(C) $\boldsymbol{C}=\begin{bmatrix}1&-2&1\\2&-4&2\\1&-2&1\end{bmatrix}$　(D) $\boldsymbol{D}=\begin{bmatrix}2&-1&2\\5&-3&3\\-1&0&-2\end{bmatrix}$

**解** 应选 (D)．

$\boldsymbol{A}$ 是实对称矩阵，必相似于对角矩阵．$\boldsymbol{B}$ 有 3 个不同的特征值 $\lambda_1=1,\lambda_2=2,\lambda_3=3$，能相似于对角矩阵．

$r(\boldsymbol{C})=1,\lambda=0$ 是二重特征值，有 2 个线性无关的特征向量，另一个特征值 $\lambda_3=-2$，故 $\boldsymbol{C}$ 能相似于对角矩阵．由排除法，应选 (D)．

对 (D)，由

$$|\lambda\boldsymbol{E}-\boldsymbol{D}|=\begin{vmatrix}\lambda-2&1&-2\\-5&\lambda+3&-3\\1&0&\lambda+2\end{vmatrix}=\begin{vmatrix}\lambda+1&1&-2\\\lambda+1&\lambda+3&-3\\-\lambda-1&0&\lambda+2\end{vmatrix}=(\lambda+1)\begin{vmatrix}1&1&-2\\1&\lambda+3&-3\\-1&0&\lambda+2\end{vmatrix}=(\lambda+1)\begin{vmatrix}1&1&-2\\0&\lambda+2&-1\\0&1&\lambda\end{vmatrix}=(\lambda+1)^3=0,$$

知 $\lambda=-1$ 是三重特征值，但 $-\boldsymbol{E}-\boldsymbol{D}\neq\boldsymbol{O}$，线性无关的特征向量最多有 2 个（实际上只有 1 个），故 $\boldsymbol{D}$ 不能相似于对角矩阵．

> **注** 判别一个矩阵是否相似于对角矩阵的步骤如下：
>
> (1) 是否是实对称矩阵，实对称矩阵必相似于对角矩阵（如 (A)）．
>
> (2) 特征值是否都是实单根，若是，则相似于对角矩阵（如 (B)）．
>
> (3) 特征值是 $r$ 重根，若对应有 $r$ 个线性无关的特征向量，则相似于对角矩阵（如 (C)）；若对应的线性无关的特征向量少于 $r$ 个（不可能多于 $r$ 个），则不能相似于对角矩阵（如 (D)）．

**例 5.10** 设 $\boldsymbol{A}$ 是 3 阶矩阵，已知 $|\boldsymbol{E}+\boldsymbol{A}|=0$，$(3\boldsymbol{E}-\boldsymbol{A})\boldsymbol{x}=\boldsymbol{0}$ 有非零解，$\boldsymbol{E}-3\boldsymbol{A}$ 不可逆，问 $\boldsymbol{A}$ 是否相似于对角矩阵，并说明理由．

**解** $\boldsymbol{A}$ 相似于对角矩阵．

由题意，知 $\boldsymbol{E}+\boldsymbol{A}$，$3\boldsymbol{E}-\boldsymbol{A}$，$\boldsymbol{E}-3\boldsymbol{A}$ 均不可逆，即

$$|\boldsymbol{E}+\boldsymbol{A}|=0,\ |3\boldsymbol{E}-\boldsymbol{A}|=0,\ |\boldsymbol{E}-3\boldsymbol{A}|=0,$$

因此可知，$\boldsymbol{A}$ 有 3 个不同的特征值：$-1,3,\dfrac{1}{3}$．从而 $\boldsymbol{A}$ 有 3 个线性无关的特征向量，故 $\boldsymbol{A}$ 相似于对角矩阵，即

$$\boldsymbol{A}\sim\begin{bmatrix}-1&&\\&3&\\&&\frac{1}{3}\end{bmatrix}.$$

> **注** 回顾结论：若 $\boldsymbol{A},\boldsymbol{B}$ 可逆，则 $|\boldsymbol{A}^*|=|\boldsymbol{A}|^{n-1}$，$(\boldsymbol{A}\boldsymbol{B})^*=\boldsymbol{B}^*\boldsymbol{A}^*$．
>
> 之前只针对 $\boldsymbol{A},\boldsymbol{B}$ 可逆时作了说明，其实，当 $\boldsymbol{A},\boldsymbol{B}$ 不可逆时，这两个结论依然成立，如何证明呢？这里给出一个能体现知识综合性的证明思路．
>
> 若 $|\boldsymbol{A}|=0$，$|0\cdot\boldsymbol{E}+\boldsymbol{A}|=0\Rightarrow \boldsymbol{A}$ 至少有一个特征值为 $0$．不妨设 $\boldsymbol{A}$ 的特征值为 $0,0,1$．
>
> 若 $t>0$，则 $t\boldsymbol{E}+\boldsymbol{A}$ 的特征值为 $t,t,t+1$，$|t\boldsymbol{E}+\boldsymbol{A}|=t^2(t+1)\neq0$，从而 $t\boldsymbol{E}+\boldsymbol{A}$ 可逆．当 $t$ 充分小时，总有 $|t\boldsymbol{E}+\boldsymbol{A}|\neq0$，从而 $|(t\boldsymbol{E}+\boldsymbol{A})^*|=|t\boldsymbol{E}+\boldsymbol{A}|^{n-1}$．令 $t\to0^+$，得 $|\boldsymbol{A}^*|=|\boldsymbol{A}|^{n-1}$．（扰动法）
>
> 类似地，有 $[(t\boldsymbol{E}+\boldsymbol{A})(t\boldsymbol{E}+\boldsymbol{B})]^*=(t\boldsymbol{E}+\boldsymbol{B})^*(t\boldsymbol{E}+\boldsymbol{A})^*$，令 $t\to0^+$，得 $(\boldsymbol{A}\boldsymbol{B})^*=\boldsymbol{B}^*\boldsymbol{A}^*$．

**例 5.11** 设 $\boldsymbol{A}$ 为 3 阶矩阵，$\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2$ 为 $\boldsymbol{A}$ 的属于特征值 1 的线性无关的特征向量，$\boldsymbol{\alpha}_3$ 为 $\boldsymbol{A}$ 的属于特征值 $-1$ 的特征向量，则满足 $\boldsymbol{P}^{-1}\boldsymbol{A}\boldsymbol{P}=\begin{bmatrix}1&0&0\\0&-1&0\\0&0&1\end{bmatrix}$ 的可逆矩阵 $\boldsymbol{P}$ 可为（　　）．

(A) $[\boldsymbol{\alpha}_1+\boldsymbol{\alpha}_3,\boldsymbol{\alpha}_2,-\boldsymbol{\alpha}_3]$　(B) $[\boldsymbol{\alpha}_1+\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_2,-\boldsymbol{\alpha}_3]$

(C) $[\boldsymbol{\alpha}_1+\boldsymbol{\alpha}_3,-\boldsymbol{\alpha}_3,\boldsymbol{\alpha}_2]$　(D) $[\boldsymbol{\alpha}_1+\boldsymbol{\alpha}_2,-\boldsymbol{\alpha}_3,\boldsymbol{\alpha}_2]$

**解** 应选 (D)．

因为 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_3$ 是属于矩阵 $\boldsymbol{A}$ 的不同特征值的特征向量，故 $\boldsymbol{\alpha}_1+\boldsymbol{\alpha}_3$ 不是 $\boldsymbol{A}$ 的特征向量，所以可排除选项 (A)，(C)．

若取 $\boldsymbol{P}=[\boldsymbol{\alpha}_1+\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_2,-\boldsymbol{\alpha}_3]$，则由 $\boldsymbol{\alpha}_1+\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_2,-\boldsymbol{\alpha}_3$ 分别是 $\boldsymbol{A}$ 的对应于特征值 $1,1,-1$ 的特征向量，故 $\boldsymbol{P}^{-1}\boldsymbol{A}\boldsymbol{P}=\begin{bmatrix}1&0&0\\0&1&0\\0&0&-1\end{bmatrix}$，排除 (B)；

若取 $\boldsymbol{P}=[\boldsymbol{\alpha}_1+\boldsymbol{\alpha}_2,-\boldsymbol{\alpha}_3,\boldsymbol{\alpha}_2]$，则由 $\boldsymbol{\alpha}_1+\boldsymbol{\alpha}_2,-\boldsymbol{\alpha}_3,\boldsymbol{\alpha}_2$ 分别是 $\boldsymbol{A}$ 的对应于特征值 $1,-1,1$ 的特征向量，故 $\boldsymbol{P}^{-1}\boldsymbol{A}\boldsymbol{P}=\begin{bmatrix}1&0&0\\0&-1&0\\0&0&1\end{bmatrix}$．故选 (D)．

**例 5.12** 设 $\boldsymbol{A}$ 为 2 阶矩阵且 $\boldsymbol{A}^2-\boldsymbol{A}=2\boldsymbol{E}$，$\boldsymbol{P}=[\boldsymbol{\alpha},\boldsymbol{A}\boldsymbol{\alpha}]$，其中 $\boldsymbol{\alpha}$ 是非零向量且不是 $\boldsymbol{A}$ 的特征向量．

(1) 证明 $|\boldsymbol{P}|\neq0$；

(2) 求 $\boldsymbol{P}^{-1}\boldsymbol{A}\boldsymbol{P}$，并判断 $\boldsymbol{A}$ 是否相似于对角矩阵．

(1) **证** 若 $|\boldsymbol{P}|=0$，即 $\boldsymbol{P}$ 为不可逆矩阵，则 $\boldsymbol{\alpha},\boldsymbol{A}\boldsymbol{\alpha}$ 线性相关，因为 $\boldsymbol{\alpha}\neq\boldsymbol{0}$，所以存在数 $\lambda_0$，使得 $\boldsymbol{A}\boldsymbol{\alpha}=\lambda_0\boldsymbol{\alpha}$．这与 $\boldsymbol{\alpha}$ 不是 $\boldsymbol{A}$ 的特征向量矛盾，所以 $\boldsymbol{P}$ 为可逆矩阵，即 $|\boldsymbol{P}|\neq0$．

(2) **解** 因为 $\boldsymbol{A}^2-\boldsymbol{A}-2\boldsymbol{E}=\boldsymbol{O}$，即 $\boldsymbol{A}^2\boldsymbol{\alpha}-\boldsymbol{A}\boldsymbol{\alpha}-2\boldsymbol{\alpha}=\boldsymbol{0}$，$\boldsymbol{A}^2\boldsymbol{\alpha}=2\boldsymbol{\alpha}+\boldsymbol{A}\boldsymbol{\alpha}$，所以

$$\boldsymbol{A}\boldsymbol{P}=[\boldsymbol{A}\boldsymbol{\alpha},\boldsymbol{A}^2\boldsymbol{\alpha}]=[\boldsymbol{A}\boldsymbol{\alpha},2\boldsymbol{\alpha}+\boldsymbol{A}\boldsymbol{\alpha}]=[\boldsymbol{\alpha},\boldsymbol{A}\boldsymbol{\alpha}]\begin{bmatrix}0&2\\1&1\end{bmatrix}=\boldsymbol{P}\begin{bmatrix}0&2\\1&1\end{bmatrix},$$

故

$$\boldsymbol{P}^{-1}\boldsymbol{A}\boldsymbol{P}=\begin{bmatrix}0&2\\1&1\end{bmatrix},$$

可知 $\boldsymbol{A}$ 相似于 $\begin{bmatrix}0&2\\1&1\end{bmatrix}$，故 $|\lambda\boldsymbol{E}-\boldsymbol{A}|=\begin{vmatrix}\lambda&-2\\-1&\lambda-1\end{vmatrix}=(\lambda-2)(\lambda+1)$，得 $\boldsymbol{A}$ 的特征值为 $2,-1$，所以 $\boldsymbol{A}$ 相似于对角矩阵 $\begin{bmatrix}2&0\\0&-1\end{bmatrix}$．

**例 5.13** 设 $\boldsymbol{A}$ 为 3 阶矩阵，$\boldsymbol{P}$ 为 3 阶可逆矩阵，且 $\boldsymbol{P}^{-1}\boldsymbol{A}\boldsymbol{P}=\begin{bmatrix}1&0&0\\0&1&0\\0&0&2\end{bmatrix}$．若 $\boldsymbol{P}=[\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3]$，$\boldsymbol{Q}=[\boldsymbol{\alpha}_1+\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3]$，则 $\boldsymbol{Q}^{-1}\boldsymbol{A}\boldsymbol{Q}=$（　　）．

(A) $\begin{bmatrix}1&0&0\\0&2&0\\0&0&1\end{bmatrix}$　(B) $\begin{bmatrix}1&0&0\\0&1&0\\0&0&2\end{bmatrix}$　(C) $\begin{bmatrix}2&0&0\\0&1&0\\0&0&2\end{bmatrix}$　(D) $\begin{bmatrix}2&0&0\\0&2&0\\0&0&1\end{bmatrix}$

**解** 应选 (B)．

由 $\boldsymbol{P}^{-1}\boldsymbol{A}\boldsymbol{P}=\begin{bmatrix}1&0&0\\0&1&0\\0&0&2\end{bmatrix}$，知矩阵 $\boldsymbol{A}$ 可相似对角化，因而其相似变换矩阵 $\boldsymbol{P}$ 的列向量 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3$ 是 $\boldsymbol{A}$ 的分别属于特征值 $\lambda_1=1,\lambda_2=1,\lambda_3=2$ 的特征向量．由于 $\lambda_1=\lambda_2=1$ 是 $\boldsymbol{A}$ 的二重特征值，因此 $\boldsymbol{\alpha}_1+\boldsymbol{\alpha}_2$ 仍是 $\boldsymbol{A}$ 的属于特征值 1 的特征向量，即 $\boldsymbol{A}(\boldsymbol{\alpha}_1+\boldsymbol{\alpha}_2)=1(\boldsymbol{\alpha}_1+\boldsymbol{\alpha}_2)$，从而有

$$\boldsymbol{Q}^{-1}\boldsymbol{A}\boldsymbol{Q}=[\boldsymbol{\alpha}_1+\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3]^{-1}\boldsymbol{A}[\boldsymbol{\alpha}_1+\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3]=\begin{bmatrix}1&0&0\\0&1&0\\0&0&2\end{bmatrix}.$$

**例 5.14** 设 $\boldsymbol{A}$ 为 3 阶矩阵，已知 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3$ 是线性无关的 3 维列向量，且满足

$$\boldsymbol{A}\boldsymbol{\alpha}_1=\boldsymbol{\alpha}_1+\boldsymbol{\alpha}_2+\boldsymbol{\alpha}_3,\ \boldsymbol{A}\boldsymbol{\alpha}_2=2\boldsymbol{\alpha}_2+\boldsymbol{\alpha}_3,\ \boldsymbol{A}\boldsymbol{\alpha}_3=2\boldsymbol{\alpha}_2+3\boldsymbol{\alpha}_3.$$

(1) 求矩阵 $\boldsymbol{B}$，使得 $\boldsymbol{A}[\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3]=[\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3]\boldsymbol{B}$；

(2) 求矩阵 $\boldsymbol{A}$ 的特征值；

(3) 求可逆矩阵 $\boldsymbol{P}$，使得 $\boldsymbol{P}^{-1}\boldsymbol{A}\boldsymbol{P}$ 为对角矩阵．

**解** (1) 将题设条件合并成矩阵形式有

$$\boldsymbol{A}[\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3]=[\boldsymbol{A}\boldsymbol{\alpha}_1,\boldsymbol{A}\boldsymbol{\alpha}_2,\boldsymbol{A}\boldsymbol{\alpha}_3]=[\boldsymbol{\alpha}_1+\boldsymbol{\alpha}_2+\boldsymbol{\alpha}_3,2\boldsymbol{\alpha}_2+\boldsymbol{\alpha}_3,2\boldsymbol{\alpha}_2+3\boldsymbol{\alpha}_3]=[\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3]\begin{bmatrix}1&0&0\\1&2&2\\1&1&3\end{bmatrix},$$

故

$$\boldsymbol{B}=\begin{bmatrix}1&0&0\\1&2&2\\1&1&3\end{bmatrix}.$$

(2) 因 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3$ 线性无关，故 $\boldsymbol{C}=[\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3]$ 是可逆矩阵，且有 $\boldsymbol{C}^{-1}\boldsymbol{A}\boldsymbol{C}=\boldsymbol{B}$，即 $\boldsymbol{A}$ 和 $\boldsymbol{B}$ 相似，相似矩阵有相同的特征值．因

$$|\lambda\boldsymbol{E}-\boldsymbol{B}|=\begin{vmatrix}\lambda-1&0&0\\-1&\lambda-2&-2\\-1&-1&\lambda-3\end{vmatrix}=(\lambda-1)(\lambda^2-5\lambda+4)=(\lambda-1)^2(\lambda-4)=0,$$

故 $\boldsymbol{B}$ 的特征值为 $1,1,4$，所以 $\boldsymbol{A}$ 的特征值也为 $1,1,4$．

(3) 对于矩阵 $\boldsymbol{B}$，当 $\lambda_1=\lambda_2=1$ 时，由 $(\boldsymbol{E}-\boldsymbol{B})\boldsymbol{x}=\boldsymbol{0}$，即

$$\begin{bmatrix}0&0&0\\-1&-1&-2\\-1&-1&-2\end{bmatrix}\begin{bmatrix}x_1\\x_2\\x_3\end{bmatrix}=\begin{bmatrix}0\\0\\0\end{bmatrix},$$

得基础解系 $\boldsymbol{\xi}_1=[1,-1,0]^{\mathrm{T}}$，$\boldsymbol{\xi}_2=[-2,0,1]^{\mathrm{T}}$；

当 $\lambda_3=4$ 时，由 $(4\boldsymbol{E}-\boldsymbol{B})\boldsymbol{x}=\boldsymbol{0}$，即

$$\begin{bmatrix}3&0&0\\-1&2&-2\\-1&-1&1\end{bmatrix}\begin{bmatrix}x_1\\x_2\\x_3\end{bmatrix}=\begin{bmatrix}0\\0\\0\end{bmatrix},$$

得基础解系 $\boldsymbol{\xi}_3=[0,1,1]^{\mathrm{T}}$．

令 $\boldsymbol{Q}=[\boldsymbol{\xi}_1,\boldsymbol{\xi}_2,\boldsymbol{\xi}_3]=\begin{bmatrix}1&-2&0\\-1&0&1\\0&1&1\end{bmatrix}$，有 $\boldsymbol{Q}^{-1}\boldsymbol{B}\boldsymbol{Q}=\boldsymbol{\Lambda}=\begin{bmatrix}1&0&0\\0&1&0\\0&0&4\end{bmatrix}$，故有

$$\boldsymbol{Q}^{-1}\boldsymbol{B}\boldsymbol{Q}=\boldsymbol{Q}^{-1}\boldsymbol{C}^{-1}\boldsymbol{A}\boldsymbol{C}\boldsymbol{Q}=\boldsymbol{\Lambda}=\begin{bmatrix}1&0&0\\0&1&0\\0&0&4\end{bmatrix}.$$

取 $\boldsymbol{P}=\boldsymbol{C}\boldsymbol{Q}=[\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3]\begin{bmatrix}1&-2&0\\-1&0&1\\0&1&1\end{bmatrix}=[\boldsymbol{\alpha}_1-\boldsymbol{\alpha}_2,-2\boldsymbol{\alpha}_1+\boldsymbol{\alpha}_3,\boldsymbol{\alpha}_2+\boldsymbol{\alpha}_3]$，则有

$$\boldsymbol{P}^{-1}\boldsymbol{A}\boldsymbol{P}=\begin{bmatrix}1&0&0\\0&1&0\\0&0&4\end{bmatrix}.$$

**例 5.15** 设 $\boldsymbol{A}$ 是 3 阶矩阵，已知 $\boldsymbol{A}\boldsymbol{\xi}_i=i\boldsymbol{\xi}_i$（$i=1,2,3$），其中 $\boldsymbol{\xi}_1=[1,0,0]^{\mathrm{T}}$，$\boldsymbol{\xi}_2=[1,1,0]^{\mathrm{T}}$，$\boldsymbol{\xi}_3=[1,1,1]^{\mathrm{T}}$，则矩阵 $\boldsymbol{A}=$____．

**解** 应填 $\begin{bmatrix}1&1&1\\0&2&1\\0&0&3\end{bmatrix}$．

方法一 由题设 $\boldsymbol{A}\boldsymbol{\xi}_i=i\boldsymbol{\xi}_i$（$i=1,2,3$）知，3 阶矩阵 $\boldsymbol{A}$ 有 3 个互不相同的特征值，所以 $\boldsymbol{A}$ 可以相似于对角矩阵，且 $\boldsymbol{\xi}_1,\boldsymbol{\xi}_2,\boldsymbol{\xi}_3$ 是 3 个线性无关的特征向量，故存在可逆矩阵 $\boldsymbol{P}=[\boldsymbol{\xi}_1,\boldsymbol{\xi}_2,\boldsymbol{\xi}_3]$，使得

$$\boldsymbol{P}^{-1}\boldsymbol{A}\boldsymbol{P}=\begin{bmatrix}1&&\\&2&\\&&3\end{bmatrix},$$

故

$$\boldsymbol{A}=\boldsymbol{P}\begin{bmatrix}1&&\\&2&\\&&3\end{bmatrix}\boldsymbol{P}^{-1}=\begin{bmatrix}1&1&1\\0&1&1\\0&0&1\end{bmatrix}\begin{bmatrix}1&&\\&2&\\&&3\end{bmatrix}\begin{bmatrix}1&-1&0\\0&1&-1\\0&0&1\end{bmatrix}=\begin{bmatrix}1&1&1\\0&2&1\\0&0&3\end{bmatrix}.$$

方法二 由题设条件 $\boldsymbol{A}\boldsymbol{\xi}_i=i\boldsymbol{\xi}_i$（$i=1,2,3$），合并成矩阵形式，得

$$[\boldsymbol{A}\boldsymbol{\xi}_1,\boldsymbol{A}\boldsymbol{\xi}_2,\boldsymbol{A}\boldsymbol{\xi}_3]=\boldsymbol{A}[\boldsymbol{\xi}_1,\boldsymbol{\xi}_2,\boldsymbol{\xi}_3]=[\boldsymbol{\xi}_1,2\boldsymbol{\xi}_2,3\boldsymbol{\xi}_3],$$

两端右边乘 $[\boldsymbol{\xi}_1,\boldsymbol{\xi}_2,\boldsymbol{\xi}_3]^{-1}$，得

$$\boldsymbol{A}=[\boldsymbol{\xi}_1,2\boldsymbol{\xi}_2,3\boldsymbol{\xi}_3][\boldsymbol{\xi}_1,\boldsymbol{\xi}_2,\boldsymbol{\xi}_3]^{-1}=\begin{bmatrix}1&2&3\\0&2&3\\0&0&3\end{bmatrix}\begin{bmatrix}1&1&1\\0&1&1\\0&0&1\end{bmatrix}^{-1}=\begin{bmatrix}1&2&3\\0&2&3\\0&0&3\end{bmatrix}\begin{bmatrix}1&-1&0\\0&1&-1\\0&0&1\end{bmatrix}=\begin{bmatrix}1&1&1\\0&2&1\\0&0&3\end{bmatrix}.$$

**例 5.16** 已知 $\boldsymbol{A}$ 是 3 阶矩阵，且

$$\boldsymbol{A}\sim\boldsymbol{\Lambda}=\begin{bmatrix}1&&\\&2&\\&&3\end{bmatrix}.$$

设 $\boldsymbol{B}=\boldsymbol{A}^3-6\boldsymbol{A}^2+11\boldsymbol{A}-8\boldsymbol{E}$，则 $\boldsymbol{B}=$____．

**分析** $\boldsymbol{P}^{-1}\boldsymbol{A}\boldsymbol{P}=\boldsymbol{\Lambda}=\begin{bmatrix}1&&\\&2&\\&&3\end{bmatrix}$，$\boldsymbol{B}=f(\boldsymbol{A})$，$f(\boldsymbol{A})\sim f(\boldsymbol{\Lambda})$．

**解** 应填 $-2\boldsymbol{E}$．

由 $\boldsymbol{A}\sim\boldsymbol{\Lambda}=\begin{bmatrix}1&&\\&2&\\&&3\end{bmatrix}$ 知，存在可逆矩阵 $\boldsymbol{P}$，使 $\boldsymbol{P}^{-1}\boldsymbol{A}\boldsymbol{P}=\boldsymbol{\Lambda}$，$\boldsymbol{A}=\boldsymbol{P}\boldsymbol{\Lambda}\boldsymbol{P}^{-1}$，则

$$\boldsymbol{B}=\boldsymbol{A}^3-6\boldsymbol{A}^2+11\boldsymbol{A}-8\boldsymbol{E}=(\boldsymbol{P}\boldsymbol{\Lambda}\boldsymbol{P}^{-1})^3-6(\boldsymbol{P}\boldsymbol{\Lambda}\boldsymbol{P}^{-1})^2+11\boldsymbol{P}\boldsymbol{\Lambda}\boldsymbol{P}^{-1}-8\boldsymbol{E}=\boldsymbol{P}(\boldsymbol{\Lambda}^3-6\boldsymbol{\Lambda}^2+11\boldsymbol{\Lambda}-8\boldsymbol{E})\boldsymbol{P}^{-1}=\boldsymbol{P}\left(\begin{bmatrix}1&&\\&2&\\&&3\end{bmatrix}^3-6\begin{bmatrix}1&&\\&2&\\&&3\end{bmatrix}^2+11\begin{bmatrix}1&&\\&2&\\&&3\end{bmatrix}-8\begin{bmatrix}1&&\\&1&\\&&1\end{bmatrix}\right)\boldsymbol{P}^{-1}$$

$$=\boldsymbol{P}\begin{bmatrix}1-6+11-8&&\\&8-24+22-8&\\&&27-54+33-8\end{bmatrix}\boldsymbol{P}^{-1}$$

$$=\boldsymbol{P}\begin{bmatrix}-2&&\\&-2&\\&&-2\end{bmatrix}\boldsymbol{P}^{-1}=-2\boldsymbol{E}.$$

**例 5.17** 已知 $\boldsymbol{A}=\begin{bmatrix}2&a&1\\0&3&0\\3&-6&0\end{bmatrix}$ 能相似于对角矩阵．

(1) 求 $a$ 的值；

(2) 求 $\boldsymbol{A}^{100}$．

**解** (1) 因 $\boldsymbol{A}=\begin{bmatrix}2&a&1\\0&3&0\\3&-6&0\end{bmatrix}$ 的特征方程为

$$|\lambda\boldsymbol{E}-\boldsymbol{A}|=\begin{vmatrix}\lambda-2&-a&-1\\0&\lambda-3&0\\-3&6&\lambda\end{vmatrix}=(\lambda-3)(\lambda^2-2\lambda-3)=(\lambda-3)^2(\lambda+1)=0,$$

故有特征值 $\lambda_1=\lambda_2=3,\lambda_3=-1$．

已知 $\boldsymbol{A}$ 能相似于对角矩阵，故当 $\lambda=3$（二重根）时，应有 $r(3\boldsymbol{E}-\boldsymbol{A})=1$．又

$$3\boldsymbol{E}-\boldsymbol{A}=\begin{bmatrix}1&-a&-1\\0&0&0\\-3&6&3\end{bmatrix}\to\begin{bmatrix}1&-a&-1\\0&0&0\\0&6-3a&0\end{bmatrix},$$

所以 $6-3a=0$，即 $a=2$．

(2) 当 $\lambda_1=\lambda_2=3$ 时，$(3\boldsymbol{E}-\boldsymbol{A})\boldsymbol{x}=\boldsymbol{0}$ 的同解方程为 $x_1-2x_2-x_3=0$，解得线性无关的特征向量 $\boldsymbol{\xi}_1=[1,0,1]^{\mathrm{T}}$，$\boldsymbol{\xi}_2=[2,1,0]^{\mathrm{T}}$；

当 $\lambda_3=-1$ 时，

$$(-\boldsymbol{E}-\boldsymbol{A})\boldsymbol{x}=\begin{bmatrix}-3&-2&-1\\0&-4&0\\-3&6&-1\end{bmatrix}\begin{bmatrix}x_1\\x_2\\x_3\end{bmatrix}=\boldsymbol{0},$$

解得线性无关的特征向量 $\boldsymbol{\xi}_3=[1,0,-3]^{\mathrm{T}}$．

于是有可逆矩阵 $\boldsymbol{P}=[\boldsymbol{\xi}_1,\boldsymbol{\xi}_2,\boldsymbol{\xi}_3]$，使得 $\boldsymbol{P}^{-1}\boldsymbol{A}\boldsymbol{P}=\boldsymbol{\Lambda}=\begin{bmatrix}3&&\\&3&\\&&-1\end{bmatrix}$，则 $\boldsymbol{A}=\boldsymbol{P}\boldsymbol{\Lambda}\boldsymbol{P}^{-1}$，故

$$\boldsymbol{A}^{100}=\boldsymbol{P}\boldsymbol{\Lambda}^{100}\boldsymbol{P}^{-1}=\begin{bmatrix}1&2&1\\0&1&0\\1&0&-3\end{bmatrix}\begin{bmatrix}3^{100}&&\\&3^{100}&\\&&(-1)^{100}\end{bmatrix}\frac14\begin{bmatrix}3&-6&1\\0&4&0\\1&-2&-1\end{bmatrix}$$

$$=\frac14\begin{bmatrix}3^{101}+1&2\times3^{100}-2&3^{100}-1\\0&4\times3^{100}&0\\3^{101}-3&-2\times3^{101}+6&3^{100}+3\end{bmatrix}.$$

> **注** 至此，你能求出在例 3.8 注中所提及的 $(\boldsymbol{C}\boldsymbol{B})^8$ 了吗？
>
> **解** 已知 $\boldsymbol{C}\boldsymbol{B}=\begin{bmatrix}-1&0\\-1&-2\end{bmatrix}$，则 $|\lambda\boldsymbol{E}-\boldsymbol{C}\boldsymbol{B}|=\begin{vmatrix}\lambda+1&0\\1&\lambda+2\end{vmatrix}=(\lambda+1)(\lambda+2)=0$，故有特征值 $\lambda_1=-1,\lambda_2=-2$．
>
> 当 $\lambda_1=-1$ 时，解得特征向量 $\boldsymbol{\xi}_1=[1,-1]^{\mathrm{T}}$；
>
> 当 $\lambda_2=-2$ 时，解得特征向量 $\boldsymbol{\xi}_2=[0,1]^{\mathrm{T}}$．
>
> 于是有可逆矩阵 $\boldsymbol{P}=[\boldsymbol{\xi}_1,\boldsymbol{\xi}_2]$，使得 $\boldsymbol{P}^{-1}(\boldsymbol{C}\boldsymbol{B})\boldsymbol{P}=\boldsymbol{\Lambda}=\begin{bmatrix}-1&0\\0&-2\end{bmatrix}$，则 $\boldsymbol{C}\boldsymbol{B}=\boldsymbol{P}\boldsymbol{\Lambda}\boldsymbol{P}^{-1}$，故
>
> $$(\boldsymbol{C}\boldsymbol{B})^8=\boldsymbol{P}\boldsymbol{\Lambda}^8\boldsymbol{P}^{-1}=\begin{bmatrix}1&0\\-1&1\end{bmatrix}\begin{bmatrix}-1&0\\0&-2\end{bmatrix}^8\begin{bmatrix}1&0\\1&1\end{bmatrix}=\begin{bmatrix}1&0\\255&256\end{bmatrix}.$$

### 六、实对称矩阵的相似对角化

#### 1. 实对称矩阵的性质

在第 2 讲中已经学过，若 $\boldsymbol{A}^{\mathrm{T}}=\boldsymbol{A}$，则 $\boldsymbol{A}$ 为对称矩阵，进一步，若组成 $\boldsymbol{A}$ 的元素都是实数，则 $\boldsymbol{A}$ 为实对称矩阵．

(1) $\boldsymbol{A}$ 是实对称矩阵，则 $\boldsymbol{A}$ 的特征值是实数，特征向量是实向量（不用证明）．

(2) 实对称矩阵 $\boldsymbol{A}$ 的属于不同特征值的特征向量相互正交．

> **注** **证** 设 $\boldsymbol{A}\boldsymbol{\xi}_i=\lambda_i\boldsymbol{\xi}_i(\boldsymbol{\xi}_i\neq\boldsymbol{0},i=1,2)$，$\lambda_1\neq\lambda_2$，$\boldsymbol{A}^{\mathrm{T}}=\boldsymbol{A}$，则
>
> $$\lambda_1\boldsymbol{\xi}_2^{\mathrm{T}}\boldsymbol{\xi}_1=\boldsymbol{\xi}_2^{\mathrm{T}}\boldsymbol{A}\boldsymbol{\xi}_1=\boldsymbol{\xi}_2^{\mathrm{T}}\boldsymbol{A}^{\mathrm{T}}\boldsymbol{\xi}_1=(\boldsymbol{A}\boldsymbol{\xi}_2)^{\mathrm{T}}\boldsymbol{\xi}_1=(\lambda_2\boldsymbol{\xi}_2)^{\mathrm{T}}\boldsymbol{\xi}_1=\lambda_2\boldsymbol{\xi}_2^{\mathrm{T}}\boldsymbol{\xi}_1.$$
>
> 由于 $\lambda_1\neq\lambda_2$，因此 $\boldsymbol{\xi}_2^{\mathrm{T}}\boldsymbol{\xi}_1=0$，即 $(\boldsymbol{\xi}_1,\boldsymbol{\xi}_2)=0$，故当 $\boldsymbol{\xi}_1,\boldsymbol{\xi}_2$ 为实对称矩阵 $\boldsymbol{A}$ 对应于不同特征值的特征向量时，$\boldsymbol{\xi}_1$ 与 $\boldsymbol{\xi}_2$ 正交．

(3) 对任意的 $n$ 阶实对称矩阵 $\boldsymbol{A}$，存在 $n$ 阶正交矩阵 $\boldsymbol{Q}$，使得

$$\boldsymbol{Q}^{\mathrm{T}}\boldsymbol{A}\boldsymbol{Q}=\boldsymbol{Q}^{-1}\boldsymbol{A}\boldsymbol{Q}=\begin{bmatrix}\lambda_1&&\\&\lambda_2&\\&&\ddots\\&&&\lambda_n\end{bmatrix},$$

这里 $\lambda_i(1\leqslant i\leqslant n)$ 是 $\boldsymbol{A}$ 的全部特征值（不用说明）．

#### 2. 实对称矩阵相似对角化的基本步骤

若 $\boldsymbol{A}$ 为 $n$ 阶实对称矩阵，则其用正交矩阵 $\boldsymbol{Q}$ 相似对角化的基本步骤如下．

(1) 求 $\boldsymbol{A}$ 的特征值 $\lambda_1,\lambda_2,\cdots,\lambda_n$．

(2) 求 $\boldsymbol{A}$ 的对应于特征值 $\lambda_1,\lambda_2,\cdots,\lambda_n$ 的特征向量 $\boldsymbol{\xi}_1,\boldsymbol{\xi}_2,\cdots,\boldsymbol{\xi}_n$．

(3) 将 $\boldsymbol{\xi}_1,\boldsymbol{\xi}_2,\cdots,\boldsymbol{\xi}_n$ 正交化（若需要的话）、单位化为 $\boldsymbol{\eta}_1,\boldsymbol{\eta}_2,\cdots,\boldsymbol{\eta}_n$．

(4) 令 $\boldsymbol{Q}=[\boldsymbol{\eta}_1,\boldsymbol{\eta}_2,\cdots,\boldsymbol{\eta}_n]$，则 $\boldsymbol{Q}$ 为正交矩阵，且 $\boldsymbol{Q}^{-1}\boldsymbol{A}\boldsymbol{Q}=\boldsymbol{Q}^{\mathrm{T}}\boldsymbol{A}\boldsymbol{Q}=\boldsymbol{\Lambda}$．

> **注** ① 施密特正交化公式：
>
> 设 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3$ 线性无关但不正交，令
>
> $$\boldsymbol{\beta}_1=\boldsymbol{\alpha}_1,\ \boldsymbol{\beta}_2=\boldsymbol{\alpha}_2-\frac{(\boldsymbol{\beta}_1,\boldsymbol{\alpha}_2)}{(\boldsymbol{\beta}_1,\boldsymbol{\beta}_1)}\boldsymbol{\beta}_1,\ \boldsymbol{\beta}_3=\boldsymbol{\alpha}_3-\frac{(\boldsymbol{\beta}_1,\boldsymbol{\alpha}_3)}{(\boldsymbol{\beta}_1,\boldsymbol{\beta}_1)}\boldsymbol{\beta}_1-\frac{(\boldsymbol{\beta}_2,\boldsymbol{\alpha}_3)}{(\boldsymbol{\beta}_2,\boldsymbol{\beta}_2)}\boldsymbol{\beta}_2,$$
>
> 则 $\boldsymbol{\beta}_1,\boldsymbol{\beta}_2,\boldsymbol{\beta}_3$ 相互正交．
>
> 如 $\boldsymbol{\alpha}_1=\begin{bmatrix}1\\0\\1\end{bmatrix}$，$\boldsymbol{\alpha}_2=\begin{bmatrix}1\\2\\1\end{bmatrix}$，$\boldsymbol{\alpha}_3=\begin{bmatrix}3\\1\\2\end{bmatrix}$，则施密特正交化过程如下：
>
> 令
>
> $$\boldsymbol{\beta}_1=\boldsymbol{\alpha}_1=[1,0,1]^{\mathrm{T}},$$
>
> $$\boldsymbol{\beta}_2=\boldsymbol{\alpha}_2-\frac{(\boldsymbol{\beta}_1,\boldsymbol{\alpha}_2)}{(\boldsymbol{\beta}_1,\boldsymbol{\beta}_1)}\boldsymbol{\beta}_1=[1,2,1]^{\mathrm{T}}-\frac{2}{2}[1,0,1]^{\mathrm{T}}=[0,2,0]^{\mathrm{T}},$$
>
> $$\boldsymbol{\beta}_3=\boldsymbol{\alpha}_3-\frac{(\boldsymbol{\beta}_1,\boldsymbol{\alpha}_3)}{(\boldsymbol{\beta}_1,\boldsymbol{\beta}_1)}\boldsymbol{\beta}_1-\frac{(\boldsymbol{\beta}_2,\boldsymbol{\alpha}_3)}{(\boldsymbol{\beta}_2,\boldsymbol{\beta}_2)}\boldsymbol{\beta}_2=[3,1,2]^{\mathrm{T}}-\frac{5}{2}[1,0,1]^{\mathrm{T}}-\frac{2}{4}[0,2,0]^{\mathrm{T}}=\left[\frac12,0,-\frac12\right]^{\mathrm{T}},$$
>
> 此时 $\boldsymbol{\beta}_1,\boldsymbol{\beta}_2,\boldsymbol{\beta}_3$ 相互正交．
>
> 需要注意的是，相同特征值对应的线性无关的特征向量才可以正交化，不同特征值对应的线性无关的特征向量无法正交化．
>
> ② $\boldsymbol{Q}$ 中特征向量 $\boldsymbol{\eta}_i$ 与 $\boldsymbol{\Lambda}$ 中特征值 $\lambda_i$ 对应，且 $\boldsymbol{Q}$ 不唯一．

**例 5.18** 设 $\boldsymbol{A}=\begin{bmatrix}0&-1&4\\-1&3&a\\4&a&0\end{bmatrix}$，正交矩阵 $\boldsymbol{Q}$ 使 $\boldsymbol{Q}^{\mathrm{T}}\boldsymbol{A}\boldsymbol{Q}$ 为对角矩阵，若 $\boldsymbol{Q}$ 的第 1 列为 $\dfrac{1}{\sqrt6}[1,2,1]^{\mathrm{T}}$，求 $a,\boldsymbol{Q}$．

**分析** 显然 $\boldsymbol{A}^{\mathrm{T}}=\boldsymbol{A}$．将对称矩阵 $\boldsymbol{A}$ 进行 $\boldsymbol{Q}^{\mathrm{T}}\boldsymbol{A}\boldsymbol{Q}$ 这样的处理，在几何意义上实现了正交旋转．

> 图 5-3：正交旋转前后的图形示意图（左：原本的图形；右：旋转后的图形）．

**解** 由于 $\dfrac{1}{\sqrt6}[1,2,1]^{\mathrm{T}}$ 是正交矩阵 $\boldsymbol{Q}$ 的第 1 列，因此 $[1,2,1]^{\mathrm{T}}$ 是矩阵 $\boldsymbol{A}$ 的一个特征向量．设其对应的特征值为 $\lambda_1$，于是有

$$\boldsymbol{A}\begin{bmatrix}1\\2\\1\end{bmatrix}=\begin{bmatrix}0&-1&4\\-1&3&a\\4&a&0\end{bmatrix}\begin{bmatrix}1\\2\\1\end{bmatrix}=\lambda_1\begin{bmatrix}1\\2\\1\end{bmatrix},$$

即

$$\begin{cases}-2+4=\lambda_1,\\ 5+a=2\lambda_1,\\ 4+2a=\lambda_1,\end{cases}$$

解得 $a=-1,\lambda_1=2$．由此可知

$$\boldsymbol{A}=\begin{bmatrix}0&-1&4\\-1&3&-1\\4&-1&0\end{bmatrix},$$

其特征多项式为

$$|\lambda\boldsymbol{E}-\boldsymbol{A}|=\begin{vmatrix}\lambda&1&-4\\1&\lambda-3&1\\-4&1&\lambda\end{vmatrix}=\begin{vmatrix}\lambda+4&1&-4\\0&\lambda-3&1\\-\lambda-4&1&\lambda\end{vmatrix}=\begin{vmatrix}\lambda+4&1&-4\\0&\lambda-3&1\\0&2&\lambda-4\end{vmatrix}=(\lambda+4)(\lambda^2-7\lambda+10)=(\lambda-2)(\lambda-5)(\lambda+4),$$

则 $\boldsymbol{A}$ 的特征值为 $\lambda_1=2,\lambda_2=5,\lambda_3=-4$．

当 $\lambda_2=5$ 时，解齐次方程组

$$\begin{bmatrix}5&1&-4\\1&2&1\\-4&1&5\end{bmatrix}\begin{bmatrix}x_1\\x_2\\x_3\end{bmatrix}=\boldsymbol{0},$$

得到属于 $\lambda_2$ 的一个特征向量 $\boldsymbol{\xi}_2=[1,-1,1]^{\mathrm{T}}$；

当 $\lambda_3=-4$ 时，解齐次方程组

$$\begin{bmatrix}-4&1&-4\\1&-7&1\\-4&1&-4\end{bmatrix}\begin{bmatrix}x_1\\x_2\\x_3\end{bmatrix}=\boldsymbol{0},$$

得到属于 $\lambda_3$ 的一个特征向量 $\boldsymbol{\xi}_3=[-1,0,1]^{\mathrm{T}}$．

将 $\boldsymbol{\xi}_2,\boldsymbol{\xi}_3$ 单位化后分别作为 $\boldsymbol{Q}$ 的第 2，3 列，可得

$$\boldsymbol{Q}=\begin{bmatrix}\frac{1}{\sqrt6}&\frac{1}{\sqrt3}&-\frac{1}{\sqrt2}\\\frac{2}{\sqrt6}&-\frac{1}{\sqrt3}&0\\\frac{1}{\sqrt6}&\frac{1}{\sqrt3}&\frac{1}{\sqrt2}\end{bmatrix},$$

且 $\boldsymbol{Q}^{\mathrm{T}}\boldsymbol{A}\boldsymbol{Q}=\begin{bmatrix}2&0&0\\0&5&0\\0&0&-4\end{bmatrix}$．

**例 5.19** 设 $\boldsymbol{A}=\begin{bmatrix}0&-1&4\\-1&3&-1\\4&-1&0\end{bmatrix}$，$\boldsymbol{B}=\begin{bmatrix}5&0&0\\-5&-1&3\\4&3&-1\end{bmatrix}$，$\boldsymbol{A},\boldsymbol{B}$ 是否相似，说明理由．

**分析** ① 凑相似定义：$\boldsymbol{P}^{-1}\boldsymbol{A}\boldsymbol{P}=\boldsymbol{B}$，但 $\boldsymbol{P}$ 较难求．

② 根据相似的传递性，若 $\boldsymbol{A}\sim\boldsymbol{\Lambda}$，$\boldsymbol{B}\sim\boldsymbol{\Lambda}$，则 $\boldsymbol{A}\sim\boldsymbol{B}$，故优先判断矩阵 $\boldsymbol{A},\boldsymbol{B}$ 是否可相似对角化．

**解** 因

$$\boldsymbol{A}=\begin{bmatrix}0&-1&4\\-1&3&-1\\4&-1&0\end{bmatrix},$$

由例 5.18 知，$\boldsymbol{A}$ 有 3 个不同的特征值 $\lambda_1=2,\lambda_2=5,\lambda_3=-4$，故 $\boldsymbol{A}\sim\boldsymbol{\Lambda}=\begin{bmatrix}2&0&0\\0&5&0\\0&0&-4\end{bmatrix}$．

又

$$\boldsymbol{B}=\begin{bmatrix}5&0&0\\-5&-1&3\\4&3&-1\end{bmatrix},$$

有

$$|\lambda\boldsymbol{E}-\boldsymbol{B}|=\begin{vmatrix}\lambda-5&0&0\\5&\lambda+1&-3\\-4&-3&\lambda+1\end{vmatrix}=(\lambda-5)(\lambda^2+2\lambda-8)=(\lambda-5)(\lambda+4)(\lambda-2)=0,$$

所以 $\boldsymbol{B}$ 有 3 个不同的特征值 $\lambda_1=2,\lambda_2=5,\lambda_3=-4$，故

$$\boldsymbol{B}\sim\boldsymbol{\Lambda}=\begin{bmatrix}2&0&0\\0&5&0\\0&0&-4\end{bmatrix}.$$

由相似的传递性知，$\boldsymbol{A}\sim\boldsymbol{B}$．

> **注** 特征值相同是两个矩阵相似的必要条件，如 $\begin{bmatrix}1&0\\0&1\end{bmatrix}$ 与 $\begin{bmatrix}1&0\\0&2\end{bmatrix}$ 的特征值不同，肯定不相似，但特征值相同的矩阵也不一定相似，如 $\begin{bmatrix}1&1\\0&1\end{bmatrix}$ 与 $\begin{bmatrix}1&0\\0&1\end{bmatrix}$ 的特征值相同，但并不相似．不过，当 $\boldsymbol{A},\boldsymbol{B}$ 均是实对称矩阵时，$\boldsymbol{A},\boldsymbol{B}$ 相似的充分必要条件是 $\boldsymbol{A},\boldsymbol{B}$ 有相同的特征值．

### 基础习题精练

**5.1** 设 $\lambda=2$ 是可逆矩阵 $\boldsymbol{A}$ 的一个特征值，则矩阵 $\left(\dfrac13\boldsymbol{A}^2\right)^{-1}$ 有一个特征值为（　　）．

(A) $\dfrac43$　(B) $\dfrac34$　(C) $\dfrac12$　(D) $\dfrac14$

**5.2** 设 $\boldsymbol{A}$ 是 $n$ 阶实对称矩阵，$\boldsymbol{P}$ 是 $n$ 阶可逆矩阵．已知 $n$ 维列向量 $\boldsymbol{\alpha}$ 是 $\boldsymbol{A}$ 的属于特征值 $\lambda$ 的特征向量，则矩阵 $(\boldsymbol{P}^{-1}\boldsymbol{A}\boldsymbol{P})^{\mathrm{T}}$ 属于特征值 $\lambda$ 的特征向量是（　　）．

(A) $\boldsymbol{P}^{-1}\boldsymbol{\alpha}$　(B) $\boldsymbol{P}^{\mathrm{T}}\boldsymbol{\alpha}$　(C) $\boldsymbol{P}\boldsymbol{\alpha}$　(D) $(\boldsymbol{P}^{-1})^{\mathrm{T}}\boldsymbol{\alpha}$

**5.3** 已知矩阵 $\boldsymbol{A}=\begin{bmatrix}2&0&0\\0&2&1\\0&0&1\end{bmatrix}$，$\boldsymbol{B}=\begin{bmatrix}2&1&0\\0&2&0\\0&0&1\end{bmatrix}$，$\boldsymbol{C}=\begin{bmatrix}1&0&0\\0&2&0\\0&0&2\end{bmatrix}$，则（　　）．

(A) $\boldsymbol{A}$ 与 $\boldsymbol{C}$ 相似，$\boldsymbol{B}$ 与 $\boldsymbol{C}$ 相似　(B) $\boldsymbol{A}$ 与 $\boldsymbol{C}$ 相似，$\boldsymbol{B}$ 与 $\boldsymbol{C}$ 不相似

(C) $\boldsymbol{A}$ 与 $\boldsymbol{C}$ 不相似，$\boldsymbol{B}$ 与 $\boldsymbol{C}$ 相似　(D) $\boldsymbol{A}$ 与 $\boldsymbol{C}$ 不相似，$\boldsymbol{B}$ 与 $\boldsymbol{C}$ 不相似

**5.4** 设 $\boldsymbol{A}=\begin{bmatrix}a_{11}&a_{12}&a_{13}\\a_{21}&a_{22}&a_{23}\\a_{31}&a_{32}&a_{33}\end{bmatrix}$ 是可逆矩阵，$\boldsymbol{B}\boldsymbol{A}=\begin{bmatrix}2a_{11}&-a_{12}&3a_{13}\\2a_{21}&-a_{22}&3a_{23}\\2a_{31}&-a_{32}&3a_{33}\end{bmatrix}$，则 $\boldsymbol{B}$ 相似于（　　）．

(A) $\begin{bmatrix}-1&&\\&2&\\&&-3\end{bmatrix}$　(B) $\begin{bmatrix}2&&\\&-1&\\&&3\end{bmatrix}$

(C) $\begin{bmatrix}3&&\\&-2&\\&&-1\end{bmatrix}$　(D) $\begin{bmatrix}1&&\\&3&\\&&2\end{bmatrix}$

**5.5** 设 $\boldsymbol{A}$ 是 3 阶矩阵，已知 $-3\boldsymbol{E}+\boldsymbol{A}$ 不可逆，$|2\boldsymbol{E}+\boldsymbol{A}|=0$，$(\boldsymbol{E}-\boldsymbol{A})\boldsymbol{x}=\boldsymbol{0}$ 有非零解，则 $|\boldsymbol{A}^*-\boldsymbol{E}|=$____．

**5.6** 设 $\boldsymbol{A}$ 是 4 阶实矩阵，$\boldsymbol{A}^*$ 是 $\boldsymbol{A}$ 的伴随矩阵，已知 $\boldsymbol{A}^*$ 有特征值 $1,-1,2,-4$，则 $|\boldsymbol{A}^3+2\boldsymbol{A}^2-\boldsymbol{A}-3\boldsymbol{E}|=$____．

**5.7** 设 $\boldsymbol{A}=\begin{bmatrix}0&0&1\\x&1&y\\1&0&0\end{bmatrix}$，若 $\boldsymbol{A}$ 可相似于对角矩阵，则 $x,y$ 应满足____．

**5.8** 设 $\boldsymbol{A}\sim\begin{bmatrix}1&&\\&-1&\\&&2\end{bmatrix}$，则 $r(\boldsymbol{A}-\boldsymbol{E})+r(\boldsymbol{A}+\boldsymbol{E})=$____．

**5.9** 已知 $\boldsymbol{\alpha}=[1,k,1]^{\mathrm{T}}$ 是 $\boldsymbol{A}^{-1}$ 的特征向量，其中 $\boldsymbol{A}=\begin{bmatrix}2&1&1\\1&2&1\\1&1&2\end{bmatrix}$，求 $k$ 及 $\boldsymbol{\alpha}$ 所对应的 $\boldsymbol{A}^{-1}$ 的特征值．

**5.10** 设 $\boldsymbol{A}=\begin{bmatrix}a&-1&c\\5&b&3\\1-c&0&-a\end{bmatrix}$，且 $|\boldsymbol{A}|=-1$，$\boldsymbol{A}^*$ 是 $\boldsymbol{A}$ 的伴随矩阵，$\boldsymbol{A}^*$ 有特征值 $\lambda_0$，对应于 $\lambda_0$ 的特征向量为 $\boldsymbol{\xi}=[-1,-1,1]^{\mathrm{T}}$，求 $a,b,c$ 及 $\lambda_0$．

**5.11** 设矩阵 $\boldsymbol{A}$ 满足对任意 $x_1,x_2,x_3$ 均有 $\boldsymbol{A}\begin{bmatrix}x_1\\x_2\\x_3\end{bmatrix}=\begin{bmatrix}x_1+x_2+x_3\\2x_1-x_2+x_3\\x_2-x_3\end{bmatrix}$．

(1) 求 $\boldsymbol{A}$；

(2) 求可逆矩阵 $\boldsymbol{P}$ 与对角矩阵 $\boldsymbol{\Lambda}$，使得 $\boldsymbol{P}^{-1}\boldsymbol{A}\boldsymbol{P}=\boldsymbol{\Lambda}$．

**5.12** 设矩阵 $\boldsymbol{A}=\begin{bmatrix}0&2&-3\\-1&3&-3\\1&-2&a\end{bmatrix}$ 相似于矩阵 $\boldsymbol{B}=\begin{bmatrix}1&-2&0\\0&b&0\\0&3&1\end{bmatrix}$．

(1) 求 $a,b$ 的值；

(2) 求可逆矩阵 $\boldsymbol{P}$，使 $\boldsymbol{P}^{-1}\boldsymbol{A}\boldsymbol{P}$ 为对角矩阵．

**5.13** 设

$$\boldsymbol{A}=\begin{bmatrix}1&-2&2\\-2&-2&4\\2&4&-2\end{bmatrix},$$

求正交矩阵 $\boldsymbol{Q}$，使得 $\boldsymbol{Q}^{-1}\boldsymbol{A}\boldsymbol{Q}$ 为对角矩阵．

**5.14** 已知 $1,1,-1$ 是 3 阶实对称矩阵 $\boldsymbol{A}$ 的特征值，向量 $\boldsymbol{\xi}_1=[1,1,1]^{\mathrm{T}}$，$\boldsymbol{\xi}_2=[2,2,1]^{\mathrm{T}}$ 是 $\boldsymbol{A}$ 的对应于特征值 $\lambda_1=\lambda_2=1$ 的特征向量，求矩阵 $\boldsymbol{A}$．

**5.15** 设 $\boldsymbol{A}=\begin{bmatrix}1&-2&0&0\\-1&0&0&0\\0&0&2&1\\0&0&0&2\end{bmatrix}$，求 $\boldsymbol{A}^n(n\geqslant2)$．

### 解答

**5.1**（B）**解** $\dfrac13\boldsymbol{A}^2$ 有一个特征值为 $\dfrac43$（因为 $\dfrac13\lambda^2=\dfrac43$），则 $\left(\dfrac13\boldsymbol{A}^2\right)^{-1}$ 有一个特征值为 $\dfrac34$．

**5.2**（B）**解** 因为 $\boldsymbol{\alpha}$ 是 $\boldsymbol{A}$ 的属于特征值 $\lambda$ 的特征向量，故 $\boldsymbol{A}\boldsymbol{\alpha}=\lambda\boldsymbol{\alpha}$，矩阵 $(\boldsymbol{P}^{-1}\boldsymbol{A}\boldsymbol{P})^{\mathrm{T}}$ 属于特征值 $\lambda$ 的特征向量 $\boldsymbol{\beta}$ 必须满足 $(\boldsymbol{P}^{-1}\boldsymbol{A}\boldsymbol{P})^{\mathrm{T}}\boldsymbol{\beta}=\lambda\boldsymbol{\beta}$．

将 (A)，(B)，(C)，(D) 中的四个向量分别代入 $(\boldsymbol{P}^{-1}\boldsymbol{A}\boldsymbol{P})^{\mathrm{T}}\boldsymbol{\beta}$，只有 $\boldsymbol{\beta}=\boldsymbol{P}^{\mathrm{T}}\boldsymbol{\alpha}$ 满足上式，即

$$(\boldsymbol{P}^{-1}\boldsymbol{A}\boldsymbol{P})^{\mathrm{T}}(\boldsymbol{P}^{\mathrm{T}}\boldsymbol{\alpha})=\boldsymbol{P}^{\mathrm{T}}\boldsymbol{A}^{\mathrm{T}}(\boldsymbol{P}^{-1})^{\mathrm{T}}\boldsymbol{P}^{\mathrm{T}}\boldsymbol{\alpha}=\boldsymbol{P}^{\mathrm{T}}\boldsymbol{A}^{\mathrm{T}}(\boldsymbol{P}^{\mathrm{T}})^{-1}\boldsymbol{P}^{\mathrm{T}}\boldsymbol{\alpha}=\boldsymbol{P}^{\mathrm{T}}\boldsymbol{A}\boldsymbol{\alpha}=\lambda(\boldsymbol{P}^{\mathrm{T}}\boldsymbol{\alpha}).$$

故选 (B)．

**5.3**（B）**解** $\boldsymbol{A}$ 和 $\boldsymbol{B}$ 都是上三角矩阵，特征值是对角线上的元素，都是 $1,2,2$．判断它们是否与 $\boldsymbol{C}$ 相似，只看其是否可相似对角化即可．

对二重特征值 $2$，$n-r(2\boldsymbol{E}-\boldsymbol{A})=3-1=2$（等于重数），于是 $\boldsymbol{A}$ 可相似对角化，$\boldsymbol{A}$ 相似于 $\boldsymbol{C}$．

对二重特征值 $2$，$n-r(2\boldsymbol{E}-\boldsymbol{B})=3-2=1$（小于重数），于是 $\boldsymbol{B}$ 不可相似对角化，$\boldsymbol{B}$ 不相似于 $\boldsymbol{C}$．

故选 (B)．

**5.4**（B）**解** 因

$$\boldsymbol{B}\boldsymbol{A}=\begin{bmatrix}2a_{11}&-a_{12}&3a_{13}\\2a_{21}&-a_{22}&3a_{23}\\2a_{31}&-a_{32}&3a_{33}\end{bmatrix}=\begin{bmatrix}a_{11}&a_{12}&a_{13}\\a_{21}&a_{22}&a_{23}\\a_{31}&a_{32}&a_{33}\end{bmatrix}\begin{bmatrix}2&&\\&-1&\\&&3\end{bmatrix}=\boldsymbol{A}\begin{bmatrix}2&&\\&-1&\\&&3\end{bmatrix},$$

又 $\boldsymbol{A}$ 可逆，故 $\boldsymbol{B}=\boldsymbol{A}\begin{bmatrix}2&&\\&-1&\\&&3\end{bmatrix}\boldsymbol{A}^{-1}=(\boldsymbol{A}^{-1})^{-1}\begin{bmatrix}2&&\\&-1&\\&&3\end{bmatrix}\boldsymbol{A}^{-1}$，故 $\boldsymbol{B}\sim\begin{bmatrix}2&&\\&-1&\\&&3\end{bmatrix}$．

**5.5** $42$ **解** 由题知，$-3\boldsymbol{E}+\boldsymbol{A}$ 不可逆，故 $|3\boldsymbol{E}-\boldsymbol{A}|=0$，则 $\boldsymbol{A}$ 有特征值 $\lambda_1=3$；

$|2\boldsymbol{E}+\boldsymbol{A}|=0$，则 $\boldsymbol{A}$ 有特征值 $\lambda_2=-2$；

$(\boldsymbol{E}-\boldsymbol{A})\boldsymbol{x}=\boldsymbol{0}$ 有非零解，故 $|\boldsymbol{E}-\boldsymbol{A}|=0$，则 $\boldsymbol{A}$ 有特征值 $\lambda_3=1$．

综上，3 阶矩阵 $\boldsymbol{A}$ 有特征值 $\lambda_1=3,\lambda_2=-2,\lambda_3=1$，得 $|\boldsymbol{A}|=\prod\limits_{i=1}^3\lambda_i=-6$．则 $\boldsymbol{A}^*$ 的特征值为

$$\mu_1=\frac{-6}{3}=-2,\ \mu_2=\frac{-6}{-2}=3,\ \mu_3=-6.$$

则 $\boldsymbol{A}^*-\boldsymbol{E}$ 的特征值为 $\mu_1=-2-1=-3$，$\mu_2=3-1=2$，$\mu_3=-6-1=-7$，故

$$|\boldsymbol{A}^*-\boldsymbol{E}|=(-3)\times2\times(-7)=42.$$

**5.6** $-\dfrac{187}{8}$ **解** $\boldsymbol{A}^*$ 有特征值 $1,-1,2,-4$，则 $|\boldsymbol{A}^*|=\prod\limits_{i=1}^4\lambda_i=8\neq0$，故 $\boldsymbol{A}^*$ 可逆，$\boldsymbol{A}$ 可逆．又 $|\boldsymbol{A}^*|=|\boldsymbol{A}|^{n-1}=|\boldsymbol{A}|^3=8$，得 $|\boldsymbol{A}|=2$．故 $\boldsymbol{A}$ 的特征值 $\lambda_A=\dfrac{|\boldsymbol{A}|}{\lambda_{A^*}}$，即为 $2,-2,1,-\dfrac12$．

设 $f(\boldsymbol{A})=\boldsymbol{A}^3+2\boldsymbol{A}^2-\boldsymbol{A}-3\boldsymbol{E}$，则 $f(\boldsymbol{A})$ 的特征值为

$$f(2)=2^3+2\times2^2-2-3=11,$$

$$f(-2)=(-2)^3+2\times(-2)^2+2-3=-1,$$

$$f(1)=1+2-1-3=-1,$$

$$f\left(-\frac12\right)=\left(-\frac12\right)^3+2\times\left(-\frac12\right)^2+\frac12-3=-\frac{17}{8},$$

故 $|\boldsymbol{A}^3+2\boldsymbol{A}^2-\boldsymbol{A}-3\boldsymbol{E}|=f(2)\cdot f(-2)\cdot f(1)\cdot f\left(-\frac12\right)=-\dfrac{187}{8}$．

**5.7** $x+y=0$ **解** $\boldsymbol{A}$ 相似于对角矩阵，对角矩阵的对角元素是 $\boldsymbol{A}$ 的特征值，且应存在 3 个线性无关的特征向量．因为

$$|\lambda\boldsymbol{E}-\boldsymbol{A}|=\begin{vmatrix}\lambda&0&-1\\-x&\lambda-1&-y\\-1&0&\lambda\end{vmatrix}=(\lambda-1)(\lambda^2-1)=(\lambda-1)^2(\lambda+1)=0,$$

故无论 $x,y$ 为何值，均有 $\lambda_1=\lambda_2=1,\lambda_3=-1$．

对于二重特征值 $\lambda_1=\lambda_2=1$，应有 2 个线性无关的特征向量，即方程组

$$(\boldsymbol{E}-\boldsymbol{A})\boldsymbol{x}=\boldsymbol{0}$$

应有 2 个线性无关的解向量．因

$$\boldsymbol{E}-\boldsymbol{A}=\begin{bmatrix}1&0&-1\\-x&0&-y\\-1&0&1\end{bmatrix}\to\begin{bmatrix}1&0&-1\\0&0&-x-y\\0&0&0\end{bmatrix},$$

故当 $x+y=0$ 时，有 $r(\boldsymbol{E}-\boldsymbol{A})=1$，从而 $(\boldsymbol{E}-\boldsymbol{A})\boldsymbol{x}=\boldsymbol{0}$ 有 2 个线性无关的解向量，此时 $\boldsymbol{A}$ 相似于对角矩阵．

**5.8** $4$ **解** 因 $\boldsymbol{A}\sim\boldsymbol{\Lambda}=\begin{bmatrix}1&&\\&-1&\\&&2\end{bmatrix}$，即存在可逆矩阵 $\boldsymbol{P}$，使 $\boldsymbol{P}^{-1}\boldsymbol{A}\boldsymbol{P}=\boldsymbol{\Lambda}$，即 $\boldsymbol{A}=\boldsymbol{P}\boldsymbol{\Lambda}\boldsymbol{P}^{-1}$，故

$$r(\boldsymbol{A}-\boldsymbol{E})+r(\boldsymbol{A}+\boldsymbol{E})=r(\boldsymbol{P}\boldsymbol{\Lambda}\boldsymbol{P}^{-1}-\boldsymbol{E})+r(\boldsymbol{P}\boldsymbol{\Lambda}\boldsymbol{P}^{-1}+\boldsymbol{E})=r(\boldsymbol{P}(\boldsymbol{\Lambda}-\boldsymbol{E})\boldsymbol{P}^{-1})+r(\boldsymbol{P}(\boldsymbol{\Lambda}+\boldsymbol{E})\boldsymbol{P}^{-1})=r(\boldsymbol{\Lambda}-\boldsymbol{E})+r(\boldsymbol{\Lambda}+\boldsymbol{E})$$

$$=r\left(\begin{bmatrix}0&&\\&-2&\\&&1\end{bmatrix}\right)+r\left(\begin{bmatrix}2&&\\&0&\\&&3\end{bmatrix}\right)=2+2=4.$$

**5.9** **解** 由题设知，$\boldsymbol{A}^{-1}\boldsymbol{\alpha}=\lambda\boldsymbol{\alpha}$，$\lambda$ 是 $\boldsymbol{A}^{-1}$ 的对应于 $\boldsymbol{\alpha}$ 的特征值，两端左边乘 $\boldsymbol{A}$，得 $\boldsymbol{\alpha}=\lambda\boldsymbol{A}\boldsymbol{\alpha}$．

因 $\boldsymbol{\alpha}\neq\boldsymbol{0}$，故 $\lambda\neq0$，$\boldsymbol{A}\boldsymbol{\alpha}=\dfrac{1}{\lambda}\boldsymbol{\alpha}\xlongequal{\text{记}}\mu\boldsymbol{\alpha}$，即

$$\begin{bmatrix}2&1&1\\1&2&1\\1&1&2\end{bmatrix}\begin{bmatrix}1\\k\\1\end{bmatrix}=\mu\begin{bmatrix}1\\k\\1\end{bmatrix}.$$

由对应分量相等，得

$$\begin{cases}3+k=\mu,\\ 2+2k=k\mu,\\ 3+k=\mu,\end{cases}$$

得 $2+2k=k(3+k)$，即 $k^2+k-2=0$，故 $k=1$ 或 $k=-2$．

当 $k=1$ 时，$\boldsymbol{\alpha}=[1,1,1]^{\mathrm{T}}$，$\mu=4$，$\lambda=\dfrac{1}{\mu}=\dfrac14$；当 $k=-2$ 时，$\boldsymbol{\alpha}=[1,-2,1]^{\mathrm{T}}$，$\mu=1$，$\lambda=\dfrac{1}{\mu}=1$．

> **注** 已知 $\boldsymbol{A}^{-1}$ 的特征向量，因 $\boldsymbol{A},\boldsymbol{A}^{-1}$ 有相同的特征向量，故不必求出 $\boldsymbol{A}^{-1}$．

**5.10** **解** 由题知 $\boldsymbol{A}^*\boldsymbol{\xi}=\lambda_0\boldsymbol{\xi}$，在等式两端左边乘 $\boldsymbol{A}$，$\boldsymbol{A}\boldsymbol{A}^*\boldsymbol{\xi}=\lambda_0\boldsymbol{A}\boldsymbol{\xi}=|\boldsymbol{A}|\boldsymbol{\xi}=-\boldsymbol{\xi}$，即

$$\lambda_0\begin{bmatrix}a&-1&c\\5&b&3\\1-c&0&-a\end{bmatrix}\begin{bmatrix}-1\\-1\\1\end{bmatrix}=\begin{bmatrix}1\\1\\-1\end{bmatrix},$$

$$\begin{cases}\lambda_0(-a+1+c)=1,\\ \lambda_0(-5-b+3)=1,\\ \lambda_0(-1+c-a)=-1,\end{cases}$$

得 $\lambda_0=1,a=c,b=-3$，又 $|\boldsymbol{A}|=\begin{vmatrix}a&-1&a\\5&-3&3\\1-a&0&-a\end{vmatrix}=a-3=-1$，得 $a=c=2$．

**5.11** **解** (1) 由题可知，$\boldsymbol{A}\begin{bmatrix}x_1\\x_2\\x_3\end{bmatrix}=\begin{bmatrix}1&1&1\\2&-1&1\\0&1&-1\end{bmatrix}\begin{bmatrix}x_1\\x_2\\x_3\end{bmatrix}$，故 $\boldsymbol{A}=\begin{bmatrix}1&1&1\\2&-1&1\\0&1&-1\end{bmatrix}$．

(2) 由 $|\lambda\boldsymbol{E}-\boldsymbol{A}|=(\lambda+2)(\lambda-2)(\lambda+1)=0$，得 $\boldsymbol{A}$ 的特征值为 $\lambda_1=2,\lambda_2=-1,\lambda_3=-2$．

由 $(2\boldsymbol{E}-\boldsymbol{A})\boldsymbol{x}=\boldsymbol{0}$ 得 $\lambda_1=2$ 对应的特征向量 $\boldsymbol{\alpha}_1=[4,3,1]^{\mathrm{T}}$；

由 $(-\boldsymbol{E}-\boldsymbol{A})\boldsymbol{x}=\boldsymbol{0}$ 得 $\lambda_2=-1$ 对应的特征向量 $\boldsymbol{\alpha}_2=\left[-\dfrac12,0,1\right]^{\mathrm{T}}$；

由 $(-2\boldsymbol{E}-\boldsymbol{A})\boldsymbol{x}=\boldsymbol{0}$ 得 $\lambda_3=-2$ 对应的特征向量 $\boldsymbol{\alpha}_3=[0,-1,1]^{\mathrm{T}}$．

令 $\boldsymbol{P}=[\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3]=\begin{bmatrix}4&-\frac12&0\\3&0&-1\\1&1&1\end{bmatrix}$，$\boldsymbol{\Lambda}=\begin{bmatrix}2&0&0\\0&-1&0\\0&0&-2\end{bmatrix}$，则有

$$\boldsymbol{P}^{-1}\boldsymbol{A}\boldsymbol{P}=\begin{bmatrix}2&0&0\\0&-1&0\\0&0&-2\end{bmatrix}.$$

**5.12** **解** (1) 由于矩阵 $\boldsymbol{A}$ 与矩阵 $\boldsymbol{B}$ 相似，因此

$$\mathrm{tr}(\boldsymbol{A})=\mathrm{tr}(\boldsymbol{B}),\ |\boldsymbol{A}|=|\boldsymbol{B}|,$$

于是

$$3+a=2+b,\ 2a-3=b,$$

解得

$$a=4,b=5.$$

(2) 由 (1) 知 $\boldsymbol{A}=\begin{bmatrix}0&2&-3\\-1&3&-3\\1&-2&4\end{bmatrix}$，$\boldsymbol{B}=\begin{bmatrix}1&-2&0\\0&5&0\\0&3&1\end{bmatrix}$．

由于矩阵 $\boldsymbol{A}$ 与矩阵 $\boldsymbol{B}$ 相似，因此

$$|\lambda\boldsymbol{E}-\boldsymbol{A}|=|\lambda\boldsymbol{E}-\boldsymbol{B}|=(\lambda-1)^2(\lambda-5),$$

故 $\boldsymbol{A}$ 的特征值为 $\lambda_1=\lambda_2=1,\lambda_3=5$．

当 $\lambda_1=\lambda_2=1$ 时，解方程组 $(\boldsymbol{E}-\boldsymbol{A})\boldsymbol{x}=\boldsymbol{0}$，得线性无关的特征向量 $\boldsymbol{\xi}_1=\begin{bmatrix}2\\1\\0\end{bmatrix}$，$\boldsymbol{\xi}_2=\begin{bmatrix}-3\\0\\1\end{bmatrix}$；

当 $\lambda_3=5$ 时，解方程组 $(5\boldsymbol{E}-\boldsymbol{A})\boldsymbol{x}=\boldsymbol{0}$，得特征向量 $\boldsymbol{\xi}_3=\begin{bmatrix}-1\\-1\\1\end{bmatrix}$．

令 $\boldsymbol{P}=[\boldsymbol{\xi}_1,\boldsymbol{\xi}_2,\boldsymbol{\xi}_3]=\begin{bmatrix}2&-3&-1\\1&0&-1\\0&1&1\end{bmatrix}$，则 $\boldsymbol{P}^{-1}\boldsymbol{A}\boldsymbol{P}=\begin{bmatrix}1&0&0\\0&1&0\\0&0&5\end{bmatrix}$，故 $\boldsymbol{P}$ 为所求可逆矩阵．

**5.13** **解** 由

$$|\lambda\boldsymbol{E}-\boldsymbol{A}|=\begin{vmatrix}\lambda-1&2&-2\\2&\lambda+2&-4\\-2&-4&\lambda+2\end{vmatrix}$$

$$=\begin{vmatrix}\lambda-1&2&-4\\0&\lambda-2&0\\-2&-4&\lambda+6\end{vmatrix}=(\lambda-2)\begin{vmatrix}\lambda-1&-4\\-2&\lambda+6\end{vmatrix}=(\lambda-2)(\lambda^2+5\lambda-14)=(\lambda-2)^2(\lambda+7),$$

令 $|\lambda\boldsymbol{E}-\boldsymbol{A}|=0$，得 $\lambda_1=\lambda_2=2,\lambda_3=-7$．

对于 $\lambda_1=\lambda_2=2$，由 $(\lambda_1\boldsymbol{E}-\boldsymbol{A})\boldsymbol{x}=\boldsymbol{0}$，即

$$\begin{bmatrix}1&2&-2\\2&4&-4\\-2&-4&4\end{bmatrix}\begin{bmatrix}x_1\\x_2\\x_3\end{bmatrix}=\begin{bmatrix}0\\0\\0\end{bmatrix},$$

得 $\lambda_1=\lambda_2=2$ 对应的线性无关的特征向量 $\boldsymbol{\xi}_1=[2,-1,0]^{\mathrm{T}}$，$\boldsymbol{\xi}_2=[2,0,1]^{\mathrm{T}}$．

对于 $\lambda_3=-7$，由 $(\lambda_3\boldsymbol{E}-\boldsymbol{A})\boldsymbol{x}=\boldsymbol{0}$，即

$$\begin{bmatrix}-8&2&-2\\2&-5&-4\\-2&-4&-5\end{bmatrix}\begin{bmatrix}x_1\\x_2\\x_3\end{bmatrix}=\begin{bmatrix}0\\0\\0\end{bmatrix},$$

得 $\lambda_3=-7$ 对应的特征向量 $\boldsymbol{\xi}_3=[1,2,-2]^{\mathrm{T}}$．

对于 $\lambda_1=\lambda_2=2$ 对应的线性无关的特征向量 $\boldsymbol{\xi}_1=[2,-1,0]^{\mathrm{T}}$，$\boldsymbol{\xi}_2=[2,0,1]^{\mathrm{T}}$，用施密特正交化公式，先正交化，得

$$\boldsymbol{\beta}_1=\boldsymbol{\xi}_1,$$

$$\boldsymbol{\beta}_2=\boldsymbol{\xi}_2-\frac{(\boldsymbol{\beta}_1,\boldsymbol{\xi}_2)}{(\boldsymbol{\beta}_1,\boldsymbol{\beta}_1)}\boldsymbol{\beta}_1=\begin{bmatrix}2\\0\\1\end{bmatrix}-\frac45\begin{bmatrix}2\\-1\\0\end{bmatrix}=\frac15\begin{bmatrix}2\\4\\5\end{bmatrix},$$

再将 $\boldsymbol{\beta}_1,\boldsymbol{\beta}_2$ 单位化，得

$$\boldsymbol{\eta}_1=\left[\frac{2\sqrt5}{5},-\frac{\sqrt5}{5},0\right]^{\mathrm{T}},$$

$$\boldsymbol{\eta}_2=\left[\frac{2\sqrt5}{15},\frac{4\sqrt5}{15},\frac{\sqrt5}{3}\right]^{\mathrm{T}}.$$

对于 $\lambda_3=-7$ 对应的特征向量 $\boldsymbol{\xi}_3=[1,2,-2]^{\mathrm{T}}$，单位化得 $\boldsymbol{\eta}_3=\left[\dfrac13,\dfrac23,-\dfrac23\right]^{\mathrm{T}}$，取正交矩阵

$$\boldsymbol{Q}=[\boldsymbol{\eta}_1,\boldsymbol{\eta}_2,\boldsymbol{\eta}_3]=\begin{bmatrix}\frac{2\sqrt5}{5}&\frac{2\sqrt5}{15}&\frac13\\-\frac{\sqrt5}{5}&\frac{4\sqrt5}{15}&\frac23\\0&\frac{\sqrt5}{3}&-\frac23\end{bmatrix},$$

则 $\boldsymbol{Q}^{-1}\boldsymbol{A}\boldsymbol{Q}=\begin{bmatrix}2&&\\&2&\\&&-7\end{bmatrix}$．

**5.14** **分析** 因 $\boldsymbol{A}$ 是实对称矩阵，故 $\boldsymbol{A}$ 一定相似于对角矩阵，且不同的特征值对应的特征向量相互正交，故由此可求出 $\lambda_3=-1$ 对应的特征向量（和例 5.15 不同，在例 5.15 中，$\boldsymbol{A}$ 不是实对称矩阵，求 $\boldsymbol{A}$ 时，$\boldsymbol{A}$ 的 3 个特征向量必须全部给出）．

**解** 设 $\lambda_3=-1$ 对应的特征向量为 $\boldsymbol{\xi}_3=[x_1,x_2,x_3]^{\mathrm{T}}$，则由 $\boldsymbol{A}$ 是实对称矩阵，有

$$\begin{cases}(\boldsymbol{\xi}_1,\boldsymbol{\xi}_3)=x_1+x_2+x_3=0,\\ (\boldsymbol{\xi}_2,\boldsymbol{\xi}_3)=2x_1+2x_2+x_3=0,\end{cases}$$

取 $\boldsymbol{\xi}_3=[-1,1,0]^{\mathrm{T}}$，从而得可逆矩阵 $\boldsymbol{P}=[\boldsymbol{\xi}_1,\boldsymbol{\xi}_2,\boldsymbol{\xi}_3]$，使得

$$\boldsymbol{P}^{-1}\boldsymbol{A}\boldsymbol{P}=\boldsymbol{\Lambda},$$

则有

$$\boldsymbol{A}=\boldsymbol{P}\boldsymbol{\Lambda}\boldsymbol{P}^{-1}=\begin{bmatrix}1&2&-1\\1&2&1\\1&1&0\end{bmatrix}\begin{bmatrix}1&&\\&1&\\&&-1\end{bmatrix}\begin{bmatrix}1&2&-1\\1&2&1\\1&1&0\end{bmatrix}^{-1}=\frac12\begin{bmatrix}1&2&-1\\1&2&1\\1&1&0\end{bmatrix}\begin{bmatrix}-1&-1&4\\1&1&-2\\-1&1&0\end{bmatrix}=\begin{bmatrix}0&1&0\\1&0&0\\0&0&1\end{bmatrix}.$$

> **注** 若将 $\boldsymbol{\xi}_1,\boldsymbol{\xi}_2,\boldsymbol{\xi}_3$ 标准正交化，还可求得正交矩阵 $\boldsymbol{Q}$，使得 $\boldsymbol{A}=\boldsymbol{Q}\boldsymbol{\Lambda}\boldsymbol{Q}^{-1}=\boldsymbol{Q}\boldsymbol{\Lambda}\boldsymbol{Q}^{\mathrm{T}}$，用转置来替代求逆运算，结果当然是一样的．

**5.15** **解** $\boldsymbol{A}$ 是分块对角矩阵，记 $\boldsymbol{A}=\begin{bmatrix}\boldsymbol{B}&\boldsymbol{O}\\\boldsymbol{O}&\boldsymbol{C}\end{bmatrix}$，其中 $\boldsymbol{B}=\begin{bmatrix}1&-2\\-1&0\end{bmatrix}$，$\boldsymbol{C}=\begin{bmatrix}2&1\\0&2\end{bmatrix}$，则

$$\boldsymbol{A}^n=\begin{bmatrix}\boldsymbol{B}&\boldsymbol{O}\\\boldsymbol{O}&\boldsymbol{C}\end{bmatrix}^n=\begin{bmatrix}\boldsymbol{B}^n&\boldsymbol{O}\\\boldsymbol{O}&\boldsymbol{C}^n\end{bmatrix}.$$

对于 $\boldsymbol{B}=\begin{bmatrix}1&-2\\-1&0\end{bmatrix}$，由 $|\lambda\boldsymbol{E}-\boldsymbol{B}|=\begin{vmatrix}\lambda-1&2\\1&\lambda\end{vmatrix}=(\lambda+1)(\lambda-2)=0$，得对应的特征值为 $\lambda_1=-1,\lambda_2=2$．

当 $\lambda_1=-1$ 时，由 $(\lambda_1\boldsymbol{E}-\boldsymbol{B})\boldsymbol{x}=\boldsymbol{0}$，得 $\boldsymbol{\xi}_1=[1,1]^{\mathrm{T}}$；当 $\lambda_2=2$ 时，由 $(\lambda_2\boldsymbol{E}-\boldsymbol{B})\boldsymbol{x}=\boldsymbol{0}$，得 $\boldsymbol{\xi}_2=[-2,1]^{\mathrm{T}}$．

于是有 $\boldsymbol{P}^{-1}\boldsymbol{B}\boldsymbol{P}=\begin{bmatrix}-1&0\\0&2\end{bmatrix}$，其中 $\boldsymbol{P}=\begin{bmatrix}1&-2\\1&1\end{bmatrix}$，$\boldsymbol{P}^{-1}=\dfrac13\begin{bmatrix}1&2\\-1&1\end{bmatrix}$，故

$$\boldsymbol{B}^n=\left(\boldsymbol{P}\begin{bmatrix}-1&0\\0&2\end{bmatrix}\boldsymbol{P}^{-1}\right)^n=\boldsymbol{P}\begin{bmatrix}-1&0\\0&2\end{bmatrix}^n\boldsymbol{P}^{-1}=\frac13\begin{bmatrix}1&-2\\1&1\end{bmatrix}\begin{bmatrix}(-1)^n&0\\0&2^n\end{bmatrix}\begin{bmatrix}1&2\\-1&1\end{bmatrix}=\frac13\begin{bmatrix}(-1)^n+2^{n+1}&(-1)^n\cdot2-2^{n+1}\\(-1)^n-2^n&(-1)^n\cdot2+2^n\end{bmatrix}.$$

对于 $\boldsymbol{C}=\begin{bmatrix}2&1\\0&2\end{bmatrix}$，因当 $n\geqslant2$ 时，$\begin{bmatrix}0&1\\0&0\end{bmatrix}^n=\boldsymbol{O}$，故

$$\boldsymbol{C}^n=\left(2\boldsymbol{E}+\begin{bmatrix}0&1\\0&0\end{bmatrix}\right)^n=2^n\boldsymbol{E}+n\cdot2^{n-1}\boldsymbol{E}^{n-1}\begin{bmatrix}0&1\\0&0\end{bmatrix}=\begin{bmatrix}2^n&n\cdot2^{n-1}\\0&2^n\end{bmatrix}.$$

因此，

$$\boldsymbol{A}^n=\begin{bmatrix}\boldsymbol{B}^n&\boldsymbol{O}\\\boldsymbol{O}&\boldsymbol{C}^n\end{bmatrix}=\begin{bmatrix}\frac13(-1)^n+\frac13\cdot2^{n+1}&\frac23(-1)^n-\frac13\cdot2^{n+1}&0&0\\ \frac13(-1)^n-\frac13\cdot2^n&\frac23(-1)^n+\frac13\cdot2^n&0&0\\ 0&0&2^n&n\cdot2^{n-1}\\ 0&0&0&2^n\end{bmatrix}.$$


