# 4.3 一元函数微分学的概念

> 强化篇 · 高等数学｜原书「第3章 一元函数微分学的概念」｜共 25 题（选择题 11 · 填空题 3 · 解答题 11）

## 习题精选

**01.**（选择题）函数 $f(x) = (\mathrm{e}^x - 1)\mid x^3 - x^2 + x\mid$ 的不可导点的个数为（　）.

(A) 0  
(B) 1  
(C) 2  
(D) 3

**答案**：(A)

**解析**：$f(x)=(\mathrm{e}^x-1)\left|x^3-x^2+x\right|=\left(\mathrm{e}^x-1\right)|x|\left|x^2-x+1\right|.$  
显然 $\mathrm{e}^x-1$ 处处可导，而对任意的 $x$ 都有 $x^2-x+1>0$，即 $\left|x^2-x+1\right|=x^2-x+1$ 也处处可导，对于 $|x|$，除在 $x=0$ 处以外，处处可导，现考虑 $f(x)$ 在 $x=0$ 处是否可导，因  
$$\lim_{x \to 0}\frac{f(x)-f(0)}{x-0}=\lim_{x \to 0}\frac{\left(\mathrm{e}^x-1\right)|x|\left(x^2-x+1\right)}{x}=\lim_{x \to 0}\frac{\mathrm{e}^x-1}{x} \lim_{x \to 0}|x| \lim_{x \to 0}\left(x^2-x+1\right)=0,$$  
故 $f(x)$ 在 $x=0$ 处可导，且 $f'(0)=0$.

---

**02.**（选择题）设 $f(x + x_0) = \alpha f(x)$ 恒成立，$f'(0) = \beta$（$\alpha,\beta$ 为非零常数），则 $f(x)$ 在点 $x_0$ 处（　）.

(A) 可导且 $f'(x_0) = \alpha\beta$  
(B) 可导且 $f'(x_0) = \alpha$  
(C) 可导且 $f'(x_0) = \beta$  
(D) 不可导

**答案**：(A)

**解析**：因 $f'(x_0)=\lim_{x \to 0}\frac{f\left(x_0+x\right)-f\left(x_0\right)}{x}=\lim_{x \to 0}\frac{\alpha f(x)-f\left(x_0\right)}{x}$，而  
$$f'(0)=\lim_{x \to 0}\frac{f(0+x)-f(0)}{x}=\beta,$$  
即 $f(x)=f(0)+(\beta+\varepsilon)x$，其中 $\lim\limits_{x \to 0}\varepsilon=0$.  
故 $f'(x_0)=\lim_{x \to 0}\frac{\alpha\left[f(0)+(\beta+\varepsilon)x\right]-f\left(x_0\right)}{x}=\lim_{x \to 0}\frac{\alpha(\beta+\varepsilon)x+\alpha f(0)-f\left(x_0\right)}{x}$.  
对任意的 $x$，都有 $f\left(x+x_0\right)=\alpha f(x)$，取 $x=0$，有 $f\left(x_0\right)=\alpha f(0)$，因此，$f'(x_0)=\alpha\beta$，即选项 (A) 正确.

---

**03.**（选择题）设 $f(x) = \begin{cases} x^2\sin\dfrac{t}{x}, & x \neq 0, \\ 0, & x = 0, \end{cases}$ 其中 $t$ 为非零常数，则 $f(x)$ 在 $x = 0$ 处（　）.

(A) 不连续  
(B) 连续但不可导  
(C) 可导但 $f'(x)$ 不连续  
(D) 可导且 $f'(x)$ 连续

**答案**：(C)

**解析**：当 $x=0$ 时，$f(0)=0$. 当 $x \to 0$ 时，$f(x+0)=x^2\sin\frac{t}{x}$，又 $\left|\sin\frac{t}{x}\right|\leqslant 1$，故 $x^2\sin\frac{t}{x} \to 0$，从而 $f(x)$ 在 $x=0$ 处连续.  
又 $f'(0)=\lim_{x \to 0}\frac{f(0+x)-f(0)}{x}=\lim_{x \to 0}x\sin\frac{t}{x}=0$，  
所以 $f(x)$ 在 $x=0$ 处可导.  
而当 $x \neq 0$ 时，$f'(x)=2x\sin\frac{t}{x}-t\cos\frac{t}{x}$，故 $\lim_{x \to 0}f'(x)$ 不存在，所以 $f'(x)$ 在 $x=0$ 处不连续.

---

