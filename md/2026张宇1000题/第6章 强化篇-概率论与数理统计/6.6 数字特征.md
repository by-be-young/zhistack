# 6.6 数字特征

> 强化篇 · 概率论与数理统计｜原书「第6章 数字特征」｜共 22 题（选择题 8 · 填空题 8 · 解答题 6）

## 习题精选

**01.**（选择题）将 2 个红球和 1 个白球随机放入 3 个盒子中，每个盒子可放任意多个球，记 $X$ 为没有红球的盒子个数，则 $E(X)=(\quad)$.

(A) $\frac{17}{9}$  
(B) $\frac{4}{9}$  
(C) $\frac{3}{4}$  
(D) $\frac{4}{3}$

**答案**：(D)

**解析**：令 $X_i=\begin{cases}1,&第\,i\,个盒子中没有红球,\\0,&第\,i\,个盒子中有红球,\end{cases}i=1,2,3$,于是  
$$P\{X_i=1\}=P\{第\,i\,个盒子中什么球都没有\}+P\{第\,i\,个盒子中只有1个白球\}=\frac{2^3}{3^3}+\frac{\mathrm{C}_1^1\cdot 2^2}{3^3}=\frac{4}{9},$$  
故 $$E(X)=\sum_{i=1}^{3}E(X_i)=3\cdot\frac{4}{9}=\frac{4}{3}.$$

---

**02.**（选择题）设 $X$ 服从参数为 1 的泊松分布，则 $E\left(\frac{1}{X+1}\right)=(\quad)$.

(A) $\frac{1}{\mathrm{e}}$  
(B) $1-\frac{1}{\mathrm{e}}$  
(C) $\frac{2}{\mathrm{e}}$  
(D) $1+\frac{1}{\mathrm{e}}$

**答案**：(B)

**解析**：

$$\begin{aligned}E\left(\frac{1}{X+1}\right)&=\sum_{k=0}^{\infty}P\{X=k\}\cdot\frac{1}{k+1}=\sum_{k=0}^{\infty}\frac{1}{k+1}\cdot\frac{\mathrm{e}^{-1}}{k!}\\&=\sum_{k=0}^{\infty}\frac{\mathrm{e}^{-1}}{(k+1)!}=\sum_{k=0}^{\infty}\frac{x^{k+1}}{(k+1)!}\mathrm{e}^{-1}\Big|_{x=1}\\&=(\mathrm{e}^x-1)\mathrm{e}^{-1}\Big|_{x=1}=1-\frac{1}{\mathrm{e}}.\end{aligned}$$

---

**03.**（填空题）设随机变量 $X,Y$ 相互独立，且 $X\sim N(0,2)$，$Y\sim N(0,3)$，则 $D(X^2+Y^2)=$ \_\_\_\_\_\_.

**答案**：26

**解析**：由于 $X\sim N(0,2)$,因此 $\frac{X}{\sqrt{2}}\sim N(0,1),\frac{X^2}{2}\sim\chi^2(1),D\left(\frac{X^2}{2}\right)=2$.  
同理,$Y\sim N(0,3)$,故 $\frac{Y^2}{3}\sim\chi^2(1),D\left(\frac{Y^2}{3}\right)=2$.  
所以 $D(X^2+Y^2)=D(X^2)+D(Y^2)=4D\left(\frac{X^2}{2}\right)+9D\left(\frac{Y^2}{3}\right)=4\times 2+9\times 2=26$.

---

**04.**（填空题）假设某种试验只有成功与失败两种结果，并且每次试验的成功率都是 $p\,(0<p<1)$. 现进行重复独立试验直至成功与失败的结果都出现为止，已知试验次数 $X$ 的数学期望 $E(X)=3$，则 $p=$ \_\_\_\_\_\_.

**答案**：$\frac{1}{2}$

**解析**：首先求出 $X$ 的概率分布,再用期望定义求解 $p$ 的值. 依题意 $X$ 取值为 $2,3,\cdots$,且  
$$P\{X=n\}=pq^{n-1}+qp^{n-1}(q=1-p),$$  
$$\begin{aligned}E(X)=\sum_{n=2}^{\infty}nP\{X=n\}&=\sum_{n=2}^{\infty}npq^{n-1}+\sum_{n=2}^{\infty}nqp^{n-1}\\&=\sum_{n=1}^{\infty}npq^{n-1}+\sum_{n=1}^{\infty}nqp^{n-1}-p-q=\frac{1}{p}+\frac{1}{q}-1=3,\end{aligned}$$  
解方程 $\frac{1}{p}+\frac{1}{1-p}=4$,得 $p=\frac{1}{2}$.

---

**05.**（填空题）设总体 $X$ 服从分布 $P\{X=k\}=p^k(1-p)^{1-k},k=0,1,0<p<1$. $X_1,X_2,\cdots,X_n$ 是来自总体 $X$ 的简单随机样本，记 $Y_1=\max\limits_{1\leqslant i\leqslant n}\{X_i\}$，$Y_2=\min\limits_{1\leqslant i\leqslant n}\{X_i\}$，$Y_3=Y_1-Y_2$，则 $E(Y_3)=$ \_\_\_\_\_\_.

**答案**：$1-p^n-(1-p)^n$

**解析**：$Y_3$ 的所有可能取值为 $0,1$,则  
$$\begin{aligned}P\{Y_3=0\}&=P\{Y_1=Y_2\}=P(Y_1=1,Y_2=1)+P(Y_1=0,Y_2=0)\\&=P\{X_1=1,X_2=1,\cdots,X_n=1\}+P\{X_1=0,X_2=0,\cdots,X_n=0\}\\&=p^n+(1-p)^n,\end{aligned}$$  
于是 $$Y_3\sim\begin{pmatrix}0&1\\p^n+(1-p)^n&1-p^n-(1-p)^n\end{pmatrix},$$  
故 $E(Y_3)=1-p^n-(1-p)^n$.

---

**06.**（填空题）在区间 $[0,1]$ 上任取一点，将其分为两个区间，留下其中任一区间记其长度为 $X$，再从留下的区间上任取一点，将其分为两个区间，并取其中任一区间，记其长度为 $Y$，则 $E(Y)=$ \_\_\_\_\_\_.

**答案**：$\frac{1}{4}$

**解析**：方法一 由题设可知,$f_X(x)=\begin{cases}1,&0<x<1,\\0,&其他,\end{cases}$且当 $0<x<1$ 时,  
$$f_{Y|X}(y\,|\,x)=\begin{cases}\frac{1}{x},&0<y<x,\\0,&其他,\end{cases}$$  
所以 $(X,Y)$ 的概率密度为 $f(x,y)=f_X(x)f_{Y|X}(y\,|\,x)=\begin{cases}\frac{1}{x},&0<y<x<1,\\0,&其他,\end{cases}$故  
$$E(Y)=\int_{-\infty}^{+\infty}\mathrm{d}x\int_{-\infty}^{+\infty}y\cdot f(x,y)\mathrm{d}y=\int_0^1\mathrm{d}x\int_0^x\frac{y}{x}\mathrm{d}y=\frac{1}{4}.$$  
方法二 由题意得 $X\sim U(0,1)$,故 $E(X)=\frac{1}{2}$.  
在 $X=x$ 的条件下,$Y\sim U(0,x)$,故 $E(Y\,|\,X=x)=\frac{x}{2}$,因此  
$$E(Y)=E[E(Y\,|\,X)]=E\left(\frac{X}{2}\right)=\frac{1}{2}E(X)=\frac{1}{4}.$$

