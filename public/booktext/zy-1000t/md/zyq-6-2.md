# 6.2 一维随机变量及其分布

> 强化篇 · 概率论与数理统计｜原书「第2章 一维随机变量及其分布」｜共 4 题（选择题 3 · 解答题 1）

## 习题精选

**01.**（选择题）设 $X$ 是随机变量，$s,t$ 是正数，$m,n$ 是正整数.
① 若 $X\sim G(p)$，则 $P\{X>m+n\mid X>m\}$ 与 $m$ 无关；
② 若 $X\sim P\{X=k\}=\dfrac{1}{k(k+1)},k=1,2,\cdots$，则 $P\{X\geqslant 2n\mid X\geqslant n\}$ 与 $n$ 无关；
③ 若 $X\sim E(\lambda)$，则 $P\{X>s+t\mid X>s\}$ 与 $s$ 无关；
④ 若 $X\sim f(x)=\begin{cases}\dfrac{1}{x^2}, & x>1,\\ 0, & \text{其他},\end{cases}$ 则当 $t>1$ 时，$P\{X\geqslant 2t\mid X\geqslant t\}$ 与 $t$ 无关.
上述结论中正确的个数为（　）.

(A) 1  
(B) 2  
(C) 3  
(D) 4

**答案**：(D)

**解析**：① 和 ③ 分别是几何分布与指数分布的无记忆性，正确.  
对于②，  
$$P\{X\geqslant 2n\mid X\geqslant n\}=\frac{P\{X\geqslant 2n,X\geqslant n\}}{P\{X\geqslant n\}}=\frac{P\{X\geqslant 2n\}}{P\{X\geqslant n\}}=\frac{1-P\{X<2n\}}{1-P\{X<n\}}$$  
$$=\frac{1-\left[\frac{1}{1\cdot 2}+\frac{1}{2\cdot 3}+\cdots+\frac{1}{(2n-1)\cdot 2n}\right]}{1-\left[\frac{1}{1\cdot 2}+\frac{1}{2\cdot 3}+\cdots+\frac{1}{(n-1)\cdot n}\right]}$$  
$$=\frac{1-\left(1-\frac{1}{2}+\frac{1}{2}-\frac{1}{3}+\cdots+\frac{1}{2n-1}-\frac{1}{2n}\right)}{1-\left(1-\frac{1}{2}+\frac{1}{2}-\frac{1}{3}+\cdots+\frac{1}{n-1}-\frac{1}{n}\right)}=\frac{1-\left(1-\frac{1}{2n}\right)}{1-\left(1-\frac{1}{n}\right)}=\frac{1}{2},$$  
正确.  
对于④，  
$$P\{X\geqslant 2t\mid X\geqslant t\}=\frac{P\{X\geqslant 2t,X\geqslant t\}}{P\{X\geqslant t\}}=\frac{P\{X\geqslant 2t\}}{P\{X\geqslant t\}}=\frac{\int_{2t}^{+\infty}\frac{1}{x^2}\mathrm{d}x}{\int_{t}^{+\infty}\frac{1}{x^2}\mathrm{d}x}=\frac{-\frac{1}{x}\Big|_{2t}^{+\infty}}{-\frac{1}{x}\Big|_{t}^{+\infty}}=\frac{1}{2},$$  
正确.

---

**02.**（选择题）设 $X$ 服从参数为 $\lambda(\lambda>0)$ 的泊松分布，$p_1,p_2,p_3$ 分别是 $X$ 取整数、偶数与奇数的概率，则（　）.

(A) $p_1=p_2=p_3$  
(B) $p_1=p_2>p_3$  
(C) $p_1>p_2>p_3$  
(D) $p_1>p_2=p_3$

**答案**：(C)

**解析**：由题设知，$P\{X=k\}=\frac{\lambda^k\mathrm{e}^{-\lambda}}{k!},k=0,1,2,\cdots$，则  
$$\begin{aligned} p_2-p_3&=\sum_{k=0}^{\infty}\frac{\lambda^{2k}\mathrm{e}^{-\lambda}}{(2k)!}-\sum_{k=0}^{\infty}\frac{\lambda^{2k+1}\mathrm{e}^{-\lambda}}{(2k+1)!}\\ &=\left(1-\frac{\lambda}{1!}+\frac{\lambda^2}{2!}-\frac{\lambda^3}{3!}+\cdots\right)\mathrm{e}^{-\lambda}\\ &=\sum_{n=0}^{\infty}\frac{(-\lambda)^n}{n!}\mathrm{e}^{-\lambda}=\mathrm{e}^{-2\lambda}>0, \end{aligned}$$  
故 $p_2>p_3$. 又显然 $p_1=\sum\limits_{k=0}^{\infty}\dfrac{\lambda^k\mathrm{e}^{-\lambda}}{k!}>p_2$，故 $p_1>p_2>p_3$.

