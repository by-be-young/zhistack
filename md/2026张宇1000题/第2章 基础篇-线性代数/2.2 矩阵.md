# 2.2 矩阵

> 基础篇 · 线性代数｜原书「第2章 矩阵」｜共 17 题（选择题 8 · 填空题 9）

## 习题精选

**01.**（选择题）已知矩阵方程 $\boldsymbol{A}=\boldsymbol{B}\boldsymbol{C}$，其中 $\boldsymbol{A}=\begin{bmatrix} 1 & 1 & 1 \\ 1 & -1 & 0 \\ 0 & 1 & 1 \end{bmatrix}$，则 $\boldsymbol{B},\boldsymbol{C}$ 可以是（　）.

(A) $\begin{bmatrix} \frac{1}{\sqrt{2}} & \frac{1}{\sqrt{3}} & -\frac{1}{\sqrt{6}} \\ \frac{1}{\sqrt{2}} & -\frac{1}{\sqrt{3}} & \frac{1}{\sqrt{6}} \\ 0 & \frac{1}{\sqrt{3}} & \frac{2}{\sqrt{6}} \end{bmatrix},\begin{bmatrix} \sqrt{2} & 0 & 0 \\ 0 & \sqrt{3} & 0 \\ \frac{1}{\sqrt{2}} & \frac{2}{\sqrt{3}} & \frac{1}{\sqrt{6}} \end{bmatrix}$  
(B) $\begin{bmatrix} \frac{1}{\sqrt{2}} & \frac{1}{\sqrt{3}} & -\frac{1}{\sqrt{6}} \\ \frac{1}{\sqrt{3}} & -\frac{1}{\sqrt{3}} & \frac{1}{\sqrt{3}} \\ \frac{1}{\sqrt{6}} & \frac{1}{\sqrt{3}} & \frac{1}{\sqrt{2}} \end{bmatrix},\begin{bmatrix} \sqrt{2} & 0 & \frac{1}{\sqrt{2}} \\ 0 & \sqrt{3} & \frac{2}{\sqrt{3}} \\ 0 & 0 & \frac{1}{\sqrt{6}} \end{bmatrix}$  
(C) $\begin{bmatrix} \frac{1}{\sqrt{2}} & \frac{1}{\sqrt{3}} & -\frac{1}{\sqrt{6}} \\ \frac{1}{\sqrt{3}} & -\frac{1}{\sqrt{3}} & \frac{1}{\sqrt{3}} \\ \frac{1}{\sqrt{6}} & \frac{1}{\sqrt{3}} & \frac{1}{\sqrt{2}} \end{bmatrix},\begin{bmatrix} \sqrt{2} & 0 & 0 \\ 0 & \sqrt{3} & \frac{2}{\sqrt{3}} \\ 0 & 0 & \frac{1}{\sqrt{6}} \end{bmatrix}$  
(D) $\begin{bmatrix} \frac{1}{\sqrt{2}} & \frac{1}{\sqrt{3}} & -\frac{1}{\sqrt{6}} \\ \frac{1}{\sqrt{2}} & -\frac{1}{\sqrt{3}} & \frac{1}{\sqrt{6}} \\ 0 & \frac{1}{\sqrt{3}} & \frac{2}{\sqrt{6}} \end{bmatrix},\begin{bmatrix} \sqrt{2} & 0 & \frac{1}{\sqrt{2}} \\ 0 & \sqrt{3} & \frac{2}{\sqrt{3}} \\ 0 & 0 & \frac{1}{\sqrt{6}} \end{bmatrix}$

**答案**：(D)

**解析**：在考研范围内，可认为本题考查矩阵相乘的运算规则.  
$$\begin{pmatrix}\frac{1}{\sqrt{2}}&\frac{1}{\sqrt{3}}&-\frac{1}{\sqrt{6}}\\\frac{1}{\sqrt{2}}&-\frac{1}{\sqrt{3}}&\frac{1}{\sqrt{6}}\\0&\frac{1}{\sqrt{3}}&\frac{2}{\sqrt{6}}\end{pmatrix}\begin{pmatrix}\sqrt{2}&0&\frac{1}{\sqrt{2}}\\0&\sqrt{3}&\frac{2}{\sqrt{3}}\\0&0&\frac{1}{\sqrt{6}}\end{pmatrix}=\begin{pmatrix}1&1&1\\1&-1&0\\0&1&1\end{pmatrix},$$  
(D) 选项符合题意.  
事实上，(A) 选项中左边矩阵第 1 行乘右边矩阵第 1 列得 $1-\frac{\sqrt{3}}{6}\neq1$，不符合题意，排除；  
(B)，(C) 选项中左边矩阵第 3 行乘右边矩阵第 1 列得 $\frac{\sqrt{3}}{3}\neq0$，不符合题意，也排除.

