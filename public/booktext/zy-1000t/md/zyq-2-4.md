# 2.4 线性方程组

> 基础篇 · 线性代数｜原书「第4章 线性方程组」｜共 14 题（选择题 9 · 填空题 2 · 解答题 3）

## 习题精选

**01.**（填空题）方程组 $\begin{cases}ax+y+z=1,\\x+ay+z=1,\\x+y+az=-2\end{cases}$ 有无穷多解，则 $a=$ \_\_\_\_\_\_.

**答案**：-2

**解析**：$\overline{A}=\left[\begin{array}{ccc|c}a & 1 & 1 & 1 \\ 1 & a & 1 & 1 \\ 1 & 1 & a & -2\end{array}\right]\to\left[\begin{array}{ccc|c}1 & 1 & a & -2 \\ 0 & a-1 & 1-a & 3 \\ 0 & 0 & (1-a)(a+2) & 2(a+2)\end{array}\right].$  
由题意知，$r(A)=r(\overline{A})<3$，故 $a=-2$.

---

**02.**（选择题）设 3 维列向量组 $\alpha_1,\alpha_2,\alpha_3$ 线性无关，$k,l$ 均为非零常数，$$\beta_1=k\alpha_1+l\alpha_2,\beta_2=k\alpha_2+l\alpha_3,\beta_3=k\alpha_3+l\alpha_1,$$ 记 $B=[\beta_1,\beta_2,\beta_3]$，则齐次线性方程组 $Bx=0$ 有非零解的充分必要条件为（　）.

(A) $k-l=0$  
(B) $k+l=0$  
(C) $k-l\neq 0$  
(D) $k+l\neq 0$

**答案**：(B)

**解析**：由于 $\beta_1=k\alpha_1+l\alpha_2$，$\beta_2=k\alpha_2+l\alpha_3$，$\beta_3=k\alpha_3+l\alpha_1$，因此  
$$B=[\beta_1,\beta_2,\beta_3]=[\alpha_1,\alpha_2,\alpha_3]\begin{bmatrix}k & 0 & l \\ l & k & 0 \\ 0 & l & k\end{bmatrix}.$$  
由于 $\alpha_1,\alpha_2,\alpha_3$ 线性无关，因此 $[\alpha_1,\alpha_2,\alpha_3]$ 是可逆矩阵，故 $r(B)=r(C)$，其中  
$$C=\begin{bmatrix}k & 0 & l \\ l & k & 0 \\ 0 & l & k\end{bmatrix},\ |C|=\begin{vmatrix}k & 0 & l \\ l & k & 0 \\ 0 & l & k\end{vmatrix}=k^3+l^3.$$  
于是，齐次线性方程组 $Bx=0$ 有非零解$\Leftrightarrow r(B)<3\Leftrightarrow|C|=0\Leftrightarrow k^3+l^3=0\Leftrightarrow k+l=0$. 应选(B).

---

**03.**（选择题）设 $A$ 是 $m\times n$ 矩阵，$B$ 是 $n\times m$ 矩阵，则（　）.

(A) 当 $m>n$ 时，必有 $|AB|=0$  
(B) 当 $m>n$ 时，$AB$ 必可逆  
(C) 当 $n>m$ 时，$ABx=0$ 有唯一零解  
(D) 当 $n>m$ 时，必有 $r(AB)<m$

**答案**：(A)

**解析**：当 $m>n$ 时，有 $r(AB)\leqslant r(A)\leqslant n<m$. 又 $AB$ 是 $m\times m$ 矩阵，故必有 $|AB|=0$. 排除(B)，应选(A).  
当 $n>m$ 时，$r(AB)\leqslant r(A)\leqslant m<n$，不能推出(C)，且(D)错误. 故排除(C)，(D).

---

**04.**（选择题）设 $A$ 为 $n\ (n>2)$ 阶方阵，$r(A^*)=1$，$\alpha_1,\alpha_2$ 是非齐次线性方程组 $Ax=b$ 的两个不同解，$k$ 为任意常数，则方程组 $Ax=b$ 的通解为（　）.

(A) $(k-1)\alpha_1+k\alpha_2$  
(B) $(k-1)\alpha_1-k\alpha_2$  
(C) $(k+1)\alpha_1+k\alpha_2$  
(D) $(k+1)\alpha_1-k\alpha_2$

