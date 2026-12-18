# 2.1 行列式

> 基础篇 · 线性代数｜原书「第1章 行列式」｜共 10 题（选择题 6 · 填空题 4）

## 习题精选

**01.**（选择题）设 $a,b,c$ 是方程 $x^3-2x+4=0$ 的三个根，则行列式 $\begin{vmatrix} a & b & c \\ b & c & a \\ c & a & b \end{vmatrix}$ 的值等于（　）.

(A) 1  
(B) 0  
(C) $-1$  
(D) $-2$

**答案**：(B)

**解析**：方法一　由 $a,b,c$ 是方程 $x^3-2x+4=0$ 的三个根，有  
$$x^3-2x+4=(x-a)(x-b)(x-c)=x^3-(a+b+c)x^2+(bc+ac+ab)x-abc=0,$$  
从而 $a+b+c=0$，于是  
$$\begin{vmatrix}a&b&c\\b&c&a\\c&a&b\end{vmatrix}=\begin{vmatrix}a+b+c&a+b+c&a+b+c\\b&c&a\\c&a&b\end{vmatrix}=(a+b+c)\begin{vmatrix}1&1&1\\b&c&a\\c&a&b\end{vmatrix}=0.$$  
方法二　方程为 $x^3-2x+4=(x+2)(x^2-2x+2)=0$. 因 $a,b,c$ 是方程 $x^3-2x+4=0$ 的三个根，不妨设 $a=-2$，则 $b,c$ 应满足 $x^2-2x+2=0$，由二次方程根与方程系数的关系，得 $b+c=-(-2)=2$，因此有 $a+b+c=0$. 于是  
$$\begin{vmatrix}a&b&c\\b&c&a\\c&a&b\end{vmatrix}=\begin{vmatrix}a+b+c&a+b+c&a+b+c\\b&c&a\\c&a&b\end{vmatrix}=(a+b+c)\begin{vmatrix}1&1&1\\b&c&a\\c&a&b\end{vmatrix}=0.$$

---

**02.**（选择题）行列式 $\begin{vmatrix} x & 1 & 0 & 1 \\ 0 & 1 & x & 1 \\ 1 & x & 1 & 0 \\ 1 & 0 & 1 & x \end{vmatrix}$ 展开式中的常数项为（　）.

(A) 4  
(B) 2  
(C) 1  
(D) 0

**答案**：(D)

**解析**：方法一  
$$\begin{vmatrix}x&1&0&1\\0&1&x&1\\1&x&1&0\\1&0&1&x\end{vmatrix}=\begin{vmatrix}x&1&0&1\\0&1&x&1\\0&x&0&-x\\1&0&1&x\end{vmatrix}\xlongequal{\text{按第 }1\text{ 列展开}}x\begin{vmatrix}* & * & *\\* & * & *\\* & * & *\end{vmatrix}-\begin{vmatrix}1&0&1\\1&x&1\\x&0&-x\end{vmatrix},$$  
上式中，  
$$x\begin{vmatrix}* & * & *\\* & * & *\\* & * & *\end{vmatrix}$$  
展开后每一项均含 $x$，且  
$$\begin{vmatrix}1&0&1\\1&x&1\\x&0&-x\end{vmatrix}=x\begin{vmatrix}1&0&1\\1&x&1\\1&0&-1\end{vmatrix}$$  
展开后每一项也含 $x$，因此  
$$\begin{vmatrix}x&1&0&1\\0&1&x&1\\1&x&1&0\\1&0&1&x\end{vmatrix}$$  
的常数项是 $0$.  
方法二　此行列式展开后为关于 $x$ 的多项式，其常数项对应于取 $x=0$ 时多项式的值，因此  
$$\begin{vmatrix}x&1&0&1\\0&1&x&1\\1&x&1&0\\1&0&1&x\end{vmatrix}$$  
的常数项是它取 $x=0$ 时的值，即  
$$\begin{vmatrix}0&1&0&1\\0&1&0&1\\1&0&1&0\\1&0&1&0\end{vmatrix},$$  
此行列式的第一行与第二行相同，故其值为 $0$.

---

**03.**（选择题）多项式 $f(x)=\begin{vmatrix} x & -1 & 2x & -x \\ 2 & x & 2 & 1 \\ 2 & 0 & -x & -1 \\ -1 & 2 & 1 & x \end{vmatrix}$ 的常数项为（　）.

(A) 2  
(B) 4  
(C) 6  
(D) 8

**答案**：(C)

