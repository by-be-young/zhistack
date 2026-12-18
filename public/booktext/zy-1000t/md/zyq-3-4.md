# 3.4 随机变量的数字特征

> 基础篇 · 概率论与数理统计｜原书「第4章 随机变量的数字特征」｜共 19 题（选择题 10 · 填空题 4 · 解答题 5）

## 习题精选

**01.**（选择题）设随机变量 $X \sim E(1)$，记 $Y=\max\{X,1\}$，则 $E(Y)=$(  ).

(A) 1  
(B) $1-\mathrm{e}^{-1}$  
(C) $1+\mathrm{e}^{-1}$  
(D) $\mathrm{e}^{-1}$

**答案**：(C)

**解析**：$E(Y)=E(\max\{X,1\})=\int_{-\infty}^{+\infty}\max\{x,1\}f(x)\mathrm{d}x$,其中  
$$f(x)=\begin{cases}\mathrm{e}^{-x}, & x>0,\\ 0, & x\leqslant 0,\end{cases}$$  
即  
$$E(Y)=\int_{-\infty}^{+\infty}\max\{x,1\}f(x)\mathrm{d}x=\int_{0}^{+\infty}\max\{x,1\}\mathrm{e}^{-x}\mathrm{d}x=\int_{0}^{1}\mathrm{e}^{-x}\mathrm{d}x+\int_{1}^{+\infty}x\mathrm{e}^{-x}\mathrm{d}x=1-\mathrm{e}^{-1}+2\mathrm{e}^{-1}=1+\mathrm{e}^{-1}.$$  
故选(C)。

---

**02.**（选择题）设随机变量 $X_1,X_2,X_3$ 的概率密度图像分别如图(a)\~图(c)所示，则(  ).【图】三个图均在区间 $[-1,1]$ 上：(a) 为以 $x=0$ 为峰、两端到 $\pm 1$ 的三角形密度；(b) 为 $[-1,1]$ 上的矩形（均匀分布）密度；(c) 为在 $x=0$ 处为零、向 $\pm 1$ 两端线性上升的 V 形（$|x|$ 形）密度。

(A) D(X\_1)\<D(X\_2)\<D(X\_3)  
(B) D(X\_1)\<D(X\_3)\<D(X\_2)  
(C) D(X\_2)\<D(X\_1)\<D(X\_3)  
(D) D(X\_2)\<D(X\_3)\<D(X\_1)

**答案**：(A)

**解析**：根据概率密度 $f(x)$ 的归一性知,题图(a) 中的 $X_1$ 的概率密度为  
$$f_1(x)=\begin{cases}1+x, & -1\leqslant x<0,\\ 1-x, & 0\leqslant x\leqslant 1,\\ 0, & \text{其他}.\end{cases}$$  
题图(b) 中的 $X_2$ 的概率密度为  
$$f_2(x)=\begin{cases}\dfrac{1}{2}, & -1<x<1,\\ 0, & \text{其他}.\end{cases}$$  
题图(c) 中的 $X_3$ 的概率密度为  
$$f_3(x)=\begin{cases}-x, & -1<x<0,\\ x, & 0\leqslant x<1,\\ 0, & \text{其他}.\end{cases}$$  
因此有  
$$E(X_1)=\int_{-1}^{0}x(1+x)\mathrm{d}x+\int_{0}^{1}x(1-x)\mathrm{d}x=0,$$  
$$E(X_1^2)=\int_{-1}^{0}x^2(1+x)\mathrm{d}x+\int_{0}^{1}x^2(1-x)\mathrm{d}x=\frac{1}{6},$$  
$$D(X_1)=E(X_1^2)-[E(X_1)]^2=\frac{1}{6}.$$  
同理,$E(X_2)=0,E(X_2^2)=\dfrac{1}{3},D(X_2)=\dfrac{1}{3};E(X_3)=0,E(X_3^2)=\dfrac{1}{2},D(X_3)=\dfrac{1}{2}$.  
所以 $D(X_1)<D(X_2)<D(X_3)$。

---

**03.**（选择题）设随机变量 $X$ 服从参数为 $p\ (0<p<1)$ 的几何分布，则 $E\left(\dfrac{1}{X}\right)=($  $)$.

(A) p(1-p)  
(B) $-p\ln p$  
(C) $-(1-p)\ln p$  
(D) $-\dfrac{p\ln p}{1-p}$

**答案**：(D)

**解析**：由题设知,$P\{X=k\}=p(1-p)^{k-1},k=1,2,3,\cdots$,因此有  
$$E\left(\frac{1}{X}\right)=\sum_{k=1}^{\infty}\frac{1}{k}p(1-p)^{k-1}=\frac{p}{1-p}\sum_{k=1}^{\infty}\frac{1}{k}(1-p)^k=\frac{p}{1-p}\sum_{k=1}^{\infty}\frac{1}{k}x^k\Bigg|_{x=1-p}.$$  
令 $S(x)=\displaystyle\sum_{k=1}^{\infty}\frac{1}{k}x^k$,则 $S'(x)=\displaystyle\sum_{k=1}^{\infty}x^{k-1}=\frac{1}{1-x}$,从而有  
$$S(x)=S(0)+\int_{0}^{x}\frac{1}{1-t}\mathrm{d}t=-\ln(1-x),$$  
故 $S(1-p)=-\ln p$,于是 $E\left(\dfrac{1}{X}\right)=-\dfrac{p\ln p}{1-p}$。

