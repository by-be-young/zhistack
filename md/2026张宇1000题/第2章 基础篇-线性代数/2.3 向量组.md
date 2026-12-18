# 2.3 向量组

> 基础篇 · 线性代数｜原书「第3章 向量组」｜共 11 题（选择题 10 · 填空题 1）

## 习题精选

**01.**（选择题）设 $A=\begin{bmatrix}a_{11}&a_{12}&a_{13}&a_{14}\\a_{21}&a_{22}&a_{23}&a_{24}\\a_{31}&a_{32}&a_{33}&a_{34}\end{bmatrix}$，对 $A$ 分别以列和行分块，记为 $A=[\alpha_1,\alpha_2,\alpha_3,\alpha_4]=\begin{bmatrix}\beta_1\\\beta_2\\\beta_3\end{bmatrix}$，其中 $\begin{vmatrix}a_{12}&a_{14}\\a_{32}&a_{34}\end{vmatrix}\neq 0$，$\begin{vmatrix}a_{11}&a_{12}&a_{13}\\a_{21}&a_{22}&a_{23}\\a_{31}&a_{32}&a_{33}\end{vmatrix}=0$，则以下结论中：①$r(A)=2$；②$\alpha_2,\alpha_4$ 线性无关；③$\beta_1,\beta_2,\beta_3$ 线性相关；④$\alpha_1,\alpha_2,\alpha_3$ 线性相关．所有正确结论的序号是（　）.

(A) ①③  
(B) ②③  
(C) ①④  
(D) ②④

**答案**：(D)

**解析**：由  
$$\begin{vmatrix}a_{12} & a_{14}\\ a_{32} & a_{34}\end{vmatrix}\neq 0,$$  
知 $r(A)\geqslant 2$. 但  
$$\begin{vmatrix}a_{11} & a_{12} & a_{13}\\ a_{21} & a_{22} & a_{23}\\ a_{31} & a_{32} & a_{33}\end{vmatrix}=0,$$  
不能得出 $r(A)<3$, 也就得不出 $r(A)=2$, 故①错误.  
由（\*）知 $\begin{bmatrix}a_{12}\\ a_{32}\end{bmatrix},\begin{bmatrix}a_{14}\\ a_{34}\end{bmatrix}$ 线性无关, 增加分量的 $\boldsymbol{\alpha}_2=\begin{bmatrix}a_{12}\\ a_{22}\\ a_{32}\end{bmatrix},\boldsymbol{\alpha}_4=\begin{bmatrix}a_{14}\\ a_{24}\\ a_{34}\end{bmatrix}$ 仍线性无关, 故②正确.  
由（\*\*）知向量 $[a_{11},a_{12},a_{13}],[a_{21},a_{22},a_{23}],[a_{31},a_{32},a_{33}]$ 线性相关, 但不能保证增加分量得到的 $\boldsymbol{\beta}_1,\boldsymbol{\beta}_2,\boldsymbol{\beta}_3$ 线性相关, 故③错误.  
由（\*\*）知 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3$ 线性相关, 故④正确.  
故应选(D).

---

**02.**（选择题）设向量组 $\alpha_1,\alpha_2,\alpha_3$ 线性无关，若向量 $\beta_1$ 可由 $\alpha_1,\alpha_2,\alpha_3$ 线性表示，向量 $\beta_2$ 不能由 $\alpha_1,\alpha_2,\alpha_3$ 线性表示，则必有（　）.

(A) 向量组 $\alpha_1,\alpha_2,\beta_1$ 线性相关  
(B) 向量组 $\alpha_1,\alpha_2,\beta_1$ 线性无关  
(C) 向量组 $\alpha_1,\alpha_2,\beta_2$ 线性相关  
(D) 向量组 $\alpha_1,\alpha_2,\beta_2$ 线性无关

**答案**：(D)

**解析**：由于向量组 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3$ 线性无关, 且向量 $\boldsymbol{\beta}_2$ 不能由 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3$ 线性表示, 因此向量组 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3,\boldsymbol{\beta}_2$ 线性无关, 故向量组 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\beta}_2$ 线性无关, 应选(D).  
【注】当向量组 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3,\boldsymbol{\beta}_1$ 线性相关时, 向量组 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\beta}_1$ 可能线性相关, 也可能线性无关, 例如当 $\boldsymbol{\beta}_1=\boldsymbol{0}$ 时是线性相关的, 当 $\boldsymbol{\beta}_1=\boldsymbol{\alpha}_3$ 时是线性无关的.

---

