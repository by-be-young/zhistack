# 1.1 零基础

> 基础篇 · 高等数学｜原书「零基础」｜共 16 题（选择题 3 · 填空题 4 · 解答题 9）

## 习题精选

**01.**（选择题）$\sin^2\alpha+\sin^2\beta=1$ 是 $\sin\alpha+\cos\beta=0$ 的（　）.

(A) 充分非必要条件  
(B) 必要非充分条件  
(C) 充分必要条件  
(D) 既非充分又非必要条件

**答案**：(B)

**解析**：当 $\sin^2\alpha+\sin^2\beta=1$ 时，例如 $\alpha=\frac{\pi}{2},\beta=0$，但 $\sin\alpha+\cos\beta\neq 0$，即 $\sin^2\alpha+\sin^2\beta=1$ 推不出 $\sin\alpha+\cos\beta=0$. 当 $\sin\alpha+\cos\beta=0$ 时，$\sin^2\alpha+\sin^2\beta=(-\cos\beta)^2+\sin^2\beta=1$，即 $\sin\alpha+\cos\beta=0$ 能推出 $\sin^2\alpha+\sin^2\beta=1$.

---

**02.**（解答题）证明：对任意正整数 $n$，均有 $2^n+2>n^2$.

**解析**：当 $n=1,2,3$ 时，$2^1+2>1^2,2^2+2>2^2,2^3+2>3^2$ 显然成立. 假设当 $n=k(k\geqslant 3)$ 时结论成立，则当 $n=k+1$ 时，  
$$2^{k+1}+2=2(2^k+2)-2>2k^2-2=(k+1)^2+(k+1)(k-3)\geqslant(k+1)^2,$$  
结论也成立，从而命题得证.

---

**03.**（解答题）设实数 $a\in(0,1)$. 数列 $\{x_n\}$ 满足 $x_0=1$，且对任意正整数 $n$，均有 $x_n=\frac{1}{x_{n-1}}+a$. 证明：对任意正整数 $n$，有 $x_n>1$.

**解析**：当 $n=1,2$ 时，  
$$x_1=1+a>1,$$  
$$x_2=\frac{1}{1+a}+a=\frac{1+a+a^2}{1+a}>1,$$  
结论成立. 假设当 $n\leqslant k(k\geqslant 2)$ 时结论成立，则当 $n=k+1$ 时，根据归纳假设和递推关系得  
$$x_{k-1}>1,1<x_k=\frac{1}{x_{k-1}}+a<1+a,$$  
$$x_{k+1}=\frac{1}{x_k}+a>\frac{1}{1+a}+a=\frac{1+a+a^2}{1+a}>1,$$  
所以当 $n=k+1$ 时，结论也成立. 因此对任意正整数 $n$，均有 $x_n>1$.

---

**04.**（填空题）$(2a^3+ab^2+b^3)(a^2b-ab^2)=$ \_\_\_\_\_\_.

**答案**：$2a^5b-2a^4b^2+a^3b^3-ab^5$

**解析**：由于  
$$\begin{array}{rrrrr} & 2 & 0 & 1 & 1\\ \times) & & 1 & -1 & \\ \hline & 2 & 0 & 1 & 1\\ +) & & -2 & 0 & -1 & -1\\ \hline & 2 & -2 & 1 & 0 & -1\end{array}$$  
故原式 $=2a^5b-2a^4b^2+a^3b^3+0\cdot a^2b^4-ab^5=2a^5b-2a^4b^2+a^3b^3-ab^5$.

---

**05.**（填空题）设 $\lambda\neq 0,2$，则 $\frac{\lambda^4-3\lambda^3-6\lambda^2+16\lambda}{\lambda^2-2\lambda}=$ \_\_\_\_\_\_.

**答案**：$\lambda^2-\lambda-8$

**解析**：

$$\frac{\lambda^4-3\lambda^3-6\lambda^2+16\lambda}{\lambda^2-2\lambda}=\frac{\lambda(\lambda^3-3\lambda^2-6\lambda+16)}{\lambda(\lambda-2)}=\frac{\lambda^3-3\lambda^2-6\lambda+16}{\lambda-2},$$  
于是  
$$\begin{array}{r}\lambda^2-\lambda-8\\ \lambda-2\ \overline{)\ \lambda^3-3\lambda^2-6\lambda+16}\\ \lambda^3-2\lambda^2\\ \hline -\lambda^2-6\lambda\\ -\lambda^2+2\lambda\\ \hline -8\lambda+16\\ -8\lambda+16\\ \hline 0\end{array}$$  
故原式 $=\lambda^2-\lambda-8$.