---

**07.**（选择题）设总体 $(X,Y)$ 服从 $N(0,0;1,2;1)$，$(X_1,Y_1),(X_2,Y_2)$ 是来自总体 $(X,Y)$ 的简单随机样本，$\overline{X}=\frac{X_1+X_2}{2},\overline{Y}=\frac{Y_1+Y_2}{2}$，则 $E[(\overline{X}-\overline{Y})^2]=(\quad)$.

(A) $\frac{3}{2}$  
(B) $\frac{3}{2}-\sqrt{2}$  
(C) $\frac{3}{2}-\frac{\sqrt{2}}{2}$  
(D) $\frac{3}{2}+\frac{\sqrt{2}}{2}$

**答案**：(B)

**解析**：令 $Z_i=X_i-Y_i,i=1,2,\overline{Z}=\frac{Z_1+Z_2}{2}$,且 $Z_1,Z_2$ 独立同分布,则  
$$\overline{X}-\overline{Y}=\frac{X_1+X_2}{2}-\frac{Y_1+Y_2}{2}=\frac{X_1-Y_1}{2}+\frac{X_2-Y_2}{2}=\frac{Z_1+Z_2}{2}=\overline{Z}.$$  
又  
$$\begin{aligned}E(Z_i)&=E(X_i)-E(Y_i)=0,\\D(Z_i)&=D(X_i)+D(Y_i)-2\mathrm{Cov}(X_i,Y_i)\\&=1+2-2\times 1\times 1\times\sqrt{2}=3-2\sqrt{2},\\E(\overline{X}-\overline{Y})&=E(\overline{Z})=0,\end{aligned}$$  
故  
$$D(\overline{X}-\overline{Y})=D(\overline{Z})=\frac{1}{2}D(Z_i)=\frac{3}{2}-\sqrt{2}.$$  
于是,有  
$$E[(\overline{X}-\overline{Y})^2]=[E(\overline{X}-\overline{Y})]^2+D(\overline{X}-\overline{Y})=\frac{3}{2}-\sqrt{2}.$$  
【注】本题的新意在于令 $Z_i=X_i-Y_i$,将二维降至一维,回到常规题.

---

**08.**（填空题）设 $(X,Y)\sim f(x,y)=\frac{1}{2\sqrt{2\pi}}\mathrm{e}^{-\frac{x^{2}+2y^{2}}{4}}$，$-\infty<x,y<+\infty$，$Z=X^2-Y^2$，则 $E(Z)=$ \_\_\_\_\_\_.

**答案**：1

**解析**：由  
$$f(x,y)=\frac{1}{2\pi\cdot\sqrt{2}\cdot 1\cdot\sqrt{1-0^2}}\mathrm{e}^{-\frac{1}{2(1-0^2)}\left[\left(\frac{x-0}{\sqrt{2}}\right)^2-2\cdot 0\cdot\frac{x-0}{\sqrt{2}}\cdot\frac{y-0}{1}+(y-0)^2\right]},$$  
得 $(X,Y)\sim N(0,0;2,1;0)$,其中 $\rho=0$,知 $X,Y$ 独立,且 $X\sim N(0,2),Y\sim N(0,1)$.  
方法一 $E(X^2)=[E(X)]^2+D(X)=2,E(Y^2)=[E(Y)]^2+D(Y)=1$,于是  
$$E(Z)=E(X^2-Y^2)=E(X^2)-E(Y^2)=2-1=1.$$  
方法二 $\left(\frac{X-0}{\sqrt{2}}\right)^2\sim\chi^2(1),Y^2\sim\chi^2(1)$,且相互独立,故  
$$\frac{X^2}{2}+Y^2=\frac{X^2+2Y^2}{2}\sim\chi^2(2),$$  
有 $E\left(\frac{X^2+2Y^2}{2}\right)=2$,得 $E(X^2+2Y^2)=4$. 于是  
$$\begin{aligned}E(Z)&=E(X^2-Y^2)=E(X^2+2Y^2-3Y^2)=4-3E(Y^2)\\&=4-3\{D(Y)+[E(Y)]^2\}\\&=4-3=1.\end{aligned}$$  
【注】此题若用积分计算 $F_Z(z)=\iint\limits_{x^2-y^2\leqslant z}\frac{1}{2\sqrt{2\pi}}\mathrm{e}^{-\frac{x^2+3y^2}{4}}\mathrm{d}\sigma$,再求 $f_Z(z)$,从而得出 $E(Z)$,较为烦琐.

---

**09.**（填空题）已知 $(X,Y)$ 服从 $N(0,0;\sigma^2,\sigma^2;0)$，$\sigma>0$，若 $D(\,|X-Y|\,)=1-\frac{2}{\pi}$，则 $\sigma=$ \_\_\_\_\_\_.

**答案**：$\frac{\sqrt{2}}{2}$

**解析**：令 $Z=X-Y$,由 $\rho_{XY}=0$ 知,$X$ 与 $Y$ 相互独立,且 $X\sim N(0,\sigma^2),Y\sim N(0,\sigma^2)$,于是 $Z\sim N(0,2\sigma^2)$,则  
$$\begin{aligned}E(\mid Z\mid)&=\int_{-\infty}^{+\infty}\mid z\mid\frac{1}{\sqrt{2\pi}\sqrt{2}\sigma}\mathrm{e}^{-\frac{z^2}{2\cdot 2\sigma^2}}\mathrm{d}z\\&=\frac{-2\sigma^2}{\sqrt{\pi}}\int_0^{+\infty}\mathrm{e}^{\frac{z^2}{4\sigma^2}}\mathrm{d}\left(-\frac{z^2}{4\sigma^2}\right)\\&=\frac{-2\sigma}{\sqrt{\pi}}\mathrm{e}^{\frac{z^2}{4\sigma^2}}\Big|_0^{+\infty}=\frac{2\sigma}{\sqrt{\pi}},\end{aligned}$$  
$$E(Z^2)=[E(Z)]^2+D(Z)=0+2\sigma^2=2\sigma^2.$$  
于是  
$$\begin{aligned}D(\mid X-Y\mid)=D(\mid Z\mid)&=E(\mid Z\mid^2)-[E(\mid Z\mid)]^2\\&=2\sigma^2-\frac{4}{\pi}\sigma^2=\left(2-\frac{4}{\pi}\right)\sigma^2=1-\frac{2}{\pi},\end{aligned}$$  
故 $\sigma=\frac{\sqrt{2}}{2}$.

---

**10.**（解答题）设随机变量 $X$ 和 $Y$ 相互独立，已知 $X$ 服从二项分布 $B\left(1,\frac{1}{2}\right)$，$Y$ 服从泊松分布 $P\left(\frac{1}{2}\right)$，记 $Z=X+Y$. 求：
(1) $Z$ 的分布律；
(2) $E(Z),D(Z)$.

