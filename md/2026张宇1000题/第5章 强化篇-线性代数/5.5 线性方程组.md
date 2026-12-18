# 5.5 线性方程组

> 强化篇 · 线性代数｜原书「第5章 线性方程组」｜共 10 题（选择题 6 · 解答题 4）

## 习题精选

**01.**（选择题）设 4 阶矩阵 $A = [a_{ij}]$ 不可逆，且元素 $a_{12}$ 的代数余子式 $A_{12} \neq 0$，若矩阵 $A$ 的列向量组为 $\alpha_1, \alpha_2, \alpha_3, \alpha_4$，$k_1, k_2, k_3$ 为任意常数，则方程组 $A^* x = 0$ 的通解为（　　）.

(A) $k_1 \alpha_1 + k_2 \alpha_2 + k_3 \alpha_3$  
(B) $k_1 \alpha_1 + k_2 \alpha_2 + k_3 \alpha_4$  
(C) $k_1 \alpha_1 + k_2 \alpha_3 + k_3 \alpha_4$  
(D) $k_1 \alpha_2 + k_2 \alpha_3 + k_3 \alpha_4$

**答案**：(C)

**解析**：由于矩阵 $A$ 不可逆，$A_{12}\neq 0$，因此矩阵 $A$ 的秩为 3，故 $A^*$ 的秩为 1，则 $A^*x=0$ 的通解由 3 个线性无关的解向量构成. 又 $A^*A=|A|E=O$，于是  
$$A^*[\alpha_1,\alpha_2,\alpha_3,\alpha_4]=[A^*\alpha_1,A^*\alpha_2,A^*\alpha_3,A^*\alpha_4]=[0,0,0,0],$$  
即 $\alpha_i\ (i=1,2,3,4)$ 为方程组 $A^*x=0$ 的解. 由 $A_{12}\neq 0$ 知，向量组 $\alpha_1,\alpha_3,\alpha_4$ 线性无关，所以方程组 $A^*x=0$ 的通解为 $k_1\alpha_1+k_2\alpha_3+k_3\alpha_4$，应选 (C).  
【注】注意 $A_{12}\neq 0$，表明 4 阶矩阵 $A$ 中有 3 阶非零子式，同时要注意如果矩阵有 $r$ 阶非零子式，则这 $r$ 阶子式所在的列向量组与行向量组均线性无关.

---

**02.**（选择题）设 $A$ 为 $m$ 阶正定矩阵，$B$ 为 $m \times n$ 实矩阵，$C = B^{\mathrm{T}} A B$，则 $C$ 与 $n$ 阶单位矩阵 $E$ 合同的充分必要条件为（　　）.

(A) 齐次线性方程组 $Bx = 0$ 只有零解  
(B) 齐次线性方程组 $B^{\mathrm{T}} x = 0$ 有非零解  
(C) 齐次线性方程组 $B B^{\mathrm{T}} x = 0$ 只有零解  
(D) 齐次线性方程组 $B^{\mathrm{T}} B x = 0$ 有非零解

**答案**：(A)

**解析**：若 $C$ 与单位矩阵 $E$ 合同，则二次型 $f=x^{\mathrm{T}}Cx$ 正定，从而对任意 $n$ 维非零列向量 $\alpha$，有 $(B\alpha)^{\mathrm{T}}A(B\alpha)=\alpha^{\mathrm{T}}(B^{\mathrm{T}}AB)\alpha=\alpha^{\mathrm{T}}C\alpha>0$，从而 $B\alpha\neq 0$，即 $n$ 元齐次线性方程组 $Bx=0$ 只有零解. 反之，若 $n$ 元齐次线性方程组 $Bx=0$ 只有零解，则对任意 $n$ 维非零列向量 $\alpha$，有 $B\alpha\neq 0$. 又因为 $A$ 是 $m$ 阶正定矩阵，所以 $\alpha^{\mathrm{T}}C\alpha=\alpha^{\mathrm{T}}(B^{\mathrm{T}}AB)\alpha=(B\alpha)^{\mathrm{T}}A(B\alpha)>0$，即二次型 $f=x^{\mathrm{T}}Cx$ 正定，故 $C$ 与单位矩阵 $E$ 合同. 因此，$C$ 与 $n$ 阶单位矩阵 $E$ 合同的充分必要条件为齐次线性方程组 $Bx=0$ 只有零解. 应选 (A).

