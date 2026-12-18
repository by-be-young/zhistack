# 1.5 一元函数微分学的计算

> 基础篇 · 高等数学｜原书「第4章 一元函数微分学的计算」｜共 16 题（选择题 5 · 填空题 10 · 解答题 1）

## 习题精选

**01.**（选择题）设$f(x)=x^{2}$，$h(x)=f\left[1+g(x)\right]$，其中$g(x)$可导，且$g'(1)=h'(1)=2$，则$g(1)=$（　）.

(A) $-2$  
(B) $-\frac{1}{2}$  
(C) $0$  
(D) $2$

**答案**：(B)

**解析**：因为 $f(x)=x^2$，所以  
$$h(x)=f[1+g(x)]=[1+g(x)]^2,h'(x)=2[1+g(x)]g'(x),$$  
故 $h'(1)=2[1+g(1)]g'(1)$，即 $g(1)=\frac{h'(1)}{2g'(1)}-1=-\frac{1}{2}$.  
故正确选项为(B).

---

**02.**（填空题）设$f(x) = (\ln x - 1)(\ln^{2}x - 2)\cdots(\ln^{n}x - n)$，$n \geqslant 2$，则$f'(\mathrm{e}) =$ \_\_\_\_\_\_.

**答案**：$\frac{1}{\mathrm{e}}(-1)^{n-1}(n-1)!$

**解析**：令 $g(x)=(\ln^2 x-2)\cdots(\ln^n x-n)$，则 $f(x)=(\ln x-1)g(x)$. 于是  
$$f'(x)=\frac{1}{x}g(x)+(\ln x-1)g'(x).$$  
故 $f'(\mathrm{e})=\frac{1}{\mathrm{e}}g(\mathrm{e})+0=\frac{1}{\mathrm{e}}(-1)^{n-1}(n-1)!$.

---

**03.**（填空题）设函数$f(x)$可导，$f(0)=-1$，$f'(0)=1$，若$y(x) = |f(x-1)|$，则$y'(1) =$ \_\_\_\_\_\_.

**答案**：-1

**解析**：$|f(x-1)|=\sqrt{f^2(x-1)}$，故  
$$\left[|f(x-1)|\right]'=\left[\sqrt{f^2(x-1)}\right]'=\frac{1}{2\sqrt{f^2(x-1)}}\cdot 2f(x-1)f'(x-1)=\frac{f(x-1)f'(x-1)}{|f(x-1)|},$$  
则  
$$y'(1)=\left[|f(x-1)|\right]'\bigg|_{x=1}=\frac{f(0)f'(0)}{|f(0)|}=-1.$$  
【注】要学会对不易(不能)去掉绝对值的表达式求导，这里依然用到的是 $|u|=\sqrt{u^2}$. 再如当 $x\neq 0$ 时，$(\ln|x|)'=(\ln\sqrt{x^2})'=\frac{1}{\sqrt{x^2}}\cdot\frac{2x}{2\sqrt{x^2}}=\frac{2x}{2x^2}=\frac{1}{x}$，与《考研数学基础30讲·高等数学分册》中分 $x>0,x<0$ 讨论的结果一致，绝对值神秘地“消失”了，称为对绝对值视而不见.

---

**04.**（选择题）设函数$f(x)$可导，$f(1)=f'(1)=\frac{1}{4}$，若$y(x) = \mathrm{e}^{\sqrt{f(2x-1)}}$，则$y'(1) =$（　）.

(A) $\sqrt{\mathrm{e}}$  
(B) $\frac{1}{4}\sqrt{\mathrm{e}}$  
(C) $\frac{1}{2}\sqrt{\mathrm{e}}$  
(D) $2\sqrt{\mathrm{e}}$

**答案**：(C)

**解析**：

$$y'(x)=\mathrm{e}^{\sqrt{f(2x-1)}}\cdot\frac{2f'(2x-1)}{2\sqrt{f(2x-1)}}=\frac{f'(2x-1)}{\sqrt{f(2x-1)}}\mathrm{e}^{\sqrt{f(2x-1)}},$$  
故  
$$y'(1)=\frac{f'(1)}{\sqrt{f(1)}}\mathrm{e}^{\sqrt{f(1)}}=\frac{1}{2}\sqrt{\mathrm{e}}.$$  
故正确选项为(C).

---

**05.**（填空题）已知函数$y=y(x)$满足$(x+y^{2})y' = 1$，$y(-1)=0$，则$\left.\frac{\mathrm{d}x}{\mathrm{d}y}\right|_{y=0} =$ \_\_\_\_\_\_.

**答案**：-1

