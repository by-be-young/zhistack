# 3.3 多维随机变量及其分布

> 基础篇 · 概率论与数理统计｜原书「第3章 多维随机变量及其分布」｜共 14 题（选择题 4 · 填空题 3 · 解答题 7）

## 习题精选

**01.**（选择题）设随机变量 $X$ 和 $Y$ 相互独立且服从分布：
$$\begin{pmatrix} -1 & 1 \\ q & p \end{pmatrix}\ (p + q = 1),$$
则下列随机变量服从二项分布的是（　）.

(A) $X + Y$  
(B) $\frac{X + Y}{2} + 1$  
(C) $X - Y$  
(D) $\frac{X - Y}{2} - 1$

**答案**：(B)

**解析**：该题宜用排除法，亦可用直选法.  
方法一  排除法.易知，选项(A)，(C)和(D)中的随机变量的可能值都有负数，因此不可能服从二项分布.于是，只有选项(B)正确.  
方法二  直选法.由于二项分布的可能值只能是自然数，只有选项(B)中的随机变量满足此条件，它有0，1，2共3个可能值，因此应该选(B).事实上，通过计算各可能值的概率，容易证明选项(B)的随机变量服从参数为$(2,p)$的二项分布：  
$$P\left\{\frac{X+Y}{2}+1=0\right\}=P\{X=-1,Y=-1\}=q^2,$$  
$$P\left\{\frac{X+Y}{2}+1=1\right\}=P\{X=-1,Y=1\}+P\{X=1,Y=-1\}=2pq,$$  
$$P\left\{\frac{X+Y}{2}+1=2\right\}=P\{X=1,Y=1\}=p^2.$$  
于是，选项(B)正确.

---

**02.**（选择题）设随机变量 $X$ 与 $Y$ 相互独立，且 $X \sim B\left(1, \frac{1}{2}\right)$, $Y \sim N(0,1)$，则 $P\{XY \leqslant 0\} =$（　）.

(A) 0  
(B) $\frac{1}{4}$  
(C) $\frac{1}{2}$  
(D) $\frac{3}{4}$

**答案**：(D)

**解析**：$X\sim B\left(1,\frac{1}{2}\right)$，即$P\{X=0\}=P\{X=1\}=\frac{1}{2}$.可以将事件“$X=0$”和事件“$X=1$”看成完备事件组.  
$$\begin{aligned}P\{XY\leqslant 0\}&=P\{XY\leqslant 0,X=0\}+P\{XY\leqslant 0,X=1\}\\&=P\{X=0\}+P\{Y\leqslant 0,X=1\}\\&=\frac{1}{2}+P\{Y\leqslant 0\}P\{X=1\}\\&=\frac{1}{2}+\frac{1}{2}\times\frac{1}{2}=\frac{3}{4}.\end{aligned}$$

---

**03.**（选择题）设随机变量 $X$ 与 $Y$ 相互独立，且 $X$ 服从二项分布 $B\left(1, \frac{1}{2}\right)$，$Y$ 服从指数分布 $E(1)$，则 $P\{X + Y \geqslant 1\} =$（　）.

(A) $1 + \mathrm{e}^{-1}$  
(B) $1 - \mathrm{e}^{-1}$  
(C) $\frac{1}{2}(1 + \mathrm{e}^{-1})$  
(D) $\frac{1}{2}(1 - \mathrm{e}^{-1})$

**答案**：(C)

**解析**：$X\sim B\left(1,\frac{1}{2}\right)$，即$P\{X=0\}=P\{X=1\}=\frac{1}{2}$，可以将事件“$X=0$”和事件“$X=1$”看成完备事件组.  
$$\begin{aligned}P\{X+Y\geqslant 1\}&=P\{X+Y\geqslant 1,X=0\}+P\{X+Y\geqslant 1,X=1\}\\&=\frac{1}{2}P\{Y\geqslant 1\}+\frac{1}{2}P\{Y\geqslant 0\}.\end{aligned}$$  
又由于$Y\sim E(1)$，故$P\{Y\geqslant t\}=\int_{t}^{+\infty}\mathrm{e}^{-x}\mathrm{d}x=\mathrm{e}^{-t},t\geqslant 0$，所以  
$$P\{X+Y\geqslant 1\}=\frac{1}{2}\mathrm{e}^{-1}+\frac{1}{2}=\frac{1}{2}(1+\mathrm{e}^{-1}).$$

