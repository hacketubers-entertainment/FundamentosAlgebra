contenidoEntrada = `
    <section>
      <h2>1. Preparación: Matriz aumentada [A | B]</h2>
      <ol>
        <li>Ordena las incógnitas igual en todas las ecuaciones (por ejemplo: x, y, z o a, b, c).</li>
        <li>Si falta una incógnita en una ecuación, coloca un <strong>0</strong> en su lugar.</li>
        <li>Escribe solo los coeficientes del lado izquierdo y los resultados (constantes) del lado derecho separados por una barra.</li>
      </ol>
      <p><strong>Operaciones elementales permitidas:</strong></p>
      <ul>
        <li>Intercambiar dos renglones (<code>R<sub>i</sub> ↔ R<sub>j</sub></code>).</li>
        <li>Multiplicar un renglón por un número distinto de cero (<code>R<sub>i</sub> → k·R<sub>i</sub></code>).</li>
        <li>Sumar o restar a un renglón un múltiplo de otro (<code>R<sub>i</sub> → R<sub>i</sub> + k·R<sub>j</sub></code>).</li>
      </ul>
    </section>

    <section>
      <h2>2. Método de Gauss (Ejercicios 37–44)</h2>
      <p><strong>Objetivo:</strong> Hacer ceros debajo de la diagonal principal (forma escalonada / triangular superior) y despejar de abajo hacia arriba (sustitución hacia atrás).</p>
      <ol>
        <li>Si conviene, intercambia renglones para tener un pivote cómodo (idealmente 1 o −1) arriba.</li>
        <li>Usa el Renglón 1 para volver ceros los números debajo del pivote en la columna 1.</li>
        <li>Usa el Renglón 2 para volver cero el número debajo del pivote en la columna 2.</li>
        <li>Despeja la última incógnita desde el Renglón 3 y sustituye hacia arriba en Renglón 2 y Renglón 1.</li>
        <li>Comprueba sustituyendo los valores en las tres ecuaciones originales.</li>
      </ol>

      <h3>Ejemplo de desarrollo (Ejercicio 40)</h3>
      <pre>
[  6   6   5 | 16 ]   R2 -> R2 + R1       [ 6    6   5 |  16 ]   R3 -> R3 + R2   [ 6   6   5 | 16 ]
[ -6   6   1 | 20 ]   R3 -> 3R3 - R1  =>  [ 0   12   6 |  36 ]        =>         [ 0  12   6 | 36 ]
[  2  -2   3 |  0 ]                       [ 0  -12   4 | -16 ]                   [ 0   0  10 | 20 ]
      </pre>
      <p>Sustitución hacia atrás: <code>10z = 20 → z = 2</code>; <code>12y + 6(2) = 36 → y = 2</code>; <code>6x + 6(2) + 5(2) = 16 → x = -1</code>.</p>
    </section>

    <section>
      <h2>3. Método de Gauss-Jordan (Ejercicios 45–52)</h2>
      <p><strong>Objetivo:</strong> Llegar a la forma escalonada reducida, haciendo ceros <strong>debajo y arriba</strong> de la diagonal principal, y convirtiendo todos los pivotes en 1 (matriz identidad a la izquierda).</p>
      <ol>
        <li>Aplica el mismo proceso que en Gauss para hacer ceros debajo de la diagonal.</li>
        <li>Convierte el último pivote en 1 dividiendo todo el Renglón 3 entre ese valor.</li>
        <li>Usa el Renglón 3 para hacer ceros arriba de él (columna 3).</li>
        <li>Convierte el pivote del Renglón 2 en 1 y haz cero el elemento arriba de él (columna 2).</li>
        <li>Convierte el pivote del Renglón 1 en 1. La solución se lee directamente de la última columna sin sustituir nada.</li>
      </ol>

      <h3>Ejemplo de desarrollo (Ejercicio 48)</h3>
      <pre>
[  3   0  -1 |  8 ]  R2->3R2+2R1   [ 3   0  -1 | 8 ]  R3->(R3+R2)/2  [ 3  0 -1 | 8 ]
[ -2   1   0 | -5 ]  R3->R3+R1  => [ 0   3  -2 | 1 ]       =>        [ 0  3 -2 | 1 ]
[ -3  -3   5 | -1 ]                [ 0  -3   4 | 7 ]                 [ 0  0  1 | 4 ]

R1->R1+R3, R2->R2+2R3 => [ 3 0 0 | 12 ]  R1->R1/3, R2->R2/3 => [ 1 0 0 | 4 ]
                         [ 0 3 0 |  9 ]                        [ 0 1 0 | 3 ]
                         [ 0 0 1 |  4 ]                        [ 0 0 1 | 4 ]
      </pre>
      <p>Solución directa: <strong>(r, s, t) = (4, 3, 4)</strong>.</p>
    </section>

    <section>
      <h2>4. Casos especiales al revisar el último renglón</h2>
      <ul>
        <li><strong>Compatible determinado (una solución):</strong> Llegas a valores concretos para cada incógnita.</li>
        <li><strong>Incompatible (sin solución):</strong> Aparece un renglón imposible como <code>[ 0  0  0 | 27 ]</code> (0 = 27), como ocurre en los ejercicios 45 y 47.</li>
        <li><strong>Compatible indeterminado (infinitas soluciones):</strong> Aparece un renglón de puros ceros <code>[ 0  0  0 | 0 ]</code> (0 = 0), como ocurre en el ejercicio 49.</li>
      </ul>
    </section>
  `;