**解析**：要求多项式的常数项，只需令 $x=0$ 求行列式的值即可，故  
$$f(0)=\begin{vmatrix}0&-1&0&0\\2&0&2&1\\2&0&0&-1\\-1&2&1&0\end{vmatrix}=\begin{vmatrix}2&2&1\\2&0&-1\\-1&1&0\end{vmatrix}=6.$$

---

**04.**（选择题）不恒为零的函数 $f(x)=\begin{vmatrix} a_1+x & b_1+x & c_1+x \\ a_2+x & b_2+x & c_2+x \\ a_3+x & b_3+x & c_3+x \end{vmatrix}$（　）.

(A) 没有零点  
(B) 至多有 1 个零点  
(C) 恰有 2 个零点  
(D) 恰有 3 个零点

**答案**：(B)

**解析**：在  
$$f(x)=\begin{vmatrix}a_1+x&b_1+x&c_1+x\\a_2+x&b_2+x&c_2+x\\a_3+x&b_3+x&c_3+x\end{vmatrix}$$  
中，将第 1 列乘 $-1$ 分别加到第 2, 3 列上得  
$$f(x)=\begin{vmatrix}a_1+x&b_1+x&c_1+x\\a_2+x&b_2+x&c_2+x\\a_3+x&b_3+x&c_3+x\end{vmatrix}=\begin{vmatrix}a_1+x&b_1-a_1&c_1-a_1\\a_2+x&b_2-a_2&c_2-a_2\\a_3+x&b_3-a_3&c_3-a_3\end{vmatrix}$$  
$$=\begin{vmatrix}a_1&b_1-a_1&c_1-a_1\\a_2&b_2-a_2&c_2-a_2\\a_3&b_3-a_3&c_3-a_3\end{vmatrix}+x\begin{vmatrix}1&b_1-a_1&c_1-a_1\\1&b_2-a_2&c_2-a_2\\1&b_3-a_3&c_3-a_3\end{vmatrix}.$$  
当  
$$\begin{vmatrix}1&b_1-a_1&c_1-a_1\\1&b_2-a_2&c_2-a_2\\1&b_3-a_3&c_3-a_3\end{vmatrix}=0$$  
时，$f(x)$ 是常数，它没有零点；  
当  
$$\begin{vmatrix}1&b_1-a_1&c_1-a_1\\1&b_2-a_2&c_2-a_2\\1&b_3-a_3&c_3-a_3\end{vmatrix}\neq 0$$  
时，$f(x)$ 是 $x$ 的一次多项式，它只有一个零点.

---

**05.**（选择题）若 $f(x)=\begin{vmatrix} 3x+1 & x+11 & x-2 \\ x+1 & x+4 & -1 \\ x & 7 & x-1 \end{vmatrix}$，则 $f(x)$ 的拐点为（　）.

(A) $(1,7)$  
(B) $(-1,-1)$  
(C) $(0,0)$  
(D) $(-2,-2)$

**答案**：(B)

**解析**：

