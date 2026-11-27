# Actividad #32 - Ejercicios: Sistemas por Gauss y Gauss-Jordan (37–52)

## Ejercicio 37

Sistema: $6x + y - z = -22$, $-x + 3y + 3z = 22$, $-6x - 6z = 12$

**Matriz aumentada y operaciones:**

$$
\left[\begin{array}{ccc|c}
6 & 1 & -1 & -22 \\
-1 & 3 & 3 & 22 \\
-6 & 0 & -6 & 12
\end{array}\right]
$$

$R_1 \leftrightarrow R_2$:

$$
\left[\begin{array}{ccc|c}
-1 & 3 & 3 & 22 \\
6 & 1 & -1 & -22 \\
-6 & 0 & -6 & 12
\end{array}\right]
$$

$R_2 \to R_2 + 6R_1$, $R_3 \to R_3 - 6R_1$:

$$
\left[\begin{array}{ccc|c}
-1 & 3 & 3 & 22 \\
0 & 19 & 17 & 110 \\
0 & -18 & -24 & -120
\end{array}\right]
$$

$R_3 \to -\frac{1}{6}R_3$ y luego $R_2 \leftrightarrow R_3$:

$$
\left[\begin{array}{ccc|c}
-1 & 3 & 3 & 22 \\
0 & 3 & 4 & 20 \\
0 & 19 & 17 & 110
\end{array}\right]
$$

$R_3 \to 3R_3 - 19R_2$:

$$
\left[\begin{array}{ccc|c}
-1 & 3 & 3 & 22 \\
0 & 3 & 4 & 20 \\
0 & 0 & -25 & -50
\end{array}\right]
$$

**Sustitución hacia atrás:**

- $-25z = -50 \Rightarrow z = 2$
- $3y + 4(2) = 20 \Rightarrow 3y = 12 \Rightarrow y = 4$
- $-x + 3(4) + 3(2) = 22 \Rightarrow -x + 18 = 22 \Rightarrow x = -4$

**Comprobación:**

- $6(-4) + 4 - 2 = -22$
- $-(-4) + 3(4) + 3(2) = 22$
- $-6(-4) - 6(2) = 12$

**Resultado:** $(x, y, z) = (-4, 4, 2)$

---

## Ejercicio 38

Sistema: $-4a - 3b - 2c = -8$, $a - 4b - 2c = -3$, $4a - 2b + c = 6$

$$
\left[\begin{array}{ccc|c}
-4 & -3 & -2 & -8 \\
1 & -4 & -2 & -3 \\
4 & -2 & 1 & 6
\end{array}\right]
$$

$R_1 \leftrightarrow R_2$:

$$
\left[\begin{array}{ccc|c}
1 & -4 & -2 & -3 \\
-4 & -3 & -2 & -8 \\
4 & -2 & 1 & 6
\end{array}\right]
$$

$R_2 \to R_2 + 4R_1$, $R_3 \to R_3 - 4R_1$:

$$
\left[\begin{array}{ccc|c}
1 & -4 & -2 & -3 \\
0 & -19 & -10 & -20 \\
0 & 14 & 9 & 18
\end{array}\right]
$$

$R_3 \to 19R_3 + 14R_2$:

$$
\left[\begin{array}{ccc|c}
1 & -4 & -2 & -3 \\
0 & -19 & -10 & -20 \\
0 & 0 & 31 & 62
\end{array}\right]
$$

**Sustitución hacia atrás:**

- $31c = 62 \Rightarrow c = 2$
- $-19b - 10(2) = -20 \Rightarrow -19b = 0 \Rightarrow b = 0$
- $a - 4(0) - 2(2) = -3 \Rightarrow a = 1$

**Comprobación:**

- $-4(1) - 3(0) - 2(2) = -8$
- $1 - 4(0) - 2(2) = -3$
- $4(1) - 2(0) + 2 = 6$

**Resultado:** $(a, b, c) = (1, 0, 2)$