---

**02.**（填空题）设 $\boldsymbol{A}=\begin{bmatrix} 0 & 0 & -1 \\ 0 & 1 & 0 \\ 1 & 0 & 0 \end{bmatrix}$，则 $\boldsymbol{A}^{13}=\underline{\quad\quad}$.

**答案**：$\begin{pmatrix}0&0&-1\\0&1&0\\1&0&0\end{pmatrix}$

**解析**：由于 $\boldsymbol{A}^{2}=\begin{pmatrix}-1&0&0\\0&1&0\\0&0&-1\end{pmatrix}$，则 $\boldsymbol{A}^{4}=\begin{pmatrix}1&0&0\\0&1&0\\0&0&1\end{pmatrix}=\boldsymbol{E}$，故  
$$\boldsymbol{A}^{13}=(\boldsymbol{A}^{4})^{3}\boldsymbol{A}=\boldsymbol{E}^{3}\boldsymbol{A}=\boldsymbol{A}=\begin{pmatrix}0&0&-1\\0&1&0\\1&0&0\end{pmatrix}.$$

---

**03.**（填空题）设 $\boldsymbol{B}=\begin{bmatrix} 0 & 1 & 0 & 0 \\ 0 & 0 & 1 & 0 \\ 0 & 0 & 0 & 1 \\ 0 & 0 & 0 & 0 \end{bmatrix}$，$\boldsymbol{A}=\boldsymbol{E}+\boldsymbol{B}+\boldsymbol{B}^2+\boldsymbol{B}^3$，则 $\boldsymbol{A}^{-1}=\underline{\quad\quad}$.

**答案**：$\begin{pmatrix}1&-1&0&0\\0&1&-1&0\\0&0&1&-1\\0&0&0&1\end{pmatrix}$

**解析**：容易验证，$\boldsymbol{B}^{4}=\boldsymbol{O}$，故  
$$\boldsymbol{A}(\boldsymbol{E}-\boldsymbol{B})=(\boldsymbol{E}+\boldsymbol{B}+\boldsymbol{B}^{2}+\boldsymbol{B}^{3})(\boldsymbol{E}-\boldsymbol{B})=\boldsymbol{E}-\boldsymbol{B}^{4}=\boldsymbol{E},$$  
从而 $\boldsymbol{A}^{-1}=\boldsymbol{E}-\boldsymbol{B}=\begin{pmatrix}1&-1&0&0\\0&1&-1&0\\0&0&1&-1\\0&0&0&1\end{pmatrix}$.

---

**04.**（填空题）已知 $\boldsymbol{A}=\begin{bmatrix} 1 & -1 \\ 1 & 0 \end{bmatrix}$，若 $(\boldsymbol{P}\boldsymbol{A})^2=\boldsymbol{P}\boldsymbol{A}$，$\boldsymbol{P}$ 为可逆矩阵，则 $\boldsymbol{P}=\underline{\quad\quad}$.

**答案**：$\begin{pmatrix}0&1\\-1&1\end{pmatrix}$

**解析**：由 $\boldsymbol{A},\boldsymbol{P}$ 均可逆，$(\boldsymbol{PA})^{2}=\boldsymbol{PA}$，则 $\boldsymbol{PA}(\boldsymbol{PA}-\boldsymbol{E})=\boldsymbol{O}$，知 $\boldsymbol{PA}=\boldsymbol{E}$，于是  
$$\boldsymbol{P}=\boldsymbol{A}^{-1}=\begin{pmatrix}0&1\\-1&1\end{pmatrix}.$$

---

