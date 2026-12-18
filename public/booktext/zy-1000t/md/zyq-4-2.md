# 4.2 数列极限

> 强化篇 · 高等数学｜原书「第2章 数列极限」｜共 15 题（选择题 4 · 解答题 11）

## 习题精选

**01.**（选择题）设 $a_n=(n+3)^{\frac{1}{n}}$，$n=1,2,\cdots$，则数列$\{a_n\}$是（　　）.

(A) 单增的  
(B) 单减的  
(C) 不单调的  
(D) 无界的

**答案**：(B)

**解析**：令 $f(x)=x^{\frac{1}{x}}$，知 $f'(x)=\dfrac{x^{\frac{1}{x}}}{x^{2}}(1-\ln x)$，于是当 $x>\mathrm{e}$ 时，$f'(x)<0$，从而知在 $(\mathrm{e},+\infty)$ 内 $f(x)$ 单减，取 $x=n+3>\mathrm{e}$，即知 $\{a_n\}$ 为一单减数列，从而选项（B）正确，选项（A），（C）皆不正确. 选项(D)也不正确. 事实上，因为 $\lim\limits_{x\to+\infty}x^{\frac{1}{x}}=1$，所以 $\lim\limits_{n\to\infty}(n+3)^{\frac{1}{n+3}}=1$，故知 $\{a_n\}$ 为一有界数列.

---

**02.**（选择题）设 $a_n$ 是方程 $x=\tan\sqrt{x}$ 在 $\left((n\pi)^2,\left(n\pi+\frac{\pi}{2}\right)^2\right)(n=1,2,\cdots)$ 内的根，则 $\lim_{n \to \infty}(\sqrt{a_{n+1}}-\sqrt{a_n})=$（　　）.

(A) 0  
(B) $\frac{\sqrt{\pi}}{2}$  
(C) $\sqrt{\pi}$  
(D) $\pi$

**答案**：(D)

**解析**：令 $\sqrt{x}=t$，则 $x=t^2$，所以 $t^2=\tan t\ (t\geqslant 0)$，其图像如图所示.【图】直角坐标系中画出曲线 $x=\tan t$ 与 $x=t^2$，在 $t=\frac{\pi}{2},\frac{3\pi}{2},\frac{5\pi}{2},\cdots$ 处 $x=\tan t$ 有垂直渐近线（虚线标出），两曲线在每一区间内相交.  
于是  
$$\pi<\sqrt{a_1}=t_1<\frac{3\pi}{2},$$  
$$2\pi<\sqrt{a_2}=t_2<\frac{5\pi}{2},$$  
……  
$$n\pi<\sqrt{a_n}=t_n<n\pi+\frac{\pi}{2},$$  
$$(n+1)\pi<\sqrt{a_{n+1}}=t_{n+1}<(n+1)\pi+\frac{\pi}{2},$$  
则  
$$\frac{\pi}{2}<\sqrt{a_{n+1}}-\sqrt{a_n}<\frac{3\pi}{2},$$  
又  
$$\tan(\sqrt{a_{n+1}}-\sqrt{a_n})=\frac{\tan\sqrt{a_{n+1}}-\tan\sqrt{a_n}}{1+\tan\sqrt{a_{n+1}}\tan\sqrt{a_n}}=\frac{a_{n+1}-a_n}{1+a_{n+1}\cdot a_n}=\frac{(\sqrt{a_{n+1}}-\sqrt{a_n})(\sqrt{a_{n+1}}+\sqrt{a_n})}{1+a_{n+1}\cdot a_n}.$$  
由于 $\sqrt{a_n}>n\pi$，则当 $n\to\infty$ 时，$\sqrt{a_n}\to+\infty$，即 $\dfrac{1}{\sqrt{a_n}}\to 0^{+}$，因此  
$$\lim_{n\to\infty}\frac{\sqrt{a_{n+1}}+\sqrt{a_n}}{1+a_{n+1}\cdot a_n}=\lim_{n\to\infty}\frac{\dfrac{1}{\sqrt{a_n}}+\dfrac{1}{\sqrt{a_{n+1}}}}{\dfrac{1}{\sqrt{a_n\cdot a_{n+1}}}+\sqrt{a_n\cdot a_{n+1}}}=0,$$  
所以 $\lim\limits_{n\to\infty}\tan(\sqrt{a_{n+1}}-\sqrt{a_n})=0$，则 $\lim\limits_{n\to\infty}(\sqrt{a_{n+1}}-\sqrt{a_n})=\pi$.

