# 3.5 大数定律与中心极限定理

> 基础篇 · 概率论与数理统计｜原书「第5章 大数定律与中心极限定理」｜共 6 题（选择题 1 · 填空题 5）

## 习题精选

**01.**（填空题）设总体 $X$ 服从参数为 $\lambda$ 的指数分布，$X_1,X_2,\cdots,X_n,\cdots$ 为来自总体 $X$ 的简单随机样本，则 $Y_n=\dfrac{1}{n}\sum\limits_{i=1}^{n}X_i^2$ 依概率收敛于 \_\_\_\_\_\_.

**答案**：$\dfrac{1}{2}$

**解析**：本题主要考查辛钦大数定律. 由题设，$X_i\ (i=1,2,\cdots,n,\cdots)$ 均服从参数为 2 的指数分布，因此，  
$$E(X_i^{2})=D(X_i)+[E(X_i)]^{2}=\frac{2}{\lambda^{2}}=\frac{1}{2}.$$  
根据辛钦大数定律，若 $X_1,X_2,\cdots,X_n,\cdots$ 独立同分布且具有相同的数学期望，即 $E(X_i)=\mu$，则对任意的正数 $\varepsilon$，有  
$$\lim_{n\to\infty}P\left\{\left|\frac{1}{n}\sum_{i=1}^{n}X_i-\mu\right|<\varepsilon\right\}=1,$$  
从而，有  
$$\lim_{n\to\infty}P\left\{\left|\frac{1}{n}\sum_{i=1}^{n}X_i^{2}-\frac{1}{2}\right|<\varepsilon\right\}=1,$$  
即 $Y_n=\dfrac{1}{n}\sum\limits_{i=1}^{n}X_i^{2}$ 依概率收敛于 $\dfrac{1}{2}$.

---

**02.**（填空题）设 $X_1,X_2,\cdots,X_n,\cdots$ 是来自总体 $X$ 的简单随机样本，$X$ 服从 $[-\pi,\pi]$ 上的均匀分布，记 $Y_k=\cos(kX)$，$k=1,2,\cdots,n$，则 $\dfrac{1}{n}\sum\limits_{k=1}^{n}Y_k^2$ 依概率收敛于 \_\_\_\_\_\_.

**答案**：$\dfrac{1}{2}$

**解析**：由题意知，$X_1,X_2,\cdots,X_n,\cdots$ 相互独立且同分布，故 $Y_k=\cos(kX_k)\ (k=1,2,\cdots,n,\cdots)$ 也相互独立，方差存在且一致有界. 又  
$$\begin{aligned}E(Y_k^{2})&=\int_{-\pi}^{\pi}[\cos(kx)]^{2}\frac{1}{2\pi}\,\mathrm{d}x=\frac{1}{2k\pi}\int_{-k\pi}^{k\pi}\cos^{2}t\,\mathrm{d}t\\&=\frac{2k\cdot 2}{2k\pi}\int_{0}^{\frac{\pi}{2}}\cos^{2}t\,\mathrm{d}t=\frac{2}{\pi}\cdot\frac{1}{2}\cdot\frac{\pi}{2}=\frac{1}{2},\end{aligned}$$  
故由切比雪夫大数定律知，$\dfrac{1}{n}\sum\limits_{k=1}^{n}Y_k^{2}$ 依概率收敛于 $\dfrac{1}{n}\sum\limits_{k=1}^{n}E(Y_k^{2})$，即 $\dfrac{1}{2}$.

---

**03.**（选择题）设随机变量 $X_1,X_2,\cdots,X_n,\cdots$ 相互独立且均服从 $[1,4]$ 上的均匀分布，$\Phi(x)$ 是标准正态分布的分布函数，则
$$\lim_{n \to \infty}P\left\{\frac{2\sum\limits_{i=1}^{n}X_i-5n}{\sqrt{n}}\leqslant x\right\}=(\quad).$$

(A) $\Phi(x)$  
(B) $\Phi(\sqrt{3}x)$  
(C) $\Phi\left(\frac{x}{\sqrt{3}}\right)$  
(D) $\Phi\left(\frac{2x}{\sqrt{3}}\right)$

**答案**：(C)

**解析**：由于 $X_i\sim U[1,4]$，故 $E(X_i)=\dfrac{5}{2},D(X_i)=\dfrac{3}{4}\ (i=1,2,\cdots,n,\cdots)$. 由中心极限定理知  
$$\lim_{n\to\infty}P\left\{\frac{\sum\limits_{i=1}^{n}X_i-n\cdot\dfrac{5}{2}}{\sqrt{n}\cdot\dfrac{\sqrt{3}}{2}}\leqslant t\right\}=\Phi(t),$$  
即  
$$\lim_{n\to\infty}P\left\{\frac{2\sum\limits_{i=1}^{n}X_i-5n}{\sqrt{n}}\leqslant\sqrt{3}t\right\}=\Phi(t).$$  
令 $\sqrt{3}t=x$，则 $t=\dfrac{x}{\sqrt{3}}$，从而  
$$\lim_{n\to\infty}P\left\{\frac{2\sum\limits_{i=1}^{n}X_i-5n}{\sqrt{n}}\leqslant x\right\}=\Phi\left(\frac{x}{\sqrt{3}}\right).$$