【注】对于有理分式 $\frac{f(x)}{g(x)}$，称 $f(x),g(x)$ 所有公因式中次数最高的因式为 $f(x),g(x)$ 的最大公因式，如 $f(x)=x^3(x^2-1)$ 与 $g(x)=2x^2(x+1)$ 的公因式为 $x,x^2,x+1$ 等，于是最大公因式为 $x^2(x+1)$. 一般记首项系数为 1 的最大公因式为 $(f(x),g(x))$，若 $(f(x),g(x))=1$，称 $f(x)$ 与 $g(x)$ 互质，如 $(x^2,x+1)=1$.

---

**06.**（填空题）设函数 $f(x)=\frac{x^2}{1+x^2}$，则 $f(1)+f(2)+f(3)+f(4)+f\left(\frac{1}{2}\right)+f\left(\frac{1}{3}\right)+f\left(\frac{1}{4}\right)=$ \_\_\_\_\_\_.

**答案**：$\frac{7}{2}$

**解析**：因为 $f(x)+f\left(\frac{1}{x}\right)=\frac{x^2}{1+x^2}+\frac{\left(\frac{1}{x}\right)^2}{1+\left(\frac{1}{x}\right)^2}=\frac{x^2}{1+x^2}+\frac{1}{x^2+1}=1$，  
所以 $f(1)+f(1)=1$，$f(2)+f\left(\frac{1}{2}\right)=1$，$f(3)+f\left(\frac{1}{3}\right)=1$，$f(4)+f\left(\frac{1}{4}\right)=1$，  
故 $f(1)+f(2)+f(3)+f(4)+f\left(\frac{1}{2}\right)+f\left(\frac{1}{3}\right)+f\left(\frac{1}{4}\right)=\frac{7}{2}$.

---

**07.**（解答题）设 $f(x)$ 在 $[0,1]$ 上有定义，$f(0)=f(1)$，且对任意 $x_1,x_2\in[0,1]$，均有
$$|f(x_1)-f(x_2)|\leqslant|x_1-x_2|.$$
当 $a,b\in[0,1]$ 时，证明：$|f(a)-f(b)|\leqslant\frac{1}{2}$.

**解析**：当 $|a-b|\leqslant\frac{1}{2}$ 时，有 $|f(a)-f(b)|\leqslant|a-b|\leqslant\frac{1}{2}$.  
当 $|a-b|>\frac{1}{2}$ 时，不妨设 $0\leqslant a<b\leqslant 1$，则 $b-a>\frac{1}{2}$. 于是有  
$$|f(a)-f(b)|=|f(a)-f(0)+f(1)-f(b)|\leqslant|f(a)-f(0)|+|f(1)-f(b)|$$  
$$\leqslant|a-0|+|1-b|=1-(b-a)<\frac{1}{2}.$$  
证毕.

---

**08.**（解答题）设 $x>0$，求函数 $y=x+\frac{4}{x^2}$ 的最小值.

**答案**：$3$

**解析**：$y=x+\frac{4}{x^2}=\frac{1}{2}x+\frac{1}{2}x+\frac{4}{x^2}\geqslant 3\sqrt[3]{\frac{1}{2}x\cdot\frac{1}{2}x\cdot\frac{4}{x^2}}=3$，当且仅当 $\frac{1}{2}x=\frac{4}{x^2}$，即 $x=2$ 时，等号成立，故 $y_{\min}=3$.

---

**09.**（解答题）设实数 $x,y$ 满足 $3x^2+2y^2=6$，求 $2x+y$ 的最大值.

**答案**：$\sqrt{11}$

**解析**：$(2x+y)^2=\left(\frac{2}{\sqrt{3}}\cdot\sqrt{3}x+\frac{1}{\sqrt{2}}\cdot\sqrt{2}y\right)^2\leqslant\left[\left(\frac{2}{\sqrt{3}}\right)^2+\left(\frac{1}{\sqrt{2}}\right)^2\right]\cdot\left[(\sqrt{3}x)^2+(\sqrt{2}y)^2\right]=11$，  
当且仅当 $\dfrac{2/\sqrt{3}}{1/\sqrt{2}}=\dfrac{\sqrt{3}x}{\sqrt{2}y}$，即 $x=\frac{4}{\sqrt{11}},y=\frac{3}{\sqrt{11}}$ 或 $x=-\frac{4}{\sqrt{11}},y=-\frac{3}{\sqrt{11}}$ 时等号成立. 故 $2x+y$ 的最大值为 $\sqrt{11}$.

---

**10.**（选择题）函数 $f(x)=ax^3+bx^2-2x$（$a,b\in\mathbf{R}$，$ab\neq 0$）的图像如图所示，且 $x_1+x_2<0$，则有（　）.【图】平面直角坐标系中一条三次曲线，与 $x$ 轴的左侧交点标为 $x_1$，右侧交点标为 $x_2$，原点 $O$ 位于两交点之间，曲线在 $x_1$ 与 $O$ 之间位于 $x$ 轴上方，在 $O$ 与 $x_2$ 之间位于 $x$ 轴下方。

