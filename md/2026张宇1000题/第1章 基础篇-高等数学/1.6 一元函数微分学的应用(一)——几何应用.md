# 1.6 一元函数微分学的应用(一)——几何应用

> 基础篇 · 高等数学｜原书「第5章 一元函数微分学的应用(一)——几何应用」｜共 23 题（选择题 13 · 填空题 8 · 解答题 2）

## 习题精选

**01.**（填空题）函数 $y=\mathrm{e}^{x}+\dfrac{\mathrm{e}^{-x}}{2}$ 的最小值为 \_\_\_\_\_\_.

**答案**：$\sqrt{2}$

**解析**：方法一 $\mathrm{e}^x+\dfrac{\mathrm{e}^{-x}}{2}\geqslant 2\sqrt{\mathrm{e}^x\cdot\dfrac{\mathrm{e}^{-x}}{2}}=\sqrt{2}$，当且仅当 $x=\dfrac{1}{2}\ln\dfrac{1}{2}$ 时，等号成立，故 $y$ 的最小值为 $\sqrt{2}$.  
方法二 $y'=\mathrm{e}^x-\dfrac{1}{2}\mathrm{e}^{-x}=\dfrac{2\mathrm{e}^{2x}-1}{2\mathrm{e}^x}$，$y''=\mathrm{e}^x+\dfrac{1}{2\mathrm{e}^x}>0$.  
令 $y'=0$，解得 $x=\dfrac{1}{2}\ln\dfrac{1}{2}$，且 $y'$ 为增函数，故当 $x=\dfrac{1}{2}\ln\dfrac{1}{2}$ 时，$y$ 取到最小值，最小值为  
$$y\Big|_{x=\frac{1}{2}\ln\frac{1}{2}}=\mathrm{e}^{\frac{1}{2}\ln\frac{1}{2}}+\frac{\mathrm{e}^{-\frac{1}{2}\ln\frac{1}{2}}}{2}=\sqrt{\frac{1}{2}}+\frac{1}{2}\times\frac{1}{\sqrt{\frac{1}{2}}}=\sqrt{2}.$$

---

**02.**（填空题）若函数 $f(x)=\mathrm{e}^{-ax}-\mathrm{e}^{x}$ 的极值点小于零, 则常数 $a$ 的取值范围为 \_\_\_\_\_\_.

**答案**：$(-\infty,-\mathrm{e})$

**解析**：$f'(x)=(-a)\cdot\mathrm{e}^{-ax}-\mathrm{e}\overset{\text{令}}{=}0$，得驻点 $x=x_0$ 满足 $-a\mathrm{e}^{-ax_0}-\mathrm{e}=0$，即 $a=-\mathrm{e}^{1+ax_0}<0$，又 $x_0<0$，于是 $1+ax_0>1$，又因为 $-\mathrm{e}^u$ 为单调减函数，所以 $a<-\mathrm{e}$. 综上，$a\in(-\infty,-\mathrm{e})$.  
【注】若命制为极值点大于零，则 $a\in(-\mathrm{e},0)$.

---

**03.**（选择题）设函数 $f(x)=\begin{cases}\cos|x|-1, & x<0,\\ x\ln x, & x>0,\end{cases}$ 则 $x=0$ 是 $f(x)$ 的(  ).

(A) 可导点, 极值点  
(B) 不可导点, 极值点  
(C) 可导点, 非极值点  
(D) 不可导点, 非极值点

**答案**：(B)

**解析**：当 $x<0$ 时，$f(x)=\cos(-x)-1=\cos x-1$，所以有  
$$\lim_{x\to 0^-}\frac{f(x)-f(0)}{x}=\lim_{x\to 0^-}\frac{\cos x-1}{x}=\lim_{x\to 0^-}\frac{-\frac{1}{2}x^2}{x}=0,$$  
$$\lim_{x\to 0^+}\frac{f(x)-f(0)}{x}=\lim_{x\to 0^+}\frac{x\ln x}{x}=-\infty,$$  
故 $f(x)$ 在 $x=0$ 处的右导数不存在，从而 $f(x)$ 在 $x=0$ 处不可导.  
当 $-\dfrac{\pi}{2}<x<0$ 时，$f'(x)=-\sin x>0$，当 $0<x<\mathrm{e}^{-1}$ 时，$f'(x)=\ln x+1<0$，且 $f(x)$ 在 $x=0$ 处连续，所以 $x=0$ 是 $f(x)$ 的极大值点.

