// =============================================================
//  matriz.js — Operaciones con matrices
//
//  Aquí vive SOLO la matemática: nada de canvas ni de botones.
//  Una matriz es un arreglo de renglones:
//
//      const A = [[1, 2, 3],
//                 [4, 5, 6]];      // orden 2 × 3
//
//      A[1][2]  →  6               // renglón 2, columna 3 (desde 0)
//
//  En cada workshop vas a programar las funciones que tienen
//  "TODO". Puedes probarlas en la consola del navegador (F12):
//
//      sumar([[1, 2]], [[3, 4]])   →  [[4, 6]]
// =============================================================


// -------------------------------------------------------------
//  Herramientas ya hechas — úsalas dentro de tus funciones
// -------------------------------------------------------------

/** Regresa [m, n]: número de renglones y de columnas. */
function orden(A) {
  return [A.length, A[0].length];
}

/** true si A y B tienen el mismo orden. */
function mismoOrden(A, B) {
  return A.length === B.length && A[0].length === B[0].length;
}

/** Crea una matriz m × n llena con `valor` (0 si no le pasas nada). */
function crearMatriz(m, n, valor = 0) {
  const R = [];
  for (let i = 0; i < m; i++) {
    R.push(new Array(n).fill(valor));
  }
  return R;
}

/** Regresa una copia de A, para no modificar la original. */
function copiar(A) {
  return A.map(renglon => renglon.slice());
}

/**
 * true si v es 0 "en la práctica". La computadora guarda los decimales
 * con un error diminuto (0.1 + 0.2 da 0.30000000000000004), así que
 * después de dividir, un 0 puede quedar como 0.0000000000000001.
 */
function esCero(v) {
  return Math.abs(v) < 1e-10;
}

/** Quita ese error diminuto: 2.9999999999999996 → 3,  1e-17 → 0 */
function limpiar(v) {
  return Math.round(v * 1e10) / 1e10;
}

/** Marca una función como pendiente. Bórrala de tu función cuando la programes. */
function pendiente(nombre, workshop) {
  throw new Error(`${nombre}() todavía no está programada — ${workshop}.`);
}


// =============================================================
//  WORKSHOP 1 — Matrices                         Actividad #27
// =============================================================

/**
 * Suma A + B elemento con elemento.
 *
 * Si A y B NO son del mismo orden, la suma no existe:
 *     throw new Error('Para sumar, A y B deben tener el mismo orden.');
 *
 * Pista: crea R con crearMatriz(m, n) y recórrela con dos for
 *        (renglón i, columna j), igual que en la Semana 11.
 */
function sumar(A, B) {
  if (!mismoOrden(A, B)) {
    throw new Error('Para sumar, A y B deben tener el mismo orden.');
  }
  const [m, n] = orden(A);
  const R = crearMatriz(m, n);
  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      R[i][j] = A[i][j] + B[i][j];
    }
  }
  return R;
}

/**
 * Resta A − B elemento con elemento.
 * Misma condición que la suma: mismo orden.
 */
function restar(A, B) {
  if (!mismoOrden(A, B)) {
    throw new Error('Para restar, A y B deben tener el mismo orden.');
  }
  const [m, n] = orden(A);
  const R = crearMatriz(m, n);
  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      R[i][j] = A[i][j] - B[i][j];
    }
  }
  return R;
}

/**
 * Multiplicación escalar k · A: multiplica CADA elemento por k.
 * En una imagen: k > 1 aclara, 0 < k < 1 oscurece.
 */
function escalar(k, A) {
  const [m, n] = orden(A);
  const R = crearMatriz(m, n);
  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      R[i][j] = k * A[i][j];
    }
  }
  return R;
}

/**
 * Transpuesta: los renglones se vuelven columnas.
 * Si A es m × n, el resultado es n × m  →  R[j][i] = A[i][j]
 *
 * Ojo: el resultado NO tiene el mismo tamaño que A (salvo si es cuadrada).
 */
function transpuesta(A) {
  const [m, n] = orden(A);
  const R = crearMatriz(n, m);
  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      R[j][i] = A[i][j];
    }
  }
  return R;
}

/**
 * Multiplicación matricial A · B.
 * Requiere que el número de columnas de A sea igual al de renglones de B.
 */
function multiplicar(A, B) {
  const [mA, nA] = orden(A);
  const [mB, nB] = orden(B);
  if (nA !== mB) {
    throw new Error('Para multiplicar A · B, las columnas de A deben coincidir con los renglones de B.');
  }
  const R = crearMatriz(mA, nB);
  for (let i = 0; i < mA; i++) {
    for (let j = 0; j < nB; j++) {
      let suma = 0;
      for (let k = 0; k < nA; k++) {
        suma += A[i][k] * B[k][j];
      }
      R[i][j] = suma;
    }
  }
  return R;
}


// =============================================================
//  WORKSHOP 2 — Determinantes                    Actividad #30
//  (los botones de este workshop se agregan ese día)
// =============================================================