---

**03.**（选择题）设正项数列$\{a_n\}$单调增加，则以下选项中使得$\{a_n\}$收敛的是（　　）.

(A) $\left\{(1+a_n)^{\frac{1}{a_n}}\right\}$ 收敛于1  
(B) $\left\{\left(1+\frac{1}{a_n}\right)^{a_n}\right\}$ 收敛于 $\mathrm{e}$  
(C) $\{a_n\ln a_n\}$ 收敛于0  
(D) $\left\{\frac{\ln a_n}{a_n}\right\}$ 收敛于0

**答案**：(C)

**解析**：正项数列 $\{a_n\}$ 单调增加，则 $\lim\limits_{n\to\infty}a_n=+\infty$ 或 $\lim\limits_{n\to\infty}a_n=a$.  
对于选项（A），$(1+x)^{\frac{1}{x}}\ (x>0)$ 的图像如图（a）所示.【图】曲线自 $x=0$ 处的空心点（纵坐标约 2.7）单调下降，趋于水平渐近线.  
当 $(1+a_n)^{\frac{1}{a_n}}\to 1$ 时，$a_n\to+\infty$，故 $\{a_n\}$ 发散.  
对于选项（B），$\left(1+\dfrac{1}{x}\right)^{x}\ (x>0)$ 的图像如图（b）所示.【图】曲线自纵坐标 1 处单调上升，趋于水平渐近线.  
当 $\left(1+\dfrac{1}{a_n}\right)^{a_n}\to \mathrm{e}$ 时，$a_n\to+\infty$，故 $\{a_n\}$ 发散.  
对于选项（C），$x\ln x\ (x>0)$ 的图像如图（c）所示.【图】曲线在 $(0,1)$ 内位于 $x$ 轴下方且有极小值点，在 $x=1$ 处与 $x$ 轴相交后上升.  
当 $a_n\ln a_n\to 0$ 时，$a_n\to 0^{+}$ 或 $a_n\to 1$，由于 $a_n>0$ 且单调增加，故 $a_n\to 1^{-}$，$a_n<1$，即数列 $\{a_n\}$ 有上界，故 $\{a_n\}$ 收敛.  
对于选项（D），$\dfrac{\ln x}{x}\ (x>0)$ 的图像如图（d）所示.【图】曲线在 $x=1$ 处与 $x$ 轴相交，先上升后下降并趋于 0.  
当 $\dfrac{\ln a_n}{a_n}\to 0$ 时，$a_n\to 1^{-}$ 或 $a_n\to+\infty$，故 $\{a_n\}$ 可能收敛，也可能发散.  
【注】此题命制新颖，着重考查概念和性质，对考生区分度高.

---

**04.**（解答题）设 $f(x)$ 满足 $|f(x)-f(y)|<|x-y|$，对任意不同的 $x,y$ 均成立，且
$$f(x_1)>x_1,f(x_1+1)<x_1+1,2x_{n+1}=x_n+f(x_n),n=1,2,\cdots.$$
(1)证明 $f(x)=x$ 在 $(x_1,x_1+1)$ 内有唯一实根 $\xi$；
(2)证明$\{x_n\}$收敛于 $\xi$.