**解析**：(1) $X\sim B\left(1,\frac{1}{2}\right)$,即  
$$\begin{array}{c|cc}X&0&1\\\hline P&\frac{1}{2}&\frac{1}{2}\end{array}$$  
$Y\sim P\left(\frac{1}{2}\right)$,即  
$$P\{Y=k\}=\frac{\left(\frac{1}{2}\right)^k}{k!}\mathrm{e}^{-\frac{1}{2}},k=0,1,2,\cdots.$$  
又 $Z=X+Y$,取值必为 $0,1,2,\cdots$,则有  
$$\begin{aligned}P\{Z=k\}=P\{X+Y=k\}&=P\{X=0,Y=k\}+P\{X=1,Y=k-1\}\\&=P\{X=0\}P\{Y=k\}+P\{X=1\}P\{Y=k-1\}\\&=\frac{1}{2}P\{Y=k\}+\frac{1}{2}P\{Y=k-1\}.\end{aligned}$$  
当 $k=0$ 时,$P\{Z=0\}=\frac{1}{2}P\{Y=0\}=\frac{1}{2}\mathrm{e}^{-\frac{1}{2}}$;  
当 $k=1,2,\cdots$ 时,  
$$\begin{aligned}P\{Z=k\}&=\frac{1}{2}P\{Y=k\}+\frac{1}{2}P\{Y=k-1\}\\&=\frac{1}{2}\cdot\frac{\left(\frac{1}{2}\right)^k}{k!}\mathrm{e}^{-\frac{1}{2}}+\frac{1}{2}\cdot\frac{\left(\frac{1}{2}\right)^{k-1}}{(k-1)!}\mathrm{e}^{-\frac{1}{2}}\\&=\frac{2k+1}{2}\cdot\frac{\left(\frac{1}{2}\right)^k}{k!}\mathrm{e}^{-\frac{1}{2}}.\end{aligned}$$  
(2) $$E(Z)=E(X+Y)=E(X)+E(Y)=\frac{1}{2}+\frac{1}{2}=1.$$ $$D(Z)=D(X+Y)=D(X)+D(Y)=\frac{1}{4}+\frac{1}{2}=\frac{3}{4}.$$

---

**11.**（解答题）设随机变量 $X\sim B\left(1,\frac{1}{4}\right)$，随机变量 $Y\sim B\left(1,\frac{1}{6}\right)$，且 $\mathrm{Cov}(X,Y)=\frac{1}{24}$. 求：
(1) 二维随机变量 $(X,Y)$ 的概率分布；
(2) $X$ 和 $Y$ 的相关系数 $\rho_{XY}$；
(3) $P\{XY=0\}$ 的值.

**解析**：【分析】$X\sim B\left(1,\frac{1}{4}\right)$,即 $\begin{array}{c|cc}X&0&1\\\hline P&\frac{3}{4}&\frac{1}{4}\end{array}$;$Y\sim B\left(1,\frac{1}{6}\right)$,即 $\begin{array}{c|cc}Y&0&1\\\hline P&\frac{5}{6}&\frac{1}{6}\end{array}$.  
已知 $\mathrm{Cov}(X,Y)$,由 $\mathrm{Cov}(X,Y)=E(XY)-E(X)\cdot E(Y)$,就可以求出 $E(XY)$,而 $XY$ 的取值也一定为 $0,1,E(XY)=1\cdot P\{XY=1\}+0\cdot P\{XY=0\}=P\{XY=1\}$,从而得出 $(X,Y)$ 的概率分布,其余值就不难算出.  
【解析】(1) $X\sim B\left(1,\frac{1}{4}\right)$,所以 $E(X)=\frac{1}{4}$;$Y\sim B\left(1,\frac{1}{6}\right)$,所以 $E(Y)=\frac{1}{6}$.  
$$E(XY)=\mathrm{Cov}(X,Y)+E(X)\cdot E(Y)=\frac{1}{24}+\frac{1}{4}\cdot\frac{1}{6}=\frac{1}{12},$$  
$$E(XY)=1\cdot P\{XY=1\}+0\cdot P\{XY=0\}=P\{XY=1\}=\frac{1}{12},$$  
由此得到 $\begin{array}{c|cc|c}X\backslash Y&0&1&p_{i\cdot}\\\hline 0&&&\\1&&\frac{1}{12}&\frac{1}{4}\\\hline p_{\cdot j}&&\frac{1}{6}&1\end{array}$,进一步就有 $\begin{array}{c|cc|c}X\backslash Y&0&1&p_{i\cdot}\\\hline 0&\frac{2}{3}&\frac{1}{12}&\frac{3}{4}\\1&\frac{1}{6}&\frac{1}{12}&\frac{1}{4}\\\hline p_{\cdot j}&\frac{5}{6}&\frac{1}{6}&1\end{array}$.  
(2) 由于 $X\sim B\left(1,\frac{1}{4}\right)$,因此 $D(X)=npq=\frac{1}{4}\times\frac{3}{4}=\frac{3}{16}$,同理 $D(Y)=\frac{1}{6}\times\frac{5}{6}=\frac{5}{36}$,  
$$\rho_{XY}=\frac{\mathrm{Cov}(X,Y)}{\sqrt{D(X)}\cdot\sqrt{D(Y)}}=\frac{\frac{1}{24}}{\frac{\sqrt{15}}{24}}=\frac{1}{\sqrt{15}}.$$  
(3) 因为 $XY$ 取值只有 $0$ 和 $1$,所以 $P\{XY=0\}=1-P\{XY=1\}=1-\frac{1}{12}=\frac{11}{12}$.

---

**12.**（解答题）某人在超市里买了 10 节甲厂生产的电池，又买了 5 节乙厂生产的电池. 这两种电池的寿命（以小时计）分别服从参数为 $\frac{1}{20}$ 和 $\frac{1}{40}$ 的指数分布. 他任取一节电池装在相机里. 求：
(1) 此电池寿命 $X$ 的概率密度；
(2) $E(X)$；
(3) 若用了 40 小时电池仍有电，还可以再用 20 小时以上的概率.

