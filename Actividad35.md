# Actividad #35

## Regla de Cramer

### Ejercicio 53

Sistema: $-3x - 3y + 3z = -12$, $5x + y - z = 8$, $2x = 2$

$$
\det(A) = \begin{vmatrix}-3 & -3 & 3\\ 5 & 1 & -1\\ 2 & 0 & 0\end{vmatrix}
$$

- Bajan: $(-3)(1)(0) + (5)(0)(3) + (2)(-3)(-1) = 6$
- Suben: $(2)(1)(3) + (-3)(0)(-1) + (5)(-3)(0) = 6$
- $\det(A) = 6 - 6 = 0$

Como $\det(A) = 0$, no se puede usar Cramer. Revisando por Gauss: de $2x = 2$ sale $x = 1$; al sustituir en las otras dos ecuaciones, ambas quedan como $y - z = 3$.

**Resultado:** El sistema es **compatible indeterminado (infinitas soluciones)** porque $\det(A) = 0$ y dos ecuaciones son equivalentes.

---

### Ejercicio 54

Sistema: $5b - 5c = 10$, $a - 2c = -13$, $-4a + 2b - 6c = 8$

$$
\det(A) = \begin{vmatrix}0 & 5 & -5\\ 1 & 0 & -2\\ -4 & 2 & -6\end{vmatrix} = (0 - 10 + 40) - (0 + 0 - 30) = 30 - (-30) = 60
$$

$$
\det(A_a) = \begin{vmatrix}10 & 5 & -5\\ -13 & 0 & -2\\ 8 & 2 & -6\end{vmatrix} = (0 + 130 - 80) - (0 - 40 + 390) = 50 - 350 = -300
$$

$$
\det(A_b) = \begin{vmatrix}0 & 10 & -5\\ 1 & -13 & -2\\ -4 & 8 & -6\end{vmatrix} = (0 - 40 + 80) - (-260 + 0 - 60) = 40 - (-320) = 360
$$

$$
\det(A_c) = \begin{vmatrix}0 & 5 & 10\\ 1 & 0 & -13\\ -4 & 2 & 8\end{vmatrix} = (0 + 20 + 260) - (0 + 0 + 40) = 280 - 40 = 240
$$

- $a = \frac{-300}{60} = -5$
- $b = \frac{360}{60} = 6$
- $c = \frac{240}{60} = 4$

**Comprobación:**

- $5(6) - 5(4) = 10$
- $-5 - 2(4) = -13$
- $-4(-5) + 2(6) - 6(4) = 8$

**Resultado:** $(a, b, c) = (-5, 6, 4)$

---

### Ejercicio 55

Sistema: $x - z = 2$, $-4x + 6y = -10$, $-6x + 5y - z = -21$

$$
\det(A) = \begin{vmatrix}1 & 0 & -1\\ -4 & 6 & 0\\ -6 & 5 & -1\end{vmatrix} = (-6 + 20 + 0) - (36 + 0 + 0) = 14 - 36 = -22
$$

$$
\det(A_x) = \begin{vmatrix}2 & 0 & -1\\ -10 & 6 & 0\\ -21 & 5 & -1\end{vmatrix} = (-12 + 50 + 0) - (126 + 0 + 0) = 38 - 126 = -88
$$

$$
\det(A_y) = \begin{vmatrix}1 & 2 & -1\\ -4 & -10 & 0\\ -6 & -21 & -1\end{vmatrix} = (10 - 84 + 0) - (-60 + 0 + 8) = -74 - (-52) = -22
$$

$$
\det(A_z) = \begin{vmatrix}1 & 0 & 2\\ -4 & 6 & -10\\ -6 & 5 & -21\end{vmatrix} = (-126 - 40 + 0) - (-72 - 50 + 0) = -166 - (-122) = -44
$$

- $x = \frac{-88}{-22} = 4$
- $y = \frac{-22}{-22} = 1$
- $z = \frac{-44}{-22} = 2$

**Comprobación:**

- $4 - 2 = 2$
- $-4(4) + 6(1) = -10$
- $-6(4) + 5(1) - 2 = -21$

**Resultado:** $(x, y, z) = (4, 1, 2)$

---

### Ejercicio 56

Sistema: $4x - 6y + z = -3$, $2x = -6$, $3x - 4y - 2z = 5$

$$
\det(A) = \begin{vmatrix}4 & -6 & 1\\ 2 & 0 & 0\\ 3 & -4 & -2\end{vmatrix} = (0 - 8 + 0) - (0 + 0 + 24) = -8 - 24 = -32
$$