**04.**（选择题）设函数 $f(x)$ 在区间 $(-1, 1)$ 内有定义，且在点 $x = 0$ 处连续，则以下结论： ① 当 $\lim\limits_{x \to 0} \dfrac{f(x)}{\sqrt[3]{x}} = 0$ 时，$f(x)$ 在点 $x = 0$ 处可导； ② 当 $\lim\limits_{x \to 0} \dfrac{f(x)}{x^2} = 0$ 时，$f(x)$ 在点 $x = 0$ 处可导； ③ 当 $f(x)$ 在点 $x = 0$ 处可导时，$\lim\limits_{x \to 0} \dfrac{f(x)}{\sqrt[3]{x}} = 0$. 所有正确结论的序号为（　）.

(A) ①  
(B) ②  
(C) ②③  
(D) ①②

**答案**：(B)

**解析**：对于①，取 $f(x)=x^{\frac{2}{3}}$，则 $f(x)$ 在 $x=0$ 处连续但不可导，故①不正确；  
对于②，因 $\lim_{x \to 0}f(x)=f(0)$，又由 $\lim_{x \to 0}\frac{f(x)}{x^2}=0$，有 $f(0)=0$，则  
$$f'(0)=\lim_{x \to 0}\frac{f(x)-f(0)}{x-0}=\lim_{x \to 0}\frac{f(x)}{x}=\lim_{x \to 0}\frac{f(x)}{x^2} \cdot x=0,$$  
故②正确；  
对于③，取 $f(x)=1$，此时 $\lim_{x \to 0}\frac{f(x)}{\sqrt[3]{x}}=\infty$，故③不正确.

---

**05.**（选择题）设 $f(x) = \begin{cases} x^2\sin\dfrac{1}{x}, & x \neq 0, \\ 0, & x = 0, \end{cases}$ 记 $F(x) = g[f(x)]$，$g(x)$ 可导，则 $F(x)$ 在 $x = 0$ 处（　）.

(A) 不连续  
(B) 可导且 $F'(0) = 0$  
(C) 连续但不可导  
(D) 可导且 $F'(0) \neq 0$

**答案**：(B)

**解析**：$F'(0)=\lim_{x \to 0}\frac{F(x)-F(0)}{x-0}=\lim_{x \to 0}\frac{g\left(x^2\sin\frac{1}{x}\right)-g(0)}{x-0}$，记  
$$I_1=\left\{x \mid 0<|x|<\delta,\ |x| \neq \frac{1}{n\pi}, n=1,2, \cdots, \delta>0\right\},$$  
$$I_2=\left\{x \mid|x|=\frac{1}{n\pi}, n=1,2, \cdots\right\},$$  
则  
$$\lim_{\substack{x \in I_1 \\ x \to 0}}\frac{g\left(x^2\sin\frac{1}{x}\right)-g(0)}{x-0}=\lim_{\substack{x \in I_1 \\ x \to 0}}\frac{g\left(x^2\sin\frac{1}{x}\right)-g(0)}{x^2\sin\frac{1}{x}-0} \cdot \frac{x^2\sin\frac{1}{x}-0}{x-0}=g'(0) \cdot 0=0,$$  
$$\lim_{\substack{x \in I_2 \\ x \to 0}}\frac{g\left(x^2\sin\frac{1}{x}\right)-g(0)}{x-0}=\lim_{\substack{x \in I_2 \\ x \to 0}}\frac{g(0)-g(0)}{x-0}=0,$$  
综上，$F'(0)=0$.

---

**06.**（选择题）设函数 $f(x)$ 在 $(-1, 1)$ 内有定义，$f(0) = f'(0) = a > 0$，则 $\lim_{x \to 0} \dfrac{f(\sin x) - a}{\ln[f(x)] - \ln a} = ($　$)$.

(A) $\dfrac{1}{a}$  
(B) $a$  
(C) $\cos a$  
(D) $a\cos a$

**答案**：(B)

**解析**：因为 $\ln [f(x)]-\ln a=\ln \frac{f(x)}{a}$，所以  
$$\text{原式}=\lim_{x \to 0}\frac{f(\sin x)-f(0)}{\ln\left[1+\frac{f(x)}{a}-1\right]}$$  
$$=\lim_{x \to 0}\frac{f(\sin x)-f(0)}{\sin x-0} \cdot \frac{\sin x}{\frac{f(x)}{a}-1}$$  
$$=f'(0) \cdot \lim_{x \to 0}\frac{a x}{f(x)-a}$$  
$$=f'(0) \cdot \frac{a}{f'(0)}=a.$$

---

