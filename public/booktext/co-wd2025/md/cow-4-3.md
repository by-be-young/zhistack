# 4.3 程序的机器级代码表示

> **命题追踪**　涉及过汇编代码的真题的年份（2012、2014、2015、2017、2019、2023）
>
> 本节是2022年才新增的考点，但历年统考真题曾多次以综合题的形式考查过，难度较大，不少跨考生对此无从下手，相信通过本节的学习后，应能从容应对。统考大纲没有指定具体指令集，但历年统考真题主要考查的是x86汇编指令，因此本节主要介绍x86汇编指令。

## 4.3.1 常用汇编指令介绍

### 1. 相关寄存器

x86处理器中有8个32位的通用寄存器，各寄存器及说明如图4.11所示。为了向后兼容，EAX、EBX、ECX和EDX的高两位字节和低两位字节可以独立使用，E表示Extended，表示32位的寄存器。例如，EAX的低两位字节称为AX，而AX的高低字节又可分别作为两个8位寄存器，分别称为AH和AL。

通用寄存器

![图4.11 x86处理器中的主要寄存器及说明](img/fig4-11.png)

*图4.11 x86处理器中的主要寄存器及说明*

除EBP和ESP外，其他几个寄存器的用法是比较灵活的。

### 2. 汇编指令格式

使用不同的编程工具开发程序时，用到的汇编程序也不同，一般有两种不同的汇编格式：AT&T格式和Intel格式（统考要求掌握的是Intel格式）。它们的区别主要体现如下：①AT&T格式的指令只能用小写字母，而Intel格式的指令对大小写不敏感。

②在AT&T格式中，第一个为源操作数，第二个为目的操作数，方向从左到右，合乎自然；在Intel格式中，第一个为目的操作数，第二个为源操作数，方向从右向左。

③在AT&T格式中，寄存器需要加前缀“%”，立即数需要加前缀“$”；在Intel格式中，寄存器和立即数都不需要加前缀。

在内存寻址方面，AT&T格式使用“（”和“）”，而Intel格式使用“[”和“]”。

在处理复杂寻址方式时，例如AT&T格式的内存操作数“disp(base,index,scale)”分别表示偏移量、基址寄存器、变址寄存器和比例因子，如“8(%edx,%eax,2)”表示操作数为M[R[edx]+R[eax]*2+8]，其对应的Intel格式的操作数为“[edx +eax*2+8]”。

③在指定数据长度方面，AT&T格式指令操作码的后面紧跟一个字符，表明操作数大小，“b”表示byte（字节）、“w”表示word（字）或“l”表示long（双字）。Intel格式也有类似的语法，它在操作码后面显式地注明byte ptr、wordptr或dword ptr。

> **注意**　由于32或64位体系结构都是由16位扩展而来的，因此用word（字）表示16位。

表 4.2 展示了两种格式的几条不同指令。其中，mov指令用于在内存和寄存器之间或者寄存器之间移动数据；lea指令用于将一个内存地址（而不是其所指的内容）加载到目的寄存器。

**表 4.2 AT&T格式指令和Intel格式指令的对比**

| AT&T 格式 | Intel 格式 | 含义 |
| --- | --- | --- |
| mov $100, %eax | mov eax, 100 | 100→R[eax] |
| mov %eax, %ebx | mov ebx, eax | R[eax]→R[ebx] |
| mov %eax, (%ebx) | mov [ebx], eax | R[eax]→M[R[ebx]] |
| mov %eax,-8(%ebp) | mov [ebp-8],eax | R[eax]→M[R[ebp]-8] |
| lea 8(%edx,%eax,2),%eax | lea eax,[edx+eax*2+8] | R[edx]+R[eax]*2+8→R[eax] |
| movl %eax,%ebx | mov dword ptr ebx, eax | 长度为4字节的R[eax]→R[ebx] |

注：R[]表示寄存器r的内容，M[addr]表示主存单元addr的内容，→或←表示信息传送方向。

两种汇编格式的相互转换并不复杂，但历年统考真题采用的均是Intel格式。

### 3. 常用指令

汇编指令通常可分为数据传送指令、算术和逻辑运算指令和控制流指令，下面以Intel格式为例，介绍一些常用的指令。以下用于操作数的标记分别表示寄存器、内存和常数。

<reg>：表示任意寄存器，若其后带有数字，则指定其位数，如<reg32>表示32位寄存器（eax,ebx,ecx,edx,esi,edi,esp或ebp）；<reg16>表示16位寄存器（ax,bx,cx或dx）；<reg8>表示8位寄存器（ah,al,bh，bl,ch,cl,dh,dl）。

<mem>：表示内存地址（如[eax]、[var+4]或dwordptr[eax+ebx]。

<con>：表示8位、16位或32位常数。<con8>表示8位常数；<con16>表示16位常数；<con32>表示32位常数。

> **命题追踪**　分析汇编指令对应的二进制代码（2010）
>
> x86中的指令机器码长度为1字节，对同一指令的不同用途有多种编码方式，比如mov指令就有28种机内编码，用于不同操作数类型或用于特定寄存器，例如，

#机器码为B8H

movax,<conl6>

#机器码为BOH

moval,<con8>

mov<reg16>,<regl6>/<mem16>

#机器码为89H

mov<reg8>/<mem8>,<reg8>

#机器码为8AH

#机器码为8BH

mov<regl6>/<mem16>,<reg16>

> **命题追踪**　模仿写出简单语句的机器级指令（2012）

#### （1）数据传送指令

1）mov指令。将第二个操作数（寄存器的内容、内存中的内容或常数值）复制到第一个操作数（寄存器或内存）。