/** Determinante de una matriz 2 × 2:  ad − bc */
function det2(T) {
  const [m, n] = orden(T);
  if (m !== 2 || n !== 2) {
    throw new Error('det2() requiere una matriz de 2 × 2.');
  }
  return T[0][0] * T[1][1] - T[0][1] * T[1][0];
}

/** Determinante de cualquier matriz cuadrada por expansión de cofactores. */
function determinante(A) {
  const [m, n] = orden(A);
  if (m !== n) {
    throw new Error('El determinante solo existe para matrices cuadradas.');
  }
  if (n === 1) return A[0][0];
  if (n === 2) return det2(A);

  let det = 0;
  for (let col = 0; col < n; col++) {
    if (A[0][col] === 0) continue;
    const submatriz = [];
    for (let i = 1; i < n; i++) {
      const fila = [];
      for (let j = 0; j < n; j++) {
        if (j !== col) fila.push(A[i][j]);
      }
      submatriz.push(fila);
    }
    const signo = col % 2 === 0 ? 1 : -1;
    det += signo * A[0][col] * determinante(submatriz);
  }
  return det;
}

/**
 * Aplica la matriz 2 × 2 T al punto (x, y).
 * Regresa [x', y'] = [T00·x + T01·y,  T10·x + T11·y]
 */
function transformar(x, y, T) {
  const [m, n] = orden(T);
  if (m !== 2 || n !== 2) {
    throw new Error('transformar() requiere una matriz de 2 × 2.');
  }
  return [
    T[0][0] * x + T[0][1] * y,
    T[1][0] * x + T[1][1] * y
  ];
}


// =============================================================
//  WORKSHOP 3 — Sistemas de ecuaciones I         Actividad #33
// =============================================================

/**
 * Reduce una matriz aumentada [A | B] mediante Gauss-Jordan (in-place).
 * Regresa false si encuentra un pivote nulo (sistema singular).
 */
function reducirGaussJordan(M) {
  const [m, cols] = orden(M);
  for (let i = 0; i < m; i++) {
    let filaPivote = i;
    for (let r = i + 1; r < m; r++) {
      if (Math.abs(M[r][i]) > Math.abs(M[filaPivote][i])) {
        filaPivote = r;
      }
    }
    if (Math.abs(M[filaPivote][i]) < 1e-12) {
      return false;
    }
    if (filaPivote !== i) {
      [M[i], M[filaPivote]] = [M[filaPivote], M[i]];
    }

    const pivote = M[i][i];
    for (let j = i; j < cols; j++) {
      M[i][j] /= pivote;
    }

    for (let k = 0; k < m; k++) {
      if (k === i || M[k][i] === 0) continue;
      const factor = M[k][i];
      for (let j = i; j < cols; j++) {
        M[k][j] -= factor * M[i][j];
      }
    }
  }
  return true;
}

/**
 * Resuelve un sistema con Gauss-Jordan.
 * Recibe la matriz AUMENTADA [A | B] y regresa la solución
 * como arreglo: [x, y, z, ...]
 * Si un pivote es 0, intercambia renglones.
 */
function gaussJordan(aumentada) {
  const [m, cols] = orden(aumentada);
  if (cols !== m + 1) {
    throw new Error('La matriz aumentada debe tener orden m × (m + 1).');
  }
  const M = copiar(aumentada);
  if (!reducirGaussJordan(M)) {
    throw new Error('El sistema no tiene solución única (pivote cero).');
  }
  return M.map(renglon => renglon[cols - 1]);
}


// =============================================================
//  WORKSHOP 4 — Sistemas de ecuaciones II        Actividad #36
// =============================================================

/**
 * Inversa de una 2 × 2:  (1 / det) · [[d, −b], [−c, a]]
 * Si det = 0, regresa null: la transformación no se puede deshacer.
 */
function inversa2x2(T) {
  const [m, n] = orden(T);
  if (m !== 2 || n !== 2) {
    throw new Error('inversa2x2() requiere una matriz de 2 × 2.');
  }
  const det = det2(T);
  if (Math.abs(det) < 1e-12) {
    return null;
  }
  return [
    [ T[1][1] / det, -T[0][1] / det],
    [-T[1][0] / det,  T[0][0] / det]
  ];
}

/**
 * Inversa de una matriz cuadrada n × n usando Gauss-Jordan [A | I].
 * Si la matriz es singular (determinante 0), regresa null.
 */
function inversa(A) {
  const [m, n] = orden(A);
  if (m !== n) {
    throw new Error('La inversa solo existe para matrices cuadradas.');
  }
  if (n === 1) {
    return Math.abs(A[0][0]) < 1e-12 ? null : [[1 / A[0][0]]];
  }
  if (n === 2) {
    return inversa2x2(A);
  }

  const aumentada = A.map((fila, i) => {
    const identidad = new Array(n).fill(0);
    identidad[i] = 1;
    return fila.concat(identidad);
  });

  if (!reducirGaussJordan(aumentada)) {
    return null;
  }
  return aumentada.map(fila => fila.slice(n));
}