**07.**（解答题）设 $g(0) = g'(0) = 0$，$f(x) = \begin{cases} g(x)\sin\dfrac{1}{x}, & x \neq 0, \\ 0, & x = 0, \end{cases}$ 求 $f'(0)$.

**解析**：$f'(0)=\lim_{x \to 0}\frac{g(x)}{x}\sin\frac{1}{x}$，而 $\left|\frac{g(x)}{x}\sin\frac{1}{x}\right| \leqslant\left|\frac{g(x)}{x}\right|$，又 $\lim_{x \to 0}\left|\frac{g(x)}{x}\right|=\left|g'(0)\right|=0$，故 $f'(0)=0$.

---

**08.**（解答题）确定 $a, b$ 的值，使函数 $f(x) = \begin{cases} \sin ax, & x \leqslant 0, \\ \ln(1 + x) + b, & x > 0 \end{cases}$ 在 $(-\infty, +\infty)$ 内可导.

**解析**：$\lim_{x \to 0^-}f(x)=0$，$\lim_{x \to 0^+}f(x)=b$，因为 $f(x)$ 在 $(-\infty,+\infty)$ 内可导，故连续，所以 $b=0$. 根据导数定义有 $f_-'(0)=a$，$f_+'(0)=1$，则 $a=1$. 故 $a=1$，$b=0$.

---

**09.**（解答题）设函数 $f(x)$ 在 $x = a$ 的某个邻域内可导且 $f(a) = 0$. 若其绝对值函数 $\mid f(x)\mid$ 在 $x = a$ 处也可导，求 $f'(a)$ 的值，并说明理由.

**解析**：记 $g(x)=|f(x)|$，则  
$$g_+'(a)=\lim_{x \to 0^+}\frac{|f(a+x)|-|f(a)|}{x} \xlongequal{f(a)=0} \lim_{x \to 0^+}\left|\frac{f(a+x)-f(a)}{x}\right|=\left|f'(a)\right|,$$  
同理，$g_-'(a)=-\left|f'(a)\right|$，故由 $g(x)$ 的可导性只能有 $f'(a)=0$.

---

**10.**（解答题）设 $f(x) = \begin{cases} \dfrac{g(x) - \mathrm{e}^{-x}}{x}, & x \neq 0, \\ a, & x = 0, \end{cases}$ 其中 $g(x)$ 二阶连续可导，$g(0) = 1$，$g'(0) = -1$. (1) $a$ 为何值时，$f(x)$ 在 $(-\infty, +\infty)$ 上连续？ (2) 当 $f(x)$ 为连续函数时，$f(x)$ 是否可导？若可导，求 $f'(x)$.

**解析**：(1) 由于 $\lim_{x \to 0}f(x)=\lim_{x \to 0}\frac{g(x)-\mathrm{e}^{-x}}{x}=\lim_{x \to 0}\left[g'(x)+\mathrm{e}^{-x}\right]=g'(0)+1=a$，又 $g'(0)=-1$，故 $a=0$.  
(2) 由定义得  
$$f'(0)=\lim_{x \to 0}\frac{f(x)-f(0)}{x}=\lim_{x \to 0}\frac{g(x)-\mathrm{e}^{-x}}{x^2} \xlongequal{\text{洛必达法则}} \lim_{x \to 0}\frac{g'(x)+\mathrm{e}^{-x}}{2 x}$$  
$$=\frac{1}{2} \lim_{x \to 0}\left[\frac{g'(x)-g'(0)}{x}+\frac{\mathrm{e}^{-x}-1}{x}\right]=\frac{g''(0)-1}{2}.$$  
而 $x \neq 0$ 时显然有 $f'(x)=\frac{x\left[g'(x)+\mathrm{e}^{-x}\right]-\left[g(x)-\mathrm{e}^{-x}\right]}{x^2}$，故函数可导.  
因此 $f'(x)=\begin{cases}\frac{x\left[g'(x)+\mathrm{e}^{-x}\right]-\left[g(x)-\mathrm{e}^{-x}\right]}{x^2}, & x \neq 0, \\ \frac{g''(0)-1}{2}, & x=0.\end{cases}$

---

**11.**（解答题）设 $f(x)$ 有二阶连续导函数，且 $f(0) = 0$，令 $g(x) = \begin{cases} \dfrac{f(x)}{x}, & x \neq 0, \\ f'(0), & x = 0. \end{cases}$ (1) 求 $g'(x)$； (2) 讨论 $g'(x)$ 在点 $x = 0$ 处的连续性.