**答案**：(D)

**解析**：由 $r(A^*)=1$，得 $r(A)=n-1$，从而齐次线性方程组 $Ax=0$ 的基础解系中所含解向量的个数为 $n-r(A)=n-(n-1)=1$. 因为 $\alpha_1,\alpha_2$ 是非齐次线性方程组 $Ax=b$ 的两个不同解，所以 $\alpha_1-\alpha_2$ 是对应齐次线性方程组 $Ax=0$ 的非零解，从而 $\alpha_1-\alpha_2$ 是 $Ax=0$ 的一个基础解系. 于是，方程组 $Ax=b$ 的通解为 $k(\alpha_1-\alpha_2)+\alpha_1=(k+1)\alpha_1-k\alpha_2$，其中 $k$ 为任意常数. 应选(D).

---

**05.**（解答题）已知非齐次线性方程组 $\begin{cases}x_1+x_2+x_3+x_4=-1,\\4x_1+3x_2+5x_3-x_4=-1,\\ax_1+x_2+3x_3+bx_4=1\end{cases}$ 有 3 个线性无关的解. 记该方程组的系数矩阵为 $A$. 求：
(1) $a,b$ 的值；
(2) 该方程组的通解；
(3) 齐次线性方程组 $A^{\mathrm{T}}Ax=0$ 的通解.

**解析**：(1) 设 $\alpha_1,\alpha_2,\alpha_3$ 是原方程组的 3 个线性无关的解，则 $\alpha_1-\alpha_2$ 与 $\alpha_1-\alpha_3$ 为原方程组对应的齐次线性方程组 $Ax=0$ 的解，且易证 $\alpha_1-\alpha_2,\alpha_1-\alpha_3$ 线性无关，故 $4-r(A)\geqslant 2$，即 $r(A)\leqslant 2$. 又 $A$ 有一个 2 阶子式 $\begin{vmatrix}1 & 1 \\ 4 & 3\end{vmatrix}=-1\neq 0$，得 $r(A)\geqslant 2$，故 $r(A)=2$. 对 $A$ 的增广矩阵 $\overline{A}$ 作初等行变换得  
$$\overline{A}=\left[\begin{array}{cccc|c}1 & 1 & 1 & 1 & -1 \\ 4 & 3 & 5 & -1 & -1 \\ a & 1 & 3 & b & 1\end{array}\right]\to\left[\begin{array}{cccc|c}1 & 1 & 1 & 1 & -1 \\ 0 & -1 & 1 & -5 & 3 \\ 0 & 1-a & 3-a & b-a & 1+a\end{array}\right]$$  
$$\to\left[\begin{array}{cccc|c}1 & 1 & 1 & 1 & -1 \\ 0 & -1 & 1 & -5 & 3 \\ 0 & 0 & 4-2a & b+4a-5 & 4-2a\end{array}\right].$$  
由此得，$4-2a=b+4a-5=0$，即 $a=2$，$b=-3$.  
(2) 将 $a=2$，$b=-3$ 代入 $\overline{A}$ 中继续作初等行变换得  
$$\overline{A}\to\left[\begin{array}{cccc|c}1 & 0 & 2 & -4 & 2 \\ 0 & 1 & -1 & 5 & -3 \\ 0 & 0 & 0 & 0 & 0\end{array}\right].$$  
故原方程组等价于$\begin{cases}x_1=2-2x_3+4x_4, \\ x_2=-3+x_3-5x_4, \\ x_3=x_3, \\ x_4=x_4,\end{cases}$故原方程组的通解为  
$$\begin{bmatrix}x_1 \\ x_2 \\ x_3 \\ x_4\end{bmatrix}=\begin{bmatrix}2 \\ -3 \\ 0 \\ 0\end{bmatrix}+k_1\begin{bmatrix}-2 \\ 1 \\ 1 \\ 0\end{bmatrix}+k_2\begin{bmatrix}4 \\ -5 \\ 0 \\ 1\end{bmatrix}\ (k_1,k_2\text{ 为任意常数}).$$  
(3) 方程组 $A^{\mathrm{T}}Ax=0$ 与方程组 $Ax=0$ 同解. 事实上，若 $x=\xi$ 是方程组 $A^{\mathrm{T}}Ax=0$ 的解，则 $A^{\mathrm{T}}A\xi=0$，从而 $(A\xi)^{\mathrm{T}}(A\xi)=\xi^{\mathrm{T}}A^{\mathrm{T}}A\xi=\xi^{\mathrm{T}}(A^{\mathrm{T}}A\xi)=\xi^{\mathrm{T}}0=0$. 由于 $A\xi$ 为列向量，故 $A\xi=0$. 于是，方程组 $A^{\mathrm{T}}Ax=0$ 的解也是方程组 $Ax=0$ 的解. 若 $x=\xi$ 是方程组 $Ax=0$ 的解，则 $A\xi=0$，从而 $A^{\mathrm{T}}A\xi=A^{\mathrm{T}}(A\xi)=A^{\mathrm{T}}0=0$，故方程组 $Ax=0$ 的解也是方程组 $A^{\mathrm{T}}Ax=0$ 的解. 因此，方程组 $Ax=0$ 与方程组 $A^{\mathrm{T}}Ax=0$ 同解.  
由(2)知，方程组 $Ax=0$ 的通解为 $\begin{bmatrix}x_1 \\ x_2 \\ x_3 \\ x_4\end{bmatrix}=k_1\begin{bmatrix}-2 \\ 1 \\ 1 \\ 0\end{bmatrix}+k_2\begin{bmatrix}4 \\ -5 \\ 0 \\ 1\end{bmatrix}$（$k_1,k_2$ 为任意常数），所以方程组 $A^{\mathrm{T}}Ax=0$ 的通解为 $\begin{bmatrix}x_1 \\ x_2 \\ x_3 \\ x_4\end{bmatrix}=k_1\begin{bmatrix}-2 \\ 1 \\ 1 \\ 0\end{bmatrix}+k_2\begin{bmatrix}4 \\ -5 \\ 0 \\ 1\end{bmatrix}$（$k_1,k_2$ 为任意常数）.