---

**04.**（填空题）设随机变量 $X$ 服从参数为 $\lambda=2$ 的泊松分布，则 $P\{X>D(X)\}=$ \_\_\_\_\_\_.

**答案**：$-5\mathrm{e}^{-2}$

**解析**：由于 $X\sim P(2)$,因此 $X$ 的概率分布为 $P\{X=k\}=\dfrac{2^k\mathrm{e}^{-2}}{k!}(k=0,1,2,\cdots)$,且 $D(X)=2$,于是,  
$$P\{X>D(X)\}=P\{X>2\}=1-P\{X\leqslant 2\}=1-\mathrm{e}^{-2}-2\mathrm{e}^{-2}-\frac{2^2\mathrm{e}^{-2}}{2!}=1-5\mathrm{e}^{-2}.$$

---

**05.**（填空题）设随机变量 $X$ 的概率密度为 $f(x)=\begin{cases}2x, & 0<x<1,\\0, & \text{其他},\end{cases}$ $F(x)$ 为 $X$ 的分布函数，$E(X)$ 为 $X$ 的数学期望，则 $P\{F(X)>E(X)\}=$ \_\_\_\_\_\_.

**答案**：$\dfrac{1}{3}$

**解析**：由题意知,  
$$E(X)=\int_{0}^{1}xf(x)\mathrm{d}x=\int_{0}^{1}2x^2\mathrm{d}x=\frac{2}{3}.$$  
由 $F(x)=\displaystyle\int_{-\infty}^{x}f(t)\mathrm{d}t$,得  
$$F(x)=\begin{cases}0, & x<0,\\ x^2, & 0\leqslant x<1,\\ 1, & x\geqslant 1.\end{cases}$$  
从而,  
$$P\{F(X)>E(X)\}=P\left\{X^2>\frac{2}{3}\right\}=1-P\left\{-\sqrt{\frac{2}{3}}\leqslant X\leqslant\sqrt{\frac{2}{3}}\right\}=1-P\left\{0\leqslant X\leqslant\sqrt{\frac{2}{3}}\right\}=1-\int_{0}^{\sqrt{\frac{2}{3}}}2x\mathrm{d}x=\frac{1}{3}.$$

---

**06.**（填空题）设随机变量 $X$ 服从参数为 $\lambda(\lambda>0)$ 的指数分布，则 $X$ 落在数学期望 $E(X)$ 和方差 $D(X)$ 之间的概率为 \_\_\_\_\_\_.

**答案**：$\left|\mathrm{e}^{-1}-\mathrm{e}^{-\frac{1}{\lambda}}\right|$

**解析**：由 $X$ 服从参数为 $\lambda$ 的指数分布,知 $E(X)=\dfrac{1}{\lambda},D(X)=\dfrac{1}{\lambda^2}$.  
当 $\lambda<1$ 时,所求概率为  
$$P\left\{\frac{1}{\lambda}<X<\frac{1}{\lambda^2}\right\}=\int_{\frac{1}{\lambda}}^{\frac{1}{\lambda^2}}\lambda\mathrm{e}^{-\lambda x}\mathrm{d}x\xlongequal{t=\lambda x}\int_{1}^{\frac{1}{\lambda}}\mathrm{e}^{-t}\mathrm{d}t=\mathrm{e}^{-1}-\mathrm{e}^{-\frac{1}{\lambda}};$$  
当 $\lambda\geqslant 1$ 时,所求概率为  
$$P\left\{\frac{1}{\lambda^2}<X<\frac{1}{\lambda}\right\}=\int_{\frac{1}{\lambda^2}}^{\frac{1}{\lambda}}\lambda\mathrm{e}^{-\lambda x}\mathrm{d}x\xlongequal{t=\lambda x}\int_{\frac{1}{\lambda}}^{1}\mathrm{e}^{-t}\mathrm{d}t=\mathrm{e}^{-\frac{1}{\lambda}}-\mathrm{e}^{-1}.$$

---

**07.**（解答题）在 $(0,1)$ 线段上随机投掷两点，该两点的距离为 $X$，求：
(1) $X$ 的分布函数 $F(x)$ 和概率密度 $f(x)$；
(2) $X$ 的数学期望 $E(X)$.