其语法如下：

mov <reg>,<reg>

mov<reg>,<mem>

mov <mem>,<reg>

mov<reg>,<con>

mov<mem>,<con>举例：

#将ebx值复制到eax

mov eax, ebx

mov byte ptr [var], 5

#将5保存到var值指示的内存地址的一字节中

双操作数指令的两个操作数不能都是内存，即mov指令不能用于直接从内存复制到内存，若需在内存之间复制，可先从内存复制到一个寄存器，再从这个寄存器复制到内存

2）push指令。将操作数压入内存的栈，常用于函数调用。ESP是栈顶，入栈前先将ESP值减4（栈增长方向与内存地址增长方向相反），然后将操作数压入ESP指示的地址。

其语法如下：

push <reg32>

push <mem>

push<con32>举例（注意，栈中元素固定为32位）：

#将eax值入栈

push eax

push [var]

#将var值指示的内存地址的4字节值入栈

3）pop指令。与push指令相反，pop指令执行的是出栈工作，出栈前先将ESP指示的地址中的内容出栈，然后将ESP值加4

其语法如下：

pop eax

#弹出栈顶元素送到eax

pop[ebx]

#弹出栈顶元素送到ebx值指示的内存地址的4字节中

#### （2）算术和逻辑运算指令

1）add/sub指令。add指令将两个操作数相加，相加的结果保存到第一个操作数中。sub指令用于两个操作数相减，相减的结果保存到第一个操作数中。

它们的语法如下：

add <reg>,<reg>/ sub <reg>,<reg>

add<reg>,<mem>/sub<reg>,<mem>

add <mem>,<reg>/sub <mem>,<reg>

add<reg>,<con>/sub<reg>,<con>

add <mem>,<con>/sub<mem>,<con>举例：

sub eax,10

#eax←eax-10