---

**06.**（选择题）设 $A=[\alpha_1,\alpha_2,\cdots,\alpha_n]$ 经过若干次初等行变换得 $B=[\beta_1,\beta_2,\cdots,\beta_n]$，则 $A$ 与 $B$（　）.

(A) 对应的任何部分行向量组具有相同的线性相关性  
(B) 对应的任何部分列向量组具有相同的线性相关性  
(C) 对应的任何 $k$ 阶子式同时为零或同时不为零  
(D) 对应的非齐次线性方程组 $Ax=b$ 和 $Bx=b$ 是同解方程组

**答案**：(B)

**解析**：$A$ 经过初等行变换得 $B$，对应的齐次线性方程组 $Ax=0$ 和 $Bx=0$ 是同解方程组，且对应的任何部分列向量构成的线性方程组也是同解方程组，故 $A,B$ 中对应的任何部分列向量组有相同的线性相关性，故应选(B).  
而(A)，(C)，(D)均不成立.  
例如取 $A=\begin{bmatrix}\alpha_1 \\ \alpha_2 \\ \alpha_3\end{bmatrix}=\begin{bmatrix}1 & 1 & 0 \\ 0 & 1 & 0 \\ 1 & 0 & 0\end{bmatrix}$，则  
$$A=\begin{bmatrix}1 & 1 & 0 \\ 0 & 1 & 0 \\ 1 & 0 & 0\end{bmatrix}\to\begin{bmatrix}0 & 0 & 0 \\ 0 & 1 & 0 \\ 1 & 0 & 0\end{bmatrix}=\begin{bmatrix}\alpha_1' \\ \alpha_2' \\ \alpha_3'\end{bmatrix}=B.$$  
$\alpha_1,\alpha_2$ 线性无关，但 $\alpha_1',\alpha_2'$ 线性相关. 故(A)不成立.  
$A_{33}=\begin{vmatrix}1 & 1 \\ 0 & 1\end{vmatrix}=1\neq B_{33}=\begin{vmatrix}0 & 0 \\ 0 & 1\end{vmatrix}=0$，其对应的 2 阶子式一个不为零，一个为零，(C)不成立.  
取 $b=\begin{bmatrix}2 \\ 1 \\ 1\end{bmatrix}$，则 $Ax=b$ 有解，但 $Bx=b$ 无解. 故(D)不成立.

---

