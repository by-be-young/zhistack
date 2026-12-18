# 6.4 多维随机变量及其分布

> 强化篇 · 概率论与数理统计｜原书「第4章 多维随机变量及其分布」｜共 6 题（选择题 3 · 填空题 2 · 解答题 1）

## 习题精选

**01.**（选择题）设 $X,Y$ 独立同分布，$P\{X=k\}=\dfrac{1}{a^k},k=1,2,\cdots$，则 $P\{X>Y\}=（　）$.

(A) $\dfrac{1}{2}$  
(B) $\dfrac{1}{2a}$  
(C) $\dfrac{1}{3}$  
(D) $\dfrac{1}{3a}$

**答案**：(C)

**解析**：由题意知 $a>1$，再由概率分布的归一性，有 $\sum\limits_{k=1}^{\infty}\frac{1}{a^k}=\frac{\frac{1}{a}}{1-\frac{1}{a}}=\frac{1}{a-1}=1$，得 $a=2$。又 $P\{X>Y\}+P\{X=Y\}+P\{X<Y\}=1$，且显然 $P\{X>Y\}=P\{X<Y\}$，由  
$$P\{X=Y\}=\sum_{k=1}^{\infty}P\{X=k,Y=k\}=\sum_{k=1}^{\infty}\frac{1}{2^k}\cdot\frac{1}{2^k}=\sum_{k=1}^{\infty}\frac{1}{4^k}=\frac{\frac{1}{4}}{1-\frac{1}{4}}=\frac{1}{3},$$  
故  
$$P\{X>Y\}=\frac{1}{2}(1-P\{X=Y\})=\frac{1}{3}.$$

---

**02.**（选择题）设随机变量 $X,Y$ 相互独立，且 $X\sim U(-2,4),Y\sim\begin{pmatrix}-2 & 2\\ \dfrac{3}{4} & \dfrac{1}{4}\end{pmatrix}$，则 $P\{XY>2\}=（　）$.

(A) $\dfrac{1}{6}$  
(B) $\dfrac{1}{4}$  
(C) $\dfrac{1}{3}$  
(D) $\dfrac{1}{2}$

**答案**：(B)

**解析**：由于 $X\sim U(-2,4)$，因此 $X$ 的概率密度为 $f(x)=\begin{cases}\frac{1}{6}, & -2<x<4,\\ 0, & \text{其他}.\end{cases}$ 又随机变量 $X$，$Y$ 相互独立，故  
$$\begin{aligned}P\{XY>2\}&=P\{Y=-2\}P\{XY>2\,|\,Y=-2\}+P\{Y=2\}P\{XY>2\,|\,Y=2\}\\&=P\{Y=-2\}P\{X<-1\}+P\{Y=2\}P\{X>1\}\\&=\frac{3}{4}\int_{-2}^{-1}\frac{1}{6}\mathrm{d}x+\frac{1}{4}\int_{1}^{4}\frac{1}{6}\mathrm{d}x=\frac{3}{4}\times\frac{1}{6}+\frac{1}{4}\times\frac{3}{6}=\frac{1}{4}.\end{aligned}$$

---

**03.**（选择题）设二维随机变量 $(X,Y)$ 的概率密度为 $f(x,y)=\begin{cases}\dfrac{1}{4}, & -1\leqslant x<1,0\leqslant y<2,\\ 0, & \text{其他},\end{cases}$ 则二次型 $g(x_1,x_2,x_3)=x_1^2+2x_2^2+Yx_3^2+2x_1x_2+2Xx_1x_3$ 正定的概率为（　）.

(A) $\dfrac{2}{3}$  
(B) $\dfrac{1}{2}$  
(C) $\dfrac{1}{3}$  
(D) $\dfrac{1}{4}$

**答案**：(A)

**解析**：题设二次型 $g(x_1,x_2,x_3)$ 对应的矩阵为  
$$A=\begin{pmatrix}1&1&X\\1&2&0\\X&0&Y\end{pmatrix}.$$  
注意到 $A$ 的顺序主子式：$\Delta_1=1>0$，$\Delta_2=\begin{vmatrix}1&1\\1&2\end{vmatrix}=1>0$，$\Delta_3=|A|$，故若要 $A$ 正定，当且仅当  
$$|A|=\begin{vmatrix}1&1&X\\1&2&0\\X&0&Y\end{vmatrix}=Y-2X^2>0.$$  
故 $g(x_1,x_2,x_3)$ 正定的概率为  
$$P\{Y-2X^2>0\}=\int_{-1}^{1}\mathrm{d}x\int_{2x^2}^{2}\frac{1}{4}\mathrm{d}y=\frac{2}{3}.$$

---