**解析**：(1) 令 $y=x+\Delta x$，则 $\mid f(x+\Delta x)-f(x)\mid<\mid\Delta x\mid$，故  
$$\lim\limits_{\Delta x\to 0}\mid f(x+\Delta x)-f(x)\mid=0,$$  
即 $\lim\limits_{\Delta x\to 0}f(x+\Delta x)=f(x)$，因 $x$ 的任意性，故 $f(x)$ 连续.  
再令 $g(x)=f(x)-x$，有  
$$g(x_1)=f(x_1)-x_1>0,$$  
$$g(x_1+1)=f(x_1+1)-(x_1+1)<0,$$  
故由闭区间连续函数性质，存在 $\xi\in(x_1,x_1+1)$，使 $f(\xi)=\xi$.  
若存在 $\eta\in(x_1,x_1+1)$，$\eta\neq\xi$，使 $f(\eta)=\eta$，则 $\mid f(\eta)-f(\xi)\mid=\mid\eta-\xi\mid$，与条件矛盾，故 $\xi$ 唯一.  
(2) 已知 $x_2-x_1=\dfrac{x_1+f(x_1)}{2}-x_1=\dfrac{f(x_1)-x_1}{2}>0$，设 $x_n-x_{n-1}>0$，则  
$$x_{n+1}-x_n=\dfrac{x_n+f(x_n)}{2}-\dfrac{x_{n-1}+f(x_{n-1})}{2}=\dfrac{x_n-x_{n-1}}{2}+\dfrac{x_n-x_{n-1}}{2}\cdot\dfrac{f(x_n)-f(x_{n-1})}{x_n-x_{n-1}}=\dfrac{x_n-x_{n-1}}{2}\left[1+\dfrac{f(x_n)-f(x_{n-1})}{x_n-x_{n-1}}\right].$$  
由条件可得，$\left|\dfrac{f(x)-f(y)}{x-y}\right|<1$，即 $\dfrac{f(x)-f(y)}{x-y}+1>0$，故 $x_{n+1}-x_n>0$.  
由(1)可知，$x_1<\xi$，设 $x_n<\xi$，则  
$$x_{n+1}-\xi=\dfrac{x_n+f(x_n)}{2}-\xi=\dfrac{x_n-\xi}{2}+\dfrac{f(x_n)-f(\xi)}{2}\cdot\dfrac{x_n-\xi}{x_n-\xi}=\dfrac{x_n-\xi}{2}\left[1+\dfrac{f(x_n)-f(\xi)}{x_n-\xi}\right]<0,$$  
故 $\{x_n\}$ 有上界，且上界为 $\xi$.  
由单调有界准则，得 $\{x_n\}$ 收敛. 设 $\lim\limits_{n\to\infty}x_n=a$，则  
$$2a=a+f(a),$$  
故 $a=\xi$. 得证.

---

**05.**（解答题）设 $0\leqslant x_1\leqslant\sqrt{c}$，$x_{n+1}=\frac{c(1+x_n)}{c+x_n}$，$n\in\mathbf{Z}^+$，$c>1$. 证明数列$\{x_n\}$收敛，并求其值.

**解析**：注意到 $x_{n+1}-x_n=\dfrac{c-x_n^2}{c+x_n}\ (n\in \mathbf{Z}^{+})$，故用归纳法可证 $0\leqslant x_n\leqslant x_{n+1}\leqslant\sqrt{c}\ (n\in \mathbf{Z}^{+})$，从而 $\{x_n\}$ 单调有界，$\lim\limits_{n\to\infty}x_n\stackrel{\text{存在}}{=} A$. 递推式两端取极限并化简得 $A^2=c$，由保号性知数列的极限值为 $A=\sqrt{c}$.

---

**06.**（解答题）(1)当 $0<x<\frac{\pi}{2}$ 时，证明 $\sin x>\frac{2}{\pi}x$；
(2)设数列$\{x_n\}$,$\{y_n\}$满足 $x_{n+1}=\sin x_n$，$y_{n+1}=y_n^2$，$n=1,2,3,\cdots$，$x_1=y_1=\frac{1}{2}$，当 $n \to \infty$ 时，证明 $y_n$ 是比 $x_n$ 高阶的无穷小量.

**解析**：(1) 设 $f(x)=\sin x-\dfrac{2x}{\pi},x\in\left(0,\dfrac{\pi}{2}\right)$，则  
$$f'(x)=\cos x-\dfrac{2}{\pi},f''(x)=-\sin x<0,$$  
所以曲线 $f(x)=\sin x-\dfrac{2x}{\pi}$ 在 $\left(0,\dfrac{\pi}{2}\right)$ 内是凸的，又 $f(0)=f\left(\dfrac{\pi}{2}\right)=0$，所以 $f(x)=\sin x-\dfrac{2x}{\pi}>0$，即  
$$\sin x>\dfrac{2x}{\pi}.$$  
(2) 首先，$x_{n+1}=\sin x_n<x_n$，$x_n>0$，由单调有界准则，知 $\lim\limits_{n\to\infty}x_n\stackrel{\text{存在}}{=} a$，于是 $a=\sin a$，得 $a=0$.  
$y_{n+1}=y_n^2<y_n$，$0<y_n\leqslant\dfrac{1}{2}<1$，由单调有界准则，知 $\lim\limits_{n\to\infty}y_n\stackrel{\text{存在}}{=} b$，于是 $b=b^2$，得 $b=0$（因保号性，舍去 $b=1$）.  
又由(1)，当 $0<x<\dfrac{\pi}{2}$ 时，有 $\sin x>\dfrac{2}{\pi}x$，且 $y_{n+1}=y_n^2=y_n\cdot y_n\leqslant\dfrac{1}{2}y_n$，于是  
$$0<\dfrac{y_{n+1}}{x_{n+1}}=\dfrac{y_n^2}{\sin x_n}<\dfrac{\dfrac{1}{2}y_n}{\dfrac{2x_n}{\pi}}=\dfrac{\pi}{4}\cdot\dfrac{y_n}{x_n}<\left(\dfrac{\pi}{4}\right)^2\cdot\dfrac{y_{n-1}}{x_{n-1}}<\cdots<\left(\dfrac{\pi}{4}\right)^n\cdot\dfrac{y_1}{x_1}=\left(\dfrac{\pi}{4}\right)^n.$$  
又 $\lim\limits_{n\to\infty}\left(\dfrac{\pi}{4}\right)^n=0$，由夹逼准则，有 $\lim\limits_{n\to\infty}\dfrac{y_{n+1}}{x_{n+1}}=0$，故 $y_n$ 是比 $x_n$ 高阶的无穷小量.