$$
\det(A_x) = \begin{vmatrix}-3 & -6 & 1\\ -6 & 0 & 0\\ 5 & -4 & -2\end{vmatrix} = (0 + 24 + 0) - (0 + 0 - 72) = 24 - (-72) = 96
$$

$$
\det(A_y) = \begin{vmatrix}4 & -3 & 1\\ 2 & -6 & 0\\ 3 & 5 & -2\end{vmatrix} = (48 + 10 + 0) - (-18 + 0 + 12) = 58 - (-6) = 64
$$

$$
\det(A_z) = \begin{vmatrix}4 & -6 & -3\\ 2 & 0 & -6\\ 3 & -4 & 5\end{vmatrix} = (0 + 24 + 108) - (0 + 96 - 60) = 132 - 36 = 96
$$

- $x = \frac{96}{-32} = -3$
- $y = \frac{64}{-32} = -2$
- $z = \frac{96}{-32} = -3$

**Comprobación:**

- $4(-3) - 6(-2) + (-3) = -3$
- $2(-3) = -6$
- $3(-3) - 4(-2) - 2(-3) = 5$

**Resultado:** $(x, y, z) = (-3, -2, -3)$

---

### Ejercicio 57

Sistema: $-x + 2y - 5z = 26$, $-x - 4y + z = -16$, $-y + z = -7$

$$
\det(A) = \begin{vmatrix}-1 & 2 & -5\\ -1 & -4 & 1\\ 0 & -1 & 1\end{vmatrix}
$$

- Bajan: $(-1)(-4)(1) + (-1)(-1)(-5) + (0)(2)(1) = 4 - 5 + 0 = -1$
- Suben: $(0)(-4)(-5) + (-1)(-1)(1) + (-1)(2)(1) = 0 + 1 - 2 = -1$
- $\det(A) = -1 - (-1) = 0$

Como $\det(A) = 0$, Cramer no aplica. Si restamos la ecuación 1 menos la ecuación 2 queda $6y - 6z = 42$, que al dividir entre $-6$ da $-y + z = -7$ (igual a la tercera ecuación).

**Resultado:** El sistema es **compatible indeterminado (infinitas soluciones)** porque $\det(A) = 0$ y la tercera ecuación depende de las otras dos.

---

### Ejercicio 58

Sistema: $-3x - 5y - z = 11$, $-4z = -12$, $5x - y + z = 17$

$$
\det(A) = \begin{vmatrix}-3 & -5 & -1\\ 0 & 0 & -4\\ 5 & -1 & 1\end{vmatrix} = (0 + 0 + 100) - (0 - 12 + 0) = 100 - (-12) = 112
$$

$$
\det(A_x) = \begin{vmatrix}11 & -5 & -1\\ -12 & 0 & -4\\ 17 & -1 & 1\end{vmatrix} = (0 - 12 + 340) - (0 + 44 + 60) = 328 - 104 = 224
$$

$$
\det(A_y) = \begin{vmatrix}-3 & 11 & -1\\ 0 & -12 & -4\\ 5 & 17 & 1\end{vmatrix} = (36 + 0 - 220) - (60 + 204 + 0) = -184 - 264 = -448
$$

$$
\det(A_z) = \begin{vmatrix}-3 & -5 & 11\\ 0 & 0 & -12\\ 5 & -1 & 17\end{vmatrix} = (0 + 0 + 300) - (0 - 36 + 0) = 300 - (-36) = 336
$$

- $x = \frac{224}{112} = 2$
- $y = \frac{-448}{112} = -4$
- $z = \frac{336}{112} = 3$

**Comprobación:**

- $-3(2) - 5(-4) - 3 = 11$
- $-4(3) = -12$
- $5(2) - (-4) + 3 = 17$

**Resultado:** $(x, y, z) = (2, -4, 3)$

---

### Ejercicio 59

Sistema: $-6r + s - 3t = -2$, $3r - t = -15$, $6r - 5s = -8$

$$
\det(A) = \begin{vmatrix}-6 & 1 & -3\\ 3 & 0 & -1\\ 6 & -5 & 0\end{vmatrix} = (0 + 45 - 6) - (0 - 30 + 0) = 39 - (-30) = 69
$$

$$
\det(A_r) = \begin{vmatrix}-2 & 1 & -3\\ -15 & 0 & -1\\ -8 & -5 & 0\end{vmatrix} = (0 - 225 + 8) - (0 - 10 + 0) = -217 - (-10) = -207
$$