add byte ptr [varl,10

#10 与var值指示的内存地址的一字节值相加，并将结果

#保存在var值指示的内存地址的字节中

2）inc/dec指令。inc、dec指令分别表示将操作数自加1、自减1

它们的语法如下：

inc <reg> / dec <reg>

inc<mem>/dec<mem>

举例：

#eax值自减1

dec eax

inc dword ptr [var]

#var值指示的内存地址的4字节值自加1

3）imul指令。有符号整数乘法指令，有两种格式：①两个操作数，将两个操作数相乘，将结果保存在第一个操作数中，第一个操作数必须为寄存器：②三个操作数，将第二个和第三个操作数相乘，将结果保存在第一个操作数中，第一个操作数必须为寄存器

其语法如下：

imul<reg32>,<reg32>

imul<reg32>,<mem>

imul<reg32>,<reg32>,<con>

imul<reg32>,<mem>,<con>举例：

imul eax,[var]

#eax←eax*[var]

imul esi,edi,.25

#esi←edi *25

乘法操作结果可能溢出，则编译器置溢出标志OF=1，以使CPU调出溢出异常处理程序。

4）idiv指令。有符号整数除法指令，它只有一个操作数，即除数，而被除数则为edx:eax中的内容（共64位），操作结果有两部分：商和余数，商送到eax，余数则送到edx

其语法如下：

idiv<reg32>

idiv<mem>举例：

idiv ebx

idiv dword ptr [var]

5）and/or/xor指令。and、or、xor指令分别是逻辑与、逻辑或、逻辑异或操作指令，用于操作数的位操作，操作结果放在第一个操作数中。

它们的语法如下：

and <reg>,<mem>/

or<reg>,<mem>/xor<reg>,<mem>

and<reg>,<con>/

or <reg>,<con> /xor <reg>,<con>

and<mem>,<con>/or<mem>,<con>/xor<mem>,<con>举例：

and eax,lOfH

#将eax中的前28位全部置为0，最后4位保持不变

xor edx, edx

#置edx中的内容为0

6）not指令。位翻转指令，将操作数中的每一位翻转，即0→1、1→0

其语法如下：

not <reg>

not <mem>举例：

notbyte ptr [var]

#将var值指示的内存地址的一字节的所有位翻转

7）neg指令。取负指令

其语法如下：

neg <reg>

neg <mem>举例：

neg eax

#eax←-eax

8）shl/shr指令。逻辑移位指令，shl为逻辑左移，shr为逻辑右移，第一个操作数表示被操作数，第二个操作数指示移位的位数

它们的语法如下：

shl<reg>,<con8>/shr<reg>,<con8>

shl<mem>,<con8>/shr<mem>,<con8>

shl<reg>,<cl>/shr<reg>,<cl>

shl<mem>,<ci>/shr<mem>,<cl>举例：

#将eax值左移1位

shl eax, 1

shr ebx,cl

#将ebx值右移n位（n为cl中的值）

#### （3）控制流指令

x86处理器维持着一个指示当前执行指令的指令指针（IP），当一条指令执行后，此指针自动指向下一条指令。IP寄存器不能直接操作，但可以用控制流指令更新。通常用标签（label）指示程序中的指令地址，在x86汇编代码中，可在任何指令前加入标签。例如，mov esi,[ebp+8]

begin: xor ecx, ecx

moveax,[esi]这样就用begin指示了第二条指令，控制流指令通过标签就可以实现程序指令的跳转。

> **命题追踪**　无条件转移指令的指令格式（2021）
>
> 1）jmp指令。jmp指令控制IP转移到label所指示的地址（从label中取出指令执行）。其语法如下：

jmp<label>举例：

jmp begin

#转跳到begin标记的指令执行

条件转移指令与标志位的结合（2013）

> **命题追踪**　2）jcondition指令。条件转移指令，依据CPU状态字中的一系列条件状态转移。CPU状态
>
> 字中包括指示最后一个算术运算结果是否为0，运算结果是否为负数等。

其语法如下：

je<label> (jump when equal)

jz <label> (jump when last result was zero)

jne<label>(jump when not equal)

jg<label> (jump when greater than)

jge <label> (jump when greater than or equal to)

jl<label> (jump when less than)

jle <label>(jump when less than or equal to)举例：

cmp eax, ebx

jle done

#若eax值<=ebx值，则跳转到done执行：否则执行下一条指令

3）cmp/test指令。cmp指令的功能相当于sub指令，用于比较两个操作数的值。test指令的功能相当于and指令，对两个操作数进行逐位与运算。与sub和and指令不同的是，这两类指令都不保存操作结果，仅根据运算结果设置CPU状态字中的条件码

其语法如下：

cmp <reg>,<reg>/ test<reg>,<reg>

cmp <reg>,<mem>/test<reg>,<mem>

cmp<mem>,<reg>/test<mem>,<reg>

cmp<reg>,<con>/test<reg>,<con>cmp和test指令通常和jcondition指令搭配使用，举例：

cmp dword ptr [var],10

#将var指示的主存地址的4字节内容，与10比较

jne loop

#若相等则继续顺序执行：否则跳转到loop处执行

test eax,eax

#测试eax是否为零

jz xxxx

#为零则置标志zF为1，转跳到xxxx处执行

> **命题追踪**　call指令的功能（2019）
>
> 4）call/ret指令。分别用于实现子程序（过程、函数等）的调用及返回。

其语法如下：

call <label>

ret call指令首先将当前执行指令地址入栈，然后无条件转移到由标签指示的指令。与其他简单的跳转指令不同，call指令保存调用之前的地址信息（当call指令结束后，返回调用之前的地址）。ret指令实现子程序的返回机制，ret指令弹出栈中保存的指令地址，然后无条件转移到保存的指令地址执行。call和ret是程序（函数）调用中最关键的两条指令。

理解上述指令的语法和用途，可以更好地帮助读者解答相关题型。读者在上机调试C程序代码时，也可以尝试用编译器调试，以便更好地帮助理解机器指令的执行。

## 4.3.2 选择语句的机器级表示

常见的选择结构语句有if-then、lif-then-else等。编译器通过条件码（标志位）设置指令和各类转移指令来实现程序中的选择结构语句。条件码描述了最近的算术或逻辑运算操作的属性，可以检测这些寄存器来执行条件分支指令，最常用的条件码有CF、ZF、SF和OF。

常见的算术逻辑运算指令（add,subimul,or,and,shl,incdec,not，sal等）会设置条件码，还有cmp和test指令只设置条件码而不改变任何其他寄存器。

之前介绍的jcondition条件转跳指令，就是根据条件码ZF和SF来实现转跳的。

if-else语句的通用形式如下：

> if(testexpr)　·　thenstatement　·　else

else statement这里的testexpr是一个整数表达式，它的取值为0（假），或为非0（真）。两个分支语句（thenstatement或elsestatement）中只会执行一个。

这种通用形式可以被翻译成如下所示的goto语句形式：

t=test expr;

if(!t)

goto false;

then statement

goto done;

false:

else statement

done:

对于下面的C语言函数：

int get cont(int *pl,int*p2)(

if(p1>p2)

return *p2;

else

return *pl;

已知pl和p2对应的实参已被压入调用函数的栈帧，它们对应的存储地址分别为R[ebp]+8、R[ebp+12（EBP指向当前栈帧底部），返回结果存放在EAX中。对应的汇编代码为

moveax,dword ptr[ebp+8]

#R[eax]-M[R[ebp]+8],即R[eax]=p1

#R[edx]-M[R[ebp]+12]，即R[edx]=p2

mov

edx,dword ptr[ebp+12]

cmp

eax,edx

#比较p1和p2，即根据p1-p2的结果置标志

jbeL1

#若p1<=p2，则转标记L1处执行

#R[eax]-M[R[edx]],即R[eax]=M[p2]

mov

eax,dword ptr[edx]

#无条件跳转到标记L2执行

jmp

.L2

.L1:

eax,dword ptr [eax]

#R[eax]-M[R[eax]],即R[eax]=M[p1]

mov

L2 :

p1和p2是指针型参数，所以在32位机中的长度是dwordptr，比较指令cmp的两个操作数都应来自寄存器，因此应先将pl和p2对应的实参从栈中取到通用寄存器，比较指令执行后得到各个条件码，然后根据各条件码值的组合选择执行不同的指令，因此需要用到条件转移指令。

## 4.3.3 循环语句的机器级表示

> **命题追踪**　循环语句的机器级代码分析（2014、2017、2019、2023）
>
> 常见的循环结构语句有while、for和do-while。汇编中没有相应的指令存在，可以用条件测试和转跳组合起来实现循环的效果，大多数编译器将这三种循环结构都转换为do-while形式来产生机器代码。在循环结构中，通常使用条件转移指令来判断循环条件的结束。

#### （1）do-while循环

do-while语句的通用形式如下：

do

body_statement

while(testexpr);这种通用形式可以被翻译成如下所示的条件和goto语句：

loop:

body_statement

t=test expr;

if(t)

goto loopi也就是说，每次循环，程序会执行循环体内的语句，bodystatement至少会执行一次，然后执行测试表达式。若测试为真，则继续执行循环。

#### （2）while循环

while语句的通用形式如下：

while(test_expr)

body_statement与do-while的不同之处在于，第一次执行body_statement之前，就会测试testexpr的值，循环有可能中止。GCC通常会将其翻译成条件分支加do-while循环的方式。

用如下模板来表达这种方法，将通用的while循环格式翻译成do-while循环：

t=test_expr;

if(!t)

goto done;

do

body statement

while(testexpr);

done:相应地，进一步将它翻译成goto语句：

t=test_expr;

if(!t)

goto done;

loop:

body_statement

t=test_expri

if (t)

goto loop;

done:

#### （3）for循环

for循环的通用形式如下：

for(init expr;test expr;update expr)

body_statement这个for循环的行为与下面这段while循环代码的行为一样：

init expr;

while(testexpr)(

body_statement

update_expr;进一步把它翻译成goto语句：

init expr;

t=test_expr;

if(!t)

goto done;

loop:

body_statement

update_expr;

t=test expr;

if(t)

goto loop;

done:下面是一个用for循环写的自然数求和的函数：

int nsum for(int n)t

int i;

int result =0;

for（i=l;i<=n;i++）

result +=i;

return result;

这段代码中的for循环的不同组成部分如下：

init expr

i=1

i<=n

test_expr

update expr

i++

result +=i

body statement通过替换前面给出的模板中的相应位置，很容易将for循环转换为while或do-while循环将这个函数翻译为goto语句代码后，不难得出其过程体的汇编代码：

mov

ecx,dwordptr【ebp+8]#R[ecx]-M[R[ebp]+8],即R[ecx]=n

eax,0

#R[eax]-0,即result=0

mov

#R[edx]-1，即i=1

mov

edx,1

#Compare R[edx]：R[ecx]，即比较i:n

> cmp　·　edx,ecx　·　jg

.L2

#If greater，转跳到L2执行

.L1:

#loop

add

eax,edx

#R[eax]←R[eax]+R[edx]，即result+=i

add

edx,1

#R[edx]-R[edx]+1,即i++

cmp

edx,ecx

#比较R[edx]和R[ecx]，即比较i:n

jle.L1

#If less or equal，转跳到L1执行

.L2:已知n对应的实参已被压入调用函数的栈帧，其对应的存储地址为R[ebp]+8，过程nsumfor中的局部变量i和result被分别分配到寄存器EDX和EAX中，返回参数在EAX中。

## 4.3.4 过程调用的机器级表示

前面提到的call/ret指令主要用于过程调用，它们都属于一种无条件转移指令。

假定过程P（调用者）调用过程Q（被调用者），过程调用的执行步骤如下：1P将入口参数（实参）放到Q能访问到的地方。

2）P将返回地址存到特定的地方，然后将控制转移到Q。

3）Q保存P的现场（通用寄存器的内容），并为自己的非静态局部变量分配空间。

4）执行过程Q。

5）Q恢复P的现场，将返回结果放到P能访问到的地方，并释放局部变量所占空间。6Q取出返回地址，将控制转移到P。

步骤2是由call指令实现的，步骤6通过ret指令返回到过程P。在上述步骤中，需要为入口参数、返回地址、过程P的现场、过程Q的局部变量、返回结果找到存放空间。

用户可见寄存器数量有限，调用者和被调用者需共享寄存器，若直接覆盖对方的寄存器，则会导致程序出错。因此有如下规范：寄存器EAX、ECX和EDX是调用者保存寄存器，当P调用Q时，若Q需用到这些寄存器，则由P将这些寄存器的内容保存到栈中，并在返回后由P恢复它们的值。寄存器EBX、ESI、EDI是被调用者保存寄存器，当P调用Q时，Q必须先将这些寄存器的内容保存在栈中才能使用它们，并在返回P之前先恢复它们的值。

每个过程都有自己的栈区，称为栈帧，因此，一个栈由若干栈帧组成，寄存器EBP指示栈的起始位置，寄存器ESP指示栈顶，栈从高地址向低地址增长。过程执行时，ESP会随着数据的入栈而动态变化，而EBP固定不变。当前栈帧的范围在EBP和ESP指向的区域之间。下面用一个简单的C语言程序来说明过程调用的机器级实现。

int add(int x, int y)(

return xtyi

int caller()(

int templ=125;

int temp2=80;

int sum=add(templ,temp2);

return sum;

经GCC编译后，caller过程对应的代码如下（#后面的文字是注释）：caller:

dqe usnd

> mov　·　ebp,esp　·　sub　·　esp,24　·　mov

[ebp-12],125

#M[R[ebp]-12]-125,即temp1=125

mov

[ebp-8],80

#M[R[ebp]-8]←80,即temp2=80

Aoul

eax,dword ptr [ebp-8]

#R[eax]-M[R[ebp]-8],即R[eax]=temp2

mov

[esp+4],eax

#M[R[esp]+4]-R[eax]，即temp2 入栈

mov

eax,dword ptr [ebp-12] #R[eax]+M[R[ebp]-12], 即R[eax]=templ

mov

[esp],eax

#M[R[esp]]-R[eax]，即templ入栈

call

add

#调用add，将返回值保存在eax中

#M[R[ebp]-4]-R[eax]，即add返回值送sum

mov

[ebp-4],eax

eax,dword ptr [ebp-4] #R[eax]-M[R[ebp]-4]，即sum作为返回值

mov

leave

ret图4.12给出了caller栈帧的状态，假定caller被过程P调用。执行第4行的指令后，ESP所指的位置如图中所示，可以看出GCC为caller的参数分配了24字节的空间。从汇编代码中可以看出，caller中只使用了调用者保存寄存器EAX，没有使用任何被调用者保存寄存器，因此在caller栈帧中无须保存除EBP外的任何寄存器的值；caller有三个局部变量templ、temp2和sum，皆被分配在栈帧中；在用call指令调用add函数之前，caller先将入口参数从右向左依次将temp2 和templ的值（即80 和125）保存到栈中。在执行call指令时再把返回地址压入栈中。此外，在最初进入caller时，还将EBP的值压入了栈，因此caller的栈帧中用到的空间占4+12+8+4=28字节。但是，caller的栈帧共有4+24＋4=32字节，其中浪费了4字节的空间（未使用）。这是因为GCC为保证数据的严格对齐而规定每个函数的栈帧大小必须是16字节的倍数。

call指令执行后，add函数的返回参数存放在EAX中，因此call指令后面的两条指令中，指令“mov[ebp-4],eax”将add的结果存入sum变量的存储空间，该变量的地址为R[ebp]-4；指令“mov eax,dword ptr [ebp-4]”将sum变量的值作为返回值送到寄存器EAX中。

EBP在P中的旧值

![图4.12 caller和add的栈帧](img/fig4-12.png)

*图4.12 caller和add的栈帧*

在执行ret指令之前，应将当前栈帧释放，并恢复旧EBP的值，上述第14行leave指令实现了这个功能，leave指令功能相当于以下两条指令的功能：

mov esp, ebp

pop ebp其中，第一条指令使ESP指向当前EBP的位置，第二条指令执行后，EBP恢复为P中的旧值，并使ESP指向返回地址。

执行完leave指令后，ret指令就可从ESP所指处取返回地址，以返回P执行。当然，编译器也可通过pop指令和对ESP的内容做加法来进行退栈操作，而不一定要使用leave指令。

add过程经GCC编译并进行链接后，对应的代码如下所示：

8048469:55

dqa usnd

804846a:89 e5

mov

ebp,esp

804846c:8b 45 0c

mov

eax,dword ptr [ebp+12]

804846f:8b 55 08

edx,dword ptr [ebp+8]

mov

8048472:8d 04 02

lea

eax,[edxteax]

> 8048475:5d　·　dod　·　dqe　·　8048476:c3　·　ret

通常，一个过程对应的机器级代码都有三个部分：准备阶段、过程体和结束阶段。

上述第1、2行的指令构成准备阶段的代码段，这是最简单的准备阶段代码段，它通过将当前栈指针ESP传送到EBP来完成将EBP指向当前栈帧底部的任务，如图4.12所示，EBP指向add栈帧底部，从而可以方便地通过EBP获取入口参数。这里add的入口参数x和y对应的值（125和80）分别在地址为R[ebp]+8、R[ebp]+12的存储单元中。

上述第3、4、5行的指令序列是过程体的代码段，过程体结束时将返回值放在EAX中。这里好像没有加法指令，实际上第5行lea指令执行的是加法运算R[edx]+R[eax]=x+y。上述第6、7行的指令序列是结束阶段的代码段，通过将EBP弹出栈帧来恢复EBP在caller过程中的值，并在栈中退出add过程的栈帧，使得执行到ret指令时栈顶中已经是返回地址。这里的返回地址应该是caller代码中第12 行的指令“mov[ebp-4],eax”的地址。

add过程中没有用到任何被调用者保存寄存器，没有局部变量，此外，add是一个被调用过程，并且不再调用其他过程，因此也没有入口参数和返回地址要保存，因此，在add的栈帧中除了需要保存EBP，无须保留其他任何信息。

## 4.3.5 本节习题精选

**一、单项选择题**

01. 假设R[ax]=FFE8H，R[bx]=7FE6H，执行指令“add ax,bx”后，寄存器的内容和各标志的变化为（）。

=Z ‘= ‘O=S = =[= = == =[O=Z= O=S ‘O=O =[D. R[bx]=7FCEH, OF =0, SF= 0, CF=1, ZF =0

02. 假设R[ax]=7FE6H，R[bx]=FFE8H，执行指令“sub bx,ax”后，寄存器的内存和各标志的变化为（）。

A. R[ax]= 8002H, OF =0, SF =1, CF =1, ZF=0 O=Z ‘O= = S ‘=O H008 =[x 0= Z ‘O= ‘=S ‘=OH08=[x= Z O= ‘=S=O HZ008=[X

03. 某计算机的数据采用小端方式存储，减法指令“sub ax, imm”的功能为（ax）-imm一→ax,imm表示立即数，该指令对应的十六进机器码为2dxxxx（从左到右以字节为单位由低地址到高地址），其中xxxx对应imm的机器码，若imm=-3，(ax)=7，则该指令对应的机器码和执行后OF标志位的值分别为（）。

A. 2DFFFDH, 0  
B. 2DFFFDH, 1  
C. 2DFDFFH, 0  
D. 2DFDFFH, 1

04. 某C语言程序中对数组变量b的声明为“int b[10][5]”，有一条for语句如下：for(i=0;i<10;i++)

for(j=0;j<5;j++)

sum+=b[i][j];假设执行到“sum+=b[i][i];”时，sum的值在eax中，b[il[O]所在的地址在edx中，j在esi中，则“sum+=b[il[il;”所对应的指令（Intel格式）可以是（）。

A. add dword ptr eax, [edx+esi*4]  
B. add dword ptr eax, [edx+esi*4]  
C. add dword ptr eax, [edx+esi*2]  
D. add dword ptr eax, [esi+edx*2]  

05. 假设R[eax]=080480B4H,R[ebx]=00000011H,M[080480F8H]= 000000B0H，执行指令“imul eax,[eax+ebx*4],-16”后，寄存器或存储单元的内容变为（）。

A. R[eax]=00000B00H  
B. M[080480F8H] = 00000B00H  
C. R[eax]=FFFFF500H  
D. M[080480F8H]=FFFFF500H

06. 程序P中有两个变量i和j，被分别分配在寄存器eax和edx中，P中语句“if(i<j){…}”对应的指令序列如下（左边为指令地址，中间为机器代码，右边为汇编指令），其中jle指令的偏移量为Od：804846a

39c2

cmp dword ptr edx,eax 804846c

7e Od

jlexxxxxxxx若执行到804846aH处的cmp指令时，i=105，j=100，则jle指令执行后将会转到（）处的指令执行。

A. 8048461H  
B. 804846eH  
C. 8048479H  
D. 804847bH

07. 假定全局数组a的声明为double*a[8]，a的首地址为80498c0H，变量i被分配在寄存器ecx中，现要将a[ij取到eax相应宽度的寄存器中，则所用的汇编指令是（）。

A. moveax,[ecx*4+80498c0H]  
B. mov

eax,ecx*4+80498c0H

C. mov eax,[ecx*8+80498c0H]  
D. mov

eax,ecx*8+80498c0H

08. 子程序调用指令的完整功能是（）。

A. 改变堆栈指针SP的值  
B. 改变程序计数器PC的值  
C. 改变程序计数器PC的值和堆栈指针SP的值  
D. 改变地址寄存器的值

09. 下列关于选择结构语句“if(comp_A)thenstatementBelsestatement_C”对应的机器级代码表示的叙述中，错误的是（）。

A. 一定包含一条无条件转移指令  
B. 一定包含一条条件转移指令（分支指令）  
C. 计算comp_A的代码段一定在条件转移指令之前  
D. 对应statementB的代码一定在对应statementC的代码之前

10. 下列关于循环结构语句的机器级代码表示的叙述中，错误的是（）。

A. 一定至少包含一条条件转移指令  
B. 不一定包含无条件转移指令  
C. 循环结束条件可以用一条比较指令CMP来实现  
D. 循环体内执行的指令不包含条件转移指令

11. 下列有关调用指令（转子指令）的叙述中，错误的是（）。

A. 与高级语言源程序中的过程调用相对应，一次过程调用对应一条调用指令  
B. 指令执行时必须保留返回地址，调用指令随后一条指令的地址是返回地址  
C. 嵌套调用时返回地址通常保存在栈中，非嵌套调用时可保存在特定寄存器中  
D. 指令执行时将无条件转移至小目标地址处，转移目标地址无须在指令中明显给出

12. 假设P为调用过程，Q为被调用过程，程序在32位x86处理器上执行，以下是C语言程序中过程调用所涉及的操作：①过程Q保存P的现场，并为非静态局部变量分配空间过程P将实参存放到Q能访问到的地方过程P将返回地址存放到特定处，并转跳到Q执行过程Q取出返回地址，并转跳回到过程P执行过程Q恢复P的现场，并释放局部变量所占空间③执行过程Q的函数体过程调用的正确执行步骤是（）。

A. ②-③-0-0-?-?  
B. 2-3-0-4-6-5  
C. 2-?-0-6-5-0  
D. （原书选项内容 OCR 缺失）

**二、综合应用题**

01. 【2017统考真题】在按字节编址的计算机M上，fI的部分源程序（阴影部分）如下。将fl中的int都改成float，可得到计算f(n）的另一个函数f2。

int fl(unsigned n)t intsum=l,power=l;for(unsignedi=0;i<=n-1,i++)(power *=2;sum += power;return sum;对应的机器级代码（包括指令的虚拟地址）如下：

int fl( unsigned n)

push ebp

for(unsigned i=0;i<= n -l;i++)

0040105E

394DF4

cmp dword ptr [ebp-OCh],ecx

power * = 2;

DI E2

shl

edx,1

return sum;

0040107F

C3

ret其中，机器级代码行包括行号、虚拟地址、机器指令和汇编指令。

1）计算机M是RISC还是CISC？为什么？

2）fl的机器指令代码共占多少字节？要求给出计算过程。

3）第20条指令cmp通过i减n-1实现对i和n-1的比较。执行fl(0）的过程中，当i=0时，cmp指令执行后，进位/借位标，志CF的内容是什么？要求给出计算过程。

4）第23条指令shl通过左移操作实现了power*2运算，在f2中能否用shl指令实现power*2？为什么？

02. 【2019统考真题】已知f（n）=nl=nx（n-1）×（n-2）×……x2×l，计算n的C语言函数fl的源程序（阴影部分）及其在32位计算机M上的部分机器级代码如下：int

fi(intn)t

push

if (n>1)

cmp

dword ptr [ebp+8],1

> 0040101C　·　7E　·　jle

f1+35h（00401035）

returnn*fl(n-l);

0040101E

8B

eax，dwordptr[ebp+8]

> mov　·　E801　·　sub　·　eax,1　·　push　·　eax　·　E8　·　D6

FF FF FF

call

00401000

OF AF

> c1　·　eax,ecx　·　jmp

f1+3Ah（0040103a）

EB

else return

> B8　·　mov　·　eax,1　·　3B　·　EC　·　cmp　·　ebp,esp　·　0040104A

> C3

ret其中，机器级代码行包括行号、虚拟地址、机器指令和汇编指令，计算机M按字节编址，int型数据占32位。请回答下列问题：1计算10需要调用函数fl多少次？执行哪条指令会递归调用f1？

2）上述代码中，哪条指令是条件车专移指令？哪几条指令一定会使程序跳转执行？

3）根据第16行的call指令，第17行指令的虚拟地址应是多少？已知第16行的call指令采用相对寻址方式，该指令中的偏移量应是多少（给出计算过程）？已知第16行的call指令的后4字节为偏移量，M是采用大端方式还是采用小端方式？

4）(13）=6227020800，但f1(13）的返回值为1932053504，为什么两者不相等？要使f1(13）能返回正确的结果，应如何修改fl的源程序？

5）第19行的imul指令（有符号整数乘）的功能是R[eax]-R[eax]xR[ecx]，当乘法器输出的高、低32位乘积之间满足什么条件时，溢出标志OF=1？要使CPU在发生溢出时转异常处理，编译器应在imul指令后加一条什么指令？

03. 【2019统考真题】对于题2，若计算机M的主存地址为32位，采用分页存储管理方式，页大小为4KB，则第1行的push指令和第30行的ret指令是否在同一页中（说明理由）？若指令Cache有64行，采用4路组相联映射方式，主存块大小为64B，则32位主存地址中，哪几位表示块内地址？哪几位表示Cache组号？哪几位表示标记（tag）信息？读取第16行的call指令时，只可能在指令Cache的哪一组中命中（说明理由）？

04. 【2023统考真题】某C语言程序段在计算机M上的部分机器级代码如下，数组a的定义为“inta[24][64]”，每个机器级代码行中依次包含指令序号、虚拟地址、机器指令和汇编指令。

for（i=0,i<24;it+）

C745F800000000

mov [ebp-8], 0

EB09

jmp 00401084h 0040107B

8B55F8

mov eax, [ebp-8]

7D32

jge 004010bch

for（j=0,j<64;j++）0040108A

C745FC00000000

mov[ebp-4], 0

a可j=10 004010AE

C78482002042000A000000

mov[ecx+edx*4+00422000h],0Ah

请回答下列问题。

1）第20条指令的虚拟地址是多少？

2）已知第2条jmp和第7条jge都是跳转指令，其操作码分别是EBH和7DH，跳转目

标地址分别为00401084H、004010BCH，这两条指令都采用什么寻址方式？给出第

2条指令jmp的跳转目标地址计算过程。

3）已知第19条mov指令的功能为“a[illi]10”，其中ecx和edx为寄存器名，00422000H

是数组a的首地址，指令中源操作数采用什么寻址方式？已知edx中存放的是变量j,ecx中存放的是什么？根据该指令的机器码判断M采用的是大端还是小端方式。

4）第一次执行第19条指令时，取指令过程中是否会发生缺页异常？为什么？

## 4.3.6 答案与解析

**一、单项选择题**

**01. C**

该指令是Intel格式，add指令的目的寄存器为ax。add指令的补码加法过程为1111 11111110 1000+0111111111100110=(1)0111111111001110（7FCEH），两个操作数的符号不同，必然不会溢出，OF=O；结果的符号位为O，SF=0；有进位，CF=C④ Sub=1④0=l；非0，ZF=0。

> **注意**　无论是无符号数还是有符号数，都以二进制代码形式无差别地存放在计算机内。即便两个有符号数相加，也会导致CF的变动，只是CF值对有符号数运算是没有意义的。同理，两个无符号数相加，也会导致OF和SF的变动，只是OF值和SF值仅对有符号数运算有意义。

**02. B**

该指令是Intel格式，sub指令的目的寄存器为bx。sub减法运算用补码加法实现，被减数+减数逐位取反 +1=1111 11111110 1000+1000 0000 0001 1001+1=(1)1000 0000 0000 0010(8002H)，两个操作数的符号位都是1，结果的符号位也是1，无溢出，OF=0；结果为负数，SF=1;=====

**03. C**

imm的值为-3，转换成二进制为1111111111111101B，即FFFDH，因为该计算机采用小端存储，先存储低位字节，所以该指令对应的机器码为2DFDFFH，OF是有符号数运算的溢出标志位，7-(-3)显然没有溢出，因此OF标志位为 0。

**04. A**

b[i[O]所在的地址在edx中，j在esi中，一个数组元素占 4字节，所以b[i[i]的地址为R[edx]+R[esi*4，指令格式为Intel格式，第一个为目的操作数，第二个为源操作数，于是A正确。

**05. C**

指令的一个源操作数在内存单元中，地址为R[eax]+R[ebx]*4=080480B4H+00000011H*4=080480F8H。指令的功能是R[eax]+M[080480F8H*(-16)=(-000000B0H)<<4 =FFFFFF50H<<4=FFFFF500H。目的操作数保存在eax中，所以主存单元080480F8H中的内容不会改变。

**06. D**

i=105，j=100，即edx的内容为100，eax的内容为105，cmp指令就是对这两个数做减法，显然100<105，满足jle指令小于或等于的条件，jle指令长度为2字节，所以jle指令执行后将转移到当前PC值+偏移量=84846cH+2+0dH=804847bH处执行。

**07. C**

每个double型的数组元素占8字节，数组a的首地址为80498c0H，i存储在ecx中，所以a[i在主存中的地址可表示为[ecx*8+80498c0H]，因此汇编指令可以是moveax,[ecx*8+80498c0H]。

**08. C**

子程序调用指令需要将程序断点保存至堆栈，这个过程会改变SP的值，同时也会改变PC的值以跳转到子程序执行。

**09. D**

在if语句的机器级代码中，comp_A后面紧接着有一个条件跳移指令，条件成立则转跳到statement_B，statement_B中有一个无条件跳移指令，会转跳到if-else的下一条语句，A、B和C正确。statement B不一定在statement C之前，这取决于条件转移指令的类型和方向，D错误。

**10. D**

循环结构循环体内最后会有一条条件转移指令，判断是否跳出循环，可以用比较指令（CMP）来实现，A和C正确，D错误。循环结构不一定包含无条件转移指令，B正确。

**11. D**

为了能保证从被调用过程返回到调用过程继续执行，必须确定并保存返回地址，这个地址是调用指令随后的指令的地址，返回地址只能由调用指令来计算并保存，因为执行调用指令后就跳转到了被调用过程，因此无法获取返回地址。为了保证嵌套调用时能够返回到调用过程，必须将返回地址压栈，若不压栈而保存在特定寄存器中，则后面执行的调用指令会将前面调用指令保存的返回地址覆盖掉。调用指令执行时将无条件转移到目标地址处，这个目标地址就是被调用过程第一条指令的地址，它一定在调用指令中明显给出，因此D错误。

**12. C**

过程调用的具体过程已在4.3.4节中介绍。

**二、综合应用题**

**01. 【解答】**

1）M为CISC。M的指令长短不一，不符合RISC指令系统的特点。

2）fl的机器代码占96B。因为fl的第一条指令“pushebp”所在的虚拟地址为00401020H，最后一条指令“ret”所在的虚拟地址为0040107FH，所以f的机器指令代码长度为0040 107FH - 0040 1020H + 1 = 60H= 96B。

3）CF=1。cmp指令实现i与n-1的比较功能，进行的是减法运算。在执行fl(O）的过程中，n=0，当i=0时，i=0000 0000H，并且n-1=FFFFFFFFH。因此，执行第20条指令时，在补码加/减运算器中执行“0减FFFFFFFFH”操作，即00000000H+00000000H+1=0000 000IH，此时进位输出Cou=0，低位进位Sub=1，CF=Cout ④ Sub=0④1=1。

4)f2 中不能用shl指令实现power *2。因为shl指令把一个整数的所有有效数位整体左移，而f2中的变量power是float型，其机器数中不包含最高有效数位，但包含了阶码部分，将真作为一个整体左移时并不能实现“乘以2”的功能，因此f2中不能用shl指令实现power*2。浮点数运算比整型运算要复杂，耗时也较长。

**02. 【解答】**

1）计算10需要调用函数f1共10次，执行第16行的call指令会递归调用fl。

2）第12行的ile指令是条件转移指令，其含义为小于或等于时转移，本行代码的意义为：当n≤1时，跳转至地址00401035H。第16 行的call指令为函数调用指令，第20行的jmp指令为无条件转移指令，第30行的ret指令为子程序的返回指令，这三条指令一定会使程序跳转执行。

3）在计算机M上按字节编址，第16行的call指令的虚拟地址为00401025H，长度为5字节，因此第17行的指令的虚拟地址为00401025H+5=0040102AH。第16行的call指令采用相对寻址方式，即目标地址=(PC)+偏移量，call指令的目标地址为00401000H,所以偏移量=目标地址－(PC)=00401000H-0040102AH=FFFFFFD6H。根据第16行的call指令的偏移量字段为D6FFFFFF，可以确定M采用小端方式。

4）因为13=6227020800，其结果超出了32位int型数据可表示的最大范围，因此13的返回值是一个发生了溢出的错误结果。为使fl(13）能返回正确结果，可将函数fl的返回值类型改为double（或longlong，或longdouble，或float）类型。

5）若乘积的高33位不全为0或不全为1，则OF=1。编译器应在imul指令后加一条“溢出自陷指令”，使得CPU自动查询溢出标志OF，当OF=1时调出“溢出异常处理程序”。

**03. 【解答】**

因为页大小为4KB，所以虚拟地址的高20位为虚拟页号。第1行的push指令和第30行的ret指令的虚拟地址的高20位都是00401H，因此两条指令在同一页中。

指令Cache有64块，采用4路组相联映射方式，因此指令Cache共有64/4=16组，Cache组号共4位。主存块大小为64B，因此块内地址为低6位。综上所述，在32位主存地址中，低6位为块内地址，中间4位为组号，高22位为标记。

因为页大小为4KB，所以虚拟地址和物理地址的最低12位完全相同，因此call指令虚拟地址00401025H中的025H=000000100101B为物理地址的低12位，对应的7～10位为组号，因此对应的Cache组号为0。

**04. 【解答】**

1）第19条指令的虚拟地址为004010AEH，且第19条指令占11字节，因此第20条指令的

2）第2条指令的虚拟地址为00401079H，占2字节，取该指令后，PC+2，变为0040107AH转移指令的目标地址为00401084H，因此偏移量为00401084H-0040107AH=09H，根据第2条指令的机器码可知，09H恰好是第2条指令给出的偏移量。第7条指令的分析同理。因此，第2条jmp和第7条jge指令都采用相对寻址方式。第2条指令jmp的跳转目标地址=00401079H+2（十进制）+09H=00401084H。

3）第19条指令的源操作数为0AH，直接在机器指令中（0A000000）给出，因此采用立即（数）寻址方式。数组a的一行有64个元素，每个元素占4字节，因此a[ijlij的地址应为00422000h+ix64×4+jx4=00422000h+ix256+jx4，根据汇编指令中给出的计算公式ecx+edx*4+00422000h可知，ecx中存放的是ix256。M采用小端方式。

4）第一次执行第19条指令时，取指令过程中不会发生缺页异常。因为第19条指令所在的该程序段都在页号为00401H的同一个页面中，执行第19条指令时，该页已在主存，因此取指令过程中不会发生缺页异常。