(A) $a>0, b>0$  
(B) $a<0, b<0$  
(C) $a<0, b>0$  
(D) $a>0, b<0$

**答案**：(A)

**解析**：$f(x)=x(ax^2+bx-2)=ax(x-x_1)(x-x_2)$，由韦达定理，$x_1x_2=-\frac{2}{a}<0$，故 $a>0$. 又 $x_1+x_2=-\frac{b}{a}<0$，所以 $b>0$. 故选(A).

---

**11.**（解答题）设函数 $f(x)$ 满足 $af(x)+f\left(\frac{1}{x}\right)=ax$，其中 $x\neq 0$，$a^2\neq 1$，求函数 $f(x)$ 的表达式.

**答案**：$f(x)=\frac{a^2x^2-a}{(a^2-1)x}$

**解析**：由  
$$af(x)+f\left(\frac{1}{x}\right)=ax,\qquad\text{①}$$  
倒代换，即将 $x$ 写成 $\frac{1}{x}$，有  
$$af\left(\frac{1}{x}\right)+f(x)=\frac{a}{x}.\qquad\text{②}$$  
由①，得  
$$a^2f(x)+af\left(\frac{1}{x}\right)=a^2x.\qquad\text{③}$$  
③$-$②，得  
$$(a^2-1)f(x)=\frac{a^2x^2-a}{x}.$$  
又 $a^2\neq 1$，故  
$$f(x)=\frac{a^2x^2-a}{(a^2-1)x}.$$

---

**12.**（填空题）已知 $\cos\left(\frac{\pi}{12}-\theta\right)=\frac{1}{3}$，则 $\sin\left(\frac{5\pi}{12}+\theta\right)$ 的值为\_\_\_\_\_\_.

**答案**：$\frac{1}{3}$

**解析**：$\sin\left(\frac{5\pi}{12}+\theta\right)=\sin\left[\frac{\pi}{2}-\left(\frac{\pi}{12}-\theta\right)\right]=\cos\left(\frac{\pi}{12}-\theta\right)=\frac{1}{3}$.

【注】常用 $\beta=(\alpha+\beta)-\alpha$，$\beta=2\cdot\frac{\beta}{2}$，$\beta=(\beta-\alpha)+\alpha$，$\frac{\alpha+\beta}{2}=\left(\alpha-\frac{\beta}{2}\right)-\left(\frac{\alpha}{2}-\beta\right)$ 等.

---

**13.**（解答题）已知 $|x_1-3|<1$，$|x_2-3|<1$. 求证：
（1）$4<x_1+x_2<8$，$|x_1-x_2|<2$；
（2）若 $f(x)=x^2-x+1$，则 $|x_1-x_2|<|f(x_1)-f(x_2)|<7|x_1-x_2|$.

**解析**：(1) 因为 $|x_1-3|<1$，所以 $-1<x_1-3<1$，即 $2<x_1<4$. 同理，$2<x_2<4$，所以 $4<x_1+x_2<8$. 又  
$$|x_1-x_2|=|(x_1-3)-(x_2-3)|\leqslant|x_1-3|+|x_2-3|<1+1=2,$$  
所以 $|x_1-x_2|<2$.  
(2) $|f(x_1)-f(x_2)|=|x_1^2-x_1-x_2^2+x_2|=|x_1-x_2|\cdot|x_1+x_2-1|$.  
因为 $4<x_1+x_2<8$，所以 $3<x_1+x_2-1<7$，所以  
$$|x_1-x_2|<|f(x_1)-f(x_2)|<7|x_1-x_2|.$$

---

**14.**（解答题）已知等差数列 $\{a_n\}$ 满足 $(a_1+a_2)+(a_2+a_3)+\cdots+(a_n+a_{n+1})=2n(n+1)$（$n\in\mathbf{N}^*$）. 求：
（1）数列 $\{a_n\}$ 的通项公式；
（2）数列 $\left\{\frac{a_n}{2^{n-1}}\right\}$ 的前 $n$ 项和 $S_n$.