**05.**（填空题）设 $\boldsymbol{A},\boldsymbol{B}$ 都是 3 阶矩阵，若 $|\boldsymbol{A}|=-3$，$|\boldsymbol{B}|=4$，$\boldsymbol{C}=\begin{bmatrix} 2\boldsymbol{A}^{*} & (\boldsymbol{A}\boldsymbol{B})^{*} \\ \boldsymbol{O} & \boldsymbol{B}^{-1} \end{bmatrix}$，则 $|\boldsymbol{C}|=\underline{\quad\quad}$.

**答案**：18

**解析**：

$$|\boldsymbol{C}|=\begin{vmatrix}2\boldsymbol{A}^{*}&(\boldsymbol{AB})^{*}\\\boldsymbol{O}&\boldsymbol{B}^{-1}\end{vmatrix}=|2\boldsymbol{A}^{*}||\boldsymbol{B}^{-1}|=\frac{2^{3}|\boldsymbol{A}|^{2}}{|\boldsymbol{B}|}=\frac{8\times(-3)^{2}}{4}=18.$$

---

**06.**（选择题）设 $\boldsymbol{A}$ 为 2 阶方阵，$\boldsymbol{B}$ 为 3 阶方阵，$|\boldsymbol{A}|=2$，$|\boldsymbol{B}|=3$，$\boldsymbol{C}=\begin{bmatrix} \boldsymbol{O} & \boldsymbol{A} \\ \boldsymbol{B} & \boldsymbol{O} \end{bmatrix}$，则 $\boldsymbol{C}^{*}=$（　）.

(A) $\begin{bmatrix} \boldsymbol{O} & -3\boldsymbol{A}^{*} \\ -2\boldsymbol{B}^{*} & \boldsymbol{O} \end{bmatrix}$  
(B) $\begin{bmatrix} \boldsymbol{O} & 3\boldsymbol{A}^{*} \\ 2\boldsymbol{B}^{*} & \boldsymbol{O} \end{bmatrix}$  
(C) $\begin{bmatrix} \boldsymbol{O} & -2\boldsymbol{B}^{*} \\ -3\boldsymbol{A}^{*} & \boldsymbol{O} \end{bmatrix}$  
(D) $\begin{bmatrix} \boldsymbol{O} & 2\boldsymbol{B}^{*} \\ 3\boldsymbol{A}^{*} & \boldsymbol{O} \end{bmatrix}$

**答案**：(D)

**解析**：$|\boldsymbol{C}|=(-1)^{2\times3}|\boldsymbol{A}||\boldsymbol{B}|=|\boldsymbol{A}||\boldsymbol{B}|$，$\boldsymbol{C}^{-1}=\begin{pmatrix}\boldsymbol{O}&\boldsymbol{B}^{-1}\\\boldsymbol{A}^{-1}&\boldsymbol{O}\end{pmatrix}$，故  
$$\boldsymbol{C}^{*}=|\boldsymbol{C}|\boldsymbol{C}^{-1}=|\boldsymbol{A}||\boldsymbol{B}|\begin{pmatrix}\boldsymbol{O}&\boldsymbol{B}^{-1}\\\boldsymbol{A}^{-1}&\boldsymbol{O}\end{pmatrix}=\begin{pmatrix}\boldsymbol{O}&|\boldsymbol{A}||\boldsymbol{B}|\boldsymbol{B}^{-1}\\|\boldsymbol{A}||\boldsymbol{B}|\boldsymbol{A}^{-1}&\boldsymbol{O}\end{pmatrix}=\begin{pmatrix}\boldsymbol{O}&2\boldsymbol{B}^{*}\\3\boldsymbol{A}^{*}&\boldsymbol{O}\end{pmatrix}.$$

---

**07.**（填空题）设矩阵 $\boldsymbol{A}=\begin{bmatrix} 1 & 2 & 4 \\ 0 & 1 & 5 \\ 0 & 0 & 3 \end{bmatrix}$，$\boldsymbol{B}=\begin{bmatrix} 1 & 0 & 0 \\ 3 & 1 & 0 \\ 4 & 5 & 1 \end{bmatrix}$，则 $|\boldsymbol{A}^{-1}\boldsymbol{B}^{*}-\boldsymbol{A}^{*}\boldsymbol{B}^{-1}|=\underline{\quad\quad}$.

**答案**：$-\dfrac{8}{3}$