**07.**（选择题）设 $A$ 是 3 阶非零矩阵，满足 $A^2=O$，若非齐次线性方程组 $Ax=b$ 有解，则其线性无关解向量的个数为（　）.

(A) $1$  
(B) $2$  
(C) $3$  
(D) $4$

**答案**：(C)

**解析**：$A$ 是 $3\times 3$ 矩阵，$A^2=AA=O$，故 $r(A)+r(A)=2r(A)\leqslant 3$，得 $r(A)\leqslant\dfrac{3}{2}$，又 $A\neq O$，$r(A)\geqslant 1$，从而知 $r(A)=1$. 齐次线性方程组 $Ax=0$ 的基础解系中线性无关解向量的个数为 $n-1=3-1=2$. 故非齐次线性方程组 $Ax=b$ 的线性无关解向量的个数是 3，应选(C).  
【注】设 $Ax=b$ 的通解为 $k_1\xi_1+k_2\xi_2+\eta$，则 $\eta,\eta+\xi_1,\eta+\xi_2$ 就是 $Ax=b$ 的 3 个线性无关解向量.

---

**08.**（选择题）已知线性方程组 $Ax=k\beta_1+\beta_2$ 有解，其中 $A=\begin{bmatrix}1&1&-1\\-1&-2&1\\1&-1&-1\end{bmatrix}$，$\beta_1=\begin{bmatrix}2\\1\\3\end{bmatrix}$，$\beta_2=\begin{bmatrix}1\\3\\-1\end{bmatrix}$，则 $k$ 等于（　）.

(A) $1$  
(B) $-1$  
(C) $2$  
(D) $-2$

**答案**：(D)

**解析**：将 $Ax=k\beta_1+\beta_2$ 的增广矩阵作初等行变换，得  
$$[A\mid k\beta_1+\beta_2]=\left[\begin{array}{ccc|c}1 & 1 & -1 & 2k+1 \\ -1 & -2 & 1 & k+3 \\ 1 & -1 & -1 & 3k-1\end{array}\right]\to\left[\begin{array}{ccc|c}1 & 1 & -1 & 2k+1 \\ 0 & -1 & 0 & 3k+4 \\ 0 & -2 & 0 & k-2\end{array}\right]$$  
$$\to\left[\begin{array}{ccc|c}1 & 1 & -1 & 2k+1 \\ 0 & -1 & 0 & 3k+4 \\ 0 & 0 & 0 & -5k-10\end{array}\right].$$  
又 $Ax=k\beta_1+\beta_2$ 有解$\Leftrightarrow r(A)=r([A\mid k\beta_1+\beta_2])$，得 $k=-2$，故应选(D).

---

**09.**（解答题）已知 $A$ 是 3 阶矩阵，$A$ 的每行元素之和为 3，且齐次线性方程组 $Ax=0$ 有通解 $k_1[1,2,-2]^{\mathrm{T}}+k_2[2,1,2]^{\mathrm{T}}$，$\alpha=[1,1,1]^{\mathrm{T}}$，其中 $k_1,k_2$ 是任意常数.
(1) 证明：对任意的一个 3 维列向量 $\beta$，向量 $A\beta$ 和 $\alpha$ 线性相关；
(2) 若 $\beta=[3,6,-3]^{\mathrm{T}}$，求 $A\beta$.