---

**03.**（选择题）设方程组 $\begin{cases} x_1 + a x_2 - 2x_3 = 0, \\ x_1 + 2x_2 + x_3 = 1, \\ 2x_1 + 3x_2 + (a+2)x_3 = 3 \end{cases}$ 的系数矩阵为 $A$，自由项为 $b$，若 $Ax = b$ 无解，$A^{\mathrm{T}} A x = A^{\mathrm{T}} b$ 有解，则 $a = ($　　$)$.

(A) $-1$  
(B) $1$  
(C) $-3$  
(D) $3$

**答案**：(A)

**解析**：

$$[A\mid b]=\left[\begin{array}{ccc|c}1 & a & -2 & 0\\1 & 2 & 1 & 1\\2 & 3 & a+2 & 3\end{array}\right]\to\left[\begin{array}{ccc|c}1 & 2 & 1 & 1\\0 & -1 & a & 1\\0 & 0 & (a-3)(a+1) & a-3\end{array}\right],$$  
由于 $Ax=b$ 无解，故 $r(A)+1=r([A\mid b])$，因此 $a=-1$.  
又因为 $A^{\mathrm{T}}Ax=A^{\mathrm{T}}b$ 必有解，所以不必再运算.  
【注】若考生去求解 $A^{\mathrm{T}}Ax=A^{\mathrm{T}}b$，在讨论时发现此方程组必有解，会耗费大量时间.

---

**04.**（解答题）已知 $A, B$ 均是 $2 \times 4$ 矩阵，$Ax = 0$ 的基础解系是 $\alpha_1 = [1, 1, 2, 1]^{\mathrm{T}}, \alpha_2 = [0, -3, 1, 0]^{\mathrm{T}}$，$Bx = 0$ 的基础解系是 $\beta_1 = [1, 3, 0, 2]^{\mathrm{T}}, \beta_2 = [1, 2, -1, a]^{\mathrm{T}}$.
（1）求矩阵 $A$；
（2）如果 $Ax = 0$ 和 $Bx = 0$ 有非零公共解，求 $a$ 的值及所有非零公共解.

**解析**：(1) 记 $C=[\alpha_1,\alpha_2]$，则有 $AC=A[\alpha_1,\alpha_2]=O$，得 $C^{\mathrm{T}}A^{\mathrm{T}}=O$，即 $A^{\mathrm{T}}$ 的列向量（即 $A$ 的行向量）是 $C^{\mathrm{T}}x=0$ 的解向量. 由  
$$C^{\mathrm{T}}=\begin{bmatrix}1 & 1 & 2 & 1\\0 & -3 & 1 & 0\end{bmatrix},$$  
解得 $C^{\mathrm{T}}x=0$ 的基础解系为 $\xi_1=[1,0,0,-1]^{\mathrm{T}}$，$\xi_2=[-7,1,3,0]^{\mathrm{T}}$.  
故  
$$A=\begin{bmatrix}k_1\xi_1^{\mathrm{T}}+k_2\xi_2^{\mathrm{T}}\\l_1\xi_1^{\mathrm{T}}+l_2\xi_2^{\mathrm{T}}\end{bmatrix},k_1l_2\neq k_2l_1.$$  
(2) 若 $Ax=0$ 和 $Bx=0$ 有非零公共解，则非零公共解既可由 $\alpha_1,\alpha_2$ 线性表示，也可由 $\beta_1,\beta_2$ 线性表示，设非零公共解为  
$$\eta=x_1\alpha_1+x_2\alpha_2=x_3\beta_1+x_4\beta_2,$$  
于是  
$$x_1\alpha_1+x_2\alpha_2-x_3\beta_1-x_4\beta_2=0.\qquad (*)$$  
对 $[\alpha_1,\alpha_2,-\beta_1,-\beta_2]$ 作初等行变换，  
$$[\alpha_1,\alpha_2,-\beta_1,-\beta_2]=\begin{bmatrix}1 & 0 & -1 & -1\\1 & -3 & -3 & -2\\2 & 1 & 0 & 1\\1 & 0 & -2 & -a\end{bmatrix}\to\begin{bmatrix}1 & 0 & -1 & -1\\0 & -3 & -2 & -1\\0 & 1 & 2 & 3\\0 & 0 & -1 & -a+1\end{bmatrix}$$  
$$\to\begin{bmatrix}1 & 0 & -1 & -1\\0 & 1 & 2 & 3\\0 & 0 & 4 & 8\\0 & 0 & -1 & -a+1\end{bmatrix}\to\begin{bmatrix}1 & 0 & -1 & -1\\0 & 1 & 2 & 3\\0 & 0 & 1 & 2\\0 & 0 & 0 & -a+3\end{bmatrix}\to\begin{bmatrix}1 & 0 & 0 & 1\\0 & 1 & 0 & -1\\0 & 0 & 1 & 2\\0 & 0 & 0 & -a+3\end{bmatrix}.$$  
当 $a=3$ 时，方程组 $(*)$ 有非零解 $k[-1,1,-2,1]^{\mathrm{T}}$（$k$ 是任意非零常数），此时 $Ax=0$ 和 $Bx=0$ 的非零公共解为  
$$\eta=k(-\alpha_1+\alpha_2)=k[-1,-4,-1,-1]^{\mathrm{T}}=k_1[1,4,1,1]^{\mathrm{T}},$$  
其中 $k_1$ 是任意非零常数.  
或  
$$\eta=k(-2\beta_1+\beta_2)=k_2[1,4,1,1]^{\mathrm{T}},$$  
其中 $k_2$ 是任意非零常数.

