contenidoEntrada = `
    <section>
      <h2>1. Matriz inversa de 2 × 2 y 3 × 3 (Ejercicios 13–20)</h2>
      <p>Solo las matrices cuadradas con <strong>det(A) ≠ 0</strong> tienen inversa. Al finalizar, siempre se comprueba verificando que <code>A · A⁻¹ = I</code>.</p>
      <ul>
        <li><strong>Atajo para 2 × 2:</strong> Intercambia los elementos de la diagonal principal (a y d), cambia el signo de b y c, y divide todo entre <code>ad − bc</code>.</li>
        <li><strong>Para 3 × 3 con Gauss-Jordan:</strong> Arma la matriz aumentada <code>[A | I]</code> pegando la matriz identidad a la derecha y aplica operaciones de renglón hasta dejar <code>[I | A⁻¹]</code>. (También se puede calcular mediante <code>A⁻¹ = (1 / det(A)) · adj(A)</code>).</li>
        <li><strong>Cuando no hay inversa:</strong> Si el determinante da 0 (por ejemplo, el Ejercicio 15 tiene un renglón completo de ceros), la inversa no existe.</li>
      </ul>
    </section>

    <section>
      <h2>2. Regla de Cramer (Ejercicios 53–60)</h2>
      <p>Permite hallar cada incógnita como una división de determinantes. Solo funciona si <strong>det(A) ≠ 0</strong>.</p>
      <ol>
        <li>Calcula el determinante principal <code>det(A)</code> con la matriz de coeficientes (usando Sarrus en sistemas 3 × 3).</li>
        <li>Si <code>det(A) = 0</code> (como en los ejercicios 53 y 57), Cramer no sirve y se usa Gauss para ver si hay infinitas soluciones o ninguna.</li>
        <li>Para cada incógnita, reemplaza su columna en <code>A</code> por el vector de resultados <code>B</code> y calcula su determinante (<code>det(A<sub>x</sub>)</code>, <code>det(A<sub>y</sub>)</code>, <code>det(A<sub>z</sub>)</code>).</li>
        <li>Divide cada determinante entre <code>det(A)</code>: <code>x = det(A<sub>x</sub>)/det(A)</code>, <code>y = det(A<sub>y</sub>)/det(A)</code>, <code>z = det(A<sub>z</sub>)/det(A)</code>.</li>
        <li>Comprueba los valores en las ecuaciones originales.</li>
      </ol>

      <h3>Ejemplo de desarrollo (Ejercicio 55)</h3>
      <p>Sistema: <code>x − z = 2</code>, <code>−4x + 6y = −10</code>, <code>−6x + 5y − z = −21</code>.</p>
      <ul>
        <li><code>det(A) = -22</code> (como es distinto de 0, sí aplica Cramer).</li>
        <li><code>det(A<sub>x</sub>) = -88</code> → <code>x = -88 / -22 = 4</code></li>
        <li><code>det(A<sub>y</sub>) = -22</code> → <code>y = -22 / -22 = 1</code></li>
        <li><code>det(A<sub>z</sub>) = -44</code> → <code>z = -44 / -22 = 2</code></li>
      </ul>
    </section>

    <section>
      <h2>3. Ecuaciones matriciales AX = B (Ejercicios 61–68)</h2>
      <p>Se resuelven despejando el término que contiene la matriz incógnita y multiplicando por la inversa <strong>por la izquierda</strong> (<code>X = A⁻¹ · B</code>).</p>
      <ol>
        <li>Pasa sumando o restando las matrices independientes al otro lado del igual hasta dejar la ecuación en la forma <code>A·X = B</code>.</li>
        <li>Calcula el determinante de <code>A</code> (para 2 × 2: <code>ad − bc</code>). Si es 0 (como en el Ejercicio 61), <code>A</code> no tiene inversa.</li>
        <li>Obtén <code>A⁻¹</code> usando la fórmula de inversa 2 × 2.</li>
        <li>Multiplica <code>A⁻¹ · B</code> (respetando el orden, nunca <code>B · A⁻¹</code>) y simplifica cada entrada.</li>
      </ol>

      <h3>Ejemplo de desarrollo (Ejercicio 63)</h3>
      <pre>
[ 6 ]   [ -3  -2 ]       [   5 ]
[ 0 ] = [  7   8 ] · C + [ -11 ]
      </pre>
      <ol>
        <li>Despejamos <code>A·C = B</code> restando la matriz constante:
          <pre>
[ -3  -2 ]       [ 6 - 5     ]   [  1 ]
[  7   8 ] · C = [ 0 - (-11) ] = [ 11 ]
          </pre>
        </li>
        <li>Calculamos determinante e inversa de A: <code>det(A) = (-3)(8) - (-2)(7) = -10</code>.
          <pre>
A⁻¹ = (-1/10) · [  8   2 ]
                [ -7  -3 ]
          </pre>
        </li>
        <li>Multiplicamos <code>C = A⁻¹ · B</code>:
          <pre>
C = (-1/10) · [  8(1) + 2(11)  ] = (-1/10) · [  30 ] = [ -3 ]
              [ -7(1) + (-3)11 ]             [ -40 ]   [  4 ]
          </pre>
        </li>
      </ol>
    </section>
  `;