---

**04.**（填空题）已知 $x^{3}+ax^{-2}\geqslant\dfrac{10}{3}\,(x>0)$ 恒成立, 则 $a$ 的取值范围为 \_\_\_\_\_\_.

**答案**：$\left[\dfrac{8}{3}\sqrt{2},+\infty\right)$

**解析**：由关系式，知当 $x>0$ 时，$x^5+a\geqslant\dfrac{10}{3}x^3$，即 $\dfrac{10}{3}x^3-x^5\leqslant a$. 令 $f(x)=\dfrac{10}{3}x^3-x^5$，求出 $f(x)$ 在 $x>0$ 时的最大值，即可得出 $a$ 的最小值. 因为  
$$f'(x)=10x^2-5x^4=5x^2(2-x^2)\overset{\text{令}}{=}0,$$  
得 $x=\sqrt{2}$，且当 $0<x<\sqrt{2}$ 时，$f'(x)>0$，当 $x>\sqrt{2}$ 时，$f'(x)<0$，于是 $x=\sqrt{2}$ 是唯一极大值点，即最大值点. 又  
$$f(\sqrt{2})=\frac{10}{3}\times 2\sqrt{2}-4\sqrt{2}=\frac{8}{3}\sqrt{2},$$  
故 $a$ 的取值范围为 $\left[\dfrac{8}{3}\sqrt{2},+\infty\right)$.

---

**05.**（选择题）已知函数 $y=f(x)$ 连续, 其二阶导函数的图像如图所示, 则曲线 $y=f(x)$ 的拐点个数为(  ).【图】二阶导函数 $f''(x)$ 的图像: 横轴上依次标注 $x_{1}$、$O$、$x_{2}$、$x_{3}$; 曲线自左下方上升, 在 $x_{1}$ 处自下而上穿过 $x$ 轴, 在 $O$ 与 $x_{2}$ 之间达到峰值后下降, 在 $x_{2}$ 处自上而下穿过 $x$ 轴, 在 $x_{3}$ 处取得落在 $x$ 轴上的极小值(与 $x$ 轴相切), 随后上升。

(A) 1  
(B) 2  
(C) 3  
(D) 4

**答案**：(C)

**解析**：由于在点 $x_1$、$x_2$ 左右两侧 $f''(x)$ 变号，知 $(x_1,f(x_1))$、$(x_2,f(x_2))$ 均为拐点，在点 $x=0$ 处，$f''(x)$ 不存在，但在点 $x=0$ 左右两侧 $f''(x)$ 变号，$(0,f(0))$ 也为拐点，共 3 个，选 (C).

---

**06.**（填空题）设函数 $f(x)>0$ 且二阶可导, 曲线 $y=\sqrt{f(x)}$ 有拐点 $(1,\sqrt{2})$, $f'(1)=2$, 则 $f''(1)=$ \_\_\_\_\_\_.

**答案**：1

