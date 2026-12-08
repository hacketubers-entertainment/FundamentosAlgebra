contenidoEntrada = `
    <section>
      <h2>1. Conceptos previos y verificación de orden</h2>
      <p>Una matriz de orden <strong>m × n</strong> tiene <strong>m</strong> renglones y <strong>n</strong> columnas. Antes de resolver cualquier operación con matrices, el primer paso obligatorio es verificar los órdenes para saber si la operación existe.</p>
    </section>

    <section>
      <h2>2. Suma y resta de matrices (Ejercicios 1–4)</h2>
      <p><strong>Condición:</strong> Todas las matrices involucradas deben tener exactamente el mismo orden.</p>
      <ol>
        <li>Verifica que el número de renglones y columnas coincida en todas las matrices.</li>
        <li>Si hay paréntesis, resuelve primero la operación interna.</li>
        <li>Suma o resta elemento por elemento (posición <em>ij</em> con posición <em>ij</em>), cuidando las leyes de signos al restar números negativos.</li>
      </ol>

      <h3>Ejemplo de desarrollo (Ejercicio 2)</h3>
      <pre>
[ -1   3 ]   ( [  4   5 ]   [ -3  -3 ] )
[ -6  -1 ] - ( [  0  -6 ] - [  6  -4 ] )
      </pre>
      <ol>
        <li>Todas son de orden 2 × 2, por lo que sí se puede operar.</li>
        <li>Resolvemos el paréntesis:
          <pre>
[ 4 - (-3)    5 - (-3) ]   [  7   8 ]
[ 0 - 6      -6 - (-4) ] = [ -6  -2 ]
          </pre>
        </li>
        <li>Restamos a la primera matriz:
          <pre>
[ -1 - 7      3 - 8    ]   [ -8  -5 ]
[ -6 - (-6)  -1 - (-2) ] = [  0   1 ]
          </pre>
        </li>
      </ol>
    </section>

    <section>
      <h2>3. Multiplicación por un escalar (Ejercicios 5–8)</h2>
      <p><strong>Condición:</strong> Ninguna. Un escalar (número real) puede multiplicar a cualquier matriz sin importar su tamaño.</p>
      <ol>
        <li>Si hay escalares anidados con paréntesis, multiplica primero el escalar interior por cada elemento de la matriz (o multiplica ambos escalares entre sí).</li>
        <li>Multiplica el resultado por el escalar exterior aplicando ley de signos en cada entrada.</li>
      </ol>

      <h3>Ejemplo de desarrollo (Ejercicio 7)</h3>
      <pre>
5 · ( 2 · [ -2  -4 ] )
          [ -1  -5 ]
      </pre>
      <ol>
        <li>Escalar interior (× 2):
          <pre>
[ -4   -8 ]
[ -2  -10 ]
          </pre>
        </li>
        <li>Escalar exterior (× 5):
          <pre>
[ -20  -40 ]
[ -10  -50 ]
          </pre>
        </li>
      </ol>
    </section>

    <section>
      <h2>4. Multiplicación matricial (Ejercicios 9–12)</h2>
      <p><strong>Condición:</strong> El número de columnas de la primera matriz debe ser igual al número de renglones de la segunda matriz: <strong>(m × n) · (n × p) = (m × p)</strong>. El orden importa (A·B ≠ B·A).</p>
      <ol>
        <li>Escribe los órdenes uno junto al otro y confirma que los números internos coinciden.</li>
        <li>Resuelve primero el producto dentro de los paréntesis (o de izquierda a derecha si no hay paréntesis).</li>
        <li>Para cada posición <em>c<sub>ij</sub></em> del resultado, multiplica el <strong>renglón i</strong> de la primera matriz por la <strong>columna j</strong> de la segunda, término a término, y suma los productos.</li>
      </ol>

      <h3>Ejemplo de desarrollo (Ejercicio 10)</h3>
      <p>Órdenes: (3 × 2) · ((2 × 2) · (2 × 2)). Los internos coinciden (2 = 2) y el resultado final será de 3 × 2.</p>
      <ol>
        <li>Producto del paréntesis:
          <pre>
[ 4   2 ]   [ -1  3 ]   [ 4(-1)+2(1)    4(3)+2(2)  ]   [ -2  16 ]
[ 2  -5 ] · [  1  2 ] = [ 2(-1)-5(1)    2(3)-5(2)  ] = [ -7  -4 ]
          </pre>
        </li>
        <li>Multiplicación con la matriz izquierda (renglón por columna):
          <pre>
[ 1   2 ]             [ 1(-2)+2(-7)   1(16)+2(-4) ]   [ -16   8 ]
[ 3  -4 ] · [ -2 16 ] = [ 3(-2)-4(-7)   3(16)-4(-4) ] = [  22  64 ]
[ 2  -4 ]   [ -7 -4 ]   [ 2(-2)-4(-7)   2(16)-4(-4) ]   [  24  48 ]
          </pre>
        </li>
      </ol>
    </section>
  `;
