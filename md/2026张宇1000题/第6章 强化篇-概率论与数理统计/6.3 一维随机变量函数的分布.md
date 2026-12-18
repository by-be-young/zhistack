# 6.3 一维随机变量函数的分布

> 强化篇 · 概率论与数理统计｜原书「第3章 一维随机变量函数的分布」｜共 4 题（选择题 1 · 填空题 1 · 解答题 2）

## 习题精选

**01.**（选择题）设 $X\sim E(1),Y=[X+1]$，其中 $[\cdot]$ 表示取整符号，则 $Y$ 服从（　）.

(A) 参数为 $\mathrm{e}^{-1}$ 的几何分布  
(B) 参数为 $1-\mathrm{e}^{-1}$ 的几何分布  
(C) 参数为 $\mathrm{e}^{-1}$ 的泊松分布  
(D) 参数为 $1-\mathrm{e}^{-1}$ 的泊松分布

**答案**：(B)

**解析**：

$$P\{Y=k\}=P\{[X+1]=k\}=P\{[X]+1=k\}\\=P\{[X]=k-1\}=P\{k-1\leqslant X<k\}\\=\int_{k-1}^{k}\mathrm{e}^{-x}\mathrm{d}x=\mathrm{e}^{1-k}-\mathrm{e}^{-k}=\mathrm{e}^{1-k}(1-\mathrm{e}^{-1})\\=(\mathrm{e}^{-1})^{k-1}(1-\mathrm{e}^{-1}),k=1,2,\cdots.$$故 $Y\sim G(1-\mathrm{e}^{-1})$.

---

**02.**（填空题）设 $X\sim U(0,1)$，则 $Y=X^{\ln X}$ 的概率密度 $f_Y(y)=$ \_\_\_\_\_\_.

**答案**：$\begin{cases}\mathrm{e}^{-\sqrt{\ln y}}\cdot\dfrac{1}{2\sqrt{\ln y}}\cdot\dfrac{1}{y}, & y>1,\\0, & 其他\end{cases}$

**解析**：由分布函数法得，$$F_Y(y)=P\{Y\leqslant y\}=P\{X^{\ln X}\leqslant y\}=P\{\mathrm{e}^{(\ln X)^2}\leqslant y\}.$$当 $y<1$ 时，$F_Y(y)=0$；当 $y\geqslant 1$ 时，$$F_Y(y)=P\{\mathrm{e}^{(\ln X)^2}\leqslant y\}=P\{(\ln X)^2\leqslant \ln y\}=P\{-\ln X\leqslant \sqrt{\ln y}\}\\=P\{X\geqslant \mathrm{e}^{-\sqrt{\ln y}}\}=1-\mathrm{e}^{-\sqrt{\ln y}}.$$所以 $f_Y(y)=F'_Y(y)=\begin{cases}\mathrm{e}^{-\sqrt{\ln y}}\cdot\dfrac{1}{2\sqrt{\ln y}}\cdot\dfrac{1}{y}, & y>1,\\0, & 其他.\end{cases}$

---

**03.**（解答题）假设随机变量 $X$ 服从参数为 $\lambda$ 的指数分布，$G(x)$ 是区间 $[0,1]$ 上的均匀分布函数，求随机变量 $Y=G(X)$ 的分布函数 $H(y)$.

**解析**：$X$ 的分布函数为 $$F(x)=\begin{cases}1-\mathrm{e}^{-\lambda x}, & x\geqslant 0,\\0, & x<0.\end{cases}$$区间 $[0,1]$ 上的均匀分布函数为 $$G(x)=\begin{cases}0, & x<0,\\x, & 0\leqslant x<1,\\1, & x\geqslant 1.\end{cases}$$设 $Y=G(X)$ 的分布函数为 $H(y)$。由于分布函数 $G(x)$ 的值域为 $[0,1]$，可见当 $y<0$ 时，$$H(y)=P\{Y\leqslant y\}=P\{G(X)\leqslant y\}=0;$$当 $y\geqslant 1$ 时，$$H(y)=P\{Y\leqslant y\}=P\{G(X)\leqslant y\}=1;$$当 $0\leqslant y<1$ 时，有 $$H(y)=P\{Y\leqslant y\}\\=P\{G(X)\leqslant y,0\leqslant X<1\}+P\{G(X)\leqslant y,X<0\}+P\{G(X)\leqslant y,X\geqslant 1\}\\=P\{0\leqslant X\leqslant y\}=1-\mathrm{e}^{-\lambda y}.$$于是，$Y=G(X)$ 的分布函数为 $$H(y)=\begin{cases}0, & y<0,\\1-\mathrm{e}^{-\lambda y}, & 0\leqslant y<1,\\1, & y\geqslant 1.\end{cases}$$【注】注意 $F(x)$ 和 $G(x)$ 都是连续型随机变量的分布函数，因此都是连续函数，而随机变量 $Y=G(X)$ 的分布函数 $H(y)$ 并不是连续函数，$y=1$ 显然是 $H(y)$ 的间断点，因此 $Y$ 不是连续型随机变量。易见，$Y$ 也不是离散型随机变量。

