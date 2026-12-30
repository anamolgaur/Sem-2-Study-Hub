/* SOOP Module 6: C practice set from Anamol's notes (programs and output questions), all checked with gcc */
COURSE.lessons.push({
  id: 'm6-6',
  mod: 6,
  title: 'C practice set: 11 programs and 16 output questions (from your notes)',
  min: 60,
  hy: true,
  html: String.raw`
<p class="lead">These are the C programs and "what is the output?" questions from your notes (29 December 2026). Every solution here was compiled with gcc, and each example output below is the real output. Try each one yourself first: the button opens it in the Code lab, where your answer is checked against several test cases.</p>
<div class="box note"><p class="t">How to use this page</p><p>For each program: read the task, write it in the Code lab, press <b>Submit</b>, and only then open the solution. For the output questions, work the answer out on paper, then open it. The quiz at the end asks all 16 output questions again, and they also appear in the Practice centre.</p></div>
<h2>Part 1: Programs</h2>
<p>Eleven short programs on <code>switch</code>, loops, digit tricks and patterns. These are the kind of 5-mark programs that appear in CAT-1.</p>
<h3>Animal attributes</h3>
<p>Read a letter for the animal, then its values. Deer (<code>D</code>/<code>d</code>): distance = 343 × time. Bear (<code>B</code>/<code>b</code>): weight = footprint size × 5.0. Bird (<code>F</code>/<code>f</code>): altitude = flying pattern × distance. Print to two decimal places, or <code>Invalid</code> for any other letter.</p>
<div class="tw"><table><tr><th class="l">Input</th><th class="l">Output</th></tr><tr><td class="l"><code>D<br>2.5</code></td><td class="l"><pre style="margin:0"><code>Distance: 857.50 m</code></pre></td></tr><tr><td class="l"><code>b<br>12</code></td><td class="l"><pre style="margin:0"><code>Weight: 60.00 lb</code></pre></td></tr></table></div>
<p><a class="btn" href="../code.html#prob=cp-animal">✎ Solve it in the Code lab</a></p>
<div class="reveal"><button type="button" class="btn">Show the solution</button><div hidden><pre><code>#include &lt;stdio.h&gt;

int main(void)
{
    char mode;
    double T, S, P, D;
    scanf(" %c", &amp;mode);
    switch (mode)
    {
        case 'D':
        case 'd':
            scanf("%lf", &amp;T);
            printf("Distance: %.2f m\n", 343 * T);
            break;
        case 'B':
        case 'b':
            scanf("%lf", &amp;S);
            printf("Weight: %.2f lb\n", S * 5.0);
            break;
        case 'F':
        case 'f':
            scanf("%lf %lf", &amp;P, &amp;D);
            printf("Altitude: %.2f m\n", P * D);
            break;
        default:
            printf("Invalid\n");
    }
    return 0;
}</code></pre><p><b>How it works:</b> <code>scanf(" %c", ...)</code> has a space before <code>%c</code> so it skips any leftover newline. Two <code>case</code> labels with no statements between them (<code>'D'</code> and <code>'d'</code>) share one block: that is how upper and lower case are both accepted. Each case reads only the values it needs, and <code>break</code> stops it falling into the next case.</p></div></div>
<h3>Alternating character groups</h3>
<p>Read two characters and N. Print N groups separated by single spaces, alternating between the characters, where group i has i copies. No extra space at the end.</p>
<div class="tw"><table><tr><th class="l">Input</th><th class="l">Output</th></tr><tr><td class="l"><code>A B 4</code></td><td class="l"><pre style="margin:0"><code>A BB AAA BBBB</code></pre></td></tr><tr><td class="l"><code>* # 1</code></td><td class="l"><pre style="margin:0"><code>*</code></pre></td></tr></table></div>
<p><a class="btn" href="../code.html#prob=cp-groups">✎ Solve it in the Code lab</a></p>
<div class="reveal"><button type="button" class="btn">Show the solution</button><div hidden><pre><code>#include &lt;stdio.h&gt;

int main(void)
{
    char char1, char2;
    int i, j, N;
    scanf(" %c %c %d", &amp;char1, &amp;char2, &amp;N);
    for (i = 1; i &lt;= N; i++)
    {
        char ch = (i % 2 == 0) ? char2 : char1;
        for (j = 1; j &lt;= i; j++)
            printf("%c", ch);
        if (i &lt; N)
            printf(" ");
    }
    return 0;
}</code></pre><p><b>How it works:</b> The outer loop picks the group number i. The ternary <code>(i % 2 == 0) ? char2 : char1</code> chooses the character: odd groups use the first, even groups the second. The inner loop prints it i times. The space is printed only <code>if (i &lt; N)</code>, so there is none after the last group.</p></div></div>
<h3>Language learning priority</h3>
<p>Read a country code, then one value. Use <code>switch</code>. France (1): <code>High</code> if the English-speaking population is below 50%. Japan (2): <code>High</code> if life expectancy is above 80 years. Brazil (3): <code>High</code> if the urban population is above 80%. Otherwise <code>Low</code>.</p>
<div class="tw"><table><tr><th class="l">Input</th><th class="l">Output</th></tr><tr><td class="l"><code>1<br>45.5</code></td><td class="l"><pre style="margin:0"><code>Priority: High</code></pre></td></tr><tr><td class="l"><code>2<br>78</code></td><td class="l"><pre style="margin:0"><code>Priority: Low</code></pre></td></tr></table></div>
<p><a class="btn" href="../code.html#prob=cp-lang">✎ Solve it in the Code lab</a></p>
<div class="reveal"><button type="button" class="btn">Show the solution</button><div hidden><pre><code>#include &lt;stdio.h&gt;

int main(void)
{
    int cc;
    float N, A, P;
    scanf("%d", &amp;cc);
    switch (cc)
    {
        case 1:                 /* France: English-speaking population (%) */
            scanf("%f", &amp;N);
            if (N &lt; 50)
                printf("Priority: High");
            else
                printf("Priority: Low");
            break;
        case 2:                 /* Japan: life expectancy (years) */
            scanf("%f", &amp;A);
            if (A &gt; 80)
                printf("Priority: High");
            else
                printf("Priority: Low");
            break;
        case 3:                 /* Brazil: urban population (%) */
            scanf("%f", &amp;P);
            if (P &gt; 80)
                printf("Priority: High");
            else
                printf("Priority: Low");
            break;
        default:
            printf("Invalid");
    }
    return 0;
}</code></pre><p><b>How it works:</b> The <code>switch</code> picks the country, then an <code>if</code> inside each case compares the one value it reads. Each case needs its own <code>break</code>.</p><div class="box warn"><p class="t">Check against the original</p><p>The 80% limit for Brazil was hard to read in the handwritten notes, and the <code>Invalid</code> message is assumed.</p></div></div></div>
<h3>Sum of multiples below a limit</h3>
<p>Read a limit and two numbers. Add up every number less than the limit that is a multiple of either one.</p>
<div class="tw"><table><tr><th class="l">Input</th><th class="l">Output</th></tr><tr><td class="l"><code>10 3 5</code></td><td class="l"><pre style="margin:0"><code>23</code></pre></td></tr><tr><td class="l"><code>20 3 5</code></td><td class="l"><pre style="margin:0"><code>78</code></pre></td></tr></table></div>
<p><a class="btn" href="../code.html#prob=cp-multiples">✎ Solve it in the Code lab</a></p>
<div class="reveal"><button type="button" class="btn">Show the solution</button><div hidden><pre><code>#include &lt;stdio.h&gt;

int main(void)
{
    int limit, m1, m2, i, sum = 0;
    scanf("%d %d %d", &amp;limit, &amp;m1, &amp;m2);
    for (i = 1; i &lt; limit; i++)
    {
        if (i % m1 == 0 || i % m2 == 0)
            sum += i;
    }
    printf("%d", sum);
    return 0;
}</code></pre><p><b>How it works:</b> <code>i % m1 == 0</code> means m1 divides i exactly. With <code>||</code> a number like 15 (a multiple of both 3 and 5) is still added only once, because the <code>if</code> runs once per i. The loop uses <code>i &lt; limit</code>, so the limit itself is left out.</p><div class="box warn"><p class="t">Check against the original</p><p>If the question asks for multiples of <i>both</i> numbers, use <code>&amp;&amp;</code> instead of <code>||</code>.</p></div></div></div>
<h3>Sum of even and odd numbers</h3>
<p>Read a limit. Print the sum of the even numbers and the sum of the odd numbers up to it.</p>
<div class="tw"><table><tr><th class="l">Input</th><th class="l">Output</th></tr><tr><td class="l"><code>10</code></td><td class="l"><pre style="margin:0"><code>Sum of even numbers: 30
Sum of odd numbers: 25</code></pre></td></tr><tr><td class="l"><code>1</code></td><td class="l"><pre style="margin:0"><code>Sum of even numbers: 0
Sum of odd numbers: 1</code></pre></td></tr></table></div>
<p><a class="btn" href="../code.html#prob=cp-evenodd">✎ Solve it in the Code lab</a></p>
<div class="reveal"><button type="button" class="btn">Show the solution</button><div hidden><pre><code>#include &lt;stdio.h&gt;

int main(void)
{
    int limit, i;
    int even_sum = 0, odd_sum = 0;
    scanf("%d", &amp;limit);
    for (i = 1; i &lt;= limit; i++)
    {
        if (i % 2 == 0)
            even_sum += i;
        else
            odd_sum += i;
    }
    printf("Sum of even numbers: %d\n", even_sum);
    printf("Sum of odd numbers: %d", odd_sum);
    return 0;
}</code></pre><p><b>How it works:</b> One loop from 1 to the limit, with two running totals that both start at 0. <code>i % 2 == 0</code> sends each number to the right total.</p></div></div>
<h3>Sum of digits</h3>
<p>Read an integer N. If it is positive, print the sum of its digits. If it is zero or negative, print <code>Invalid input</code>.</p>
<div class="tw"><table><tr><th class="l">Input</th><th class="l">Output</th></tr><tr><td class="l"><code>276</code></td><td class="l"><pre style="margin:0"><code>Sum of digits: 15</code></pre></td></tr><tr><td class="l"><code>5</code></td><td class="l"><pre style="margin:0"><code>Sum of digits: 5</code></pre></td></tr></table></div>
<p><a class="btn" href="../code.html#prob=cp-digits">✎ Solve it in the Code lab</a></p>
<div class="reveal"><button type="button" class="btn">Show the solution</button><div hidden><pre><code>#include &lt;stdio.h&gt;

int main(void)
{
    int N, digit, sum = 0;
    scanf("%d", &amp;N);
    if (N &lt;= 0)
    {
        printf("Invalid input");
    }
    else
    {
        while (N &gt; 0)
        {
            digit = N % 10;     /* look at the last digit */
            sum = sum + digit;  /* add it to the total */
            N = N / 10;         /* throw that digit away */
        }
        printf("Sum of digits: %d", sum);
    }
    return 0;
}</code></pre><p><b>How it works:</b> <code>N % 10</code> gives the last digit and <code>N / 10</code> removes it (integer division). Repeat until N becomes 0. For 276: 6 is added, then 7, then 2, giving 15.</p></div></div>
<h3>Twice as old</h3>
<p>Read two ages (A, B), the current year (C) and a future year (F). Using a loop, find how many years until one person is twice as old as the other.</p>
<div class="tw"><table><tr><th class="l">Input</th><th class="l">Output</th></tr><tr><td class="l"><code>8 24 2024 2036</code></td><td class="l"><pre style="margin:0"><code>8 years</code></pre></td></tr><tr><td class="l"><code>30 10 2024 2030</code></td><td class="l"><pre style="margin:0"><code>Not found</code></pre></td></tr></table></div>
<p><a class="btn" href="../code.html#prob=cp-twice">✎ Solve it in the Code lab</a></p>
<div class="reveal"><button type="button" class="btn">Show the solution</button><div hidden><pre><code>#include &lt;stdio.h&gt;

int main(void)
{
    int A, B, C, F, years;
    int found = 0;
    scanf("%d %d %d %d", &amp;A, &amp;B, &amp;C, &amp;F);
    for (years = 0; C + years &lt;= F; years++)
    {
        int a = A + years;
        int b = B + years;
        if (a == 2 * b || b == 2 * a)
        {
            found = 1;
            break;
        }
    }
    if (found == 1)
        printf("%d years", years);
    else
        printf("Not found");
    return 0;
}</code></pre><p><b>How it works:</b> The loop tries years = 0, 1, 2, … while the year <code>C + years</code> is not past F. It checks both ways round (<code>a == 2 * b || b == 2 * a</code>), and <code>break</code> leaves the loop as soon as it is true. The flag <code>found</code> tells the code after the loop which message to print.</p><div class="box warn"><p class="t">Check against the original</p><p>The output format was not in the photos, so <code>8 years</code> and <code>Not found</code> are assumed wording.</p></div></div></div>
<h3>Type of triangle</h3>
<p>Read three sides. If any two sides add up to more than the third, print whether the triangle is equilateral, isosceles or scalene. Otherwise print that it is not valid.</p>
<div class="tw"><table><tr><th class="l">Input</th><th class="l">Output</th></tr><tr><td class="l"><code>5 5 3</code></td><td class="l"><pre style="margin:0"><code>Isosceles triangle</code></pre></td></tr><tr><td class="l"><code>4 4 4</code></td><td class="l"><pre style="margin:0"><code>Equilateral triangle</code></pre></td></tr></table></div>
<p><a class="btn" href="../code.html#prob=cp-triangle">✎ Solve it in the Code lab</a></p>
<div class="reveal"><button type="button" class="btn">Show the solution</button><div hidden><pre><code>#include &lt;stdio.h&gt;

int main(void)
{
    int a, b, c;
    scanf("%d %d %d", &amp;a, &amp;b, &amp;c);
    if (a + b &gt; c &amp;&amp; b + c &gt; a &amp;&amp; c + a &gt; b)
    {
        if (a == b &amp;&amp; b == c)
            printf("Equilateral triangle");
        else if (a == b || b == c || a == c)
            printf("Isosceles triangle");
        else
            printf("Scalene triangle");
    }
    else
        printf("Not a valid triangle.");
    return 0;
}</code></pre><p><b>How it works:</b> First the triangle inequality, which must hold for all three pairs (<code>&amp;&amp;</code>). Then check the strongest case first: all three equal, then any two equal, then none. The order matters, because an equilateral triangle also has two equal sides.</p></div></div>
<h3>Party lighting intensity</h3>
<p>Read a mode and an intensity. Disco (1) multiplies it by 1.5, strobe (2) by 2.0 and laser (3) by 1.8. Print to two decimal places, or <code>Invalid</code> for any other mode.</p>
<div class="tw"><table><tr><th class="l">Input</th><th class="l">Output</th></tr><tr><td class="l"><code>3 60</code></td><td class="l"><pre style="margin:0"><code>Intensity: 108.00</code></pre></td></tr><tr><td class="l"><code>1 40</code></td><td class="l"><pre style="margin:0"><code>Intensity: 60.00</code></pre></td></tr></table></div>
<p><a class="btn" href="../code.html#prob=cp-lights">✎ Solve it in the Code lab</a></p>
<div class="reveal"><button type="button" class="btn">Show the solution</button><div hidden><pre><code>#include &lt;stdio.h&gt;

int main(void)
{
    int mode;
    double intensity;
    scanf("%d %lf", &amp;mode, &amp;intensity);
    switch (mode)
    {
        case 1:
            printf("Intensity: %.2f", intensity * 1.5);
            break;
        case 2:
            printf("Intensity: %.2f", intensity * 2.0);
            break;
        case 3:
            printf("Intensity: %.2f", intensity * 1.8);
            break;
        default:
            printf("Invalid");
    }
    return 0;
}</code></pre><p><b>How it works:</b> A <code>switch</code> on the mode, with <code>default</code> catching every other number. <code>%lf</code> reads a double with scanf, and <code>%.2f</code> prints it with two decimal places.</p></div></div>
<h3>Count digits above a threshold</h3>
<p>Read M, N and X. Across every number from M to N (both included), count the digits greater than X.</p>
<div class="tw"><table><tr><th class="l">Input</th><th class="l">Output</th></tr><tr><td class="l"><code>100 150 3</code></td><td class="l"><pre style="margin:0"><code>41</code></pre></td></tr><tr><td class="l"><code>1 9 4</code></td><td class="l"><pre style="margin:0"><code>5</code></pre></td></tr></table></div>
<p><a class="btn" href="../code.html#prob=cp-digitcount">✎ Solve it in the Code lab</a></p>
<div class="reveal"><button type="button" class="btn">Show the solution</button><div hidden><pre><code>#include &lt;stdio.h&gt;

int main(void)
{
    int M, N, X;
    int i, num, digit, count = 0;
    scanf("%d %d %d", &amp;M, &amp;N, &amp;X);
    for (i = M; i &lt;= N; i++)
    {
        num = i;                /* work on a copy, leave i alone */
        while (num &gt; 0)
        {
            digit = num % 10;
            if (digit &gt; X)
                count++;
            num = num / 10;
        }
    }
    printf("%d", count);
    return 0;
}</code></pre><p><b>How it works:</b> The outer <code>for</code> goes through every number. The inner <code>while</code> takes its digits one by one with <code>% 10</code> and <code>/ 10</code>. It works on a copy (<code>num = i</code>): changing i itself would break the outer loop.</p></div></div>
<h3>Number pyramid</h3>
<p>Read the number of rows. Print a centred pyramid where row i counts up from i to 2i − 1, then back down to i.</p>
<div class="tw"><table><tr><th class="l">Input</th><th class="l">Output</th></tr><tr><td class="l"><code>5</code></td><td class="l"><pre style="margin:0"><code>        1
      2 3 2
    3 4 5 4 3
  4 5 6 7 6 5 4
5 6 7 8 9 8 7 6 5</code></pre></td></tr><tr><td class="l"><code>1</code></td><td class="l"><pre style="margin:0"><code>1</code></pre></td></tr></table></div>
<p><a class="btn" href="../code.html#prob=cp-pyramid">✎ Solve it in the Code lab</a></p>
<div class="reveal"><button type="button" class="btn">Show the solution</button><div hidden><pre><code>#include &lt;stdio.h&gt;

int main(void)
{
    int n, i, j;
    scanf("%d", &amp;n);
    for (i = 1; i &lt;= n; i++)
    {
        for (j = 1; j &lt;= n - i; j++)
            printf("  ");               /* two spaces per missing row */
        for (j = i; j &lt;= 2 * i - 1; j++)
        {
            if (j &gt; i)
                printf(" ");
            printf("%d", j);
        }
        for (j = 2 * i - 2; j &gt;= i; j--)
            printf(" %d", j);
        printf("\n");
    }
    return 0;
}</code></pre><p><b>How it works:</b> Each row has three parts. Two spaces for every row below it (<code>n - i</code> of them) push it to the centre. Then it counts up from i to 2i − 1, with a space before every number except the first. Then it counts back down from 2i − 2 to i.</p><div class="box warn"><p class="t">Check against the original</p><p>The photographed code had a stray <code>ma</code> after a closing brace, which would not compile. It has been removed here.</p></div></div></div>
<h2>Part 2: What is the output?</h2>
<p>Each snippet goes inside <code>int main()</code> with <code>#include &lt;stdio.h&gt;</code> above it. Trace the variables by hand, writing down their values after every pass of the loop.</p>
<h3>Skipping with continue</h3>
<pre><code>for (int n = 1; n &lt;= 10; n++) {
    if (n % 2 == 0 &amp;&amp; n % 3 == 0)
        continue;
    printf("%d ", n);
}</code></pre>
<div class="reveal"><button type="button" class="btn">Show the answer</button><div hidden><p><b>Output:</b></p><pre><code>1 2 3 4 5 7 8 9 10</code></pre><p>Only 6 is divisible by both 2 and 3, so only 6 is skipped.</p></div></div>
<h3>Nested if with division</h3>
<pre><code>for (int i = 1; i &lt;= 10; i++) {
    if (i * 2 == 8) {
        if (i / 3 == 0)
            break;
        else
            printf("%d ", i);
    }
}</code></pre>
<div class="reveal"><button type="button" class="btn">Show the answer</button><div hidden><p><b>Output:</b></p><pre><code>4</code></pre><p>The outer condition is true only for i = 4. Then 4 / 3 is 1 (integer division), not 0, so the else prints 4.</p></div></div>
<h3>Multiples of 3</h3>
<pre><code>for (int k = 0; k &lt; 9; k++) {
    if (k % 3 == 0) {
        printf("Zero ");
    }
    else {
        printf("%d ", k);
    }
}</code></pre>
<div class="reveal"><button type="button" class="btn">Show the answer</button><div hidden><p><b>Output:</b></p><pre><code>Zero 1 2 Zero 4 5 Zero 7 8</code></pre><p>0, 3 and 6 are divisible by 3. The loop stops at 8.</p></div></div>
<h3>Numbers and stars</h3>
<pre><code>int n = 5;
for (int i = 1; i &lt;= n; i++) {
    for (int j = 1; j &lt;= i; j++) {
        printf("%d ", j);
    }
    int k = n - i;
    while (k &gt; 0) {
        printf("* ");
        k--;
    }
    printf("\n");
}</code></pre>
<div class="reveal"><button type="button" class="btn">Show the answer</button><div hidden><p><b>Output:</b></p><pre><code>1 * * * *
1 2 * * *
1 2 3 * *
1 2 3 4 *
1 2 3 4 5</code></pre><p>Row i prints the numbers 1 to i, then 5 − i stars.</p></div></div>
<h3>Odd and even letters</h3>
<pre><code>int j;
for (j = 1; j &lt;= 5; j++) {
    if (j % 2 == 0)
        printf("E ");
    else
        printf("O ");
}</code></pre>
<div class="reveal"><button type="button" class="btn">Show the answer</button><div hidden><p><b>Output:</b></p><pre><code>O E O E O</code></pre><p>The loop starts at 1, which is odd, so O comes first.</p></div></div>
<h3>Running total</h3>
<pre><code>int i = 1, sum = 0;
while (i &lt;= 5) {
    if (i != 3) {
        sum += i * 5 + 2;
        printf("%d ", sum);
    }
    i++;
    if (sum &gt; 60)
        return sum;
}
return sum;</code></pre>
<div class="reveal"><button type="button" class="btn">Show the answer</button><div hidden><p><b>Output:</b></p><pre><code>7 19 41 68</code></pre><p>It adds 7, 12, 22 and 27, skipping i = 3. After 68 the sum is over 60, so main returns. A return value is not printed.</p></div></div>
<h3>Counting halvings</h3>
<pre><code>int count = 0, n = 100, sum = 0;
do {
    sum += n;
    n /= 2;
    count++;
} while (n &gt;= 1);
printf("%d", count);</code></pre>
<div class="reveal"><button type="button" class="btn">Show the answer</button><div hidden><p><b>Output:</b></p><pre><code>7</code></pre><p>n goes 100, 50, 25, 12, 6, 3, 1, then 0. That is 7 rounds.</p></div></div>
<h3>Two loops in a row</h3>
<pre><code>int a = 1, b = 1;
while (a &lt; 5) {
    printf("%d ", a);
    a++;
}
while (b &lt; 3) {
    printf("%d ", b);
    b++;
}</code></pre>
<div class="reveal"><button type="button" class="btn">Show the answer</button><div hidden><p><b>Output:</b></p><pre><code>1 2 3 4 1 2</code></pre><p>The first loop finishes completely before the second starts.</p></div></div>
<h3>Ternary and switch</h3>
<pre><code>int num1 = 10, num2 = 4;
int result = (num1 &gt; (num2 + 2)) ? 1 : 0;
switch (result) {
    case 0:
        printf("False");
        break;
    case 1:
        printf("True");
        break;
    default:
        printf("Default");
}</code></pre>
<div class="reveal"><button type="button" class="btn">Show the answer</button><div hidden><p><b>Output:</b></p><pre><code>True</code></pre><p>10 &gt; 6 is true, so result is 1 and case 1 runs.</p></div></div>
<h3>Not divisible by 4</h3>
<pre><code>int m = 20, count = 0;
do {
    if (m % 4 != 0)
        ++count;
    --m;
} while (m &gt;= 5);
printf("%d", count);</code></pre>
<div class="reveal"><button type="button" class="btn">Show the answer</button><div hidden><p><b>Output:</b></p><pre><code>12</code></pre><p>The loop covers 20 down to 5, which is 16 values. Four of them (20, 16, 12, 8) are divisible by 4, so 16 − 4 = 12.</p></div></div>
<h3>Stepping back through letters</h3>
<pre><code>char alp = 'Z';
do {
    alp -= 3;
} while (alp &gt; 'J');
printf("%c", alp);</code></pre>
<div class="reveal"><button type="button" class="btn">Show the answer</button><div hidden><p><b>Output:</b></p><pre><code>H</code></pre><p>alp goes W, T, Q, N, K, H. K is still after J, so the loop runs once more and stops at H.</p></div></div>
<h3>The same letter each time</h3>
<pre><code>int n = 5;
for (int i = 0; i &lt; n; i++) {
    printf("%c ", 'A' + 5);
}</code></pre>
<div class="reveal"><button type="button" class="btn">Show the answer</button><div hidden><p><b>Output:</b></p><pre><code>F F F F F</code></pre><p>It adds the fixed number 5, not i, so the letter never changes.</p></div></div>
<h3>Dividing by even numbers</h3>
<pre><code>int result = 50;
for (int i = 1; i &lt;= 5; i++) {
    if (i % 2 == 0)
        result /= i;
    else
        continue;
}
printf("%d", result);</code></pre>
<div class="reveal"><button type="button" class="btn">Show the answer</button><div hidden><p><b>Output:</b></p><pre><code>6</code></pre><p>50 / 2 is 25, then 25 / 4 is 6 because integer division drops the decimals.</p></div></div>
<h3>Leaving a while loop early</h3>
<pre><code>char alp = 'A';
while (alp &lt;= 'J') {
    if (alp == 'B')
        break;
    ++alp;
}
printf("%c", alp);</code></pre>
<div class="reveal"><button type="button" class="btn">Show the answer</button><div hidden><p><b>Output:</b></p><pre><code>B</code></pre><p>break runs before ++alp, so alp stays at B.</p></div></div>
<h3>Break and continue together</h3>
<pre><code>int j = 2;
for (int i = 0; i &lt; 3; i++) {
    if (i == j)
        continue;
    if (i + j &gt;= 3)
        break;
    printf("%d %d ", i, j);
}</code></pre>
<div class="reveal"><button type="button" class="btn">Show the answer</button><div hidden><p><b>Output:</b></p><pre><code>0 2</code></pre><p>At i = 1, 1 + 2 &gt;= 3 is true, so the loop ends before printing again.</p></div></div>
<h3>Dividing 1 by 4</h3>
<pre><code>int y = 1;
y /= 4;
printf("%d", y);</code></pre>
<div class="reveal"><button type="button" class="btn">Show the answer</button><div hidden><p><b>Output:</b></p><pre><code>0</code></pre><p>int division drops the decimals, so 0.25 becomes 0.</p></div></div>
<h2>Patterns to remember</h2>
<div class="tw"><table><tr><th class="l">Pattern</th><th class="l">What to remember</th><th class="l">Seen in</th></tr>
<tr><td class="l">Digits of a number</td><td class="l"><code>d = n % 10;</code> then <code>n = n / 10;</code> until n is 0. Work on a copy if you still need n.</td><td class="l">Sum of digits, count digits</td></tr>
<tr><td class="l">Integer division</td><td class="l"><code>int / int</code> drops the decimals: <code>25 / 4</code> is 6, <code>1 / 4</code> is 0.</td><td class="l">Outputs 2, 13, 16</td></tr>
<tr><td class="l"><code>switch</code> with shared cases</td><td class="l">Stack labels (<code>case 'D': case 'd':</code>) to share code. Forgetting <code>break</code> falls into the next case.</td><td class="l">Animal attributes, lighting, priority</td></tr>
<tr><td class="l"><code>break</code> and <code>continue</code></td><td class="l"><code>break</code> leaves the loop. <code>continue</code> skips the rest of this pass and goes to the update (i++).</td><td class="l">Outputs 1, 13, 14, 15</td></tr>
<tr><td class="l">do-while</td><td class="l">The body runs once before the test. Count the passes carefully.</td><td class="l">Outputs 7, 10, 11</td></tr>
<tr><td class="l">Characters are numbers</td><td class="l"><code>'A' + 5</code> is <code>'F'</code>; <code>'Z' - 3</code> is <code>'W'</code>.</td><td class="l">Outputs 11, 12, 14</td></tr>
<tr><td class="l">No space at the end</td><td class="l">Print the separator only <code>if (i &lt; N)</code>, or before every item except the first.</td><td class="l">Groups, pyramid</td></tr>
</table></div>
`,
  quiz: [
 {
  "q": "What does this print?<pre><code>for (int n = 1; n &lt;= 10; n++) {\n    if (n % 2 == 0 &amp;&amp; n % 3 == 0)\n        continue;\n    printf(\"%d \", n);\n}</code></pre>",
  "o": [
   "1 2 3 4 5 7 8 10",
   "1 2 3 4 5 7 8 9 10",
   "1 3 5 7 9",
   "1 2 3 4 5 6 7 8 9 10"
  ],
  "a": 1,
  "w": "Only 6 is divisible by both 2 and 3, so only 6 is skipped."
 },
 {
  "q": "What does this print?<pre><code>for (int i = 1; i &lt;= 10; i++) {\n    if (i * 2 == 8) {\n        if (i / 3 == 0)\n            break;\n        else\n            printf(\"%d \", i);\n    }\n}</code></pre>",
  "o": [
   "1 2 3",
   "Nothing is printed",
   "4 5 6 7 8 9 10",
   "4"
  ],
  "a": 3,
  "w": "The outer condition is true only for i = 4. Then 4 / 3 is 1 (integer division), not 0, so the else prints 4."
 },
 {
  "q": "What does this print?<pre><code>for (int k = 0; k &lt; 9; k++) {\n    if (k % 3 == 0) {\n        printf(\"Zero \");\n    }\n    else {\n        printf(\"%d \", k);\n    }\n}</code></pre>",
  "o": [
   "Zero 1 2 Zero 4 5 Zero 7 8",
   "Zero 1 2 Zero 4 5 Zero 7 8 Zero",
   "0 1 2 3 4 5 6 7 8",
   "1 2 Zero 4 5 Zero 7 8"
  ],
  "a": 0,
  "w": "0, 3 and 6 are divisible by 3. The loop stops at 8."
 },
 {
  "q": "What is row 3 of the output?<pre><code>int n = 5;\nfor (int i = 1; i &lt;= n; i++) {\n    for (int j = 1; j &lt;= i; j++) {\n        printf(\"%d \", j);\n    }\n    int k = n - i;\n    while (k &gt; 0) {\n        printf(\"* \");\n        k--;\n    }\n    printf(\"\\n\");\n}</code></pre>",
  "o": [
   "1 2 3 * * *",
   "1 2 3 * *",
   "1 2 * * *",
   "* * 1 2 3"
  ],
  "a": 1,
  "w": "Row i prints the numbers 1 to i, then 5 − i stars."
 },
 {
  "q": "What does this print?<pre><code>int j;\nfor (j = 1; j &lt;= 5; j++) {\n    if (j % 2 == 0)\n        printf(\"E \");\n    else\n        printf(\"O \");\n}</code></pre>",
  "o": [
   "O E O E",
   "O O O O O",
   "E O E O E",
   "O E O E O"
  ],
  "a": 3,
  "w": "The loop starts at 1, which is odd, so O comes first."
 },
 {
  "q": "What does this print?<pre><code>int i = 1, sum = 0;\nwhile (i &lt;= 5) {\n    if (i != 3) {\n        sum += i * 5 + 2;\n        printf(\"%d \", sum);\n    }\n    i++;\n    if (sum &gt; 60)\n        return sum;\n}\nreturn sum;</code></pre>",
  "o": [
   "7 19 24 46 73",
   "7 19 41 68",
   "7 19 41 68 95",
   "7 19 41"
  ],
  "a": 1,
  "w": "It adds 7, 12, 22 and 27, skipping i = 3. After 68 the sum is over 60, so main returns. A return value is not printed."
 },
 {
  "q": "What does this print?<pre><code>int count = 0, n = 100, sum = 0;\ndo {\n    sum += n;\n    n /= 2;\n    count++;\n} while (n &gt;= 1);\nprintf(\"%d\", count);</code></pre>",
  "o": [
   "7",
   "100",
   "6",
   "8"
  ],
  "a": 0,
  "w": "n goes 100, 50, 25, 12, 6, 3, 1, then 0. That is 7 rounds."
 },
 {
  "q": "What does this print?<pre><code>int a = 1, b = 1;\nwhile (a &lt; 5) {\n    printf(\"%d \", a);\n    a++;\n}\nwhile (b &lt; 3) {\n    printf(\"%d \", b);\n    b++;\n}</code></pre>",
  "o": [
   "1 2 3 4",
   "1 2 3 4 5 1 2 3",
   "1 2 3 4 1 2",
   "1 1 2 2 3 4"
  ],
  "a": 2,
  "w": "The first loop finishes completely before the second starts."
 },
 {
  "q": "What does this print?<pre><code>int num1 = 10, num2 = 4;\nint result = (num1 &gt; (num2 + 2)) ? 1 : 0;\nswitch (result) {\n    case 0:\n        printf(\"False\");\n        break;\n    case 1:\n        printf(\"True\");\n        break;\n    default:\n        printf(\"Default\");\n}</code></pre>",
  "o": [
   "Default",
   "1",
   "True",
   "False"
  ],
  "a": 2,
  "w": "10 > 6 is true, so result is 1 and case 1 runs."
 },
 {
  "q": "What does this print?<pre><code>int m = 20, count = 0;\ndo {\n    if (m % 4 != 0)\n        ++count;\n    --m;\n} while (m &gt;= 5);\nprintf(\"%d\", count);</code></pre>",
  "o": [
   "11",
   "4",
   "16",
   "12"
  ],
  "a": 3,
  "w": "The loop covers 20 down to 5, which is 16 values. Four of them (20, 16, 12, 8) are divisible by 4, so 16 − 4 = 12."
 },
 {
  "q": "What does this print?<pre><code>char alp = 'Z';\ndo {\n    alp -= 3;\n} while (alp &gt; 'J');\nprintf(\"%c\", alp);</code></pre>",
  "o": [
   "G",
   "K",
   "H",
   "J"
  ],
  "a": 2,
  "w": "alp goes W, T, Q, N, K, H. K is still after J, so the loop runs once more and stops at H."
 },
 {
  "q": "What does this print?<pre><code>int n = 5;\nfor (int i = 0; i &lt; n; i++) {\n    printf(\"%c \", 'A' + 5);\n}</code></pre>",
  "o": [
   "F F F F F",
   "A A A A A",
   "A B C D E",
   "F G H I J"
  ],
  "a": 0,
  "w": "It adds the fixed number 5, not i, so the letter never changes."
 },
 {
  "q": "What does this print?<pre><code>int result = 50;\nfor (int i = 1; i &lt;= 5; i++) {\n    if (i % 2 == 0)\n        result /= i;\n    else\n        continue;\n}\nprintf(\"%d\", result);</code></pre>",
  "o": [
   "25",
   "6",
   "12",
   "6.25"
  ],
  "a": 1,
  "w": "50 / 2 is 25, then 25 / 4 is 6 because integer division drops the decimals."
 },
 {
  "q": "What does this print?<pre><code>char alp = 'A';\nwhile (alp &lt;= 'J') {\n    if (alp == 'B')\n        break;\n    ++alp;\n}\nprintf(\"%c\", alp);</code></pre>",
  "o": [
   "C",
   "J",
   "B",
   "A"
  ],
  "a": 2,
  "w": "break runs before ++alp, so alp stays at B."
 },
 {
  "q": "What does this print?<pre><code>int j = 2;\nfor (int i = 0; i &lt; 3; i++) {\n    if (i == j)\n        continue;\n    if (i + j &gt;= 3)\n        break;\n    printf(\"%d %d \", i, j);\n}</code></pre>",
  "o": [
   "0 2",
   "Nothing is printed",
   "0 2 1 2 2 2",
   "0 2 1 2"
  ],
  "a": 0,
  "w": "At i = 1, 1 + 2 >= 3 is true, so the loop ends before printing again."
 },
 {
  "q": "What does this print?<pre><code>int y = 1;\ny /= 4;\nprintf(\"%d\", y);</code></pre>",
  "o": [
   "It does not compile",
   "0",
   "1",
   "0.25"
  ],
  "a": 1,
  "w": "int division drops the decimals, so 0.25 becomes 0."
 }
],
  exam: [
 {
  "q": "Write a C program. Animal attributes: Read a letter for the animal, then its values. Deer (<code>D</code>/<code>d</code>): distance = 343 × time. Bear (<code>B</code>/<code>b</code>): weight = footprint size × 5.0. Bird (<code>F</code>/<code>f</code>): altitude = flying pattern × distance. Print to two decimal places, or <code>Invalid</code> for any other letter.",
  "m": 5,
  "ans": "<pre><code>#include &lt;stdio.h&gt;\n\nint main(void)\n{\n    char mode;\n    double T, S, P, D;\n    scanf(\" %c\", &amp;mode);\n    switch (mode)\n    {\n        case 'D':\n        case 'd':\n            scanf(\"%lf\", &amp;T);\n            printf(\"Distance: %.2f m\\n\", 343 * T);\n            break;\n        case 'B':\n        case 'b':\n            scanf(\"%lf\", &amp;S);\n            printf(\"Weight: %.2f lb\\n\", S * 5.0);\n            break;\n        case 'F':\n        case 'f':\n            scanf(\"%lf %lf\", &amp;P, &amp;D);\n            printf(\"Altitude: %.2f m\\n\", P * D);\n            break;\n        default:\n            printf(\"Invalid\\n\");\n    }\n    return 0;\n}</code></pre><p><code>scanf(\" %c\", ...)</code> has a space before <code>%c</code> so it skips any leftover newline. Two <code>case</code> labels with no statements between them (<code>'D'</code> and <code>'d'</code>) share one block: that is how upper and lower case are both accepted. Each case reads only the values it needs, and <code>break</code> stops it falling into the next case.</p><p>Example: input <code>D 2.5</code> prints:</p><pre><code>Distance: 857.50 m</code></pre>"
 },
 {
  "q": "Write a C program. Alternating character groups: Read two characters and N. Print N groups separated by single spaces, alternating between the characters, where group i has i copies. No extra space at the end.",
  "m": 5,
  "ans": "<pre><code>#include &lt;stdio.h&gt;\n\nint main(void)\n{\n    char char1, char2;\n    int i, j, N;\n    scanf(\" %c %c %d\", &amp;char1, &amp;char2, &amp;N);\n    for (i = 1; i &lt;= N; i++)\n    {\n        char ch = (i % 2 == 0) ? char2 : char1;\n        for (j = 1; j &lt;= i; j++)\n            printf(\"%c\", ch);\n        if (i &lt; N)\n            printf(\" \");\n    }\n    return 0;\n}</code></pre><p>The outer loop picks the group number i. The ternary <code>(i % 2 == 0) ? char2 : char1</code> chooses the character: odd groups use the first, even groups the second. The inner loop prints it i times. The space is printed only <code>if (i &lt; N)</code>, so there is none after the last group.</p><p>Example: input <code>A B 4</code> prints:</p><pre><code>A BB AAA BBBB</code></pre>"
 },
 {
  "q": "Write a C program. Language learning priority: Read a country code, then one value. Use <code>switch</code>. France (1): <code>High</code> if the English-speaking population is below 50%. Japan (2): <code>High</code> if life expectancy is above 80 years. Brazil (3): <code>High</code> if the urban population is above 80%. Otherwise <code>Low</code>.",
  "m": 5,
  "ans": "<pre><code>#include &lt;stdio.h&gt;\n\nint main(void)\n{\n    int cc;\n    float N, A, P;\n    scanf(\"%d\", &amp;cc);\n    switch (cc)\n    {\n        case 1:                 /* France: English-speaking population (%) */\n            scanf(\"%f\", &amp;N);\n            if (N &lt; 50)\n                printf(\"Priority: High\");\n            else\n                printf(\"Priority: Low\");\n            break;\n        case 2:                 /* Japan: life expectancy (years) */\n            scanf(\"%f\", &amp;A);\n            if (A &gt; 80)\n                printf(\"Priority: High\");\n            else\n                printf(\"Priority: Low\");\n            break;\n        case 3:                 /* Brazil: urban population (%) */\n            scanf(\"%f\", &amp;P);\n            if (P &gt; 80)\n                printf(\"Priority: High\");\n            else\n                printf(\"Priority: Low\");\n            break;\n        default:\n            printf(\"Invalid\");\n    }\n    return 0;\n}</code></pre><p>The <code>switch</code> picks the country, then an <code>if</code> inside each case compares the one value it reads. Each case needs its own <code>break</code>.</p><p>Example: input <code>1 45.5</code> prints:</p><pre><code>Priority: High</code></pre>"
 },
 {
  "q": "Write a C program. Sum of multiples below a limit: Read a limit and two numbers. Add up every number less than the limit that is a multiple of either one.",
  "m": 5,
  "ans": "<pre><code>#include &lt;stdio.h&gt;\n\nint main(void)\n{\n    int limit, m1, m2, i, sum = 0;\n    scanf(\"%d %d %d\", &amp;limit, &amp;m1, &amp;m2);\n    for (i = 1; i &lt; limit; i++)\n    {\n        if (i % m1 == 0 || i % m2 == 0)\n            sum += i;\n    }\n    printf(\"%d\", sum);\n    return 0;\n}</code></pre><p><code>i % m1 == 0</code> means m1 divides i exactly. With <code>||</code> a number like 15 (a multiple of both 3 and 5) is still added only once, because the <code>if</code> runs once per i. The loop uses <code>i &lt; limit</code>, so the limit itself is left out.</p><p>Example: input <code>10 3 5</code> prints:</p><pre><code>23</code></pre>"
 },
 {
  "q": "Write a C program. Sum of even and odd numbers: Read a limit. Print the sum of the even numbers and the sum of the odd numbers up to it.",
  "m": 5,
  "ans": "<pre><code>#include &lt;stdio.h&gt;\n\nint main(void)\n{\n    int limit, i;\n    int even_sum = 0, odd_sum = 0;\n    scanf(\"%d\", &amp;limit);\n    for (i = 1; i &lt;= limit; i++)\n    {\n        if (i % 2 == 0)\n            even_sum += i;\n        else\n            odd_sum += i;\n    }\n    printf(\"Sum of even numbers: %d\\n\", even_sum);\n    printf(\"Sum of odd numbers: %d\", odd_sum);\n    return 0;\n}</code></pre><p>One loop from 1 to the limit, with two running totals that both start at 0. <code>i % 2 == 0</code> sends each number to the right total.</p><p>Example: input <code>10</code> prints:</p><pre><code>Sum of even numbers: 30\nSum of odd numbers: 25</code></pre>"
 },
 {
  "q": "Write a C program. Sum of digits: Read an integer N. If it is positive, print the sum of its digits. If it is zero or negative, print <code>Invalid input</code>.",
  "m": 5,
  "ans": "<pre><code>#include &lt;stdio.h&gt;\n\nint main(void)\n{\n    int N, digit, sum = 0;\n    scanf(\"%d\", &amp;N);\n    if (N &lt;= 0)\n    {\n        printf(\"Invalid input\");\n    }\n    else\n    {\n        while (N &gt; 0)\n        {\n            digit = N % 10;     /* look at the last digit */\n            sum = sum + digit;  /* add it to the total */\n            N = N / 10;         /* throw that digit away */\n        }\n        printf(\"Sum of digits: %d\", sum);\n    }\n    return 0;\n}</code></pre><p><code>N % 10</code> gives the last digit and <code>N / 10</code> removes it (integer division). Repeat until N becomes 0. For 276: 6 is added, then 7, then 2, giving 15.</p><p>Example: input <code>276</code> prints:</p><pre><code>Sum of digits: 15</code></pre>"
 },
 {
  "q": "Write a C program. Twice as old: Read two ages (A, B), the current year (C) and a future year (F). Using a loop, find how many years until one person is twice as old as the other.",
  "m": 5,
  "ans": "<pre><code>#include &lt;stdio.h&gt;\n\nint main(void)\n{\n    int A, B, C, F, years;\n    int found = 0;\n    scanf(\"%d %d %d %d\", &amp;A, &amp;B, &amp;C, &amp;F);\n    for (years = 0; C + years &lt;= F; years++)\n    {\n        int a = A + years;\n        int b = B + years;\n        if (a == 2 * b || b == 2 * a)\n        {\n            found = 1;\n            break;\n        }\n    }\n    if (found == 1)\n        printf(\"%d years\", years);\n    else\n        printf(\"Not found\");\n    return 0;\n}</code></pre><p>The loop tries years = 0, 1, 2, … while the year <code>C + years</code> is not past F. It checks both ways round (<code>a == 2 * b || b == 2 * a</code>), and <code>break</code> leaves the loop as soon as it is true. The flag <code>found</code> tells the code after the loop which message to print.</p><p>Example: input <code>8 24 2024 2036</code> prints:</p><pre><code>8 years</code></pre>"
 },
 {
  "q": "Write a C program. Type of triangle: Read three sides. If any two sides add up to more than the third, print whether the triangle is equilateral, isosceles or scalene. Otherwise print that it is not valid.",
  "m": 5,
  "ans": "<pre><code>#include &lt;stdio.h&gt;\n\nint main(void)\n{\n    int a, b, c;\n    scanf(\"%d %d %d\", &amp;a, &amp;b, &amp;c);\n    if (a + b &gt; c &amp;&amp; b + c &gt; a &amp;&amp; c + a &gt; b)\n    {\n        if (a == b &amp;&amp; b == c)\n            printf(\"Equilateral triangle\");\n        else if (a == b || b == c || a == c)\n            printf(\"Isosceles triangle\");\n        else\n            printf(\"Scalene triangle\");\n    }\n    else\n        printf(\"Not a valid triangle.\");\n    return 0;\n}</code></pre><p>First the triangle inequality, which must hold for all three pairs (<code>&amp;&amp;</code>). Then check the strongest case first: all three equal, then any two equal, then none. The order matters, because an equilateral triangle also has two equal sides.</p><p>Example: input <code>5 5 3</code> prints:</p><pre><code>Isosceles triangle</code></pre>"
 },
 {
  "q": "Write a C program. Party lighting intensity: Read a mode and an intensity. Disco (1) multiplies it by 1.5, strobe (2) by 2.0 and laser (3) by 1.8. Print to two decimal places, or <code>Invalid</code> for any other mode.",
  "m": 5,
  "ans": "<pre><code>#include &lt;stdio.h&gt;\n\nint main(void)\n{\n    int mode;\n    double intensity;\n    scanf(\"%d %lf\", &amp;mode, &amp;intensity);\n    switch (mode)\n    {\n        case 1:\n            printf(\"Intensity: %.2f\", intensity * 1.5);\n            break;\n        case 2:\n            printf(\"Intensity: %.2f\", intensity * 2.0);\n            break;\n        case 3:\n            printf(\"Intensity: %.2f\", intensity * 1.8);\n            break;\n        default:\n            printf(\"Invalid\");\n    }\n    return 0;\n}</code></pre><p>A <code>switch</code> on the mode, with <code>default</code> catching every other number. <code>%lf</code> reads a double with scanf, and <code>%.2f</code> prints it with two decimal places.</p><p>Example: input <code>3 60</code> prints:</p><pre><code>Intensity: 108.00</code></pre>"
 },
 {
  "q": "Write a C program. Count digits above a threshold: Read M, N and X. Across every number from M to N (both included), count the digits greater than X.",
  "m": 5,
  "ans": "<pre><code>#include &lt;stdio.h&gt;\n\nint main(void)\n{\n    int M, N, X;\n    int i, num, digit, count = 0;\n    scanf(\"%d %d %d\", &amp;M, &amp;N, &amp;X);\n    for (i = M; i &lt;= N; i++)\n    {\n        num = i;                /* work on a copy, leave i alone */\n        while (num &gt; 0)\n        {\n            digit = num % 10;\n            if (digit &gt; X)\n                count++;\n            num = num / 10;\n        }\n    }\n    printf(\"%d\", count);\n    return 0;\n}</code></pre><p>The outer <code>for</code> goes through every number. The inner <code>while</code> takes its digits one by one with <code>% 10</code> and <code>/ 10</code>. It works on a copy (<code>num = i</code>): changing i itself would break the outer loop.</p><p>Example: input <code>100 150 3</code> prints:</p><pre><code>41</code></pre>"
 },
 {
  "q": "Write a C program. Number pyramid: Read the number of rows. Print a centred pyramid where row i counts up from i to 2i − 1, then back down to i.",
  "m": 5,
  "ans": "<pre><code>#include &lt;stdio.h&gt;\n\nint main(void)\n{\n    int n, i, j;\n    scanf(\"%d\", &amp;n);\n    for (i = 1; i &lt;= n; i++)\n    {\n        for (j = 1; j &lt;= n - i; j++)\n            printf(\"  \");               /* two spaces per missing row */\n        for (j = i; j &lt;= 2 * i - 1; j++)\n        {\n            if (j &gt; i)\n                printf(\" \");\n            printf(\"%d\", j);\n        }\n        for (j = 2 * i - 2; j &gt;= i; j--)\n            printf(\" %d\", j);\n        printf(\"\\n\");\n    }\n    return 0;\n}</code></pre><p>Each row has three parts. Two spaces for every row below it (<code>n - i</code> of them) push it to the centre. Then it counts up from i to 2i − 1, with a space before every number except the first. Then it counts back down from 2i − 2 to i.</p><p>Example: input <code>5</code> prints:</p><pre><code>        1\n      2 3 2\n    3 4 5 4 3\n  4 5 6 7 6 5 4\n5 6 7 8 9 8 7 6 5</code></pre>"
 }
]
});