**解析**：由题设 $|\boldsymbol{A}|=3$，$|\boldsymbol{B}|=1$，所以 $\boldsymbol{A}^{*}=|\boldsymbol{A}|\boldsymbol{A}^{-1}=3\boldsymbol{A}^{-1}$，$\boldsymbol{B}^{*}=|\boldsymbol{B}|\boldsymbol{B}^{-1}=\boldsymbol{B}^{-1}$，故  
$$|\boldsymbol{A}^{-1}\boldsymbol{B}^{*}-\boldsymbol{A}^{*}\boldsymbol{B}^{-1}|=|\boldsymbol{A}^{-1}\boldsymbol{B}^{-1}-3\boldsymbol{A}^{-1}\boldsymbol{B}^{-1}|=|-2\boldsymbol{A}^{-1}\boldsymbol{B}^{-1}|=(-2)^{3}|\boldsymbol{A}^{-1}||\boldsymbol{B}^{-1}|=-\frac{8}{3}.$$  
【注】本题如果通过求逆矩阵与伴随矩阵得到 $\boldsymbol{A}^{-1}\boldsymbol{B}^{*}-\boldsymbol{A}^{*}\boldsymbol{B}^{-1}$，再求行列式，计算量会非常大. 所以要先化简，再计算行列式，同时要注意 $|\boldsymbol{A}+\boldsymbol{B}|\neq|\boldsymbol{A}|+|\boldsymbol{B}|$.

---

**08.**（选择题）设 $\boldsymbol{A},\boldsymbol{B}$ 为 3 阶矩阵，且 $\boldsymbol{A}\boldsymbol{B}=\begin{bmatrix} 0 & 1 & 0 \\ 1 & 0 & 0 \\ 0 & 0 & 1 \end{bmatrix}$，则必有（　）.

(A) 互换矩阵 $\boldsymbol{A}^{-1}$ 的第 1,2 行得矩阵 $\boldsymbol{B}$  
(B) 互换矩阵 $\boldsymbol{A}^{-1}$ 的第 1,2 列得矩阵 $\boldsymbol{B}^{-1}$  
(C) 互换矩阵 $\boldsymbol{A}$ 的第 1,2 行得矩阵 $\boldsymbol{B}^{-1}$  
(D) 互换矩阵 $\boldsymbol{A}$ 的第 1,2 列得矩阵 $\boldsymbol{B}^{-1}$

**答案**：(C)

**解析**：由 $\boldsymbol{AB}=\begin{pmatrix}0&1&0\\1&0&0\\0&0&1\end{pmatrix}$，所以 $\begin{pmatrix}0&1&0\\1&0&0\\0&0&1\end{pmatrix}\boldsymbol{A}=\boldsymbol{B}^{-1}$，故互换矩阵 $\boldsymbol{A}$ 的第 1,2 行得矩阵 $\boldsymbol{B}^{-1}$，选项 (C) 正确.  
现举例说明选项 (A)，(B)，(D) 不正确.  
当 $\boldsymbol{A}=\begin{pmatrix}1&2&0\\0&1&0\\0&0&1\end{pmatrix}$，$\boldsymbol{B}=\begin{pmatrix}-2&1&0\\1&0&0\\0&0&1\end{pmatrix}$，满足 $\boldsymbol{AB}=\begin{pmatrix}0&1&0\\1&0&0\\0&0&1\end{pmatrix}$.  
互换 $\boldsymbol{A}^{-1}=\begin{pmatrix}1&-2&0\\0&1&0\\0&0&1\end{pmatrix}$ 的第 1,2 行得矩阵 $\begin{pmatrix}0&1&0\\1&-2&0\\0&0&1\end{pmatrix}\neq\boldsymbol{B}$，从而选项 (A) 不正确.  
互换 $\boldsymbol{A}^{-1}=\begin{pmatrix}1&-2&0\\0&1&0\\0&0&1\end{pmatrix}$ 的第 1,2 列得矩阵 $\begin{pmatrix}-2&1&0\\1&0&0\\0&0&1\end{pmatrix}\neq\boldsymbol{B}^{-1}=\begin{pmatrix}0&1&0\\1&2&0\\0&0&1\end{pmatrix}$，从而选项 (B) 不正确.  
互换矩阵 $\boldsymbol{A}=\begin{pmatrix}1&2&0\\0&1&0\\0&0&1\end{pmatrix}$ 的第 1,2 列得矩阵 $\begin{pmatrix}2&1&0\\1&0&0\\0&0&1\end{pmatrix}\neq\boldsymbol{B}^{-1}=\begin{pmatrix}0&1&0\\1&2&0\\0&0&1\end{pmatrix}$，从而选项 (D) 不正确.