**解析**：设所投两点为 $X_1$ 和 $X_2$,显然 $(X_1,X_2)$ 在正方形区域 $0<x_1<1,0<x_2<1$ 上服从均匀分布,即有 $X_1$ 和 $X_2$ 的联合概率密度为  
$$f(x_1,x_2)=\begin{cases}1, & 0<x_1<1,0<x_2<1,\\ 0, & \text{其他}.\end{cases}$$  
由题设,距离为 $X=|X_1-X_2|$.  
(1)如图所示,【图】直角坐标系 $x_1Ox_2$ 中的单位正方形,两条斜线分别为 $x_1-x_2=x$ 与 $x_1-x_2=-x$,两线之间的带状阴影区域为满足 $|x_1-x_2|\leqslant x$ 的部分,图中标注了截距 $x$ 与 $1$。当 $x\leqslant 0$ 时,$F(x)=P\{X\leqslant x\}=0$;  
当 $x\geqslant 1$ 时,$F(x)=P\{X\leqslant x\}=1$;  
当 $0<x<1$ 时,  
$$F(x)=P\{X\leqslant x\}=P\{|X_1-X_2|\leqslant x\}=\iint\limits_{\substack{|x_1-x_2|\leqslant x\\ 0<x_1,x_2<1}}\mathrm{d}x_1\mathrm{d}x_2=1-(1-x)^2=2x-x^2.$$  
所以  
$$F(x)=\begin{cases}0, & x\leqslant 0,\\ 2x-x^2, & 0<x<1,\\ 1, & x\geqslant 1,\end{cases}f(x)=\begin{cases}2-2x, & 0<x<1,\\ 0, & \text{其他}.\end{cases}$$  
$(2)E(X)=\displaystyle\int_{-\infty}^{+\infty}xf(x)\mathrm{d}x=\int_{0}^{1}x(2-2x)\mathrm{d}x=\left(x^2-\frac{2}{3}x^3\right)\Big|_{0}^{1}=\frac{1}{3}$。

---

**08.**（解答题）已知随机变量 $X$ 的概率密度为 $f(x)=A\mathrm{e}^{x(B-x)}\ (-\infty<x<+\infty)$，$E(X)=2D(X)$，求：
(1) 常数 $A,B$ 的值；
(2) $E(X^2+\mathrm{e}^X)$ 的值；
(3) $Y=|\sqrt{2}(X-1)|$ 的分布函数 $F(y)$.

**解析**：(1)$f(x)=A\mathrm{e}^{x(B-x)}=A\mathrm{e}^{-x^2+Bx}=A\mathrm{e}^{\frac{B^2}{4}}\mathrm{e}^{-\left(x-\frac{B}{2}\right)^2}$,  
可以将 $f(x)$ 看成正态分布 $N\left(\dfrac{B}{2},\dfrac{1}{2}\right)$ 的概率密度,则有 $X\sim N\left(\dfrac{B}{2},\dfrac{1}{2}\right)$,且 $E(X)=2D(X)$,得到 $E(X)=\dfrac{B}{2}=2D(X)=1$,即 $B=2$.  
又 $A\mathrm{e}^{\frac{B^2}{4}}=\dfrac{1}{\sqrt{2\pi}\sigma}$,故 $A\mathrm{e}=\dfrac{1}{\sqrt{2\pi}\cdot\sqrt{\dfrac{1}{2}}}=\dfrac{1}{\sqrt{\pi}}$,解得 $A=\dfrac{\mathrm{e}^{-1}}{\sqrt{\pi}}$.  
综上,$A=\dfrac{\mathrm{e}^{-1}}{\sqrt{\pi}},B=2$.  
(2)$E(X^2+\mathrm{e}^X)=E(X^2)+E(\mathrm{e}^X)$,  
又  
$$E(X^2)=D(X)+[E(X)]^2=\frac{1}{2}+1=\frac{3}{2},$$  
$$E(\mathrm{e}^X)=\int_{-\infty}^{+\infty}\mathrm{e}^xf(x)\mathrm{d}x=\int_{-\infty}^{+\infty}\mathrm{e}^x\frac{1}{\sqrt{\pi}}\mathrm{e}^{-(x-1)^2}\mathrm{d}x=\frac{1}{\sqrt{\pi}}\int_{-\infty}^{+\infty}\mathrm{e}^{-x^2+3x-1}\mathrm{d}x=\frac{1}{\sqrt{\pi}}\int_{-\infty}^{+\infty}\mathrm{e}^{-\left(x-\frac{3}{2}\right)^2}\cdot\mathrm{e}^{\frac{5}{4}}\mathrm{d}x=\mathrm{e}^{\frac{5}{4}}\int_{-\infty}^{+\infty}\frac{1}{\sqrt{\pi}}\mathrm{e}^{-\left(x-\frac{3}{2}\right)^2}\mathrm{d}x=\mathrm{e}^{\frac{5}{4}},$$  
所以 $E(X^2+\mathrm{e}^X)=\dfrac{3}{2}+\mathrm{e}^{\frac{5}{4}}$.  
(3)由(1)知 $X\sim N\left(1,\dfrac{1}{2}\right)$,故 $(X-1)\sim N\left(0,\dfrac{1}{2}\right),\sqrt{2}(X-1)\sim N(0,1)$,所以当 $y\geqslant 0$ 时,  
$$F(y)=P\{Y\leqslant y\}=P\{|\sqrt{2}(X-1)|\leqslant y\}=P\{-y\leqslant\sqrt{2}(X-1)\leqslant y\}=\int_{-y}^{y}\frac{1}{\sqrt{2\pi}}\mathrm{e}^{-\frac{t^2}{2}}\mathrm{d}t=2\int_{0}^{y}\frac{1}{\sqrt{2\pi}}\mathrm{e}^{-\frac{t^2}{2}}\mathrm{d}t=2\Phi(y)-1,$$  
其中 $\Phi(y)$ 为标准正态分布的分布函数.  
当 $y<0$ 时,$F(y)=0$.  
综上,$F(y)=\begin{cases}2\Phi(y)-1, & y\geqslant 0,\\ 0, & \text{其他}.\end{cases}$

