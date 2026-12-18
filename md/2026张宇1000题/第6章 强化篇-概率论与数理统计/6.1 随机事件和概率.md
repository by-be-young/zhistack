# 6.1 随机事件和概率

> 强化篇 · 概率论与数理统计｜原书「第1章 随机事件和概率」｜共 5 题（选择题 3 · 填空题 1 · 解答题 1）

## 习题精选

**01.**（选择题）设 $A,B$ 为随机事件，且 $0<P(B)<1$. 下列命题中为假命题的是（　）.

(A) 若 $P(A\mid B)>P(A)$，则 $P(A\mid\bar{B})>P(\bar{A})$  
(B) 若 $P(A\mid B)=P(A)$，则 $P(A\mid\bar{B})=P(A)$  
(C) 若 $P(A\mid B)>P(A\mid\bar{B})$，则 $P(A\mid B)>P(A)$  
(D) 若 $P(A\mid A\cup B)>P(\bar{A}\mid A\cup B)$，则 $P(A)>P(B)$

**答案**：(D)

**解析**：选项(A)，$P(A\mid B)=\frac{P(AB)}{P(B)}>P(A)$，即 $P(AB)>P(A)P(B)$，所以  
$$P(\bar A\mid \bar B)=\frac{P(\bar A\bar B)}{P(\bar B)}=\frac{1-P(A)-P(B)+P(AB)}{1-P(B)} >\frac{1-P(A)-P(B)+P(A)P(B)}{1-P(B)} =\frac{1-P(B)-P(A)[1-P(B)]}{1-P(B)}=1-P(A)=P(\bar A),$$  
故选项(A)正确.  
选项(B)，由 $P(A\mid B)=P(A)$ 知，$A,B$ 相互独立，故选项(B) 正确.  
选项(C)，$P(A\mid B)>P(A\mid\bar B)$，即 $\frac{P(AB)}{P(B)}>\frac{P(A)-P(AB)}{1-P(B)}$，可得 $P(AB)-P(AB)P(B)>P(A)P(B)-P(B)P(AB)$，故 $P(AB)>P(A)P(B)$，因此 $P(A\mid B)=\frac{P(AB)}{P(B)}>P(A)$，故选项(C) 正确.  
选项(D)，$P(A\mid A\cup B)=\frac{P[A(A\cup B)]}{P(A\cup B)}=\frac{P(A)}{P(A\cup B)}=\frac{P(A)}{P(A)+P(B)-P(AB)}$，  
$$P(\bar A\mid A\cup B)=\frac{P[\bar A(A\cup B)]}{P(A\cup B)}=\frac{P(\bar A B)}{P(A\cup B)}=\frac{P(B)-P(AB)}{P(A)+P(B)-P(AB)},$$  
则有 $P(A)>P(B)-P(AB)$，不能说明 $P(A)>P(B)$ 一定成立，故选项(D) 不正确. 故选(D).

---

**02.**（选择题）设随机事件 $A,B$ 满足 $0<P(A)<1,0<P(B)<1$，则 $P(AB)>P(A)P(B)$ 的充要条件是（　）.

(A) $P(A\bar{B})>P(A)P(\bar{B})$  
(B) $P(\bar{A}\bar{B})>P(\bar{A})P(\bar{B})$  
(C) $P(B\mid\bar{A})>P(B\mid A)$  
(D) $P(A\mid\bar{B})>P(A\mid B)$

**答案**：(B)

**解析**：对于选项(A)，由 $P(AB)>P(A)P(B)$，则 $P(A)-P(AB)<P(A)-P(A)P(B)$，即 $P(A\bar B)<P(A)P(\bar B)$，故选项(A) 错误.  
对于选项(B)，由  
$$P(A)=1-P(\bar A),P(B)=1-P(\bar B),$$  
$$P(AB)=1-P(\overline{AB})=1-P(\bar A\cup\bar B)=1-P(\bar A)-P(\bar B)+P(\bar A\bar B).$$  
结合 $P(AB)>P(A)P(B)$，有  
$$1-P(\bar A)-P(\bar B)+P(\bar A\bar B)>[1-P(\bar A)][1-P(\bar B)],$$  
即 $P(\bar A\bar B)>P(\bar A)P(\bar B)$，以上过程可逆，故选项(B) 正确.  
对于选项(C)，由 $P(AB)>P(A)P(B)$，有  
$$P(AB)-P(A)P(AB)>P(A)P(B)-P(A)P(AB),$$  
即  
$$\frac{P(AB)}{P(A)}>\frac{P(B)-P(AB)}{1-P(A)}=\frac{P(\bar A B)}{P(\bar A)},$$  
也即 $P(B\mid\bar A)<P(B\mid A)$，故选项(C) 错误.  
对于选项(D)，由 $P(AB)>P(A)P(B)$，有  
$$P(AB)-P(B)P(AB)>P(A)P(B)-P(B)P(AB),$$  
即  
$$\frac{P(AB)}{P(B)}>\frac{P(A)-P(AB)}{1-P(B)}=\frac{P(A\bar B)}{P(\bar B)},$$  
也即 $P(A\mid\bar B)<P(A\mid B)$，故选项(D) 错误.

---

**03.**（选择题）对于下列命题：
① 若事件 $A,B$ 相互独立，且 $B,C$ 相互独立，则 $A,C$ 相互独立；
② 若事件 $A,B$ 相互独立，且 $C\subset A,D\subset B$，则 $C,D$ 相互独立.
说法正确的是（　）.