---

**07.**（解答题）设数列$\{x_n\}$满足 $0<x_n<\frac{\pi}{2}$，$\cos x_{n+1}-x_{n+1}=\cos x_n$，$n=1,2,\cdots$.
(1)证明 $\lim_{n \to \infty}x_n$ 存在并求其值；
(2)计算 $\lim_{n \to \infty}\frac{x_{n+1}}{x_n^2}$.

**解析**：(1) $\cos x_{n+1}-\cos x_n=x_{n+1}>0$，且 $0<x_n<\dfrac{\pi}{2}$，故有 $0<x_{n+1}<x_n$，于是 $\{x_n\}$ 单调减少且有下界，$\lim\limits_{n\to\infty}x_n\stackrel{\text{存在}}{=} a$. 在 $\cos x_{n+1}-x_{n+1}=\cos x_n$ 两边取极限，有 $\cos a-a=\cos a$，得 $a=0$. 于是 $\lim\limits_{n\to\infty}x_n=0$.  
(2) $\lim\limits_{n\to\infty}\dfrac{x_{n+1}}{x_n^2}=\lim\limits_{n\to\infty}\dfrac{1-\cos x_n}{x_n^2}\cdot\dfrac{x_{n+1}}{1-\cos x_n}=\dfrac{1}{2}\lim\limits_{n\to\infty}\dfrac{x_{n+1}}{1-\cos x_{n+1}+x_{n+1}}=\dfrac{1}{2}$.  
【注】这种命题将函数的具体性质与抽象理论相结合，较好地考查了考生的数学水平，还可进一步发挥.  
① 将单通项 $x_n$ 改成双通项 $a_n$ 与 $b_n$.  
设 $0<a_n<\dfrac{\pi}{2}$，$0<b_n<\dfrac{\pi}{2}$，$\cos a_n-a_n=\cos b_n$，且 $\lim\limits_{n\to\infty}b_n=0$，则由 $\cos a_n-\cos b_n=a_n>0$，知 $0<a_n<b_n$. 由夹逼准则，得 $\lim\limits_{n\to\infty}a_n=0$，且  
$$\lim_{n\to\infty}\dfrac{a_n}{b_n^2}=\lim_{n\to\infty}\dfrac{1-\cos b_n}{b_n^2}\cdot\dfrac{a_n}{1-\cos b_n}=\dfrac{1}{2}\lim_{n\to\infty}\dfrac{a_n}{1-\cos a_n+a_n}=\dfrac{1}{2}.$$  
与上题如出一辙.  
② 将函数 $\cos x$ 改成 $\mathrm{e}^x$.  
设 $x_n>0$，$\mathrm{e}^{x_n}-x_n=\mathrm{e}^{x_{n+1}}$（或更具迷惑性地写成 $\ln(\mathrm{e}^{x_n}-x_n)=x_{n+1}$），则由 $\mathrm{e}^{x_n}-\mathrm{e}^{x_{n+1}}=x_n>0$，知 $x_n>x_{n+1}>0$，$\lim\limits_{n\to\infty}x_n\stackrel{\text{存在}}{=} a$，于是有 $\mathrm{e}^a-\mathrm{e}^a=a=0$，得 $\lim\limits_{n\to\infty}x_n=0$，且  
$$\lim_{n\to\infty}\dfrac{x_n^2}{x_{n+1}}=\lim_{n\to\infty}\dfrac{x_n^2}{\ln(\mathrm{e}^{x_n}-x_n)}=\lim_{n\to\infty}\dfrac{x_n^2}{\mathrm{e}^{x_n}-x_n-1}=\lim_{n\to\infty}\dfrac{x_n^2}{\dfrac{1}{2}x_n^2}=2.$$