---

**05.**（选择题）设 $A, B, C$ 为 $n$ 阶矩阵，则下列说法中，正确的是（　　）.

(A) $\begin{bmatrix} O & AB \\ BC & B \end{bmatrix} x = 0$ 只有零解  
(B) $\begin{bmatrix} AB & B \\ CAB & O \end{bmatrix} x = 0$ 只有零解  
(C) $\begin{bmatrix} O & AB \\ BC & B \end{bmatrix} x = 0$ 与 $\begin{bmatrix} ABC & O \\ O & B \end{bmatrix} x = 0$ 同解  
(D) $\begin{bmatrix} AB & B \\ CAB & O \end{bmatrix} x = 0$ 与 $\begin{bmatrix} O & CB \\ AB & B \end{bmatrix} x = 0$ 同解

**答案**：(D)

**解析**：选项 (A)，$\left|\begin{array}{cc}O & AB\\BC & B\end{array}\right|=(-1)^{n\times n}|B|^2|A||C|$，无法判断该行列式是否等于零，当行列式不等于零时方程组才只有零解.  
选项 (B)，$\left|\begin{array}{cc}AB & B\\CAB & O\end{array}\right|=(-1)^{n\times n}|B|^2|C||A|$，也无法判断该行列式是否等于零.  
选项 (C)，$$\left[\begin{array}{cc}O & AB\\BC & B\end{array}\right]\to\left[\begin{array}{cc}-ABC & O\\BC & B\end{array}\right]\to\left[\begin{array}{cc}-ABC & O\\O & B\end{array}\right],$$  
且 $r\left(\left[\begin{array}{cc}-ABC & O\\O & B\end{array}\right]\right)=r\left(\left[\begin{array}{cc}ABC & O\\O & B\end{array}\right]\right)$.  
$$\left[\begin{array}{cc}O & AB\\BC & B\\ABC & O\\O & B\end{array}\right]\to\left[\begin{array}{cc}O & O\\BC & O\\ABC & O\\O & B\end{array}\right]\to\left[\begin{array}{cc}O & O\\BC & O\\O & O\\O & B\end{array}\right],$$  
由于  
$$r\left(\left[\begin{array}{cc}O & AB\\BC & B\\ABC & O\\O & B\end{array}\right]\right)=r\left(\left[\begin{array}{cc}BC & O\\O & B\end{array}\right]\right)\geqslant r\left(\left[\begin{array}{cc}ABC & O\\O & B\end{array}\right]\right),$$  
因此三秩不一定相等，所以推不出两方程组同解.  
选项 (D)，$$\left[\begin{array}{cc}AB & B\\CAB & O\end{array}\right]\to\left[\begin{array}{cc}AB & B\\O & -CB\end{array}\right]\to\left[\begin{array}{cc}O & CB\\AB & B\end{array}\right],$$  
可知两个矩阵行向量组等价，故两方程组同解.

