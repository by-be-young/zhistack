# 5.4 矩阵的秩

> 强化篇 · 线性代数｜原书「第4章 矩阵的秩」｜共 5 题（选择题 5）

## 习题精选

**01.**（选择题）设 $\boldsymbol{A}$ 是 3 阶非零矩阵，满足 $\boldsymbol{A}^2=\boldsymbol{A}$，且 $\boldsymbol{A}\neq\boldsymbol{E}$，则必有（　）.

(A) $r(\boldsymbol{A})=1$  
(B) $r(\boldsymbol{A}-\boldsymbol{E})=2$  
(C) $[r(\boldsymbol{A})-1][r(\boldsymbol{A}-\boldsymbol{E})-2]=0$  
(D) $[r(\boldsymbol{A})-1][r(\boldsymbol{A}-\boldsymbol{E})-1]=0$

**答案**：(D)

**解析**：已知 $A$ 是 3 阶非零矩阵，则 $A \neq O$，故 $r(A) \geqslant 1$. 又 $A \neq E$，则 $A-E \neq O$，故 $r(A-E) \geqslant 1$. 由 $A^2 = A$，得 $A(A-E) = O$，故 $r(A) + r(A-E) \leqslant 3$，又  
$$r(A) + r(A-E) = r(A) + r(E-A) \geqslant r(A+E-A) = r(E) = 3,$$  
故 $r(A) + r(A-E) = 3$. 所以 $r(A)$ 和 $r(A-E)$ 一个是 1，另一个是 2，但不知道哪一个是 1，故 (A)，(B)，(C) 均是错误的，正确选项是 (D).

---

**02.**（选择题）设 $\boldsymbol{A},\boldsymbol{B}$ 为 $n$ 阶实矩阵，则下列结论不成立的是（　）.

(A) $r([\boldsymbol{A}\quad\boldsymbol{A}\boldsymbol{B}])=r(\boldsymbol{A})$  
(B) $r([\boldsymbol{A}\boldsymbol{B}^{\mathrm{T}}\quad\boldsymbol{A}\boldsymbol{B}^{\mathrm{T}}\boldsymbol{B}])=r(\boldsymbol{A}\boldsymbol{B}^{\mathrm{T}})$  
(C) $r\left(\begin{bmatrix}\boldsymbol{B}\boldsymbol{A}\\\boldsymbol{B}^{\mathrm{T}}\boldsymbol{B}\boldsymbol{A}\end{bmatrix}\right)=r(\boldsymbol{A}\boldsymbol{B}^{\mathrm{T}})$  
(D) $r\left(\begin{bmatrix}\boldsymbol{A}^{\mathrm{T}}\boldsymbol{A}\\\boldsymbol{B}^{\mathrm{T}}\boldsymbol{A}\end{bmatrix}\right)=r(\boldsymbol{A})$

**答案**：(C)

**解析**：由 $[A \ \ AB] \to [A \ \ O]$，得 $r([A \ \ AB]) = r(A)$，(A) 正确.  
由 $[AB^{\mathrm{T}} \ \ AB^{\mathrm{T}}B] \to [AB^{\mathrm{T}} \ \ O]$，得 $r([AB^{\mathrm{T}} \ \ AB^{\mathrm{T}}B]) = r(AB^{\mathrm{T}})$，(B) 正确.  
由 $\begin{bmatrix} BA \\ B^{\mathrm{T}}BA \end{bmatrix} \to \begin{bmatrix} BA \\ O \end{bmatrix}$，得 $r\left(\begin{bmatrix} BA \\ B^{\mathrm{T}}BA \end{bmatrix}\right) = r(BA)$，但不一定有 $r(BA) = r(AB^{\mathrm{T}})$，故 (C) 不正确.  
由 $\begin{bmatrix} A^{\mathrm{T}}A \\ B^{\mathrm{T}}A \end{bmatrix} \xrightarrow{(*)} \begin{bmatrix} A \\ B^{\mathrm{T}}A \end{bmatrix} \to \begin{bmatrix} A \\ O \end{bmatrix}$，得 $r\left(\begin{bmatrix} A^{\mathrm{T}}A \\ B^{\mathrm{T}}A \end{bmatrix}\right) = r(A)$，(D) 正确.  
【注】(\*) 处是因为 $A^{\mathrm{T}}Ax = 0$，$Ax = 0$ 为同解方程组，则对应的行向量组等价，故可直接替换.

---