**解析**：(1) 令事件 $A=\{$取到甲厂生产的电池$\}$. 设 $X$ 的分布函数为 $F(x)$,对 $x\geqslant 0$,由全概率公式得  
$$\begin{aligned}F(x)=P\{X\leqslant x\}&=P(A)P\{X\leqslant x\,|\,A\}+P(\overline{A})P\{X\leqslant x\,|\,\overline{A}\}\\&=\frac{2}{3}\left(1-\mathrm{e}^{-\frac{x}{20}}\right)+\frac{1}{3}\left(1-\mathrm{e}^{-\frac{x}{40}}\right),\end{aligned}$$  
所以  
$$f(x)=F'(x)=\begin{cases}\frac{1}{30}\mathrm{e}^{-\frac{x}{20}}+\frac{1}{120}\mathrm{e}^{-\frac{x}{40}},&x>0,\\0,&其他.\end{cases}$$  
(2) $$E(X)=\int_{-\infty}^{+\infty}xf(x)\mathrm{d}x=\int_0^{+\infty}\frac{1}{30}x\mathrm{e}^{-\frac{x}{20}}\mathrm{d}x+\int_0^{+\infty}\frac{1}{120}x\mathrm{e}^{-\frac{x}{40}}\mathrm{d}x=\frac{80}{3}.$$  
(3) 若用了40小时电池仍然有电,还可以再用20小时以上的概率为  
$$\begin{aligned}P\{X>40+20\,|\,X>40\}&=\frac{P\{X>60,X>40\}}{P\{X>40\}}=\frac{P\{X>60\}}{P\{X>40\}}\\&=\frac{\frac{2}{3}\mathrm{e}^{-3}+\frac{1}{3}\mathrm{e}^{-\frac{3}{2}}}{\frac{2}{3}\mathrm{e}^{-2}+\frac{1}{3}\mathrm{e}^{-1}}=\frac{2\mathrm{e}^{-3}+\mathrm{e}^{-\frac{3}{2}}}{2\mathrm{e}^{-2}+\mathrm{e}^{-1}}.\end{aligned}$$  
【注】若某连续型随机变量的分布函数 $F(x)$ 连续,且除有限个点外,导函数 $F'(x)$ 存在且连续,则令概率密度  
$$f(x)=\begin{cases}F'(x),&F'(x)\text{存在的点},\\0,&F'(x)\text{不存在的点},\end{cases}$$  
则 $F(x)=\int_{-\infty}^{x}f(t)\mathrm{d}t$.

---

**13.**（填空题）已知两只灯泡的寿命独立同分布于期望为 2 的指数分布. 第一只灯泡先亮，若 1 小时内第一只灯泡坏掉，则在第 1 小时时第二只灯泡才亮；若 1 小时内第一只灯泡未坏掉，则在第一只灯泡坏掉时，立即点亮第二只灯泡. 令 $T$ 为从点亮第一只灯泡直到第二只灯泡坏掉的时间，则 $E(T)=$ \_\_\_\_\_\_.

**答案**：$3+2\mathrm{e}^{-\frac{1}{2}}$

**解析**：方法一 令 $T_i=\{$第\\,i\\,只灯泡的寿命$\},i=1,2$,则  
$$E(T)=P\{T_1<1\}[1+E(T_2)]+P\{T_1\geqslant 1\}[E(T_1\,|\,T_1\geqslant 1)+E(T_2)],$$  
其中 $E(T_1)=E(T_2)=2$,由指数分布的无记忆性,可得  
$$E(T_1\,|\,T_1\geqslant 1)=1+E(T_1)=1+2=3,\qquad(*)$$  
$$P\{T_1<1\}=1-\mathrm{e}^{-\frac{1}{2}},P\{T_1\geqslant 1\}=\mathrm{e}^{-\frac{1}{2}}.$$  
因此,$E(T)=(1-\mathrm{e}^{-\frac{1}{2}})\cdot 3+\mathrm{e}^{-\frac{1}{2}}(3+2)=3+2\mathrm{e}^{-\frac{1}{2}}$.  
方法二 依题意,$T=\begin{cases}1+T_2,&T_1<1,\\T_1+T_2,&T_1\geqslant 1.\end{cases}$于是  
$$\begin{aligned}F_T(t)=P\{T\leqslant t\}&=P\{1+T_2\leqslant t,T_1<1\}+P\{T_1+T_2\leqslant t,T_1\geqslant 1\}\\&=P\{T_1<1\}\cdot P\{T_2\leqslant t-1\}+P\{T_1+T_2\leqslant t,T_1\geqslant 1\}.\end{aligned}$$  
在 $t>1$ 时,$F_T(t)=(1-\mathrm{e}^{-\frac{1}{2}})\cdot\left[1-\mathrm{e}^{-\frac{1}{2}(t-1)}\right]+\int_1^{t}\mathrm{d}x\int_0^{t-x}\frac{1}{2}\mathrm{e}^{-\frac{1}{2}x}\cdot\frac{1}{2}\mathrm{e}^{-\frac{1}{2}y}\mathrm{d}y\\=(1-\mathrm{e}^{-\frac{1}{2}})\cdot\left[1-\mathrm{e}^{-\frac{1}{2}(t-1)}\right]+\int_1^{t}\frac{1}{2}\mathrm{e}^{-\frac{1}{2}x}\cdot\left[1-\mathrm{e}^{-\frac{1}{2}(t-x)}\right]\mathrm{d}x\\=(1-\mathrm{e}^{-\frac{1}{2}})\cdot\left[1-\mathrm{e}^{-\frac{1}{2}(t-1)}\right]+\int_1^{t}\frac{1}{2}\left(\mathrm{e}^{-\frac{1}{2}x}-\mathrm{e}^{-\frac{1}{2}t}\right)\mathrm{d}x\\=1-\mathrm{e}^{-\frac{1}{2}(t-1)}+\frac{1}{2}\mathrm{e}^{-\frac{1}{2}t}-\frac{1}{2}t\mathrm{e}^{-\frac{1}{2}t}.$  
故 $T$ 的概率密度为  
$$f_{T}(t)=\begin{cases}\dfrac{1}{2}\mathrm{e}^{-\frac{1}{2}(t-1)}-\dfrac{3}{4}\mathrm{e}^{-\frac{1}{2}t}+\dfrac{1}{4}t\mathrm{e}^{-\frac{1}{2}t}, & t>1,\\ 0, & \text{其他},\end{cases}$$  
所以  
$$\begin{aligned}E(T)&=\int_{-\infty}^{+\infty}tf_{T}(t)\mathrm{d}t=\int_{1}^{+\infty}t\Big[\dfrac{1}{2}\mathrm{e}^{-\frac{1}{2}(t-1)}-\dfrac{3}{4}\mathrm{e}^{-\frac{1}{2}t}+\dfrac{1}{4}t\mathrm{e}^{-\frac{1}{2}t}\Big]\mathrm{d}t\\&=\int_{1}^{+\infty}t\cdot\dfrac{1}{2}\mathrm{e}^{-\frac{1}{2}(t-1)}\mathrm{d}t-\dfrac{3}{4}\int_{1}^{+\infty}t\mathrm{e}^{-\frac{1}{2}t}\mathrm{d}t+\dfrac{1}{4}\int_{1}^{+\infty}t^{2}\mathrm{e}^{-\frac{1}{2}t}\mathrm{d}t\\&=\int_{0}^{+\infty}(u+1)\cdot\dfrac{1}{2}\mathrm{e}^{-\frac{1}{2}u}\mathrm{d}u-\dfrac{3}{4}\int_{1}^{+\infty}t\mathrm{e}^{-\frac{1}{2}t}\mathrm{d}t-\dfrac{1}{2}\int_{1}^{+\infty}t^{2}\mathrm{d}(\mathrm{e}^{-\frac{1}{2}t})\\&=3+\dfrac{1}{2}\mathrm{e}^{-\frac{1}{2}}+\dfrac{1}{4}\int_{1}^{+\infty}t^{2}\mathrm{e}^{-\frac{1}{2}t}\mathrm{d}t=3+2\mathrm{e}^{-\frac{1}{2}}.\end{aligned}$$  
【注】（\*）式代表在已经使用了1个小时后，灯泡没有坏，则它的寿命分布 $T_1$ 从1小时后重新计算期望.

---