---

## Ejercicio 39

Sistema: $a + 5b - 4c = -14$, $2a - 5b - 5c = -7$, $3a + 3b + 2c = -2$

$$
\left[\begin{array}{ccc|c}
1 & 5 & -4 & -14 \\
2 & -5 & -5 & -7 \\
3 & 3 & 2 & -2
\end{array}\right]
$$

$R_2 \to R_2 - 2R_1$, $R_3 \to R_3 - 3R_1$:

$$
\left[\begin{array}{ccc|c}
1 & 5 & -4 & -14 \\
0 & -15 & 3 & 21 \\
0 & -12 & 14 & 40
\end{array}\right]
$$

$R_2 \to -\frac{1}{3}R_2$, $R_3 \to \frac{1}{2}R_3$:

$$
\left[\begin{array}{ccc|c}
1 & 5 & -4 & -14 \\
0 & 5 & -1 & -7 \\
0 & -6 & 7 & 20
\end{array}\right]
$$

$R_3 \to 5R_3 + 6R_2$:

$$
\left[\begin{array}{ccc|c}
1 & 5 & -4 & -14 \\
0 & 5 & -1 & -7 \\
0 & 0 & 29 & 58
\end{array}\right]
$$

**Sustitución hacia atrás:**

- $29c = 58 \Rightarrow c = 2$
- $5b - 2 = -7 \Rightarrow 5b = -5 \Rightarrow b = -1$
- $a + 5(-1) - 4(2) = -14 \Rightarrow a - 13 = -14 \Rightarrow a = -1$

**Comprobación:**

- $-1 + 5(-1) - 4(2) = -14$
- $2(-1) - 5(-1) - 5(2) = -7$
- $3(-1) + 3(-1) + 2(2) = -2$

**Resultado:** $(a, b, c) = (-1, -1, 2)$

---

## Ejercicio 40

Sistema: $6x + 6y + 5z = 16$, $-6x + 6y + z = 20$, $2x - 2y + 3z = 0$

$$
\left[\begin{array}{ccc|c}
6 & 6 & 5 & 16 \\
-6 & 6 & 1 & 20 \\
2 & -2 & 3 & 0
\end{array}\right]
$$

$R_2 \to R_2 + R_1$, $R_3 \to 3R_3 - R_1$:

$$
\left[\begin{array}{ccc|c}
6 & 6 & 5 & 16 \\
0 & 12 & 6 & 36 \\
0 & -12 & 4 & -16
\end{array}\right]
$$

$R_3 \to R_3 + R_2$:

$$
\left[\begin{array}{ccc|c}
6 & 6 & 5 & 16 \\
0 & 12 & 6 & 36 \\
0 & 0 & 10 & 20
\end{array}\right]
$$

**Sustitución hacia atrás:**

- $10z = 20 \Rightarrow z = 2$
- $12y + 6(2) = 36 \Rightarrow 12y = 24 \Rightarrow y = 2$
- $6x + 6(2) + 5(2) = 16 \Rightarrow 6x = -6 \Rightarrow x = -1$

**Comprobación:**

- $6(-1) + 6(2) + 5(2) = 16$
- $-6(-1) + 6(2) + 2 = 20$
- $2(-1) - 2(2) + 3(2) = 0$

**Resultado:** $(x, y, z) = (-1, 2, 2)$

---

## Ejercicio 41

Sistema: $-2a + b - 4c = 7$, $4a + 6b + c = 19$, $-6a - 6b - 5c = -17$

$$
\left[\begin{array}{ccc|c}
-2 & 1 & -4 & 7 \\
4 & 6 & 1 & 19 \\
-6 & -6 & -5 & -17
\end{array}\right]
$$

$R_2 \to R_2 + 2R_1$, $R_3 \to R_3 - 3R_1$:

$$
\left[\begin{array}{ccc|c}
-2 & 1 & -4 & 7 \\
0 & 8 & -7 & 33 \\
0 & -9 & 7 & -38
\end{array}\right]
$$