**03.**（选择题）已知 $\boldsymbol{A}$ 为 $n$ 阶矩阵，$\boldsymbol{E}$ 为 $n$ 阶单位矩阵，记矩阵 $\begin{bmatrix}\boldsymbol{O}&\boldsymbol{A}\\\boldsymbol{A}^{\mathrm{T}}&\boldsymbol{E}\end{bmatrix}$，$\begin{bmatrix}\boldsymbol{O}&\boldsymbol{A}^{\mathrm{T}}\boldsymbol{A}\\\boldsymbol{A}^{\mathrm{T}}&\boldsymbol{E}\end{bmatrix}$，$\begin{bmatrix}\boldsymbol{A}^{\mathrm{T}}&\boldsymbol{E}\\\boldsymbol{A}^{\mathrm{T}}\boldsymbol{A}\boldsymbol{A}^{\mathrm{T}}&\boldsymbol{A}^{\mathrm{T}}\boldsymbol{A}\end{bmatrix}$ 的秩分别为 $r_1,r_2,r_3$，则（　）.

(A) $r_1=r_2\geqslant r_3$  
(B) $r_1=r_2\leqslant r_3$  
(C) $r_1=r_3\geqslant r_2$  
(D) $r_1=r_3\leqslant r_2$

**答案**：(A)

**解析**：$\begin{bmatrix} O & A \\ A^{\mathrm{T}} & E \end{bmatrix} \xrightarrow{\text{第 2 行左边乘}(-A)\text{，加至第 1 行}} \begin{bmatrix} -AA^{\mathrm{T}} & O \\ A^{\mathrm{T}} & E \end{bmatrix} \xrightarrow{\text{第 2 列右边乘}(-A^{\mathrm{T}})\text{，加至第 1 列}} \begin{bmatrix} -AA^{\mathrm{T}} & O \\ O & E \end{bmatrix}$，故 $r_1 = r(-AA^{\mathrm{T}}) + n$.  
$\begin{bmatrix} O & A^{\mathrm{T}}A \\ A^{\mathrm{T}} & E \end{bmatrix} \xrightarrow{\text{第 2 行左边乘}(-A^{\mathrm{T}}A)\text{，加至第 1 行}} \begin{bmatrix} -A^{\mathrm{T}}AA^{\mathrm{T}} & O \\ A^{\mathrm{T}} & E \end{bmatrix} \xrightarrow{\text{第 2 列右边乘}(-A^{\mathrm{T}})\text{，加至第 1 列}} \begin{bmatrix} -A^{\mathrm{T}}AA^{\mathrm{T}} & O \\ O & E \end{bmatrix}$，故 $r_2 = r(-A^{\mathrm{T}}AA^{\mathrm{T}}) + n$.  
$\begin{bmatrix} A^{\mathrm{T}} & E \\ A^{\mathrm{T}}AA^{\mathrm{T}} & A^{\mathrm{T}}A \end{bmatrix} \xrightarrow{\text{第 2 列右边乘}(-A^{\mathrm{T}})\text{，加至第 1 列}} \begin{bmatrix} O & E \\ O & A^{\mathrm{T}}A \end{bmatrix} \xrightarrow{\text{第 1 行左边乘}(-A^{\mathrm{T}}A)\text{，加至第 2 行}} \begin{bmatrix} O & E \\ O & O \end{bmatrix}$，故 $r_3 = n$.  
因为  
$$r(A^{\mathrm{T}}) \geqslant r(A^{\mathrm{T}}AA^{\mathrm{T}}) \geqslant r(A^{\mathrm{T}}AA^{\mathrm{T}}A) = r\left[(A^{\mathrm{T}}A)^{\mathrm{T}}(A^{\mathrm{T}}A)\right] = r(A^{\mathrm{T}}A) = r(A^{\mathrm{T}}),$$  
故 $r(-AA^{\mathrm{T}}) = r(-A^{\mathrm{T}}A) = r(-A^{\mathrm{T}}AA^{\mathrm{T}}) \geqslant 0$，故 $r_1 = r_2 \geqslant r_3$.

---

**04.**（选择题）已知 $n$ 阶矩阵 $\boldsymbol{A},\boldsymbol{B},\boldsymbol{C}$ 满足 $\boldsymbol{A}\boldsymbol{B}\boldsymbol{C}=\boldsymbol{O}$，$\boldsymbol{E}$ 为 $n$ 阶单位矩阵，记矩阵 $\begin{bmatrix}\boldsymbol{O}&\boldsymbol{A}\\\boldsymbol{B}\boldsymbol{C}&\boldsymbol{E}\end{bmatrix}$，$\begin{bmatrix}\boldsymbol{A}\boldsymbol{B}&\boldsymbol{C}\\\boldsymbol{O}&\boldsymbol{E}\end{bmatrix}$，$\begin{bmatrix}\boldsymbol{E}&\boldsymbol{A}\boldsymbol{B}\\\boldsymbol{A}\boldsymbol{B}&\boldsymbol{O}\end{bmatrix}$ 的秩分别为 $r_1,r_2,r_3$，则（　）.

(A) $r_1\leqslant r_2\leqslant r_3$  
(B) $r_1\leqslant r_3\leqslant r_2$  
(C) $r_3\leqslant r_1\leqslant r_2$  
(D) $r_2\leqslant r_1\leqslant r_3$