---

**09.**（选择题）设 $\boldsymbol{A}$ 为 3 阶矩阵，将 $\boldsymbol{A}$ 的第 1 行加到第 2 行得到 $\boldsymbol{B}$，再将 $\boldsymbol{B}$ 的第 2 列的 $-1$ 倍加到第 1 列得到 $\boldsymbol{C}$，记 $\boldsymbol{P}=\begin{bmatrix} 1 & 1 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}$，则 $\boldsymbol{C}=$（　）.

(A) $\boldsymbol{P}^{-1}\boldsymbol{A}\boldsymbol{P}$  
(B) $\boldsymbol{P}\boldsymbol{A}\boldsymbol{P}^{-1}$  
(C) $\boldsymbol{P}^{\mathrm{T}}\boldsymbol{A}\boldsymbol{P}$  
(D) $\boldsymbol{P}^{\mathrm{T}}\boldsymbol{A}(\boldsymbol{P}^{\mathrm{T}})^{-1}$

**答案**：(D)

**解析**：令 $\boldsymbol{Q}=\begin{pmatrix}1&0&0\\-1&1&0\\0&0&1\end{pmatrix}$，则由题设知，$\boldsymbol{C}=\boldsymbol{P}^{\mathrm{T}}\boldsymbol{A}\boldsymbol{Q}$. 容易验证：$(\boldsymbol{P}^{\mathrm{T}})^{-1}=\boldsymbol{Q}$. 故 $\boldsymbol{C}=\boldsymbol{P}^{\mathrm{T}}\boldsymbol{A}(\boldsymbol{P}^{\mathrm{T}})^{-1}$.

---

**10.**（选择题）设 3 阶矩阵 $\boldsymbol{A}$ 与 $\boldsymbol{B}$ 等价，则下列结论正确的是（　）.

(A) 存在可逆矩阵 $\boldsymbol{P}$，使得 $\boldsymbol{P}\boldsymbol{A}=\boldsymbol{B}$  
(B) 存在可逆矩阵 $\boldsymbol{Q}$，使得 $\boldsymbol{A}\boldsymbol{Q}=\boldsymbol{B}$  
(C) 若 $r(\boldsymbol{A})=2$，$\boldsymbol{A}$ 可经初等行变换化为矩阵 $\boldsymbol{B}$  
(D) 若 $r(\boldsymbol{A})=3$，$\boldsymbol{A}$ 可经初等列变换化为矩阵 $\boldsymbol{B}$

**答案**：(D)

**解析**：当 $\boldsymbol{A}=\begin{pmatrix}1&0&0\\0&1&0\\0&0&0\end{pmatrix}$，$\boldsymbol{B}=\begin{pmatrix}0&1&0\\0&0&1\\0&0&0\end{pmatrix}$ 时，矩阵 $\boldsymbol{A}$ 不能经初等行变换化为矩阵 $\boldsymbol{B}$，也不存在可逆矩阵 $\boldsymbol{P}$，使得 $\boldsymbol{PA}=\boldsymbol{B}$，从而选项 (A)，(C) 不正确.  
当 $\boldsymbol{A}=\begin{pmatrix}1&0&0\\0&1&0\\0&0&0\end{pmatrix}$，$\boldsymbol{B}=\begin{pmatrix}0&0&0\\0&1&0\\1&0&0\end{pmatrix}$ 时，矩阵 $\boldsymbol{A}$ 不能经初等列变换化为矩阵 $\boldsymbol{B}$，也不存在可逆矩阵 $\boldsymbol{Q}$，使得 $\boldsymbol{AQ}=\boldsymbol{B}$，从而选项 (B) 不正确.  
若 $r(\boldsymbol{A})=3$，则 $\boldsymbol{A}$ 为可逆矩阵，由于 $\boldsymbol{A}$ 与 $\boldsymbol{B}$ 等价，$\boldsymbol{B}$ 也为可逆矩阵，从而 $\boldsymbol{A}$ 与 $\boldsymbol{B}$ 均可通过初等列变换化为单位矩阵，故 $\boldsymbol{A}$ 可经初等列变换化为矩阵 $\boldsymbol{B}$，从而选项 (D) 正确.  
【注】注意当矩阵 $\boldsymbol{A}$ 与矩阵 $\boldsymbol{B}$ 等价时，存在可逆矩阵 $\boldsymbol{P},\boldsymbol{Q}$，使得 $\boldsymbol{PAQ}=\boldsymbol{B}$，此时 $\boldsymbol{A}$ 经初等行变换与初等列变换可以化为矩阵 $\boldsymbol{B}$.