$R_3 \to 8R_3 + 9R_2$:

$$
\left[\begin{array}{ccc|c}
-2 & 1 & -4 & 7 \\
0 & 8 & -7 & 33 \\
0 & 0 & -7 & -7
\end{array}\right]
$$

**Sustitución hacia atrás:**

- $-7c = -7 \Rightarrow c = 1$
- $8b - 7(1) = 33 \Rightarrow 8b = 40 \Rightarrow b = 5$
- $-2a + 5 - 4(1) = 7 \Rightarrow -2a = 6 \Rightarrow a = -3$

**Comprobación:**

- $-2(-3) + 5 - 4(1) = 7$
- $4(-3) + 6(5) + 1 = 19$
- $-6(-3) - 6(5) - 5(1) = -17$

**Resultado:** $(a, b, c) = (-3, 5, 1)$

---

## Ejercicio 42

Sistema: $5a - 3b + 5c = 22$, $-4a - b + c = -16$, $2a + 4b - c = 11$

$$
\left[\begin{array}{ccc|c}
5 & -3 & 5 & 22 \\
-4 & -1 & 1 & -16 \\
2 & 4 & -1 & 11
\end{array}\right]
$$

$R_1 \leftrightarrow R_3$:

$$
\left[\begin{array}{ccc|c}
2 & 4 & -1 & 11 \\
-4 & -1 & 1 & -16 \\
5 & -3 & 5 & 22
\end{array}\right]
$$

$R_2 \to R_2 + 2R_1$, $R_3 \to 2R_3 - 5R_1$:

$$
\left[\begin{array}{ccc|c}
2 & 4 & -1 & 11 \\
0 & 7 & -1 & 6 \\
0 & -26 & 15 & -11
\end{array}\right]
$$

$R_3 \to 7R_3 + 26R_2$:

$$
\left[\begin{array}{ccc|c}
2 & 4 & -1 & 11 \\
0 & 7 & -1 & 6 \\
0 & 0 & 79 & 79
\end{array}\right]
$$

**Sustitución hacia atrás:**

- $79c = 79 \Rightarrow c = 1$
- $7b - 1 = 6 \Rightarrow 7b = 7 \Rightarrow b = 1$
- $2a + 4(1) - 1 = 11 \Rightarrow 2a = 8 \Rightarrow a = 4$

**Comprobación:**

- $5(4) - 3(1) + 5(1) = 22$
- $-4(4) - 1 + 1 = -16$
- $2(4) + 4(1) - 1 = 11$

**Resultado:** $(a, b, c) = (4, 1, 1)$

---

## Ejercicio 43

Sistema: $-3a + 5b = 26$, $-6a + 4b + c = 26$, $3a + 5b + 3c = 8$

$$
\left[\begin{array}{ccc|c}
-3 & 5 & 0 & 26 \\
-6 & 4 & 1 & 26 \\
3 & 5 & 3 & 8
\end{array}\right]
$$

$R_2 \to R_2 - 2R_1$, $R_3 \to R_3 + R_1$:

$$
\left[\begin{array}{ccc|c}
-3 & 5 & 0 & 26 \\
0 & -6 & 1 & -26 \\
0 & 10 & 3 & 34
\end{array}\right]
$$

$R_3 \to 3R_3 + 5R_2$:

$$
\left[\begin{array}{ccc|c}
-3 & 5 & 0 & 26 \\
0 & -6 & 1 & -26 \\
0 & 0 & 14 & -28
\end{array}\right]
$$

**Sustitución hacia atrás:**

- $14c = -28 \Rightarrow c = -2$
- $-6b + (-2) = -26 \Rightarrow -6b = -24 \Rightarrow b = 4$
- $-3a + 5(4) = 26 \Rightarrow -3a = 6 \Rightarrow a = -2$

**Comprobación:**

