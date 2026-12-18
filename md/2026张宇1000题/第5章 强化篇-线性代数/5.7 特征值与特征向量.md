# 5.7 特征值与特征向量

> 强化篇 · 线性代数｜原书「第7章 特征值与特征向量」｜共 9 题（选择题 5 · 填空题 2 · 解答题 2）

## 习题精选

**01.**（选择题）设 $A$ 为 3 阶矩阵，$P$ 为 3 阶可逆矩阵，且 $P^{-1}AP = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 2 \end{bmatrix}$. 若 $P = [\alpha_1, \alpha_2, \alpha_3]$，$Q = [\alpha_1 + \alpha_2, \alpha_2, \alpha_3]$，则 $Q^{-1}AQ = ($　　$)$.

(A) $\begin{bmatrix} 1 & 0 & 0 \\ 0 & 2 & 0 \\ 0 & 0 & 1 \end{bmatrix}$  
(B) $\begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 2 \end{bmatrix}$  
(C) $\begin{bmatrix} 2 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 2 \end{bmatrix}$  
(D) $\begin{bmatrix} 2 & 0 & 0 \\ 0 & 2 & 0 \\ 0 & 0 & 1 \end{bmatrix}$

**答案**：(B)

**解析**：由 $P^{-1}AP=\begin{bmatrix}1&0&0\\0&1&0\\0&0&2\end{bmatrix}$，知矩阵 $A$ 可相似对角化，因而其相似变换矩阵 $P$ 的列向量 $\alpha_1$，$\alpha_2$，$\alpha_3$ 分别是 $A$ 的属于特征值 $\lambda_1=1$，$\lambda_2=1$，$\lambda_3=2$ 的特征向量. 由于 $\lambda_1=\lambda_2=1$ 是 $A$ 的二重特征值，因而 $\alpha_1+\alpha_2$ 仍是 $A$ 的属于特征值 1 的特征向量，即 $A(\alpha_1+\alpha_2)=\alpha_1+\alpha_2$，从而有  
$$Q^{-1}AQ=[\alpha_1+\alpha_2,\alpha_2,\alpha_3]^{-1}A[\alpha_1+\alpha_2,\alpha_2,\alpha_3]=\begin{bmatrix}1&0&0\\0&1&0\\0&0&2\end{bmatrix}.$$  
应选(B).

---

**02.**（选择题）设矩阵 $A = \begin{bmatrix} 1 & -2 & 2 \\ a & 4 & b \\ -3 & -6 & 8 \end{bmatrix}$ 有三个线性无关的特征向量，$\lambda = 2$ 是 $A$ 的二重特征值，则（　　）.

(A) $a = 1, b = -2$  
(B) $a = -1, b = 2$  
(C) $a = 2, b = -1$  
(D) $a = -2, b = 1$

**答案**：(A)

**解析**：因为 $A$ 有三个线性无关的特征向量，所以 $A$ 可相似于对角矩阵，对应于特征值 $\lambda=2$ 有两个线性无关的特征向量，因此 $r(2E-A)=3-2=1$. 利用初等行变换，得  
$$2E-A=\begin{bmatrix}1&2&-2\\-a&-2&-b\\3&6&-6\end{bmatrix}\to\begin{bmatrix}1&2&-2\\0&2a-2&-2a-b\\0&0&0\end{bmatrix},$$  
所以 $2a-2=0$ 且 $-2a-b=0$，解得 $a=1$，$b=-2$. 应选(A).

---

**03.**（选择题）设 $A$ 是 3 阶矩阵，有特征值 $\lambda_1 = 0, \lambda_2 = 1, \lambda_3 = -1$，对应的特征向量分别是 $\xi_1, \xi_2, \xi_3$，以下 $k, k_1, k_2$ 为任意常数，则非齐次线性方程组 $Ax = \xi_2 + \xi_3$ 的通解是（　　）.