**解析**：(1) 设等差数列 $\{a_n\}$ 的公差为 $d$，由已知得  
$$\begin{cases}a_1+a_2=4,\\(a_1+a_2)+(a_2+a_3)=12,\end{cases}$$  
即  
$$\begin{cases}a_1+a_2=4,\\a_2+a_3=8,\end{cases}$$  
所以 $\begin{cases}a_1+(a_1+d)=4,\\(a_1+d)+(a_1+2d)=8,\end{cases}$ 解得 $\begin{cases}a_1=1,\\d=2.\end{cases}$  
所以 $a_n=2n-1$.  
(2) 由(1)得 $\frac{a_n}{2^{n-1}}=\frac{2n-1}{2^{n-1}}$，所以  
$$S_n=1+\frac{3}{2^1}+\frac{5}{2^2}+\cdots+\frac{2n-3}{2^{n-2}}+\frac{2n-1}{2^{n-1}},\qquad\text{①}$$  
$$\frac{1}{2}S_n=\frac{1}{2}+\frac{3}{2^2}+\frac{5}{2^3}+\cdots+\frac{2n-3}{2^{n-1}}+\frac{2n-1}{2^n},\qquad\text{②}$$  
①$-$②，得  
$$\frac{1}{2}S_n=1+1+\frac{1}{2}+\frac{1}{2^2}+\frac{1}{2^3}+\cdots+\frac{1}{2^{n-2}}-\frac{2n-1}{2^n}=3-\frac{2n+3}{2^n},$$  
所以 $S_n=6-\frac{2n+3}{2^{n-1}}$.

---

**15.**（选择题）函数 $y=-x^2+(\mathrm{e}^x-\mathrm{e}^{-x})\sin x$ 在区间 $[-2.8,2.8]$ 的图像大致为（　）.

(A) 【图】曲线过原点，在原点附近先升后降穿过 $x$ 轴，左侧在 $x=-2.8$ 附近有波峰，右侧在 $x=2.8$ 附近有波谷，图像非对称，纵轴标注 1。  
(B) 【图】曲线关于 $y$ 轴近似对称，左右两侧各有一个位于 $x$ 轴上方的波峰，原点附近曲线贴近 $x$ 轴，横轴标注 $-2.8$、$1$、$2.8$，纵轴标注 1。  
(C) 【图】曲线过原点，右侧在 $x=1$ 与 $2.8$ 之间有位于 $x$ 轴上方的波峰，左侧在 $x=-2.8$ 附近有位于 $x$ 轴下方的波谷，图像非对称，纵轴标注 1。  
(D) 【图】曲线关于原点近似对称（奇函数形状），原点附近曲线在 $x$ 轴下方，右侧上升穿过 $x$ 轴后继续上升，左侧对称下降，横轴标注 $-2.8$、$1$、$2.8$，纵轴标注 1。

**答案**：(B)

**解析**：分析函数 $f(x)=-x^2+(\mathrm{e}^x-\mathrm{e}^{-x})\sin x$ 的奇偶性.  
因为 $f(-x)=-x^2-(\mathrm{e}^{-x}-\mathrm{e}^x)\sin x=f(x)$，所以 $f(x)$ 为偶函数，选项(A)和选项(C)错误.  
因为 $f(1)=-1+\left(\mathrm{e}-\frac{1}{\mathrm{e}}\right)\sin 1>\frac{1}{2}\times\left(\frac{5}{2}-\frac{2}{5}\right)-1=\frac{1}{2}\times\frac{21}{10}-1=\frac{1}{20}>0$，所以选项(B)正确，选项(D)错误.

---

**16.**（解答题）已知曲线 $C$ 的极坐标方程是 $r=1$，以极点为原点，极轴为 $x$ 轴的正半轴建立平面直角坐标系. 直线 $l$ 的参数方程为
$$\begin{cases}x=1+\dfrac{t}{2},\\y=2+\dfrac{\sqrt{3}}{2}t\end{cases}$$（$t$ 为参数）.
（1）写出直线 $l$ 与曲线 $C$ 的直角坐标方程；
（2）设曲线 $C$ 经过伸缩变换 $\begin{cases}x'=3x,\\y'=y\end{cases}$ 得到曲线 $C'$，设曲线 $C'$ 上任一点为 $M(x,y)$，求 $\dfrac{x}{3}+\sqrt{3}y$ 的最小值.

**解析**：(1)  
$$l:\sqrt{3}x-y+2-\sqrt{3}=0,$$  
$$C:x^2+y^2=1.$$  
(2) 因为 $\begin{cases}x'=3x,\\y'=y,\end{cases}$ 所以 $\begin{cases}x=\dfrac{x'}{3},\\y=y',\end{cases}$ 代入 $C$ 得  
$$C':\frac{(x')^2}{9}+(y')^2=1,$$  
故曲线 $C'$ 的直角坐标方程为 $\dfrac{x^2}{9}+y^2=1$.  
设椭圆 $C'$ 的参数方程为 $\begin{cases}x=3\cos\theta,\\y=\sin\theta\end{cases}$（$\theta$ 为参数），则  
$$\frac{x}{3}+\sqrt{3}y=\cos\theta+\sqrt{3}\sin\theta=2\sin\left(\theta+\frac{\pi}{6}\right),$$  
所以 $\dfrac{x}{3}+\sqrt{3}y$ 的最小值为 $-2$.

---