---

**06.**（选择题）如图所示有三张平面，其中有两张平面平行，第三张平面与它们相交，其方程 $a_{i1}x + a_{i2}y + a_{i3}z = d_i \ (i = 1, 2, 3)$ 组成的方程组的系数矩阵与增广矩阵分别为 $A$ 和 $\overline{A}$，则（　　）.【图】三张平面的位置关系：两张平行的平面与第三张平面均相交，交线为两条平行直线

(A) $r(A) = 2, r(\overline{A}) = 3$  
(B) $r(A) = 2, r(\overline{A}) = 2$  
(C) $r(A) = 1, r(\overline{A}) = 2$  
(D) $r(A) = 1, r(\overline{A}) = 1$

**答案**：(A)

**解析**：由于三张平面没有公共交点，因此相应的方程组无解，故方程组系数矩阵与增广矩阵的秩不相等，选项 (B) 与 (D) 不正确. 又图中有两张平面不平行，从而系数矩阵的秩大于 1，应选 (A).  
【注】设线性方程组  
$$\begin{cases}a_1x+b_1y+c_1z=d_1,\\a_2x+b_2y+c_2z=d_2,\\a_3x+b_3y+c_3z=d_3,\end{cases}$$  
记  
$$A=\begin{bmatrix}a_1 & b_1 & c_1\\a_2 & b_2 & c_2\\a_3 & b_3 & c_3\end{bmatrix},\overline{A}=\left[\begin{array}{ccc|c}a_1 & b_1 & c_1 & d_1\\a_2 & b_2 & c_2 & d_2\\a_3 & b_3 & c_3 & d_3\end{array}\right],$$  
且 $\pi_i$ 表示第 $i$ 张平面：$a_ix+b_iy+c_iz=d_i$，$\boldsymbol{\alpha}_i$ 表示第 $i$ 平面的法向量 $[a_i,b_i,c_i]$，即 $A$ 的行向量，$\boldsymbol{\beta}_i$ 表示 $[a_i,b_i,c_i,d_i]$，即 $\overline{A}$ 的行向量，$i=1,2,3$. 于是可按不同情形列表如下.  
表 1 方程组有解的情形：  
① 【图】三张平面相交于一点的空间示意图｜三张平面相交于一点｜$r(A)=r(\overline{A})=3$；  
② 【图】三张平面同交于一条直线的空间示意图｜三张平面相交于一条直线｜$r(A)=r(\overline{A})=2$，且 $\boldsymbol{\beta}_1,\boldsymbol{\beta}_2,\boldsymbol{\beta}_3$ 中任意两个向量都线性无关；  
③ 【图】两张平面重合、第三张平面与它们相交的空间示意图｜两张平面重合，第三张平面与它们相交｜$r(A)=r(\overline{A})=2$，且 $\boldsymbol{\beta}_1,\boldsymbol{\beta}_2,\boldsymbol{\beta}_3$ 中有两个向量线性相关；  
④ 【图】三张平面重合为同一平面的示意图｜三张平面重合｜$r(A)=r(\overline{A})=1$.  
表 2 方程组无解的情形：  
① 【图】三张平面两两相交且三条交线相互平行的空间示意图｜三张平面两两相交，且交线相互平行｜$r(A)=2,r(\overline{A})=3$，且 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3$ 中任意两个向量都线性无关；  
②（续表）【图】两张平面平行、第三张平面与它们相交的空间示意图｜两张平面平行，第三张平面与它们相交｜$r(A)=2,r(\overline{A})=3$，且 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3$ 中有两个向量线性相关；  
③（续表）【图】三张相互平行的平面（互不重合）示意图｜三张平面相互平行但不重合｜$r(A)=1,r(\overline{A})=2$，且 $\boldsymbol{\beta}_1,\boldsymbol{\beta}_2,\boldsymbol{\beta}_3$ 中任意两个向量都线性无关；  
④（续表）【图】两张平面重合、第三张平面与它们平行但不重合的示意图｜两张平面重合，第三张平面与它们平行但不重合｜$r(A)=1,r(\overline{A})=2$，且 $\boldsymbol{\beta}_1,\boldsymbol{\beta}_2,\boldsymbol{\beta}_3$ 中有两个向量线性相关.