---

**09.**（选择题）设 $X,Y$ 是两个相互独立且均服从正态分布 $N\left(0,\left(\dfrac{1}{\sqrt{2}}\right)^2\right)$ 的随机变量，则随机变量 $|X-Y|$ 的数学期望 $E(|X-Y|)=($  $)$.

(A) $\dfrac{1}{\sqrt{8\pi}}$  
(B) $\dfrac{1}{\sqrt{2\pi}}$  
(C) $\dfrac{2}{\sqrt{\pi}}$  
(D) $\sqrt{\dfrac{2}{\pi}}$

**答案**：(D)

**解析**：因为 $X,Y$ 是两个相互独立且均服从正态分布 $N\left(0,\left(\dfrac{1}{\sqrt{2}}\right)^2\right)$ 的随机变量,故 $Z=X-Y$ 也服从正态分布.由  
$$E(Z)=E(X)-E(Y)=0,D(Z)=D(X)+D(Y)=\frac{1}{2}+\frac{1}{2}=1,$$  
知 $Z\sim N(0,1)$.于是  
$$E(|X-Y|)=\frac{1}{\sqrt{2\pi}}\int_{-\infty}^{+\infty}|z|\,\mathrm{e}^{-\frac{z^2}{2}}\mathrm{d}z=\frac{2}{\sqrt{2\pi}}\int_{0}^{+\infty}z\mathrm{e}^{-\frac{z^2}{2}}\mathrm{d}z=-\frac{2}{\sqrt{2\pi}}\mathrm{e}^{-\frac{z^2}{2}}\Big|_{0}^{+\infty}=\sqrt{\frac{2}{\pi}},$$  
应选(D)。

---

**10.**（选择题）设随机变量 $X$ 与 $Y$ 独立同分布，且都服从参数为 1 的指数分布. 若
$$Z=\begin{cases}2X, & X\geqslant Y,\\Y-1, & X<Y,\end{cases}$$
则 $E(Z)=($  $)$.

(A) $\dfrac{2}{7}$  
(B) $\dfrac{7}{2}$  
(C) $\dfrac{7}{4}$  
(D) $\dfrac{4}{7}$

**答案**：(C)

**解析**：方法一 由题知,随机变量 $X$ 与 $Y$ 的联合概率密度为  
$$f(x,y)=\begin{cases}\mathrm{e}^{-x-y}, & x>0,y>0,\\ 0, & \text{其他},\end{cases}$$  
故  
$$E(Z)=\int_{0}^{+\infty}\mathrm{d}y\int_{0}^{y}(y-1)\mathrm{e}^{-x-y}\mathrm{d}x+\int_{0}^{+\infty}\mathrm{d}x\int_{0}^{x}2x\mathrm{e}^{-x-y}\mathrm{d}y=\int_{0}^{+\infty}(y-1)\mathrm{e}^{-y}(1-\mathrm{e}^{-y})\mathrm{d}y+\int_{0}^{+\infty}2x\mathrm{e}^{-x}(1-\mathrm{e}^{-x})\mathrm{d}x=\int_{0}^{+\infty}(3y-1)(\mathrm{e}^{-y}-\mathrm{e}^{-2y})\mathrm{d}y=\frac{7}{4}.$$  
方法二 当 $X=x$ 时,$Z=\begin{cases}2x, & x\geqslant Y,\\ Y-1, & x<Y\end{cases}$ 是 $Y$ 的函数.  
$$E(Z\mid X=x)=\int_{0}^{x}2x\mathrm{e}^{-y}\mathrm{d}y+\int_{x}^{+\infty}(y-1)\mathrm{e}^{-y}\mathrm{d}y=2x(1-\mathrm{e}^{-x})+x\mathrm{e}^{-x}=2x-x\mathrm{e}^{-x},$$  
则 $E(Z)=E[E(Z\mid X)]=E(2X-X\mathrm{e}^{-X})=2E(X)-E(X\mathrm{e}^{-X})=2-\dfrac{1}{4}=\dfrac{7}{4}$.  
【注】方法二中使用了亚当夏娃公式,公式的推导运用了全集分解思想.  
①$E(Y\mid X=x)$ 是 $X=x$ 条件下 $Y$ 的条件期望,则 $Y$ 的期望为随机变量 $E(Y\mid X)$ 的期望,即亚当公式:  
$$E(Y)=E[E(Y\mid X)].$$  
②$D(Y\mid X=x)$ 是 $X=x$ 条件下 $Y$ 的条件方差,则 $Y$ 的方差为随机变量 $D(Y\mid X)$ 的期望加上随机变量 $E(Y\mid X)$ 的方差,即夏娃公式:  
$$D(Y)=E[D(Y\mid X)]+D[E(Y\mid X)].$$