$$
\det(A_s) = \begin{vmatrix}-6 & -2 & -3\\ 3 & -15 & -1\\ 6 & -8 & 0\end{vmatrix} = (0 + 72 + 12) - (270 - 48 + 0) = 84 - 222 = -138
$$

$$
\det(A_t) = \begin{vmatrix}-6 & 1 & -2\\ 3 & 0 & -15\\ 6 & -5 & -8\end{vmatrix} = (0 + 30 - 90) - (0 - 450 - 24) = -60 - (-474) = 414
$$

- $r = \frac{-207}{69} = -3$
- $s = \frac{-138}{69} = -2$
- $t = \frac{414}{69} = 6$

**Comprobación:**

- $-6(-3) + (-2) - 3(6) = -2$
- $3(-3) - 6 = -15$
- $6(-3) - 5(-2) = -8$

**Resultado:** $(r, s, t) = (-3, -2, 6)$

---

### Ejercicio 60

Sistema: $5a + 4b = -16$, $2a + 4b + 4c = -24$, $6a + c = -2$

$$
\det(A) = \begin{vmatrix}5 & 4 & 0\\ 2 & 4 & 4\\ 6 & 0 & 1\end{vmatrix} = (20 + 0 + 96) - (0 + 0 + 8) = 116 - 8 = 108
$$

$$
\det(A_a) = \begin{vmatrix}-16 & 4 & 0\\ -24 & 4 & 4\\ -2 & 0 & 1\end{vmatrix} = (-64 + 0 - 32) - (0 + 0 - 96) = -96 - (-96) = 0
$$

$$
\det(A_b) = \begin{vmatrix}5 & -16 & 0\\ 2 & -24 & 4\\ 6 & -2 & 1\end{vmatrix} = (-120 + 0 - 384) - (0 - 40 - 32) = -504 - (-72) = -432
$$

$$
\det(A_c) = \begin{vmatrix}5 & 4 & -16\\ 2 & 4 & -24\\ 6 & 0 & -2\end{vmatrix} = (-40 + 0 - 576) - (-384 + 0 - 16) = -616 - (-400) = -216
$$

- $a = \frac{0}{108} = 0$
- $b = \frac{-432}{108} = -4$
- $c = \frac{-216}{108} = -2$

**Comprobación:**

- $5(0) + 4(-4) = -16$
- $2(0) + 4(-4) + 4(-2) = -24$
- $6(0) + (-2) = -2$

**Resultado:** $(a, b, c) = (0, -4, -2)$

---

## Ecuaciones matriciales

### Ejercicio 61

$$
\begin{bmatrix}0 & 0\\ 5 & -5\end{bmatrix}X - \begin{bmatrix}6\\ 2\end{bmatrix} = \begin{bmatrix}-6\\ 8\end{bmatrix}
$$

Despejamos $AX = B$:

$$
\begin{bmatrix}0 & 0\\ 5 & -5\end{bmatrix}X = \begin{bmatrix}-6\\ 8\end{bmatrix} + \begin{bmatrix}6\\ 2\end{bmatrix} = \begin{bmatrix}0\\ 10\end{bmatrix}
$$

Calculamos $\det(A) = (0)(-5) - (0)(5) = 0$.

**Resultado:** La matriz $A$ **no tiene inversa** ($\det(A) = 0$). Al desarrollar el sistema queda $0 = 0$ y $5x_1 - 5x_2 = 10$, por lo que tiene **infinitas soluciones** ($x_1 - x_2 = 2$).

---

### Ejercicio 62

$$
\begin{bmatrix}10 & 5\\ 2 & 0\end{bmatrix}Z + \begin{bmatrix}-1 & 1\\ -2 & -7\end{bmatrix} = \begin{bmatrix}29 & 16\\ 14 & -7\end{bmatrix}
$$

1. Despejamos $AZ = B$:

$$
\begin{bmatrix}10 & 5\\ 2 & 0\end{bmatrix}Z = \begin{bmatrix}29 & 16\\ 14 & -7\end{bmatrix} - \begin{bmatrix}-1 & 1\\ -2 & -7\end{bmatrix} = \begin{bmatrix}30 & 15\\ 16 & 0\end{bmatrix}
$$

2.Inversa de $A$ con $\det(A) = (10)(0) - (5)(2) = -10$:

$$
A^{-1} = -\frac{1}{10}\begin{bmatrix}0 & -5\\ -2 & 10\end{bmatrix}
$$