(A) ①正确，②不正确  
(B) ②正确，①不正确  
(C) ①②都正确  
(D) ①②都不正确

**答案**：(D)

**解析**：① 不正确. 例如，袋中有 2 个球，1 个白球，1 个黑球，先后有放回地取两次，每次取一个球.  
记 $A=\{\text{第一次取到白球}\}$，$B=\{\text{两次取到不同颜色的球}\}$，$C=\{\text{第一次取到黑球}\}$，则样本空间为 $\{\text{白}，\text{白}\}$，$\{\text{白}，\text{黑}\}$，$\{\text{黑}，\text{白}\}$，$\{\text{黑}，\text{黑}\}$. 故  
$$P(A)=\frac{1}{2},P(B)=\frac{1}{2},P(C)=\frac{1}{2},$$  
$$P(AB)=\frac{1}{4},P(AC)=0,P(BC)=\frac{1}{4},$$  
$$P(A)P(B)=P(AB),P(B)P(C)=P(BC),$$  
但 $P(A)P(C)\neq P(AC)$，故 $A,C$ 不相互独立.  
② 不正确. 承接①，题设不变，$A,B$ 不变，令 $C=\{\text{第一次取到白球}，\text{第二次取到黑球}\}$，$D=\{\text{第一次取到黑球}，\text{第二次取到白球}\}$，则 $C\subset A,D\subset B$，且 $P(C)=\frac{1}{4},P(D)=\frac{1}{4},P(CD)=0$，$P(C)P(D)\neq P(CD)$，故 $C,D$ 不相互独立.

---

**04.**（填空题）设有两批数量相同的零件，已知有一批产品全部合格，另一批产品有 $25\%$ 不合格，从这两批产品中任取 1 只，经检验是合格品，放回原处，并从原所在批次中再取 1 只，则这只产品是不合格品的概率为 \_\_\_\_\_\_.

**答案**：$\dfrac{3}{28}$

**解析**：两次抽取情况有所不同，第一次是在完全不知情的情况下等可能地从两批产品中抽取，第二次是在第一次抽取产品并检验合格后再进行抽取，这时对所要抽取的产品是第一批产品还是第二批产品的可能性已有推断，因此计算要分两步. 第一步，在已知抽取产品合格的条件下，计算抽取的是第一批产品还是第二批产品的概率，属于贝叶斯模型；第二步，以分别从两个批次抽取产品为完备事件组来计算第二次抽到不合格品的概率，属于全概率模型. 将两种模型复合，常常是该类题型的特点.  
设 $H_i(i=1,2)$ 为“第一次从第 $i$ 批产品中抽取”，$A$ 为“第一次取合格品”，则  
$$P(H_1)=P(H_2)=\frac{1}{2},P(A\mid H_1)=1,P(A\mid H_2)=\frac{3}{4},$$  
即有  
$$P(A)=P(H_1)P(A\mid H_1)+P(H_2)P(A\mid H_2)=\frac{7}{8},$$  
从而  
$$P(H_1\mid A)=\frac{P(H_1)P(A\mid H_1)}{P(A)}=\frac{4}{7},$$  
$$P(H_2\mid A)=1-P(H_1\mid A)=\frac{3}{7}.$$  
又设 $C_i(i=1,2)$ 为“第二次从第 $i$ 批产品中抽取”，$B$ 为“第二次取合格品”，则  
$$P(\bar B)=P(C_1)P(\bar B\mid C_1)+P(C_2)P(\bar B\mid C_2)=\frac{4}{7}\times 0+\frac{3}{7}\times\frac{1}{4}=\frac{3}{28}.$$

---

**05.**（解答题）设 $X,Y$ 为随机变量，且 $P\{X\geqslant 0,Y\geqslant 0\}=\dfrac{3}{7},P\{X\geqslant 0\}=P\{Y\geqslant 0\}=\dfrac{4}{7}$，求下列事件的概率：$(1)A=\{\max\{X,Y\}\geqslant 0\}$；$(2)B=\{\max\{X,Y\}\geqslant 0,\min\{X,Y\}<0\}$.

**解析**：(1) 由于 $A=\{\max\{X,Y\}\geqslant 0\}=\{X,Y\text{ 至少有一个大于等于 }0\}=\{X\geqslant 0\}\cup\{Y\geqslant 0\}$，故  
$$P(A)=P\{X\geqslant 0\}+P\{Y\geqslant 0\}-P\{X\geqslant 0,Y\geqslant 0\}=\frac{4}{7}+\frac{4}{7}-\frac{3}{7}=\frac{5}{7}.$$  
(2) 由全集分解法，有  
$$\begin{aligned} A&=\{\max\{X,Y\}\geqslant 0\}\\ &=\{\max\{X,Y\}\geqslant 0,\Omega\}\\ &=\{\max\{X,Y\}\geqslant 0\}\cap(\{\min\{X,Y\}<0\}\cup\{\min\{X,Y\}\geqslant 0\})\\ &=\{\max\{X,Y\}\geqslant 0,\min\{X,Y\}<0\}\cup\{\max\{X,Y\}\geqslant 0,\min\{X,Y\}\geqslant 0\}\\ &=B\cup\{\min\{X,Y\}\geqslant 0\}\\ &=B\cup\{X\geqslant 0,Y\geqslant 0\}, \end{aligned}$$  
故  
$$P(B)=P(A)-P\{X\geqslant 0,Y\geqslant 0\}=\frac{5}{7}-\frac{3}{7}=\frac{2}{7}.$$

---