---

**07.**（选择题）设 $\alpha_i = [a_i, b_i, c_i]^{\mathrm{T}} \ (i = 1, 2, 3)$ 均为非零列向量，且直线 $\dfrac{x - a_1}{a_2} = \dfrac{y - b_1}{b_2} = \dfrac{z - c_1}{c_2}$ 过点 $(a_3, b_3, c_3)$，则可能是三个平面 $\pi_i: \boldsymbol{\alpha}_i^{\mathrm{T}} \begin{bmatrix} x \\ y \\ z \end{bmatrix} = 1 \ (i = 1, 2, 3)$ 的位置关系的所有序号是（　　）.【图】①三张平面两两相交于一条公共直线；②三张平面中两张平行、第三张与它们相交；③三张平面两两相交且交于一点；④三张平面中有两张重合/平行类关系

(A) ①③  
(B) ②③  
(C) ②④  
(D) ①③④

**答案**：(B)

**解析**：由于直线 $\frac{x-a_1}{a_2}=\frac{y-b_1}{b_2}=\frac{z-c_1}{c_2}$ 过点 $(a_3,b_3,c_3)$，故设  
$$\frac{a_3-a_1}{a_2}=\frac{b_3-b_1}{b_2}=\frac{c_3-c_1}{c_2}=k,k\neq 0,$$  
则  
$$a_3-a_1=ka_2,b_3-b_1=kb_2,c_3-c_1=kc_2,k\neq 0.$$  
因为平面 $\pi_1:a_1x+b_1y+c_1z=1$，$\pi_2:a_2x+b_2y+c_2z=1$，$\pi_3:a_3x+b_3y+c_3z=1$，故  
$$\begin{bmatrix}a_1 & b_1 & c_1\\a_2 & b_2 & c_2\\a_3 & b_3 & c_3\end{bmatrix}\begin{bmatrix}x\\y\\z\end{bmatrix}=\begin{bmatrix}1\\1\\1\end{bmatrix},$$  
令  
$$\overline{A}=\left[\begin{array}{ccc|c}a_1 & b_1 & c_1 & 1\\a_2 & b_2 & c_2 & 1\\a_3 & b_3 & c_3 & 1\end{array}\right]\to\left[\begin{array}{ccc|c}a_1 & b_1 & c_1 & 1\\a_2 & b_2 & c_2 & 1\\ka_2 & kb_2 & kc_2 & 0\end{array}\right]\to\left[\begin{array}{ccc|c}a_1 & b_1 & c_1 & 1\\a_2 & b_2 & c_2 & 1\\0 & 0 & 0 & -k\end{array}\right].$$  
当 $a_1=a_2,b_1=b_2,c_1=c_2$ 时，$r(A)=1,r(\overline{A})=2$，且 $\overline{A}$ 中前两行成比例，则应有两平面重合，另一平面与它们平行. ② 正确.  
若 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3$ 均不相同，但对应成比例，此时 $r(A)=1,r(\overline{A})=2$，三平面平行，互不重合.  
上述条件不成立时，$r(A)=2,r(\overline{A})=3$，$\boldsymbol{\alpha}_i$ 中任意两个向量均线性无关，故三平面两两相交，且交线相互平行. ③ 正确.

---