**答案**：(B)

**解析**：对于 $\begin{bmatrix} O & A \\ BC & E \end{bmatrix}$，将分块矩阵的第 2 行左边乘 $(-A)$ 加至第 1 行，即  
$$\begin{bmatrix} E & -A \\ O & E \end{bmatrix}\begin{bmatrix} O & A \\ BC & E \end{bmatrix} = \begin{bmatrix} -ABC & O \\ BC & E \end{bmatrix} = \begin{bmatrix} O & O \\ BC & E \end{bmatrix},$$  
其秩 $r_1 = n$；  
对于 $\begin{bmatrix} AB & C \\ O & E \end{bmatrix}$，将分块矩阵的第 2 行左边乘 $(-C)$ 加至第 1 行，即  
$$\begin{bmatrix} E & -C \\ O & E \end{bmatrix}\begin{bmatrix} AB & C \\ O & E \end{bmatrix} = \begin{bmatrix} AB & O \\ O & E \end{bmatrix},$$  
其秩 $r_2 = r(AB) + n$；  
对于 $\begin{bmatrix} E & AB \\ AB & O \end{bmatrix}$，先将分块矩阵第 1 行左边乘 $(-AB)$ 加至第 2 行，即  
$$\begin{bmatrix} E & O \\ -AB & E \end{bmatrix}\begin{bmatrix} E & AB \\ AB & O \end{bmatrix} = \begin{bmatrix} E & AB \\ O & -ABAB \end{bmatrix},$$  
再将分块矩阵第 1 列右边乘 $(-AB)$ 加至第 2 列，即  
$$\begin{bmatrix} E & AB \\ O & -ABAB \end{bmatrix}\begin{bmatrix} E & -AB \\ O & E \end{bmatrix} = \begin{bmatrix} E & O \\ O & -ABAB \end{bmatrix},$$  
其秩 $r_3 = r(-ABAB) + n$.  
由于  
$$r(AB) \geqslant r(-ABAB) \geqslant 0,$$  
因此 $r_2 \geqslant r_3 \geqslant r_1$，故选 (B).

---

**05.**（选择题）设 $\boldsymbol{A},\boldsymbol{B},\boldsymbol{C}$ 均为 $n$ 阶矩阵，$r(\boldsymbol{A}\boldsymbol{B})\leqslant r(\boldsymbol{B}\boldsymbol{A})$，记 $\begin{bmatrix}\boldsymbol{O}&\boldsymbol{A}\boldsymbol{B}\\\boldsymbol{B}&\boldsymbol{B}\boldsymbol{C}\end{bmatrix}$，$\begin{bmatrix}\boldsymbol{B}&\boldsymbol{B}\boldsymbol{C}\\\boldsymbol{A}\boldsymbol{B}&\boldsymbol{O}\end{bmatrix}$，$\begin{bmatrix}\boldsymbol{B}\boldsymbol{A}&\boldsymbol{B}\boldsymbol{A}\boldsymbol{C}\\\boldsymbol{O}&\boldsymbol{B}\end{bmatrix}$ 的秩分别为 $r_1,r_2,r_3$，则（　）.

(A) $r_2\leqslant r_3\leqslant r_1$  
(B) $r_2\leqslant r_1\leqslant r_3$  
(C) $r_1\leqslant r_2\leqslant r_3$  
(D) $r_3\leqslant r_2\leqslant r_1$

**答案**：(B)

**解析**：$\begin{bmatrix} O & AB \\ B & BC \end{bmatrix} \xrightarrow{\text{第 1 列右边乘}(-C)\text{，加至第 2 列}} \begin{bmatrix} O & AB \\ B & O \end{bmatrix}$，故 $r_1 = r(B) + r(AB)$；  
$\begin{bmatrix} B & BC \\ AB & O \end{bmatrix} \xrightarrow{\text{第 1 行左边乘}(-A)\text{，加至第 2 行}} \begin{bmatrix} B & BC \\ O & -ABC \end{bmatrix} \xrightarrow{\text{第 1 列右边乘}(-C)\text{，加至第 2 列}} \begin{bmatrix} B & O \\ O & -ABC \end{bmatrix}$，故 $r_2 = r(B) + r(-ABC) = r(B) + r(ABC)$；  
$\begin{bmatrix} BA & BAC \\ O & B \end{bmatrix} \xrightarrow{\text{第 1 列右边乘}(-C)\text{，加至第 2 列}} \begin{bmatrix} BA & O \\ O & B \end{bmatrix}$，故 $r_3 = r(B) + r(BA)$.  
由于 $r(ABC) \leqslant r(AB)$，则有 $r_2 \leqslant r_1$，又 $r(AB) \leqslant r(BA)$，则有 $r_1 \leqslant r_3$，故 $r_2 \leqslant r_1 \leqslant r_3$.

---