(A) $k_1\xi_1 + k_2\xi_2 + \xi_3$  
(B) $k_1\xi_1 + k_2\xi_3 + \xi_2$  
(C) $k\xi_1 - \xi_2 + \xi_3$  
(D) $k\xi_1 + \xi_2 - \xi_3$

**答案**：(D)

**解析**：由题设条件知 $A\xi_1=0\xi_1=0$，$A\xi_2=\xi_2$，$A\xi_3=-\xi_3$，因为 $A$ 有三个不同的特征值，故  
$$A\sim\begin{bmatrix}0&0&0\\0&1&0\\0&0&-1\end{bmatrix},$$  
则 $r(A)=2$，方程组 $Ax=\xi_2+\xi_3$ 的通解结构形式为  
$$k\xi+\eta,$$  
其中 $\xi$ 是对应的齐次方程组的解，$\eta$ 是非齐次方程组的一个特解. 由题设条件，$Ax=0$ 有解 $\xi_1$，$Ax=\xi_2$ 有解 $\xi_2$，$Ax=-\xi_3$ 有解 $\xi_3$，故可取 $\xi=\xi_1$，$\eta=\xi_2-\xi_3$.  
故 $Ax=\xi_2+\xi_3$ 的通解为 $k\xi_1+\xi_2-\xi_3$，其中 $k$ 为任意常数. 应选(D).

---

**04.**（选择题）设 $A$ 是 3 阶矩阵，$Ax = 0$ 有通解 $k_1\xi_1 + k_2\xi_2$（$k_1, k_2$ 为任意常数），$A\xi_3 = \xi_3$，则存在可逆矩阵 $P$，使得 $P^{-1}AP = \begin{bmatrix} 0 & 0 & 0 \\ 0 & 0 & 0 \\ 0 & 0 & 1 \end{bmatrix}$，其中 $P$ 是（　　）.

(A) $[\xi_1, \xi_2, \xi_1 + \xi_3]$  
(B) $[\xi_2, \xi_3, \xi_1]$  
(C) $[\xi_1 + \xi_2, -\xi_2, 2\xi_3]$  
(D) $[\xi_1 + \xi_2, \xi_2 - \xi_3, \xi_3]$

**答案**：(C)

**解析**：$\xi_1$，$\xi_2$ 是 $A$ 的对应于 $\lambda_1=\lambda_2=0$ 的线性无关的特征向量，$\xi_3$ 是 $A$ 的对应于 $\lambda_3=1$ 的特征向量，且注意下列性质：  
① 对 $A$ 的同一个特征值对应的特征向量，如 $\xi_1$，$\xi_2$ 是 $\lambda=0$ 对应的特征向量，则 $k_1\xi_1+k_2\xi_2$ 为非零向量时，仍是 $\lambda=0$ 对应的特征向量. 若 $\xi_3$ 是 $\lambda=1$ 对应的特征向量，则 $k\xi_3$ 仍是 $\lambda=1$ 对应的特征向量，$k$ 为任意非零常数.  
② 对不同特征值 $\lambda_1\neq\lambda_2$，则当 $k_1\neq 0$，$k_2\neq 0$ 时，$k_1\xi_1+k_2\xi_2$（$k_1\xi_2+k_2\xi_3$）不再是 $A$ 的特征向量.  
③$P$ 中的特征向量排列次序应与对角矩阵中 $\lambda$ 的排列次序一致.  
由上述三条知应选(C)，因(C) 中 $\xi_1+\xi_2$，$-\xi_2$ 仍是 $\lambda=0$ 的特征向量，$2\xi_3$ 仍是 $\lambda=1$ 的特征向量，且与对角矩阵中特征值的排列次序一致.  
(A) 中 $\xi_1+\xi_3$ 不是 $A$ 的特征向量，(B) 中 $\xi_3$，$\xi_1$ 对应的特征值的排列次序与题中不一致，(D) 中 $\xi_2-\xi_3$ 不是 $A$ 的特征向量，故都是错误的.

