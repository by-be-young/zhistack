# 1.3 数列极限

> 基础篇 · 高等数学｜原书「第2章 数列极限」｜共 12 题（选择题 2 · 填空题 4 · 解答题 6）

## 习题精选

**01.**（选择题）$\lim_{n \to \infty}\left(\frac{4}{\pi}\arctan\frac{n}{n+1}\right)^{n} =$（　）.

(A) $\mathrm{e}^{-\frac{1}{2}}$  
(B) $\mathrm{e}^{-\frac{2}{\pi}}$  
(C) $\frac{\pi}{2}$  
(D) $\frac{2}{\pi}$

**答案**：(A)

**解析**：首先考虑极限  
$$\lim_{x \to +\infty}\left(\frac{4}{\pi}\arctan\frac{x}{x+1}\right)^{x}=\mathrm{e}^{\lim\limits_{x \to +\infty}x\ln\left(\frac{4}{\pi}\arctan\frac{x}{x+1}\right)}\xlongequal{x=\frac{1}{t}}\mathrm{e}^{\lim\limits_{t \to 0^{+}}\frac{\ln\frac{4}{\pi}+\ln\arctan\frac{1}{1+t}}{t}}=\mathrm{e}^{\lim\limits_{t \to 0^{+}}\frac{1}{\arctan\frac{1}{1+t}}\cdot\frac{-1}{(1+t)^{2}+1}}=\mathrm{e}^{-\frac{2}{\pi}},$$  
由函数极限与数列极限关系可知$\lim\limits_{n \to \infty}\left(\frac{4}{\pi}\arctan\frac{n}{n+1}\right)^{n}=\mathrm{e}^{-\frac{2}{\pi}}$.

---

**02.**（填空题）$\lim_{n \to \infty}\frac{n^{100}}{n^{100}-(n-1)^{100}} =$ \_\_\_\_\_\_.

**答案**：$\frac{1}{100}$

**解析**：

$$\lim_{n \to \infty}\frac{n^{99}}{n^{100}-(n-1)^{100}}=\lim_{n \to \infty}\frac{n^{99}}{n^{100}\left[1-\left(1-\frac{1}{n}\right)^{100}\right]}=-\lim_{n \to \infty}\frac{n^{99-100}}{\left(1-\frac{1}{n}\right)^{100}-1}=-\lim_{n \to \infty}\frac{\frac{1}{n}}{100\left(-\frac{1}{n}\right)}=\frac{1}{100}.$$

---

**03.**（填空题）设$\{a_n\}$非负有界，$b_n = \sum_{k=1}^{n}\frac{k}{a_k+n^{2}}$，则$\lim_{n \to \infty}\frac{1}{b_n} =$ \_\_\_\_\_\_.

**答案**：2

**解析**：因为$\{a_{n}\}$非负有界，故存在$M>m\geqslant 0$，使得对任意$n\in\mathrm{N}_{+}$，有$m\leqslant a_{n}\leqslant M$，故  
$$\frac{k}{n^{2}+M}\leqslant\frac{k}{n^{2}+a_{n}}\leqslant\frac{k}{n^{2}+m},$$  
$$\frac{\frac{n(n+1)}{2}}{n^{2}+M}=\sum_{k=1}^{n}\frac{k}{n^{2}+M}\leqslant\sum_{k=1}^{n}\frac{k}{n^{2}+a_{n}}\leqslant\sum_{k=1}^{n}\frac{k}{n^{2}+m}=\frac{\frac{n(n+1)}{2}}{n^{2}+m},$$  
又$\lim\limits_{n \to \infty}\frac{\frac{n(n+1)}{2}}{n^{2}+M}=\lim\limits_{n \to \infty}\frac{\frac{n(n+1)}{2}}{n^{2}+m}=\frac{1}{2}$，故$\lim\limits_{n \to \infty}b_{n}=\frac{1}{2}$，于是$\lim\limits_{n \to \infty}\frac{1}{b_{n}}=2$.

---

**04.**（解答题）设$x_0 > 0$，$x_{n+1} = \frac{1}{2}\left(x_n + \frac{a}{x_n}\right)$（$n=0,1,2,\cdots$），且$a>0$，证明$\lim_{n \to \infty}x_n$存在，并求此极限.

**解析**：【分析】根据极限存在准则，证明数列有极限，再由递推关系式求出极限值.  
【解析】由$x_{0}>0$，算术平均值不小于几何平均值，有  
$$x_{n+1}=\frac{1}{2}\left(x_{n}+\frac{a}{x_{n}}\right)\geqslant\sqrt{a}\ (n=0,1,2,\cdots),$$  
则  
$$\frac{x_{n+1}}{x_{n}}=\frac{1}{2}\left(1+\frac{a}{x_{n}^{2}}\right)\leqslant 1\ (n=0,1,2,\cdots).$$  
故数列$\{x_{n}\}$单调减少且有下界，于是根据极限存在准则，知$\lim\limits_{n \to \infty}x_{n}$存在.  
记$A=\lim\limits_{n \to \infty}x_{n}$，则  
$$A=\lim_{n \to \infty}x_{n+1}=\lim_{n \to \infty}\frac{1}{2}\left(x_{n}+\frac{a}{x_{n}}\right)=\frac{1}{2}\left(A+\frac{a}{A}\right),$$  
解得$A=\sqrt{a}$，即  
$$\lim_{n \to \infty}x_{n}=\sqrt{a}.$$

---

**05.**（填空题）当$0 \leqslant x \leqslant \frac{\pi}{2}$时，$\lim_{n \to \infty}\sqrt[n]{\sin^{n}x + \cos^{n}x} =$ \_\_\_\_\_\_.