- $-3(-2) + 5(4) = 26$
- $-6(-2) + 4(4) - 2 = 26$
- $3(-2) + 5(4) + 3(-2) = 8$

**Resultado:** $(a, b, c) = (-2, 4, -2)$

---

## Ejercicio 44

Sistema: $5a - 5b - c = -30$, $5a - 6b - c = -29$, $-5a + 4b - 4c = 6$

$$
\left[\begin{array}{ccc|c}
5 & -5 & -1 & -30 \\
5 & -6 & -1 & -29 \\
-5 & 4 & -4 & 6
\end{array}\right]
$$

$R_2 \to R_2 - R_1$, $R_3 \to R_3 + R_1$:

$$
\left[\begin{array}{ccc|c}
5 & -5 & -1 & -30 \\
0 & -1 & 0 & 1 \\
0 & -1 & -5 & -24
\end{array}\right]
$$

$R_3 \to R_3 - R_2$:

$$
\left[\begin{array}{ccc|c}
5 & -5 & -1 & -30 \\
0 & -1 & 0 & 1 \\
0 & 0 & -5 & -25
\end{array}\right]
$$

**Sustitución hacia atrás:**

- $-5c = -25 \Rightarrow c = 5$
- $-b = 1 \Rightarrow b = -1$
- $5a - 5(-1) - 5 = -30 \Rightarrow 5a = -30 \Rightarrow a = -6$

**Comprobación:**

- $5(-6) - 5(-1) - 5 = -30$
- $5(-6) - 6(-1) - 5 = -29$
- $-5(-6) + 4(-1) - 4(5) = 6$

**Resultado:** $(a, b, c) = (-6, -1, 5)$

## Ejercicio 45

Sistema: $4r - 5s - t = -20$, $-r + 2s + t = -1$, $-r + s = -4$

$$
\left[\begin{array}{ccc|c}
4 & -5 & -1 & -20 \\
-1 & 2 & 1 & -1 \\
-1 & 1 & 0 & -4
\end{array}\right]
$$

$R_1 \leftrightarrow R_3$ y $R_1 \to -R_1$:

$$
\left[\begin{array}{ccc|c}
1 & -1 & 0 & 4 \\
-1 & 2 & 1 & -1 \\
4 & -5 & -1 & -20
\end{array}\right]
$$

$R_2 \to R_2 + R_1$, $R_3 \to R_3 - 4R_1$:

$$
\left[\begin{array}{ccc|c}
1 & -1 & 0 & 4 \\
0 & 1 & 1 & 3 \\
0 & -1 & -1 & -36
\end{array}\right]
$$

$R_1 \to R_1 + R_2$, $R_3 \to R_3 + R_2$:

$$
\left[\begin{array}{ccc|c}
1 & 0 & 1 & 7 \\
0 & 1 & 1 & 3 \\
0 & 0 & 0 & -33
\end{array}\right]
$$

**Resultado:** El sistema es **incompatible (no tiene solución)** porque el último renglón da $0 = -33$, lo cual es imposible.

---

## Ejercicio 46

Sistema: $-5a - 5b + 5c = 10$, $-6a - 2c = -16$, $-6a + c = -19$

$$
\left[\begin{array}{ccc|c}
-5 & -5 & 5 & 10 \\
-6 & 0 & -2 & -16 \\
-6 & 0 & 1 & -19
\end{array}\right]
$$

$R_1 \to -\frac{1}{5}R_1$:

$$
\left[\begin{array}{ccc|c}
1 & 1 & -1 & -2 \\
-6 & 0 & -2 & -16 \\
-6 & 0 & 1 & -19
\end{array}\right]
$$

$R_2 \to R_2 + 6R_1$, $R_3 \to R_3 + 6R_1$:

$$
\left[\begin{array}{ccc|c}
1 & 1 & -1 & -2 \\
0 & 6 & -8 & -28 \\
0 & 6 & -5 & -31
\end{array}\right]
$$