---

**11.**（选择题）将 3 阶方阵 $\boldsymbol{A}$ 的第 1 行的 2 倍加到第 2 行得到矩阵 $\boldsymbol{B}$，将 3 阶方阵 $\boldsymbol{C}$ 的第 3 列的 $-3$ 倍加到第 1 列得到矩阵 $\boldsymbol{D}$. 若 $\boldsymbol{B}\boldsymbol{D}=\begin{bmatrix} 1 & 0 & 0 \\ 0 & 2 & 0 \\ 0 & 0 & 3 \end{bmatrix}$，则 $\boldsymbol{A}\boldsymbol{C}=$（　）.

(A) $\begin{bmatrix} 1 & 0 & 0 \\ 2 & 2 & 0 \\ -9 & 0 & 3 \end{bmatrix}$  
(B) $\begin{bmatrix} 1 & 0 & 0 \\ -2 & 2 & 0 \\ 9 & 0 & 3 \end{bmatrix}$  
(C) $\begin{bmatrix} -3 & 0 & 0 \\ -6 & 2 & 0 \\ 0 & 0 & 3 \end{bmatrix}$  
(D) $\begin{bmatrix} 1 & 0 & 0 \\ -2 & 2 & 0 \\ -1 & 0 & 3 \end{bmatrix}$

**答案**：(B)

**解析**：记 $\boldsymbol{E}_{ij}(k)$ 为将单位矩阵 $\boldsymbol{E}$ 的第 $j$ 行的 $k$ 倍加到第 $i$ 行（或第 $i$ 列的 $k$ 倍加到第 $j$ 列）得到的初等矩阵，则 $[\boldsymbol{E}_{ij}(k)]^{-1}=\boldsymbol{E}_{ij}(-k)$.  
由题意知，$\boldsymbol{B}=\boldsymbol{E}_{21}(2)\boldsymbol{A}$，$\boldsymbol{D}=\boldsymbol{C}\boldsymbol{E}_{31}(-3)$，故  
$$\boldsymbol{A}=[\boldsymbol{E}_{21}(2)]^{-1}\boldsymbol{B}=\boldsymbol{E}_{21}(-2)\boldsymbol{B},\boldsymbol{C}=\boldsymbol{D}[\boldsymbol{E}_{31}(-3)]^{-1}=\boldsymbol{D}\boldsymbol{E}_{31}(3).$$  
于是，  
$$\boldsymbol{AC}=\boldsymbol{E}_{21}(-2)\boldsymbol{BD}\boldsymbol{E}_{31}(3)=\begin{pmatrix}1&0&0\\-2&1&0\\0&0&1\end{pmatrix}\begin{pmatrix}1&0&0\\0&2&0\\0&0&3\end{pmatrix}\begin{pmatrix}1&0&0\\0&1&0\\3&0&1\end{pmatrix}=\begin{pmatrix}1&0&0\\-2&2&0\\0&0&3\end{pmatrix}\begin{pmatrix}1&0&0\\0&1&0\\3&0&1\end{pmatrix}=\begin{pmatrix}1&0&0\\-2&2&0\\9&0&3\end{pmatrix}.$$

---

**12.**（选择题）设 $\boldsymbol{A},\boldsymbol{B}$ 是 3 阶矩阵，$\boldsymbol{A}$ 是非零矩阵，且满足 $\boldsymbol{A}\boldsymbol{B}=\boldsymbol{O}$，$\boldsymbol{B}=\begin{bmatrix} 1 & -1 & 1 \\ 2a & 1-a & 2a \\ a & -a & a^2-2 \end{bmatrix}$，则（　）.

