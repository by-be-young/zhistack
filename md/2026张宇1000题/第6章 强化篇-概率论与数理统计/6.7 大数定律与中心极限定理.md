# 6.7 大数定律与中心极限定理

> 强化篇 · 概率论与数理统计｜原书「第7章 大数定律与中心极限定理」｜共 3 题（选择题 2 · 填空题 1）

## 习题精选

**01.**（选择题）设 $X_1,X_2,\cdots,X_n$ 是来自总体 $X\sim\begin{pmatrix}0 & 1 & 2 & 3\\ \frac{1}{16} & \frac{3}{8} & \frac{1}{16} & \frac{1}{2}\end{pmatrix}$ 的简单随机样本，若取值为 2 的样本个数 $K$ 满足 $\lim\limits_{n\to\infty}P\left\{\frac{K-a}{b}\leqslant x\right\}=\Phi(x)$，其中 $\Phi(x)$ 为标准正态分布函数，则 $a,b$ 分别是（　　）.

(A) $\frac{1}{16},\frac{\sqrt{15}}{16}$  
(B) $\frac{n}{16},\frac{\sqrt{15n}}{16}$  
(C) $\frac{1}{16},\frac{\sqrt{15n}}{16}$  
(D) $\frac{n}{16},\frac{\sqrt{15}}{16}$

**答案**：(B)

**解析**：本题中，若认为取到 2 视为成功，则不难看出在 $n$ 次取值中取到 2 的个数 $K$ 服从二项分布，即 $K\sim B\left(n,\dfrac{1}{16}\right)$，则当 $n$ 充分大时，有 $K\overset{\text{近似地}}{\sim}N\left(\dfrac{n}{16},\dfrac{15n}{16^2}\right)$，进而 $\dfrac{K-\dfrac{n}{16}}{\dfrac{\sqrt{15n}}{16}}\overset{\text{近似地}}{\sim}N(0,1)$. 结合题干极限式，可知 $a=\dfrac{n}{16},b=\dfrac{\sqrt{15n}}{16}$，选 (B).

---

**02.**（填空题）设 $X\sim N(0,1)$，在 $X=x$ 的条件下，总体 $Y\sim N(x,1)$，记 $Y_1,Y_2,\cdots,Y_n,\cdots$ 为取自总体 $Y$ 的简单随机样本，则 $\frac{1}{n}\sum\limits_{i=1}^{n}Y_i^2$ 依概率收敛于 \_\_\_\_\_\_.

**答案**：2

**解析**：方法一　由 $E(X)=0,D(X)=1$，且 $(X,Y)$ 的概率密度为  
$$f(x,y)=f_X(x)f_{Y|X}(y\mid x)=\frac{1}{2\pi}\mathrm{e}^{-\frac{x^2}{2}}\cdot\mathrm{e}^{-\frac{(y-x)^2}{2}},\ -\infty<x<+\infty,\ -\infty<y<+\infty,$$  
从而  
$$\begin{aligned}E(Y^2)&=\frac{1}{2\pi}\int_{-\infty}^{+\infty}\int_{-\infty}^{+\infty}y^2\mathrm{e}^{-\frac{x^2}{2}}\cdot\mathrm{e}^{-\frac{(y-x)^2}{2}}\,\mathrm{d}x\mathrm{d}y\\&=\frac{1}{\sqrt{2\pi}}\int_{-\infty}^{+\infty}\mathrm{e}^{-\frac{x^2}{2}}\,\mathrm{d}x\int_{-\infty}^{+\infty}y^2\cdot\frac{1}{\sqrt{2\pi}}\mathrm{e}^{-\frac{(y-x)^2}{2}}\,\mathrm{d}y\\&=\int_{-\infty}^{+\infty}(x^2+1)\cdot\frac{1}{\sqrt{2\pi}}\mathrm{e}^{-\frac{x^2}{2}}\,\mathrm{d}x\\&=2,\end{aligned}$$  
其中，  
$$\begin{aligned}\int_{-\infty}^{+\infty}y^2\cdot\frac{1}{\sqrt{2\pi}}\mathrm{e}^{-\frac{(y-x)^2}{2}}\,\mathrm{d}y&\xlongequal{\ y-x=t\ }\int_{-\infty}^{+\infty}(x+t)^2\frac{1}{\sqrt{2\pi}}\mathrm{e}^{-\frac{t^2}{2}}\,\mathrm{d}t\\&=\int_{-\infty}^{+\infty}x^2\frac{1}{\sqrt{2\pi}}\mathrm{e}^{-\frac{t^2}{2}}\,\mathrm{d}t+\int_{-\infty}^{+\infty}2xt\frac{1}{\sqrt{2\pi}}\mathrm{e}^{-\frac{t^2}{2}}\,\mathrm{d}t+\int_{-\infty}^{+\infty}t^2\frac{1}{\sqrt{2\pi}}\mathrm{e}^{-\frac{t^2}{2}}\,\mathrm{d}t\\&=x^2+0+1=x^2+1.\end{aligned}$$  
根据辛钦大数定律，有 $\dfrac{1}{n}\sum\limits_{i=1}^{n}Y_i^2\xrightarrow{P}E(Y_i^2)=E(Y^2)=2$.  
方法二　利用亚当夏娃公式，由 $E(X)=0,D(X)=1$，又  
$$E(Y\mid X=x)=x, D(Y\mid X=x)=1,$$  
故  
$$E(Y)=E[E(Y\mid X)]=E(X)=0,$$  
$$D(Y)=E[D(Y\mid X)]+D[E(Y\mid X)]=1+D(X)=2,$$  
于是 $E(Y^2)=[E(Y)]^2+D(Y)=2$，根据辛钦大数定律，有 $\dfrac{1}{n}\sum\limits_{i=1}^{n}Y_i^2\xrightarrow{P}E(Y_i^2)=E(Y^2)=2$.

---

**03.**（选择题）设总体 $X$ 服从参数为 1 的泊松分布，$X_1,X_2,\cdots,X_n,\cdots$ 为来自总体 $X$ 的简单随机样本. 记 $\nu_n(1)$ 为 $n$ 个观测值中不大于 1 的个数，则 $\frac{\nu_n(1)}{n}$ 依概率收敛于（　　）.

(A) $\frac{1}{\mathrm{e}}$  
(B) $\frac{2}{\mathrm{e}}$  
(C) $1-\frac{1}{\mathrm{e}}$  
(D) $1-\frac{2}{\mathrm{e}}$

**答案**：(B)

**解析**：依题意知，$P\{X=k\}=\dfrac{\mathrm{e}^{-1}}{k!},P\{X\leqslant 1\}=P\{X=0\}+P\{X=1\}=2\mathrm{e}^{-1}$.  
于是 $\dfrac{\nu_n(1)}{n}$ 为事件 $\{X\leqslant 1\}$ 在 $n$ 个观测值中出现的频率，$P\{X\leqslant 1\}$ 为事件 $\{X\leqslant 1\}$ 发生的概率. 由伯努利大数定律，知  
$$\frac{\nu_n(1)}{n}\xrightarrow{P}P\{X\leqslant 1\}=2\mathrm{e}^{-1}.$$

---