**14.**（解答题）设随机变量 $X$ 的概率密度为 $f_X(x)=\begin{cases}2x, & 0<x<1,\\ 0, & \text{其他},\end{cases}$ 在给定 $X=x\,(0<x<1)$ 的条件下，随机变量 $Y$ 在 $(-x,x)$ 上服从均匀分布.
(1) 求 $P\left\{\frac{1}{2}<X<\frac{3}{2}\,\middle|\,Y=E(Y)\right\}$；
(2) 判断 $X$ 与 $Y$ 的独立性、相关性，并给出理由；
(3) 令随机变量 $Z=X-Y$，求 $f_Z(z)$.

**解析**：（1）由题意得，当 $0<x<1$ 时，$f_{Y|X}(y\mid x)=\begin{cases}\dfrac{1}{2x}, & -x<y<x,\\ 0, & \text{其他},\end{cases}$ 则  
$$f(x,y)=f_{X}(x)f_{Y|X}(y\mid x)=\begin{cases}1, & 0<x<1,-x<y<x,\\ 0, & \text{其他},\end{cases}$$  
$$E(Y)=\int_{-\infty}^{+\infty}\int_{-\infty}^{+\infty}yf(x,y)\mathrm{d}x\mathrm{d}y=\int_{0}^{1}\mathrm{d}x\int_{-x}^{x}y\,\mathrm{d}y=0.$$  
$$f_{Y}(y)=\int_{-\infty}^{+\infty}f(x,y)\mathrm{d}x=\begin{cases}1-|y|, & -1<y<1,\\ 0, & \text{其他}.\end{cases}$$  
在 $Y=y(-1<y<1)$ 的条件下，$X$ 的条件概率密度为  
$$f_{X|Y}(x\mid y)=\dfrac{f(x,y)}{f_{Y}(y)}=\begin{cases}\dfrac{1}{1-|y|}, & |y|<x<1,\\ 0, & \text{其他}.\end{cases}$$  
所以 $P\Big\{\dfrac{1}{2}<X<\dfrac{3}{2}\Big|Y=0\Big\}=\displaystyle\int_{\frac{1}{2}}^{\frac{3}{2}}f_{X|Y}(x\mid y=0)\mathrm{d}x=\int_{\frac{1}{2}}^{1}1\mathrm{d}x=\dfrac{1}{2}$.  
（2）因为 $f(x,y)\neq f_{X}(x)f_{Y}(y)$，所以 $X$ 与 $Y$ 不独立.  
由 $E(XY)=\displaystyle\int_{-\infty}^{+\infty}\int_{-\infty}^{+\infty}xyf(x,y)\mathrm{d}x\mathrm{d}y=\int_{0}^{1}x\mathrm{d}x\int_{-x}^{x}y\,\mathrm{d}y=0$，$E(Y)=0$，得  
$$\mathrm{Cov}(X,Y)=E(XY)-E(X)E(Y)=0,$$  
故 $X$ 与 $Y$ 不相关.  
（3）因 $Z=X-Y$，则当 $z\leqslant 0$ 时，$f_{Z}(z)=0$；当 $0<z<2$ 时，  
$$f_{Z}(z)=\int_{-\infty}^{+\infty}f(x,x-z)\mathrm{d}x=\int_{\frac{z}{2}}^{1}1\mathrm{d}x=1-\dfrac{z}{2};$$  
当 $z\geqslant 2$ 时，$f_{Z}(z)=0$.  
综上得  
$$f_{Z}(z)=\begin{cases}1-\dfrac{z}{2}, & 0<z<2,\\ 0, & \text{其他}.\end{cases}$$

---

**15.**（选择题）独立重复抛掷一枚均匀硬币两次，记 $X_i=\begin{cases}1, & \text{出现正面},\\ 0, & \text{出现反面},\end{cases}i=1,2$，则 $X_1+X_2$ 与 $X_1-X_2$（　　）.

(A) 独立，不相关  
(B) 不独立，不相关  
(C) 独立，相关  
(D) 不独立，相关

**答案**：(B)

**解析**：由题设知，$X_{1}\sim\begin{pmatrix}1 & 0\\ \dfrac{1}{2} & \dfrac{1}{2}\end{pmatrix}$，$X_{2}\sim\begin{pmatrix}1 & 0\\ \dfrac{1}{2} & \dfrac{1}{2}\end{pmatrix}$，且 $X_{1}$ 与 $X_{2}$ 相互独立，有  
$$E(X_{1})=E(X_{2})=\dfrac{1}{2},D(X_{1})=D(X_{2})=\dfrac{1}{4},$$  
$$\mathrm{Cov}(X_{1}+X_{2},X_{1}-X_{2})=D(X_{1})-D(X_{2})=0,$$  
故 $X_{1}+X_{2}$ 与 $X_{1}-X_{2}$ 不相关. 又因为  
$$P\{X_{1}+X_{2}=2,X_{1}-X_{2}=0\}=P\{X_{1}=X_{2}=1\}=\dfrac{1}{4},$$  
$$P\{X_{1}+X_{2}=2\}=P\{X_{1}=X_{2}=1\}=\dfrac{1}{4},$$  
$$P\{X_{1}-X_{2}=0\}=P\{X_{1}=X_{2}\}=P\{X_{1}=0\}P\{X_{2}=0\}+P\{X_{1}=1\}P\{X_{2}=1\}=\dfrac{1}{4}+\dfrac{1}{4}=\dfrac{1}{2},$$  
$$P\{X_{1}+X_{2}=2,X_{1}-X_{2}=0\}\neq P\{X_{1}+X_{2}=2\}P\{X_{1}-X_{2}=0\},$$  
所以 $X_{1}+X_{2}$ 与 $X_{1}-X_{2}$ 不独立.

---

**16.**（选择题）设随机变量 $X$ 和 $Y$ 在椭圆 $\frac{x^2}{a^2}+\frac{y^2}{b^2}\leqslant 1\,(a>0,b>0)$ 上服从均匀分布，则（　　）.

(A) $X$ 在区间 $[-a,a]$ 上均匀分布  
(B) $X$ 和 $Y$ 必不相关  
(C) $Y$ 在区间 $[-b,b]$ 上均匀分布  
(D) $X$ 和 $Y$ 相互独立

**答案**：(B)

