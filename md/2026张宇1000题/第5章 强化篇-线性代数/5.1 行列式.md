# 5.1 行列式

> 强化篇 · 线性代数｜原书「第1章 行列式」｜共 8 题（选择题 2 · 填空题 2 · 解答题 4）

## 习题精选

**01.**（填空题）已知 $\boldsymbol{A},\boldsymbol{B}$ 均为 4 阶矩阵，$r(\boldsymbol{A}\boldsymbol{A}^{\mathrm{T}})=3$，$|\boldsymbol{A}\boldsymbol{B}|=\begin{vmatrix}2&a&0&-a\\-a&2&-5&b\\b&0&b&-2\\0&-2&4&0\end{vmatrix}$，且 $\begin{vmatrix}2&a&-a\\-a&2&b\\b&0&-2\end{vmatrix}=5$，则 $\begin{vmatrix}-a&-5&b\\2&0&-a\\b&b&-2\end{vmatrix}=\_\_\_\_\_\_.$

**答案**：10

**解析**：由 $r(AA^{\mathrm{T}})=3$，知 $|A|=0$，$|AB|=|A||B|=0$，即  
$$|AB|\xlongequal{\text{按第4行展开}}(-2)\begin{vmatrix}2&0&-a\\-a&-5&b\\b&b&-2\end{vmatrix}+(-4)\begin{vmatrix}2&a&-a\\-a&2&b\\b&0&-2\end{vmatrix}$$  
$$=(-2)\begin{vmatrix}2&0&-a\\-a&-5&b\\b&b&-2\end{vmatrix}+(-4)\times 5=0,$$  
得 $\begin{vmatrix}2&0&-a\\-a&-5&b\\b&b&-2\end{vmatrix}=-10$，于是 $\begin{vmatrix}-a&-5&b\\2&0&-a\\b&b&-2\end{vmatrix}=10$.

---

**02.**（解答题）计算 $n$ 阶行列式：
$$D_n=\begin{vmatrix}a_1+x_1&a_2&\cdots&a_n\\a_1&a_2+x_2&\cdots&a_n\\\vdots&\vdots&&\vdots\\a_1&a_2&\cdots&a_n+x_n\end{vmatrix},$$
其中 $x_i\neq 0,i=1,2,\cdots,n$.

**解析**：用加边法，  
$$D_n=\begin{vmatrix}a_1+x_1&a_2&\cdots&a_n\\a_1&a_2+x_2&\cdots&a_n\\\vdots&\vdots&&\vdots\\a_1&a_2&\cdots&a_n+x_n\end{vmatrix}=\begin{vmatrix}1&a_1&a_2&\cdots&a_n\\0&a_1+x_1&a_2&\cdots&a_n\\0&a_1&a_2+x_2&\cdots&a_n\\\vdots&\vdots&\vdots&&\vdots\\0&a_1&a_2&\cdots&a_n+x_n\end{vmatrix}$$  
$$\xlongequal[i=2,\cdots,n+1]{r_i-r_1}\begin{vmatrix}1&a_1&a_2&\cdots&a_n\\-1&x_1&0&\cdots&0\\-1&0&x_2&\cdots&0\\\vdots&\vdots&\vdots&&\vdots\\-1&0&0&\cdots&x_n\end{vmatrix}.$$  
因 $x_i\neq 0$（$i=1,2,\cdots,n$），故  
$$D_n\xlongequal{c_1+\sum\limits_{i=1}^{n}\frac{c_{i+1}}{x_i}}\begin{vmatrix}1+\sum\limits_{i=1}^{n}\frac{a_i}{x_i}&a_1&a_2&\cdots&a_n\\0&x_1&0&\cdots&0\\0&0&x_2&\cdots&0\\\vdots&\vdots&\vdots&&\vdots\\0&0&0&\cdots&x_n\end{vmatrix}=\left(1+\sum_{i=1}^{n}\frac{a_i}{x_i}\right)x_1x_2\cdots x_n.$$

---

**03.**（解答题）计算 $n+1$ 阶行列式：
$$D_{n+1}=\begin{vmatrix}a_0&a_1&a_2&\cdots&a_{n-1}&a_n\\-1&x&0&\cdots&0&0\\0&-1&x&\cdots&0&0\\\vdots&\vdots&\vdots&&\vdots&\vdots\\0&0&0&\cdots&-1&x\end{vmatrix}.$$