---

**04.**（填空题）设随机变量 $X$ 服从区间 $[-3, 2]$ 上的均匀分布，令 $Y = \begin{cases} -1, & X \leqslant -1, \\ 1, & X > -1, \end{cases}$ $Z = \begin{cases} -1, & X \leqslant 1, \\ 1, & X > 1, \end{cases}$ 则 $P\{Y + Z = 0\} =$ \_\_\_\_\_\_.

**答案**：$\frac{2}{5}$

**解析**：因为$X\sim U[-3,2]$，所以$X$的概率密度为  
$$f(x)=\begin{cases}\frac{1}{5},&-3\leqslant x\leqslant 2,\\0,&\text{其他，}\end{cases}$$  
则$P\{Y+Z=0\}=P\{Y=1,Z=-1\}+P\{Y=-1,Z=1\}$  
$$\begin{aligned}&=P\{-1<X\leqslant 1\}+0=\int_{-1}^{1}f(x)\mathrm{d}x\\&=\int_{-1}^{1}\frac{1}{5}\mathrm{d}x=\frac{2}{5}.\end{aligned}$$

---

**05.**（填空题）设两个相互独立的随机变量 $X$ 和 $Y$ 均服从二项分布 $B\left(1, \frac{1}{2}\right)$，则 $P\{X \geqslant Y\} =$ \_\_\_\_\_\_.

**答案**：$\frac{3}{4}$

**解析**：方法一  $$\begin{aligned}P\{X\geqslant Y\}&=P\{X=0,Y=0\}+P\{X=1,Y=0\}+P\{X=1,Y=1\}\\&=P\{X=0\}P\{Y=0\}+P\{X=1\}P\{Y=0\}+P\{X=1\}P\{Y=1\}\\&=\frac{1}{2}\times\frac{1}{2}+\frac{1}{2}\times\frac{1}{2}+\frac{1}{2}\times\frac{1}{2}=\frac{3}{4}.\end{aligned}$$  
方法二  $$\begin{aligned}P\{X\geqslant Y\}&=1-P\{X<Y\}=1-P\{X=0,Y=1\}=1-P\{X=0\}P\{Y=1\}\\&=1-\frac{1}{2}\times\frac{1}{2}=\frac{3}{4}.\end{aligned}$$

---

**06.**（填空题）设离散型随机变量 $X$ 和 $Y$ 独立同分布：$P\{X = x_k\} = P\{Y = x_k\} = p_k$, $k = 1, 2, \cdots$，则 $P\{X = Y\} =$ \_\_\_\_\_\_.

**答案**：$\sum_{k=1}^{\infty}p_k^2$

**解析**：由于$X$和$Y$独立同分布，易得  
$$\begin{aligned}P\{X=Y\}&=\sum_{k=1}^{\infty}P\{X=Y=x_k\}\\&=\sum_{k=1}^{\infty}P\{X=x_k\}P\{Y=x_k\}=\sum_{k=1}^{\infty}p_k^2.\end{aligned}$$

---

**07.**（选择题）设随机变量 $X$ 与 $Y$ 相互独立，且均服从正态分布 $N\left(0, \frac{1}{2}\right)$. 记随机变量 $Z = |X - Y|$ 的概率密度为 $f(z)$，则（　）.

(A) $f(z) = \frac{1}{\sqrt{2\pi}}\mathrm{e}^{-\frac{z^2}{2}}$, $-\infty < z < +\infty$  
(B) $f(z) = \sqrt{\frac{2}{\pi}}\,\mathrm{e}^{-\frac{z^2}{2}}$, $-\infty < z < +\infty$  
(C) $f(z) = \begin{cases} \frac{1}{\sqrt{2\pi}}\mathrm{e}^{-\frac{z^2}{2}}, & z > 0, \\ 0, & z \leqslant 0 \end{cases}$  
(D) $f(z) = \begin{cases} \sqrt{\frac{2}{\pi}}\,\mathrm{e}^{-\frac{z^2}{2}}, & z > 0, \\ 0, & z \leqslant 0 \end{cases}$