---

**08.**（解答题）已知数列$\{x_n\}$满足 $0<x_1<\frac{\pi}{4}$，$x_{n+1}+\tan x_n=2x_n$，$n=1,2,\cdots$.
(1)证明 $\lim_{n \to \infty}x_n$ 存在，并求其值；
(2)求极限 $\lim_{n \to \infty}\left(\frac{1}{x_n^2}-\frac{1}{x_nx_{n+1}}\right)$.

**解析**：(1) 已知 $0<x_1<\dfrac{\pi}{4}$，设 $0<x_n<\dfrac{\pi}{4}$，则 $x_{n+1}=2x_n-\tan x_n$.  
令 $f(x)=2x-\tan x\left(0\leqslant x\leqslant\dfrac{\pi}{4}\right)$，有 $f'(x)=2-\dfrac{1}{\cos^2 x}\xlongequal{\text{令}}0$，得 $x=\dfrac{\pi}{4}$，当 $x\in\left(0,\dfrac{\pi}{4}\right)$ 时，$f'(x)>0$，$f(x)$ 单调递增，又 $f(0)=0$，$f\left(\dfrac{\pi}{4}\right)=\dfrac{\pi}{2}-1<\dfrac{\pi}{4}$，于是当 $x\in\left(0,\dfrac{\pi}{4}\right)$ 时，$0<f(x)<\dfrac{\pi}{4}$，即 $0<x_{n+1}=f(x_n)<\dfrac{\pi}{4}$，故 $\{x_n\}$ 有界. 又 $x_{n+1}-x_n=x_n-\tan x_n<0$，$0<x_n<\dfrac{\pi}{4}$，知 $\{x_n\}$ 单调递减. 由单调有界准则，$\lim\limits_{n\to\infty}x_n\stackrel{\text{存在}}{=} A$. 故有 $A+\tan A=2A$，得 $A=0$，即 $\lim\limits_{n\to\infty}x_n=0$.  
(2) $\lim\limits_{n\to\infty}\left(\dfrac{1}{x_n^2}-\dfrac{1}{x_nx_{n+1}}\right)=\lim\limits_{n\to\infty}\dfrac{x_{n+1}-x_n}{x_n^2x_{n+1}}=\lim\limits_{n\to\infty}\dfrac{x_n-\tan x_n}{x_n^2(2x_n-\tan x_n)}=\lim\limits_{x\to 0^{+}}\dfrac{x-\tan x}{x^2(2x-\tan x)}=-\dfrac{1}{3}$.  
【注】处理此类问题的关键手段一般是将 $x_n$ 改写成 $x$，用导数工具研究函数性态，再如：  
① 证明 $f(x)=(x-1)\mathrm{e}^x+1>0$，$x\neq 0$；  
② 设数列 $\{x_n\}$ 满足 $x_{n+1}\mathrm{e}^{x_n}=(x_n-1)\mathrm{e}^{x_n}+1$，$x_1>0$，$n=1,2,\cdots$，证明 $\lim\limits_{n\to\infty}x_n$ 存在.  
事实上，对于①，令 $f'(x)=x\mathrm{e}^x=0$，则可得 $f(x)$ 在 $x>0$ 时单调增加，$x<0$ 时单调减少，故 $x\neq 0$ 时 $f(x)>f(0)=0$；对于②，有 $x_{n+1}\mathrm{e}^{x_n}>0$，即 $x_{n+1}>0$，也即 $\{x_n\}$ 有下界 0，又 $x_{n+1}-x_n=\dfrac{1}{\mathrm{e}^{x_n}}-1<0\ (x_n>0)$，即 $\{x_n\}$ 单调减少，由单调有界准则，知 $\lim\limits_{n\to\infty}x_n$ 存在.

---