**03.**（选择题）设 $x_1=[1,2,2,-4]^{\mathrm{T}}$，$x_2=[1,k,-1,-4]^{\mathrm{T}}$，$x_3=[-1,-3,1,k+6]^{\mathrm{T}}$，则（　）.

(A) 对任意常数 $k$，$x_1,x_2,x_3$ 线性无关  
(B) 当 $k=3$ 时，$x_1,x_2,x_3$ 线性相关  
(C) 当 $k=-2$ 时，$x_1,x_2,x_3$ 线性相关  
(D) $k\neq 3$ 且 $k\neq -2$ 是 $x_1,x_2,x_3$ 线性无关的充要条件

**答案**：(A)

**解析**：令 $A=[x_1,x_2,x_3]$, 则向量组 $x_1,x_2,x_3$ 线性无关 $\Leftrightarrow r(A)=3$. 对 $A$ 作初等行变换, 得  
$$A=\begin{bmatrix}1 & 1 & -1\\ 2 & k & -3\\ 2 & -1 & 1\\ -4 & -4 & k+6\end{bmatrix}\to\begin{bmatrix}1 & 1 & -1\\ 0 & k-2 & -1\\ 0 & -3 & 3\\ 0 & 0 & k+2\end{bmatrix}\to\begin{bmatrix}1 & 1 & -1\\ 0 & 1 & -1\\ 0 & 0 & k-3\\ 0 & 0 & k+2\end{bmatrix}.$$  
因为 $k-3$ 与 $k+2$ 不同时为 0, 所以对任意常数 $k$, 都有 $r(A)=3$, 向量组 $x_1,x_2,x_3$ 线性无关. 应选(A).

---

**04.**（选择题）设 $\alpha_1=[1,1,0,-2]^{\mathrm{T}}$，$\alpha_2=[1,k,-2,0]^{\mathrm{T}}$，$\alpha_3=[-1,-3,2,k+4]^{\mathrm{T}}$，则（　）.

(A) 对任意常数 $k$，$\alpha_1,\alpha_2,\alpha_3$ 线性无关  
(B) 当 $k=3$ 时，$\alpha_1,\alpha_2,\alpha_3$ 线性相关  
(C) 当 $k=-4$ 时，$\alpha_1,\alpha_2,\alpha_3$ 线性相关  
(D) $k\neq 3$ 且 $k\neq -4$ 是 $\alpha_1,\alpha_2,\alpha_3$ 线性无关的充要条件

**答案**：(A)

**解析**：令 $A=[\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3]$, 则向量组 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3$ 线性无关 $\Leftrightarrow r(A)=3$. 对 $A$ 作初等行变换, 得  
$$A=\begin{bmatrix}1 & 1 & -1\\ 1 & k & -3\\ 0 & -2 & 2\\ -2 & 0 & k+4\end{bmatrix}\to\begin{bmatrix}1 & 1 & -1\\ 0 & k-1 & -2\\ 0 & 1 & -1\\ 0 & 2 & k+2\end{bmatrix}\to\begin{bmatrix}1 & 1 & -1\\ 0 & 1 & -1\\ 0 & 0 & k-3\\ 0 & 0 & k+4\end{bmatrix}.$$  
注意到 $k-3$ 与 $k+4$ 显然不可能同时为 0, 所以对任意常数 $k$, 恒有 $r(A)=3$, 向量组 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3$ 线性无关.

---

**05.**（选择题）已知向量组 $\alpha,\beta,\gamma$ 线性无关，则 $k\neq 1$ 是向量组 $\alpha+k\beta,\ \beta+k\gamma,\ \alpha-\gamma$ 线性无关的（　）.

(A) 充分必要条件  
(B) 充分非必要条件  
(C) 必要非充分条件  
(D) 既非充分又非必要条件

**答案**：(C)