**答案**：$\begin{cases}\cos x, & x\in\left[0,\frac{\pi}{4}\right),\\\sin x, & x\in\left[\frac{\pi}{4},\frac{\pi}{2}\right]\end{cases}$

**解析**：

$$\lim_{n \to \infty}\sqrt[n]{\sin^{n}x+\cos^{n}x}=\begin{cases}\cos x, & x\in\left[0,\frac{\pi}{4}\right),\\\sin x, & x\in\left[\frac{\pi}{4},\frac{\pi}{2}\right].\end{cases}$$

---

**06.**（填空题）$\lim_{n \to \infty}\sqrt[n]{1+|x|^{3n}} =$ \_\_\_\_\_\_.

**答案**：$\begin{cases}x^{3}, & x>1,\\1, & -1\leqslant x\leqslant 1,\\-x^{3}, & x<-1\end{cases}$

**解析**：当$x>1$时，$\lim\limits_{n \to \infty}\sqrt[n]{1+|x|^{3n}}=\lim\limits_{n \to \infty}\sqrt[n]{1+(x^{3})^{n}}=x^{3}$；  
当$|x|\leqslant 1$时，$\lim\limits_{n \to \infty}\sqrt[n]{1+|x|^{3n}}=1$；  
当$x<-1$时，$\lim\limits_{n \to \infty}\sqrt[n]{1+|x|^{3n}}=-x^{3}$.  
综上，$\lim\limits_{n \to \infty}\sqrt[n]{1+|x|^{3n}}=\begin{cases}x^{3}, & x>1,\\1, & -1\leqslant x\leqslant 1,\\-x^{3}, & x<-1.\end{cases}$

---

**07.**（选择题）设数列$\{x_n\}$满足$x_{n+1} = \ln x_n + 1$，$x_n > 0$，$n=1,2,\cdots$，则$\{x_n\}$（　）.

(A) 单调不减  
(B) 单调不增  
(C) 严格单增  
(D) 严格单减

**答案**：(B)

**解析**：当$x>0$时，由$x-1\geqslant\ln x$，知$x_{n+1}=\ln x_{n}+1\leqslant x_{n}$，即$x_{n+1}\leqslant x_{n}$，则数列$\{x_{n}\}$单调不增.  
【注】若$x_{n}=1$，得到$\{x_{n}\}$为常数数列.

---

**08.**（解答题）若对于数列$\{x_n\}$，存在常数$k(0<k<1)$，使得$|x_{n+1}-a| \leqslant k|x_n - a|$，$n=1,2,\cdots$. 证明$\{x_n\}$收敛于$a$.

**解析**：因为  
$$0\leqslant|x_{n+1}-a|\leqslant k|x_{n}-a|\leqslant k^{2}|x_{n-1}-a|\leqslant\cdots\leqslant k^{n}|x_{1}-a|,$$  
由于$\lim\limits_{n \to \infty}k^{n}=0$，根据夹逼准则，有$\lim\limits_{n \to \infty}|x_{n+1}-a|=0$，即$\{x_{n}\}$收敛于$a$.  
【注】这个是简化版的压缩映射原理一.

---

**09.**（解答题）若对于数列$\{x_n\}$，$x_{n+1} = f(x_n)$，$n=1,2,\cdots$，$f(x)$可导，$a$是$f(x)=x$的唯一解，且对任意的$x \in \mathbf{R}$，有$|f'(x)| \leqslant k < 1$. 证明$\{x_n\}$收敛于$a$.

**解析**：

$$|x_{n+1}-a|=|f(x_{n})-f(a)|\xlongequal{\text{拉格朗日中值定理}}|f'(\xi)||x_{n}-a|\leqslant k|x_{n}-a|,$$  
其中$\xi$介于$a$与$x_{n}$之间.由第8题知，$\{x_{n}\}$收敛于$a$.  
【注】这个是简化版的压缩映射原理二.

---

**10.**（解答题）设$a_n > 0$，$\lim_{n \to \infty}b_n = 0$，且$\mathrm{e}^{a_n} + a_n = \mathrm{e}^{b_n}$，$n=1,2,\cdots$，求$\lim_{n \to \infty}a_n$.

**解析**：$\mathrm{e}^{b_{n}}-\mathrm{e}^{a_{n}}=a_{n}>0$，又$\mathrm{e}^{x}$为单调递增函数，故$b_{n}>a_{n}>0$.又$\lim\limits_{n \to \infty}b_{n}=0$，根据夹逼准则，有$\lim\limits_{n \to \infty}a_{n}=0$.

---

**11.**（解答题）设$c = 2\ln(1+b)$，$b > a > 0$，且$a$是方程$x - 2\ln(1+x) = 0$的唯一非零解，证明$c > a$.

**解析**：由$y=2\ln(1+x)$是单调递增函数，$b>a>0$，得  
$$2\ln(1+b)>2\ln(1+a),$$  
即$c=2\ln(1+b)>2\ln(1+a)=a$，证毕.

---

**12.**（解答题）设单调递减数列$\{x_n\}$满足$x_{n+1} = 2\ln(1+x_n)$，$n=1,2,\cdots$，$x_1 > a > 0$，且$a$是$x - 2\ln(1+x) = 0$的唯一非零解，证明$\{x_n\}$收敛.

**解析**：已知$x_{1}>a>0$，设$x_{n}>a>0$，则$x_{n+1}=2\ln(1+x_{n})>2\ln(1+a)=a$，故$x_{n+1}>a>0$，即$\{x_{n}\}$有下界.  
又$\{x_{n}\}$单调递减，故由单调有界准则知，$\{x_{n}\}$收敛.

---
