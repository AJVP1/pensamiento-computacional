// importamos Link para navegacion interna
import { Link, Outlet } from "react-router-dom";
import CodeBox from "../../components/CodeBox";

const Unidad3 = () => {
  return (
    <section className="bg-[#fafafa] max-w-270 mx-auto p-6">
      <h2 className="text-4xl font-bold text-center text-[#1d2554] mt-6">
        Estructuras de control
      </h2>

      <h3 className="text-2xl font-semibold text-[#1d2554] mt-6">
        <strong>Teoría</strong>
      </h3>
      <hr />
      <h4 className="mt-6">
        <strong>1. Sentencias condicionales</strong>
      </h4>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        Los programas se diseñan para producir resultados a partir de distintos
        datos de entrada mediante reglas formales de transformación que permiten
        aplicar un mismo modelo general a múltiples valores. Sin embargo, cuando
        existen casos o patrones que requieren tratamientos diferentes, es
        necesario que los programas incorporen dos capacidades clave: reconocer
        las distintas alternativas o casos posibles y elegir un curso de acción
        específico para cada uno.
      </p>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        No tiene sentido identificar diferencias si no se pueden tomar acciones
        distintas, ni es posible aplicar tratamientos diferenciados sin
        reconocer previamente los casos especiales. Por eso, se requieren
        programas más inteligentes, que no solo transformen datos y produzcan
        resultados, sino que también puedan decidir cómo actuar en cada
        situación. Esto implica el uso de flujos de control alternativos y la
        capacidad de formular y responder preguntas internas que guíen la
        elección del camino a seguir.
      </p>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        Para lograr este tipo de comportamiento, los modelos matemáticos
        utilizados hasta ahora no son suficientes. Se necesita un nuevo modelo
        formal que permita razonar sobre decisiones y alternativas: el Modelo
        Lógico, que brinda la base para que los programas puedan decidir de
        manera consistente y sin ambigüedades.
      </p>

      <h5 className="mt-6 text-sm md:text-base lg:text-lg">
        <em>1.1 Introducción a lógica</em>
      </h5>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        La lógica simbólica o lógica bivalente es un modelo especialmente
        adecuado para permitir que los programas tomen decisiones. Los lenguajes
        de programación, como Python, incorporan mecanismos para formular
        preguntas y obtener respuestas mediante expresiones y operadores
        lógicos.
      </p>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        En este modelo lógico existen expresiones lógicas a las que se les
        asigna un valor de verdad dentro de un conjunto posible. A diferencia de
        las matemáticas, la lógica bivalente tiene un conjunto de resultados
        finito, compuesto únicamente por dos valores: Verdadero (V) o Falso (F).
        Estos valores son disjuntos y complementarios, lo que implica que no
        pueden coexistir al mismo tiempo.
      </p>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        Por lo tanto, en la lógica binaria no existen estados intermedios o
        verdades parciales: una proposición es verdadera o es falsa, sin
        posibilidad de que ambas condiciones se cumplan simultáneamente.
      </p>

      <h5 className="mt-6 text-sm md:text-base lg:text-lg">
        <em>1.2 Expresiones booleanas</em>
      </h5>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        En lógica, una expresión lógica recibe el nombre teórico de{" "}
        <em>proposición</em>, y en programación se las conoce comúnmente como{" "}
        <em>expresiones booleanas</em>. Estas expresiones describen afirmaciones
        que pueden evaluarse y a las que se les asigna un valor de verdad.
      </p>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        Cada proposición solo puede ser <em>Verdadera</em> o <em>Falsa</em>.
        Ejemplos como “hoy llueve”, “estoy en Sudamérica”, “las zanahorias son
        celestes” o “4 es un número par” ilustran este concepto, ya que cada una
        puede evaluarse claramente según la realidad o las reglas matemáticas.
        Al evaluarlas, siempre se obtiene uno de los dos únicos valores
        posibles: Verdadero o Falso.
      </p>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        Esto es importante porque todas las preguntas que un programa necesite
        formular deben expresarse como expresiones lógicas, llamadas condiciones
        en programación. Dado que estas condiciones solo devuelven respuestas de
        tipo Sí o No, una sola pregunta simple suele no ser suficiente para
        identificar con precisión una situación, un caso o un patrón. Por ello,
        se combinan y elaboran expresiones lógicas más complejas, utilizando
        operaciones lógicas, para formular preguntas tan detalladas como sea
        necesario.
      </p>

      <h5 className="mt-6 text-sm md:text-base lg:text-lg">
        <em>1.3 Operadores lógicos</em>
      </h5>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        Para construir condiciones en los programas se utilizan operadores
        lógicos, los cuales se aplican a una o dos expresiones lógicas y
        producen como resultado un valor de verdad: Verdadero o Falso. Al igual
        que ocurre con las operaciones matemáticas, para usarlos correctamente
        es fundamental comprender con precisión cómo funciona cada operador y
        cómo se evalúa su resultado.
      </p>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        Las operaciones lógicas que usaremos para escribir las condiciones en
        nuestros programas son las siguientes:
      </p>
      <table className="w-9/10 mx-auto border-collapse border border-gray-300 mt-4 rounded-2xl overflow-hidden shadow-lg">
        <thead>
          <tr className="bg-gray-200">
            <th className="border border-gray-300 px-4 py-2 text-left">
              Función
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
            <td className="border border-gray-300 px-4 py-2">not</td>
            <td className="border border-gray-300 px-4 py-2">
              Negación lógica: invierte el valor de verdad.
            </td>
            <td className="border border-gray-300 px-4 py-2">
              not True = False
            </td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">and</td>
            <td className="border border-gray-300 px-4 py-2">
              Conjunción lógica: verdadero si ambas condiciones son verdaderas.
            </td>
            <td className="border border-gray-300 px-4 py-2">
              (5 &gt; 2) and (3 &lt; 4) = True
            </td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">or</td>
            <td className="border border-gray-300 px-4 py-2">
              Disyunción lógica: verdadero si al menos una condición es
              verdadera.
            </td>
            <td className="border border-gray-300 px-4 py-2">
              (5 &gt; 2) or (3 &gt; 4) = True
            </td>
          </tr>
        </tbody>
      </table>
      <p className="mt-6 text-sm md:text-base lg:text-lg">
        Las expresiones lógicas complejas, que incluyen más de un operador, se
        evalúan de manera similar a las expresiones matemáticas: respetando un
        orden de precedencia y resolviéndose de izquierda a derecha. Además, es
        posible utilizar paréntesis para modificar ese orden y forzar
        determinadas evaluaciones antes que otras.
      </p>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        Cuando no se usan paréntesis, se aplica una regla de precedencia propia
        de algunos lenguajes de programación, entre ellos Python: los operadores
        AND tienen prioridad sobre los operadores OR. Este criterio es
        fundamental para interpretar correctamente las condiciones y evitar
        resultados inesperados en la evaluación de expresiones lógicas.
      </p>

      <h5 className="mt-6 text-sm md:text-base lg:text-lg">
        <em>1.4 Operador condicional if</em>
      </h5>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        Los lenguajes de programación procedurales cuentan con herramientas
        específicas para manejar situaciones en las que el programa debe tomar
        decisiones. Estas herramientas se denominan, de forma general,
        sentencias condicionales.
      </p>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        Las sentencias condicionales forman parte de las estructuras de control
        condicionales y reciben ese nombre porque permiten modificar el Flujo de
        Control Normal de un programa, es decir, decidir qué instrucciones se
        ejecutan según se cumplan o no ciertas condiciones. En Python, la
        herramienta principal para este propósito es la sentencia <em>if</em>,
        que se caracteriza por ser una estructura condicional genérica y
        versátil.
      </p>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        Cuando el Flujo de Control de un programa alcanza una sentencia if, el
        primer paso es evaluar la condición asociada. Si dicha condición resulta
        Verdadera, es decir, si la respuesta a la pregunta planteada es “sí”, se
        ejecutan las sentencias correspondientes a esa opción y no las asociadas
        al caso Falso.
      </p>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        En términos de funcionamiento, el flujo llega a la condición, la evalúa
        y luego se bifurca. Como consecuencia de esa evaluación, solo se ejecuta
        el conjunto de sentencias correspondiente al resultado obtenido,
        mientras que el otro grupo de instrucciones queda sin ejecutarse.
      </p>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        Es muy frecuente también escribir if que no hace nada por la salida del
        F, sólo por V. Esto es para cuando hay que sumar alguna acción a lo
        general para ciertos casos.
      </p>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        La sintaxis básica de una sentencia if en Python es la siguiente:
      </p>
      <CodeBox title="Python">
        <span className="keyword">if</span> condición: <br />
        &nbsp;&nbsp;&nbsp;&nbsp;# sentencias a ejecutar si la condición es
        Verdadera <br />
        <span className="keyword">else</span>: <br />
        &nbsp;&nbsp;&nbsp;&nbsp;# sentencias a ejecutar si la condición es Falsa
      </CodeBox>

      <h5 className="mt-6 text-sm md:text-base lg:text-lg">
        <em>1.5 Operador condicional if-elif-else</em>
      </h5>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        En muchos casos, un programa necesita evaluar múltiples condiciones para
        decidir entre varias alternativas. En Python, esto se logra mediante la
        estructura condicional <em>if-elif-else</em>, que permite manejar
        múltiples casos de manera ordenada y clara.
      </p>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        La sintaxis básica de una sentencia if-elif-else en Python es la
        siguiente:
      </p>
      <CodeBox title="Python">
        <span className="keyword">if</span> condición1: <br />
        &nbsp;&nbsp;&nbsp;&nbsp;# sentencias a ejecutar si condición1 es
        Verdadera
        <br />
        <span className="keyword">elif</span> condición2: <br />
        &nbsp;&nbsp;&nbsp;&nbsp;# sentencias a ejecutar si condición2 es
        Verdadera
        <br />
        <span className="keyword">else</span>: <br />
        &nbsp;&nbsp;&nbsp;&nbsp;# sentencias a ejecutar si ninguna condición
        anterior es Verdadera
      </CodeBox>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        En esta estructura, el programa evalúa la primera condición
        (condición1). Si es Verdadera, ejecuta las sentencias asociadas y omite
        las demás. Si es Falsa, pasa a evaluar la siguiente condición
        (condición2) y así sucesivamente. Si ninguna de las condiciones es
        Verdadera, se ejecutan las sentencias dentro del bloque else.
      </p>

      <h5 className="mt-6 text-sm md:text-base lg:text-lg">
        <em>1.6 Operadores comparativos</em>
      </h5>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        Los operadores comparativos son herramientas fundamentales en
        programación que permiten comparar dos valores o expresiones. Estos
        operadores devuelven un valor booleano (Verdadero o Falso) según el
        resultado de la comparación, y son esenciales para la toma de decisiones
        en los programas.
      </p>
      <table className="w-9/10 mx-auto border-collapse border border-gray-300 mt-4 rounded-2xl overflow-hidden shadow-lg">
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
            <td className="border border-gray-300 px-4 py-2">==</td>
            <td className="border border-gray-300 px-4 py-2">
              Igual: verifica si dos valores son iguales.
            </td>
            <td className="border border-gray-300 px-4 py-2">5 == 5 = True</td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">!=</td>
            <td className="border border-gray-300 px-4 py-2">
              Distinto: verifica si dos valores son diferentes.
            </td>
            <td className="border border-gray-300 px-4 py-2">5 != 3 = True</td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">&lt;</td>
            <td className="border border-gray-300 px-4 py-2">
              Menor que: verdadero si el primer valor es menor.
            </td>
            <td className="border border-gray-300 px-4 py-2">
              3 &lt; 7 = True
            </td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">&lt;=</td>
            <td className="border border-gray-300 px-4 py-2">
              Menor o igual que: verdadero si es menor o igual.
            </td>
            <td className="border border-gray-300 px-4 py-2">
              3 &lt;= 3 = True
            </td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">&gt;</td>
            <td className="border border-gray-300 px-4 py-2">
              Mayor que: verdadero si el primer valor es mayor.
            </td>
            <td className="border border-gray-300 px-4 py-2">
              7 &gt; 3 = True
            </td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">&gt;=</td>
            <td className="border border-gray-300 px-4 py-2">
              Mayor o igual que: verdadero si es mayor o igual.
            </td>
            <td className="border border-gray-300 px-4 py-2">
              7 &gt;= 7 = True
            </td>
          </tr>
        </tbody>
      </table>

      <h5 className="mt-6 text-sm md:text-base lg:text-lg">
        <em>1.7 Operadores de Pertenencia</em>
      </h5>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        Los operadores de pertenencia son herramientas en programación que
        permiten verificar si un elemento específico se encuentra dentro de una
        colección de datos, como listas, tuplas o cadenas de texto. Estos
        operadores son esenciales para realizar búsquedas y validaciones en
        estructuras de datos.
      </p>
      <table className="w-9/10 mx-auto border-collapse border border-gray-300 mt-4 rounded-2xl overflow-hidden shadow-lg">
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
            <td className="border border-gray-300 px-4 py-2">in</td>
            <td className="border border-gray-300 px-4 py-2">
              Pertenencia: verdadero si un elemento está en una colección.
            </td>
            <td className="border border-gray-300 px-4 py-2">
              "a" in "casa" = True
            </td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">not in</td>
            <td className="border border-gray-300 px-4 py-2">
              No pertenencia: verdadero si un elemento no está en una colección.
            </td>
            <td className="border border-gray-300 px-4 py-2">
              5 not in [1, 2, 3] = True
            </td>
          </tr>
        </tbody>
      </table>

      <h4 className="mt-6">
        <strong>2. Ciclos</strong>
      </h4>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        Supongamos que en una fábrica se debe definir un procedimiento para
        entrenar al personal nuevo en la descarga de cajas desde un camión y su
        almacenamiento en el depósito. Al describir el proceso para descargar
        pocas cajas, se observa que muchas instrucciones se repiten una y otra
        vez. Si la cantidad de cajas varía (por ejemplo entre 5 y 15, o incluso
        más), copiar y pegar pasos para cada caso no resulta práctico.
      </p>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        Para resolverlo, se propone una versión más genérica del procedimiento,
        donde se describen los pasos básicos y se indica que ciertos pasos deben
        repetirse mientras queden cajas por descargar, incluyendo reglas simples
        para apilarlas. De esta forma, una sola descripción alcanza para
        cualquier cantidad de cajas.
      </p>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        Esta idea muestra la necesidad de una herramienta que permita expresar
        repeticiones de manera compacta. En programación, ese recurso se llama
        ciclo, bucle o sentencia iterativa. Los ciclos permiten repetir
        automáticamente un conjunto de instrucciones hasta que se cumpla una
        condición, forman parte de las Estructuras de Control Iterativas y
        pueden modificar el flujo normal de ejecución de un programa, evitando
        escribir el mismo código muchas veces.
      </p>

      <h5 className="mt-6 text-sm md:text-base lg:text-lg">
        <em>2.1 Definición</em>
      </h5>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        Los bucles son primitivas sencillas, con sintaxis simple. Su dificultad
        no está en escribirlos ni en entender cómo funcionan, sino en ajustar
        correctamente sus parámetros para que hagan exactamente lo esperado. Es
        clave definir bien qué código se repite y cuántas veces debe repetirse.
      </p>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        La cantidad de repeticiones puede ser fija o variable. En este último
        caso, no se conoce de antemano y se determina durante la ejecución, por
        ejemplo cuando depende de un valor ingresado por el usuario.
      </p>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        La cantidad de repeticiones puede ser fija o variable. En este último
        caso, no se conoce de antemano y se determina durante la ejecución, por
        ejemplo cuando depende de un valor ingresado por el usuario.
      </p>
      <ul className="mt-4 list-disc list-inside">
        <li className="mt-2 text-sm md:text-base lg:text-lg">
          Cuerpo: Es la parte del bucle que se va a ejecutar repetidamente. Son
          un conjunto de sentencias válidas que se ejecutan una y otra vez.
        </li>
        <li className="mt-2 text-sm md:text-base lg:text-lg">
          Condicion: Es la parte de la sentencia que permite decidir si se
          ejecutará el cuerpo de ese bucle una vez más o se abandonará el mismo
          para proseguir con la sentencia siguiente al ciclo.
        </li>
        <li className="mt-2 text-sm md:text-base lg:text-lg">
          Estado previo: Son los valores de las variables de la condición antes
          del bucle.
        </li>
        <li className="mt-2 text-sm md:text-base lg:text-lg">
          Paso: Es la posibilidad de cambio de valor en alguna de las variables
          de la condición.
        </li>
      </ul>

      <h5 className="mt-6 text-sm md:text-base lg:text-lg">
        <em>2.2 ¿Cómo funciona un ciclo?</em>
      </h5>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        Cuando el flujo de control del programa llega a un ciclo, primero evalúa
        la condición. Si es verdadera, se ejecuta el cuerpo del ciclo y, al
        finalizar, el flujo vuelve a evaluar la condición. Mientras esta siga
        siendo verdadera, el proceso se repite. Cuando la condición resulta
        falsa, se abandona el ciclo y el programa continúa con la ejecución
        normal, sin volver a entrar en él.
      </p>

      <h5 className="mt-6 text-sm md:text-base lg:text-lg">
        <em>2.3 Ciclo while</em>
      </h5>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        En Python, el ciclo más básico y versátil es el ciclo <em>while</em>.
        Este ciclo se utiliza para repetir un bloque de código mientras una
        condición específica sea verdadera.
      </p>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        La sintaxis básica de un ciclo while en Python es la siguiente:
      </p>
      <CodeBox title="Python">
        <span className="keyword">while</span> condición: <br />
        &nbsp;&nbsp;&nbsp;&nbsp;# sentencias a ejecutar mientras la condición
        sea Verdadera
      </CodeBox>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        En esta estructura, el programa evalúa la condición al inicio de cada
        iteración. Si la condición es verdadera, se ejecutan las sentencias
        dentro del bloque del ciclo. Al finalizar, el flujo vuelve a evaluar la
        condición. Este proceso se repite hasta que la condición sea falsa,
        momento en el cual el ciclo termina y el programa continúa con la
        ejecución normal.
      </p>
      <p className="mt-2 text-sm md:text-base lg:text-lg">Un ejemplo sería:</p>
      <CodeBox title="Python">
        contador = 0 <br />
        <span className="keyword">while</span> contador &lt; 5: <br />
        &nbsp;&nbsp;&nbsp;&nbsp;print(contador) <br />
        &nbsp;&nbsp;&nbsp;&nbsp;contador += 1
      </CodeBox>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        En este ejemplo, el ciclo while imprimirá los números del 0 al 4. La
        variable contador comienza en 0 y se incrementa en 1 en cada iteración.
        El ciclo continúa mientras contador sea menor que 5.
      </p>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        Por otro lado, la condición no siempre tiene que ser determinada por una
        variable numérica. Puede depender de cualquier expresión lógica que
        devuelva un valor booleano. Por ejemplo, se puede utilizar un ciclo
        while para solicitar al usuario que ingrese una contraseña correcta:
      </p>
      <CodeBox title="Python">
        contraseña_correcta = "secreto" <br />
        entrada_usuario = "" <br />
        <span className="keyword">while</span> entrada_usuario !=
        contraseña_correcta: <br />
        &nbsp;&nbsp;&nbsp;&nbsp;entrada_usuario = input("Ingrese la contraseña:
        ")
      </CodeBox>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        En este caso, el ciclo continuará solicitando al usuario que ingrese la
        contraseña hasta que la entrada coincida con la contraseña correcta.
      </p>

      <h5 className="mt-6 text-sm md:text-base lg:text-lg">
        <em>2.4 Break y Continue</em>
      </h5>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        Dentro de los ciclos, existen dos instrucciones especiales que permiten
        controlar el flujo de ejecución de manera más precisa: <em>break</em> y
        <em> continue</em>.
      </p>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        La instrucción <em>break</em> se utiliza para salir inmediatamente de un
        ciclo, independientemente de si la condición del ciclo sigue siendo
        verdadera. Por otro lado, <em>continue</em> se usa para saltar la
        iteración actual y pasar a la siguiente iteración del ciclo. Por
        ejemplo:
      </p>
      <CodeBox title="Python">
        número = 0 <br />
        <span className="keyword">while</span> número &lt; 10: <br />
        &nbsp;&nbsp;&nbsp;&nbsp;número += 1 <br />
        &nbsp;&nbsp;&nbsp;&nbsp;<span className="keyword">if</span> número == 5:{" "}
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
        <span className="keyword">continue</span> <br />
        &nbsp;&nbsp;&nbsp;&nbsp;<span className="keyword">if</span> número == 8:{" "}
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
        <span className="keyword">break</span> <br />
        &nbsp;&nbsp;&nbsp;&nbsp;print(número)
      </CodeBox>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        En este ejemplo, el ciclo while incrementa el número desde 0 hasta 9.
        Cuando el número es 5, la instrucción continue hace que se salte la
        impresión de ese número y pase a la siguiente iteración. Cuando el
        número llega a 8, la instrucción break termina el ciclo por completo,
        evitando que se impriman los números 8 y 9.
      </p>

      <h5 className="mt-6 text-sm md:text-base lg:text-lg">
        <em>2.5 Ciclo for</em>
      </h5>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        Otro tipo de ciclo muy utilizado en Python es el ciclo <em>for</em>.
        Este ciclo se emplea para iterar sobre una secuencia (como una lista,
        una tupla o una cadena de texto) o sobre un rango de números. Este es un
        ciclo que tiene automatizado, o incorporado al encabezado, el manejo del
        estado previo y del paso. Es decir, no tenemos que estar controlando el
        paso y que el estado previo sean correctos.
      </p>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        La sintaxis básica de un ciclo for en Python es la siguiente:
      </p>
      <CodeBox title="Python">
        <span className="keyword">for</span> variable{" "}
        <span className="keyword">in</span> secuencia: <br />
        &nbsp;&nbsp;&nbsp;&nbsp;# sentencias a ejecutar para cada elemento en la
        secuencia
      </CodeBox>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        En esta estructura, el programa asigna cada elemento de la secuencia a
        la variable en cada iteración y ejecuta las sentencias dentro del bloque
        del ciclo. Este proceso se repite hasta que se hayan procesado todos los
        elementos de la secuencia.
      </p>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        Un ejemplo de uso del ciclo for sería:
      </p>
      <CodeBox title="Python">
        frutas = ["manzana", "banana", "cereza"] <br />
        <span className="keyword">for</span> fruta{" "}
        <span className="keyword">in</span> frutas: <br />
        &nbsp;&nbsp;&nbsp;&nbsp;print(fruta)
      </CodeBox>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        En este ejemplo, el ciclo for itera sobre la lista de frutas e imprime
        cada una de ellas.
      </p>

      <h5 className="mt-6 text-sm md:text-base lg:text-lg">
        <em>2.6 Ciclos anidados</em>
      </h5>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        Es posible anidar ciclos, es decir, colocar un ciclo dentro de otro.
        Esto permite realizar operaciones más complejas, como recorrer matrices
        o listas de listas.
      </p>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        Un ejemplo de ciclos anidados sería:
      </p>
      <CodeBox title="Python">
        matriz = [ <br />
        &nbsp;&nbsp;&nbsp;&nbsp;[1, 2, 3], <br />
        &nbsp;&nbsp;&nbsp;&nbsp;[4, 5, 6], <br />
        &nbsp;&nbsp;&nbsp;&nbsp;[7, 8, 9] <br />
        ] <br />
        <span className="keyword">for</span> fila{" "}
        <span className="keyword">in</span> matriz: <br />
        &nbsp;&nbsp;&nbsp;&nbsp;<span className="keyword">
          for
        </span> elemento <span className="keyword">in</span> fila: <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;print(elemento)
      </CodeBox>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        En este ejemplo, el ciclo for externo itera sobre cada fila de la
        matriz, y el ciclo for interno itera sobre cada elemento dentro de esa
        fila, imprimiendo todos los elementos de la matriz.
      </p>

      {/* Practica */}
      <h3 className="text-2xl font-semibold text-[#1d2554] mt-6">Práctica</h3>
      <hr />
      <ul className="flex gap-2 flex-wrap">
        <Link
          to={`/estructuras-control/ejercicio-1`}
          className="bg-[#1d2554] text-white px-4 py-2 rounded mt-4 hover:bg-[#374785] transition-colors"
        >
          Ejercicio 1
        </Link>
        <Link
          to={`/estructuras-control/ejercicio-2`}
          className="bg-[#1d2554] text-white px-4 py-2 rounded mt-4 hover:bg-[#374785] transition-colors"
        >
          Ejercicio 2
        </Link>
        <Link
          to={`/estructuras-control/ejercicio-3`}
          className="bg-[#1d2554] text-white px-4 py-2 rounded mt-4 hover:bg-[#374785] transition-colors"
        >
          Ejercicio 3
        </Link>
        <Link
          to={`/estructuras-control/ejercicio-4`}
          className="bg-[#1d2554] text-white px-4 py-2 rounded mt-4 hover:bg-[#374785] transition-colors"
        >
          Ejercicio 4
        </Link>
        <Link
          to={`/estructuras-control/ejercicio-5`}
          className="bg-[#1d2554] text-white px-4 py-2 rounded mt-4 hover:bg-[#374785] transition-colors"
        >
          Ejercicio 5
        </Link>
        <Link
          to={`/estructuras-control/ejercicio-6`}
          className="bg-[#1d2554] text-white px-4 py-2 rounded mt-4 hover:bg-[#374785] transition-colors"
        >
          Ejercicio 6
        </Link>
        <Link
          to={`/estructuras-control/ejercicio-7`}
          className="bg-[#1d2554] text-white px-4 py-2 rounded mt-4 hover:bg-[#374785] transition-colors"
        >
          Ejercicio 7
        </Link>
        <Link
          to={`/estructuras-control/ejercicio-8`}
          className="bg-[#1d2554] text-white px-4 py-2 rounded mt-4 hover:bg-[#374785] transition-colors"
        >
          Ejercicio 8
        </Link>
        <Link
          to={`/estructuras-control/ejercicio-9`}
          className="bg-[#1d2554] text-white px-4 py-2 rounded mt-4 hover:bg-[#374785] transition-colors"
        >
          Ejercicio 9
        </Link>
        <Link
          to={`/estructuras-control/ejercicio-10`}
          className="bg-[#1d2554] text-white px-4 py-2 rounded mt-4 hover:bg-[#374785] transition-colors"
        >
          Ejercicio 10
        </Link>
        <Link
          to={`/estructuras-control/ejercicio-11`}
          className="bg-[#1d2554] text-white px-4 py-2 rounded mt-4 hover:bg-[#374785] transition-colors"
        >
          Ejercicio 11
        </Link>
        <Link
          to={`/estructuras-control/ejercicio-12`}
          className="bg-[#1d2554] text-white px-4 py-2 rounded mt-4 hover:bg-[#374785] transition-colors"
        >
          Ejercicio 12
        </Link>
        <Link
          to={`/estructuras-control/ejercicio-13`}
          className="bg-[#1d2554] text-white px-4 py-2 rounded mt-4 hover:bg-[#374785] transition-colors"
        >
          Ejercicio 13
        </Link>
        <Link
          to={`/estructuras-control/ejercicio-14`}
          className="bg-[#1d2554] text-white px-4 py-2 rounded mt-4 hover:bg-[#374785] transition-colors"
        >
          Ejercicio 14
        </Link>
      </ul>
      <Outlet />
      <hr className="mt-6" />
      <h3 className="text-2xl font-semibold text-[#1d2554] mt-4">Contacto</h3>
      <p className="mt-2 mb-6">
        Para alguna modificación o sugerencia, por favor mandar mail a{" "}
        <a href="mailto:armando.charal1998@gmail.com">
          armando.charal1998@gmail.com
        </a>
        .
      </p>
    </section>
  );
};

export default Unidad3;