**解析**：该题宜用直选法，亦可用排除法，但是后者运算量较大. 记区域  
$$G=\Big\{(x,y)\Big|\dfrac{x^{2}}{a^{2}}+\dfrac{y^{2}}{b^{2}}\leqslant 1\Big\},$$  
则 $X$ 和 $Y$ 的联合概率密度为  
$$f(x,y)=\begin{cases}\dfrac{1}{\pi ab}, & (x,y)\in G,\\ 0, & (x,y)\notin G.\end{cases}$$  
方法一　直选法. 对于选项(B)，$X$ 和 $Y$ 的协方差为  
$$\begin{aligned}\mathrm{Cov}(X,Y)&=\int_{-\infty}^{+\infty}\int_{-\infty}^{+\infty}xyf(x,y)\mathrm{d}x\mathrm{d}y-\int_{-\infty}^{+\infty}\int_{-\infty}^{+\infty}xf(x,y)\mathrm{d}x\mathrm{d}y\cdot\int_{-\infty}^{+\infty}\int_{-\infty}^{+\infty}yf(x,y)\mathrm{d}x\mathrm{d}y\\&=\dfrac{1}{\pi ab}\int_{-a}^{a}x\,\mathrm{d}x\int_{-\frac{b}{a}\sqrt{a^{2}-x^{2}}}^{\frac{b}{a}\sqrt{a^{2}-x^{2}}}y\,\mathrm{d}y-\dfrac{1}{(\pi ab)^{2}}\int_{-a}^{a}x\,\mathrm{d}x\int_{-\frac{b}{a}\sqrt{a^{2}-x^{2}}}^{\frac{b}{a}\sqrt{a^{2}-x^{2}}}\mathrm{d}y\cdot\int_{-a}^{a}\mathrm{d}x\int_{-\frac{b}{a}\sqrt{a^{2}-x^{2}}}^{\frac{b}{a}\sqrt{a^{2}-x^{2}}}y\,\mathrm{d}y\\&=0,\end{aligned}$$  
因此 $X$ 和 $Y$ 不相关. 于是，(B) 是正确选项.  
方法二　排除法. 现在说明(A)，(C)和(D)都是错误选项. 经计算，可见 $X$ 和 $Y$ 的边缘概率密度分别为  
$$f_{X}(x)=\begin{cases}\dfrac{2}{\pi a^{2}}\sqrt{a^{2}-x^{2}}, & |x|\leqslant a,\\ 0, & |x|>a,\end{cases}$$  
$$f_{Y}(y)=\begin{cases}\dfrac{2}{\pi b^{2}}\sqrt{b^{2}-y^{2}}, & |y|\leqslant b,\\ 0, & |y|>b.\end{cases}$$  
由 $f(x,y)\neq f_{X}(x)f_{Y}(y)$，可见随机变量 $X$ 和 $Y$ 不相互独立，而且它们的概率分布都不是均匀分布. 因此选项(A)，(C)和(D)都不成立，从而只有(B)是正确选项.  
【注】作为选择题，解该题要靠直观判断，应尽量回避计算.

---

**17.**（选择题）设连续型随机变量 $X$ 与 $Y$ 独立同分布，且其分布函数 $F(x)$ 为严格单调增加函数，若 $E(X)$ 存在，且 $E(\,|X-Y|\,)=1$，则 $X$ 与 $F(X)$ 的协方差为（　　）.

(A) $0$  
(B) $\frac{1}{4}$  
(C) $\frac{1}{2}$  
(D) $1$

**答案**：(B)

**解析**：由题意，知 $F(X)\sim U(0,1)$，则 $E[F(X)]=\dfrac{1}{2}$，且  
$$\begin{aligned}E(|X-Y|)&=E\big(\max\{X,Y\}\big)-E\big(\min\{X,Y\}\big)\\&=\int_{-\infty}^{+\infty}u\cdot 2F(u)f(u)\mathrm{d}u-\int_{-\infty}^{+\infty}v\cdot 2[1-F(v)]f(v)\,\mathrm{d}v\\&=4\int_{-\infty}^{+\infty}xF(x)f(x)\mathrm{d}x-2\int_{-\infty}^{+\infty}xf(x)\mathrm{d}x\\&=4\Big\{E\big[XF(X)\big]-E(X)E\big[F(X)\big]\Big\}\\&=4\mathrm{Cov}\big[X,F(X)\big]=1,\end{aligned}$$  
故 $\mathrm{Cov}\big[X,F(X)\big]=\dfrac{1}{4}$.

---

**18.**（选择题）设随机变量 $X,Y$ 独立同分布于参数为 1 的指数分布，令 $Z=\max\{X,Y\}$，$W=\min\{X,Y\}$，则 $Z$ 与 $W$ 的相关系数为（　　）.

(A) $\frac{\sqrt{2}}{2}$  
(B) $\frac{\sqrt{3}}{3}$  
(C) $\frac{\sqrt{5}}{5}$  
(D) $1$

**答案**：(C)

**解析**：由题设可知，$Z$ 的概率密度为  
$$f_{Z}(z)=2F_{X}(z)f_{X}(z)=\begin{cases}2(1-\mathrm{e}^{-z})\mathrm{e}^{-z}, & z>0,\\ 0, & \text{其他},\end{cases}$$  
故  
$$E(Z)=\int_{0}^{+\infty}z\cdot 2(1-\mathrm{e}^{-z})\mathrm{e}^{-z}\mathrm{d}z=\dfrac{3}{2},$$  
$$E(Z^{2})=\int_{0}^{+\infty}z^{2}\cdot 2(1-\mathrm{e}^{-z})\mathrm{e}^{-z}\mathrm{d}z=\dfrac{7}{2},$$  
因此 $D(Z)=E(Z^{2})-\big[E(Z)\big]^{2}=\dfrac{5}{4}$.  
$W$ 的概率密度为  
$$f_{W}(w)=2[1-F_{X}(w)]f_{X}(w)=\begin{cases}2\mathrm{e}^{-2w}, & w>0,\\ 0, & \text{其他},\end{cases}$$  
故 $W\sim E(2)$，则 $D(W)=\dfrac{1}{4}$.  
又 $Z+W=X+Y$，且 $X$ 与 $Y$ 相互独立，于是  
$$D(Z)+D(W)+2\mathrm{Cov}(Z,W)=D(X)+D(Y),$$  
代入可得 $\mathrm{Cov}(Z,W)=\dfrac{1}{4}$，进而可得 $\rho_{ZW}=\dfrac{\mathrm{Cov}(Z,W)}{\sqrt{D(Z)}\cdot\sqrt{D(W)}}=\dfrac{\sqrt{5}}{5}$.

---

**19.**（填空题）设总体 $X$ 的概率分布如下：$$X\sim\begin{pmatrix}-1 & 0 & 1\\ \frac{1}{4} & \frac{1}{2} & \frac{1}{4}\end{pmatrix}.$$ 从总体中抽取 $n$ 个简单随机样本，$N_1$ 表示 $n$ 个样本中取到 $-1$ 的个数，$N_2$ 表示 $n$ 个样本中取到 $0$ 的个数，$N_3$ 表示 $n$ 个样本中取到 $1$ 的个数，则 $N_1$ 与 $N_2$ 的相关系数为 \_\_\_\_\_\_.

**答案**：$-\dfrac{\sqrt{3}}{3}$

**解析**：由题意可知 $N_{1}\sim B\Big(n,\dfrac{1}{4}\Big),N_{2}\sim B\Big(n,\dfrac{1}{2}\Big),N_{3}\sim B\Big(n,\dfrac{1}{4}\Big)$.  
由 $N_{1}+N_{2}+N_{3}=n$，即 $N_{1}+N_{2}=n-N_{3}$，可知 $N_{1}+N_{2}\sim B\Big(n,\dfrac{3}{4}\Big)$，故  
$D(N_{1})=n\times\dfrac{1}{4}\times\dfrac{3}{4}=\dfrac{3n}{16},D(N_{2})=n\times\dfrac{1}{2}\times\dfrac{1}{2}=\dfrac{n}{4},D(N_{1}+N_{2})=n\times\dfrac{3}{4}\times\dfrac{1}{4}=\dfrac{3n}{16}$.  
又 $D(N_{1}+N_{2})=D(N_{1})+D(N_{2})+2\mathrm{Cov}(N_{1},N_{2})$，故 $\mathrm{Cov}(N_{1},N_{2})=-\dfrac{n}{8}$，所以 $N_{1}$ 与 $N_{2}$ 的相关系数  
$$\rho_{N_{1}N_{2}}=\dfrac{\mathrm{Cov}(N_{1},N_{2})}{\sqrt{D(N_{1})}\cdot\sqrt{D(N_{2})}}=\dfrac{-\dfrac{n}{8}}{\sqrt{\dfrac{3n}{16}}\cdot\sqrt{\dfrac{n}{4}}}=-\dfrac{\sqrt{3}}{3}.$$