**09.**（选择题）设 $a_n=\int_{0}^{1}x^n\sqrt{1-x^2}\,\mathrm{d}x$，$b_n=\int_{0}^{\frac{\pi}{2}}\sin^n t\,\mathrm{d}t$，则极限 $\lim_{n \to \infty}\left[\frac{(n+1)a_n}{b_n}\right]^n=$（　　）.

(A) 0  
(B) $\mathrm{e}$  
(C) $\mathrm{e}^{-1}$  
(D) $+\infty$

**答案**：(C)

**解析**：$a_n=\int_0^1 x^n\sqrt{1-x^2}\,\mathrm{d}x\xlongequal{x=\sin t}\int_0^{\frac{\pi}{2}}\sin^n t\cdot\cos^2 t\,\mathrm{d}t=\int_0^{\frac{\pi}{2}}\sin^n t(1-\sin^2 t)\,\mathrm{d}t=b_n-b_{n+2}$.  
又 $b_{n+2}=\dfrac{n+1}{n+2}b_n$，则 $\lim\limits_{n\to\infty}\left[\dfrac{(n+1)a_n}{b_n}\right]^n=\lim\limits_{n\to\infty}\left(\dfrac{n+1}{n+2}\right)^n=\mathrm{e}^{\lim\limits_{n\to\infty}\frac{-n}{n+2}}=\mathrm{e}^{-1}$. 选（C）.

---

**10.**（解答题）设 $x_1<0$，$x_{n+1}=\mathrm{e}^{x_n}-1$，求 $\lim_{n \to \infty}\left(\frac{1}{x_n}-\frac{1}{x_{n+1}}\right)$.

**解析**：已知 $x_1<0$，若 $x_k<0$，则 $x_{k+1}=\mathrm{e}^{x_k}-1<0$，由数学归纳法得，对任意正整数 $n$，均有 $x_n<0$. 因此，数列 $\{x_n\}$ 有上界.  
令 $f(x)=\mathrm{e}^x-1-x$，则 $f'(x)=\mathrm{e}^x-1<0\ (x<0)$，故 $f(x)$ 在 $(-\infty,0]$ 上单调减少，从而当 $x<0$ 时，$f(x)>f(0)=0$，即 $\mathrm{e}^x-1>x$. 于是，$x_{n+1}=\mathrm{e}^{x_n}-1>x_n$，因此，数列 $\{x_n\}$ 单调增加.  
根据单调有界准则知，$\lim\limits_{n\to\infty}x_n$ 存在. 设 $\lim\limits_{n\to\infty}x_n=a$，则对等式 $x_{n+1}=\mathrm{e}^{x_n}-1$ 两边令 $n\to\infty$ 取极限，得 $a=\mathrm{e}^a-1$. 由函数 $f(x)=\mathrm{e}^x-1-x\ (x\leqslant 0)$ 的单调性知，方程 $a=\mathrm{e}^a-1$ 有唯一实根 $a=0$. 从而，$\lim\limits_{n\to\infty}x_n=0$. 于是  
$$\lim_{n\to\infty}\left(\dfrac{1}{x_n}-\dfrac{1}{x_{n+1}}\right)=\lim_{n\to\infty}\dfrac{x_{n+1}-x_n}{x_nx_{n+1}}=\lim_{n\to\infty}\dfrac{\mathrm{e}^{x_n}-1-x_n}{x_n\left(\mathrm{e}^{x_n}-1\right)}=\lim_{t\to 0^{-}}\dfrac{\mathrm{e}^t-1-t}{t\left(\mathrm{e}^t-1\right)}=\lim_{t\to 0^{-}}\dfrac{\mathrm{e}^t-1-t}{t^2}=\lim_{t\to 0^{-}}\dfrac{\mathrm{e}^t-1}{2t}=\dfrac{1}{2}.$$

---

**11.**（解答题）已知 $a_n=\int_{0}^{1}t^n|\ln t|\,\mathrm{d}t$，$n=1,2,\cdots$，计算 $\lim_{n \to \infty}(n^2a_n)^n$.

**解析**：

$$a_n=\int_0^1 t^n\mid\ln t\mid\,\mathrm{d}t=-\dfrac{1}{n+1}\int_0^1\ln t\,\mathrm{d}(t^{n+1})=-\dfrac{1}{n+1}\left(t^{n+1}\ln t\Big|_0^1-\int_0^1 t^n\,\mathrm{d}t\right)=\dfrac{1}{(n+1)^2},$$  
所以 $\lim\limits_{n\to\infty}(n^2a_n)^n=\lim\limits_{n\to\infty}\left[\left(\dfrac{n}{n+1}\right)^2\right]^n=\mathrm{e}^{\lim\limits_{n\to\infty}2n\left(\frac{n}{n+1}-1\right)}=\mathrm{e}^{-2}$.