**答案**：(D)

**解析**：由$X,Y$相互独立，且均服从正态分布$N\left(0,\frac{1}{2}\right)$，故$X-Y\sim N(0,1)$.  
当$z\leqslant 0$时，随机变量$Z$的分布函数为  
$$F(z)=P\{Z\leqslant z\}=0;$$  
当$z>0$时，  
$$\begin{aligned}F(z)=P\{Z\leqslant z\}&=P\{|X-Y|\leqslant z\}\\&=P\{-z\leqslant X-Y\leqslant z\}\\&=\Phi(z)-\Phi(-z)\\&=2\Phi(z)-1,\end{aligned}$$  
其中$\Phi(z)$为标准正态分布的分布函数.  
综上，$f(z)=F'(z)=\begin{cases}\sqrt{\dfrac{2}{\pi}}\mathrm{e}^{-\frac{z^2}{2}},&z>0,\\0,&z\leqslant 0.\end{cases}$  
【注】本题还可用排除法，而不必具体求解.  
(A)，(B)选项显然不正确，因为$Z=|X-Y|$非负，而(A)，(B)选项中，$z<0$时，概率不为0.(C)选项不可能，因为不满足$\int_{-\infty}^{+\infty}f(z)\mathrm{d}z=1$，事实上，  
$$\int_{0}^{+\infty}\frac{1}{\sqrt{2\pi}}\mathrm{e}^{-\frac{z^2}{2}}\mathrm{d}z=\frac{1}{2}\int_{-\infty}^{+\infty}\frac{1}{\sqrt{2\pi}}\mathrm{e}^{-\frac{z^2}{2}}\mathrm{d}z=\frac{1}{2}.$$

---

**08.**（解答题）设随机变量 $X$ 在区间 $(a,b)$ 上随机取值，当观察到 $X = x\ (a < x < b)$ 时，随机变量 $Y$ 在区间 $(x, b)$ 上随机取值，求：
(1) $Y$ 的概率密度；
(2) $P\{X + Y < a + b\}$.

**解析**：(1)由题意，$X\sim U(a,b)$，故$X$的概率密度为  
$$f_X(x)=\begin{cases}\frac{1}{b-a},&a<x<b,\\0,&\text{其他}.\end{cases}$$  
对于任意给定的$x\in(a,b)$，在$X=x$的条件下，$Y$的条件概率密度为  
$$f_{Y|X}(y|x)=\begin{cases}\frac{1}{b-x},&x<y<b,\\0,&\text{其他}.\end{cases}$$  
故$X$和$Y$的联合概率密度为  
$$f(x,y)=f_{Y|X}(y|x)f_X(x)=\begin{cases}\frac{1}{(b-a)(b-x)},&a<x<y<b,\\0,&\text{其他}.\end{cases}$$  
于是，$Y$的概率密度为  
$$\begin{aligned}f_Y(y)&=\int_{-\infty}^{+\infty}f(x,y)\mathrm{d}x\\&=\begin{cases}\int_a^y\frac{1}{(b-a)(b-x)}\mathrm{d}x,&a<y<b,\\0,&\text{其他}\end{cases}\\&=\begin{cases}\frac{1}{b-a}\ln\frac{b-a}{b-y},&a<y<b,\\0,&\text{其他}.\end{cases}\end{aligned}$$  
(2)$P\{X+Y<a+b\}=\int_a^{\frac{a+b}{2}}\mathrm{d}x\int_x^{a+b-x}\frac{1}{(b-a)(b-x)}\mathrm{d}y$  
$$\begin{aligned}&=\int_a^{\frac{a+b}{2}}\frac{a+b-2x}{(b-a)(b-x)}\mathrm{d}x=\int_a^{\frac{a+b}{2}}\frac{(a-b)+2(b-x)}{(b-a)(b-x)}\mathrm{d}x\\&=\int_a^{\frac{a+b}{2}}\left(\frac{2}{b-a}-\frac{1}{b-x}\right)\mathrm{d}x=1+\ln(b-x)\Big|_a^{\frac{a+b}{2}}=1-\ln 2.\end{aligned}$$