3.Multiplicamos $Z = A^{-1}B$:

$$
Z = -\frac{1}{10}\begin{bmatrix}0 & -5\\ -2 & 10\end{bmatrix}\begin{bmatrix}30 & 15\\ 16 & 0\end{bmatrix} = -\frac{1}{10}\begin{bmatrix}-80 & 0\\ 100 & -30\end{bmatrix}
$$

**Resultado:**

$$
Z = \begin{bmatrix}8 & 0\\ -10 & 3\end{bmatrix}
$$

---

### Ejercicio 63

$$
\begin{bmatrix}6\\ 0\end{bmatrix} = \begin{bmatrix}-3 & -2\\ 7 & 8\end{bmatrix}C + \begin{bmatrix}5\\ -11\end{bmatrix}
$$

1. Despejamos $AC = B$:

$$
\begin{bmatrix}-3 & -2\\ 7 & 8\end{bmatrix}C = \begin{bmatrix}6\\ 0\end{bmatrix} - \begin{bmatrix}5\\ -11\end{bmatrix} = \begin{bmatrix}1\\ 11\end{bmatrix}
$$

2.Inversa de $A$ con $\det(A) = (-3)(8) - (-2)(7) = -24 + 14 = -10$:

$$
A^{-1} = -\frac{1}{10}\begin{bmatrix}8 & 2\\ -7 & -3\end{bmatrix}
$$

3.Multiplicamos $C = A^{-1}B$:

$$
C = -\frac{1}{10}\begin{bmatrix}8 & 2\\ -7 & -3\end{bmatrix}\begin{bmatrix}1\\ 11\end{bmatrix} = -\frac{1}{10}\begin{bmatrix}30\\ -40\end{bmatrix}
$$

**Resultado:**

$$
C = \begin{bmatrix}-3\\ 4\end{bmatrix}
$$

---

### Ejercicio 64

$$
\begin{bmatrix}6 & -37\\ -4 & -47\end{bmatrix} = \begin{bmatrix}11 & -2\\ 5 & -2\end{bmatrix} - \left(\begin{bmatrix}-2 & 3\\ -3 & 3\end{bmatrix}Y\right)
$$

1. Despejamos $AY = B$:

$$
\begin{bmatrix}-2 & 3\\ -3 & 3\end{bmatrix}Y = \begin{bmatrix}11 & -2\\ 5 & -2\end{bmatrix} - \begin{bmatrix}6 & -37\\ -4 & -47\end{bmatrix} = \begin{bmatrix}5 & 35\\ 9 & 45\end{bmatrix}
$$

2.Inversa de $A$ con $\det(A) = (-2)(3) - (3)(-3) = -6 + 9 = 3$:

$$
A^{-1} = \frac{1}{3}\begin{bmatrix}3 & -3\\ 3 & -2\end{bmatrix}
$$

3.Multiplicamos $Y = A^{-1}B$:

$$
Y = \frac{1}{3}\begin{bmatrix}3 & -3\\ 3 & -2\end{bmatrix}\begin{bmatrix}5 & 35\\ 9 & 45\end{bmatrix} = \frac{1}{3}\begin{bmatrix}-12 & -30\\ -3 & 15\end{bmatrix}
$$

**Resultado:**

$$
Y = \begin{bmatrix}-4 & -10\\ -1 & 5\end{bmatrix}
$$

---

### Ejercicio 65

$$
\begin{bmatrix}-23 & -5\\ 31 & -5\end{bmatrix} = \begin{bmatrix}-2 & 5\\ 2 & -6\end{bmatrix}C - \begin{bmatrix}-3 & -2\\ 3 & 9\end{bmatrix}
$$

1. Despejamos $AC = B$:

$$
\begin{bmatrix}-2 & 5\\ 2 & -6\end{bmatrix}C = \begin{bmatrix}-23 & -5\\ 31 & -5\end{bmatrix} + \begin{bmatrix}-3 & -2\\ 3 & 9\end{bmatrix} = \begin{bmatrix}-26 & -7\\ 34 & 4\end{bmatrix}
$$

2.Inversa de $A$ con $\det(A) = (-2)(-6) - (5)(2) = 12 - 10 = 2$:

$$
A^{-1} = \frac{1}{2}\begin{bmatrix}-6 & -5\\ -2 & -2\end{bmatrix}
$$

3.Multiplicamos $C = A^{-1}B$:

$$
C = \frac{1}{2}\begin{bmatrix}-6 & -5\\ -2 & -2\end{bmatrix}\begin{bmatrix}-26 & -7\\ 34 & 4\end{bmatrix} = \frac{1}{2}\begin{bmatrix}-14 & 22\\ -16 & 6\end{bmatrix}
$$

**Resultado:**

$$
C = \begin{bmatrix}-7 & 11\\ -8 & 3\end{bmatrix}
$$

---

### Ejercicio 66

$$
\begin{bmatrix}11 & 9\\ 4 & -8\end{bmatrix} + \begin{bmatrix}2 & 6\\ -1 & -1\end{bmatrix}X = \begin{bmatrix}1 & -13\\ 7 & -5\end{bmatrix}
$$

1. Despejamos $AX = B$:

$$
\begin{bmatrix}2 & 6\\ -1 & -1\end{bmatrix}X = \begin{bmatrix}1 & -13\\ 7 & -5\end{bmatrix} - \begin{bmatrix}11 & 9\\ 4 & -8\end{bmatrix} = \begin{bmatrix}-10 & -22\\ 3 & 3\end{bmatrix}
$$

2.Inversa de $A$ con $\det(A) = (2)(-1) - (6)(-1) = -2 + 6 = 4$:

$$
A^{-1} = \frac{1}{4}\begin{bmatrix}-1 & -6\\ 1 & 2\end{bmatrix}
$$

3.Multiplicamos $X = A^{-1}B$:

$$
X = \frac{1}{4}\begin{bmatrix}-1 & -6\\ 1 & 2\end{bmatrix}\begin{bmatrix}-10 & -22\\ 3 & 3\end{bmatrix} = \frac{1}{4}\begin{bmatrix}-8 & 4\\ -4 & -16\end{bmatrix}
$$

**Resultado:**

$$
X = \begin{bmatrix}-2 & 1\\ -1 & -4\end{bmatrix}
$$

---

### Ejercicio 67

$$
\begin{bmatrix}-25\\ -9\end{bmatrix} = \begin{bmatrix}-2\\ 10\end{bmatrix} + \begin{bmatrix}-4 & -11\\ -2 & -7\end{bmatrix}Y
$$

1. Despejamos $AY = B$:

$$
\begin{bmatrix}-4 & -11\\ -2 & -7\end{bmatrix}Y = \begin{bmatrix}-25\\ -9\end{bmatrix} - \begin{bmatrix}-2\\ 10\end{bmatrix} = \begin{bmatrix}-23\\ -19\end{bmatrix}
$$

2.Inversa de $A$ con $\det(A) = (-4)(-7) - (-11)(-2) = 28 - 22 = 6$:

$$
A^{-1} = \frac{1}{6}\begin{bmatrix}-7 & 11\\ 2 & -4\end{bmatrix}
$$

3.Multiplicamos $Y = A^{-1}B$:

$$
Y = \frac{1}{6}\begin{bmatrix}-7 & 11\\ 2 & -4\end{bmatrix}\begin{bmatrix}-23\\ -19\end{bmatrix} = \frac{1}{6}\begin{bmatrix}-48\\ 30\end{bmatrix}
$$

**Resultado:**

$$
Y = \begin{bmatrix}-8\\ 5\end{bmatrix}
$$

---

### Ejercicio 68

$$
\begin{bmatrix}0\\ -4\end{bmatrix} - \left(\begin{bmatrix}3 & 2\\ 1 & 3\end{bmatrix}X\right) = \begin{bmatrix}9\\ 6\end{bmatrix}
$$

1. Despejamos $AX = B$:

$$
\begin{bmatrix}3 & 2\\ 1 & 3\end{bmatrix}X = \begin{bmatrix}0\\ -4\end{bmatrix} - \begin{bmatrix}9\\ 6\end{bmatrix} = \begin{bmatrix}-9\\ -10\end{bmatrix}
$$

2.Inversa de $A$ con $\det(A) = (3)(3) - (2)(1) = 9 - 2 = 7$:

$$
A^{-1} = \frac{1}{7}\begin{bmatrix}3 & -2\\ -1 & 3\end{bmatrix}
$$

3.Multiplicamos $X = A^{-1}B$:

$$
X = \frac{1}{7}\begin{bmatrix}3 & -2\\ -1 & 3\end{bmatrix}\begin{bmatrix}-9\\ -10\end{bmatrix} = \frac{1}{7}\begin{bmatrix}-7\\ -21\end{bmatrix}
$$

**Resultado:**

$$
X = \begin{bmatrix}-1\\ -3\end{bmatrix}
$$