$$f(x)\xlongequal{r_3-r_2-r_1}\begin{vmatrix}x&0&0\\x+1&x+4&-1\\x&7&x-1\end{vmatrix}=x\begin{vmatrix}x+4&-1\\7&x-1\end{vmatrix}$$  
$$=x(x^2+3x+3)=x^3+3x^2+3x,$$  
$$f'(x)=3x^2+6x+3=3(x+1)^2.$$  
又 $f''(x)=6x+6$，$f''(-1)=0$，$f'''(x)=6\neq 0$. 所以 $f(x)$ 的拐点为 $(-1,-1)$.

---

**06.**（选择题）设 $D=\begin{vmatrix} 1 & -3 & 1 & -2 \\ 2 & -5 & -2 & -2 \\ 0 & -4 & 5 & 1 \\ -3 & 9 & -6 & 7 \end{vmatrix}$，$M_{3j}$ 表示 $D$ 中第 3 行第 $j$ 列元素的余子式（$j=1,2,3,4$），则 $M_{31}+3M_{32}-2M_{33}+2M_{34}=$（　）.

(A) 0  
(B) 1  
(C) $-2$  
(D) $-3$

**答案**：(D)

**解析**：记 $A_{3j}$ 表示 $D$ 中第 3 行第 $j$ 列元素的代数余子式，则 $A_{3j}=(-1)^{3+j}M_{3j}\,(j=1,2,3,4)$. 对 $D$ 的第 1 行元素利用代数余子式的性质，得  
$$A_{31}-3A_{32}+A_{33}-2A_{34}=0,$$  
即  
$$M_{31}+3M_{32}+M_{33}+2M_{34}=0,$$  
所以  
$$M_{31}+3M_{32}-2M_{33}+2M_{34}=-3M_{33}=-3\begin{vmatrix}1&-3&-2\\2&-5&-2\\-3&9&7\end{vmatrix}=-3.$$

---

**07.**（填空题）$\begin{vmatrix} 2 & 1 & 0 & -1 \\ -1 & 2 & -5 & 3 \\ 3 & 0 & a & b \\ 1 & -3 & 5 & 0 \end{vmatrix}-\begin{vmatrix} 2 & 1 & 0 & -1 \\ -1 & 2 & -5 & 3 \\ 3 & 0 & a & b \\ 1 & -1 & 1 & 0 \end{vmatrix}=\underline{\quad\quad}.$

**答案**：10(a-3)

**解析**：

$$\begin{vmatrix}2&1&0&-1\\-1&2&-5&3\\3&0&a&b\\1&-3&5&0\end{vmatrix}-\begin{vmatrix}2&1&0&-1\\-1&2&-5&3\\3&0&a&b\\1&-1&1&0\end{vmatrix}=\begin{vmatrix}2&1&0&-1\\-1&2&-5&3\\3&0&a&b\\0&-2&4&0\end{vmatrix}$$  
$$=\begin{vmatrix}0&0&0&-1\\5&5&-5&3\\3+2b&b&a&b\\0&-2&4&0\end{vmatrix}=(-1)\cdot(-1)^{1+4}\begin{vmatrix}5&5&-5\\3+2b&b&a\\0&-2&4\end{vmatrix}$$  
$$=5\begin{vmatrix}1&1&-1\\3+2b&b&a\\0&-2&4\end{vmatrix}=5\begin{vmatrix}1&1&1\\3+2b&b&a+2b\\0&-2&0\end{vmatrix}$$  
$$=10(a-3).$$

---

**08.**（填空题）设行列式 $D=\begin{vmatrix} 2 & 0 & -1 & 1 \\ 3 & 1 & 0 & 1 \\ 4 & 1 & 1 & 0 \\ 5 & -1 & 0 & a \end{vmatrix}$，$A_{ij}$ 表示元素 $a_{ij}$（$i,j=1,2,3,4$）的代数余子式. 若 $A_{11}-A_{21}+A_{41}=4$，则 $a=\underline{\quad\quad}$.

**答案**：1

**解析**：由行列式的展开定理，得  
$$A_{11}-A_{21}+A_{41}=\begin{vmatrix}1&0&-1&1\\-1&1&0&1\\0&1&1&0\\1&-1&0&a\end{vmatrix}=\begin{vmatrix}1&0&-1&1\\0&1&-1&2\\0&1&1&0\\0&-1&1&a-1\end{vmatrix}$$  
$$=\begin{vmatrix}1&-1&2\\1&1&0\\-1&1&a-1\end{vmatrix}=2a+2,$$  
又 $A_{11}-A_{21}+A_{41}=4$，故 $a=1$.  
【注】本题也可以直接用代数余子式的定义进行计算. 注意行列式 $\begin{vmatrix}1&0&-1&1\\-1&1&0&1\\0&1&1&0\\1&-1&0&a\end{vmatrix}$ 与行列式 $\begin{vmatrix}2&0&-1&1\\3&1&0&1\\4&1&1&0\\5&-1&0&a\end{vmatrix}$ 第 1 列元素的代数余子式相同.

---

**09.**（填空题）设 $x\neq 0$，则 $D_4=\begin{vmatrix} x & x & 0 & 0 \\ 1 & 1+2x & 2x & 0 \\ 0 & 2 & 2+3x & 3x \\ 0 & 0 & 3 & 3+4x \end{vmatrix}=\underline{\quad\quad}$.

**答案**：$24x^4$

**解析**：方法一　利用行列式性质，则  
$$D_4=x\begin{vmatrix}1&1&0&0\\1&1+2x&2x&0\\0&2&2+3x&3x\\0&0&3&3+4x\end{vmatrix}=x\begin{vmatrix}1&1&0&0\\0&2x&2x&0\\0&2&2+3x&3x\\0&0&3&3+4x\end{vmatrix}$$  
$$=x\cdot 2x\begin{vmatrix}1&1&0&0\\0&1&1&0\\0&2&2+3x&3x\\0&0&3&3+4x\end{vmatrix}=x\cdot 2x\begin{vmatrix}1&1&0&0\\0&1&1&0\\0&0&3x&3x\\0&0&3&3+4x\end{vmatrix}$$  
$$=x\cdot 2x\cdot 3x\begin{vmatrix}1&1&0&0\\0&1&1&0\\0&0&1&1\\0&0&0&4x\end{vmatrix}=x\cdot 2x\cdot 3x\cdot 4x=24x^4.$$  
方法二  
$$D_4=(3+4x)D_3-9xD_2=(3+4x)\left[(2+3x)D_2-4xD_1\right]-9xD_2.$$  
又 $D_1=x$，$D_2=\begin{vmatrix}x&x\\1&1+2x\end{vmatrix}=2x^2$，故  
$$D_4=(3+4x)\left[(2+3x)\cdot 2x^2-4x^2\right]-9x\cdot 2x^2=(3+4x)\cdot 6x^3-18x^3=24x^4.$$  
【注】① $D_n=\begin{vmatrix}a_1&b_1&&&\\c_2&a_2&b_2&&\\&c_3&a_3&b_3&\\&&\ddots&\ddots&\ddots\\&&&c_{n-1}&a_{n-1}&b_{n-1}\\&&&&c_n&a_n\end{vmatrix}=a_nD_{n-1}-b_{n-1}c_nD_{n-2}$，  
这可以作为递推的开端，往下就方便多了.  
② 注意 $D_n$ 元素分布规律为“左上至右下”阶数增加，即 $D_1=a_1$，$D_2=\begin{vmatrix}a_1&b_1\\c_2&a_2\end{vmatrix}$，$D_3=\begin{vmatrix}a_1&b_1&0\\c_2&a_2&b_2\\0&c_3&a_3\end{vmatrix}$，……，别弄反了.

---

**10.**（填空题）设 $\boldsymbol{A}$ 是 3 阶矩阵，$\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3$ 是 3 维线性无关列向量，且满足 $\boldsymbol{A}\boldsymbol{\alpha}_1=\boldsymbol{\alpha}_1+2\boldsymbol{\alpha}_2+\boldsymbol{\alpha}_3$，$\boldsymbol{A}\boldsymbol{\alpha}_2=2\boldsymbol{\alpha}_1+\boldsymbol{\alpha}_2+\boldsymbol{\alpha}_3$，$\boldsymbol{A}\boldsymbol{\alpha}_3=\boldsymbol{\alpha}_1+\boldsymbol{\alpha}_2+2\boldsymbol{\alpha}_3$，则 $|\boldsymbol{A}|=\underline{\quad\quad}$.

**答案**：-4

**解析**：由题设条件 $A\alpha_1=\alpha_1+2\alpha_2+\alpha_3$，$A\alpha_2=2\alpha_1+\alpha_2+\alpha_3$，$A\alpha_3=\alpha_1+\alpha_2+2\alpha_3$，故  
$$A[\alpha_1,\alpha_2,\alpha_3]=[\alpha_1+2\alpha_2+\alpha_3,\,2\alpha_1+\alpha_2+\alpha_3,\,\alpha_1+\alpha_2+2\alpha_3]=[\alpha_1,\alpha_2,\alpha_3]\begin{bmatrix}1&2&1\\2&1&1\\1&1&2\end{bmatrix}.$$  
方法一　两边取行列式，得  
$$\left|A[\alpha_1,\alpha_2,\alpha_3]\right|=\left|A\right|\left|[\alpha_1,\alpha_2,\alpha_3]\right|=\left|[\alpha_1,\alpha_2,\alpha_3]\begin{bmatrix}1&2&1\\2&1&1\\1&1&2\end{bmatrix}\right|=\left|[\alpha_1,\alpha_2,\alpha_3]\right|\begin{vmatrix}1&2&1\\2&1&1\\1&1&2\end{vmatrix},$$  
因为 $\alpha_1,\alpha_2,\alpha_3$ 线性无关，所以 $\left|[\alpha_1,\alpha_2,\alpha_3]\right|\neq 0$，可得  
$$\left|A\right|=\begin{vmatrix}1&2&1\\2&1&1\\1&1&2\end{vmatrix}=-4.$$  
方法二　因为 $\alpha_1,\alpha_2,\alpha_3$ 线性无关，记 $P=[\alpha_1,\alpha_2,\alpha_3]$，则 $P$ 是可逆矩阵，从而可得  
$$AP=P\begin{bmatrix}1&2&1\\2&1&1\\1&1&2\end{bmatrix},\text{ 即 }P^{-1}AP=\begin{bmatrix}1&2&1\\2&1&1\\1&1&2\end{bmatrix},$$  
又因为相似矩阵有相同的行列式，所以  
$$\left|A\right|=\begin{vmatrix}1&2&1\\2&1&1\\1&1&2\end{vmatrix}=-4.$$

---