(A) $a=-1$，必有 $r(\boldsymbol{A})=1$  
(B) $a=2$，必有 $r(\boldsymbol{A})=2$  
(C) $a=-1$，必有 $r(\boldsymbol{A})=2$  
(D) $a=2$，必有 $r(\boldsymbol{A})=1$

**答案**：(D)

**解析**：由 $\boldsymbol{AB}=\boldsymbol{O}$，知 $r(\boldsymbol{A})+r(\boldsymbol{B})\leqslant3$. 又 $r(\boldsymbol{A})>0$，  
$$\boldsymbol{B}=\begin{pmatrix}1&-1&1\\2a&1-a&2a\\a&-a&a^{2}-2\end{pmatrix}\to\begin{pmatrix}1&-1&1\\0&a+1&0\\0&0&(a+1)(a-2)\end{pmatrix},$$  
故当 $a=-1$ 时，$r(\boldsymbol{B})=1$，$r(\boldsymbol{A})=1$ 或 $r(\boldsymbol{A})=2$，因此选项 (A)，(C) 不正确；当 $a=2$ 时，$r(\boldsymbol{B})=2$，必有 $r(\boldsymbol{A})=1$，因此选项 (D) 正确，选项 (B) 不正确.

---

**13.**（选择题）设 $\boldsymbol{A},\boldsymbol{B},\boldsymbol{C}$ 均是 3 阶方阵，满足 $\boldsymbol{A}\boldsymbol{B}=\boldsymbol{C}$，其中 $\boldsymbol{B}=\begin{bmatrix} 1 & 2 & 2 \\ 2 & 1 & 1 \\ -2 & -1 & a \end{bmatrix}$，$\boldsymbol{C}=\begin{bmatrix} 0 & 0 & 0 \\ 2 & 1 & 1 \\ 0 & 0 & 0 \end{bmatrix}$，则必有（　）.

(A) $a=-1$ 时，$r(\boldsymbol{A})=1$  
(B) $a=-1$ 时，$r(\boldsymbol{A})=2$  
(C) $a\neq -1$ 时，$r(\boldsymbol{A})=1$  
(D) $a\neq -1$ 时，$r(\boldsymbol{A})=2$

**答案**：(C)

**解析**：显然 $r(\boldsymbol{C})=1$，且  
$$\boldsymbol{B}=\begin{pmatrix}1&2&2\\2&1&1\\-2&-1&a\end{pmatrix}\to\begin{pmatrix}1&2&2\\0&-3&-3\\0&3&a+4\end{pmatrix}\to\begin{pmatrix}1&2&2\\0&1&1\\0&0&a+1\end{pmatrix},$$  
当 $a\neq-1$ 时，有 $r(\boldsymbol{B})=3$，即 $\boldsymbol{B}$ 可逆，因为 $\boldsymbol{AB}=\boldsymbol{C}$，故 $r(\boldsymbol{A})=r(\boldsymbol{AB})=r(\boldsymbol{C})=1$. 故应选 (C).  
因为 (C) 成立，所以 (D) 显然不成立. (A)，(B) 也不成立，可举反例如下.  
当 $a=-1$ 时，可取 $\boldsymbol{A}=\begin{pmatrix}0&0&0\\0&1&0\\0&0&0\end{pmatrix}$，有 $\boldsymbol{AB}=\boldsymbol{C}$，此时 $r(\boldsymbol{A})=1$；也可取 $\boldsymbol{A}=\begin{pmatrix}0&0&0\\0&1&0\\0&1&1\end{pmatrix}$，也有 $\boldsymbol{AB}=\boldsymbol{C}$，此时 $r(\boldsymbol{A})=2$.

---

**14.**（填空题）设 2 阶正交矩阵 $\boldsymbol{A}$ 的主对角线元素满足 $a_{11}+2=a_{22}$，则 $\boldsymbol{A}=\underline{\quad\quad}$.

**答案**：$\begin{pmatrix}-1&0\\0&1\end{pmatrix}$