**解析**：(1) 作泰勒展开得 $f(x)=f(0)+f'(0)x+\frac{f''(\xi)}{2}x^2$（$\xi$ 介于 $0$ 与 $x$ 之间）. 因此  
$$\lim_{x \to 0}\frac{g(x)-g(0)}{x}=\lim_{x \to 0}\frac{f(x)-f'(0)x}{x^2}=\lim_{x \to 0}\frac{f''(\xi)}{2}=\frac{f''(0)}{2}\ (\text{也可用洛必达法则}).$$  
故 $g'(x)=\begin{cases}\frac{x f'(x)-f(x)}{x^2}, & x \neq 0, \\ \frac{f''(0)}{2}, & x=0.\end{cases}$  
(2) $g'(x)=\frac{x f'(x)-f(x)}{x^2}(x \neq 0)$，易见 $\lim_{x \to 0}g'(x) \xlongequal{\text{洛必达法则}} \frac{f''(0)}{2}=g'(0)$，故 $g'(x)$ 在 $x=0$ 处连续.

---

**12.**（解答题）设 $f(x) = \begin{cases} x\arctan\dfrac{1}{\sqrt{x}}, & x > 0, \\ \dfrac{\pi}{2}(\mathrm{e}^{\sin x} - 1), & x \leqslant 0, \end{cases}$ 讨论 $f(x)$ 在点 $x = 0$ 处的连续性和可导性；若可导，讨论其导函数 $f'(x)$ 在 $x = 0$ 处的连续性.

**解析**：函数在 $x=0$ 处显然左连续，而 $\lim_{x \to 0^+}f(x)=\frac{\pi}{2} \lim_{x \to 0^+}x=0=f(0)$，故函数 $f(x)$ 在 $x=0$ 处连续. 注意到单侧导数  
$$f_+‘(0)=\lim_{x \to 0^+}\frac{f(x)-f(0)}{x}=\lim_{x \to 0^+}\arctan\frac{1}{\sqrt{x}}=\frac{\pi}{2},$$  
$$f_-’(0)=\lim_{x \to 0^-}\frac{f(x)-f(0)}{x}=\frac{\pi}{2} \lim_{x \to 0^-}\frac{\mathrm{e}^{\sin x}-1}{x}=\frac{\pi}{2},$$  
故 $f(x)$ 在 $x=0$ 处可导，且 $f'(0)=\frac{\pi}{2}$. 故导函数 $f'(x)=\begin{cases}-\frac{\sqrt{x}}{2(x+1)}+\arctan\frac{1}{\sqrt{x}}, & x>0, \\ \frac{\pi}{2}, & x=0, \\ \frac{\pi}{2} \mathrm{e}^{\sin x}\cos x, & x<0,\end{cases}$ 易验证 $f'(x)$ 在 $x=0$ 处也连续.

---

**13.**（选择题）设 $f(x)$ 在 $x = a$ 处可导，则 $\mid f(x)\mid$ 在 $x = a$ 处不可导的充分必要条件是（　）.

(A) $f(a) = 0, f'(a) = 0$  
(B) $f(a) = 0, f'(a) \neq 0$  
(C) $f(a) \neq 0, f'(a) = 0$  
(D) $f(a) \neq 0, f'(a) \neq 0$

**答案**：(B)

**解析**：若 $f(a) \neq 0$，则存在 $x=a$ 的某邻域 $U(a)$，在该邻域内 $f(x)$ 与 $f(a)$ 同号. 于是推知，若 $f(a)>0$，则 $|f(x)|=f(x)$（当 $x \in U(a)$）；若 $f(a)<0$，则 $|f(x)|=-f(x)$. 总之，若 $f(a) \neq 0$，$|f(x)|$ 在 $x=a$ 处总可导.  
若 $f(a)=0$，则 $\lim_{x \to a}\frac{|f(x)|-|f(a)|}{x-a}=\lim_{x \to a}\frac{|f(x)|}{x-a}=\lim_{x \to a}\frac{|f(x)-f(a)|}{x-a}$，从而知  
$$\lim_{x \to a^{\pm}}\frac{|f(x)|-|f(a)|}{x-a}=\lim_{x \to a^{\pm}}\frac{|f(x)-f(a)|}{x-a}=\lim_{x \to a^{\pm}} \pm\left|\frac{f(x)-f(a)}{x-a}\right|=\pm\left|f'(a)\right|,$$  
其中 $x \to a^+$ 时取“$+$”，$x \to a^-$ 时取“$-$”，所以 $|f(x)|$ 在 $x=a$ 处可导的充要条件为 $\left|f'(a)\right|=0$，即 $f'(a)=0$.  
所以当且仅当 $f(a)=0$，$f'(a) \neq 0$ 时，$|f(x)|$ 在 $x=a$ 处不可导，选 (B).