**04.**（填空题）设 $X_1,X_2,\cdots,X_n$ 是来自总体 $X$ 的简单随机样本，$Y=\max\limits_{2\leqslant i\leqslant n}\{X_i\}$，已知 $X$ 的概率密度为 $f(x)=\begin{cases}\mathrm{e}^{-x}, & x>0,\\ 0, & x\leqslant 0,\end{cases}$ 则 $P\{X_1Y-Y<0\}=$ \_\_\_\_\_\_.

**答案**：$1-\frac{1}{e}$

**解析**：总体 $X$ 的分布函数为 $F(x)=P\{X\leqslant x\}=\int_{-\infty}^{x}f(t)\mathrm{d}t=\begin{cases}1-\mathrm{e}^{-x}, & x\geqslant 0,\\ 0, & x<0,\end{cases}$ 所以 $Y$ 的分布函数为  
$$\begin{aligned}F_Y(y)&=P\{Y\leqslant y\}=P\{X_2\leqslant y,X_3\leqslant y,\cdots,X_n\leqslant y\}\\&=P\{X_2\leqslant y\}P\{X_3\leqslant y\}\cdots P\{X_n\leqslant y\}=[F(y)]^{n-1}\\&=\begin{cases}(1-\mathrm{e}^{-y})^{n-1}, & y\geqslant 0,\\ 0, & y<0.\end{cases}\end{aligned}$$  
因为 $P\{X_1<1\}=F(1)=1-\frac{1}{\mathrm{e}}$，且 $X_1$ 与 $Y$ 相互独立，所以  
$$\begin{aligned}P\{X_1Y-Y<0\}&=P\{X_1<1,Y>0\}+P\{X_1>1,Y<0\}\\&=P\{X_1<1\}P\{Y>0\}+P\{X_1>1\}P\{Y<0\}\\&=F(1)[1-F_Y(0)]+[1-F(1)]F_Y(0)\\&=1-\frac{1}{\mathrm{e}}.\end{aligned}$$

---

**05.**（填空题）设随机变量 $X$ 在 $[0,2]$ 上服从均匀分布，$Y$ 服从参数为 $\lambda=2$ 的指数分布，且 $X,Y$ 相互独立，则关于 $a$ 的方程 $a^2+Xa+Y=0$ 有实根的概率为 \_\_\_\_\_\_（答案用标准正态分布的分布函数 $\Phi(x)$ 表示）.

**答案**：$\frac{4+\sqrt{2\pi}}{4}-\frac{\sqrt{2\pi}}{2}\Phi(2)$

**解析**：由于 $f_X(x)=\begin{cases}\frac{1}{2}, & 0\leqslant x\leqslant 2,\\ 0, & \text{其他},\end{cases}$ $f_Y(y)=\begin{cases}2\mathrm{e}^{-2y}, & y>0,\\ 0, & \text{其他},\end{cases}$ 且 $X,Y$ 相互独立，故  
$$f(x,y)=\begin{cases}\mathrm{e}^{-2y}, & 0\leqslant x\leqslant 2,y>0,\\ 0, & \text{其他}.\end{cases}$$  
方程 $a^2+Xa+Y=0$ 有实根，则需要 $X^2-4Y\geqslant 0$，即 $Y\leqslant\frac{X^2}{4}$。如图所示，故方程有实根的概率为  
【图】平面直角坐标系中第一象限内曲线 $y=\frac{x^2}{4}$ 自原点上升，$x$ 轴上标注 $2$，曲线下方与 $0\leqslant x\leqslant 2$ 之间的区域为阴影。  
$$P\left\{Y\leqslant\frac{X^2}{4}\right\}=\iint\limits_{y\leqslant\frac{x^2}{4}}f(x,y)\,\mathrm{d}x\mathrm{d}y=\iint\limits_{\substack{0\leqslant x\leqslant 2\\0\leqslant y\leqslant\frac{x^2}{4}}}\mathrm{e}^{-2y}\,\mathrm{d}x\mathrm{d}y$$  
$$\begin{aligned}&=\int_{0}^{2}\mathrm{d}x\int_{0}^{\frac{x^2}{4}}\mathrm{e}^{-2y}\mathrm{d}y=-\frac{1}{2}\int_{0}^{2}\left(\mathrm{e}^{-2y}\Big|_{0}^{\frac{x^2}{4}}\right)\mathrm{d}x\\&=-\frac{1}{2}\int_{0}^{2}(\mathrm{e}^{-\frac{x^2}{2}}-1)\,\mathrm{d}x=1-\frac{1}{2}\int_{0}^{2}\mathrm{e}^{-\frac{x^2}{2}}\,\mathrm{d}x\\&=1-\frac{\sqrt{2\pi}}{2}\int_{0}^{2}\frac{1}{\sqrt{2\pi}}\mathrm{e}^{-\frac{x^2}{2}}\,\mathrm{d}x\\&=1-\frac{\sqrt{2\pi}}{2}[\Phi(2)-\Phi(0)]\\&=1+\frac{\sqrt{2\pi}}{4}-\frac{\sqrt{2\pi}}{2}\Phi(2)\\&=\frac{4+\sqrt{2\pi}}{4}-\frac{\sqrt{2\pi}}{2}\Phi(2).\end{aligned}$$