---

**11.**（选择题）随机试验 $E$ 有三种两两不相容的结果 $A_1,A_2,A_3$，且三种结果发生的概率均为 $\dfrac{1}{3}$. 将试验 $E$ 独立重复做 2 次，$X$ 表示 2 次试验中结果 $A_1$ 发生的次数，$Y$ 表示 2 次试验中结果 $A_2$ 发生的次数，则 $X$ 与 $Y$ 的相关系数为(  ).

(A) $-\dfrac{1}{2}$  
(B) $-\dfrac{1}{3}$  
(C) $\dfrac{1}{3}$  
(D) $\dfrac{1}{2}$

**答案**：(A)

**解析**：由题知 $X\sim B\left(2,\dfrac{1}{3}\right),Y\sim B\left(2,\dfrac{1}{3}\right)$.设 $Z$ 表示 2 次试验中结果 $A_3$ 发生的次数,则 $Z\sim B\left(2,\dfrac{1}{3}\right)$.又 $X+Y+Z=2$,于是 $X+Y=2-Z$.根据二项分布的性质,知 $X+Y\sim B\left(2,\dfrac{2}{3}\right)$.  
从而 $D(X)=D(Y)=\dfrac{4}{9},D(X+Y)=\dfrac{4}{9}$.由  
$$D(X+Y)=D(X)+D(Y)+2\mathrm{Cov}(X,Y),$$  
可得 $\mathrm{Cov}(X,Y)=-\dfrac{2}{9}$,所以 $X$ 与 $Y$ 的相关系数为  
$$\rho_{XY}=\frac{\mathrm{Cov}(X,Y)}{\sqrt{D(X)}\cdot\sqrt{D(Y)}}=-\frac{1}{2}.$$  
【注】由 $P(A_1)=P(A_2)=P(A_3)=\dfrac{1}{3}$,得 $X\sim B\left(2,\dfrac{1}{3}\right),Y\sim B\left(2,\dfrac{1}{3}\right)$.$X$ 与 $Y$ 的相关系数为 $\rho_{XY}=\dfrac{\mathrm{Cov}(X,Y)}{\sqrt{D(X)}\cdot\sqrt{D(Y)}}$.显然  
$$E(X)=E(Y)=\frac{2}{3},D(X)=D(Y)=2\times\frac{1}{3}\times\frac{2}{3}=\frac{4}{9},$$  
易知 $\mathrm{Cov}(X,Y)=E(XY)-E(X)E(Y)$,为求 $E(XY)$,先求出 $XY$ 的分布律.  
$X$ 和 $Y$ 的可能取值均为 $0,1,2$,且由题意可知 $X+Y\leqslant 2$,所以 $XY$ 的可能取值应为 $0,1$.  
$$P\{XY=1\}=P\{X=1,Y=1\}=2\times\frac{1}{3}\times\frac{1}{3}=\frac{2}{9},P\{XY=0\}=1-\frac{2}{9}=\frac{7}{9}.$$  
故 $XY$ 的分布律为  
【图】两行分布律表格：第一行为 $XY$ 的取值 $0$、$1$，第二行为对应概率 $\dfrac{7}{9}$、$\dfrac{2}{9}$。  
得 $E(XY)=\dfrac{2}{9}$,故  
$$\mathrm{Cov}(X,Y)=E(XY)-E(X)E(Y)=\frac{2}{9}-\frac{2}{3}\times\frac{2}{3}=-\frac{2}{9},$$  
$$\rho_{XY}=\frac{\mathrm{Cov}(X,Y)}{\sqrt{D(X)}\sqrt{D(Y)}}=\frac{-\dfrac{2}{9}}{\dfrac{2}{3}\times\dfrac{2}{3}}=-\frac{1}{2}.$$

---

**12.**（选择题）设随机变量 $X$ 和 $Y$ 的方差存在，则 $D(X+Y)=D(X)+D(Y)$ 是 $X$ 和 $Y$（  ）.

(A) 不相关的充分非必要条件  
(B) 不相关的充分必要条件  
(C) 独立的充分非必要条件  
(D) 独立的充分必要条件

**答案**：(B)