---

**04.**（解答题）将长度为 1 的铁丝沿其上任一点折成两段，较短的一段长度记为 $X$，并以这两段作为矩形的两条边，记矩形面积为 $Z$，求：
$(1)X$ 的概率密度；
$(2)E(Z)$.

**解析**：（1）如图所示，折点坐标记为 $V$，则 $V\sim U(0,1)$，【图】数轴示意：区间 $[0,1]$ 上一点 $V$，将其分为两段，长度分别标注为 $V$ 与 $1-V$。于是 $X=\min\{V,1-V\}$，则 $X$ 的分布函数为 $$F_X(x)=P\{X\leqslant x\}=P\{\min\{V,1-V\}\leqslant x\}.$$由题意，$P\left\{0\leqslant X\leqslant \dfrac{1}{2}\right\}=1$，故①当 $x<0$ 时，$F_X(x)=0$；②当 $x\geqslant \dfrac{1}{2}$ 时，$F_X(x)=1$；③当 $0\leqslant x<\dfrac{1}{2}$ 时，$$F_X(x)=P\{\min\{V,1-V\}\leqslant x\}\\=1-P\{\min\{V,1-V\}>x\}\\=1-P\{V>x,1-V>x\}\\=1-P\{x<V<1-x\}\\=1-\frac{1-x-x}{1}=2x.$$于是 $f_X(x)=F'_X(x)=\begin{cases}2, & 0<x<\dfrac{1}{2},\\0, & 其他.\end{cases}$（2）方法一　由（1）知，$X\sim U\left(0,\dfrac{1}{2}\right)$，故 $E(X)=\dfrac{1}{4},D(X)=\dfrac{1}{48}$，故 $$E(Z)=E[X(1-X)]\\=E(X)-E(X^2)\\=E(X)-[E(X)]^2-D(X)\\=\frac{1}{4}-\frac{1}{16}-\frac{1}{48}\\=\frac{1}{6}.$$方法二　$Z=X(1-X)=X-X^2$，由于 $z'=(x-x^2)'=1-2x>0,x\in\left(0,\dfrac{1}{2}\right)$，故 $z=x-x^2$ 在 $\left(0,\dfrac{1}{2}\right)$ 内单调可导，于是由 $x^2-x+z=0$，解得 $x=\dfrac{1\pm\sqrt{1-4z}}{2}=\dfrac{1}{2}\pm\sqrt{\dfrac{1}{4}-z}.$又 $x<\dfrac{1}{2}$，故 $x=\dfrac{1}{2}-\sqrt{\dfrac{1}{4}-z}.$$$\frac{\mathrm{d}x}{\mathrm{d}z}=\frac{1}{2}\cdot\frac{1}{\sqrt{\frac{1}{4}-z}}$$，故 $Z$ 的概率密度为 $$f_Z(z)=\begin{cases}f_X(x)\left|\dfrac{\mathrm{d}x}{\mathrm{d}z}\right|, & 0<z<\dfrac{1}{4},\\0, & 其他\end{cases}=\begin{cases}\dfrac{1}{\sqrt{\dfrac{1}{4}-z}}, & 0<z<\dfrac{1}{4},\\0, & 其他，\end{cases}$$于是 $E(Z)=\int_{0}^{\frac{1}{4}}\dfrac{z}{\sqrt{\dfrac{1}{4}-z}}\mathrm{d}z\xlongequal[\ z=\frac{1}{4}-t^2\ ]{\sqrt{\frac{1}{4}-z}=t}\int_{0}^{\frac{1}{2}}\dfrac{\frac{1}{4}-t^2}{t}\cdot 2t\mathrm{d}t=2\left(\dfrac{1}{8}-\dfrac{1}{24}\right)=\dfrac{1}{6}$.

---
