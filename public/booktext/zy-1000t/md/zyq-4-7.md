# 4.7 一元函数微分学的应用(三)——物理应用

> 强化篇 · 高等数学｜原书「第7章 一元函数微分学的应用(三)——物理应用」｜共 2 题（填空题 1 · 解答题 1）

## 习题精选

**01.**（填空题）质点 $P$ 沿抛物线 $x=y^2$（$y>0$）移动，$P$ 的横坐标 $x$ 的变化速度为 5 cm/s. 当 $x=9$ 时，点 $P$ 到原点 $O$ 的距离变化速度为 \_\_\_\_\_\_.

**答案**：$\dfrac{95}{6\sqrt{10}}$ cm/s

**解析**：$P$ 到原点 $O$ 的距离 $s=\sqrt{x^2+y^2}$，于是  
$$\frac{\mathrm{d}s}{\mathrm{d}t}=\frac{\mathrm{d}}{\mathrm{d}t}\sqrt{x^2+y^2}=\frac{\mathrm{d}}{\mathrm{d}t}\sqrt{x^2+x}\cdot\frac{\mathrm{d}x}{\mathrm{d}t}=\frac{5(2x+1)}{2\sqrt{x^2+x}}.$$  
当 $x=9$ 时，$\dfrac{\mathrm{d}}{\mathrm{d}t}\sqrt{x^2+y^2}\bigg|_{x=9}=\dfrac{5(2x+1)}{2\sqrt{x^2+x}}\bigg|_{x=9}=\dfrac{95}{6\sqrt{10}}(\mathrm{cm/s})$.

---

**02.**（解答题）球的半径以 5 cm/s 的速度匀速增长，问球的半径为 50 cm 时，球的表面积和体积的增长速度各是多少？

**解析**：表面积为 $S=4\pi r^2$，  
$$\frac{\mathrm{d}S}{\mathrm{d}t}=8\pi r\frac{\mathrm{d}r}{\mathrm{d}t}=8\pi\cdot 50\cdot 5=2\,000\pi(\mathrm{cm}^2/\mathrm{s}).$$  
体积为 $V=\dfrac{4}{3}\pi r^3$，  
$$\frac{\mathrm{d}V}{\mathrm{d}t}=4\pi r^2\frac{\mathrm{d}r}{\mathrm{d}t}=4\pi\cdot(50)^2\cdot 5=50\,000\pi(\mathrm{cm}^3/\mathrm{s}).$$

---