**解析**：按行列式 $D_{n+1}$ 的最后 1 列展开，得  
$$D_{n+1}=x\cdot(-1)^{(n+1)+(n+1)}D_n+a_n\cdot(-1)^{1+(n+1)}\cdot(-1)^n=xD_n+a_n.$$  
于是，逐次递推得到  
$$\begin{aligned}D_{n+1}&=x(xD_{n-1}+a_{n-1})+a_n\\&=x^2D_{n-1}+xa_{n-1}+a_n\\&=x^2(xD_{n-2}+a_{n-2})+xa_{n-1}+a_n\\&=x^3D_{n-2}+x^2a_{n-2}+xa_{n-1}+a_n\\&=\cdots=x^{n-1}D_1+x^{n-1}a_1+x^{n-2}a_2+\cdots+xa_{n-1}+a_n\\&=a_0x^n+a_1x^{n-1}+a_2x^{n-2}+\cdots+a_{n-1}x+a_n,\end{aligned}$$  
其中 $D_1=a_0$.

---

**04.**（填空题）$D_n=\begin{vmatrix}b&-1&0&\cdots&0&0\\0&b&-1&\cdots&0&0\\\vdots&\vdots&\vdots&&\vdots&\vdots\\0&0&0&\cdots&b&-1\\a_n&a_{n-1}&a_{n-2}&\cdots&a_2&b+a_1\end{vmatrix}=\_\_\_\_\_\_.$

**答案**：$b^n+a_1b^{n-1}+a_2b^{n-2}+\cdots+a_{n-1}b+a_n$

**解析**：递推法. 按第 1 列展开，得  
$$D_n=b\begin{vmatrix}b&-1&0&\cdots&0&0\\0&b&-1&\cdots&0&0\\\vdots&\vdots&\vdots&&\vdots&\vdots\\a_{n-1}&a_{n-2}&a_{n-3}&\cdots&a_2&b+a_1\end{vmatrix}_{(n-1)\times(n-1)}+(-1)^{n+1}a_n\begin{vmatrix}-1&0&\cdots&0&0\\b&-1&\cdots&0&0\\\vdots&\vdots&&\vdots&\vdots\\0&0&\cdots&b&-1\end{vmatrix}_{(n-1)\times(n-1)}$$  
$$=bD_{n-1}+(-1)^{n+1}a_n\cdot(-1)^{n-1}=bD_{n-1}+a_n\ (n>1).$$  
下面进行递推，得  
$$\begin{aligned}D_n&=bD_{n-1}+a_n=b(bD_{n-2}+a_{n-1})+a_n=b^2D_{n-2}+a_{n-1}b+a_n\\&=b^2(bD_{n-3}+a_{n-2})+a_{n-1}b+a_n=b^3D_{n-3}+a_{n-2}b^2+a_{n-1}b+a_n\\&=\cdots=b^{n-1}D_1+a_2b^{n-2}+\cdots+a_{n-1}b+a_n,\end{aligned}$$  
其中 $D_1\overset{(*)}{=}b+a_1$，故 $D_n=b^n+a_1b^{n-1}+a_2b^{n-2}+\cdots+a_{n-1}b+a_n$，当 $n=1$ 时，也符合.  
【注】(1)(\* )处提醒考生注意. $D_n$ 是异爪形行列式，其元素分布规律应从右下角往左上看，写出 $D_k$（$k=1,2,\cdots,n-1,n$）供考生参考：  
$$D_k=\begin{vmatrix}b&-1&0&\cdots&0&0\\0&b&-1&\cdots&0&0\\\vdots&\vdots&\vdots&&\vdots&\vdots\\0&0&0&\cdots&b&-1\\a_k&a_{k-1}&a_{k-2}&\cdots&a_2&b+a_1\end{vmatrix}.$$  
事实上，选第 1 列展开是基于 $D_n$ 的这种元素分布规律. 若选第 $n$ 列展开，余子式便不是 $D_{n-1}$，破坏了元素分布规律，无法建立递推公式.  
(2) 本题也可用第一数学归纳法做. 由  
$$D_1=b+a_1,$$  
$$D_2=\begin{vmatrix}b&-1\\a_2&b+a_1\end{vmatrix}=b^2+a_1b+a_2,$$  
设 $$D_k=b^k+a_1b^{k-1}+\cdots+a_{k-1}b+a_k, \qquad ①$$  
现在来看 $D_{k+1}$，将 $D_{k+1}$ 按第 1 列展开，由上述解析，知  
$$D_{k+1}=bD_k+a_{k+1}, \qquad ②$$  
将归纳假设①式代入②式，得  
$$\begin{aligned}D_{k+1}&=b(b^k+a_1b^{k-1}+\cdots+a_{k-1}b+a_k)+a_{k+1}\\&=b^{k+1}+a_1b^k+\cdots+a_{k-1}b^2+a_kb+a_{k+1}.\end{aligned}$$  
因此①式对任何正整数 $k$ 都成立，即得  
$$D_n=b^n+a_1b^{n-1}+\cdots+a_{n-1}b+a_n.$$