---

**05.**（填空题）设 3 阶矩阵 $A$ 的某一行元素全是 1，且 $A$ 有 3 个特征向量 $\xi_1 = \begin{bmatrix} 1 \\ 0 \\ -1 \end{bmatrix}, \xi_2 = \begin{bmatrix} 1 \\ 0 \\ 1 \end{bmatrix}, \xi_3 = \begin{bmatrix} 1 \\ -1 \\ 1 \end{bmatrix}$，则 $A$ 的迹 $\mathrm{tr}(A) =$ \_\_\_\_\_\_.

**答案**：3

**解析**：不妨设 $A=\begin{bmatrix}1&1&1\\a_{21}&a_{22}&a_{23}\\a_{31}&a_{32}&a_{33}\end{bmatrix}$，则 $A\xi_1=\begin{bmatrix}1&1&1\\a_{21}&a_{22}&a_{23}\\a_{31}&a_{32}&a_{33}\end{bmatrix}\begin{bmatrix}1\\0\\-1\end{bmatrix}=\lambda_1\begin{bmatrix}1\\0\\-1\end{bmatrix}$，解得 $\lambda_1=0$，  
$A\xi_2=\begin{bmatrix}1&1&1\\a_{21}&a_{22}&a_{23}\\a_{31}&a_{32}&a_{33}\end{bmatrix}\begin{bmatrix}1\\0\\1\end{bmatrix}=\lambda_2\begin{bmatrix}1\\0\\1\end{bmatrix}$，解得 $\lambda_2=2$，$A\xi_3=\begin{bmatrix}1&1&1\\a_{21}&a_{22}&a_{23}\\a_{31}&a_{32}&a_{33}\end{bmatrix}\begin{bmatrix}1\\-1\\1\end{bmatrix}=\lambda_3\begin{bmatrix}1\\-1\\1\end{bmatrix}$，解得 $\lambda_3=1$，故 $\mathrm{tr}(A)=0+2+1=3$.

---

**06.**（解答题）设 3 阶矩阵 $P = [\alpha_1, \alpha_2, \alpha_3]$，其中 $\alpha_1, \alpha_2$ 分别是 3 阶矩阵 $A$ 对应于特征值 $-1$ 与 $1$ 的特征向量，且 $(A - E)\alpha_3 - \alpha_2 = 0$. （1）证明 $P$ 可逆； （2）计算 $P^{-1}A^{*}P$.

**解析**：(1) 由 $(A-E)\alpha_3-\alpha_2=0$ 可知 $A\alpha_3=\alpha_3+\alpha_2$.  
设存在数 $k_1$，$k_2$，$k_3$，使得  
$$k_1\alpha_1+k_2\alpha_2+k_3\alpha_3=0, \qquad ①$$  
在 ① 式两端左边乘 $A$，得  
$$k_1A\alpha_1+k_2A\alpha_2+k_3A\alpha_3=0,$$  
即  
$$-k_1\alpha_1+k_2\alpha_2+k_3\alpha_2+k_3\alpha_3=0,$$  
整理得  
$$-k_1\alpha_1+(k_2+k_3)\alpha_2+k_3\alpha_3=0, \qquad ②$$  
① $-$ ②，得  
$$2k_1\alpha_1-k_3\alpha_2=0.$$  
由 $\alpha_1$，$\alpha_2$ 线性无关知，$k_1=k_3=0$，代入 ① 式，有 $k_2\alpha_2=0$，因为 $\alpha_2\neq 0$，故 $k_2=0$，于是 $\alpha_1$，$\alpha_2$，$\alpha_3$ 线性无关，即 $P$ 可逆.  
(2) $$\begin{aligned}AP=A[\alpha_1,\alpha_2,\alpha_3]&=[-\alpha_1,\alpha_2,\alpha_2+\alpha_3]\\&=[\alpha_1,\alpha_2,\alpha_3]\begin{bmatrix}-1&0&0\\0&1&1\\0&0&1\end{bmatrix}\overset{\text{记}}{=}PB,\end{aligned}$$  
故 $P^{-1}AP=B$，$|A|=|B|=-1$，则  
$$P^{-1}A^*P=P^{-1}|A|A^{-1}P=-P^{-1}A^{-1}P=-(P^{-1}AP)^{-1}=-B^{-1}=\begin{bmatrix}1&0&0\\0&-1&1\\0&0&-1\end{bmatrix}.$$