---

**03.**（选择题）设随机变量 $X$ 的概率密度 $f(x)\neq 1(x\in\mathbf{R})$，则 $X$ 不可能服从（　）.

(A) $N(1,1)$  
(B) $N(0,2)$  
(C) $E(2)$  
(D) $U(-1,1)$

**答案**：(C)

**解析**：若 $X$ 服从正态分布 $N(\mu,\sigma^2)$，则  
$$f(x)=\frac{1}{\sqrt{2\pi}\sigma}\mathrm{e}^{-\frac{(x-\mu)^2}{2\sigma^2}},x\in\mathbf{R},$$  
故  
$$f_{\max}=f(\mu)=\frac{1}{\sqrt{2\pi}\sigma}.$$  
选项(A)，$f_{1\max}(x)=\dfrac{1}{\sqrt{2\pi}}<1$；选项(B)，$f_{2\max}(x)=\dfrac{1}{\sqrt{2\pi}\sqrt{2}}<1$；选项(C)，$f_{3\min}(x)<1$，$f_{3\max}(x)>1$；选项(D)，$f_{4\max}(x)=\dfrac{1}{2}<1$. 故选(C).

---

**04.**（解答题）设随机变量 $X$ 的绝对值不大于 1，$P\{X=-1\}=\dfrac{1}{8},P\{X=1\}=\dfrac{1}{4}$. 在事件 $\{-1<X<1\}$ 发生的条件下，$X$ 在 $(-1,1)$ 内任一子区间上取值的条件概率与该子区间长度成正比，求 $X$ 的分布函数 $F(x)$.

**解析**：由题设知 $P\{|X|\leqslant 1\}=1,P\{X=-1\}=\dfrac{1}{8},P\{X=1\}=\dfrac{1}{4}$，记 $A=\{-1<X<1\}$，依题意，在 $A$ 发生的条件下，$X$ 在 $(-1,1)$ 上服从均匀分布，即在 $A$ 发生的条件下，$X$ 的条件概率密度为  
$$f_X(x\mid A)=\begin{cases}\dfrac{1}{2},&-1<x<1,\\0,&\text{其他}.\end{cases}$$  
由题设得  
$$\begin{aligned} P(A)&=P\{-1<X<1\}=P\{-1\leqslant X\leqslant 1\}-P\{X=-1\}-P\{X=1\}\\ &=1-\frac{1}{8}-\frac{1}{4}=\frac{5}{8}. \end{aligned}$$  
记所求 $X$ 的分布函数 $F(x)=P\{X\leqslant x\}$，则  
当 $x<-1$ 时，$F(x)=P\{X\leqslant x\}=0$；  
当 $-1\leqslant x<1$ 时，$F(x)=P\{X\leqslant x\}=P\{X<-1\}+P\{X=-1\}+P\{-1<X\leqslant x\}$  
$$=0+\frac{1}{8}+P\{-1<X\leqslant x,A\}+P\{-1<X\leqslant x,\bar A\}$$  
$$=\frac{1}{8}+P(A)P\{-1<X\leqslant x\mid A\}=\frac{1}{8}+\frac{5}{8}\int_{-1}^{x}\frac{1}{2}\,\mathrm{d}t=\frac{5x+7}{16};$$  
当 $x\geqslant 1$ 时，由于 $P\{|X|\leqslant 1\}=1$，因此 $F(x)=P\{X\leqslant x\}=1$.  
综上，  
$$F(x)=\begin{cases}0,&x<-1,\\\dfrac{5x+7}{16},&-1\leqslant x<1,\\1,&x\geqslant 1.\end{cases}$$  
【注】① $P\{X\leqslant x\}=P\{X\leqslant x,\Omega\}$，这是求随机变量分布、计算概率时常用的技巧，称为“全概率分解法”.  
② 从本题可以看出，$X$ 的分布函数 $F(x)$ 既不是连续函数（$X$ 不是连续型随机变量），也不是阶梯形函数（$X$ 不是离散型随机变量）.

---