**08.**（解答题）设 $\alpha_1 = \begin{bmatrix} 1 \\ 0 \\ 1 \end{bmatrix}, \alpha_2 = \begin{bmatrix} 1 \\ 1 \\ 2 \end{bmatrix}, \alpha_3 = \begin{bmatrix} 1 \\ 2 \\ a \end{bmatrix}, \beta_1 = \begin{bmatrix} -1 \\ 2 \\ 1 \end{bmatrix}, \beta_2 = \begin{bmatrix} 1 \\ 0 \\ b \end{bmatrix}, A = [\alpha_1, \alpha_2, \alpha_3], B = [\beta_1, \beta_2]$.
（1）$a, b$ 为何值时，$\beta_1, \beta_2$ 能同时由 $\alpha_1, \alpha_2, \alpha_3$ 线性表示？若能表示，写出其表示式；
（2）$a, b$ 为何值时，矩阵方程 $AX = B$ 有解？若有解，求出其全部解.

**解析**：(1) 若 $\beta_1,\beta_2$ 不能同时由 $\alpha_1,\alpha_2,\alpha_3$ 线性表示，则两个方程组 $\alpha_1x_1+\alpha_2x_2+\alpha_3x_3=\beta_i\ (i=1,2)$ 中，至少有一个方程组无解；若 $\beta_1,\beta_2$ 可同时由 $\alpha_1,\alpha_2,\alpha_3$ 线性表示，则两个方程组 $\alpha_1x_1+\alpha_2x_2+\alpha_3x_3=\beta_i\ (i=1,2)$ 都有解.  
(2) 矩阵方程 $AX=B$，将 $X,B$ 以列分块，设 $X=[\xi_1,\xi_2]$，$B=[\beta_1,\beta_2]$，即  
$$A[\xi_1,\xi_2]=[\beta_1,\beta_2]$$  
有解$\Leftrightarrow A\xi_1=\beta_1$ 有解且 $A\xi_2=\beta_2$ 有解.  
【解析】(1) 对增广矩阵 $[A\mid B]$ 作初等行变换，得  
$$\left[\begin{array}{ccc|cc}1 & 1 & 1 & -1 & 1\\0 & 1 & 2 & 2 & 0\\1 & 2 & a & 1 & b\end{array}\right]\to\left[\begin{array}{ccc|cc}1 & 1 & 1 & -1 & 1\\0 & 1 & 2 & 2 & 0\\0 & 1 & a-1 & 2 & b-1\end{array}\right]\to\left[\begin{array}{ccc|cc}1 & 1 & 1 & -1 & 1\\0 & 1 & 2 & 2 & 0\\0 & 0 & a-3 & 0 & b-1\end{array}\right].$$  
① 当 $a\neq 3,b$ 为任意常数时，$\beta_1,\beta_2$ 均可由 $\alpha_1,\alpha_2,\alpha_3$ 线性表示，且表示法唯一.  
$A\xi_1=\beta_1$ 的解为 $x_1=-3,x_2=2,x_3=0$，即 $\beta_1=-3\alpha_1+2\alpha_2$.  
$A\xi_2=\beta_2$ 的解为 $x_1=1+\frac{b-1}{a-3},x_2=\frac{-2(b-1)}{a-3},x_3=\frac{b-1}{a-3}$，即  
$$\beta_2=\left(1+\frac{b-1}{a-3}\right)\alpha_1-\frac{2(b-1)}{a-3}\alpha_2+\frac{b-1}{a-3}\alpha_3,$$  
其中 $a\neq 3,b$ 为任意常数.  
② 当 $a=3,b=1$ 时，有无穷多解. $\beta_1,\beta_2$ 均可由 $\alpha_1,\alpha_2,\alpha_3$ 线性表示且表示法无穷多.  
$A\xi_1=\beta_1$ 有解 $k_1[1,-2,1]^{\mathrm{T}}+[-3,2,0]^{\mathrm{T}}=[k_1-3,-2k_1+2,k_1]^{\mathrm{T}}$，即 $\beta_1=(k_1-3)\alpha_1-2(k_1-1)\alpha_2+k_1\alpha_3$，其中 $k_1$ 为任意常数.  
$A\xi_2=\beta_2$ 有解 $k_2[1,-2,1]^{\mathrm{T}}+[1,0,0]^{\mathrm{T}}=[k_2+1,-2k_2,k_2]^{\mathrm{T}}$，即 $\beta_2=(k_2+1)\alpha_1-2k_2\alpha_2+k_2\alpha_3$，其中 $k_2$ 为任意常数.  
(2) 由 (1) 知，当 $a\neq 3,b$ 为任意常数时，$AX=B$ 有唯一解，且  
$$X=\begin{bmatrix}-3 & 1+\dfrac{b-1}{a-3}\\[2mm]2 & \dfrac{-2(b-1)}{a-3}\\[2mm]0 & \dfrac{b-1}{a-3}\end{bmatrix}.$$  
当 $a=3,b=1$ 时，$AX=B$ 有无穷多解，且  
$$X=\begin{bmatrix}k_1-3 & k_2+1\\-2k_1+2 & -2k_2\\k_1 & k_2\end{bmatrix},$$  
其中 $k_1,k_2$ 为任意常数.