---

**06.**（解答题）设二维正态随机变量 $(X,Y)$ 的概率密度为 $f(x,y)$，已知条件概率密度 $f_{X\mid Y}(x\mid y)=A\mathrm{e}^{-\frac{2}{3}\left(x-\frac{y}{2}\right)^2}$ 和 $f_{Y\mid X}(y\mid x)=B\mathrm{e}^{-\frac{2}{3}\left(y-\frac{x}{2}\right)^2}$. 求：
$(1)$ 常数 $A$ 和 $B$；
$(2)$ 边缘概率密度 $f_X(x)$ 和 $f_Y(y)$；
$(3)f(x,y)$.

**解析**：【分析】(1) 由性质 $\int_{-\infty}^{+\infty}f_{X|Y}(x\,|\,y)\,\mathrm{d}x=1$ 可以定出常数 $A$。  
也可以更简单地把 $A\mathrm{e}^{-\frac{2}{3}\left(x-\frac{y}{2}\right)^2}$ 看成形式 $\frac{1}{\sqrt{2\pi}\sigma}\mathrm{e}^{-\frac{(x-\mu)^2}{2\sigma^2}}$，$-\infty<x<+\infty$。再由 $-\frac{2}{3}\left(x-\frac{y}{2}\right)^2=-\frac{(x-\mu)^2}{2\sigma^2}$ 求出 $\sigma$，然后求出 $A=\frac{1}{\sqrt{2\pi}\sigma}$。同理可得常数 $B$。  
(2) $f_{X|Y}(x\,|\,y)=\frac{f(x,y)}{f_Y(y)}$，$f_{Y|X}(y\,|\,x)=\frac{f(x,y)}{f_X(x)}$，故 $\frac{f_{X|Y}(x\,|\,y)}{f_{Y|X}(y\,|\,x)}=\frac{f_X(x)}{f_Y(y)}$，从而将 $x,y$ 的函数分离。  
(3) $f(x,y)=f_{X|Y}(x\,|\,y)\cdot f_Y(y)$。  
【解析】(1) 令 $A\mathrm{e}^{-\frac{2}{3}\left(x-\frac{y}{2}\right)^2}=\frac{1}{\sqrt{2\pi}\sigma}\mathrm{e}^{-\frac{(x-\mu)^2}{2\sigma^2}}$，即 $\begin{cases}-\frac{2}{3}\left(x-\frac{y}{2}\right)^2=-\frac{(x-\mu)^2}{2\sigma^2},\\ A=\frac{1}{\sqrt{2\pi}\sigma},\end{cases}$ 解得  
$$\mu=\frac{y}{2},\sigma=\frac{\sqrt{3}}{2},A=\sqrt{\frac{2}{3\pi}}.$$  
同理得 $B=\sqrt{\frac{2}{3\pi}}$。  
(2) $\frac{f_{X|Y}(x\,|\,y)}{f_{Y|X}(y\,|\,x)}=\frac{f_X(x)}{f_Y(y)}=\mathrm{e}^{-\frac{2}{3}\left[\left(x^2-xy+\frac{y^2}{4}\right)-\left(y^2-xy+\frac{x^2}{4}\right)\right]}=\mathrm{e}^{-\frac{x^2-y^2}{2}}=\frac{\mathrm{e}^{-\frac{x^2}{2}}}{\mathrm{e}^{-\frac{y^2}{2}}}$，故 $f_X(x)=C\mathrm{e}^{-\frac{x^2}{2}}$，$f_Y(y)=C\mathrm{e}^{-\frac{y^2}{2}}$，显然 $C=\frac{1}{\sqrt{2\pi}}$，即  
$$f_X(x)=\frac{1}{\sqrt{2\pi}}\mathrm{e}^{-\frac{x^2}{2}},-\infty<x<+\infty,$$  
$$f_Y(y)=\frac{1}{\sqrt{2\pi}}\mathrm{e}^{-\frac{y^2}{2}},-\infty<y<+\infty.$$  
(3) $f(x,y)=f_{X|Y}(x\,|\,y)\cdot f_Y(y)=\sqrt{\frac{2}{3\pi}}\,\mathrm{e}^{-\frac{2}{3}\left(x-\frac{y}{2}\right)^2}\cdot\frac{1}{\sqrt{2\pi}}\mathrm{e}^{-\frac{y^2}{2}}$  
$$=\frac{1}{\sqrt{3\pi}}\mathrm{e}^{-\frac{2}{3}(x^2-xy+y^2)}\ (-\infty<x<+\infty,-\infty<y<+\infty).$$

---