---

**12.**（解答题）设数列$\{a_n\}$的通项 $a_n=\int_{0}^{+\infty}\frac{\mathrm{d}x}{(1+x^2)^n}$，$n=2,3,\cdots$，计算 $\lim_{n \to \infty}\left(\frac{a_{n+1}}{a_n}\right)^{\ln(1+\mathrm{e}^{2n})}$.

**解析**：$a_n=\int_0^{+\infty}\dfrac{\mathrm{d}x}{(1+x^2)^n}\xlongequal{\text{令 }x=\tan t}\int_0^{\frac{\pi}{2}}\dfrac{\sec^2 t}{\left(\sec^2 t\right)^n}\,\mathrm{d}t=\int_0^{\frac{\pi}{2}}\cos^{2n-2}t\,\mathrm{d}t$.  
$$\dfrac{a_{n+1}}{a_n}=\dfrac{\int_0^{\frac{\pi}{2}}\cos^{2n}t\,\mathrm{d}t}{\int_0^{\frac{\pi}{2}}\cos^{2n-2}t\,\mathrm{d}t}=\dfrac{(2n-1)!!}{(2n)!!}\cdot\dfrac{\pi}{2}\cdot\dfrac{(2n-2)!!}{(2n-3)!!}\cdot\dfrac{2}{\pi}=\dfrac{2n-1}{2n},$$  
于是  
$$\lim_{n\to\infty}\left(\dfrac{a_{n+1}}{a_n}\right)^{\ln(1+\mathrm{e}^{2n})}=\lim_{n\to\infty}\left(1-\dfrac{1}{2n}\right)^{\ln(1+\mathrm{e}^{2n})}=\mathrm{e}^{\lim\limits_{n\to\infty}\ln(1+\mathrm{e}^{2n})\cdot\left(-\frac{1}{2n}\right)}=\mathrm{e}^{\lim\limits_{n\to\infty}\frac{\ln(1+\mathrm{e}^{2n})}{\ln \mathrm{e}^{2n}}\cdot \ln \mathrm{e}^{2n}\cdot\left(-\frac{1}{2n}\right)}=\mathrm{e}^{\lim\limits_{n\to\infty}2n\cdot\left(-\frac{1}{2n}\right)}=\mathrm{e}^{-1}.$$

---

**13.**（解答题）设 $a_n=\int_{0}^{1}(1-x^2)^{\frac{n}{2}}\,\mathrm{d}x$，$n=1,2,\cdots$.
(1)证明 $a_{n+1}<a_n<a_{n-1}$；
(2)计算 $\lim_{n \to \infty}na_n^2$.

**解析**：(1) 令 $x=\sin t\left(0\leqslant t\leqslant\dfrac{\pi}{2}\right)$，则 $(1-x^2)^{\frac{n}{2}}=\cos^n t$，故 $a_n=\int_0^{\frac{\pi}{2}}\cos^{n+1}t\,\mathrm{d}t$.  
因为当 $t\in\left(0,\dfrac{\pi}{2}\right)$ 时，$\cos t\in(0,1)$，$\cos^{n+2}t<\cos^{n+1}t<\cos^n t$，故 $a_{n+1}<a_n<a_{n-1}$.  
(2) 由(1)知 $a_{n+1}<a_n<a_{n-1}$，故 $a_na_{n+1}<a_n^2<a_na_{n-1}$.  
当 $n$ 为奇数时，  
$$a_na_{n+1}=\dfrac{n!!}{(n+1)!!}\cdot\dfrac{\pi}{2}\cdot\dfrac{(n+1)!!}{(n+2)!!}=\dfrac{1}{n+2}\cdot\dfrac{\pi}{2},$$  
$$a_na_{n-1}=\dfrac{n!!}{(n+1)!!}\cdot\dfrac{\pi}{2}\cdot\dfrac{(n-1)!!}{n!!}=\dfrac{1}{n+1}\cdot\dfrac{\pi}{2},$$  
则 $\lim\limits_{n\to\infty}na_na_{n+1}=\lim\limits_{n\to\infty}na_na_{n-1}=\dfrac{\pi}{2}$，由夹逼准则知，$\lim\limits_{n\to\infty}na_n^2=\dfrac{\pi}{2}$.  
当 $n$ 为偶数时，同理可得 $\lim\limits_{n\to\infty}na_n^2=\dfrac{\pi}{2}$.  
综上，$\lim\limits_{n\to\infty}na_n^2=\dfrac{\pi}{2}$.