---

**09.**（解答题）设 $\alpha_1 = [1, -2, 1, 0, 0]^{\mathrm{T}}, \alpha_2 = [1, -2, 0, 1, 0]^{\mathrm{T}}, \alpha_3 = [0, 0, 1, -1, 0]^{\mathrm{T}}, \alpha_4 = [1, -2, 3, -2, 0]^{\mathrm{T}}$ 是线性方程组
$$\begin{cases} x_1 + x_2 + x_3 + x_4 + x_5 = 0, \\ 3x_1 + 2x_2 + x_3 + x_4 - 3x_5 = 0, \\ x_2 + 2x_3 + 2x_4 + 6x_5 = 0, \\ 5x_1 + 4x_2 + 3x_3 + 3x_4 - x_5 = 0 \end{cases} \quad (*)$$
的解向量，问 $\alpha_1, \alpha_2, \alpha_3, \alpha_4$ 是否构成方程组 $(*)$ 的基础解系，若能，说明理由，若不能，请增或减向量，使之成为基础解系.

**解析**：将方程组 $(*)$ 的系数矩阵作初等行变换化成阶梯形矩阵.  
$$A=\begin{bmatrix}1 & 1 & 1 & 1 & 1\\3 & 2 & 1 & 1 & -3\\0 & 1 & 2 & 2 & 6\\5 & 4 & 3 & 3 & -1\end{bmatrix}\to\begin{bmatrix}1 & 1 & 1 & 1 & 1\\0 & -1 & -2 & -2 & -6\\0 & 1 & 2 & 2 & 6\\0 & -1 & -2 & -2 & -6\end{bmatrix}\to\begin{bmatrix}1 & 1 & 1 & 1 & 1\\0 & -1 & -2 & -2 & -6\\0 & 0 & 0 & 0 & 0\\0 & 0 & 0 & 0 & 0\end{bmatrix},$$  
知 $r(A)=2$，方程组中未知量个数是 5，基础解系应由 $5-r(A)=3$ 个线性无关解向量组成. 将 $[\alpha_1,\alpha_2,\alpha_3,\alpha_4]$ 作初等行变换化为阶梯形矩阵.  
$$[\alpha_1,\alpha_2,\alpha_3,\alpha_4]=\begin{bmatrix}1 & 1 & 0 & 1\\-2 & -2 & 0 & -2\\1 & 0 & 1 & 3\\0 & 1 & -1 & -2\\0 & 0 & 0 & 0\end{bmatrix}\to\begin{bmatrix}1 & 1 & 0 & 1\\0 & 0 & 0 & 0\\0 & -1 & 1 & 2\\0 & 1 & -1 & -2\\0 & 0 & 0 & 0\end{bmatrix}$$  
$$\to\begin{bmatrix}1&1&0&1\\0&-1&1&2\\0&0&0&0\\0&0&0&0\\0&0&0&0\end{bmatrix},$$  
$r([\alpha_1,\alpha_2,\alpha_3,\alpha_4])=2$，其中 $\alpha_1,\alpha_2$（或 $\alpha_1,\alpha_3$，或 $\alpha_1,\alpha_4$）是极大线性无关组.  
故 $\alpha_1,\alpha_2,\alpha_3,\alpha_4$ 不构成方程组 $(\ast)$ 的基础解系，应去除与 $\alpha_1,\alpha_2$ 线性相关的解向量 $\alpha_3,\alpha_4$，增添一个与 $\alpha_1,\alpha_2$ 线性无关的解向量，因 $\alpha_1=[1,-2,1,0,0]^{\mathrm{T}}$，$\alpha_2=[1,-2,0,1,0]^{\mathrm{T}}$，故将 $Ax=0$ 的同解方程组  
$$\begin{cases}x_1+x_2+x_3+x_4+x_5=0,\\x_2+2x_3+2x_4+6x_5=0\end{cases}$$  
的自由未知量 $x_3,x_4,x_5$ 取成 $0,0,1$，代入方程组解得 $\beta=[5,-6,0,0,1]^{\mathrm{T}}$，则 $\alpha_1,\alpha_2,\beta$ 是 $Ax=0$ 的三个线性无关解向量且满足 $n-r(A)=3$，故 $\alpha_1,\alpha_2,\beta$ 为 $Ax=0$ 的基础解系.