---

**14.**（选择题）设 $f(x) = \begin{cases} (1 + x)^x - 1, & x > -1, x \neq 0, \\ 0, & x = 0, \end{cases}$ 则在 $x = 0$ 处（　）.

(A) $f(x)$ 连续，但 $f'(0)$ 不存在  
(B) $f'(0)$ 存在，但 $f'(x)$ 在 $x = 0$ 处不连续  
(C) $f'(x)$ 连续，但 $f''(0)$ 不存在  
(D) $f''(0)$ 存在

**答案**：(D)

**解析**：$f'(0)=\lim_{x \to 0}\frac{(1+x)^x-1}{x}=\lim_{x \to 0}\frac{\mathrm{e}^{x \ln (1+x)}-1}{x}=\lim_{x \to 0}\frac{x \ln (1+x)}{x}=0$，  
选项 (A) 错误.  
当 $x \neq 0$ 时，  
$$f'(x)=\left[\mathrm{e}^{x \ln (1+x)}-1\right]‘=\mathrm{e}^{x \ln (1+x)}\left[\ln (1+x)+\frac{x}{1+x}\right],$$  
$$\lim_{x \to 0}f’(x)=0=f'(0),$$  
选项 (B) 错误.  
$$f''(0)=\lim_{x \to 0}\frac{f'(x)-f'(0)}{x-0}=\lim_{x \to 0} \mathrm{e}^{x \ln (1+x)} \frac{(1+x)\ln (1+x)+x}{x(1+x)}$$  
$$=\lim_{x \to 0}\frac{(1+x)\ln (1+x)+x}{x+x^2} \xlongequal{\text{洛必达法则}} \lim_{x \to 0}\frac{\ln (1+x)+1+1}{1+2x}=2,$$  
所以选项 (C) 错误，(D) 正确.

---

**15.**（填空题）已知 $(1, 0)$ 在曲线 $y = f(x)$ 上，且曲线在该点与 $y = \ln(2x^2 - 1)$ 有公共的切线，则 $\lim_{n \to \infty} n\left[f\left(\dfrac{n + 1}{n}\right) - f\left(\dfrac{n + 2}{n}\right)\right] =$ \_\_\_\_\_\_.

**答案**：-4

**解析**：由题设知，$f'(1)=\left.\left[\ln\left(2x^2-1\right)\right]'\right|_{x=1}=\left.\frac{4x}{2x^2-1}\right|_{x=1}=4$. 于是，  
$$\lim_{n \to \infty} n\left[f\left(\frac{n+1}{n}\right)-f\left(\frac{n+2}{n}\right)\right]=\lim_{n \to \infty}\frac{f\left(1+\frac{1}{n}\right)-f\left(1+\frac{2}{n}\right)}{\frac{1}{n}}$$  
$$=\lim_{n \to \infty}\left[\frac{f\left(1+\frac{1}{n}\right)-f(1)}{\frac{1}{n}}-\frac{f\left(1+\frac{2}{n}\right)-f(1)}{\frac{1}{n}}\right]$$  
$$=\lim_{n \to \infty}\left[\frac{f\left(1+\frac{1}{n}\right)-f(1)}{\frac{1}{n}}\right]-2 \lim_{n \to \infty}\frac{f\left(1+\frac{2}{n}\right)-f(1)}{\frac{2}{n}}$$  
$$=f'(1)-2 f'(1)=-f'(1)=-4.$$

---

**16.**（解答题）设 $f(x)$ 在点 $x = a$ 处可导，且 $f(a) \neq 0$，计算 $I = \lim_{x \to \infty} \left[\dfrac{f\left(a + \dfrac{1}{x}\right)}{f(a)}\right]^x$.