**解析**：因为矩阵 $\boldsymbol{A}$ 的主对角线元素满足 $a_{11}+2=a_{22}$，故可设矩阵 $\boldsymbol{A}=\begin{pmatrix}a_{11}&b\\c&a_{11}+2\end{pmatrix}$. 由于矩阵 $\boldsymbol{A}$ 为正交矩阵，故 $\boldsymbol{AA}^{\mathrm{T}}=\boldsymbol{E}$，即 $a_{11}^{2}+b^{2}=c^{2}+(a_{11}+2)^{2}=1$，于是  
$$\begin{cases}a_{11}^{2}\leqslant1,\\(a_{11}+2)^{2}\leqslant1,\end{cases}\text{解得}\begin{cases}-1\leqslant a_{11}\leqslant1,\\-3\leqslant a_{11}\leqslant-1,\end{cases}$$  
故 $a_{11}=-1$，于是 $b=c=0$. 故 $\boldsymbol{A}=\begin{pmatrix}-1&0\\0&1\end{pmatrix}$.

---

**15.**（填空题）设 $\boldsymbol{A}$ 是 $n$ 阶矩阵，满足 $(\boldsymbol{A}-\boldsymbol{E})^5=\boldsymbol{O}$，则 $\boldsymbol{A}^{-1}=\underline{\quad\quad}$.

**答案**：$\boldsymbol{A}^{4}-5\boldsymbol{A}^{3}+10\boldsymbol{A}^{2}-10\boldsymbol{A}+5\boldsymbol{E}$

**解析**：由题设条件  
$$(\boldsymbol{A}-\boldsymbol{E})^{5}=\boldsymbol{A}^{5}-5\boldsymbol{A}^{4}+10\boldsymbol{A}^{3}-10\boldsymbol{A}^{2}+5\boldsymbol{A}-\boldsymbol{E}=\boldsymbol{O},$$  
得  
$$\boldsymbol{A}(\boldsymbol{A}^{4}-5\boldsymbol{A}^{3}+10\boldsymbol{A}^{2}-10\boldsymbol{A}+5\boldsymbol{E})=\boldsymbol{E},$$  
知  
$$\boldsymbol{A}^{-1}=\boldsymbol{A}^{4}-5\boldsymbol{A}^{3}+10\boldsymbol{A}^{2}-10\boldsymbol{A}+5\boldsymbol{E}.$$

---

**16.**（填空题）设 $\boldsymbol{A}$ 是 $n$ 阶矩阵，满足 $\boldsymbol{A}^2=\boldsymbol{A}$，则 $(\boldsymbol{A}-2\boldsymbol{E})^3-3\boldsymbol{A}=\underline{\quad\quad}$.

**答案**：$4\boldsymbol{A}-8\boldsymbol{E}$

**解析**：由于 $\boldsymbol{A}^{2}=\boldsymbol{A}$，故 $\boldsymbol{A}^{3}=\boldsymbol{A}^{2}\boldsymbol{A}=\boldsymbol{AA}=\boldsymbol{A}$，  
$$\begin{aligned}(\boldsymbol{A}-2\boldsymbol{E})^{3}-3\boldsymbol{A}&=\boldsymbol{A}^{3}-3\boldsymbol{A}^{2}(2\boldsymbol{E})+3\boldsymbol{A}(2\boldsymbol{E})^{2}-(2\boldsymbol{E})^{3}-3\boldsymbol{A}\\&=\boldsymbol{A}-6\boldsymbol{A}+12\boldsymbol{A}-8\boldsymbol{E}-3\boldsymbol{A}\\&=7\boldsymbol{A}-8\boldsymbol{E}-3\boldsymbol{A}=4\boldsymbol{A}-8\boldsymbol{E}.\end{aligned}$$

---

**17.**（填空题）设 $\boldsymbol{A}$ 是 4 阶矩阵，满足 $\boldsymbol{A}^2=\boldsymbol{O}$，则 $r(\boldsymbol{A}^{*})=\underline{\quad\quad}$.

**答案**：0

**解析**：因为 $\boldsymbol{A}^{2}=\boldsymbol{O}$，故有 $r(\boldsymbol{A})+r(\boldsymbol{A})\leqslant4$，$r(\boldsymbol{A})\leqslant2$.  
$\boldsymbol{A}^{*}$ 由 $\boldsymbol{A}$ 中元素 $a_{ij}$ 的代数余子式（有正负号的 3 阶余子式）$A_{ij}$ 组成，而 $r(\boldsymbol{A})\leqslant2$，故 $A_{ij}=0(i,j=1,2,3,4)$，从而 $\boldsymbol{A}^{*}=\boldsymbol{O}$，故 $r(\boldsymbol{A}^{*})=0$.

---