**解析**：(1) 令 $\xi_1=\alpha=[1,1,1]^{\mathrm{T}}$，$\xi_2=[1,2,-2]^{\mathrm{T}}$，$\xi_3=[2,1,2]^{\mathrm{T}}$，易知 $\xi_1,\xi_2,\xi_3$ 线性无关，故任意 3 维列向量 $\beta$ 均可由 $\xi_1,\xi_2,\xi_3$ 线性表示. 设存在不全为零的常数 $x_1,x_2,x_3$，使  
$$\beta=x_1\xi_1+x_2\xi_2+x_3\xi_3,$$  
又  
$$A\xi_1=\begin{bmatrix}3 \\ 3 \\ 3\end{bmatrix}=3\begin{bmatrix}1 \\ 1 \\ 1\end{bmatrix}=3\xi_1,\ A\xi_2=A\xi_3=0,$$  
从而有  
$$A\beta=A(x_1\xi_1+x_2\xi_2+x_3\xi_3)=x_1A\xi_1=3x_1\begin{bmatrix}1 \\ 1 \\ 1\end{bmatrix}=3x_1\alpha,$$  
故 $A\beta$ 和 $\alpha$ 线性相关.  
(2) 当 $\beta=[3,6,-3]^{\mathrm{T}}$ 时，且 $\beta=x_1\xi_1+x_2\xi_2+x_3\xi_3$，即解非齐次线性方程组  
$$\begin{cases}x_1+x_2+2x_3=3, \\ x_1+2x_2+x_3=6, \\ x_1-2x_2+2x_3=-3.\end{cases}\ (*)$$  
对($*$)的增广矩阵作初等行变换，得  
$$\left[\begin{array}{ccc|c}1 & 1 & 2 & 3 \\ 1 & 2 & 1 & 6 \\ 1 & -2 & 2 & -3\end{array}\right]\to\left[\begin{array}{ccc|c}1 & 1 & 2 & 3 \\ 0 & 1 & -1 & 3 \\ 0 & -3 & 0 & -6\end{array}\right]\to\left[\begin{array}{ccc|c}1 & 1 & 2 & 3 \\ 0 & 1 & -1 & 3 \\ 0 & 0 & -3 & 3\end{array}\right]\to\left[\begin{array}{ccc|c}1 & 0 & 0 & 3 \\ 0 & 1 & 0 & 2 \\ 0 & 0 & 1 & -1\end{array}\right],$$  
解得  
$$[x_1,x_2,x_3]^{\mathrm{T}}=[3,2,-1]^{\mathrm{T}},$$  
即  
$$\beta=3\xi_1+2\xi_2-\xi_3,$$  
$$A\beta=A(3\xi_1+2\xi_2-\xi_3)=3A\xi_1=3\cdot 3\begin{bmatrix}1 \\ 1 \\ 1\end{bmatrix}=\begin{bmatrix}9 \\ 9 \\ 9\end{bmatrix}.$$  
【注】① 以后会知道，3 个线性无关的列向量 $\xi_1,\xi_2,\xi_3$ 可由以下方法得到.  
由题知，$A$ 的每行元素之和为 3，则  
$$A\begin{bmatrix}1 \\ 1 \\ 1\end{bmatrix}=3\begin{bmatrix}1 \\ 1 \\ 1\end{bmatrix},$$  
即 $A$ 有特征值 $\lambda_1=3$，对应的特征向量为 $\xi_1=[1,1,1]^{\mathrm{T}}$.  
由 $Ax=0$ 有通解 $k_1[1,2,-2]^{\mathrm{T}}+k_2[2,1,2]^{\mathrm{T}}$，知 $A$ 有特征值 $\lambda_2=\lambda_3=0$，对应的特征向量为  
$$\xi_2=[1,2,-2]^{\mathrm{T}},\xi_3=[2,1,2]^{\mathrm{T}}.$$  
② 初等行变换中第二个矩阵为阶梯形，也可直接求解（先求 $x_2$）.

---

**10.**（选择题）设 3 维列向量组 $\alpha_1,\alpha_2,\alpha_3$ 与 $\beta_1,\beta_2,\beta_3$ 等价，记 $A=[\alpha_1,\alpha_2,\alpha_3]$，$B=[\beta_1,\beta_2,\beta_3]$，则下列结论：
①$Ax=0$ 与 $Bx=0$ 同解；②$A^{\mathrm{T}}x=0$ 与 $B^{\mathrm{T}}x=0$ 同解；
③$\begin{bmatrix}A\\B\end{bmatrix}x=0$ 与 $Ax=0$ 同解；④$\begin{bmatrix}A^{\mathrm{T}}\\B^{\mathrm{T}}\end{bmatrix}x=0$ 与 $A^{\mathrm{T}}x=0$ 同解.
所有正确结论的序号是（　）.

(A) ①②  
(B) ①③  
(C) ②④  
(D) ①②③④

**答案**：(C)

