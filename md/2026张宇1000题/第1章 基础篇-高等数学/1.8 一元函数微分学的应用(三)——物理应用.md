# 1.8 一元函数微分学的应用(三)——物理应用

> 基础篇 · 高等数学｜原书「第7章 一元函数微分学的应用(三)——物理应用」｜共 5 题（选择题 3 · 填空题 1 · 解答题 1）

## 习题精选

**01.**（填空题）一动点 $P$ 在曲线 $9y=4x^{2}$ 上运动, 设坐标轴的单位长度是 $1\ \mathrm{cm}$, 若点 $P$ 横坐标的变化率是 $30\ \mathrm{cm/s}$, 则当点 $P$ 经过点 $(3,4)$ 时, 点 $P$ 到原点距离的变化率为 \_\_\_\_\_\_.

**答案**：82 cm/s

**解析**：设 $P(x,y)$，则点 $P$ 到原点的距离为 $l=\sqrt{x^2+y^2}$，且 $9y=4x^2$，两个等式均对 $t$ 求导，得  
$$\frac{\mathrm{d}l}{\mathrm{d}t}=\frac{x\frac{\mathrm{d}x}{\mathrm{d}t}+y\frac{\mathrm{d}y}{\mathrm{d}t}}{\sqrt{x^2+y^2}},\ 9\frac{\mathrm{d}y}{\mathrm{d}t}=8x\frac{\mathrm{d}x}{\mathrm{d}t},$$  
由题设，$x=3,\ y=4,\ \frac{\mathrm{d}x}{\mathrm{d}t}=30$，则  
$$\frac{\mathrm{d}y}{\mathrm{d}t}=80\ \mathrm{cm/s},\ \frac{\mathrm{d}l}{\mathrm{d}t}=82\ \mathrm{cm/s}.$$

---

**02.**（选择题）设二阶可导函数 $y=f(t)$ 表示某人在 10 分钟内心跳次数的变化曲线, 如图所示. 则关于此人心跳次数的增长速度, 说法正确的是(  ).【图】横轴为 $t$(分钟), 在 3、7、10 处标有虚线, 纵轴为 $y$(次数); 曲线整体上升, $0\sim 3$ 分钟一段上凸(增速逐渐变小), 3 分钟附近由上凸转为下凸, $3\sim 10$ 分钟下凸且增速在 7 分钟附近最小, 之后增大, 10 分钟处上升最陡。

(A) $0\sim 3$ 分钟增速变小; $7\sim 10$ 分钟增速变大  
(B) $0\sim 3$ 分钟增速变大; $7\sim 10$ 分钟增速变小  
(C) $0\sim 3$ 分钟增速变大; $7\sim 10$ 分钟增速变大  
(D) $0\sim 3$ 分钟增速变小; $7\sim 10$ 分钟增速变小

**答案**：(A)

**解析**：$t \in (0,3)$ 时，$f(t)$ 为凸曲线，故 $f''(t)<0$，于是有 $f'(t)$ 单调递减；$t \in (7,10)$ 时，$f(t)$ 为凹曲线，故 $f''(t)>0$，于是有 $f'(t)$ 单调递增.  
$f'(t)$ 即为心跳次数对时间 $t$ 的变化率，即心跳次数增长速度. 故选 (A).

---

**03.**（解答题）已知一容器中水增加的速率为 $1\ \mathrm{m^{3}/min}$, 且水的体积 $V$ 与水面高度 $y$ 满足 $V=\dfrac{\pi}{2}y^{2}$, 当水面上升到高为 $1\ \mathrm{m}$ 时, 求水面高度上升的速率.

**解析**：由题意，$\frac{\mathrm{d}V}{\mathrm{d}t}=1$，又 $V=\frac{\pi}{2}y^2$，则 $\frac{\mathrm{d}V}{\mathrm{d}t}=\pi y\frac{\mathrm{d}y}{\mathrm{d}t}$，故  
$$\left.\frac{\mathrm{d}y}{\mathrm{d}t}\right|_{y=1}=\left.\frac{\mathrm{d}V}{\mathrm{d}t}\cdot\frac{1}{\pi y}\right|_{y=1}=\frac{1}{\pi}\ (\mathrm{m/min}).$$

---

**04.**（选择题）已知某圆柱体底面半径与高随时间变化的速率分别为 $2\ \mathrm{cm/s}$, $-3\ \mathrm{cm/s}$, 且圆柱体的体积与表面积随时间变化的速率分别为 $-100\pi\ \mathrm{cm^{3}/s}$, $40\pi\ \mathrm{cm^{2}/s}$, 则圆柱体的底面半径与高分别为(  ).

(A) $5\ \mathrm{cm}, 5\ \mathrm{cm}$  
(B) $10\ \mathrm{cm}, 5\ \mathrm{cm}$  
(C) $5\ \mathrm{cm}, 10\ \mathrm{cm}$  
(D) $10\ \mathrm{cm}, 10\ \mathrm{cm}$

**答案**：(B)

**解析**：设圆柱体的底面半径为 $r$ cm，高为 $h$ cm，体积为 $V\ \mathrm{cm^3}$，表面积为 $S\ \mathrm{cm^2}$，时间为 $t$ s，则  
$$V=\pi r^2h,\ S=2\pi rh+2\pi r^2,$$  
所以  
$$\frac{\mathrm{d}V}{\mathrm{d}t}=2\pi rh\frac{\mathrm{d}r}{\mathrm{d}t}+\pi r^2\frac{\mathrm{d}h}{\mathrm{d}t},\ \frac{\mathrm{d}S}{\mathrm{d}t}=2\pi h\frac{\mathrm{d}r}{\mathrm{d}t}+2\pi r\frac{\mathrm{d}h}{\mathrm{d}t}+4\pi r\frac{\mathrm{d}r}{\mathrm{d}t}.$$  
由题设，$\frac{\mathrm{d}r}{\mathrm{d}t}=2,\ \frac{\mathrm{d}h}{\mathrm{d}t}=-3,\ \frac{\mathrm{d}V}{\mathrm{d}t}=-100\pi,\ \frac{\mathrm{d}S}{\mathrm{d}t}=40\pi$，代人上式，舍去负值，得 $r=10,\ h=5$.

---

**05.**（选择题）一物体在距离同一水平面上的地面观测器 $10\ \mathrm{m}$ 处离地匀速铅直上升, 其速度为 $a\ \mathrm{m/s}$. 若该物体上升到离地 $20\ \mathrm{m}$ 时, 观测器视线倾角的变化率为 $\dfrac{1}{10}$, 则 $a=(\quad)$.

(A) 1  
(B) 2  
(C) 3  
(D) 5

**答案**：(D)

**解析**：设时间为 $t$ s 时，物体离地面的距离为 $h(t)$ m，观测器视线的倾角为 $\theta(t)$，如图所示，则有 $\theta(t)=\arctan\dfrac{h(t)}{10}$，故  
$$\frac{\mathrm{d}[\theta(t)]}{\mathrm{d}t}=\frac{\dfrac{1}{10}}{1+\left[\dfrac{h(t)}{10}\right]^{2}}\cdot\frac{\mathrm{d}[h(t)]}{\mathrm{d}t}.$$  
当 $h(t)=20$ m 时，$\dfrac{\mathrm{d}[h(t)]}{\mathrm{d}t}=a$，得 $\dfrac{\mathrm{d}[\theta(t)]}{\mathrm{d}t}=\dfrac{a}{50}=\dfrac{1}{10}$，即 $a=5$.【图】直角三角形，底边水平标注 10，竖直边标注 $h(t)$，底角处标注 $\theta(t)$

---