---

**04.**（填空题）设随机变量 $X_1,X_2,\cdots,X_{2n},\cdots$ 相互独立，且均服从二项分布 $B\left(1,\dfrac{1}{2}\right)$. 若根据中心极限定理，有
$$\lim_{n \to \infty}P\left\{a\sum_{i=1}^{n}(X_{2i}-X_{2i-1})\leqslant \sqrt{n}x\right\}=\Phi(x),$$
其中 $\Phi(x)$ 为标准正态分布函数，则 $a=$ \_\_\_\_\_\_.

**答案**：$\sqrt{2}$

**解析**：由题意，记 $Y_i=X_{2i}-X_{2i-1}$，$i=1,2,\cdots,n,\cdots$，显然 $Y_i$ 独立同分布.  
又 $E(X_i)=\dfrac{1}{2},D(X_i)=E(X_i^{2})-[E(X_i)]^{2}=\dfrac{1}{2}-\dfrac{1}{4}=\dfrac{1}{4}$，故  
$$E(Y_i)=E(X_{2i}-X_{2i-1})=E(X_{2i})-E(X_{2i-1})=0,$$  
$$D(Y_i)=D(X_{2i}-X_{2i-1})=D(X_{2i})+D(X_{2i-1})=\frac{1}{2}.$$  
由中心极限定理知  
$$\lim_{n\to\infty}P\left\{\frac{\sum\limits_{i=1}^{n}Y_i-E\left(\sum\limits_{i=1}^{n}Y_i\right)}{\sqrt{D\left(\sum\limits_{i=1}^{n}Y_i\right)}}\leqslant x\right\}=\lim_{n\to\infty}P\left\{\frac{\sum\limits_{i=1}^{n}Y_i}{\sqrt{\dfrac{n}{2}}}\leqslant x\right\}=\Phi(x),$$  
于是 $a=\sqrt{2}$.

---

**05.**（填空题）某保险公司接受了 10 000 辆汽车的保险，每辆汽车每年的保费为 1.2 万元. 若汽车丢失，则车主获得赔偿 100 万元. 设汽车的丢失率为 0.006，对于此项业务，利用中心极限定理，则保险公司一年所获利润不少于 6 000 万元的概率为 \_\_\_\_\_\_.

**答案**：0.5

**解析**：设 $X$ 为“需要赔偿的车主人数”，则需要赔偿的金额为 $Y=100X$ 万元，保费总收入 $C=12\,000$ 万元. 易见，随机变量 $X$ 服从参数为 $(n,p)$ 的二项分布，其中 $n=10\,000$，$p=0.006$，且  
$$E(X)=np=60, D(X)=np(1-p)=59.64.$$  
由棣莫弗-拉普拉斯定理知，随机变量 $X$ 近似服从正态分布 $N(60,59.64)$，则随机变量 $Y$ 近似服从正态分布 $N(6\,000,596\,400)$.  
保险公司一年所获利润不少于 $6\,000$ 万元的概率为  
$$P\{12\,000-Y\geqslant 6\,000\}=P\{Y\leqslant 6\,000\}=P\left\{\frac{Y-6\,000}{\sqrt{596\,400}}\leqslant 0\right\}\approx\Phi(0)=0.5.$$

---

**06.**（填空题）设 $X_1,X_2,\cdots,X_n\ (n>2)$ 是来自总体 $X\sim N(0,1)$ 的简单随机样本，由切比雪夫不等式得
$$P\left\{0<\sum_{i=1}^{n}X_i^2<2n\right\}\text{不小于}$$ \_\_\_\_\_\_.

**答案**：$1-\dfrac{2}{n}$

**解析**：由于 $\sum\limits_{i=1}^{n}X_i^{2}\sim\chi^{2}(n)$，故 $E\left(\sum\limits_{i=1}^{n}X_i^{2}\right)=n, D\left(\sum\limits_{i=1}^{n}X_i^{2}\right)=2n$，由切比雪夫不等式得  
$$P\left\{0<\sum_{i=1}^{n}X_i^{2}<2n\right\}=P\left\{\left|\sum_{i=1}^{n}X_i^{2}-n\right|<n\right\}\geqslant 1-\frac{1}{n^{2}}D\left(\sum_{i=1}^{n}X_i^{2}\right)=1-\frac{2n}{n^{2}}=1-\frac{2}{n}.$$

---