---

**09.**（解答题）某系统由两个相互独立工作的元件串联而成，只要有一个元件不工作，系统就不工作，设第 $i$ 个元件的工作寿命为 $X_i$，已知 $X_i \sim E(\lambda_i)$, $\lambda_i > 0$, $i = 1, 2$.
(1) 求该系统的工作寿命 $X$ 的概率密度 $f(x)$；
(2) 证明：对任意的 $t, s > 0$，有 $P\{X > t + s \mid X > t\} = P\{X > s\}$.

**解析**：【分析】(1)系统是串联工作，所以$X=\min\{X_1,X_2\}$，先求出$X$的分布函数$F(x)=P\{X\leqslant x\}$，再求$X$的概率密度$f(x)=F'(x)$.  
(2)$P\{X>t+s\mid X>t\}=\frac{P\{X>t+s,X>t\}}{P\{X>t\}}=\frac{P\{X>t+s\}}{P\{X>t\}}$，所以只要求出$P\{X>x\}$，就不难进一步计算.  
【解析】(1)当$x>0$时，  
$$\begin{aligned}F(x)=P\{X\leqslant x\}=P\{\min\{X_1,X_2\}\leqslant x\}&=1-P\{\min\{X_1,X_2\}>x\}\\&=1-P\{X_1>x,X_2>x\}=1-P\{X_1>x\}P\{X_2>x\}\\&=1-\int_x^{+\infty}\lambda_1\mathrm{e}^{-\lambda_1 t}\mathrm{d}t\cdot\int_x^{+\infty}\lambda_2\mathrm{e}^{-\lambda_2 t}\mathrm{d}t=1-\mathrm{e}^{-(\lambda_1+\lambda_2)x}.\end{aligned}$$  
$$f(x)=F'(x)=(\lambda_1+\lambda_2)\mathrm{e}^{-(\lambda_1+\lambda_2)x},x>0.$$  
当$x\leqslant 0$时，显然$F(x)=0$，$f(x)=0$.  
所以$f(x)=\begin{cases}(\lambda_1+\lambda_2)\mathrm{e}^{-(\lambda_1+\lambda_2)x},&x>0,\\0,&x\leqslant 0.\end{cases}$  
(2)记$\lambda=\lambda_1+\lambda_2$，则$P\{X>x\}=\int_x^{+\infty}\lambda\mathrm{e}^{-\lambda t}\mathrm{d}t=\mathrm{e}^{-\lambda x},x>0$.  
当$t,s>0$时，  
$$P\{X>t+s\mid X>t\}=\frac{P\{X>t+s\}}{P\{X>t\}}=\frac{\mathrm{e}^{-\lambda(t+s)}}{\mathrm{e}^{-\lambda t}}=\mathrm{e}^{-\lambda s}=P\{X>s\}.$$

---

**10.**（解答题）已知二维随机变量 $(X,Y)$ 在以点 $(0,0)$, $(1,-1)$, $(1,1)$ 为顶点的三角形区域上服从均匀分布.
(1) 求边缘概率密度 $f_X(x)$, $f_Y(y)$ 及条件概率密度 $f_{X|Y}(x \mid y)$, $f_{Y|X}(y \mid x)$，并判断 $X$ 与 $Y$ 是否相互独立；
(2) 计算概率 $P\left\{X > \frac{1}{2} \Big| Y > 0\right\}$, $P\left\{X > \frac{1}{2} \Big| Y = \frac{1}{4}\right\}$.

