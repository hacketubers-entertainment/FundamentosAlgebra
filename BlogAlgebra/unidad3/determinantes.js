contenidoEntrada = `
    <section>
      <h2>1. ¿Qué es un determinante?</h2>
      <p>Es un único número real asociado exclusivamente a matrices cuadradas (2 × 2, 3 × 3, 5 × 5, etc.). Si <strong>det(A) = 0</strong>, la matriz no tiene inversa.</p>
      <ul>
        <li><strong>Para 2 × 2:</strong> Se calcula multiplicando la diagonal principal menos la diagonal secundaria: <code>det = ad − bc</code>.</li>
        <li><strong>Propiedades útiles:</strong> Si una fila o columna es de puros ceros, o dos filas son proporcionales, el determinante es 0. Si la matriz es triangular, el determinante es el producto de su diagonal principal.</li>
      </ul>
    </section>

    <section>
      <h2>2. Regla de Sarrus para matrices 3 × 3 (Ejercicios 21–28)</h2>
      <p>Este método funciona <strong>únicamente</strong> para matrices de 3 × 3.</p>
      <ol>
        <li>Copia las dos primeras filas debajo de la matriz original.</li>
        <li><strong>Diagonales que bajan (+):</strong> Multiplica los 3 elementos de cada una de las 3 diagonales descendentes y suma los resultados.</li>
        <li><strong>Diagonales que suben (−):</strong> Multiplica los 3 elementos de cada una de las 3 diagonales ascendentes y suma los resultados.</li>
        <li><strong>Resta:</strong> Calcula <code>(Suma bajan) − (Suma suben)</code>. Cuida el signo si la suma de las que suben es negativa.</li>
      </ol>

      <h3>Ejemplo de desarrollo (Ejercicio 22)</h3>
      <pre>
 10  -5   0
  7  -2  -1
  5  -3   1
-----------
 10  -5   0
  7  -2  -1
      </pre>
      <ul>
        <li><strong>Bajan:</strong> (10)(−2)(1) + (7)(−3)(0) + (5)(−5)(−1) = −20 + 0 + 25 = 5</li>
        <li><strong>Suben:</strong> (5)(−2)(0) + (10)(−3)(−1) + (7)(−5)(1) = 0 + 30 − 35 = −5</li>
        <li><strong>Resta:</strong> 5 − (−5) = <strong>10</strong></li>
      </ul>
    </section>

    <section>
      <h2>3. Método de Cofactores (Comprobación 3 × 3 y Matrices 5 × 5: Ejercicios 29–36)</h2>
      <p>Funciona para matrices cuadradas de cualquier tamaño reduciendo paso a paso el orden de la matriz hasta llegar a determinantes de 3 × 3 o 2 × 2.</p>
      <ol>
        <li><strong>Elige el mejor renglón o columna:</strong> Selecciona el que tenga la mayor cantidad de ceros para ahorrar cálculos.</li>
        <li><strong>Aplica el tablero de signos:</strong> Cada posición (i, j) lleva el signo <code>(-1)^(i+j)</code>, alternando <code>+ - + - +</code> desde la esquina superior izquierda.</li>
        <li><strong>Calcula cada menor M<sub>ij</sub>:</strong> Tacha el renglón <em>i</em> y la columna <em>j</em> del elemento elegido y calcula el determinante de la submatriz restante.</li>
        <li><strong>Multiplica y suma:</strong> <code>det(A) = Σ a<sub>ij</sub> · C<sub>ij</sub></code>, donde <code>C<sub>ij</sub> = (-1)^(i+j) · M<sub>ij</sub></code>.</li>
      </ol>

      <h3>Ejemplo en 3 × 3 (Comprobación del Ejercicio 22 por Renglón 1)</h3>
      <p>Se elige el renglón 1 (10, −5, 0) porque contiene un cero. Signos: (+, −, +).</p>
      <pre>
det = 10 · | -2  -1 |  - (-5) · | 7  -1 |  + 0
           | -3   1 |           | 5   1 |

det = 10(-2 - 3) + 5(7 + 5) = -50 + 60 = 10
      </pre>

      <h3>Desarrollo en matrices 5 × 5 (Ejemplo: Ejercicio 29)</h3>
      <ol>
        <li>Se elige el <strong>renglón 4</strong> (4, 0, −1, −3, −7) porque tiene un cero en a<sub>42</sub>.</li>
        <li>Los signos del renglón 4 son <code>(-, +, -, +, -)</code>, por lo que queda: <code>det = -4·M<sub>41</sub> + 0 - (-1)·M<sub>43</sub> + (-3)·M<sub>44</sub> - (-7)·M<sub>45</sub></code>.</li>
        <li>Cada menor 4 × 4 se vuelve a expandir por cofactores (eligiendo su fila con ceros) para obtener determinantes 3 × 3 que se resuelven con Sarrus.</li>
        <li>Se sustituyen los valores encontrados: <code>-4(-2700) + 1(-720) - 3(1125) + 7(765) = 12060</code>.</li>
      </ol>
    </section>
  `;