---

**07.**（填空题）设向量组 $\alpha, A\alpha, A^2\alpha$ 线性无关，其中 $A$ 为 3 阶矩阵，$\alpha$ 为 3 维非零列向量，且 $A^3\alpha = 3A\alpha - 2A^2\alpha$，则 $A$ 的特征值为 \_\_\_\_\_\_.

**答案**：0，1，$-3$

**解析**：令 $P=[\alpha,A\alpha,A^2\alpha]$，因为 $\alpha$，$A\alpha$，$A^2\alpha$ 线性无关，所以 $P$ 可逆，且  
$$AP=[A\alpha,A^2\alpha,A^3\alpha]=[A\alpha,A^2\alpha,3A\alpha-2A^2\alpha]=[\alpha,A\alpha,A^2\alpha]\begin{bmatrix}0&0&0\\1&0&3\\0&1&-2\end{bmatrix}=PB,$$  
其中 $B=\begin{bmatrix}0&0&0\\1&0&3\\0&1&-2\end{bmatrix}$，则 $A=PBP^{-1}$，即 $A$ 与 $B$ 相似，从而 $A$，$B$ 有相同的特征值. 又  
$$|\lambda E-B|=\begin{vmatrix}\lambda&0&0\\-1&\lambda&-3\\0&-1&\lambda+2\end{vmatrix}=\lambda(\lambda-1)(\lambda+3)=0,$$  
知 $B$ 的特征值为 0，1，$-3$，故 $A$ 的特征值为 0，1，$-3$.

---

**08.**（选择题）设 $A, B$ 均为 $n$ 阶矩阵，$|B| \neq 0$，$\alpha$ 为 $n$ 维非零列向量，则“$\alpha$ 是 $AB$ 的特征向量”是“$B\alpha$ 是 $BA$ 的特征向量”的（　　）.

(A) 充分必要条件  
(B) 充分非必要条件  
(C) 必要非充分条件  
(D) 既非充分又非必要条件

**答案**：(A)

**解析**：充分性. 若 $AB\alpha=\lambda\alpha$，则 $BAB\alpha=B\lambda\alpha=\lambda B\alpha$.  
由 $\alpha\neq 0$，$B$ 可逆，故 $B\alpha\neq 0$. 故 $B\alpha$ 是 $BA$ 的特征向量.  
必要性. 若 $BAB\alpha=\lambda B\alpha=B\lambda\alpha$，由 $B$ 可逆，有 $AB\alpha=\lambda\alpha$，故 $\alpha$ 是 $AB$ 的特征向量.

---

**09.**（解答题）设 $\begin{bmatrix} x_n \\ y_n \end{bmatrix} = \begin{bmatrix} 1 & 2 \\ 4 & 3 \end{bmatrix} \begin{bmatrix} x_{n-1} \\ y_{n-1} \end{bmatrix}$.
（1）当 $\begin{cases} x_0 = 1, \\ y_0 = 2 \end{cases}$ 时，求 $x_{100}, y_{100}$；
（2）当 $\begin{cases} x_0 = 1, \\ y_0 = 1 \end{cases}$ 时，求 $x_{100}$.