**解析**：方法一　由于 $\alpha_1,\alpha_2,\alpha_3$ 与 $\beta_1,\beta_2,\beta_3$ 等价，故  
$$r([\alpha_1,\alpha_2,\alpha_3])=r([\beta_1,\beta_2,\beta_3])=r([\alpha_1,\alpha_2,\alpha_3,\beta_1,\beta_2,\beta_3]),$$  
即 $r(A)=r(B)=r([A\mid B])$，从而 $r(A^{\mathrm{T}})=r(B^{\mathrm{T}})=r\left(\begin{bmatrix}A^{\mathrm{T}} \\ B^{\mathrm{T}}\end{bmatrix}\right)$. 故②，④正确.  
方法二　由矩阵 $A,B$ 列向量组等价，知存在可逆矩阵 $P$，使得 $AP=B$，则 $P^{\mathrm{T}}A^{\mathrm{T}}=B^{\mathrm{T}}$，故  
$$B^{\mathrm{T}}x=0\Leftrightarrow P^{\mathrm{T}}A^{\mathrm{T}}x=0\Leftrightarrow A^{\mathrm{T}}x=0,$$  
所以②正确. 由矩阵 $A,B$ 列向量组等价，可得矩阵 $A^{\mathrm{T}},B^{\mathrm{T}}$ 行向量组等价，故 $A^{\mathrm{T}}x=0\Leftrightarrow\begin{bmatrix}A^{\mathrm{T}} \\ B^{\mathrm{T}}\end{bmatrix}x=0$，所以④正确.

---

**11.**（选择题）设 $A$ 为 $m\times n$ 矩阵，$e=[1,1,\cdots,1]^{\mathrm{T}}$. 若方程组 $Ay=e$ 有解，则对于（Ⅰ）$A^{\mathrm{T}}x=0$ 与（Ⅱ）$\begin{cases}A^{\mathrm{T}}x=0,\\e^{\mathrm{T}}x=0,\end{cases}$ 说法正确的是（　）.

(A) （Ⅰ）的解都是（Ⅱ）的解，但（Ⅱ）的解未必是（Ⅰ）的解  
(B) （Ⅱ）的解都是（Ⅰ）的解，但（Ⅰ）的解未必是（Ⅱ）的解  
(C) （Ⅰ）的解不是（Ⅱ）的解，且（Ⅱ）的解也不是（Ⅰ）的解  
(D) （Ⅰ）的解都是（Ⅱ）的解，且（Ⅱ）的解也都是（Ⅰ）的解

**答案**：(D)

**解析**：显然方程组（Ⅱ）的解都是方程组（Ⅰ）的解. 由 $Ay=e$ 有解，知 $r(A)=r([A\mid e])$，于是  
$r(A^{\mathrm{T}})=r([A\mid e]^{\mathrm{T}})=r\left(\begin{bmatrix}A^{\mathrm{T}} \\ e^{\mathrm{T}}\end{bmatrix}\right)$，于是方程组（Ⅰ）与方程组（Ⅱ）同解.

---

**12.**（解答题）设齐次线性方程组
$$(\text{Ⅰ})\begin{cases}x_1+3x_3+5x_4=0,\\x_1-x_2-2x_3+2x_4=0,\\2x_1-x_2+x_3+3x_4=0.\end{cases}$$
在线性方程组（Ⅰ）的基础上增添一个方程 $ax_1+bx_2+cx_3+dx_4=0$，得
$$(\text{Ⅱ})\begin{cases}x_1+3x_3+5x_4=0,\\x_1-x_2-2x_3+2x_4=0,\\2x_1-x_2+x_3+3x_4=0,\\ax_1+bx_2+cx_3+dx_4=0.\end{cases}$$
问 $a,b,c,d$ 满足什么条件时，方程组（Ⅰ），（Ⅱ）是同解方程组？并求出此时方程组（Ⅱ）的通解.