**解析**：$[\boldsymbol{\alpha}+k\boldsymbol{\beta},\boldsymbol{\beta}+k\boldsymbol{\gamma},\boldsymbol{\alpha}-\boldsymbol{\gamma}]=[\boldsymbol{\alpha},\boldsymbol{\beta},\boldsymbol{\gamma}]\begin{bmatrix}1 & 0 & 1\\ k & 1 & 0\\ 0 & k & -1\end{bmatrix}.$  
设  
$$A=\begin{bmatrix}1 & 0 & 1\\ k & 1 & 0\\ 0 & k & -1\end{bmatrix},$$  
则 $|A|=k^2-1$.  
当向量组 $\boldsymbol{\alpha}+k\boldsymbol{\beta},\boldsymbol{\beta}+k\boldsymbol{\gamma},\boldsymbol{\alpha}-\boldsymbol{\gamma}$ 线性无关时, $|A|=k^2-1\neq 0$, 即 $k\neq\pm 1$, 所以 $k\neq 1$ 是向量组 $\boldsymbol{\alpha}+k\boldsymbol{\beta},\boldsymbol{\beta}+k\boldsymbol{\gamma},\boldsymbol{\alpha}-\boldsymbol{\gamma}$ 线性无关的必要条件.  
当 $k\neq 1$ 但 $k=-1$ 时, $|A|=0$, 向量组 $\boldsymbol{\alpha}+k\boldsymbol{\beta},\boldsymbol{\beta}+k\boldsymbol{\gamma},\boldsymbol{\alpha}-\boldsymbol{\gamma}$ 线性相关, 所以 $k\neq 1$ 不是向量组 $\boldsymbol{\alpha}+k\boldsymbol{\beta},\boldsymbol{\beta}+k\boldsymbol{\gamma},\boldsymbol{\alpha}-\boldsymbol{\gamma}$ 线性无关的充分条件.  
故正确选项为(C).

---

**06.**（选择题）若向量组 $\alpha_1=[1,0,2,a]^{\mathrm{T}}$，$\alpha_2=[2,1,a,4]^{\mathrm{T}}$，$\alpha_3=[0,a,5,-6]^{\mathrm{T}}$ 线性相关，则 $a=$（　）.

(A) $-1$  
(B) $3$  
(C) $-3$  
(D) $5$

**答案**：(A)

**解析**：因为向量组 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3$ 线性相关, 所以向量组 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3$ 的秩 $r([\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3])\leqslant 2$. 又因为  
$$[\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3]=\begin{bmatrix}1 & 2 & 0\\ 0 & 1 & a\\ 2 & a & 5\\ a & 4 & -6\end{bmatrix}\to\begin{bmatrix}1 & 2 & 0\\ 0 & 1 & a\\ 0 & a-4 & 5\\ 0 & 4-2a & -6\end{bmatrix},$$  
所以当 $\dfrac{1}{a-4}=\dfrac{a}{5}$ 且 $\dfrac{1}{4-2a}=\dfrac{a}{-6}$, 即 $a=-1$ 时, 上述矩阵的秩为 2, 这时向量组 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3$ 线性相关.  
故正确选项为(A).

---

**07.**（选择题）$n$ 维向量组 $\alpha_1,\alpha_2,\cdots,\alpha_s$ 线性无关，$\beta=k_1\alpha_1+k_2\alpha_2+\cdots+k_s\alpha_s$，其中 $k_1,k_2,\cdots,k_s$ 全不为零，则（　）.

(A) 向量组 $\alpha_1,\alpha_2,\cdots,\alpha_{s-1},\beta$ 线性相关  
(B) 向量组 $\alpha_1,\alpha_2,\cdots,\alpha_s,\beta$ 线性无关  
(C) 向量组 $\alpha_2,\alpha_3,\cdots,\alpha_s,\beta$ 线性相关  
(D) 向量组 $\alpha_1,\cdots,\alpha_{s-1},\beta,\alpha_{s+1},\cdots,\alpha_s$ 线性无关

**答案**：(D)

**解析**：$\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_s$ 线性无关, $\boldsymbol{\beta}=k_1\boldsymbol{\alpha}_1+k_2\boldsymbol{\alpha}_2+\cdots+k_s\boldsymbol{\alpha}_s$, 其中 $k_1,k_2,\cdots,k_s$ 全不为零, 则 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_s,\boldsymbol{\beta}$ 这 $s+1$ 个向量中任取 $s$ 个向量均线性无关, 故向量组 $\boldsymbol{\alpha}_1,\cdots,\boldsymbol{\alpha}_{i-1},\boldsymbol{\beta},\boldsymbol{\alpha}_{i+1},\cdots,\boldsymbol{\alpha}_s$ 线性无关.  
可用反证法, 证明如下：已知 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\cdots,\boldsymbol{\alpha}_s$ 线性无关, 故 $\boldsymbol{\alpha}_1,\cdots,\boldsymbol{\alpha}_{i-1},\boldsymbol{\alpha}_{i+1},\cdots,\boldsymbol{\alpha}_s$ 线性无关, 若 $\boldsymbol{\alpha}_1,\cdots,\boldsymbol{\alpha}_{i-1},\boldsymbol{\alpha}_{i+1},\cdots,\boldsymbol{\alpha}_s,\boldsymbol{\beta}$ 线性相关, 则 $\boldsymbol{\beta}=\lambda_1\boldsymbol{\alpha}_1+\cdots+\lambda_{i-1}\boldsymbol{\alpha}_{i-1}+\lambda_{i+1}\boldsymbol{\alpha}_{i+1}+\cdots+\lambda_s\boldsymbol{\alpha}_s$, 这和“$\boldsymbol{\beta}=k_1\boldsymbol{\alpha}_1+k_2\boldsymbol{\alpha}_2+\cdots+k_s\boldsymbol{\alpha}_s$, 其中 $k_1,\cdots,k_s$ 全不为零”矛盾.  
故应选(D).