**解析**：【分析】由递推关系得  
$$\begin{bmatrix}x_n\\y_n\end{bmatrix}=\begin{bmatrix}1&2\\4&3\end{bmatrix}\begin{bmatrix}x_{n-1}\\y_{n-1}\end{bmatrix}=\begin{bmatrix}1&2\\4&3\end{bmatrix}^2\begin{bmatrix}x_{n-2}\\y_{n-2}\end{bmatrix}=\cdots=\begin{bmatrix}1&2\\4&3\end{bmatrix}^n\begin{bmatrix}x_0\\y_0\end{bmatrix},$$  
即  
$$\begin{bmatrix}x_{100}\\y_{100}\end{bmatrix}=\begin{bmatrix}1&2\\4&3\end{bmatrix}^{100}\begin{bmatrix}x_0\\y_0\end{bmatrix}.$$  
【解析】设 $A=\begin{bmatrix}1&2\\4&3\end{bmatrix}$，则  
$$|\lambda E-A|=\begin{vmatrix}\lambda-1&-2\\-4&\lambda-3\end{vmatrix}=\lambda^2-4\lambda+3-8=(\lambda-5)(\lambda+1)=0,$$  
得 $\lambda_1=5$，$\lambda_2=-1$.  
当 $\lambda_1=5$ 时，由 $(\lambda_1E-A)x=\begin{bmatrix}4&-2\\-4&2\end{bmatrix}\begin{bmatrix}x_1\\x_2\end{bmatrix}=0$，得 $\xi_1=\begin{bmatrix}1\\2\end{bmatrix}$；  
当 $\lambda_2=-1$ 时，由 $(\lambda_2E-A)x=\begin{bmatrix}-2&-2\\-4&-4\end{bmatrix}\begin{bmatrix}x_1\\x_2\end{bmatrix}=0$，得 $\xi_2=\begin{bmatrix}1\\-1\end{bmatrix}$.  
(1) 当 $\begin{cases}x_0=1,\\y_0=2\end{cases}$ 时，记 $\eta_0=\begin{bmatrix}1\\2\end{bmatrix}$，且 $\eta_0=\xi_1$，则  
$$\eta_{100}=\begin{bmatrix}x_{100}\\y_{100}\end{bmatrix}=A^{100}\eta_0=A^{100}\xi_1=\lambda_1^{100}\xi_1=5^{100}\begin{bmatrix}1\\2\end{bmatrix},$$  
故 $x_{100}=5^{100}$，$y_{100}=2\times 5^{100}$.  
(2) 当 $\begin{cases}x_0=1,\\y_0=1\end{cases}$ 时，记 $\eta_0=\begin{bmatrix}1\\1\end{bmatrix}$，将 $\eta_0$ 用 $\xi_1$，$\xi_2$ 线性表示，得  
$$\begin{aligned}\eta_0=\begin{bmatrix}1\\1\end{bmatrix}&=\frac{1}{3}\left(\begin{bmatrix}1\\-1\end{bmatrix}+2\begin{bmatrix}1\\2\end{bmatrix}\right)=\frac{1}{3}(\xi_2+2\xi_1),\\\eta_{100}=\begin{bmatrix}x_{100}\\y_{100}\end{bmatrix}&=A^{100}\begin{bmatrix}x_0\\y_0\end{bmatrix}=A^{100}\frac{1}{3}(\xi_2+2\xi_1)\\&=\frac{1}{3}(-1)^{100}\begin{bmatrix}1\\-1\end{bmatrix}+\frac{2}{3}\times 5^{100}\begin{bmatrix}1\\2\end{bmatrix}\\&=\begin{bmatrix}\dfrac{1}{3}+\dfrac{2}{3}\times 5^{100}\\[2mm]-\dfrac{1}{3}+\dfrac{4}{3}\times 5^{100}\end{bmatrix}.\end{aligned}$$  
故  
$$x_{100}=\frac{1}{3}+\frac{2}{3}\times 5^{100}.$$  
【注】不必直接求出 $A^{100}$，利用 $A^n\xi=\lambda^n\xi$ 的关系可简化计算.

---