**解析**：方法一 由随机变量的方差的性质  
$$D(X+Y)=D(X)+D(Y)+2\mathrm{Cov}(X,Y),$$  
可知  
$$D(X+Y)=D(X)+D(Y)$$  
的充分必要条件是 $\mathrm{Cov}(X,Y)=0$,即 $X$ 和 $Y$ 不相关.故选项(B)正确,选项(A)错误.  
方法二 排除法.由  
$$D(X+Y)=D(X)+D(Y)+2\mathrm{Cov}(X,Y),$$  
可知 $\mathrm{Cov}(X,Y)=0$ 是 $D(X+Y)=D(X)+D(Y)$ 的充分必要条件,选项(A)不成立.而 $\mathrm{Cov}(X,Y)=0$ 时 $X$ 和 $Y$ 未必独立,例如,设 $X$ 和 $Y$ 的联合分布是圆域 $x^2+y^2\leqslant 1$ 上的均匀分布,由对称性知 $X$ 和 $Y$ 不相关,但是 $X$ 和 $Y$ 不独立,排除选项(C)和(D).故只有(B)是正确选项.  
【注】方法二中，例中的 $X$ 和 $Y$ 不相关和不独立的证明，可参考强化篇第 6 章第 16 题.

---

**13.**（选择题）已知随机变量 $X\sim U(0,4)$，实数 $c\in[0,4]$，且 $X$ 与 $|X-c|$ 不相关，则 $c=($  $)$.

(A) 1  
(B) 2  
(C) 3  
(D) 4

**答案**：(B)

**解析**：由 $X$ 与 $|X-c|$ 不相关，得  
$$\operatorname{Cov}(X,\ |X-c|)=E(X\,|X-c|)-E(X)\cdot E(|X-c|)=0.\qquad(*)$$  
由题设知，随机变量 $X$ 的概率密度为  
$$f(x)=\begin{cases}\dfrac{1}{4},\quad 0<x<4,\\0,\quad\ \ \text{其他},\end{cases}$$  
故  
$$E(X)=2,$$  
$$E(\,|X-c|\,)=\int_{0}^{4}|x-c|\,f(x)\,\mathrm{d}x=\frac{1}{4}\int_{0}^{c}(c-x)\,\mathrm{d}x+\frac{1}{4}\int_{c}^{4}(x-c)\,\mathrm{d}x=\frac{c^{2}}{4}-c+2,$$  
$$E(X\,|X-c|)=\int_{0}^{4}x\,|x-c|\,f(x)\,\mathrm{d}x=\frac{1}{4}\int_{0}^{c}x(c-x)\,\mathrm{d}x+\frac{1}{4}\int_{c}^{4}x(x-c)\,\mathrm{d}x=\frac{c^{3}}{12}-2c+\frac{16}{3}.$$  
将上述期望代入 $(*)$ 式，化简得  
$$c^{3}-6c^{2}+16=0,$$  
又 $c\in[0,4]$，解得 $c=2$.

---

**14.**（选择题）设随机变量 $X,Y$ 独立同分布于 $\begin{pmatrix}-1 & 1\\ \dfrac{1}{2} & \dfrac{1}{2}\end{pmatrix}$，$Z_1=XY$，$Z_2=\dfrac{X}{Y}$，则(  ).

(A) X,Y,Z\_1 相互独立  
(B) Y,Z\_1,Z\_2 相互独立  
(C) X,Z\_1,Z\_2 两两独立  
(D) X,Y,Z\_2 不相互独立

**答案**：(D)

**解析**：由题设可得  
$$P\{Z_1=-1\}=P\{Z_2=-1\}=P\{X=-1,Y=1\}+P\{X=1,Y=-1\}=\frac{1}{2},$$  
$$P\{Z_1=1\}=P\{Z_2=1\}=P\{X=1,Y=1\}+P\{X=-1,Y=-1\}=\frac{1}{2},$$  
所以  
$$P\{Z_1=1,Z_2=-1\}=0\neq P\{Z_1=1\}P\{Z_2=-1\},$$  
故选项 (B)，(C) 错误.  
对 $a,b\in\{-1,1\}$，有  
$$P\{Z_2=a,X=b\}=P\left\{\frac{X}{Y}=a,X=b\right\}=P\left\{X=b,Y=\frac{b}{a}\right\}=P\{X=b\}P\left\{Y=\frac{b}{a}\right\}=\frac{1}{4},$$  
$$P\{Z_2=a\}P\{X=b\}=\frac{1}{2}\times\frac{1}{2}=\frac{1}{4},$$  
但 $P\{X=-1,Y=1,Z_2=1\}=0\neq P\{X=-1\}P\{Y=1\}P\{Z_2=1\}$，  
所以 $X,Y,Z_2$ 不相互独立. 同理，$X,Y,Z_1$ 也不相互独立. 故选项 (A) 错误，选项 (D) 正确.

---

**15.**（选择题）对于任意随机变量 $X$ 和 $Y$，如果 $D(X+Y)=D(X-Y)$，则(  ).

(A) X 和 Y 相互独立  
(B) D(XY)=D(X)D(Y)  
(C) X 和 Y 相关  
(D) E(XY)=E(X)E(Y)

**答案**：(D)