**解析**：由题设知，$\sqrt{f(1)}=\sqrt{2}$，则 $f(1)=2$. 又  
$$y'=\frac{f'(x)}{2\sqrt{f(x)}}.$$  
$$y''=\frac{f''(x)\cdot\sqrt{f(x)}-f'(x)\cdot\dfrac{f'(x)}{2\sqrt{f(x)}}}{2f(x)}=\frac{2f''(x)f(x)-[f'(x)]^2}{4[f(x)]^2}.$$  
由 $(1,\sqrt{2})$ 是拐点，有 $y''(1)=0$，即 $2f''(1)f(1)-[f'(1)]^2=0$. 于是 $f''(1)=1$.

---

**07.**（选择题）曲线 $y(x)=\ln|\mathrm{e}^{2x}-1|$ 的斜渐近线为(  ).

(A) $y=2x+\dfrac{1}{\mathrm{e}}$  
(B) $y=2x$  
(C) $y=-2x+\dfrac{1}{\mathrm{e}}$  
(D) $y=-2x$

**答案**：(B)

**解析**：因为  
$$\lim_{x\to+\infty}\frac{\ln|\mathrm{e}^{2x}-1|}{x}=\lim_{x\to+\infty}\frac{\ln(\mathrm{e}^{2x}-1)}{x}=\lim_{x\to+\infty}\frac{2\mathrm{e}^{2x}}{\mathrm{e}^{2x}-1}=2,$$  
且  
$$\begin{aligned}\lim_{x\to+\infty}(\ln|\mathrm{e}^{2x}-1|-2x)&=\lim_{x\to+\infty}\left[\ln(\mathrm{e}^{2x}-1)-\ln\mathrm{e}^{2x}\right]\\&=\lim_{x\to+\infty}\ln(1-\mathrm{e}^{-2x})=0.\end{aligned}$$  
所以直线 $y=2x$ 是曲线 $y(x)$ 在 $x\to+\infty$ 方向上的一条斜渐近线.  
因为  
$$\lim_{x\to-\infty}\ln|\mathrm{e}^{2x}-1|=\ln 1=0,$$  
所以 $y=0$ 是曲线 $y(x)$ 在 $x\to-\infty$ 方向上的一条水平渐近线，曲线在此方向上没有斜渐近线.

---

**08.**（选择题）曲线 $y=x\ln\left(\mathrm{e}+\dfrac{1}{x}\right)$ 的斜渐近线为(  ).

(A) $y=x+\mathrm{e}$  
(B) $y=x-\mathrm{e}$  
(C) $y=x+\dfrac{1}{\mathrm{e}}$  
(D) $y=x-\dfrac{1}{\mathrm{e}}$

**答案**：(C)

**解析**：由于  
$$a=\lim_{x\to\infty}\frac{y}{x}=\lim_{x\to\infty}\ln\left(\mathrm{e}+\frac{1}{x}\right)=\ln\mathrm{e}=1,$$  
$$\begin{aligned}b&=\lim_{x\to\infty}(y-x)=\lim_{x\to\infty}\left[x\ln\left(\mathrm{e}+\frac{1}{x}\right)-x\right]\\&=\lim_{x\to\infty}x\cdot\left[\ln\left(\mathrm{e}+\frac{1}{x}\right)-\ln\mathrm{e}\right]\\&=\lim_{x\to\infty}x\cdot\ln\left(1+\frac{1}{\mathrm{e}x}\right)\\&=\lim_{x\to\infty}x\cdot\frac{1}{\mathrm{e}x}=\frac{1}{\mathrm{e}},\end{aligned}$$  
故曲线的斜渐近线为 $y=x+\dfrac{1}{\mathrm{e}}$. 选 (C).

---

**09.**（填空题）曲线 $x^{2}-xy+y^{2}=1$ 在点 $(1,1)$ 处的曲率为 \_\_\_\_\_\_.

**答案**：$\dfrac{3\sqrt{2}}{2}$

**解析**：对 $x^2-xy+y^2=1$ 的两边关于 $x$ 求导，有  
$$2x-(y+xy')+2y\cdot y'=0,\qquad(*)$$  
代入 $x=1,y=1$ 得 $2-(1+y')+2y'=0$，故 $y'(1)=-1$.  
$(*)$ 式两边再对 $x$ 求导，有  
$$2-y'-y'-xy''+2(y')^2+2y\cdot y''=0,$$  
代入 $x=1,y=1,y'(1)=-1$，得 $4-y''+2+2y''=0$，故 $y''(1)=-6$.  
所以所求曲率为  
$$k=\frac{|y''|}{\left[1+(y')^2\right]^{\frac{3}{2}}}\Bigg|_{(1,1)}=\frac{3\sqrt{2}}{2}.$$

---

**10.**（选择题）已知曲线 $y=f(x)$ 在其点 $(0,1)$ 处的曲率圆方程为 $(x-1)^{2}+y^{2}=2$, 且当 $x\to 0$ 时, 二阶可导函数 $f(x)$ 与 $a+bx+cx^{2}$ 的差为 $o(x^{2})$, 则(  ).

(A) $a=0, b=1, c=\dfrac{3}{2}$  
(B) $a=1, b=0, c=1$  
(C) $a=1, b=1, c=-1$  
(D) $a=1, b=0, c=-1$

**答案**：(C)

**解析**：由题可知，点 $(0,1)$ 在曲线上，故 $f(0)=1$.  
对曲率圆方程 $(x-1)^2+y^2=2$ 关于 $x$ 求导，得  
$$2(x-1)+2y\cdot y'=0,\qquad(*)$$  
故可得  
$$y'=\frac{-2(x-1)}{2y},$$  
即有 $f'(0)=y'\Big|_{x=0}=1$.  
对 $(*)$ 式两边关于 $x$ 求导，得  
$$2+2(y')^2+2y\cdot y''=0,$$  
代入 $f(0)=1,f'(0)=1$，可得 $f''(0)=y''\Big|_{x=0}=-2$.  
故当 $x\to 0$ 时，有  
$$f(x)=f(0)+f'(0)x+\frac{f''(0)}{2}x^2+o(x^2)=1+x-x^2+o(x^2).$$  
故由题意知，$a=1,b=1,c=-1$.

---

**11.**（选择题）设在 $(-\infty,+\infty)$ 内, $f''(x)<0$, $f(0)\geqslant 0$, 则函数 $\dfrac{f(x)}{x}$(  ).

(A) 在 $(-\infty,0)$ 内单调减少, 在 $(0,+\infty)$ 内单调增加  
(B) 在 $(-\infty,0)$ 和 $(0,+\infty)$ 内单调减少  
(C) 在 $(-\infty,0)$ 内单调增加, 在 $(0,+\infty)$ 内单调减少  
(D) 在 $(-\infty,0)$ 和 $(0,+\infty)$ 内单调增加

**答案**：(B)

**解析**：$\left[\dfrac{f(x)}{x}\right]'=\dfrac{xf'(x)-f(x)}{x^2}.$  
令 $F(x)=xf'(x)-f(x)$，  
则 $F'(x)=f'(x)+xf''(x)-f'(x)=xf''(x)$.  
因为在 $(-\infty,+\infty)$ 内，$f''(x)<0$，则当 $x>0$ 时，$F'(x)<0$；当 $x<0$ 时，$F'(x)>0$. 又 $F(0)=-f(0)\leqslant 0$，故 $F(x)$ 在 $(-\infty,0)$ 和 $(0,+\infty)$ 内均小于 0.  
于是，在 $(-\infty,0)$ 和 $(0,+\infty)$ 内 $\left[\dfrac{f(x)}{x}\right]'=\dfrac{F(x)}{x^2}<0$，故应选 (B).  
【注】因为 $x^2>0$，所以在讨论 $\dfrac{xf'(x)-f(x)}{x^2}$ 时，只需讨论 $xf'(x)-f(x)$ 的正负.

---

**12.**（选择题）设 $f(x)$ 连续, 且 $\lim\limits_{x\to 0}\dfrac{f(x)}{x^{2}}=k\,(k<0)$, 则 $f(x)$ 在点 $x=0$ 处(  ).

(A) 导数不存在  
(B) 导数存在, 且 $f'(0)\neq 0$  
(C) 取得极小值  
(D) 取得极大值

**答案**：(D)

**解析**：由题设知 $\lim_{x\to 0}f(x)=0=f(0)$.  
由 $\lim_{x\to 0}\dfrac{f(x)}{x^2}=k\,(k<0)$，知在点 $x=0$ 的某去心邻域内，有 $\dfrac{f(x)}{x^2}=k+\alpha$，其中，当 $x\to 0$ 时，$\alpha\to 0$，则  
$$f(x)=kx^2+\alpha x^2.$$  
于是在点 $x=0$ 的某去心邻域内，有 $f(x)-f(0)<0$，即 $f(0)$ 为极大值.

---

**13.**（选择题）设 $M=\max\{1,\sqrt{2},\sqrt[3]{3},\cdots,\sqrt[n]{n}\}\,(n>4)$, 则 $M=(\quad)$.

(A) $\sqrt{2}$  
(B) $\sqrt[3]{3}$  
(C) $\sqrt[4]{4}$  
(D) $\sqrt[n]{n}$

**答案**：(B)

**解析**：令 $f(x)=\sqrt[x]{x}$，则 $f'(x)=\sqrt[x]{x}\cdot\dfrac{1}{x^2}(1-\ln x)$. 令 $f'(x)=0$，得唯一驻点 $x=\mathrm{e}$.  
当 $0<x<\mathrm{e}$ 时，$f'(x)>0$，则 $f(1)<f(2)$，即 $1<\sqrt{2}$；  
当 $\mathrm{e}<x<+\infty$ 时，$f'(x)<0$，则 $f(3)>f(4)>\cdots>f(n)$，即 $\sqrt[3]{3}>\sqrt[4]{4}>\cdots>\sqrt[n]{n}$.  
因为  
$$(\sqrt{2})^6=2^3=8<(\sqrt[3]{3})^6=3^2=9,$$  
所以 $\sqrt{2}<\sqrt[3]{3}$.  
故选项 (B) 正确.

---

**14.**（填空题）设函数 $f(x)=n^{2}\mathrm{e}^{\frac{x}{n}}-(1+n)x$, 若 $f(x)$ 在 $x=\xi_{n}$ 处取得极值, 则 $\lim\limits_{n\to\infty}\xi_{n}=$ \_\_\_\_\_\_.

**答案**：1

**解析**：$f'(x)=n\mathrm{e}^{\frac{x}{n}}-(1+n)$，令 $f'(x)=0$，得驻点 $x=n\ln\dfrac{n+1}{n}$.  
又 $f''(x)=\mathrm{e}^{\frac{x}{n}}>0$，故 $x=\xi_n=n\ln\dfrac{n+1}{n}$ 为极小值点，从而  
$$\lim_{n\to\infty}\xi_n=\lim_{n\to\infty}\frac{\ln\left(1+\frac{1}{n}\right)}{\frac{1}{n}}=1.$$

---

**15.**（解答题）函数 $f(x)$ 对于一切实数 $x$ 满足微分方程 $$xf''(x)+5x^{2}\left[f'(x)\right]^{2}=2\left(1-\mathrm{e}^{-x}\right).$$ (1) 若 $x=a\,(a\neq 0)$ 时, $f(x)$ 取极值, 判别其是极大值还是极小值; (2) 若 $x=0$ 时, $f(x)$ 取极值, 判别其为极大值还是极小值.

**解析**：(1) 由 $f(x)$ 可导，且在 $x=a$ 处取极值，故 $f'(a)=0\,(a\neq 0)$. 将 $x=\mathrm{e}$ 代入方程得到  
$$af''(a)=2(1-\mathrm{e}^{-a}).$$  
从而  
$$f''(a)=\frac{2(1-\mathrm{e}^{-a})}{a},$$  
由 $a\neq 0$，易知 $f''(a)>0$，故 $f(a)$ 为 $f(x)$ 的极小值.  
(2) 由于 $f(x)$ 对一切实数 $x$ 二阶可导，$f(0)$ 为极值，故 $f'(0)=0$ 且 $\lim_{x\to 0}f''(x)=0$.  
又  
$$\begin{aligned}f''(0)&=\lim_{x\to 0}\frac{f'(x)-f'(0)}{x-0}\\&=\lim_{x\to 0}\frac{f'(x)}{x}=\lim_{x\to 0}f''(x)\\&=\lim_{x\to 0}\left(2\cdot\frac{1-\mathrm{e}^{-x}}{x}-5x[f'(x)]^2\right)\\&=\lim_{x\to 0}2\cdot\frac{1-\mathrm{e}^{-x}}{x}\\&=2>0,\end{aligned}$$  
故 $f(0)$ 为 $f(x)$ 的极小值.

---

**16.**（选择题）设 $g(x)$ 在 $x=0$ 的某邻域内连续, $f(x)$ 具有一阶连续导数, 且满足 $\lim\limits_{x\to 0}\dfrac{g(x)}{x}=-3$, $f'(x)=\ln(1+x^{2})-x\displaystyle\int_{0}^{x}g(xt)\,\mathrm{d}t$, 则(  ).

(A) $x=0$ 是 $f(x)$ 的极大值点  
(B) $x=0$ 是 $f(x)$ 的极小值点  
(C) $(0,f(0))$ 是曲线 $y=f(x)$ 的拐点  
(D) 以上结论均不正确

**答案**：(C)

**解析**：

$$\begin{aligned}f'(x)&=\ln(1+x^2)-x\int_0^x g(xt)\,\mathrm{d}t\\&=\ln(1+x^2)-\int_0^x g(xt)\,\mathrm{d}(xt)\\&\xlongequal{xt=u}\ln(1+x^2)-\int_0^{x^2}g(u)\,\mathrm{d}u.\end{aligned}$$  
$f''(x)=\dfrac{2x}{1+x^2}-g(x)$，等式两边同除以 $x$ 并取极限，有  
$$\lim_{x\to 0}\frac{f''(x)}{x}=\lim_{x\to 0}\left[\frac{2}{1+x^2}-\frac{g(x)}{x}\right]=2+3=5.$$  
由极限性质知 $f''(x)$ 在 $x=0$ 处左右两侧改变符号，因此 $(0,f(0))$ 是拐点，故选 (C).

---

**17.**（选择题）已知函数 $y=f(x)$, 对一切 $x$ 满足 $\sqrt[3]{x}f''(x)+xf'(x)=\mathrm{e}^{-x}-1$, 若 $f'(x_{0})=0\,(x_{0}\neq 0)$, 则(  ).

(A) $x=x_{0}$ 是 $f(x)$ 的极小值点  
(B) $x=x_{0}$ 是 $f(x)$ 的极大值点  
(C) $(x_{0},f(x_{0}))$ 是曲线 $y=f(x)$ 的拐点  
(D) 以上结论均不正确

**答案**：(B)

**解析**：由 $f'(x_0)=0$ 知 $x=x_0$ 为驻点，将 $x=x_0$ 代入等式，有 $\sqrt[3]{x_0}f''(x_0)=\mathrm{e}^{-x_0}-1$，又 $x_0\neq 0$，从而  
$$f''(x_0)=\frac{1-\mathrm{e}^{x_0}}{\mathrm{e}^{x_0}\sqrt[3]{x_0}}.$$  
当 $x_0>0$ 时，$f''(x_0)<0$；  
当 $x_0<0$ 时，仍有 $f''(x_0)<0$.  
故 $x=x_0$ 为 $f(x)$ 的极大值点.

---

**18.**（解答题）已知函数 $f(x)=ax^{3}+x^{2}+2$ 在 $x=0$ 和 $x=-1$ 处取得极值, 求 $f(x)$ 的增减区间、极大值、极小值和拐点.

**解析**：【分析】函数 $f(x)$ 表达式中含有未知参数 $a$，可以用已知 $f(x)$ 在 $x=0$ 和 $x=-1$ 处取得极值来确定 $a$，分析 $f'(x)$ 和 $f''(x)$ 的正负就可以定出 $f(x)$ 的增减区间、极大值、极小值和拐点.  
【解析】$f'(x)=3ax^2+2x=x(3ax+2)$.  
令其为零，得驻点为 $x_1=0,x_2=-\dfrac{2}{3a}$.  
由已知可得 $a=\dfrac{2}{3}$，于是  
$$f'(x)=2x(x+1),f''(x)=4x+2.$$  
令 $f''(x)=0$，得 $x=-\dfrac{1}{2}$，列表分析：  
【图】表格：行为 $x$、$f'(x)$、$f''(x)$、$f(x)$；$x$ 行各列依次为 $(-\infty,-1)$、$-1$、$\left(-1,-\frac{1}{2}\right)$、$-\frac{1}{2}$、$\left(-\frac{1}{2},0\right)$、$0$、$(0,+\infty)$；$f'(x)$ 行依次为 $+$、$0$、$-$、$-$、$-$、$0$、$+$；$f''(x)$ 行依次为 $-$、$-$、$-$、$0$、$+$、$+$、$+$；$f(x)$ 行依次为上升箭头、极大值、下降箭头、拐点、下降箭头、极小值、上升箭头。  
所以 $(-\infty,-1)$ 和 $(0,+\infty)$ 是 $f(x)$ 的增区间，$(-1,0)$ 是减区间；$f(-1)=\dfrac{7}{3}$ 是极大值，$f(0)=2$ 是极小值；点 $\left(-\dfrac{1}{2},\dfrac{13}{6}\right)$ 是曲线的拐点.

---

**19.**（选择题）设 $f(x)=nx(1-x)^{n}\,(n\in \mathbf{N}^{*})$, 且记 $M(n)=\max\limits_{x\in[0,1]}f(x)$, 则必有(  ).

(A) $\lim\limits_{n\to\infty}M(n)=\mathrm{e}$  
(B) $\lim\limits_{n\to\infty}M(n)=\dfrac{1}{\mathrm{e}}$  
(C) $\lim\limits_{n\to\infty}M(n)=0$  
(D) $\lim\limits_{n\to\infty}M(n)=\infty$

**答案**：(B)

**解析**：由题设，$f(x)=nx(1-x)^n$，所以  
$$f'(x)=n(1-x)^{n-1}\left[1-(n+1)x\right].$$  
令 $f'(x)=0$，得 $x_1=\dfrac{1}{n+1}$（易知其为极大值点），$x_2=1$（易知其不是极大值点）.  
于是 $f(x_1)=\dfrac{n}{n+1}\left(1-\dfrac{1}{n+1}\right)^n$（最大值），故  
$$\lim_{n\to\infty}M(n)=\lim_{n\to\infty}\frac{n}{n+1}\left(1-\frac{1}{n+1}\right)^n=\lim_{n\to\infty}\left(\frac{n}{n+1}\right)^{n+1}=\lim_{n\to\infty}\frac{1}{\left(1+\frac{1}{n}\right)^n\left(1+\frac{1}{n}\right)}=\frac{1}{\mathrm{e}}.$$  
【注】因 $f''\left(\dfrac{1}{n+1}\right)<0$，故 $f\left(\dfrac{1}{n+1}\right)$ 为极大值. 而当 $0<x<1$ 时，$f(x)>0=f(1)$，故 $f(1)$ 不是极大值.

---

**20.**（选择题）曲线 $y=\dfrac{x^{2}+1}{\sqrt{x^{2}-1}}$ 的渐近线的条数为(  ).

(A) 4  
(B) 3  
(C) 2  
(D) 1

**答案**：(A)

**解析**：因 $\lim_{x \to \pm 1} \dfrac{x^2+1}{\sqrt{x^2-1}}=+\infty$，故 $x=-1$ 和 $x=1$ 是曲线的两条铅直渐近线.  
又  
$$a=\lim_{x \to \infty} \frac{y}{x}=\lim_{x \to \infty} \frac{x^2+1}{x\sqrt{x^2-1}}=\lim_{x \to \infty} \frac{x^2+1}{x|x|\sqrt{1-\dfrac{1}{x^2}}}=-1,$$  
$$b=\lim_{x \to \infty}(y-ax)=\lim_{x \to \infty}\left(\frac{x^2-1}{\sqrt{x^2-1}}-x\right)=0.$$  
因此，$y=-x$ 是曲线的一条斜渐近线. 同理可求得 $y=x$ 也是曲线的一条斜渐近线.

---

**21.**（选择题）曲线 $y=\dfrac{2+\mathrm{e}^{-x^{2}}}{1-\mathrm{e}^{-x^{2}}}$(  ).

(A) 仅有斜渐近线  
(B) 仅有水平渐近线  
(C) 仅有铅直渐近线  
(D) 既有水平渐近线, 又有铅直渐近线

**答案**：(D)

**解析**：由 $\lim_{x \to \infty} \dfrac{2+\mathrm{e}^{-x^2}}{1-\mathrm{e}^{-x^2}}=2$，得 $y=2$ 为水平渐近线，从而知曲线无斜渐近线.  
由 $\lim_{x \to 0} \dfrac{2+\mathrm{e}^{-x^2}}{1-\mathrm{e}^{-x^2}}=\infty$，得 $x=0$ 为铅直渐近线.  
故选(D).

---

**22.**（填空题）曲线 $y=(4+5x)\mathrm{e}^{-\frac{1}{x}}$ 的斜渐近线是 \_\_\_\_\_\_.

**答案**：$y = 5x - 1$

**解析**：

$$a=\lim_{x \to \infty} \frac{y}{x}=\lim_{x \to \infty} \frac{4+5x}{x}\mathrm{e}^{-\frac{1}{x}}=5.$$  
$$b=\lim_{x \to \infty}(y-ax)=\lim_{x \to \infty}\left[(4+5x)\mathrm{e}^{-\frac{1}{x}}-5x\right]=\lim_{x \to \infty} 4\mathrm{e}^{-\frac{1}{x}}+5\lim_{x \to \infty} x\left(\mathrm{e}^{-\frac{1}{x}}-1\right)=4+5\lim_{x \to \infty} \frac{\mathrm{e}^{-\frac{1}{x}}-1}{\dfrac{1}{x}}=4+5\lim_{x \to \infty} \frac{-\dfrac{1}{x}}{\dfrac{1}{x}}=-1.$$  
所以斜渐近线为 $y=5x-1$.

---

**23.**（填空题）曲线 $y=x^{2}+x$ 在点 $(-1,0)$ 的曲率是 \_\_\_\_\_\_.

**答案**：$\frac{\sqrt{2}}{2}$

**解析**：将 $y'=2x+1$，$y''=2$ 代入曲率公式 $k=\dfrac{|y''|}{\left[1+(y')^2\right]^{\frac{3}{2}}}$，得  
$$k=\dfrac{2}{\left[1+(2x+1)^2\right]^{\frac{3}{2}}}\bigg|_{x=-1}=\dfrac{\sqrt{2}}{2}.$$

---