**解析**：当且仅当新添方程是多余方程，即新添方程可以由原方程组线性表示时，方程组（Ⅰ），（Ⅱ）是同解方程组. 令  
$$\begin{aligned}&ax_1+bx_2+cx_3+dx_4\\&=k_1(x_1+3x_3+5x_4)+k_2(x_1-x_2-2x_3+2x_4)+k_3(2x_1-x_2+x_3+3x_4)\\&=(k_1+k_2+2k_3)x_1+(-k_2-k_3)x_2+(3k_1-2k_2+k_3)x_3+(5k_1+2k_2+3k_3)x_4,\end{aligned}$$  
使其对应系数相等，则  
$$\begin{bmatrix}a \\ b \\ c \\ d\end{bmatrix}=\begin{bmatrix}k_1+k_2+2k_3 \\ 0-k_2-k_3 \\ 3k_1-2k_2+k_3 \\ 5k_1+2k_2+3k_3\end{bmatrix}=k_1\begin{bmatrix}1 \\ 0 \\ 3 \\ 5\end{bmatrix}+k_2\begin{bmatrix}1 \\ -1 \\ -2 \\ 2\end{bmatrix}+k_3\begin{bmatrix}2 \\ -1 \\ 1 \\ 3\end{bmatrix}.\ (*)$$  
新添方程的系数行向量可由原方程组系数矩阵的行向量组线性表示，即上述方程组($*$)有解. 因  
$$\left[\begin{array}{ccc|c}1 & 1 & 2 & a \\ 0 & -1 & -1 & b \\ 3 & -2 & 1 & c \\ 5 & 2 & 3 & d\end{array}\right]\to\left[\begin{array}{ccc|c}1 & 1 & 2 & a \\ 0 & -1 & -1 & b \\ 0 & -5 & -5 & c-3a \\ 0 & -3 & -7 & d-5a\end{array}\right]\to\left[\begin{array}{ccc|c}1 & 1 & 2 & a \\ 0 & -1 & -1 & b \\ 0 & 0 & -4 & d-5a-3b \\ 0 & 0 & 0 & c-3a-5b\end{array}\right],$$  
故当 $c-3a-5b=0$，$d$ 为任意值时，方程组（Ⅰ），（Ⅱ）同解.  
因方程组（Ⅰ），（Ⅱ）同解，解方程组（Ⅰ），由  
$$\begin{bmatrix}1 & 0 & 3 & 5 \\ 1 & -1 & -2 & 2 \\ 2 & -1 & 1 & 3\end{bmatrix}\to\begin{bmatrix}1 & 0 & 3 & 5 \\ 0 & -1 & -5 & -3 \\ 0 & -1 & -5 & -7\end{bmatrix}\to\begin{bmatrix}1 & 0 & 3 & 5 \\ 0 & -1 & -5 & -3 \\ 0 & 0 & 0 & -4\end{bmatrix},$$  
得基础解系为  
$$\xi=[-3,-5,1,0]^{\mathrm{T}},$$  
则其通解为 $k[-3,-5,1,0]^{\mathrm{T}}$，其中 $k$ 是任意常数.

---

**13.**（填空题）设平面 $\pi_1:x+ay=a$，$\pi_2:ax+z=1$，$\pi_3:ay+z=1$，已知这三个平面没有公共交点，则 $a=$ \_\_\_\_\_\_.

**答案**：-1

**解析**：将平面方程联立得方程组$\begin{cases}x+ay=a, \\ ax+z=1, \\ ay+z=1,\end{cases}$对其增广矩阵作初等行变换，有  
$$\left[\begin{array}{ccc|c}1 & a & 0 & a \\ a & 0 & 1 & 1 \\ 0 & a & 1 & 1\end{array}\right]\to\left[\begin{array}{ccc|c}1 & a & 0 & a \\ 0 & a & 1 & 1 \\ 0 & 0 & 1+a & 1+a-a^2\end{array}\right].$$  
由题意知，方程组无解. 当 $a=0$ 时，经验证方程组有解，不符合题意；当 $a\neq 0$ 时，应有$\begin{cases}1+a=0, \\ 1+a-a^2\neq 0,\end{cases}$解得 $a=-1$.

---

**14.**（选择题）设 $B$ 是 3 阶矩阵，齐次线性方程组 $Bx=0$ 的解空间的维数为 2，$A=\begin{bmatrix}1&2&-2\\4&a&3\\3&-1&1\end{bmatrix}$，若 $AB=O$，则齐次线性方程组 $Ax=0$ 的解空间的维数为（　）.

(A) $0$  
(B) $1$  
(C) $2$  
(D) $3$

**答案**：(B)

**解析**：因为齐次线性方程组 $Bx=0$ 的解空间的维数为 2，所以 $r(B)=3-2=1$. 由 $AB=O$ 得 $r(A)+r(B)\leqslant 3$，从而 $r(A)\leqslant 3-r(B)=2$，又显然 $r(A)\geqslant 2$，故 $r(A)=2$. 因此，齐次线性方程组 $Ax=0$ 的解空间的维数为 1.  
应选(B).

---