**解析**：由 $x=-1$ 时，$y=0$，得 $(-1+0)y'(-1)=1$，即 $y'(-1)=-1$.  
于是 $\frac{\mathrm{d}x}{\mathrm{d}y}\Big|_{y=0}=\frac{1}{\frac{\mathrm{d}y}{\mathrm{d}x}\Big|_{x=-1}}=\frac{1}{y'(-1)}=-1$.  
【注】本题所给关系式 $(x+y^2)y'=1$ 是一阶微分方程，可求通解，此内容要到以后才能学习到，但本题的命题恰无须解此微分方程，而利用反函数求导公式即可顺利解决.

---

**06.**（解答题）设$y=f(x)$由方程$|x|y^{3}+y-1=0$确定，求$y=f(x)$的极大值.

**解析**：由 $|x|y^3+y-1=0$，可得 $y>0$，记 $F(x,y)=|x|y^3+y-1$，则  
$$F'_y=3|x|y^2+1>0,$$  
$$F'_x=\begin{cases}y^3>0, & x>0,\\-y^3<0, & x<0.\end{cases}$$  
由 $y'=-\frac{F'_x}{F'_y}$，知当 $x<0$ 时，$y'>0$；当 $x>0$ 时，$y'<0$，又 $y=f(x)$ 在点 $x=0$ 处连续，故 $y=f(x)$ 在 $x=0$ 处取得极大值，极大值为 $f(0)=1$.

---

**07.**（填空题）设$\begin{cases}x = t - t^{2}, \\ t\mathrm{e}^{y} + y + 1 = 0,\end{cases}$则$\left.\frac{\mathrm{d}y}{\mathrm{d}x}\right|_{t=0} =$ \_\_\_\_\_\_.

**答案**：$-\frac{1}{\mathrm{e}}$

**解析**：当 $t=0$ 时，$x=0$，$y=-1$. 又 $\frac{\mathrm{d}y}{\mathrm{d}x}=\frac{\mathrm{d}y/\mathrm{d}t}{\mathrm{d}x/\mathrm{d}t}$，其中 $\frac{\mathrm{d}x}{\mathrm{d}t}=1-2t$，对于 $\frac{\mathrm{d}y}{\mathrm{d}t}$，有 $\mathrm{e}^y+t\mathrm{e}^y\frac{\mathrm{d}y}{\mathrm{d}t}+\frac{\mathrm{d}y}{\mathrm{d}t}=0$，解得 $\frac{\mathrm{d}y}{\mathrm{d}t}=-\frac{\mathrm{e}^y}{1+t\mathrm{e}^y}$，于是  
$$\frac{\mathrm{d}y}{\mathrm{d}x}\bigg|_{t=0}=-\frac{\mathrm{e}^y}{(1+t\mathrm{e}^y)(1-2t)}\bigg|_{\substack{t=0\\ y=-1}}=-\frac{1}{\mathrm{e}}.$$

---

**08.**（选择题）设函数$y=f(x)$由$\begin{cases}x = 2t + |t|, \\ y = |t|\tan t\end{cases}$所确定，则在$\left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$内（　）.

(A) $f(x)$连续，$f'(0)$不存在  
(B) $f'(0)$存在，$f'(x)$在$x=0$处不连续  
(C) $f'(x)$连续，$f''(0)$不存在  
(D) $f''(0)$存在，$f''(x)$在$x=0$处不连续

**答案**：(C)

**解析**：当 $t\geqslant 0$ 时，$\begin{cases}x=3t,\\y=t\tan t;\end{cases}$ 当 $t<0$ 时，$\begin{cases}x=t,\\y=-t\tan t,\end{cases}$ 即当 $x\geqslant 0$ 时，$y=\frac{x}{3}\tan\frac{x}{3}$；当 $x<0$ 时，$y=-x\tan x$，也即  
$$y=f(x)=\begin{cases}\dfrac{x}{3}\tan\dfrac{x}{3}, & x\geqslant 0,\\-x\tan x, & x<0.\end{cases}$$  
故 $f(x)$ 在 $\left(-\frac{\pi}{2},\frac{\pi}{2}\right)$ 内连续.  
又  
$$f'_+(0)=\lim_{x\to 0^+}\frac{f(x)-f(0)}{x-0}=\lim_{x\to 0^+}\frac{\frac{x}{3}\tan\frac{x}{3}}{x}=0,$$  
$$f'_-(0)=\lim_{x\to 0^-}\frac{f(x)-f(0)}{x-0}=\lim_{x\to 0^-}\frac{-x\tan x}{x}=0.$$  
即 $f'_+(0)=f'_-(0)=0$，故 $f'(0)$ 存在且 $f'(0)=0$.  
因为当 $x>0$ 时，  
$$f'(x)=\frac{1}{3}\tan\frac{x}{3}+\frac{x}{9}\sec^2\frac{x}{3};$$  
当 $x<0$ 时，  
$$f'(x)=-\tan x-x\sec^2 x.$$  
故 $\lim_{x\to 0^+}f'(x)=\lim_{x\to 0^-}f'(x)=0=f'(0)$，则 $f'(x)$ 在 $x=0$ 处连续，故 $f'(x)$ 在 $\left(-\frac{\pi}{2},\frac{\pi}{2}\right)$ 内连续.  
又  
$$f''_+(0)=\lim_{x\to 0^+}\frac{f'(x)-f'(0)}{x-0}=\lim_{x\to 0^+}\frac{\frac{1}{3}\tan\frac{x}{3}+\frac{x}{9}\sec^2\frac{x}{3}}{x}=\frac{2}{9},$$  
$$f''_-(0)=\lim_{x\to 0^-}\frac{f'(x)-f'(0)}{x-0}=\lim_{x\to 0^-}\frac{-\tan x-x\sec^2 x}{x}=-2,$$  
故 $f''_+(0)\neq f''_-(0)$，即 $f''(0)$ 不存在.

---

**09.**（填空题）设可导的奇函数$f(x)$满足$f'(x) = f^{2}(x)$，且$f(-1)=1$，则$f'''(1) =$ \_\_\_\_\_\_.

**答案**：6

**解析**：由 $f'(x)=f^2(x)$ 可得 $f''(x)=2f(x)f'(x)$，故  
$$f'''(x)=2\left[f'(x)\right]^2+2f(x)f''(x).$$  
又 $f(x)$ 为奇函数，故 $f(1)=-f(-1)=-1$，则  
$$f'(1)=f^2(1)=1,f''(1)=2f(1)f'(1)=-2,$$  
故 $f'''(1)=2\left[f'(1)\right]^2+2f(1)f''(1)=2+4=6$.

---

**10.**（选择题）设可导函数$f(x)$满足$f'(x) = f^{2}(x)$，且$f(0)=-1$，则在$x=0$处的三阶导数$f'''(0) =$（　）.

(A) $-6$  
(B) $-4$  
(C) $4$  
(D) $6$

**答案**：(D)

**解析**：由 $f'(x)=f^2(x)$ 可得 $f''(x)=2f(x)f'(x)$，故  
$$f'''(x)=2\left[f'(x)\right]^2+2f(x)f''(x).$$  
又 $f'(0)=f^2(0)=1$，$f''(0)=2f(0)f'(0)=-2$，故  
$$f'''(0)=2\left[f'(0)\right]^2+2f(0)f''(0)=2+4=6.$$  
故正确选项为(D).

---

**11.**（填空题）已知函数$f(x) = x^{2}\ln(1-x)$，则当$n \geqslant 3$时，$f^{(n)}(0) =$ \_\_\_\_\_\_.

**答案**：$-\frac{n!}{n-2}$

**解析**：

$$f(x)=x^2\ln(1-x),$$  
其中 $\ln(1-x)=-\sum_{n=1}^{\infty}\frac{x^n}{n}$，故  
$$f(x)=-\sum_{n=1}^{\infty}\frac{x^{n+2}}{n}=-\sum_{n=3}^{\infty}\frac{1}{n-2}x^n,$$  
故  
$$f^{(n)}(0)=-\frac{n!}{n-2}\,(n\geqslant 3).$$

---

**12.**（填空题）设$f(t) = \lim_{n \to \infty}\cos t \cdot \left(\frac{n+t}{n-t}\right)^{n}$，则$f’(0) =$ \_\_\_\_\_\_.

**答案**：2

**解析**：

$$f(t)=\cos t\lim_{n\to\infty}\left(1+\frac{2t}{n-t}\right)^n=\mathrm{e}^{2t}\cos t,$$  
$$f'(t)=-\mathrm{e}^{2t}\sin t+2\mathrm{e}^{2t}\cos t=\mathrm{e}^{2t}(2\cos t-\sin t),$$  
故  
$$f'(0)=2.$$

---

**13.**（填空题）设$f(x) = \lim_{t \to \infty}x\left(1+\frac{1}{t}\right)^{t\sin x}$，则$f'(x) =$ \_\_\_\_\_\_.

**答案**：$(1+x\cos x)\mathrm{e}^{\sin x}$

**解析**：

$$\lim_{t\to\infty}x\left(1+\frac{1}{t}\right)^{t\sin x}=\lim_{t\to\infty}x\left[\left(1+\frac{1}{t}\right)^{t}\right]^{\sin x}=x\left[\lim_{t\to\infty}\left(1+\frac{1}{t}\right)^{t}\right]^{\sin x}=x\mathrm{e}^{\sin x},$$  
即  
$$f(x)=x\mathrm{e}^{\sin x},$$  
故  
$$f'(x)=\mathrm{e}^{\sin x}+x\mathrm{e}^{\sin x}\cdot\cos x=(1+x\cos x)\mathrm{e}^{\sin x}.$$

---

**14.**（填空题）设$f(x) = \max\{x, x^{2}\}$，$0 < x < 2$，则$f'(x) =$ \_\_\_\_\_\_.

**答案**：$\begin{cases}1, & 0<x<1,\\ 不存在， & x=1,\\2x, & 1<x<2\end{cases}$

**解析**：【分析】先把 $f(x)$ 写成分段函数，再求导.  
【解析】由题设知，  
$$f(x)=\begin{cases}x, & 0<x\leqslant 1,\\x^2, & 1<x<2.\end{cases}$$  
又因 $f'_+(1)=1\neq 2=f'_-(1)$（按定义求），故 $f'(1)$ 不存在.  
故有  
$$f'(x)=\begin{cases}1, & 0<x<1,\\2x, & 1<x<2.\end{cases}$$  
因此，$f'(x)=\begin{cases}1, & 0<x<1,\\不存在， & x=1,\\2x, & 1<x<2.\end{cases}$

---

**15.**（填空题）曲线$\begin{cases}x = \mathrm{e}^{t}\sin 2t, \\ y = \mathrm{e}^{t}\cos t\end{cases}$在对应$t=0$处的点的切线方程为 \_\_\_\_\_\_.

**答案**：$x-2y+2=0$

**解析**：

$$\frac{\mathrm{d}y}{\mathrm{d}x}=\frac{\mathrm{d}y/\mathrm{d}t}{\mathrm{d}x/\mathrm{d}t}=\frac{\mathrm{e}^t\cos t-\mathrm{e}^t\sin t}{\mathrm{e}^t\sin 2t+2\mathrm{e}^t\cos 2t},$$  
当 $t=0$ 时，$x=0$，$y=1$，$\frac{\mathrm{d}y}{\mathrm{d}x}=\frac{1}{2}$，故在点 $(0,1)$ 处的切线方程为  
$$y-1=\frac{1}{2}(x-0)\text{，即 } x-2y+2=0.$$

---

**16.**（选择题）设$f(x) = \ln\frac{1+x}{1-x}$，则$f^{(n)}(x) =$（　）.

(A) $(n-1)!\left[\frac{1}{(1+x)^{n}} - \frac{1}{(1-x)^{n}}\right]$  
(B) $(n-1)!\left[\frac{1}{(1+x)^{n}} + \frac{1}{(1-x)^{n}}\right]$  
(C) $(n-1)!\left[\frac{(-1)^{n-1}}{(1+x)^{n}} - \frac{1}{(1-x)^{n}}\right]$  
(D) $(n-1)!\left[\frac{(-1)^{n-1}}{(1+x)^{n}} + \frac{1}{(1-x)^{n}}\right]$

**答案**：(D)

**解析**：

$$f(x)=\ln\frac{1+x}{1-x}=\ln(1+x)-\ln(1-x).$$  
令 $g(x)=\ln(1+x)$，$h(x)=\ln(1-x)$，则有  
$$g'(x)=\frac{1}{1+x},g''(x)=-\frac{1}{(1+x)^2},g'''(x)=\frac{2}{(1+x)^3},$$  
$$g^{(4)}(x)=-\frac{2\times 3}{(1+x)^4}=(-1)^{4-1}\frac{(4-1)!}{(1+x)^4}.$$  
……  
$$g^{(n)}(x)=(-1)^{n-1}\frac{(n-1)!}{(1+x)^n};$$  
$$h'(x)=\frac{-1}{1-x},h''(x)=\frac{-1}{(1-x)^2},h'''(x)=\frac{-2}{(1-x)^3},$$  
$$h^{(4)}(x)=\frac{-3!}{(1-x)^4}=-\frac{(4-1)!}{(1-x)^4}.$$  
……  
$$h^{(n)}(x)=-\frac{(n-1)!}{(1-x)^n}.$$  
故  
$$f^{(n)}(x)=g^{(n)}(x)-h^{(n)}(x)=(n-1)!\left[\frac{(-1)^{n-1}}{(1+x)^n}+\frac{1}{(1-x)^n}\right].$$

---