**解析**：直接应用公式计算，但要注意非零区域（见图）.【图】平面直角坐标系中画出以$(0,0)$，$(1,-1)$，$(1,1)$为顶点的三角形区域，区域内画有竖直向上的箭头表示穿入穿出方向，顶点$(1,1)$与$(1,-1)$已标注.  
由于以$(0,0)$，$(1,-1)$，$(1,1)$为顶点的三角形的面积为  
$$\frac{1}{2}\times 1\times 2=1,$$  
故$f(x,y)=\begin{cases}1,&0\leqslant x\leqslant 1,|y|<x,\\0,&\text{其他}.\end{cases}$  
(1)$f_X(x)=\int_{-\infty}^{+\infty}f(x,y)\mathrm{d}y=\begin{cases}\int_{-x}^{x}\mathrm{d}y=2x,&0\leqslant x\leqslant 1,\\0,&\text{其他}.\end{cases}$  
$$\begin{aligned}f_Y(y)=\int_{-\infty}^{+\infty}f(x,y)\mathrm{d}x&=\begin{cases}\int_{-y}^{1}\mathrm{d}x=1+y,&-1\leqslant y<0,\\\int_y^1\mathrm{d}x=1-y,&0\leqslant y\leqslant 1,\\0,&\text{其他}\end{cases}\\&=\begin{cases}1-|y|,&|y|\leqslant 1,\\0,&\text{其他}.\end{cases}\end{aligned}$$  
$$f_{X|Y}(x\mid y)=\frac{f(x,y)}{f_Y(y)}=\begin{cases}\frac{1}{1-|y|},&|y|<x\leqslant 1,\\0,&\text{其他}.\end{cases}$$  
$$f_{Y|X}(y\mid x)=\frac{f(x,y)}{f_X(x)}=\begin{cases}\frac{1}{2x},&|y|<x\leqslant 1,\\0,&\text{其他}.\end{cases}$$  
由于$f_X(x)f_Y(y)\neq f(x,y)$，故$X$与$Y$不独立.  
(2)$$\begin{aligned}P\left\{X>\frac{1}{2}\Big|Y>0\right\}=\frac{P\left\{X>\frac{1}{2},Y>0\right\}}{P\{Y>0\}}&=\frac{\iint\limits_{x>\frac{1}{2},y>0}f(x,y)\mathrm{d}x\mathrm{d}y}{\iint\limits_{y>0}f(x,y)\mathrm{d}x\mathrm{d}y}\\&=\frac{\int_{\frac{1}{2}}^1\mathrm{d}x\int_0^x\mathrm{d}y}{\int_0^1\mathrm{d}x\int_0^x\mathrm{d}y}=\frac{\int_{\frac{1}{2}}^1x\mathrm{d}x}{\int_0^1x\mathrm{d}x}=\frac{\frac{3}{8}}{\frac{1}{2}}=\frac{3}{4}.\end{aligned}$$  
$$P\left\{X>\frac{1}{2}\Big|Y=\frac{1}{4}\right\}=\int_{\frac{1}{2}}^{+\infty}f_{X|Y}\left(x\Big|y=\frac{1}{4}\right)\mathrm{d}x=\int_{\frac{1}{2}}^1\frac{1}{1-\frac{1}{4}}\mathrm{d}x=\frac{2}{3}.$$  
【注】由于$f(x,y)$在$(X,Y)$的正概率密度区域上为常数，因此可以利用面积计算概率.

---

**11.**（解答题）已知二维随机变量 $(X,Y)$ 的概率密度为
$$f(x, y) = \begin{cases} 2\mathrm{e}^{-(x+y)}, & 0 < x < y, \\ 0, & \text{其他}, \end{cases}$$
求 $(X,Y)$ 的分布函数 $F(x, y)$.

**解析**：如图(a)所示，①当$x<0$或$y<0$时，$F(x,y)=0$；【图】$t$-$s$平面直角坐标系中画出直线$s=t$，标注出区域①（直线左下方原点附近）、区域②（直线右上方），图记为(a).  
如图(b)所示，②当$0\leqslant y<x$时，  
$$F(x,y)=\int_{-\infty}^{x}\mathrm{d}s\int_{-\infty}^{y}f(s,t)\mathrm{d}t=2\int_0^y\mathrm{e}^{-t}\mathrm{d}t\int_t^y\mathrm{e}^{-s}\mathrm{d}s=1-2\mathrm{e}^{-y}+\mathrm{e}^{-2y};$$  
如图(c)所示，③当$0\leqslant x\leqslant y$时，  
$$\begin{aligned}F(x,y)=\int_{-\infty}^{x}\mathrm{d}s\int_{-\infty}^{y}f(s,t)\mathrm{d}t&=2\int_0^x\mathrm{e}^{-s}\mathrm{d}s\int_s^y\mathrm{e}^{-t}\mathrm{d}t\\&=1-2\mathrm{e}^{-y}-\mathrm{e}^{-2x}+2\mathrm{e}^{-(x+y)}.\end{aligned}$$  
【图】两幅$t$-$s$平面坐标系：图(b)中画直线$s=t$，$(x,y)$点位于直线上方，虚线标出$y$；图(c)中画直线$s=t$，$(x,y)$点位于直线下方，标出$x$与③区域.  
于是，$(X,Y)$的分布函数为  
$$F(x,y)=\begin{cases}0,&x<0\ \text{或}\ y<0,\\1-2\mathrm{e}^{-y}+\mathrm{e}^{-2y},&0\leqslant y<x,\\1-2\mathrm{e}^{-y}-\mathrm{e}^{-2x}+2\mathrm{e}^{-(x+y)},&0\leqslant x\leqslant y.\end{cases}$$