---

**10.**（解答题）设 $A_{3 \times 3} = [\alpha_1, \alpha_2, \alpha_3]$，方程组 $Ax = \beta$ 有通解 $\xi + \eta = k[1, 2, -3]^{\mathrm{T}} + [2, -1, 1]^{\mathrm{T}}$，其中 $k$ 是任意常数，又设 $B = [\alpha_1 + \alpha_2 + \alpha_3 + \beta, \alpha_1, \alpha_2, \alpha_3]$，求方程组 $By = \beta$ 的通解.

**解析**：由题设条件知  
$$A\xi=[\alpha_1,\alpha_2,\alpha_3]\begin{bmatrix}1\\2\\-3\end{bmatrix}=\alpha_1+2\alpha_2-3\alpha_3=0,\qquad\text{①}$$  
$$A\eta=[\alpha_1,\alpha_2,\alpha_3]\begin{bmatrix}2\\-1\\1\end{bmatrix}=2\alpha_1-\alpha_2+\alpha_3=\beta,\qquad\text{②}$$  
及  
$$r(A)=r([A\mid\beta])=2.$$  
因 $\beta=2\alpha_1-\alpha_2+\alpha_3$，故 $r(B)=r([B\mid\beta])=2$，但 $B$ 是 $3\times4$ 矩阵，故方程组 $By=\beta$ 的通解形如 $k_1\xi_1^\ast+k_2\xi_2^\ast+\eta^\ast$.  
显然由 ① 可得  
$$[\alpha_1+\alpha_2+\alpha_3+\beta,\alpha_1,\alpha_2,\alpha_3]\begin{bmatrix}0\\1\\2\\-3\end{bmatrix}=0\text{，即}\xi_1^\ast=\begin{bmatrix}0\\1\\2\\-3\end{bmatrix}.$$  
由 ②，将 $\beta=2\alpha_1-\alpha_2+\alpha_3$ 代入 $B$，得  
$$[\alpha_1+\alpha_2+\alpha_3+\beta,\alpha_1,\alpha_2,\alpha_3]\xi_2^\ast=[3\alpha_1+2\alpha_3,\alpha_1,\alpha_2,\alpha_3]\begin{bmatrix}1\\-3\\0\\-2\end{bmatrix}=0,$$  
即 $\xi_2^\ast=\begin{bmatrix}1\\-3\\0\\-2\end{bmatrix}$.  
由 ②，$[\alpha_1+\alpha_2+\alpha_3+\beta,\alpha_1,\alpha_2,\alpha_3]\begin{bmatrix}0\\2\\-1\\1\end{bmatrix}=\beta$，取 $\eta^\ast=\begin{bmatrix}0\\2\\-1\\1\end{bmatrix}$.  
故方程组 $By=\beta$ 的通解为  
$$k_1\xi_1^\ast+k_2\xi_2^\ast+\eta^\ast=k_1\begin{bmatrix}0\\1\\2\\-3\end{bmatrix}+k_2\begin{bmatrix}1\\-3\\0\\-2\end{bmatrix}+\begin{bmatrix}0\\2\\-1\\1\end{bmatrix},$$  
其中 $k_1,k_2$ 是任意常数.

---