---

**05.**（选择题）设 $\boldsymbol{A}=[\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3]$，$\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3$ 为线性无关的 3 维列向量，$\boldsymbol{P}$ 为 3 阶矩阵，且 $\boldsymbol{P}\boldsymbol{A}=[-\boldsymbol{\alpha}_1,-2\boldsymbol{\alpha}_2,-3\boldsymbol{\alpha}_3]$，则 $|\boldsymbol{P}-\boldsymbol{E}|=(\qquad)$.

(A) 6  
(B) -6  
(C) 24  
(D) -24

**答案**：(D)

**解析**：由题设，$PA=P[\alpha_1,\alpha_2,\alpha_3]=[\alpha_1,\alpha_2,\alpha_3]\begin{bmatrix}-1&0&0\\0&-2&0\\0&0&-3\end{bmatrix}\overset{\text{记}}{=}AQ$. 由 $A$ 可逆得 $P=AQA^{-1}$，故  
$$|P-E|=|AQA^{-1}-AEA^{-1}|=|A||Q-E||A^{-1}|=|Q-E|=-24.$$  
选 (D).

---

**06.**（解答题）设 $\boldsymbol{A}$ 为 3 阶矩阵，$\lambda_1,\lambda_2,\lambda_3$ 是 $\boldsymbol{A}$ 的 3 个不同的特征值，其对应的特征向量为 $\boldsymbol{\xi}_1,\boldsymbol{\xi}_2,\boldsymbol{\xi}_3$，$\boldsymbol{\alpha}=\boldsymbol{\xi}_1+\boldsymbol{\xi}_2+\boldsymbol{\xi}_3$，$\boldsymbol{P}=[\boldsymbol{\alpha},\boldsymbol{A}\boldsymbol{\alpha},\boldsymbol{A}^2\boldsymbol{\alpha}]$.
（1）证明 $\boldsymbol{P}$ 可逆；
（2）若 $(\boldsymbol{A}^3-\boldsymbol{A})\boldsymbol{\alpha}=\boldsymbol{0}$，求 $|\boldsymbol{A}-3\boldsymbol{E}|$.

**解析**：(1) 由题设 $A\xi_i=\lambda_i\xi_i$，$i=1,2,3$，且 $\alpha=\xi_1+\xi_2+\xi_3$，故  
$$A\alpha=A(\xi_1+\xi_2+\xi_3)=A\xi_1+A\xi_2+A\xi_3=\lambda_1\xi_1+\lambda_2\xi_2+\lambda_3\xi_3,$$  
$$A^2\alpha=\lambda_1^2\xi_1+\lambda_2^2\xi_2+\lambda_3^2\xi_3.$$  
设存在数 $k_1,k_2,k_3$，使得  
$$k_1\alpha+k_2A\alpha+k_3A^2\alpha=\boldsymbol{0}. \qquad (*)$$  
将 $\alpha=\xi_1+\xi_2+\xi_3$，$A\alpha=\lambda_1\xi_1+\lambda_2\xi_2+\lambda_3\xi_3$，$A^2\alpha=\lambda_1^2\xi_1+\lambda_2^2\xi_2+\lambda_3^2\xi_3$ 代入(\*)式，整理得  
$$(k_1+k_2\lambda_1+k_3\lambda_1^2)\xi_1+(k_1+k_2\lambda_2+k_3\lambda_2^2)\xi_2+(k_1+k_2\lambda_3+k_3\lambda_3^2)\xi_3=\boldsymbol{0}.$$  
因 $\lambda_1,\lambda_2,\lambda_3$ 互不相同，故 $\xi_1,\xi_2,\xi_3$ 线性无关，于是  
$$\begin{cases}k_1+k_2\lambda_1+k_3\lambda_1^2=0,\\k_1+k_2\lambda_2+k_3\lambda_2^2=0,\\k_1+k_2\lambda_3+k_3\lambda_3^2=0,\end{cases}$$  
系数行列式  
$$\begin{vmatrix}1&\lambda_1&\lambda_1^2\\1&\lambda_2&\lambda_2^2\\1&\lambda_3&\lambda_3^2\end{vmatrix}=(\lambda_3-\lambda_1)(\lambda_3-\lambda_2)(\lambda_2-\lambda_1)\neq 0,$$  
故 $k_1=k_2=k_3=0$，即 $\alpha,A\alpha,A^2\alpha$ 线性无关，于是 $P=[\alpha,A\alpha,A^2\alpha]$ 可逆.  
(2) 由 $(A^3-A)\alpha=\boldsymbol{0}$，得 $A^3\alpha=A\alpha$，故  
$$\begin{aligned}AP&=A[\alpha,A\alpha,A^2\alpha]=[A\alpha,A^2\alpha,A\alpha]\\&=[\alpha,A\alpha,A^2\alpha]\begin{bmatrix}0&0&0\\1&0&1\\0&1&0\end{bmatrix}\overset{\text{记}}{=}PB,\end{aligned}$$  
于是 $P^{-1}AP=B$，即 $A\sim B$.  
令 $|\lambda E-B|=0$，即  
$$\begin{vmatrix}\lambda&0&0\\-1&\lambda&-1\\0&-1&\lambda\end{vmatrix}=\lambda(\lambda+1)(\lambda-1)=0,$$  
解得 $B$ 的特征值，即为 $A$ 的特征值 $\lambda_1=0,\lambda_2=-1,\lambda_3=1$，则对于 $A-3E$，特征值为 $-3,-4,-2$，故 $|A-3E|=(-3)\times(-4)\times(-2)=-24$.