---

**08.**（选择题）设向量 $\alpha_1=[1,1,2]^{\mathrm{T}}$，$\alpha_2=[2,a,4]^{\mathrm{T}}$，$\alpha_3=[a,3,0]^{\mathrm{T}}$，$\alpha_4=[0,2,2a]^{\mathrm{T}}$，若向量组 $\alpha_1,\alpha_2,\alpha_3$ 与 $\alpha_1,\alpha_2,\alpha_4$ 不等价，则 $a=$（　）.

(A) $2$  
(B) $3$  
(C) $4$  
(D) $6$

**答案**：(B)

**解析**：$[\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3\mid\boldsymbol{\alpha}_4]=\begin{bmatrix}1 & 2 & a & 0\\ 1 & a & 3 & 2\\ 2 & 4 & 6 & 2a\end{bmatrix}\to\begin{bmatrix}1 & 2 & a & 0\\ 0 & a-2 & 3-a & 2\\ 0 & 0 & 6-2a & 2a\end{bmatrix},$  
故当 $a=3$ 时, 向量组 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3,\boldsymbol{\alpha}_4$ 秩是 3, 向量组 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3$ 的秩是 2, 即向量组 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3,\boldsymbol{\alpha}_4$ 与向量组 $\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3$ 不等价.  
故正确选项为(B).

---

**09.**（选择题）已知向量组 $\alpha_1=[1,2,-3]^{\mathrm{T}}$，$\alpha_2=[3,0,-3]^{\mathrm{T}}$，$\alpha_3=[9,0,-15]^{\mathrm{T}}$ 与向量组 $\beta_1=[0,1,-1]^{\mathrm{T}}$，$\beta_2=[3,a,1]^{\mathrm{T}}$，$\beta_3=[1,1,b]^{\mathrm{T}}$ 等价，则 $a,b$ 的值分别为（　）.

(A) $-4,2$  
(B) $4,-2$  
(C) $-4,-2$  
(D) $4,2$

**答案**：(C)

**解析**：两个向量组等价的充要条件是  
$$r([\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3])=r([\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3\mid\boldsymbol{\beta}_1,\boldsymbol{\beta}_2,\boldsymbol{\beta}_3])=r([\boldsymbol{\beta}_1,\boldsymbol{\beta}_2,\boldsymbol{\beta}_3]).$$  
对矩阵 $[\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3\mid\boldsymbol{\beta}_1,\boldsymbol{\beta}_2,\boldsymbol{\beta}_3]$ 作初等行变换, 有  
$$\begin{bmatrix}1 & 3 & 9 & 0 & 3 & 1\\ 2 & 0 & 6 & 1 & a & 1\\ -3 & -3 & -15 & -1 & 1 & b\end{bmatrix}\to\begin{bmatrix}1 & 3 & 9 & 0 & 3 & 1\\ 0 & -6 & -12 & 1 & a-6 & -1\\ 0 & 6 & 12 & -1 & 10 & b+3\end{bmatrix}$$  
$$\to\begin{bmatrix}1 & 3 & 9 & 0 & 3 & 1\\ 0 & -6 & -12 & 1 & a-6 & -1\\ 0 & 0 & 0 & 0 & a+4 & b+2\end{bmatrix},$$  
可见当 $a=-4, b=-2$ 时, $r([\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3])=r([\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3\mid\boldsymbol{\beta}_1,\boldsymbol{\beta}_2,\boldsymbol{\beta}_3])=r([\boldsymbol{\beta}_1,\boldsymbol{\beta}_2,\boldsymbol{\beta}_3])=2$, 两个向量组等价.

---

**10.**（选择题）设 $\alpha_1=\begin{bmatrix}1\\1\\0\end{bmatrix}$，$\alpha_2=\begin{bmatrix}1\\0\\1\end{bmatrix}$，$\alpha_3=\begin{bmatrix}-1\\0\\0\end{bmatrix}$，记 $\beta_1=\alpha_1$，$\beta_2=\alpha_2-k_1\beta_1$，$\beta_3=\alpha_3-k_2\beta_1-k_3\beta_2$，若 $\beta_1,\beta_2,\beta_3$ 为正交向量组，则 $k_1,k_2,k_3$ 依次为（　）.