---

**12.**（解答题）设二维随机变量 $(X,Y)$ 在矩形区域 $D = \{(x,y) \mid 0 \leqslant x \leqslant 2, 0 \leqslant y \leqslant 1\}$ 上服从均匀分布，求 $Z = XY$ 的概率密度.

**解析**：由题设知$(X,Y)$的概率密度为  
$$f(x,y)=\begin{cases}\frac{1}{2},&0\leqslant x\leqslant 2,0\leqslant y\leqslant 1,\\0,&\text{其他}.\end{cases}$$  
用卷积公式  
$$f_Z(z)=\int_{-\infty}^{+\infty}\frac{1}{|x|}f\left(x,\frac{z}{x}\right)\mathrm{d}x,0<z<x\leqslant 2.$$  
当$z\leqslant 0$或$z\geqslant 2$时，$f_Z(z)=0$；  
当$0<z<2$时，  
$$f_Z(z)=\frac{1}{2}\int_z^2\frac{1}{x}\mathrm{d}x=\frac{1}{2}(\ln 2-\ln z).$$  
因此$Z=XY$的概率密度为  
$$f_Z(z)=\begin{cases}\frac{1}{2}(\ln 2-\ln z),&0<z<2,\\0,&\text{其他}.\end{cases}$$  
【注】本题亦可用分布函数法.  
正概率密度区域$D$与所求概率$F_Z(z)=P\{XY\leqslant z\}$的积分区域的公共部分有三种不同的组合形式（见图），于是【图】平面直角坐标系中画出双曲线$z=xy$，水平线$y=1$上标注点$(z,1)$与$(2,1)$，$x=2$处有竖直线，$z$处有虚线竖直线.  
当$z\leqslant 0$时，$F_Z(z)=0$；  
当$0<z<2$时，  
$$\begin{aligned}F_Z(z)=\int_0^z\mathrm{d}x\int_0^1\frac{1}{2}\mathrm{d}y+\int_z^2\mathrm{d}x\int_0^{\frac{z}{x}}\frac{1}{2}\mathrm{d}y&=\frac{1}{2}z(1-\ln z+\ln 2);\end{aligned}$$  
当$z\geqslant 2$时，$F_Z(z)=1$.  
因此$Z=XY$的概率密度为  
$$f_Z(z)=\begin{cases}\frac{1}{2}(\ln 2-\ln z),&0<z<2,\\0,&\text{其他}.\end{cases}$$

---

**13.**（解答题）设随机变量 $X$ 与 $Y$ 相互独立，且 $X$ 服从二项分布 $B\left(2, \frac{1}{2}\right)$，$Y$ 的概率密度为 $f_Y(y) = \begin{cases} 4y^3, & 0 \leqslant y \leqslant 1, \\ 0, & \text{其他}, \end{cases}$ 记 $Z = X + Y$，求：
(1) $P\left\{Z \leqslant \frac{5}{2} \Big| X > 1\right\}$；
(2) $Z$ 的概率密度.