---

**07.**（选择题）设 $\boldsymbol{A}$ 为 3 阶矩阵，若 $|\boldsymbol{E}-\boldsymbol{A}|=1$，$|-\boldsymbol{E}-\boldsymbol{A}|=-1$，$|2\boldsymbol{E}-\boldsymbol{A}|=2$，则 $|3\boldsymbol{E}-\boldsymbol{A}|=(\qquad)$.

(A) -2  
(B) -8  
(C) 8  
(D) 11

**答案**：(D)

**解析**：设 $|\lambda E-A|=\lambda^3+a\lambda^2+b\lambda+c$，  
则  
$$\begin{aligned}|E-A|&=1+a+b+c=1,\\|-E-A|&=-1+a-b+c=-1,\\|2E-A|&=8+4a+2b+c=2,\end{aligned}$$  
解得  
$$\begin{cases}a=-2,\\b=0,\\c=2,\end{cases}$$  
故 $|\lambda E-A|=\lambda^3-2\lambda^2+2$，于是 $|3E-A|=11$.  
【注】常规考题会给出特征方程：$|E-A|=|-E-A|=|2E-A|=0$，则 $|3E-A|=8$. 而本题给出的不是直接推出特征方程的条件. 考生需对特征多项式有深刻理解.

---

**08.**（解答题）设 $\boldsymbol{A}$ 是 $n$ 阶实对称矩阵，$r(\boldsymbol{A})=r$，且满足 $\boldsymbol{A}^2=\boldsymbol{A}$，$f(x)=x^2-2x-3$，求 $|f(\boldsymbol{A})-6\boldsymbol{E}|$.

**解析**：先求出 $A$ 的相似对角矩阵. 再利用相似对角矩阵，计算 $|f(A)-6E|$.  
由于 $A^2=A$，因此 $A$ 的特征值的取值范围为 $(1,0)$，又 $r(A)=r$，且 $A$ 是实对称矩阵，故知 1 是对应特征方程的 $r$ 重根，0 是 $n-r$ 重根，且存在可逆矩阵 $P$，使得  
$$P^{-1}AP=\begin{bmatrix}E_r&O\\O&O\end{bmatrix},A=P\begin{bmatrix}E_r&O\\O&O\end{bmatrix}P^{-1}=P\Lambda P^{-1},$$  
故  
$$\begin{aligned}|f(A)-6E|&=|A^2-2A-3E-6E|\\&=|(P\Lambda P^{-1})^2-2(P\Lambda P^{-1})-9PP^{-1}|\\&=|P(\Lambda^2-2\Lambda-9E)P^{-1}|\\&=|\Lambda^2-2\Lambda-9E|=\left|\begin{bmatrix}E_r&O\\O&O\end{bmatrix}-\begin{bmatrix}2E_r&O\\O&O\end{bmatrix}-9E\right|\\&=\left|\begin{bmatrix}-10E_r&O\\O&-9E_{n-r}\end{bmatrix}\right|\\&=(-10)^r(-9)^{n-r}=(-1)^n10^r9^{n-r}.\end{aligned}$$

---