$R_3 \to R_3 - R_2$ y luego $R_3 \to \frac{1}{3}R_3$:

$$
\left[\begin{array}{ccc|c}
1 & 1 & -1 & -2 \\
0 & 6 & -8 & -28 \\
0 & 0 & 1 & -1
\end{array}\right]
$$

$R_1 \to R_1 + R_3$, $R_2 \to R_2 + 8R_3$:

$$
\left[\begin{array}{ccc|c}
1 & 1 & 0 & -3 \\
0 & 6 & 0 & -36 \\
0 & 0 & 1 & -1
\end{array}\right]
$$

$R_2 \to \frac{1}{6}R_2$ y luego $R_1 \to R_1 - R_2$:

$$
\left[\begin{array}{ccc|c}
1 & 0 & 0 & 3 \\
0 & 1 & 0 & -6 \\
0 & 0 & 1 & -1
\end{array}\right]
$$

**Comprobación:**

- $-5(3) - 5(-6) + 5(-1) = 10$
- $-6(3) - 2(-1) = -16$
- $-6(3) + (-1) = -19$

**Resultado:** $(a, b, c) = (3, -6, -1)$

---

## Ejercicio 47

Sistema: $-3b - 2c = -26$, $a + 2c = 1$, $2a - 3b + 2c = 3$

$$
\left[\begin{array}{ccc|c}
0 & -3 & -2 & -26 \\
1 & 0 & 2 & 1 \\
2 & -3 & 2 & 3
\end{array}\right]
$$

$R_1 \leftrightarrow R_2$:

$$
\left[\begin{array}{ccc|c}
1 & 0 & 2 & 1 \\
0 & -3 & -2 & -26 \\
2 & -3 & 2 & 3
\end{array}\right]
$$

$R_3 \to R_3 - 2R_1$:

$$
\left[\begin{array}{ccc|c}
1 & 0 & 2 & 1 \\
0 & -3 & -2 & -26 \\
0 & -3 & -2 & 1
\end{array}\right]
$$

$R_3 \to R_3 - R_2$:

$$
\left[\begin{array}{ccc|c}
1 & 0 & 2 & 1 \\
0 & -3 & -2 & -26 \\
0 & 0 & 0 & 27
\end{array}\right]
$$

**Resultado:** El sistema es **incompatible (no tiene solución)** porque el último renglón da $0 = 27$, lo cual es imposible.

---

## Ejercicio 48

Sistema: $3r - t = 8$, $-2r + s = -5$, $-3r - 3s + 5t = -1$

$$
\left[\begin{array}{ccc|c}
3 & 0 & -1 & 8 \\
-2 & 1 & 0 & -5 \\
-3 & -3 & 5 & -1
\end{array}\right]
$$

$R_2 \to 3R_2 + 2R_1$, $R_3 \to R_3 + R_1$:

$$
\left[\begin{array}{ccc|c}
3 & 0 & -1 & 8 \\
0 & 3 & -2 & 1 \\
0 & -3 & 4 & 7
\end{array}\right]
$$

$R_3 \to R_3 + R_2$ y luego $R_3 \to \frac{1}{2}R_3$:

$$
\left[\begin{array}{ccc|c}
3 & 0 & -1 & 8 \\
0 & 3 & -2 & 1 \\
0 & 0 & 1 & 4
\end{array}\right]
$$

$R_1 \to R_1 + R_3$, $R_2 \to R_2 + 2R_3$:

$$
\left[\begin{array}{ccc|c}
3 & 0 & 0 & 12 \\
0 & 3 & 0 & 9 \\
0 & 0 & 1 & 4
\end{array}\right]
$$

$R_1 \to \frac{1}{3}R_1$, $R_2 \to \frac{1}{3}R_2$:

$$
\left[\begin{array}{ccc|c}
1 & 0 & 0 & 4 \\
0 & 1 & 0 & 3 \\
0 & 0 & 1 & 4
\end{array}\right]
$$