**解析**：方法一　由于  
$$D(X+Y)=D(X-Y),$$  
因此  
$$D(X)+D(Y)+2\operatorname{Cov}(X,Y)=D(X)+D(Y)-2\operatorname{Cov}(X,Y),$$  
则  
$$\operatorname{Cov}(X,Y)=E(XY)-E(X)E(Y)=0,\ E(XY)=E(X)E(Y),$$  
可见 (D) 是正确选项.  
方法二　排除法. 不难验证选项 (A)、(B) 和 (C) 都不成立. 虽然 $X$ 和 $Y$ 不相关是  
$$D(X+Y)=D(X-Y)=D(X)+D(Y)$$  
的充分必要条件，但是当 $X$ 和 $Y$ 不相关时，$X$ 和 $Y$ 未必独立，因此选项 (A) 的结论一般不成立. 显然选项 (C) 也不成立. 为说明选项 (B) 不成立，只需举一反例. 设 $X$ 和 $Y$ 均服从参数为 $p\ (0<p<1)$ 的 $0-1$ 分布且相互独立，从而 $D(X+Y)=D(X-Y)$，且  
$$D(X)=D(Y)=p(1-p).$$  
由于  
$$P\{XY=1\}=P\{X=1,Y=1\}=p^{2},$$  
$$P\{XY=0\}=1-p^{2},$$  
因此 $XY$ 服从参数为 $p^{2}$ 的 $0-1$ 分布，且  
$$D(XY)=p^{2}(1-p^{2})\neq p^{2}(1-p)^{2}=D(X)D(Y),$$  
可见选项 (B) 不成立. 故选项 (A)，(B) 和 (C) 都不成立，只有 (D) 是正确选项.  
【注】因为 $X$ 和 $Y$ 是任意随机变量，所以选项 (A) 和 (C) 并不是非此即彼的.

---

**16.**（填空题）设随机变量 $X,Y$ 均服从参数为 $\lambda$ 的泊松分布，且 $\rho_{XY}=-\dfrac{1}{2}$，$U=2X+Y$，则 $U$ 与 $X$ 的相关系数为 \_\_\_\_\_\_.

**答案**：$\dfrac{\sqrt{6}}{2}$

**解析**：由于 $X\sim P(\lambda),Y\sim P(\lambda),\rho_{XY}=-\dfrac{1}{2}$，因此  
$$D(X)=D(Y)=\lambda,$$  
$$\begin{aligned}D(U)&=D(2X+Y)=D(2X)+D(Y)+2\operatorname{Cov}(2X,Y)\\&=4D(X)+D(Y)+4\operatorname{Cov}(X,Y)\\&=4D(X)+D(Y)+4\rho_{XY}\sqrt{D(X)}\sqrt{D(Y)}=5\lambda-2\lambda=3\lambda,\end{aligned}$$  
$$\begin{aligned}\operatorname{Cov}(U,X)&=\operatorname{Cov}(2X+Y,X)=2\operatorname{Cov}(X,X)+\operatorname{Cov}(Y,X)\\&=2D(X)+\rho_{XY}\sqrt{D(X)}\sqrt{D(Y)}=2\lambda-\frac{1}{2}\lambda=\frac{3}{2}\lambda.\end{aligned}$$  
于是，$\rho_{UX}=\dfrac{\operatorname{Cov}(U,X)}{\sqrt{D(U)}\cdot\sqrt{D(X)}}=\dfrac{\dfrac{3}{2}\lambda}{\sqrt{3\lambda}\sqrt{\lambda}}=\dfrac{\sqrt{3}}{2}$.

---

**17.**（解答题）设随机变量 $X$ 和 $Y$ 相互独立且服从相同的分布，$X\sim\begin{pmatrix}0 & 1\\ p & q\end{pmatrix}$，$p+q=1,0<p<1$，又
$$Z=\begin{cases}1, & X+Y \text{为奇数},\\0, & X+Y \text{为偶数}.\end{cases}$$
(1) 求 $XZ$ 的分布律；
(2) $p$ 取何值时，$X$ 和 $Z$ 相关? 说明理由.

**解析**：(1) $P\{Z=0\}=P\{X=0,Y=0\}+P\{X=1,Y=1\}=p^{2}+q^{2},$  
$$P\{Z=1\}=P\{X=0,Y=1\}+P\{X=1,Y=0\}=2pq,$$  
故 $Z\sim\begin{pmatrix}0 & 1\\ p^{2}+q^{2} & 2pq\end{pmatrix}.$  
又  
$$\begin{aligned}P\{XZ=0\}&=P\{X=0,Z=0\}+P\{X=0,Z=1\}+P\{X=1,Z=0\}\\&=P\{X=0,Y=0\}+P\{X=0,Y=1\}+P\{X=1,Y=1\}\\&=p^{2}+pq+q^{2},\end{aligned}$$  
$$P\{XZ=1\}=P\{X=1,Z=1\}=P\{X=1,Y=0\}=pq,$$  
故 $XZ\sim\begin{pmatrix}0 & 1\\ p^{2}+pq+q^{2} & pq\end{pmatrix}.$  
(2) 由 (1) 知，  
$$E(X)=q, E(Z)=2pq, E(XZ)=pq,$$  
故  
$$\operatorname{Cov}(X,Z)=E(XZ)-E(X)E(Z)=pq(1-2q)=p(1-p)(2p-1).$$  
由于 $0<p<1$，故当 $p\neq\dfrac{1}{2}$ 时，$\operatorname{Cov}(X,Z)\neq 0$，$X$ 和 $Z$ 相关.