---

**20.**（选择题）设总体 $X$ 服从参数为 $\lambda\,(\lambda>0)$ 的泊松分布，$X_1,X_2,\cdots,X_n$ 为来自总体 $X$ 的简单随机样本，且对任意的正数 $\varepsilon$，有 $\lim\limits_{n\to\infty}P\left\{\left|\frac{1}{n}\sum\limits_{i=1}^{n}X_i^2-2\right|<\varepsilon\right\}=1$，则 $D[\,|X-D(X)|\,]=(\quad)$.

(A) $1-\frac{2}{\mathrm{e}}$  
(B) $1+\frac{2}{\mathrm{e}}$  
(C) $1-\frac{4}{\mathrm{e}^2}$  
(D) $1+\frac{4}{\mathrm{e}^2}$

**答案**：(C)

**解析**：由题设可知，$E(X)=D(X)=\lambda,E(X^{2})=2$.  
由 $E(X^{2})=D(X)+\big[E(X)\big]^{2}=\lambda+\lambda^{2}=2$，解得 $\lambda=1$（$\lambda=-2$ 舍去）.  
因此有  
$$E\big[|X-D(X)|\big]=E\big(|X-1|\big)=E(X-1)+2\cdot\mathrm{e}^{-1}=\dfrac{2}{\mathrm{e}},$$  
所以  
$$\begin{aligned}D\big[|X-D(X)|\big]&=D\big(|X-1|\big)=E\big[(X-1)^{2}\big]-\big[E\big(|X-1|\big)\big]^{2}\\&=E(X^{2}-2X+1)-\dfrac{4}{\mathrm{e}^{2}}\\&=E(X^{2})-2E(X)+1-\dfrac{4}{\mathrm{e}^{2}}\\&=1-\dfrac{4}{\mathrm{e}^{2}}.\end{aligned}$$

---

**21.**（解答题）已知随机变量 $X$ 在区间 $(0,1)$ 上服从均匀分布，在 $X=x\,(0<x<1)$ 的条件下，随机变量 $Y$ 在区间 $(0,x)$ 上服从均匀分布. 求：
(1) $Y$ 的概率密度 $f_Y(y)$；
(2) $X$ 与 $Y$ 的相关系数 $\rho_{XY}$.

**解析**：（1）由题设可知，  
$$f_{X}(x)=\begin{cases}1, & 0<x<1,\\ 0, & \text{其他},\end{cases}$$  
当 $0<x<1$ 时，  
$$f_{Y|X}(y\mid x)=\begin{cases}\dfrac{1}{x}, & 0<y<x,\\ 0, & \text{其他},\end{cases}$$  
所以 $(X,Y)$ 的概率密度为  
$$f(x,y)=f_{X}(x)f_{Y|X}(y\mid x)=\begin{cases}\dfrac{1}{x}, & 0<y<x<1,\\ 0, & \text{其他},\end{cases}$$  
$Y$ 的概率密度为  
$$f_{Y}(y)=\int_{-\infty}^{+\infty}f(x,y)\mathrm{d}x=\begin{cases}-\ln y, & 0<y<1,\\ 0, & \text{其他}.\end{cases}$$  
（2）方法一　用积分方法计算.  
由题意知，$E(X)=\dfrac{1}{2},D(X)=\dfrac{1}{12}$.  
由（1）可得，  
$$E(XY)=\int_{-\infty}^{+\infty}\int_{-\infty}^{+\infty}xy\cdot f(x,y)\mathrm{d}x\mathrm{d}y=\int_{0}^{1}\mathrm{d}x\int_{0}^{x}y\,\mathrm{d}y=\dfrac{1}{6},$$  
$$E(Y)=\int_{-\infty}^{+\infty}\int_{-\infty}^{+\infty}y\cdot f(x,y)\mathrm{d}x\mathrm{d}y=\int_{0}^{1}\dfrac{1}{x}\mathrm{d}x\int_{0}^{x}y\,\mathrm{d}y=\dfrac{1}{4},$$  
$$E(Y^{2})=\int_{-\infty}^{+\infty}\int_{-\infty}^{+\infty}y^{2}\cdot f(x,y)\mathrm{d}x\mathrm{d}y=\int_{0}^{1}\dfrac{1}{x}\mathrm{d}x\int_{0}^{x}y^{2}\mathrm{d}y=\dfrac{1}{9},$$  
$$D(Y)=E(Y^{2})-\big[E(Y)\big]^{2}=\dfrac{7}{144},$$  
因此  
$$\rho_{XY}=\dfrac{\mathrm{Cov}(X,Y)}{\sqrt{D(X)}\;\sqrt{D(Y)}}=\dfrac{E(XY)-E(X)E(Y)}{\sqrt{D(X)}\;\sqrt{D(Y)}}=\dfrac{\dfrac{1}{6}-\dfrac{1}{2}\times\dfrac{1}{4}}{\sqrt{\dfrac{1}{12}}\times\sqrt{\dfrac{7}{144}}}=\dfrac{\sqrt{21}}{7}.$$  
方法二　若考生掌握了亚当夏娃公式等相关知识，亦可用此解法.  
由（1）知  
$$E(X)=\dfrac{1}{2},D(X)=\dfrac{1}{12},$$  
$$E(Y\mid X=x)=\dfrac{x}{2},D(Y\mid X=x)=\dfrac{x^{2}}{12},E(XY\mid X=x)=\dfrac{x^{2}}{2},$$  
所以  
$$E(Y)=E\big[E(Y\mid X)\big]=E\Big(\dfrac{X}{2}\Big)=\dfrac{1}{4},$$  
$$\begin{aligned}D(Y)&=E\big[D(Y\mid X)\big]+D\big[E(Y\mid X)\big]\\&=E\Big(\dfrac{X^{2}}{12}\Big)+D\Big(\dfrac{X}{2}\Big)\\&=\dfrac{1}{12}E(X^{2})+\dfrac{1}{4}D(X)\\&=\dfrac{1}{12}\int_{0}^{1}x^{2}\mathrm{d}x+\dfrac{1}{4}\cdot\dfrac{1}{12}=\dfrac{7}{144},\end{aligned}$$  
$$E(XY)=E\big[E(XY\mid X)\big]=E\Big(\dfrac{X^{2}}{2}\Big)=\dfrac{1}{2}E(X^{2})=\dfrac{1}{6},$$  
因此  
$$\rho_{XY}=\dfrac{\mathrm{Cov}(X,Y)}{\sqrt{D(X)}\;\sqrt{D(Y)}}=\dfrac{E(XY)-E(X)E(Y)}{\sqrt{D(X)}\;\sqrt{D(Y)}}=\dfrac{\dfrac{1}{6}-\dfrac{1}{2}\times\dfrac{1}{4}}{\sqrt{\dfrac{1}{12}}\times\sqrt{\dfrac{7}{144}}}=\dfrac{\sqrt{21}}{7}.$$