**Comprobación:**

- $3(4) - 4 = 8$
- $-2(4) + 3 = -5$
- $-3(4) - 3(3) + 5(4) = -1$

**Resultado:** $(r, s, t) = (4, 3, 4)$

---

## Ejercicio 49

Sistema: $-6y + 3z = 15$, $-3x - 6y = -6$, $x - 6y + 4z = 22$

$$
\left[\begin{array}{ccc|c}
0 & -6 & 3 & 15 \\
-3 & -6 & 0 & -6 \\
1 & -6 & 4 & 22
\end{array}\right]
$$

$R_1 \leftrightarrow R_3$:

$$
\left[\begin{array}{ccc|c}
1 & -6 & 4 & 22 \\
-3 & -6 & 0 & -6 \\
0 & -6 & 3 & 15
\end{array}\right]
$$

$R_2 \to R_2 + 3R_1$:

$$
\left[\begin{array}{ccc|c}
1 & -6 & 4 & 22 \\
0 & -24 & 12 & 60 \\
0 & -6 & 3 & 15
\end{array}\right]
$$

$R_2 \to \frac{1}{4}R_2$ y luego $R_3 \to R_3 - R_2$:

$$
\left[\begin{array}{ccc|c}
1 & -6 & 4 & 22 \\
0 & -6 & 3 & 15 \\
0 & 0 & 0 & 0
\end{array}\right]
$$

$R_2 \to -\frac{1}{6}R_2$ y $R_1 \to R_1 + 6R_2$:

$$
\left[\begin{array}{ccc|c}
1 & 0 & 1 & 7 \\
0 & 1 & -\frac{1}{2} & -\frac{5}{2} \\
0 & 0 & 0 & 0
\end{array}\right]
$$

**Resultado:** El sistema es **compatible indeterminado (tiene infinitas soluciones)** porque el último renglón se vuelve $0 = 0$ (una ecuación depende de las otras dos).

---

## Ejercicio 50

Sistema: $-3s = 3$, $2r - 2s - 6t = -6$, $5r + s + 4t = -21$

$$
\left[\begin{array}{ccc|c}
0 & -3 & 0 & 3 \\
2 & -2 & -6 & -6 \\
5 & 1 & 4 & -21
\end{array}\right]
$$

$R_1 \leftrightarrow R_2$, luego $R_1 \to \frac{1}{2}R_1$ y $R_2 \to -\frac{1}{3}R_2$:

$$
\left[\begin{array}{ccc|c}
1 & -1 & -3 & -3 \\
0 & 1 & 0 & -1 \\
5 & 1 & 4 & -21
\end{array}\right]
$$

$R_3 \to R_3 - 5R_1$:

$$
\left[\begin{array}{ccc|c}
1 & -1 & -3 & -3 \\
0 & 1 & 0 & -1 \\
0 & 6 & 19 & -6
\end{array}\right]
$$

$R_1 \to R_1 + R_2$, $R_3 \to R_3 - 6R_2$:

$$
\left[\begin{array}{ccc|c}
1 & 0 & -3 & -4 \\
0 & 1 & 0 & -1 \\
0 & 0 & 19 & 0
\end{array}\right]
$$

$R_3 \to \frac{1}{19}R_3$ y luego $R_1 \to R_1 + 3R_3$:

$$
\left[\begin{array}{ccc|c}
1 & 0 & 0 & -4 \\
0 & 1 & 0 & -1 \\
0 & 0 & 1 & 0
\end{array}\right]
$$

**Comprobación:**

- $-3(-1) = 3$
- $2(-4) - 2(-1) - 6(0) = -6$
- $5(-4) + (-1) + 4(0) = -21$

**Resultado:** $(r, s, t) = (-4, -1, 0)$

---

## Ejercicio 51

Sistema: $-5r + t = -16$, $-2r + 2s + t = -7$, $5r + 2s + 4t = 11$