(A) $-\dfrac{1}{2},\dfrac{1}{2},-\dfrac{1}{3}$  
(B) $-\dfrac{1}{2},\dfrac{1}{2},\dfrac{1}{3}$  
(C) $\dfrac{1}{2},\dfrac{1}{2},\dfrac{1}{3}$  
(D) $\dfrac{1}{2},-\dfrac{1}{2},-\dfrac{1}{3}$

**答案**：(D)

**解析**：因为 $\boldsymbol{\beta}_1,\boldsymbol{\beta}_2,\boldsymbol{\beta}_3$ 为正交向量组, 所以可借助施密特正交化方法解题.  
$$\boldsymbol{\beta}_1=\boldsymbol{\alpha}_1=\begin{bmatrix}1\\ 1\\ 0\end{bmatrix},\boldsymbol{\beta}_2=\boldsymbol{\alpha}_2-\frac{(\boldsymbol{\alpha}_2,\boldsymbol{\beta}_1)}{(\boldsymbol{\beta}_1,\boldsymbol{\beta}_1)}\boldsymbol{\beta}_1,\boldsymbol{\beta}_3=\boldsymbol{\alpha}_3-\frac{(\boldsymbol{\alpha}_3,\boldsymbol{\beta}_1)}{(\boldsymbol{\beta}_1,\boldsymbol{\beta}_1)}\boldsymbol{\beta}_1-\frac{(\boldsymbol{\alpha}_3,\boldsymbol{\beta}_2)}{(\boldsymbol{\beta}_2,\boldsymbol{\beta}_2)}\boldsymbol{\beta}_2,$$  
即 $k_1=\dfrac{(\boldsymbol{\alpha}_2,\boldsymbol{\beta}_1)}{(\boldsymbol{\beta}_1,\boldsymbol{\beta}_1)}=\dfrac{1}{2}$, 将 $k_1=\dfrac{1}{2}$ 代入, 可得 $\boldsymbol{\beta}_2=\boldsymbol{\alpha}_2-\dfrac{1}{2}\boldsymbol{\beta}_1=\begin{bmatrix}\dfrac{1}{2}\\[2mm]-\dfrac{1}{2}\\[2mm]1\end{bmatrix}$, 故  
$$k_2=\frac{(\boldsymbol{\alpha}_3,\boldsymbol{\beta}_1)}{(\boldsymbol{\beta}_1,\boldsymbol{\beta}_1)}=-\frac{1}{2},k_3=\frac{(\boldsymbol{\alpha}_3,\boldsymbol{\beta}_2)}{(\boldsymbol{\beta}_2,\boldsymbol{\beta}_2)}=-\frac{1}{3}.$$

---

**11.**（填空题）设 $\mathbf{R}^3$ 中的两个基：$\alpha_1=\begin{bmatrix}1\\0\\1\end{bmatrix}$，$\alpha_2=\begin{bmatrix}2\\1\\0\end{bmatrix}$，$\alpha_3=\begin{bmatrix}1\\1\\1\end{bmatrix}$；$\beta_1=\begin{bmatrix}1\\2\\-1\end{bmatrix}$，$\beta_2=\begin{bmatrix}2\\2\\-1\end{bmatrix}$，$\beta_3=\begin{bmatrix}2\\-1\\-1\end{bmatrix}$，则由 $\alpha_1,\alpha_2,\alpha_3$ 到 $\beta_1,\beta_2,\beta_3$ 的过渡矩阵为 \_\_\_\_\_\_.

**答案**：$$\begin{bmatrix}-2 & -\dfrac{3}{2} & \dfrac{3}{2}\\[2mm]1 & \dfrac{3}{2} & \dfrac{3}{2}\\[2mm]1 & \dfrac{1}{2} & -\dfrac{5}{2}\end{bmatrix}$$

**解析**：设过渡矩阵为 $C$, 则 $\begin{bmatrix}1 & 2 & 1\\ 0 & 1 & 1\\ 1 & 0 & 1\end{bmatrix}C=\begin{bmatrix}1 & 2 & 2\\ 2 & 2 & -1\\ -1 & -1 & -1\end{bmatrix}$, 解得  
$$C=\begin{bmatrix}-2 & -\dfrac{3}{2} & \dfrac{3}{2}\\[2mm]1 & \dfrac{3}{2} & \dfrac{3}{2}\\[2mm]1 & \dfrac{1}{2} & -\dfrac{5}{2}\end{bmatrix}.$$

---