---

**14.**（解答题）设数列$\{a_n\}$,$\{b_n\}$满足：
$$a_0=\frac{1}{2},a_{n+1}=a_n^2,n=0,1,2,\cdots;$$
$$b_n=\tan b_{n+1},0<-b_n<\frac{\pi}{4},n=0,1,2,\cdots.$$
计算 $\lim_{n \to \infty}\frac{a_n}{b_n}$.

**解析**：由题设知，$$0<a_{n+1}=a_n^2=a_n\cdot a_n\leqslant\frac{1}{2}a_n<1,$$ $$-\frac{\pi}{4}<b_n=\tan b_{n+1}<b_{n+1}<0.$$ 又由数列单调有界准则知 $\{a_n\}$，$\{b_n\}$ 收敛，因此易知 $\lim\limits_{n\to\infty}a_n=\lim\limits_{n\to\infty}b_n=0.$ 令 $c_n=\dfrac{a_n}{b_n}$，于是有 $$\left|\frac{c_{n+1}}{c_n}\right|=\left|\frac{a_{n+1}}{b_{n+1}}\cdot\frac{b_n}{a_n}\right|=|a_n|\left|\frac{b_n}{\arctan b_n}\right|,$$ 故 $$\lim_{n\to\infty}\left|\frac{c_{n+1}}{c_n}\right|=\lim_{n\to\infty}|a_n|\left|\frac{b_n}{\arctan b_n}\right|=0,$$ 也即，存在 $N>0$，使得当 $n>N$ 时，有 $\left|\dfrac{c_{n+1}}{c_n}\right|<\dfrac{1}{2}$，得 $$0<|c_{n+1}|<\frac{1}{2}|c_n|<\left(\frac{1}{2}\right)^2|c_{n-1}|<\cdots<\left(\frac{1}{2}\right)^{n-N}|c_{N+1}|,$$ 故 $\lim\limits_{n\to\infty}|c_{n+1}|=0$，即 $\lim\limits_{n\to\infty}\dfrac{a_n}{b_n}=0$.

---

**15.**（解答题）已知 $f(x)$ 可导，且 $|f'(x)|\leqslant\frac{1}{\mathrm{e}}$，方程 $f(x)=x$ 有唯一解 $x=0$，又 $x_{n+1}=f(x_n)$，$n=1,2,\cdots$. 证明：当 $n \to \infty$ 时，$x_n$ 是 $\mathrm{e}^{-\frac{n}{2}}$ 的高阶无穷小.

**解析**：因为 $f(x)=x$ 有唯一解 $x=0$，故 $f(0)=0$，且 $$|x_n-0|=|f(x_{n-1})-f(0)|=|f'(\xi)|\cdot|x_{n-1}-0|\leqslant\frac{1}{\mathrm{e}}|x_{n-1}-0|\leqslant\cdots\leqslant\left(\frac{1}{\mathrm{e}}\right)^{n-1}|x_1-0|,$$ 其中 $\xi$ 介于 $x_{n-1}$ 与 $0$ 之间，即 $|x_n|\leqslant\mathrm{e}^{-(n-1)}|x_1|$. 因为 $0\leqslant\mathrm{e}^{\frac{n}{2}}|x_n|\leqslant\mathrm{e}^{\frac{n}{2}}\mathrm{e}^{-(n-1)}|x_1|=\mathrm{e}^{-\frac{n}{2}+1}|x_1|$，且 $\lim\limits_{n\to\infty}\mathrm{e}^{-\frac{n}{2}+1}|x_1|=0$，故由夹逼准则可知 $$\lim_{n\to\infty}\frac{|x_n|}{\mathrm{e}^{-\frac{n}{2}}}=\lim_{n\to\infty}\mathrm{e}^{\frac{n}{2}}|x_n|=0,$$ 即当 $n\to\infty$ 时，$x_n$ 是 $\mathrm{e}^{-\frac{n}{2}}$ 的高阶无穷小.

---