---

**22.**（解答题）设二维随机变量 $(X,Y)$ 的概率密度为 $$f(x,y)=\begin{cases}ax^2y, & x^2\leqslant y\leqslant 1,\\ 0, & \text{其他}.\end{cases}$$
(1) 求 $a$ 的值；
(2) 求 $Z=X^2Y$ 的概率密度；
(3) 求 $E\left(Y\,\middle|\,X=\frac{1}{2}\right)$.

**解析**：（1）由 $\displaystyle\iint_{D}f(x,y)\mathrm{d}x\mathrm{d}y=1$ 知，$\displaystyle\int_{-1}^{1}\mathrm{d}x\int_{x^{2}}^{1}ax^{2}y\,\mathrm{d}y=1$，解得 $a=\dfrac{21}{4}$.  
（2）方法一　令 $\begin{cases}z=x^{2}y,\\ v=y,\end{cases}$ 由 $z=x^{2}y$ 可知 $z,y$ 同号，所以 $z,v$ 同号，则 $\begin{cases}x=\sqrt{z/v},\\ y=v\end{cases}$ 或 $\begin{cases}x=-\sqrt{z/v},\\ y=v.\end{cases}$ 若 $\begin{cases}x=\sqrt{z/v},\\ y=v,\end{cases}$ 则雅可比行列式为  
$$J_{1}=\begin{vmatrix}\dfrac{1}{2}(zv)^{-\frac{1}{2}} & -\dfrac{1}{2}z^{\frac{1}{2}}v^{-\frac{3}{2}}\\ 0 & 1\end{vmatrix}=\dfrac{1}{2}(zv)^{-\frac{1}{2}}.$$  
同理，若 $\begin{cases}x=-\sqrt{z/v},\\ y=v,\end{cases}$ 则雅可比行列式为 $J_{2}=-\dfrac{1}{2}(zv)^{-\frac{1}{2}}$，所以 $(Z,V)$ 的概率密度为  
$$\begin{aligned}f_{Z,V}(z,v)&=\begin{cases}\dfrac{21}{4}z\cdot\dfrac{1}{2}(zv)^{-\frac{1}{2}}+\dfrac{21}{4}z\cdot\dfrac{1}{2}(zv)^{-\frac{1}{2}}, & 0\leqslant z\leqslant v^{2}\leqslant 1,v>0,\\ 0, & \text{其他}\end{cases}\\&=\begin{cases}\dfrac{21}{4}\sqrt{z/v}, & 0\leqslant z\leqslant v^{2}\leqslant 1,v>0,\\ 0, & \text{其他}.\end{cases}\end{aligned}$$  
故 $Z$ 的概率密度为  
$$f_{Z}(z)=\begin{cases}\displaystyle\int_{\sqrt{z}}^{1}\dfrac{21}{4}\sqrt{z/v}\,\mathrm{d}v, & 0\leqslant z\leqslant 1,\\ 0, & \text{其他}\end{cases}=\begin{cases}\dfrac{21}{2}z^{\frac{1}{2}}-\dfrac{21}{2}z^{\frac{3}{4}}, & 0\leqslant z\leqslant 1,\\ 0, & \text{其他}.\end{cases}$$  
方法二　记 $Z$ 的分布函数为 $F(z)$. 由题设知：  
当 $z<0$ 时，$F(z)=0$；当 $z>1$ 时，$F(z)=1$；  
当 $0\leqslant z\leqslant 1$ 时，  
$$\begin{aligned}F(z)&=P\{X^2Y\leqslant z\}=\iint_{D}f(x,y)\,\mathrm{d}x\mathrm{d}y\\&=1-2\left(\int_{z^{\frac{1}{4}}}^{z^{\frac{1}{2}}}\mathrm{d}x\int_{x^2}^{\frac{z}{x^2}}\frac{21}{4}x^2y\,\mathrm{d}y+\int_{z^{\frac{1}{4}}}^{1}\mathrm{d}x\int_{x^2}^{1}\frac{21}{4}x^2y\,\mathrm{d}y\right)\\&=1-2\left[\int_{z^{\frac{1}{4}}}^{z^{\frac{1}{2}}}\frac{21}{8}x^2\left(1-\frac{z^2}{x^4}\right)\mathrm{d}x+\int_{z^{\frac{1}{4}}}^{1}\frac{21}{8}x^2(1-x^4)\,\mathrm{d}x\right]\\&=1-2\left[\frac{21}{8}\left(\frac{x^3}{3}+\frac{z^2}{x}\right)\Bigg|_{z^{\frac{1}{4}}}^{z^{\frac{1}{2}}}+\frac{21}{8}\left(\frac{1}{3}x^3-\frac{1}{7}x^7\right)\Bigg|_{z^{\frac{1}{4}}}^{1}\right]\\&=1-2\left(\frac{1}{2}-\frac{7}{2}z^{\frac{3}{2}}+3z^{\frac{7}{4}}\right)=7z^{\frac{3}{2}}-6z^{\frac{7}{4}},\end{aligned}$$  
其中 $D'=\{(x,y)\mid x^2\leqslant y\leqslant 1, x^2y\leqslant z\}$，如图中阴影部分所示.  
【图】$xOy$ 坐标系中画有抛物线 $y=x^2$ 与曲线 $y=\dfrac{z}{x^2}$（以及在 $y=1$ 处的水平线），两曲线之间的区域为阴影部分，$x$ 轴上依次标注 $z^{\frac{1}{4}}$、$z^{\frac{1}{2}}$、$1$.  
所以 $Z$ 的概率密度为  
$$f_Z(z)=F'(z)=\begin{cases}\dfrac{21}{2}z^{\frac{1}{2}}-\dfrac{21}{2}z^{\frac{3}{4}}, & 0\leqslant z\leqslant 1,\\ 0, & \text{其他}.\end{cases}$$  
（3）当 $-1<x<1$ 时，$f_X(x)=\int_{x^2}^{1}\dfrac{21}{4}x^2y\,\mathrm{d}y=\dfrac{21}{8}x^2(1-x^4)$，所以  
$$f_{Y|X}(y\mid x)=\frac{f(x,y)}{f_X(x)}=\begin{cases}\dfrac{2y}{1-x^4}, & x^2<y<1,\\ 0, & \text{其他},\end{cases}$$  
所以 $f_{Y|X}\left(y\,\middle|\,x=\dfrac{1}{2}\right)=\begin{cases}\dfrac{32y}{15}, & \dfrac{1}{4}<y<1,\\ 0, & \text{其他}.\end{cases}$ 故 $E\left(Y\,\middle|\,X=\dfrac{1}{2}\right)=\int_{\frac{1}{4}}^{1}\dfrac{32y^2}{15}\,\mathrm{d}y=\dfrac{7}{10}.$

---