**解析**：令 $t=\frac{1}{x} \to 0$，记 $y=\left[\frac{f(a+t)}{f(a)}\right]^{\frac{1}{t}}$，则  
$$\ln y=\frac{\ln |f(a+t)|-\ln |f(a)|}{t}, \lim_{t \to 0}\ln y=\left.\frac{\mathrm{d}[\ln |f(u)|]}{\mathrm{d}u}\right|_{u=a}=\frac{f'(a)}{f(a)},$$  
故 $I=\mathrm{e}^{\frac{f'(a)}{f(a)}}$.  
【注】若直接变形，$y=\left[1+\frac{f(a+t)-f(a)}{f(a)}\right]^{\frac{f(a)}{f(a+t)-f(a)} \cdot \frac{f(a+t)-f(a)}{t f(a)}}$，则要求 $f(a+t) \neq f(a)$. 但这里不扣分.

---

**17.**（选择题）设 $f(x)$ 在 $x = a$ 的某邻域内有定义，在 $x = a$ 的某去心邻域内可导，下述论断正确的是（　）.

(A) 若 $\lim_{x \to a} f'(x) = A$，则 $f'(a) = A$  
(B) 若 $f'(a) = A$，则 $\lim_{x \to a} f'(x) = A$  
(C) 若 $\lim_{x \to a} f'(x) = \infty$，则 $f'(a)$ 不存在  
(D) 若 $f'(a)$ 不存在，则 $\lim_{x \to a} f'(x) = \infty$

**答案**：(C)

**解析**：选项 (C) 的证明. 用反证法，设 $f'(a)$ 存在，则 $f(x)$ 在 $x=a$ 处连续，再由题设，$f(x)$ 在 $x=a$ 的某邻域内连续，从而  
$$f'(a)=\lim_{x \to a}\frac{f(x)-f(a)}{x-a} \xlongequal{\text{洛必达法则}} \lim_{x \to a} f'(x)=\infty,$$  
矛盾，所以 $f'(a)$ 必不存在.  
选项 (A)，(B)，(D) 均可举出反例.  
选项 (A) 的反例：令 $f(x)=\begin{cases}1, & x \neq 0, \\ 0, & x=0,\end{cases}$ $\lim_{x \to 0} f'(x)=0$，但 $f'(0)$ 不存在.  
选项 (B) 的反例：令 $f(x)=\begin{cases}x^2\sin\frac{1}{x}, & x \neq 0, \\ 0, & x=0,\end{cases}$ $f'(0)$ 存在且等于 0，但 $\lim_{x \to 0} f'(x)$ 不存在.  
选项 (D) 的反例同选项 (A) 的反例，$f'(0)$ 不存在，但 $\lim_{x \to 0} f'(x)=0$.

---

**18.**（填空题）设 $f(x) = \dfrac{\ln \mid x \mid}{2x^2 - \ln \mid x \mid}$，则 $f'(-1) =$ \_\_\_\_\_\_.

**答案**：$-\frac{1}{2}$

**解析**：由于 $f(x)$ 是偶函数，因此 $f'(x)$ 是奇函数，即  
$$f'(-1)=-f'(1)=-\lim_{x \to 1}\frac{\frac{\ln x}{2x^2-\ln x}-0}{x-1}$$  
$$=-\lim_{x \to 1}\frac{\ln x}{\left(2x^2-\ln x\right)(x-1)}=-\frac{1}{2}.$$

---

**19.**（填空题）设 $\lim_{x \to a} \dfrac{f(x) - b}{x - a} = A$，则 $\lim_{x \to a} \dfrac{\cos f(x) - \cos b}{x - a} =$ \_\_\_\_\_\_.

**答案**：$-A\sin b$

**解析**：

$$\lim_{x \to a}\frac{\cos f(x)-\cos b}{x-a}$$  
$$=\lim_{x \to a}\frac{-\sin \xi \cdot\left[f(x)-b\right]}{x-a}\ (\xi\ 介于\ f(x)\ 与\ b\ 之间)$$  
$$=-A\sin b.$$

---

**20.**（解答题）已知函数 $f(x)$ 在 $x = 1$ 处可导，且 $\lim_{x \to 0} \dfrac{f(\cos x) - 3f(1 + \sin^2 x)}{x^2} = 2$，求 $f'(1)$.

**解析**：因为 $f(x)$ 在 $x=1$ 处可导，所以 $f(x)$ 在 $x=1$ 处连续，从而  
$$\lim_{x \to 0}\left[f(\cos x)-3 f\left(1+\sin^2 x\right)\right]=f(1)-3 f(1)=-2 f(1).$$  
由 $\lim_{x \to 0}\frac{f(\cos x)-3 f\left(1+\sin^2 x\right)}{x^2}=2$ 可知 $\lim_{x \to 0}\left[f(\cos x)-3 f\left(1+\sin^2 x\right)\right]=0$，所以 $f(1)=0$，从而有  
$$\lim_{x \to 0}\frac{f(\cos x)-3 f\left(1+\sin^2 x\right)}{x^2}$$  
$$=\lim_{x \to 0}\left[\frac{f(\cos x)-f(1)}{\cos x-1} \cdot \frac{\cos x-1}{x^2}-3\frac{f\left(1+\sin^2 x\right)-f(1)}{\sin^2 x} \cdot \frac{\sin^2 x}{x^2}\right]$$  
$$=-\frac{1}{2} f'(1)-3 f'(1)=-\frac{7}{2} f'(1)=2.$$  
故 $f'(1)=-\frac{4}{7}$.

---

**21.**（解答题）设 $f(x)$ 是非负连续函数，且 $\lim_{x \to a} \dfrac{f^2(x) - a}{x^2 - a^2} = 1$（$a > 0$），求 $f'(a)$.

**解析**：由题知，  
$$1=\lim_{x \to a}\frac{f(x)-\sqrt{a}}{x-a} \cdot \lim_{x \to a}\frac{f(x)+\sqrt{a}}{x+a}$$  
$$=\frac{f(a)+\sqrt{a}}{2 a} \cdot \lim_{x \to a}\frac{f(x)-\sqrt{a}}{x-a},$$  
于是有  
$$\lim_{x \to a}\frac{f(x)-\sqrt{a}}{x-a}=\frac{2 a}{f(a)+\sqrt{a}},$$  
故  
$$\lim_{x \to a} f(x)=f(a)=\sqrt{a},$$  
即  
$$f'(a)=\lim_{x \to a}\frac{f(x)-f(a)}{x-a}=\lim_{x \to a}\frac{f(x)-\sqrt{a}}{x-a}=\frac{2a}{\sqrt{a}+\sqrt{a}}=\sqrt{a}.$$

---

**22.**（解答题）已知 $a_n = 1 - \mathrm{e}^{\frac{1}{n}} - \sin\dfrac{1}{n^2}$，可导函数 $y = f(x) - \sin x$ 在 $x = 0$ 处取得极值. 计算 $\lim_{n \to \infty} n\left[f\left(\dfrac{1}{n}\right) - f(a_n)\right]$.

**解析**：因为可导函数 $y=f(x)-\sin x$ 在 $x=0$ 处取得极值，所以$\left[f'(x)-\cos x\right]\big|_{x=0}=f'(0)-1=0$，解得 $f'(0)=1$.  
$$\lim_{n \to \infty}n\left[f\left(\frac{1}{n}\right)-f(a_n)\right]=\lim_{n \to \infty}\frac{\left[f\left(0+\frac{1}{n}\right)-f(0)\right]-\left[f(0+a_n)-f(0)\right]}{\frac{1}{n}}$$  
$$=f'(0)+\lim_{n \to \infty}\frac{f\left(1-\mathrm{e}^{\frac{1}{n}}-\sin\frac{1}{n^2}\right)-f(0)}{-\frac{1}{n}}=f'(0)+f'(0)=2f'(0)=2,$$  
其中 $\lim\limits_{n \to \infty}\dfrac{1-\mathrm{e}^{\frac{1}{n}}-\sin\dfrac{1}{n^2}}{-\dfrac{1}{n}}=1$.

---

**23.**（选择题）设连续函数 $f(x)$ 在 $x_0$ 点可导，$f(x_0) = x_0^2$，$f'(x_0) > 2x_0$，则存在 $\delta > 0$，使 ① $f(x) - x^2$ 在 $(x_0, x_0 + \delta)$ 单调增加； ② $f(x) - x^2$ 在 $(x_0 - \delta, x_0)$ 单调减少； ③ 对任意 $x \in (x_0, x_0 + \delta)$，有 $f(x) > x^2$； ④ 对任意 $x \in (x_0 - \delta, x_0)$，有 $f(x) < x^2$. 以上成立的全部序号是（　）.

(A) ①②  
(B) ③④  
(C) ①③  
(D) ②④

**答案**：(B)

**解析**：令 $g(x)=f(x)-x^2$，则 $g'(x_0)=f'(x_0)-2x_0>0$，故 $\lim\limits_{x \to x_0}\dfrac{g(x)-g(x_0)}{x-x_0}>0$. 于是存在 $\delta>0$，使得当 $x\in(x_0-\delta,x_0)\cup(x_0,x_0+\delta)$ 时，有  
$$\frac{g(x)-g(x_0)}{x-x_0}>0.$$  
故当 $x\in(x_0,x_0+\delta)$ 时，$g(x)>g(x_0)$，即 $f(x)-x^2>f(x_0)-x_0^2=0$，所以 $f(x)>x^2$，③正确. 同理，④正确.  
由题设，仅知 $g(x)$ 在 $x=x_0$ 一点处可导且导数大于 0，这得不出其在任何区间的单调性，故①，②均不正确.

---

**24.**（选择题）设函数 $f(x)$ 连续，给出下列四个条件： ① $\lim\limits_{x \to 0} \dfrac{\mid f(x)\mid - f(0)}{x}$ 存在； ② $\lim\limits_{x \to 0} \dfrac{f(x) - \mid f(0)\mid}{x}$ 存在； ③ $\lim\limits_{x \to 0} \dfrac{\mid f(x)\mid}{x}$ 存在； ④ $\lim\limits_{x \to 0} \dfrac{\mid f(x)\mid - \mid f(0)\mid}{x}$ 存在. 其中能得到“$f(x)$ 在 $x = 0$ 处可导”的条件的个数是（　）.

(A) 1  
(B) 2  
(C) 3  
(D) 4

**答案**：(D)

**解析**：先看③，记 $\lim\limits_{x \to 0}\dfrac{|f(x)|}{x}=a$，由 $x \to 0^+$ 时，$a\geqslant 0$；$x \to 0^-$ 时，$a\leqslant 0$，有 $a=0$，且 $f(0)=\lim\limits_{x \to 0}f(x)=\lim\limits_{x \to 0}|f(x)|=0$，故由 $\lim\limits_{x \to 0}\dfrac{|f(x)|}{x}=0$，可知对任意 $\varepsilon>0$，在 $x=0$ 的某去心邻域中，都有 $\left|\dfrac{|f(x)|}{x}-0\right|=\left|\dfrac{f(x)}{x}-0\right|<\varepsilon$，得 $\lim\limits_{x \to 0}\dfrac{f(x)}{x}=0$，即 $f'(0)=0$.  
再看①，记 $\lim\limits_{x \to 0}\dfrac{|f(x)|-f(0)}{x}=b$，故 $f(0)=\lim\limits_{x \to 0}|f(x)|=\lim\limits_{x \to 0}f(x)\geqslant 0$. 若 $f(0)=0$，则同③. 若 $f(0)>0$，则当 $x \to 0$ 时，$f(x)>0$，则 $f'(0)=\lim\limits_{x \to 0}\dfrac{f(x)-f(0)}{x}=b$.  
对于②，记 $\lim\limits_{x \to 0}\dfrac{f(x)-|f(0)|}{x}=c$，则 $f(0)=\lim\limits_{x \to 0}f(x)=|f(0)|\geqslant 0$. 若 $f(0)=0$，则 $f'(0)=\lim\limits_{x \to 0}\dfrac{f(x)}{x}=c$；若 $f(0)>0$，亦有 $f'(0)=\lim\limits_{x \to 0}\dfrac{f(x)-f(0)}{x}=c$.  
对于④，记 $\lim\limits_{x \to 0}\dfrac{|f(x)|-|f(0)|}{x}=d$，则 $|f(0)|=\lim\limits_{x \to 0}|f(x)|\geqslant 0$. 当 $f(0)=0$ 时，同③. 当 $f(0)>0$ 时，$f(x)>0(x \to 0)$，有 $f'(0)=d$. 当 $f(0)<0$ 时，$f(x)<0(x \to 0)$，有 $f'(0)=-d$.  
故以上四个条件均能推出 $f(x)$ 在 $x=0$ 处可导. 故选(D).  
【注】此题对极限定义、导数定义及保号性要求高，且由于所有选项均正确，无法举出任何反例，这是对考生的一个提醒.

---

**25.**（解答题）设 $f(x) = a_1 \sin x + a_2 \sin 2x + \cdots + a_n \sin nx$，其中 $a_1, a_2, \cdots, a_n$ 都是常数，且 $\mid f(x)\mid \leqslant \mid \sin x \mid$. 证明：$\mid a_1 + 2a_2 + \cdots + na_n \mid \leqslant 1$.

**解析**：【分析】利用导数定义证明.  
【解析】由于  
$$f(x)=a_1\sin x+a_2\sin 2x+\cdots+a_n\sin nx,$$  
因此  
$$f(0)=0,\quad f'(0)=a_1+2a_2+\cdots+na_n,$$  
由导数定义，有  
$$f'(0)=\lim_{x \to 0}\frac{f(x)-f(0)}{x-0}=\lim_{x \to 0}\frac{f(x)}{x},$$  
故  
$$|f'(0)|=\lim_{x \to 0}\left|\frac{f(x)}{x}\right|\leqslant\lim_{x \to 0}\left|\frac{\sin x}{x}\right|=1,$$  
即  
$$|a_1+2a_2+\cdots+na_n|\leqslant 1.$$

---