**解析**：因为 $X$ 服从二项分布 $B\left(2,\dfrac{1}{2}\right)$，所以 $X$ 的概率分布为（$X$ 取 $0,1,2$，对应概率 $P$ 分别为 $\dfrac{1}{4},\dfrac{1}{2},\dfrac{1}{4}$）。  
（1）由 $X$ 与 $Y$ 相互独立，得  
$$P\left\{Z\leqslant\frac{5}{2}\middle|X>1\right\}=P\left\{X+Y\leqslant\frac{5}{2}\middle|X=2\right\}=P\left\{Y\leqslant\frac{1}{2}\middle|X=2\right\}$$  
$$=P\left\{Y\leqslant\frac{1}{2}\right\}=\int_{-\infty}^{\frac{1}{2}}f_Y(y)\mathrm{d}y=\int_{0}^{\frac{1}{2}}4y^3\mathrm{d}y=\frac{1}{16}.$$  
（2）由分布函数法，得  
$$F_Z(z)=P\{Z\leqslant z\}=P\{X+Y\leqslant z\}$$  
$$=P\{X+Y\leqslant z,X=0\}+P\{X+Y\leqslant z,X=1\}+P\{X+Y\leqslant z,X=2\}$$  
$$=P\{Y\leqslant z,X=0\}+P\{Y\leqslant z-1,X=1\}+P\{Y\leqslant z-2,X=2\}$$  
$$=P\{Y\leqslant z\}P\{X=0\}+P\{Y\leqslant z-1\}P\{X=1\}+P\{Y\leqslant z-2\}P\{X=2\}$$  
$$=\frac{1}{4}F_Y(z)+\frac{1}{2}F_Y(z-1)+\frac{1}{4}F_Y(z-2),$$  
故 $Z$ 的概率密度为  
$$f_Z(z)=F_Z'(z)=\frac{1}{4}F_Y'(z)+\frac{1}{2}F_Y'(z-1)+\frac{1}{4}F_Y'(z-2)$$  
$$=\frac{1}{4}f_Y(z)+\frac{1}{2}f_Y(z-1)+\frac{1}{4}f_Y(z-2)$$  
$$=\begin{cases}z^3, & 0\leqslant z\leqslant 1,\\2(z-1)^3, & 1<z\leqslant 2,\\(z-2)^3, & 2<z\leqslant 3,\\0, & \text{其他.}\end{cases}$$

---

**14.**（解答题）设随机变量 $X, Y$ 相互独立，且 $X$ 的概率密度为 $f_X(x) = \begin{cases} 1, & 0 < x < 1, \\ 0, & \text{其他}, \end{cases}$ $Y$ 的概率密度为 $f_Y(y) = \begin{cases} \mathrm{e}^{ay}, & y > 0, \\ 0, & \text{其他}. \end{cases}$
(1) 求 $a$ 的值；
(2) 若 $Z = 2X + aY$，求 $Z$ 的概率密度.