---

**18.**（解答题）设随机变量 $X$ 与 $Y$ 相互独立，$X$ 的分布列为 $\begin{pmatrix}-1 & 0 & 1\\ p & p & 1-2p\end{pmatrix}$，$Y$ 服从参数为 1 的指数分布，令 $Z=XY$，若 $Y$ 与 $Z$ 既不相关，也不独立，求：
(1) $Z\ (Z\neq 0)$ 的概率密度；
(2) $p$ 的值.

**解析**：(1) $Z$ 的分布函数为  
$$\begin{aligned}F_{Z}(z)&=P\{Z\leqslant z\}=P\{XY\leqslant z\,|\,X=-1\}P\{X=-1\}+P\{XY\leqslant z\,|\,X=0\}P\{X=0\}+\\&P\{XY\leqslant z\,|\,X=1\}P\{X=1\}\\&=p\cdot P\{Y\geqslant-z\}+p\cdot P\{z\geqslant 0\}+(1-2p)\cdot P\{Y\leqslant z\}.\end{aligned}$$  
① 当 $z<0$ 时，$F_{Z}(z)=p\cdot\int_{-z}^{+\infty}\mathrm{e}^{-y}\,\mathrm{d}y=p\mathrm{e}^{z}$；  
② 当 $z\geqslant 0$ 时，$F_{Z}(z)=2p+(1-2p)\cdot\int_{0}^{z}\mathrm{e}^{-y}\,\mathrm{d}y=2p+(1-\mathrm{e}^{-z})(1-2p)=1-\mathrm{e}^{-z}+2p\mathrm{e}^{-z}.$  
故 $Z$ 的概率密度为  
$$f_{Z}(z)=\begin{cases}(1-2p)\mathrm{e}^{-z},\quad z\geqslant 0,\\p\mathrm{e}^{z},\quad\quad\quad\ \ z<0.\end{cases}$$  
(2)  
$$\begin{aligned}\operatorname{Cov}(Y,Z)&=E(YZ)-E(Y)E(Z)=E(XY^{2})-E(Y)\cdot E(XY)\\&=E(X)E(Y^{2})-E(X)\cdot[E(Y)]^{2}\\&=E(X)\cdot D(Y)=(1-3p)\cdot 1=1-3p,\end{aligned}$$  
因为 $Y$ 与 $Z$ 不相关，所以 $\operatorname{Cov}(Y,Z)=0$，得 $p=\dfrac{1}{3}$.

---

**19.**（解答题）设随机变量 $X$ 和 $Y$ 的联合概率分布为
【图】联合分布表：行为 $X=0,1$，列为 $Y=-1,0,1$；$X=0$ 行依次为 $0.07,\ 0.18,\ 0.15$；$X=1$ 行依次为 $0.08,\ 0.32,\ 0.2$.
(1) 求 $X$ 和 $Y$ 的相关系数 $\rho$；
(2) 求 $X^2$ 和 $Y^2$ 的协方差 $\mathrm{Cov}(X^2,Y^2)$；
(3) 问 $X$ 和 $Y$ 以及 $X^2$ 和 $Y^2$ 是否相关? 是否独立?

**解析**：(1) $X,Y$ 和 $XY$ 的概率分布及其数学期望相应为  
$$X\sim\begin{pmatrix}0 & 1\\ 0.4 & 0.6\end{pmatrix},\ Y\sim\begin{pmatrix}-1 & 0 & 1\\ 0.15 & 0.5 & 0.35\end{pmatrix},\ XY\sim\begin{pmatrix}-1 & 0 & 1\\ 0.08 & 0.72 & 0.2\end{pmatrix},$$  
$$E(X)=0.6, E(Y)=-0.15+0.35=0.2,$$  
$$E(XY)=-0.08+0.2=0.12.$$  
因此  
$$\operatorname{Cov}(X,Y)=E(XY)-E(X)E(Y)=0.$$  
则 $X$ 和 $Y$ 的相关系数 $\rho=0$.  
(2) $X^{2}$ 和 $Y^{2}$ 的协方差  
$$\operatorname{Cov}(X^{2},Y^{2})=E(X^{2}Y^{2})-E(X^{2})E(Y^{2}).$$  
因为  
$$E(X^{2}Y^{2})=E[(XY)^{2}]=0.08+0.2=0.28,$$  
$$E(X^{2})=0.6, E(Y^{2})=0.15+0.35=0.5,$$  
所以  
$$\operatorname{Cov}(X^{2},Y^{2})=0.28-0.6\times 0.5=-0.02.$$  
(3) 由 (1) 可知 $X$ 和 $Y$ 不相关，但是不独立，因为  
$$P\{X=0,Y=0\}=0.18\neq 0.4\times 0.5=P\{X=0\}P\{Y=0\}.$$  
由 (2) 可知 $X^{2}$ 和 $Y^{2}$ 相关，从而不独立.

---