$$
\left[\begin{array}{ccc|c}
-5 & 0 & 1 & -16 \\
-2 & 2 & 1 & -7 \\
5 & 2 & 4 & 11
\end{array}\right]
$$

$R_2 \to 5R_2 - 2R_1$, $R_3 \to R_3 + R_1$:

$$
\left[\begin{array}{ccc|c}
-5 & 0 & 1 & -16 \\
0 & 10 & 3 & -3 \\
0 & 2 & 5 & -5
\end{array}\right]
$$

$R_2 \leftrightarrow R_3$ y luego $R_3 \to R_3 - 5R_2$:

$$
\left[\begin{array}{ccc|c}
-5 & 0 & 1 & -16 \\
0 & 2 & 5 & -5 \\
0 & 0 & -22 & 22
\end{array}\right]
$$

$R_3 \to -\frac{1}{22}R_3$:

$$
\left[\begin{array}{ccc|c}
-5 & 0 & 1 & -16 \\
0 & 2 & 5 & -5 \\
0 & 0 & 1 & -1
\end{array}\right]
$$

$R_1 \to R_1 - R_3$, $R_2 \to R_2 - 5R_3$:

$$
\left[\begin{array}{ccc|c}
-5 & 0 & 0 & -15 \\
0 & 2 & 0 & 0 \\
0 & 0 & 1 & -1
\end{array}\right]
$$

$R_1 \to -\frac{1}{5}R_1$, $R_2 \to \frac{1}{2}R_2$:

$$
\left[\begin{array}{ccc|c}
1 & 0 & 0 & 3 \\
0 & 1 & 0 & 0 \\
0 & 0 & 1 & -1
\end{array}\right]
$$

**Comprobación:**

- $-5(3) + (-1) = -16$
- $-2(3) + 2(0) + (-1) = -7$
- $5(3) + 2(0) + 4(-1) = 11$

**Resultado:** $(r, s, t) = (3, 0, -1)$

---

## Ejercicio 52

Sistema: $x + y - 5z = 11$, $-x - 2y - 3z = 7$, $6x - 5y = 28$

$$
\left[\begin{array}{ccc|c}
1 & 1 & -5 & 11 \\
-1 & -2 & -3 & 7 \\
6 & -5 & 0 & 28
\end{array}\right]
$$

$R_2 \to R_2 + R_1$, $R_3 \to R_3 - 6R_1$:

$$
\left[\begin{array}{ccc|c}
1 & 1 & -5 & 11 \\
0 & -1 & -8 & 18 \\
0 & -11 & 30 & -38
\end{array}\right]
$$

$R_2 \to -R_2$:

$$
\left[\begin{array}{ccc|c}
1 & 1 & -5 & 11 \\
0 & 1 & 8 & -18 \\
0 & -11 & 30 & -38
\end{array}\right]
$$

$R_1 \to R_1 - R_2$, $R_3 \to R_3 + 11R_2$:

$$
\left[\begin{array}{ccc|c}
1 & 0 & -13 & 29 \\
0 & 1 & 8 & -18 \\
0 & 0 & 118 & -236
\end{array}\right]
$$

$R_3 \to \frac{1}{118}R_3$:

$$
\left[\begin{array}{ccc|c}
1 & 0 & -13 & 29 \\
0 & 1 & 8 & -18 \\
0 & 0 & 1 & -2
\end{array}\right]
$$

$R_1 \to R_1 + 13R_3$, $R_2 \to R_2 - 8R_3$:

$$
\left[\begin{array}{ccc|c}
1 & 0 & 0 & 3 \\
0 & 1 & 0 & -2 \\
0 & 0 & 1 & -2
\end{array}\right]
$$

**Comprobación:**

- $3 + (-2) - 5(-2) = 11$
- $-3 - 2(-2) - 3(-2) = 7$
- $6(3) - 5(-2) = 28$

**Resultado:** $(x, y, z) = (3, -2, -2)$