**解析**：（1）由 $\int_{-\infty}^{+\infty}f_Y(y)\mathrm{d}y=1$，知 $a\neq 0$，且  
$$\int_{0}^{+\infty}\mathrm{e}^{ay}\mathrm{d}y=\frac{1}{a}\mathrm{e}^{ay}\bigg|_{0}^{+\infty}=\lim_{y\to+\infty}\left(\frac{1}{a}\mathrm{e}^{ay}-\frac{1}{a}\right)=1,$$  
若成立，必有 $\lim_{y\to+\infty}\dfrac{1}{a}\mathrm{e}^{ay}=0$，解得 $a=-1$。  
（2）由（1）知，$Z=2X-Y$，且 $X,Y$ 相互独立，故  
$$f_Z(z)\overset{(\ast)}{=}\int_{-\infty}^{+\infty}f_X(x)f_Y(2x-z)\mathrm{d}x,$$  
积分区域为 $\begin{cases}0<x<1,\\2x-z>0,\end{cases}$ 即 $\begin{cases}0<x<1,\\2x>z,\end{cases}$ 如图所示。【图】平面直角坐标系（横轴为 $x$，纵轴为 $z$），图中标出积分区域及相应水平线位置。于是  
$$f_Z(z)=\begin{cases}\displaystyle\int_{0}^{1}\mathrm{e}^{-(2x-z)}\mathrm{d}x, & z<0,\\[2mm]\displaystyle\int_{\frac{z}{2}}^{1}\mathrm{e}^{-(2x-z)}\mathrm{d}x, & 0\leqslant z<2,\\[2mm]0, & \text{其他}\end{cases}$$  
$$=\begin{cases}\dfrac{1}{2}(1-\mathrm{e}^{-2})\mathrm{e}^{z}, & z<0,\\[2mm]\dfrac{1}{2}(1-\mathrm{e}^{z-2}), & 0\leqslant z<2,\\[2mm]0, & \text{其他.}\end{cases}$$  
【注】① $(\ast)$ 处来自如下公式. 设 $(X,Y)\sim f(x,y)$，则 $Z=aX+bY\,(ab\neq 0)$ 的概率密度为  
$$f_Z(z)=\frac{1}{|a|}\int_{-\infty}^{+\infty}f\left(\frac{z-by}{a},y\right)\mathrm{d}y=\frac{1}{|b|}\int_{-\infty}^{+\infty}f\left(x,\frac{z-ax}{b}\right)\mathrm{d}x.$$  
进一步地，若 $X,Y$ 相互独立，且 $X\sim f_X(x)$，$Y\sim f_Y(y)$，则  
$$f_Z(z)=\frac{1}{|a|}\int_{-\infty}^{+\infty}f_X\left(\frac{z-by}{a}\right)f_Y(y)\mathrm{d}y=\frac{1}{|b|}\int_{-\infty}^{+\infty}f_X(x)f_Y\left(\frac{z-ax}{b}\right)\mathrm{d}x.$$  
这些公式符合如下“口诀”：“积谁不换谁，换完求偏导”.  
如 $f_Z(z)=\dfrac{1}{|a|}\displaystyle\int_{-\infty}^{+\infty}f\left(\frac{z-by}{a},y\right)\mathrm{d}y$ 中.  
先用第一句：“积谁不换谁”. 对 $y$ 积分，则不换 $y$，写成 $f(\square,y)$，换 $x=\dfrac{z-by}{a}$，为 $f\left(\dfrac{z-by}{a},y\right)$.  
再用第二句：“换完求偏导”. $\dfrac{\partial\left(\dfrac{z-by}{a}\right)}{\partial z}=\dfrac{1}{a}$. 因概率密度非负，要加绝对值，即为 $\dfrac{1}{|a|}$. 这样便记住了公式.  
② 考生亦可用分布函数法求 $Z$ 的概率密度，一来检查答案的正确性，二来比较两种方法的繁简.  
利用分布函数法.  
由题意可知，$X$ 与 $Y$ 的联合概率密度为  
$$f(x,y)=\begin{cases}\mathrm{e}^{-y}, & 0<x<1,y>0,\\0, & \text{其他.}\end{cases}$$  
由 $Z=2X-Y$ 的分布函数 $F_Z(z)=\iint\limits_{2x-y\leqslant z}f(x,y)\mathrm{d}x\mathrm{d}y$，可知，  
当 $z<0$ 时，$F_Z(z)=\displaystyle\int_{0}^{1}\mathrm{d}x\int_{2x-z}^{+\infty}\mathrm{e}^{-y}\mathrm{d}y=\frac{1}{2}(1-\mathrm{e}^{-2})\mathrm{e}^{z}$；  
当 $0\leqslant z<2$ 时，$$F_Z(z)=\int_{0}^{\frac{z}{2}}\mathrm{d}x\int_{0}^{+\infty}\mathrm{e}^{-y}\mathrm{d}y+\int_{\frac{z}{2}}^{1}\mathrm{d}x\int_{2x-z}^{+\infty}\mathrm{e}^{-y}\mathrm{d}y=\frac{z}{2}+\frac{1}{2}-\frac{1}{2}\mathrm{e}^{z-2}；$$  
当 $z\geqslant 2$ 时，$F_Z(z)=1$.  
故 $Z=2X-Y$ 的概率密度为  
$$f_Z(z)=\begin{cases}\dfrac{1}{2}(1-\mathrm{e}^{-2})\mathrm{e}^{z}, & z<0,\\[2mm]\dfrac{1}{2}(1-\mathrm{e}^{z-2}), & 0\leqslant z<2,\\[2mm]0, & \text{其他.}\end{cases}$$

---
