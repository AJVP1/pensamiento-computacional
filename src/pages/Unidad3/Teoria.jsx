// importamos Link para navegacion interna
import { Link, Outlet } from "react-router-dom";
import CodeBox from "../../components/CodeBox";

const Unidad3 = () => {
  return (
    <section className="bg-[#fafafa] max-w-270 mx-auto p-6">
      <h2 className="text-4xl font-bold text-center text-[#1d2554] mt-6">
        Sentencias básicas y datos simples
      </h2>

      <h3 className="text-2xl font-semibold text-[#1d2554] mt-6">
        <strong>Teoría</strong>
      </h3>
      <hr />
      <h4 className="mt-6">
        <strong>1. Sentencias básicas</strong>
      </h4>
      <h5 className="mt-6">
        <em>1.1 Flujo de control de un programa</em>
      </h5>
      <p className="mt-2">
        Para desarrollar un programa en Python 3. se escribe una serie de
        sentencias que se ejecutan en orden, de arriba hacia abajo, una por
        línea, respetando la sintaxis del lenguaje. A este orden de ejecución se
        lo denomina Flujo de Control de un Programa (FCP). Cuando las sentencias
        se ejecutan secuencialmente desde la primera hasta la última, una por
        una, se habla de un Flujo de Control Estándar en Python.
      </p>
      <CodeBox title="Python">
        Esto se ejecuta primero <br />
        Esto se ejecuta segundo <br />
        Esto se ejecuta tercero
      </CodeBox>
      <p className="mt-2">
        Para comenzar a programar en Python es necesario conocer algunos
        elementos básicos del lenguaje. Los programas deben interactuar con el
        mundo exterior, ya sea para recibir datos, mostrar resultados o ambas
        cosas. En este curso, esa comunicación se realiza casi exclusivamente
        con el usuario: los datos de entrada son proporcionados por el usuario a
        través del teclado, que es el dispositivo de entrada por defecto, y la
        información de salida, como resultados o mensajes, se muestra en la
        pantalla, que es el dispositivo estándar de salida.
      </p>

      <h5 className="mt-6">
        <em>1.2 Funciones</em>
      </h5>
      <p className="mt-2">
        Python ofrece herramientas para interactuar con el usuario mediante
        funciones que permiten la entrada y salida de datos. Las funciones se
        utilizan escribiendo su nombre seguido de paréntesis, dentro de los
        cuales se colocan los parámetros o argumentos necesarios. Para permitir
        que el usuario ingrese datos desde el teclado se utiliza la función
        input(), mientras que para mostrar información, mensajes o resultados en
        la pantalla se emplea la función print().
      </p>

      <h5 className="mt-6">
        <em>1.3 Variables y constantes</em>
      </h5>
      <p className="mt-2">
        Las funciones print() e input() permiten realizar acciones dentro del
        programa y escribir el algoritmo, pero para que el programa sea útil es
        indispensable trabajar con datos. Todos los datos que el usuario ingresa
        o que el programa genera y necesita recordar o usar más adelante deben
        almacenarse en la Memoria Interna. Para ello, una de las opciones es
        utilizar <em>constantes</em>: son datos cuyo valor no cambia durante la
        ejecución del programa y se referencian directamente por su valor.
      </p>
      <p className="mt-2">
        Cuando un dato puede cambiar su valor a lo largo de la ejecución del
        programa se lo denomina <em>variable</em>. Para poder trabajar con estos
        datos se les asigna un nombre o etiqueta que permite identificarlos y
        utilizarlos dentro del programa. Dicho nombre puede estar formado por
        combinaciones de letras y números, teniendo en cuenta que Python
        distingue entre mayúsculas, minúsculas y letras acentuadas.
      </p>

      <h5 className="mt-6">
        <em>1.4 Buenas prácticas de programación</em>
      </h5>
      <ul className="list-disc list-inside mt-2 space-y-1">
        <li>
          Para nombres de variables y funciones, se usa snake_case, que es
          básicamente dejar todas las palabras en minúscula y unirlas con un
          guión bajo. Ejemplos: numero_positivo, sumar_cinco, pedir_numero, etc.
        </li>
        <li>
          Las variables son cosas. Entonces sus nombres son sustantivos: nombre,
          numero, suma, resta, resultado, respuesta_usuario. La única excepción
          son las variables booleanas (ya las vamos a ver, son aquellas que
          pueden guardar dos posibles valores: verdadero o falso), que suelen
          tener nombres como es_par, es_cero, es_entero, porque su valor es true
          o false.
        </li>
        <li>
          Las funciones hacen algo. Entonces sus nombres son verbos en
          infinitivo. Se usan siempre verbos en infinitivo (terminan en -ar,
          -er, -ir): calcular_suma, imprimir_mensaje, correr_prueba,
          obtener_triplicado, etc. De nuevo, las excepciones son las funciones
          que devuelven un valor booleano (V o F). Esas pueden llamarse como: es
          _par, da_cero, tiene_letra_a, porque devuelven verdadero o falso, y
          eso nos confirma o niega la afirmación que hace el nombre.
        </li>
        <li>
          Cuando uno corre Python, lo que hace el lenguaje es leer línea a línea
          nuestro código. Lo que se puede ejecutar, lo ejecuta. Las funciones
          las guarda en memoria para poder usarlas luego. Entonces es más
          ordenado y prolijo primero poner todas las funciones, y después el
          código "ejecutable" (si van a dejar código suelto en el archivo).
        </li>
      </ul>

      <h4 className="text-2xl font-semibold text-[#1d2554] mt-6">
        <strong>2. Tipos de datos</strong>
      </h4>
      <hr />
      <h5 className="mt-6">
        <em>2.1 Datos simples</em>
      </h5>
      <p className="mt-2">
        Los programas pueden trabajar con distintos tipos de datos, como
        números, texto o valores lógicos, y realizar diversas operaciones sobre
        ellos para generar nuevos resultados. El tipo de operaciones posibles
        depende de la naturaleza de la información, ya que no todos los datos
        admiten las mismas transformaciones ni los mismos operadores. Por eso,
        al representar la información en un programa, no solo es importante
        conocer el valor del dato, sino también definir claramente qué tipo de
        tratamiento se le dará, lo cual determina su tipo de dato. Todos los
        lenguajes de programación cuentan con tipos de datos predefinidos, es
        decir, tipos que el lenguaje ya conoce, sabe cómo almacenar en memoria y
        qué operaciones pueden aplicarse sobre ellos.
      </p>
      <p className="mt-2">
        Si uno simplemente escribe las siguientes líneas de código:
      </p>
      <CodeBox title="Python">
        a = <span className="number">3</span>
        <br />b = a*<span className="number">2</span>{" "}
        <span className="comment"># 6</span>
      </CodeBox>
      <p className="mt-2">
        Python no tendrá dificultad en reconocer que tanto a como b son tipos de
        datos que ya conoce: numéricos enteros. Y por lo tanto reconoce cómo
        guardarlos en memoria, sabe que es válida la operación a*2 y puede
        calcularla.
      </p>
      <p className="mt-2">Tipos de datos en python</p>
      <table className="w-9/10 mx-auto border-collapse border border-gray-300 mt-4 rounded-2xl overflow-hidden shadow-lg">
        <thead>
          <tr className="bg-gray-200">
            <th className="border border-gray-300 px-4 py-2 text-left">
              Tipo de Dato
            </th>
            <th className="border border-gray-300 px-4 py-2 text-left">
              Ejemplo
            </th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="border border-gray-300 px-4 py-2">int</td>
            <td className="border border-gray-300 px-4 py-2">42</td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">float</td>
            <td className="border border-gray-300 px-4 py-2">3.14</td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">complex</td>
            <td className="border border-gray-300 px-4 py-2">(10, 9j)</td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">str</td>
            <td className="border border-gray-300 px-4 py-2">"Hola Mundo"</td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">bool</td>
            <td className="border border-gray-300 px-4 py-2">True</td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">list</td>
            <td className="border border-gray-300 px-4 py-2">[1, 2, 3]</td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">tuple</td>
            <td className="border border-gray-300 px-4 py-2">(1, 2, 3)</td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">dict</td>
            <td className="border border-gray-300 px-4 py-2">
              {"{"}nombre": "Juan"{"}"}
            </td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">set</td>
            <td className="border border-gray-300 px-4 py-2">
              {"{"}1, 2, 3{"}"}
            </td>
          </tr>
        </tbody>
      </table>
      <p className="mt-10">
        El texto, también llamado cadena o string (tipo <code>str</code>), es un
        tipo de dato que puede considerarse tanto simple como compuesto, ya que
        representa un texto pero a la vez es una colección de caracteres. Esto
        permite realizar operaciones como consultas o selecciones sobre partes
        del texto, algo que no es posible con otros tipos de datos básicos. En
        Python, el tipo <code>str</code> puede contener cero, uno o muchos
        caracteres, por lo que no se diferencia estrictamente entre un carácter
        y un texto, ya que un carácter se trata como una cadena de un solo
        elemento.
      </p>
      <p className="mt-2">
        Las cadenas tienen una naturaleza distinta a la de los números, se
        almacenan de forma diferente y no admiten operaciones matemáticas, sino
        transformaciones propias de la edición de texto. Además, las cadenas son
        un tipo de secuencia: un conjunto ordenado de elementos contiguos donde
        cada carácter ocupa una posición específica. Por ello, el orden y la
        forma del texto son importantes, y cadenas como <code>'hola'</code>,{" "}
        <code>'aloh'</code> y <code>'Holá'</code>
        son consideradas diferentes.
      </p>

      <h5 className="mt-6">
        <em>2.2 Operadores</em>
      </h5>
      <p className="mt-2">
        En una cadena de texto pueden incluirse letras, números, signos de
        puntuación, operadores y, en general, cualquier carácter Unicode, lo que
        permite una gran variedad de símbolos. En Python, las constantes de tipo{" "}
        <code>str</code> se escriben entre comillas simples o dobles, pudiendo
        usarse cualquiera de las dos, siempre que se abran y cierren con el
        mismo tipo de comilla. Por último, la transformación de datos depende de
        su tipo: los datos numéricos se manipulan mediante operaciones
        matemáticas válidas en Python, mientras que los textos se transforman
        mediante operaciones propias de la edición de cadenas.
      </p>
      <p className="mt-2">
        A continuación una lista de operadores aritméticos válidos de Python:
      </p>
      <table className="w-9/10 mx-auto border-collapse border border-gray-300 mt-4 rounded-2xl overflow-hidden shadow-lg">
        <thead>
          <tr className="bg-gray-200">
            <th className="border border-gray-300 px-4 py-2 text-left">
              Símbolo
            </th>
            <th className="border border-gray-300 px-4 py-2 text-left">
              Nombre
            </th>
            <th className="border border-gray-300 px-4 py-2 text-left">
              Ejemplo
            </th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="border border-gray-300 px-4 py-2">+</td>
            <td className="border border-gray-300 px-4 py-2">Suma</td>
            <td className="border border-gray-300 px-4 py-2">5 + 3 = 8</td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">-</td>
            <td className="border border-gray-300 px-4 py-2">Resta</td>
            <td className="border border-gray-300 px-4 py-2">5 - 3 = 2</td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">*</td>
            <td className="border border-gray-300 px-4 py-2">Multiplicación</td>
            <td className="border border-gray-300 px-4 py-2">5 * 3 = 15</td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">/</td>
            <td className="border border-gray-300 px-4 py-2">División</td>
            <td className="border border-gray-300 px-4 py-2">5 / 2 = 2.5</td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">//</td>
            <td className="border border-gray-300 px-4 py-2">
              División entera
            </td>
            <td className="border border-gray-300 px-4 py-2">5 // 2 = 2</td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">%</td>
            <td className="border border-gray-300 px-4 py-2">Módulo (resto)</td>
            <td className="border border-gray-300 px-4 py-2">5 % 2 = 1</td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">**</td>
            <td className="border border-gray-300 px-4 py-2">Potencia</td>
            <td className="border border-gray-300 px-4 py-2">5 ** 2 = 25</td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">+=</td>
            <td className="border border-gray-300 px-4 py-2">Suma abreviada</td>
            <td className="border border-gray-300 px-4 py-2">a = a + 3</td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">-=</td>
            <td className="border border-gray-300 px-4 py-2">
              Resta abreviada
            </td>
            <td className="border border-gray-300 px-4 py-2">a = a - 3</td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">+=</td>
            <td className="border border-gray-300 px-4 py-2">Suma abreviada</td>
            <td className="border border-gray-300 px-4 py-2">a = a +3</td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">*=</td>
            <td className="border border-gray-300 px-4 py-2">
              Multiplicación abreviada
            </td>
            <td className="border border-gray-300 px-4 py-2">a = a * 3</td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">/=</td>
            <td className="border border-gray-300 px-4 py-2">
              División abreviada
            </td>
            <td className="border border-gray-300 px-4 py-2">a = a / 3</td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">//=</td>
            <td className="border border-gray-300 px-4 py-2">
              División entera abreviada
            </td>
            <td className="border border-gray-300 px-4 py-2">a = a // 3</td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">%=</td>
            <td className="border border-gray-300 px-4 py-2">
              Módulo abreviado
            </td>
            <td className="border border-gray-300 px-4 py-2">a = a % 3</td>
          </tr>
        </tbody>
      </table>

      <p className="mt-10">Operadores de edición de texto:</p>
      <table className="w-9/10 mx-auto border-collapse border border-gray-300 mt-4 rounded-2xl overflow-hidden shadow-lg">
        <thead>
          <tr className="bg-gray-200">
            <th className="border border-gray-300 px-4 py-2 text-left">
              Símbolo
            </th>
            <th className="border border-gray-300 px-4 py-2 text-left">
              Nombre
            </th>
            <th className="border border-gray-300 px-4 py-2 text-left">
              Ejemplo
            </th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="border border-gray-300 px-4 py-2">+</td>
            <td className="border border-gray-300 px-4 py-2">Concatenación</td>
            <td className="border border-gray-300 px-4 py-2">
              "Hola" + " " + "Mundo" = "Hola Mundo"
            </td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">+=</td>
            <td className="border border-gray-300 px-4 py-2">
              Concatenación abreviada
            </td>
            <td className="border border-gray-300 px-4 py-2">
              a ="Hola" a += " Mundo" # "Hola Mundo"
            </td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">*</td>
            <td className="border border-gray-300 px-4 py-2">Repetición</td>
            <td className="border border-gray-300 px-4 py-2">
              "Hola" * 3 = "HolaHolaHola"
            </td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">*=</td>
            <td className="border border-gray-300 px-4 py-2">
              Repetición abreviada
            </td>
            <td className="border border-gray-300 px-4 py-2">
              a ="Hola" a *= 3 # "HolaHolaHola"
            </td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">[ ]</td>
            <td className="border border-gray-300 px-4 py-2">Indexación</td>
            <td className="border border-gray-300 px-4 py-2">
              "Hola"[0] = "H"
            </td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">[ : ]</td>
            <td className="border border-gray-300 px-4 py-2">
              Slicing (rebanado)
            </td>
            <td className="border border-gray-300 px-4 py-2">
              "Hola"[0:2] = "Ho"
            </td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">in</td>
            <td className="border border-gray-300 px-4 py-2">Pertenencia</td>
            <td className="border border-gray-300 px-4 py-2">
              "o" in "Hola" = True
            </td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">not in</td>
            <td className="border border-gray-300 px-4 py-2">No pertenencia</td>
            <td className="border border-gray-300 px-4 py-2">
              "x" not in "Hola" = True
            </td>
          </tr>
        </tbody>
      </table>

      <h5 className="mt-6">
        <em>2.3 Manipulación de strings</em>
      </h5>
      <p className="mt-2">
        Aunque este tema se desarrollará con mayor profundidad más adelante, es
        importante saber que los strings son conjuntos ordenados de caracteres.
        Esto significa que cada carácter ocupa una posición específica dentro
        del texto y que el orden es relevante, por lo que cadenas como “CASA” y
        “SACA” son diferentes. En Python, las posiciones de los caracteres
        dentro de un string se numeran comenzando desde cero y avanzan de
        izquierda a derecha.
      </p>
      <p className="mt-2">
        Por ejemplo, en el string <code>"Python"</code>, la letra{" "}
        <code>'P'</code> está en la posición 0, la letra <code>'y'</code> en la
        posición 1, y así sucesivamente hasta la letra <code>'n'</code> que está
        en la posición 5.
      </p>
      <p className="mt-2">
        Por lo tanto, para la palabra “hola” , si quiero obtener el caracter 2,
        me devuelve la letra “L”:
      </p>
      <CodeBox title="Python">
        palabra = <span className="string">"hola"</span> <br />
        letra = palabra[2]{" "}
        <span className="comment"># letra ahora contiene 'l'</span>
      </CodeBox>
      <p className="mt-2">
        Pero no sólo puedo obtener los caracteres en las posiciones de la
        palabra, sino que puedo obtener slices o rangos de la palabra, usando
        algo que vemos por primera vez: rangos. Un rango tiene 3 partes:
      </p>
      <ul className="list-disc list-inside mt-2 space-y-1">
        <li>start: es desde donde queremos que comience el rango (incluida)</li>
        <li>end: es donde queremos que termine el rango (no incluida)</li>
        <li>steps: es el tamaño del paso entre cada índice del rango</li>
      </ul>
      <p className="mt-2">
        Entonces, si quiero obtener los primeros 3 caracteres de la palabra
        “hola”, hago lo siguiente:
      </p>
      <CodeBox title="Python">
        palabra = <span className="string">"hola"</span> <br />
        subcadena = palabra[0:3]{" "}
        <span className="comment"># subcadena ahora contiene 'hol'</span>
      </CodeBox>
      <p className="mt-2">
        Si no aclaramos inicio, se considera que comienza desde el cero. De la
        misma forma si no aclaramos final, se considera que finalizamos en el
        extremo derecho de la palabra:
      </p>
      <p className="mt-2">
        Como ejemplo de los steps, podemos pedirle del caracter 0 al 10, de a 2
        pasos:
      </p>
      <CodeBox title="Python">
        palabra = <span className="string">"pensamiento"</span> <br />
        subcadena = palabra[0:10:2]{" "}
        <span className="comment"># subcadena ahora contiene 'pnsamin'</span>
      </CodeBox>

      <h5 className="mt-6">
        <em>2.4 Inputs y casteos</em>
      </h5>
      <p className="mt-2">
        Inicialmente podemos mostrar la edad de Juan con un valor fijo usando
        print, pero como la edad cambia con el tiempo, es más adecuado pedir ese
        dato al usuario. Para ello, el programa debe solicitar al usuario que
        ingrese la edad de Juan. Como este valor no se conoce de antemano y
        puede variar, debe almacenarse en una variable, y recién entonces
        utilizarse para mostrar el resultado en pantalla.
      </p>
      <CodeBox title="Python">
        <span className="function">print</span>("Por favor, ingresa la edad de
        Juan: ")
        <br />
        edad_juan = <span className="function">input</span>()
        <br />
        <span className="function">print</span>("La edad de Juan es:",
        edad_juan)
      </CodeBox>
      <p className="mt-2">
        La función input() permanece a la espera hasta que el usuario ingresa un
        dato y presiona Enter. Ese valor se guarda mediante una operación de
        asignación, donde el operador = cumple la función de asignar. En Python,
        la asignación se realiza evaluando primero la expresión que está a la
        derecha del signo igual y almacenando su resultado en la variable
        ubicada a la izquierda. Esta operación no es conmutativa: siempre debe
        escribirse el nombre de la variable a la izquierda del = y la expresión
        que genera el valor a la derecha.
      </p>
      <p className="mt-2">
        Es importante destacar que la función input() siempre devuelve un valor
        de tipo cadena (str), incluso si el usuario ingresa un número. Por lo
        tanto, si necesitamos realizar operaciones matemáticas con la edad
        ingresada, debemos convertirla al tipo de dato adecuado, como entero
        (int) o flotante (float), utilizando las funciones de conversión
        correspondientes.
      </p>
      <p className="mt-2">
        Los ingresos se pueden hacer en combo print-input. O podemos emplear un
        argumento opcional de la función input() que admite se le envíe un
        texto. Este será mostrado por pantalla antes de quedar a la espera del
        ingreso, y por lo tanto, podemos usarlo para explicarle al usuario qué
        información estamos aguardando.
      </p>
      <CodeBox title="Python">
        edad_juan = <span className="function">int</span>(
        <span className="function">input</span>("Por favor, ingresa la edad de
        Juan: "))
        <br />
        <span className="function">print</span>("La edad de Juan es:",
        edad_juan)
      </CodeBox>
      <p className="mt-2">
        Para incluir datos variables dentro de un texto constante se puede
        utilizar la notación de cadenas formateadas en Python. Esta consiste en
        anteponer una f o F al texto escrito entre comillas y colocar, dentro de
        llaves {}, el nombre de la variable en el lugar donde se desea que
        aparezca su valor. Este método permite insertar uno o varios datos
        variables dentro de un mismo texto de forma clara y sencilla.
      </p>
      <CodeBox title="Python">
        nombre = <span className="string">"Ana"</span> <br />
        edad = <span className="number">25</span> <br />
        {'print(f"Hola, mi nombre es {nombre} y tengo {edad} años.")'}{" "}
        <span className="comment">
          # Hola, mi nombre es Ana y tengo 25 años.
        </span>
      </CodeBox>
      <p className="mt-2">
        En programas complejos o extensos, resulta útil agregar explicaciones
        dentro del código para facilitar su comprensión y mantenimiento. Estas
        aclaraciones, llamadas comentarios, están dirigidas a los programadores
        y no afectan la ejecución del programa, ya que Python las ignora. Para
        comentar una sola línea se utiliza el símbolo #, que hace que todo lo
        escrito a su derecha no se ejecute. Cuando se necesita escribir
        comentarios más largos que ocupan varias líneas, se pueden usar comillas
        triples, simples o dobles, siempre que se abran y cierren con el mismo
        tipo.
      </p>
      <CodeBox title="Python">
        <span className="comment">
          # Esto es un comentario de una sola línea <br />
          ''' <br />
          Esto es un comentario <br />
          que ocupa varias líneas <br />
          '''
        </span>
      </CodeBox>

      <h4 className="text-2xl font-semibold text-[#1d2554] mt-6">
        <strong>3. Funciones</strong>
      </h4>
      <p className="mt-2">
        El uso de funciones predefinidas o desarrolladas por otros simplifica
        enormemente la programación. Por ejemplo, si no existiera print(), cada
        vez que quisiéramos mostrar información en pantalla habría que programar
        tareas complejas como gestionar el dispositivo de salida, la posición
        del cursor y el formato del texto. Dado que mostrar datos en pantalla es
        una acción que se repite constantemente, Python ofrece funciones
        genéricas que ya resuelven estos procesos. De este modo, los
        programadores solo deben utilizarlas pasando los parámetros necesarios
        para adaptarlas a sus propias necesidades.
      </p>

      <h5 className="mt-6">
        <em>3.1 Funciones predefinidas</em>
      </h5>
      <p className="mt-2">
        Python cuenta con una gran variedad de funciones predefinidas, como
        print(), input(), abs(), round(), int(), float(), str(), bool() y len(),
        entre muchas otras. Aun así, en los programas suele ser necesario crear
        funciones propias. Esto ocurre cuando se identifican partes del código
        que pueden reutilizarse o cuando se busca organizar mejor el programa
        aplicando el principio de “divide y vencerás”, reemplazando bloques de
        código por llamadas a funciones para ganar claridad.
      </p>
      <p className="mt-2">
        Aunque Python es flexible, todo objeto que vaya a utilizar — ya sean
        datos o funciones — debe ser previamente conocido por el lenguaje. Para
        ello, Python dispone de mecanismos específicos que le permiten reconocer
        y manejar correctamente estos objetos antes de su uso.
      </p>
      <p className="mt-2">
        Cuando trabajamos con funciones que no son predefinidas antes de usarlas
        (invocarlas) debemos hacer que Python las conozca. Este proceso se llama
        definición.
      </p>

      <h5 className="mt-6">
        <em>3.2 Definición de funciones</em>
      </h5>
      <p className="mt-2">
        La definición de una función en Python comienza con la palabra clave
        <code>def</code>, seguida del nombre de la función y paréntesis que
        pueden incluir parámetros. Luego, se coloca dos puntos (:) para indicar
        el inicio del bloque de código que constituye el cuerpo de la función.
        Este bloque debe estar indentado, es decir, desplazado hacia la derecha
        con espacios o tabulaciones. La indentación es crucial en Python, ya que
        define la estructura del código y determina qué instrucciones pertenecen
        a la función.
      </p>
      <CodeBox title="Python">
        <span className="keyword">def</span> saludar(nombre): <br />
        &nbsp;&nbsp;&nbsp;&nbsp; <span className="function">print</span>(f"Hola,
        &#123;nombre&#125;!") <br />
        <br />
        saludar(<span className="string">"Ana"</span>) # Hola, Ana!
      </CodeBox>

      <h5 className="mt-6">
        <em>3.3 Devolviendo un resultado</em>
      </h5>
      <p className="mt-2">
        Para que una función devuelva un resultado es necesario usar la
        sentencia return, indicando el dato que se desea enviar a quien llamó a
        la función. Una función puede devolver un valor aunque no haya recibido
        parámetros. Además, es importante tener en cuenta que return no solo
        devuelve un dato, sino que también finaliza inmediatamente la ejecución
        de la función. Si no se utiliza ninguna sentencia return, la función no
        devuelve ningún resultado y termina cuando se completa el Flujo de
        Control de su cuerpo.
      </p>
      <CodeBox title="Python">
        <span className="keyword">def</span> sumar(a, b): <br />
        &nbsp;&nbsp;&nbsp;&nbsp;resultado = a + b <br />
        &nbsp;&nbsp;&nbsp;&nbsp; <span className="keyword">return</span>{" "}
        resultado <br />
      </CodeBox>

      <h5 className="mt-6">
        <em>3.4 Invocando funciones</em>
      </h5>
      <p className="mt-2">
        Una vez definida una función, se puede invocar (llamar) en cualquier
        parte del programa, siempre que se haya definido previamente. La
        invocación de una función se realiza escribiendo su nombre seguido de
        paréntesis que pueden incluir argumentos si la función los requiere. Al
        invocar una función, el flujo de control del programa se transfiere a la
        función llamada, donde se ejecuta su cuerpo. Si la función devuelve un
        valor mediante return, este puede ser capturado y utilizado en el
        contexto desde el cual se llamó a la función.
      </p>
      <CodeBox title="Python">
        <span className="keyword">def</span> sumar(a, b): <br />
        &nbsp;&nbsp;&nbsp;&nbsp;resultado = a + b <br />
        &nbsp;&nbsp;&nbsp;&nbsp;<span className="keyword">return</span>{" "}
        resultado <br />
        <br />
        suma = sumar(<span className="number">3</span>,{" "}
        <span className="number">5</span>){" "}
        <span className="comment"># suma ahora contiene 8</span>
      </CodeBox>
      <p className="mt-2">
        Cuando se invoca una función, antes de que el Flujo de Control pase al
        cuerpo de la misma, Python realiza una operación llamada matching o
        apareo de parámetros. En este proceso, cada argumento enviado en la
        llamada se copia en la variable correspondiente definida en el
        encabezado de la función. De esta manera, la función trabaja con copias
        de los datos y con información propia, sin modificar los datos del
        programa que la llamó.
      </p>
      <p className="mt-2">
        Los datos que una función recibe como argumentos y los que crea
        internamente no son accesibles desde fuera de ella. Estos datos existen
        únicamente durante la ejecución de la función y desaparecen cuando esta
        finaliza. La memoria utilizada por una función para ejecutar sus
        sentencias y manejar sus datos se denomina ámbito de la función.
      </p>

      <h4 className="text-2xl font-semibold text-[#1d2554] mt-6">
        <strong>Más funciones predefinidas de python</strong>
      </h4>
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
            <td className="border border-gray-300 px-4 py-2">print()</td>
            <td className="border border-gray-300 px-4 py-2">
              Muestra información en pantalla.
            </td>
            <td className="border border-gray-300 px-4 py-2">print("Hola")</td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">input()</td>
            <td className="border border-gray-300 px-4 py-2">
              Lee datos ingresados por el usuario.
            </td>
            <td className="border border-gray-300 px-4 py-2">
              nombre = input("Nombre: ")
            </td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">len()</td>
            <td className="border border-gray-300 px-4 py-2">
              Devuelve la cantidad de elementos.
            </td>
            <td className="border border-gray-300 px-4 py-2">
              len([1, 2, 3]) = 3
            </td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">type()</td>
            <td className="border border-gray-300 px-4 py-2">
              Indica el tipo de dato.
            </td>
            <td className="border border-gray-300 px-4 py-2">
              type(3.14) = float
            </td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">int()</td>
            <td className="border border-gray-300 px-4 py-2">
              Convierte a entero.
            </td>
            <td className="border border-gray-300 px-4 py-2">int("7") = 7</td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">float()</td>
            <td className="border border-gray-300 px-4 py-2">
              Convierte a número real.
            </td>
            <td className="border border-gray-300 px-4 py-2">
              float("7.5") = 7.5
            </td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">str()</td>
            <td className="border border-gray-300 px-4 py-2">
              Convierte a texto.
            </td>
            <td className="border border-gray-300 px-4 py-2">str(12) = "12"</td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">abs()</td>
            <td className="border border-gray-300 px-4 py-2">
              Devuelve el valor absoluto.
            </td>
            <td className="border border-gray-300 px-4 py-2">abs(-5) = 5</td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">round()</td>
            <td className="border border-gray-300 px-4 py-2">
              Redondea un número.
            </td>
            <td className="border border-gray-300 px-4 py-2">
              round(3.1416, 2) = 3.14
            </td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">max()</td>
            <td className="border border-gray-300 px-4 py-2">
              Devuelve el mayor elemento.
            </td>
            <td className="border border-gray-300 px-4 py-2">
              max(3, 7, 2) = 7
            </td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">min()</td>
            <td className="border border-gray-300 px-4 py-2">
              Devuelve el menor elemento.
            </td>
            <td className="border border-gray-300 px-4 py-2">
              min(3, 7, 2) = 2
            </td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">pow()</td>
            <td className="border border-gray-300 px-4 py-2">
              Calcula una potencia.
            </td>
            <td className="border border-gray-300 px-4 py-2">pow(2, 3) = 8</td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">range()</td>
            <td className="border border-gray-300 px-4 py-2">
              Genera una secuencia de números.
            </td>
            <td className="border border-gray-300 px-4 py-2">
              list(range(1, 5)) = [1, 2, 3, 4]
            </td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">isinstance()</td>
            <td className="border border-gray-300 px-4 py-2">
              Verifica el tipo de un valor.
            </td>
            <td className="border border-gray-300 px-4 py-2">
              isinstance(3, int) = True
            </td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">replace()</td>
            <td className="border border-gray-300 px-4 py-2">
              Reemplaza texto en una cadena.
            </td>
            <td className="border border-gray-300 px-4 py-2">
              "Hola".replace("o", "a") = "Hala"
            </td>
          </tr>
        </tbody>
      </table>

      {/* Practica */}
      <h3 className="text-2xl font-semibold text-[#1d2554] mt-6">Práctica</h3>
      <hr />
      <ul className="flex gap-2 flex-wrap">
        <Link
          to={`/tipos-datos-expresiones-funciones/ejercicio-1`}
          className="bg-[#1d2554] text-white px-4 py-2 rounded mt-4 hover:bg-[#374785] transition-colors"
        >
          Ejercicio 1
        </Link>
        <Link
          to={`/tipos-datos-expresiones-funciones/ejercicio-2`}
          className="bg-[#1d2554] text-white px-4 py-2 rounded mt-4 hover:bg-[#374785] transition-colors"
        >
          Ejercicio 2
        </Link>
        <Link
          to={`/tipos-datos-expresiones-funciones/ejercicio-3`}
          className="bg-[#1d2554] text-white px-4 py-2 rounded mt-4 hover:bg-[#374785] transition-colors"
        >
          Ejercicio 3
        </Link>
        <Link
          to={`/tipos-datos-expresiones-funciones/ejercicio-4`}
          className="bg-[#1d2554] text-white px-4 py-2 rounded mt-4 hover:bg-[#374785] transition-colors"
        >
          Ejercicio 4
        </Link>
        <Link
          to={`/tipos-datos-expresiones-funciones/ejercicio-5`}
          className="bg-[#1d2554] text-white px-4 py-2 rounded mt-4 hover:bg-[#374785] transition-colors"
        >
          Ejercicio 5
        </Link>
        <Link
          to={`/tipos-datos-expresiones-funciones/ejercicio-6`}
          className="bg-[#1d2554] text-white px-4 py-2 rounded mt-4 hover:bg-[#374785] transition-colors"
        >
          Ejercicio 6
        </Link>
        <Link
          to={`/tipos-datos-expresiones-funciones/ejercicio-7`}
          className="bg-[#1d2554] text-white px-4 py-2 rounded mt-4 hover:bg-[#374785] transition-colors"
        >
          Ejercicio 7
        </Link>
        <Link
          to={`/tipos-datos-expresiones-funciones/ejercicio-8`}
          className="bg-[#1d2554] text-white px-4 py-2 rounded mt-4 hover:bg-[#374785] transition-colors"
        >
          Ejercicio 8
        </Link>
        <Link
          to={`/tipos-datos-expresiones-funciones/ejercicio-9`}
          className="bg-[#1d2554] text-white px-4 py-2 rounded mt-4 hover:bg-[#374785] transition-colors"
        >
          Ejercicio 9
        </Link>
        <Link
          to={`/tipos-datos-expresiones-funciones/ejercicio-10`}
          className="bg-[#1d2554] text-white px-4 py-2 rounded mt-4 hover:bg-[#374785] transition-colors"
        >
          Ejercicio 10
        </Link>
        <Link
          to={`/tipos-datos-expresiones-funciones/ejercicio-11`}
          className="bg-[#1d2554] text-white px-4 py-2 rounded mt-4 hover:bg-[#374785] transition-colors"
        >
          Ejercicio 11
        </Link>
        <Link
          to={`/tipos-datos-expresiones-funciones/ejercicio-12`}
          className="bg-[#1d2554] text-white px-4 py-2 rounded mt-4 hover:bg-[#374785] transition-colors"
        >
          Ejercicio 12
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
