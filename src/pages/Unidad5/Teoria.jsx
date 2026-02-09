// importamos Link para navegacion interna
import { Link, Outlet } from "react-router-dom";
import CodeBox from "../../components/CodeBox";

const Unidad3 = () => {
  return (
    <section className="bg-[#fafafa] max-w-270 mx-auto p-6">
      <h2 className="text-4xl font-bold text-center text-[#1d2554] mt-6">
        Estructuras de datos
      </h2>

      <h3 className="text-2xl font-semibold text-[#1d2554] mt-6">
        <strong>Teoría</strong>
      </h3>
      <hr />
      <h4 className="mt-6">
        <strong>1. Secuencias</strong>
      </h4>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        Una secuencia es una serie de elementos que se suceden unos a otros y
        guardan relación entre sí. Una secuencia en Python es un grupo de
        elementos con una organización interna; que se alojan de manera contigua
        en la memoria.
      </p>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        Tipos de secuencias en Python:
      </p>
      <ul className="list-disc list-inside mt-2 text-sm md:text-base lg:text-lg">
        <li>Rangos</li>
        <li>Cadenas de texto</li>
        <li>Tuplas</li>
        <li>Listas</li>
      </ul>

      <h5 className="mt-6 text-sm md:text-base lg:text-lg">
        <em>1.1 Rangos</em>
      </h5>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        Los Rangos son un tipo de dato que representa una secuencia de números
        inmutable. Para crear secuencias numéricas utilizamos la función range
        que nos brinda Python, que se puede usar de diferentes formas:
      </p>
      <ul className="list-disc list-inside mt-2 text-sm md:text-base lg:text-lg">
        <li>
          range(fin): Nos crea una secuencia numérica desde el 0 hasta 'fin', el
          número que le indiquemos.
        </li>
        <li>
          range(inicio, fin): Nos crea una secuencia numérica desde 'inicio'
          hasta 'fin', sin incluir 'fin'.
        </li>
        <li>
          range(inicio, fin, paso): Nos crea una secuencia numérica desde
          'inicio' hasta 'fin', con un paso determinado.
        </li>
      </ul>
      <CodeBox title="Python">
        <span className="function">range</span>(5)
        <span className="comment">
          # Crea una secuencia de números del 0 al 4
        </span>
        <br />
        <span className="function">range</span>(2, 10)
        <span className="comment">
          # Crea una secuencia de números del 2 al 9
        </span>
        <br />
        <span className="function">range</span>(1, 10, 2)
        <span className="comment">
          # Crea una secuencia de números del 1 al 9 con un paso de 2
        </span>
        <br />
      </CodeBox>
      <p className="mt-2 text-sm md:text-base lg:text-lg">Observaciones:</p>
      <ul className="list-disc list-inside mt-2 text-sm md:text-base lg:text-lg">
        <li>Se crea un intervalo de números enteros.</li>
        <li>
          El valor de 'fin' no se incluye en la secuencia, es decir, la
          secuencia se detiene antes de llegar a 'fin'.
        </li>
        <li>
          El valor de 'paso' determina el incremento entre cada número en la
          secuencia. Si no se especifica, el paso por defecto es 1.
        </li>
        <li>Los valores 'inicio', 'fin' y 'paso' pueden ser negativos</li>
        <li>
          Si el paso es negativo, la secuencia se genera en orden descendente.
        </li>
      </ul>

      <h5 className="mt-6 text-sm md:text-base lg:text-lg">
        <em>1.2 Cadenas de texto (string)</em>
      </h5>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        Un string es un tipo de secuencia que sólo admite caracteres como
        elementos. Por eso podemos definir a un string como un conjunto de
        caracteres que se almacenan de manera contigua y tienen una organización
        interna.
      </p>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        En el string, cada carácter ocupa una posición específica dentro de la
        secuencia, y se puede acceder a ellos utilizando índices. Los strings en
        Python son inmutables, lo que significa que no se pueden modificar
        después de su creación. Para crear un string, se pueden usar comillas
        simples (' ') o comillas dobles (" ").
      </p>
      <CodeBox title="Python">
        "Armando" <br />
        <span className="comment">
          # La primera posición es 0 que corresponde a la letra 'A'
        </span>
        <br />
        <span className="comment">
          # La segunda posición es 1 que corresponde a la letra 'r'
        </span>
        <br />
      </CodeBox>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        Métodos de strings: Los strings tienen una serie de métodos incorporados
        que nos permiten realizar diversas operaciones sobre ellos. Algunos de
        los métodos más comunes son:
      </p>
      <table className="w-9/10 mx-auto border-collapse border border-gray-300 mt-4 mb-6 rounded-2xl overflow-hidden shadow-md">
        <thead>
          <tr className="bg-gray-200">
            <th className="border border-gray-300 px-4 py-2 text-left">
              Método
            </th>
            <th className="border border-gray-300 px-4 py-2 text-left">
              Descripción
            </th>
            <th className="border border-gray-300 px-4 py-2 text-left">
              Ejemplo
            </th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="border border-gray-300 px-4 py-2">upper()</td>
            <td className="border border-gray-300 px-4 py-2">
              Devuelve el string en mayúsculas.
            </td>
            <td className="border border-gray-300 px-4 py-2">
              "hola".upper() → "HOLA"
            </td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">lower()</td>
            <td className="border border-gray-300 px-4 py-2">
              Devuelve el string en minúsculas.
            </td>
            <td className="border border-gray-300 px-4 py-2">
              "HOLA".lower() → "hola"
            </td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">strip()</td>
            <td className="border border-gray-300 px-4 py-2">
              Elimina espacios en blanco al inicio y al final del string.
            </td>
            <td className="border border-gray-300 px-4 py-2">
              " hola ".strip() → "hola"
            </td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">split(sep)</td>
            <td className="border border-gray-300 px-4 py-2">
              Divide el string en una lista usando sep como separador.
            </td>
            <td className="border border-gray-300 px-4 py-2">
              "a,b,c".split(",") → ["a", "b", "c"]
            </td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">join(iterable)</td>
            <td className="border border-gray-300 px-4 py-2">
              Une los elementos de un iterable usando el string como separador.
            </td>
            <td className="border border-gray-300 px-4 py-2">
              ",".join(["a", "b", "c"]) → "a,b,c"
            </td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">
              replace(old, new)
            </td>
            <td className="border border-gray-300 px-4 py-2">
              Reemplaza todas las apariciones de old por new.
            </td>
            <td className="border border-gray-300 px-4 py-2">
              "hola".replace("o", "a") → "hala"
            </td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">find(sub)</td>
            <td className="border border-gray-300 px-4 py-2">
              Devuelve la posición de la primera aparición de sub. Retorna -1 si
              no se encuentra.
            </td>
            <td className="border border-gray-300 px-4 py-2">
              "hola".find("l") → 2
            </td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">count(sub)</td>
            <td className="border border-gray-300 px-4 py-2">
              Devuelve la cantidad de apariciones de sub en el string.
            </td>
            <td className="border border-gray-300 px-4 py-2">
              "banana".count("a") → 3
            </td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">
              startswith(prefix)
            </td>
            <td className="border border-gray-300 px-4 py-2">
              Devuelve True si el string comienza con prefix.
            </td>
            <td className="border border-gray-300 px-4 py-2">
              "hola".startswith("ho") → True
            </td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">
              endswith(suffix)
            </td>
            <td className="border border-gray-300 px-4 py-2">
              Devuelve True si el string termina con suffix.
            </td>
            <td className="border border-gray-300 px-4 py-2">
              "hola".endswith("la") → True
            </td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">isdigit()</td>
            <td className="border border-gray-300 px-4 py-2">
              Devuelve True si todos los caracteres son dígitos.
            </td>
            <td className="border border-gray-300 px-4 py-2">
              "123".isdigit() → True
            </td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">isalpha()</td>
            <td className="border border-gray-300 px-4 py-2">
              Devuelve True si todos los caracteres son alfabéticos.
            </td>
            <td className="border border-gray-300 px-4 py-2">
              "hola".isalpha() → True
            </td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">capitalize()</td>
            <td className="border border-gray-300 px-4 py-2">
              Devuelve el string con la primera letra en mayúscula y el resto en
              minúsculas.
            </td>
            <td className="border border-gray-300 px-4 py-2">
              "hola mundo".capitalize() → "Hola mundo"
            </td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">
              center(width, fillchar)
            </td>
            <td className="border border-gray-300 px-4 py-2">
              Centra el string en un ancho dado, rellenando con fillchar (por
              defecto espacio).
            </td>
            <td className="border border-gray-300 px-4 py-2">
              "hola".center(10, "*") → "***hola***"
            </td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">rfind(sub)</td>
            <td className="border border-gray-300 px-4 py-2">
              Devuelve la posición de la última aparición de sub. Retorna -1 si
              no se encuentra.
            </td>
            <td className="border border-gray-300 px-4 py-2">
              "banana".rfind("a") → 5
            </td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">format(*args)</td>
            <td className="border border-gray-300 px-4 py-2">
              {
                "Formatea el string reemplazando los marcadores {} por los valores dados."
              }
            </td>
            <td className="border border-gray-300 px-4 py-2">
              {'"Hola {}".format("mundo") → "Hola mundo"'}
            </td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">rindex(sub)</td>
            <td className="border border-gray-300 px-4 py-2">
              Igual que rfind pero lanza un error si sub no se encuentra.
            </td>
            <td className="border border-gray-300 px-4 py-2">
              "banana".rindex("a") → 5
            </td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">
              ljust(width, fillchar)
            </td>
            <td className="border border-gray-300 px-4 py-2">
              Justifica el string a la izquierda, rellenando a la derecha con
              fillchar.
            </td>
            <td className="border border-gray-300 px-4 py-2">
              "hola".ljust(8, "-") → "hola----"
            </td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">
              rjust(width, fillchar)
            </td>
            <td className="border border-gray-300 px-4 py-2">
              Justifica el string a la derecha, rellenando a la izquierda con
              fillchar.
            </td>
            <td className="border border-gray-300 px-4 py-2">
              "hola".rjust(8, "-") → "----hola"
            </td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">
              maketrans(x, y)
            </td>
            <td className="border border-gray-300 px-4 py-2">
              Crea una tabla de traducción para usar con translate().
            </td>
            <td className="border border-gray-300 px-4 py-2">
              str.maketrans("aei", "123") → tabla
            </td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">
              translate(table)
            </td>
            <td className="border border-gray-300 px-4 py-2">
              Reemplaza caracteres del string según la tabla de traducción
              creada con maketrans().
            </td>
            <td className="border border-gray-300 px-4 py-2">
              "hola".translate(tabla) → "h2l1"
            </td>
          </tr>
        </tbody>
      </table>

      <h5 className="mt-6 text-sm md:text-base lg:text-lg">
        <em>1.3 Tuplas</em>
      </h5>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        Una tupla es un tipo de secuencia que puede contener elementos de
        diferentes tipos de datos. Se define utilizando paréntesis () y los
        elementos se separan por comas. Las tuplas son inmutables, lo que
        significa que no se pueden modificar después de su creación.
      </p>
      <CodeBox title="Python">
        ("Armando", "Charal", 1998) <br />
        <span className="comment">
          # La primera posición es 0 que corresponde a "Armando"
        </span>
        <br />
        <span className="comment">
          # La segunda posición es 1 que corresponde a "Charal"
        </span>
        <br />
        <span className="comment">
          # La tercera posición es 2 que corresponde a 1998
        </span>
        <br />
      </CodeBox>

      <h5 className="mt-6 text-sm md:text-base lg:text-lg">
        <em>1.4 Listas</em>
      </h5>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        Una lista es un tipo de secuencia que puede contener elementos de
        diferentes tipos de datos. Se define utilizando corchetes [] y los
        elementos se separan por comas. Las listas son mutables, lo que
        significa que se pueden modificar después de su creación.
      </p>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        Dos listas con iguales elementos en el mismo orden se consideran
        iguales, aunque sean objetos distintos en la memoria. Para crear una
        lista vacía, se pueden usar corchetes sin elementos o la función list().
      </p>
      <CodeBox title="Python">
        ["Armando", "Charal", 1998] <br />
        <span className="comment">
          # La primera posición es 0 que corresponde a "Armando"
        </span>
        <br />
        <span className="comment">
          # La segunda posición es 1 que corresponde a "Charal"
        </span>
        <br />
      </CodeBox>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        Metodos de listas: Las listas tienen una serie de métodos incorporados
        que nos permiten realizar diversas operaciones sobre ellas, como
        agregar, eliminar, ordenar, entre otros. Algunos de los métodos más
        comunes son:
      </p>
      <table className="w-9/10 mx-auto border-collapse border border-gray-300 mt-4 mb-6 rounded-2xl overflow-hidden shadow-md">
        <thead>
          <tr className="bg-gray-200">
            <th className="border border-gray-300 px-4 py-2 text-left">
              Método
            </th>
            <th className="border border-gray-300 px-4 py-2 text-left">
              Descripción
            </th>
            <th className="border border-gray-300 px-4 py-2 text-left">
              Ejemplo
            </th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="border border-gray-300 px-4 py-2">append(x)</td>
            <td className="border border-gray-300 px-4 py-2">
              Agrega un elemento al final de la lista.
            </td>
            <td className="border border-gray-300 px-4 py-2">
              [1, 2].append(3) → [1, 2, 3]
            </td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">insert(i, x)</td>
            <td className="border border-gray-300 px-4 py-2">
              Inserta un elemento en la posición i.
            </td>
            <td className="border border-gray-300 px-4 py-2">
              [1, 3].insert(1, 2) → [1, 2, 3]
            </td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">remove(x)</td>
            <td className="border border-gray-300 px-4 py-2">
              Elimina la primera aparición de x en la lista.
            </td>
            <td className="border border-gray-300 px-4 py-2">
              [1, 2, 3].remove(2) → [1, 3]
            </td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">pop(i)</td>
            <td className="border border-gray-300 px-4 py-2">
              Elimina y devuelve el elemento en la posición i. Si no se indica
              i, elimina el último.
            </td>
            <td className="border border-gray-300 px-4 py-2">
              [1, 2, 3].pop() → 3
            </td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">clear()</td>
            <td className="border border-gray-300 px-4 py-2">
              Elimina todos los elementos de la lista.
            </td>
            <td className="border border-gray-300 px-4 py-2">
              [1, 2, 3].clear() → []
            </td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">sort()</td>
            <td className="border border-gray-300 px-4 py-2">
              Ordena la lista en su lugar (modifica la lista original).
            </td>
            <td className="border border-gray-300 px-4 py-2">
              [3, 1, 2].sort() → [1, 2, 3]
            </td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">reverse()</td>
            <td className="border border-gray-300 px-4 py-2">
              Invierte el orden de la lista en su lugar.
            </td>
            <td className="border border-gray-300 px-4 py-2">
              [1, 2, 3].reverse() → [3, 2, 1]
            </td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">copy()</td>
            <td className="border border-gray-300 px-4 py-2">
              Devuelve una copia superficial de la lista.
            </td>
            <td className="border border-gray-300 px-4 py-2">
              [1, 2, 3].copy() → [1, 2, 3]
            </td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">
              extend(iterable)
            </td>
            <td className="border border-gray-300 px-4 py-2">
              Extiende la lista agregando todos los elementos de un iterable.
            </td>
            <td className="border border-gray-300 px-4 py-2">
              [1, 2].extend([3, 4]) → [1, 2, 3, 4]
            </td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">sorted(s)</td>
            <td className="border border-gray-300 px-4 py-2">
              Devuelve una nueva lista con los elementos ordenados (no modifica
              la original).
            </td>
            <td className="border border-gray-300 px-4 py-2">
              sorted([3, 1, 2]) → [1, 2, 3]
            </td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">count(x)</td>
            <td className="border border-gray-300 px-4 py-2">
              Devuelve la cantidad de veces que x aparece en la lista.
            </td>
            <td className="border border-gray-300 px-4 py-2">
              [1, 2, 2, 3].count(2) → 2
            </td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">index(x)</td>
            <td className="border border-gray-300 px-4 py-2">
              Devuelve la posición de la primera aparición de x en la lista.
            </td>
            <td className="border border-gray-300 px-4 py-2">
              [10, 20, 30].index(20) → 1
            </td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">len(s)</td>
            <td className="border border-gray-300 px-4 py-2">
              Devuelve la cantidad de elementos de la lista.
            </td>
            <td className="border border-gray-300 px-4 py-2">
              len([1, 2, 3]) → 3
            </td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">max(s)</td>
            <td className="border border-gray-300 px-4 py-2">
              Devuelve el elemento más grande de la lista.
            </td>
            <td className="border border-gray-300 px-4 py-2">
              max([3, 1, 2]) → 3
            </td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">min(s)</td>
            <td className="border border-gray-300 px-4 py-2">
              Devuelve el elemento más pequeño de la lista.
            </td>
            <td className="border border-gray-300 px-4 py-2">
              min([3, 1, 2]) → 1
            </td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">sum(s)</td>
            <td className="border border-gray-300 px-4 py-2">
              Devuelve la suma de todos los elementos de la lista.
            </td>
            <td className="border border-gray-300 px-4 py-2">
              sum([1, 2, 3]) → 6
            </td>
          </tr>
        </tbody>
      </table>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        Cuando en una lista (o estructura de datos en general) hay otro objeto
        estructurado, para poder acceder a objetos individuales que están dentro
        de otros, se debe referenciar cada nivel por separado, de izquierda a
        derecha, siguiendo el orden desde el más externo al más interno.
      </p>
      <CodeBox title="Python">
        matriz = [[1, 2, 3], [4, 5, 6], [7, 8, 9]] <br />
        elemento = matriz[1][2] <br />
        <span className="comment">
          # Accede al elemento en la fila 1, columna 2 (valor 6)
        </span>
        <br />
      </CodeBox>

      <h5 className="mt-6 text-sm md:text-base lg:text-lg">
        <em>1.5 Operadores de secuencias</em>
      </h5>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        Para todos los tipos de secuencias que vimos, tenemos definidos ciertos
        operadores que van a ser nuestras herramientas para programar. Estos
        operadores son:
      </p>
      <table className="w-9/10 mx-auto border-collapse border border-gray-300 mt-4 mb-6 rounded-2xl overflow-hidden shadow-md">
        <thead>
          <tr className="bg-gray-200">
            <th className="border border-gray-300 px-4 py-2 text-left">
              Operador
            </th>
            <th className="border border-gray-300 px-4 py-2 text-left">
              Descripción
            </th>
            <th className="border border-gray-300 px-4 py-2 text-left">
              Ejemplo
            </th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="border border-gray-300 px-4 py-2">s[i]</td>
            <td className="border border-gray-300 px-4 py-2">
              Indexación: accede al elemento en la posición i.
            </td>
            <td className="border border-gray-300 px-4 py-2">
              "hola"[0] = "h"
            </td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">s[i:j]</td>
            <td className="border border-gray-300 px-4 py-2">
              Slicing: obtiene una subsecuencia desde i hasta j (sin incluir j).
            </td>
            <td className="border border-gray-300 px-4 py-2">
              "hola"[1:3] = "ol"
            </td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">s[i:j:k]</td>
            <td className="border border-gray-300 px-4 py-2">
              Slicing con paso: obtiene una subsecuencia desde i hasta j con
              paso k.
            </td>
            <td className="border border-gray-300 px-4 py-2">
              "abcdef"[0:6:2] = "ace"
            </td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">s + t</td>
            <td className="border border-gray-300 px-4 py-2">
              Concatenación: une dos secuencias del mismo tipo.
            </td>
            <td className="border border-gray-300 px-4 py-2">
              [1, 2] + [3] = [1, 2, 3]
            </td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">s * n</td>
            <td className="border border-gray-300 px-4 py-2">
              Repetición: repite la secuencia n veces.
            </td>
            <td className="border border-gray-300 px-4 py-2">
              "ab" * 3 = "ababab"
            </td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">len(s)</td>
            <td className="border border-gray-300 px-4 py-2">
              Longitud: devuelve la cantidad de elementos de la secuencia.
            </td>
            <td className="border border-gray-300 px-4 py-2">
              len("hola") = 4
            </td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">x in s</td>
            <td className="border border-gray-300 px-4 py-2">
              Pertenencia: verdadero si x está en la secuencia.
            </td>
            <td className="border border-gray-300 px-4 py-2">
              "a" in "casa" = True
            </td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">x not in s</td>
            <td className="border border-gray-300 px-4 py-2">
              No pertenencia: verdadero si x no está en la secuencia.
            </td>
            <td className="border border-gray-300 px-4 py-2">
              5 not in [1, 2, 3] = True
            </td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">min(s)</td>
            <td className="border border-gray-300 px-4 py-2">
              Mínimo: devuelve el elemento más pequeño de la secuencia.
            </td>
            <td className="border border-gray-300 px-4 py-2">
              min([3, 1, 2]) = 1
            </td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">max(s)</td>
            <td className="border border-gray-300 px-4 py-2">
              Máximo: devuelve el elemento más grande de la secuencia.
            </td>
            <td className="border border-gray-300 px-4 py-2">
              max([3, 1, 2]) = 3
            </td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">sorted(s)</td>
            <td className="border border-gray-300 px-4 py-2">
              Ordenar: devuelve una nueva lista con los elementos ordenados.
            </td>
            <td className="border border-gray-300 px-4 py-2">
              sorted([3, 1, 2]) = [1, 2, 3]
            </td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">reversed(s)</td>
            <td className="border border-gray-300 px-4 py-2">
              Invertir: devuelve un iterador con los elementos en orden inverso.
            </td>
            <td className="border border-gray-300 px-4 py-2">
              list(reversed([1, 2, 3])) = [3, 2, 1]
            </td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">s.count(x)</td>
            <td className="border border-gray-300 px-4 py-2">
              Contar: devuelve la cantidad de veces que x aparece en la
              secuencia.
            </td>
            <td className="border border-gray-300 px-4 py-2">
              [1, 2, 2, 3].count(2) = 2
            </td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">s.index(x)</td>
            <td className="border border-gray-300 px-4 py-2">
              Índice: devuelve la posición de la primera aparición de x en la
              secuencia.
            </td>
            <td className="border border-gray-300 px-4 py-2">
              [10, 20, 30].index(20) = 1
            </td>
          </tr>
        </tbody>
      </table>

      <h5 className="mt-6 text-sm md:text-base lg:text-lg">
        <em>1.6 Map</em>
      </h5>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        map() aplica una función a cada elemento de una secuencia y devuelve un
        iterador con los resultados. Es útil para transformar listas sin
        escribir bucles explícitos. En Python 3, el resultado de map() es un
        iterador, por eso muchas veces se convierte a lista con list().
      </p>
      <CodeBox title="Python">
        numeros = [1, 2, 3, 4] <br />
        dobles = <span className="function">map</span>(
        <span className="function">lambda</span> x: x * 2, numeros) <br />
        <span className="function">print</span>(
        <span className="function">list</span>(dobles))
        <span className="comment"># [2, 4, 6, 8]</span>
        <br />
      </CodeBox>

      <p className="mt-2 text-sm md:text-base lg:text-lg">
        También puede usarse con funciones definidas por el usuario.
      </p>
      <CodeBox title="Python">
        <span className="function">def</span> cuadrado(n): <br />
        &nbsp;&nbsp;<span className="function">return</span> n * n <br />
        resultado = <span className="function">map</span>(cuadrado, [2, 3, 4])
        <br />
        <span className="function">print</span>(
        <span className="function">list</span>(resultado))
        <span className="comment"># [4, 9, 16]</span>
        <br />
      </CodeBox>

      <h5 className="mt-6 text-sm md:text-base lg:text-lg">
        <em>1.7 Filter</em>
      </h5>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        filter() selecciona los elementos de una secuencia que cumplen una
        condición. Devuelve un iterador con los elementos que hacen que la
        función de prueba sea verdadera. En Python 3, se suele convertir el
        resultado a lista con list().
      </p>
      <CodeBox title="Python">
        numeros = [1, 2, 3, 4, 5, 6] <br />
        pares = <span className="function">filter</span>(
        <span className="function">lambda</span> x: x % 2 == 0, numeros) <br />
        <span className="function">print</span>(
        <span className="function">list</span>(pares))
        <span className="comment"># [2, 4, 6]</span>
        <br />
      </CodeBox>

      <p className="mt-2 text-sm md:text-base lg:text-lg">
        También puede usarse con funciones definidas por el usuario.
      </p>
      <CodeBox title="Python">
        <span className="function">def</span> es_mayor_que_3(n): <br />
        &nbsp;&nbsp;<span className="function">return</span> n &gt; 3 <br />
        resultado = <span className="function">filter</span>( es_mayor_que_3,
        [1, 2, 3, 4, 5]) <br />
        <span className="function">print</span>(
        <span className="function">list</span>(resultado))
        <span className="comment"># [4, 5]</span>
        <br />
      </CodeBox>

      {/* Practica */}
      <h3 className="text-2xl font-semibold text-[#1d2554] mt-6">Práctica</h3>
      <hr />
      <ul className="flex gap-2 flex-wrap">
        <Link
          to={`/tipos-datos-estructurados/ejercicio-1`}
          className="bg-[#1d2554] text-white px-4 py-2 rounded mt-4 hover:bg-[#374785] transition-colors"
        >
          Ejercicio 1
        </Link>
        <Link
          to={`/tipos-datos-estructurados/ejercicio-2`}
          className="bg-[#1d2554] text-white px-4 py-2 rounded mt-4 hover:bg-[#374785] transition-colors"
        >
          Ejercicio 2
        </Link>
        <Link
          to={`/tipos-datos-estructurados/ejercicio-3`}
          className="bg-[#1d2554] text-white px-4 py-2 rounded mt-4 hover:bg-[#374785] transition-colors"
        >
          Ejercicio 3
        </Link>
        <Link
          to={`/tipos-datos-estructurados/ejercicio-4`}
          className="bg-[#1d2554] text-white px-4 py-2 rounded mt-4 hover:bg-[#374785] transition-colors"
        >
          Ejercicio 4
        </Link>
        <Link
          to={`/tipos-datos-estructurados/ejercicio-5`}
          className="bg-[#1d2554] text-white px-4 py-2 rounded mt-4 hover:bg-[#374785] transition-colors"
        >
          Ejercicio 5
        </Link>
        <Link
          to={`/tipos-datos-estructurados/ejercicio-6`}
          className="bg-[#1d2554] text-white px-4 py-2 rounded mt-4 hover:bg-[#374785] transition-colors"
        >
          Ejercicio 6
        </Link>
        <Link
          to={`/tipos-datos-estructurados/ejercicio-7`}
          className="bg-[#1d2554] text-white px-4 py-2 rounded mt-4 hover:bg-[#374785] transition-colors"
        >
          Ejercicio 7
        </Link>
        <Link
          to={`/tipos-datos-estructurados/ejercicio-8`}
          className="bg-[#1d2554] text-white px-4 py-2 rounded mt-4 hover:bg-[#374785] transition-colors"
        >
          Ejercicio 8
        </Link>
        <Link
          to={`/tipos-datos-estructurados/ejercicio-9`}
          className="bg-[#1d2554] text-white px-4 py-2 rounded mt-4 hover:bg-[#374785] transition-colors"
        >
          Ejercicio 9
        </Link>
        <Link
          to={`/tipos-datos-estructurados/ejercicio-10`}
          className="bg-[#1d2554] text-white px-4 py-2 rounded mt-4 hover:bg-[#374785] transition-colors"
        >
          Ejercicio 10
        </Link>
        <Link
          to={`/tipos-datos-estructurados/ejercicio-11`}
          className="bg-[#1d2554] text-white px-4 py-2 rounded mt-4 hover:bg-[#374785] transition-colors"
        >
          Ejercicio 11
        </Link>
        <Link
          to={`/tipos-datos-estructurados/ejercicio-12`}
          className="bg-[#1d2554] text-white px-4 py-2 rounded mt-4 hover:bg-[#374785] transition-colors"
        >
          Ejercicio 12
        </Link>
        <Link
          to={`/tipos-datos-estructurados/ejercicio-13`}
          className="bg-[#1d2554] text-white px-4 py-2 rounded mt-4 hover:bg-[#374785] transition-colors"
        >
          Ejercicio 13
        </Link>
        <Link
          to={`/tipos-datos-estructurados/ejercicio-14`}
          className="bg-[#1d2554] text-white px-4 py-2 rounded mt-4 hover:bg-[#374785] transition-colors"
        >
          Ejercicio 14
        </Link>
      </ul>
      <Outlet />
      <hr className="mt-6" />
      <h3 className="text-2xl font-semibold text-[#1d2554] mt-4">Contacto</h3>
      <p className="mt-2 mb-6">
        Para alguna modificación o sugerencia, por favor mandar mail a
        <a href="mailto:armando.charal1998@gmail.com">
          armando.charal1998@gmail.com
        </a>
        .
      </p>
    </section>
  );
};

export default Unidad3;
