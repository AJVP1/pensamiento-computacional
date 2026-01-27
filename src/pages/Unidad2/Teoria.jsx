// importamos Link para navegacion interna
import { Link, Outlet } from "react-router-dom";

const Unidad2 = () => {
  return (
    <section className="bg-[#fafafa] max-w-270 mx-auto p-6">
      <h2 className="text-4xl font-bold text-center text-[#1d2554] mt-6">
        Introducción a la algoritmia y a la programación
      </h2>

      <h3 className="text-2xl font-semibold text-[#1d2554] mt-6">Teoría</h3>
      <hr />

      <h4 className="mt-4">
        <strong>La computadora</strong>
      </h4>
      <p className="mt-2">
        Todos los programas que escribiremos serán ejecutados o corridos en una
        computadora. Así que deberíamos comenzar por ponernos de acuerdo en este
        concepto. ¿Qué es una computadora? Seguramente has usado o empleado
        varias a lo largo de tu vida y tienes una idea bastante formada. Pero
        necesitamos ser más que claros, debemos ser precisos:
      </p>
      <p className="mt-2">
        La idea de una computadora es que es capaz de procesar datos y obtener
        nueva información o resultados. ¿Cuáles datos? ¿Qué resultados? Los que
        se le pidan. ¿Quién le pide eso a la Computadora? El o los programas que
        está ejecutando. ¿Qué programas se pueden correr en una computadora? Lo
        que la imaginación de la tecnología vigente permita. Para hacerlo más
        simple: Si tienes dudas acerca de si tu teléfono inteligente es una
        computadora; en realidad la pregunta que debes formularte es si puedes
        instalar una nueva app escrita por vos o descargada de internet, por
        ejemplo. Si la respuesta es sí, entonces ¡califica como tal!
      </p>

      <h4 className="mt-4">
        <strong>Software y Hardware</strong>
      </h4>
      <p className="mt-2">
        Esto último nos conduce a un plano muy interesante, que habitualmente es
        mencionado, pero no se le otorga la importancia que tiene. Las
        computadoras son sistemas que integran dos aspectos o planos
        contrapuestos e igualmente importantes y determinantes en su
        comportamiento.
      </p>
      <p className="mt-2">
        Toda computadora funciona con Software y Hardware. El Software es el
        conjunto de herramientas abstractas (programas). Lo llamamos la
        componente lógica de un modelo computacional. Por otro lado, el Hardware
        es el componente físico del dispositivo. Es decir que, el Software dirá
        qué hacer y el Hardware lo hará.
      </p>
      <p className="mt-2">
        El mundo del Software (Ingeniería de Software y Ciencias Básicas de la
        Computación) es el mundo de las ideas, los modelos, el plano sin
        límites. De hecho, casi todas las ideas novedosas que se ven en
        programación ya fueron pensadas varias décadas atrás. Pero suele tomar
        muchos años que una idea ingeniosa llegue al plano real porque depende
        del grado de avance del Hardware y la tecnología con que es construido.
      </p>
      <p className="mt-2">
        Los programadores elaboramos programas que serán ejecutados por una
        computadora, con su realidad y limitaciones de hardware. Usamos ideas
        ingeniosas, propias o ajenas, que sean viables, es decir, que nos
        permitan obtener resultados adecuados aplicándolas con el estado de
        avance tecnológico que disponemos. Es un trabajo creativo y pragmático y
        evoluciona constantemente de la mano de la evolución tecnológica en
        Hardware y Software.
      </p>

      <h4 className="mt-4">
        <strong>El Modelo de Von Neumann y la Memoria Interna</strong>
      </h4>
      <p className="mt-2">
        Arquitectura de una Computadora: es el modelo que su diseño sigue con
        respecto a sus partes o subsistemas y la forma en que se
        interrelacionan. La Arquitectura prevalente hoy en día es Von Neumann.
        Tu computadora, celular, tablet, laptop, servidor de aplicaciones de tu
        compañía telefónica, y la inmensa mayoría, son Von Neumann.
      </p>
      <p className="mt-2">
        Un modelo de arquitectura Von Neumann consta de tres componentes o
        subsistemas a través de los cuales fluye la información de una manera
        determinada. En una Arquitectura Von Neumann, se tienen tres partes:
      </p>

      <ol className="list-decimal list-inside mt-2">
        <li>
          La Información necesariamente ingresa a través del Subsistema de
          Entrada - Salida (E/S). La entrada sería nuestro mouse o teclado y la
          salida, nuestra pantalla.
        </li>
        <li>
          Todo dato que se necesite para el procesamiento debe alojarse en
          Memoria Interna (MI), incluyendo los programas y los datos temporales
          que se generen.
        </li>
        <li>
          La Unidad Central de Proceso (UCP o CPU -Central Processing Unit-) es
          quien realiza todas las transformaciones de datos, es decir, el
          proceso en sí. Los resultados se muestran a los usuarios a través del
          módulo E/S, pero éste los obtiene desde la MI, por ello, los
          resultados que genera UCP son guardados en MI.
        </li>
      </ol>
      <p className="mt-2">
        Seguro que hay diferencias de componentes entre distintos equipos.
        Diferencias de procesador, diferencias en el ancho de buses, diferencias
        en la cantidad y calidad de componentes de memoria, etc. Pero todas
        están diseñadas, y funcionan de acuerdo al modelo de arquitectura que
        acabamos de describir.
      </p>
      <p className="mt-2">
        Una consecuencia directa del empleo de esta arquitectura es que una
        instrucción debe estar cargada en MI para ser ejecutada. Y como no
        resulta cómodo escribir, uno por uno, los comandos o sentencias, antes
        de ser ejecutados, en la programación moderna se trabaja con el concepto
        de Programa Almacenado El Modelo de Funcionamiento de Programa
        Almacenado implica que para poder ser ejecutado un programa, debe ser
        cargado previamente en la memoria interna (MI).:
      </p>

      <h4 className="mt-4">
        <strong>El sistema operativo</strong>
      </h4>
      <p className="mt-2">
        El sistema operativo (SO) es el programa encargado de administrar el
        equipo y sus recursos, que son constantemente disputados entre las
        solicitudes de todos los diferentes procesos o programas ejecutándose al
        mismo tiempo. Las computadoras modernas delegan esta gestión en el
        sistema operativo, siendo éste el encargado de administrar el equipo.
      </p>
      <p className="mt-2">
        ¿Una computadora puede funcionar sin el SO? ¡Claro! Pero ninguna
        computadora moderna lo intenta, no da buen resultado. Por ello, aunque
        no hace a la esencia del concepto de computadora, muchas personas toman
        como indicador de que un dispositivo está en esa categoría si trabaja
        con un SO. Algunos SO populares hoy en día son: Windows, Linux, IOS,
        Android.
      </p>

      <h4 className="mt-4">
        <strong>Programa</strong>
      </h4>
      <p className="mt-2">
        Un Programa de Computadora es un Algoritmo escrito en un Lenguaje de
        Programación.
      </p>
      <p className="mt-2">
        resulta también interesante una definición matemática de este concepto.
        Podemos decir que la Ecuación General de la Programación es la
        siguiente:
      </p>
      <p className="mt-2">
        <em>Programa = Algoritmo + Datos</em>
      </p>
      <p className="mt-2">
        Un programa (P) es la suma de algoritmo (A) y datos (D). Lo interesante
        de esta formulación es que podemos concluir rápida y genéricamente
        varias cosas, independientemente del programa del que se trate:
      </p>
      <ul className="list-disc list-inside mt-2">
        <li>
          Para escribir un programa es necesario escribir un algoritmo y diseñar
          una correcta organización de sus datos. Los dos términos de la
          ecuación son importantes, y como vemos, ninguno tiene una ponderación
          mayor en ella.
        </li>
        <li>
          Para mantener la misma calidad de P , si la calidad de D aumenta, A
          puede ser más simple. O, si mejoro A y D, forzosamente aumenta la
          calidad de P . Este concepto refleja mejor la idea de la programación
          moderna.
        </li>
      </ul>
      <p className="mt-2">
        Por lo tanto, concluimos que: Un buen programador no sólo mira el
        algoritmo, también debe ser muy inteligente en la selección del modelo y
        las herramientas para organizar los datos. Por ello, en este curso
        comenzaremos aprendiendo a manejar las herramientas algorítmicas
        importantes, para pasar luego a hacer mayor foco en las herramientas de
        organización de datos.
      </p>

      <h4 className="mt-4">
        <strong>Dato</strong>
      </h4>
      <p className="mt-2">
        En el mundo de TI (tecnologías de la información), un dato es una
        representación simbólica ya sea numérica o alfabética, cuyo valor está
        listo para ser procesado por un ordenador y mostrarlo a un usuario en
        modo de información
      </p>
      <p className="mt-2">
        Seleccionamos esta definición porque incorpora el término información.
        En general, en software, diferenciamos dato de información considerando
        que información es asignarle un significado al dato. La diferencia no es
        trivial, pero es verdad que se desdibuja si usamos distintos niveles de
        abstracción. Por ello no somos muy ortodoxos en el empleo de estos
        términos, y solemos usarlos indistintamente.
      </p>

      <h4 className="mt-4">
        <strong>Algoritmo</strong>
      </h4>
      <p className="mt-2">
        Un algoritmo es una serie finita de pasos precisos para alcanzar un
        objetivo.
      </p>
      <p className="mt-2">
        Entendemos serie, como concepto matemático: conjunto ordenado. Un
        algoritmo debe constar de una cantidad finita de pasos, de lo contrario
        sería imposible alcanzar el objetivo. Recordemos que siempre el fin de
        un algoritmo es un objetivo bien específico.
      </p>
      <p className="mt-2">
        En términos generales, se puede decir que se elabora un algoritmo para
        solucionar un problema. Los pasos deben ser absolutamente precisos y
        claros para quién debe llevar a cabo el algoritmo. Es decir, el grado de
        precisión que se requiere depende de para quién está dirigido.
      </p>
      <p className="mt-2">
        Un ejemplo típico de algoritmo es una receta de cocina. Una serie finita
        de pasos precisos para obtener un plato determinado. Los pasos importan,
        el orden importa (si queremos hornear un bizcochuelo, primero se
        enmanteca y enharina un molde, se vierte la preparación y se envía al
        horno, cuando está cocido se desmolda. No da lo mismo que verter el
        contenido, enviar al horno, desmoldar y luego enharinar primero y
        enmantecar después). Como dijimos, el grado de precisión también cuenta,
        y depende de quién deba ejecutar el algoritmo.
      </p>
      <p className="mt-2">
        Ahora… ¿De qué manera debe ser escrito el algoritmo para que lo
        comprenda la computadora? Para responder esto es necesario precisar qué
        entiende una computadora. Hoy una computadora identifica y discierne
        sólo dos eventos: Presencia de Tensión O Ausencia de Tensión. Estos
        estados son: disjuntos y complementarios. Esta es una descripción
        absolutamente completa y concreta del mundo físico (hardware) actual de
        la computación. Hoy los fabricantes de procesadores ya los diseñan con
        un conjunto de instrucciones muy básicas que pueden entender y ejecutar.
      </p>
      <p className="mt-2">
        Los dos únicos eventos que puede diferenciar una computadora (tensión y
        no tensión) son el motivo por el cual toda la realidad digital se modela
        empleando un sistema matemático binario (de base dos). La unidad mínima
        de medida de la información es un bit, corresponde a un dígito binario
        (0 o 1). Y claro, tantos 0s y 1s es mucho. Así que se agrupan (como
        decenas, centenas, etc., en el sistema decimal, pero en potencias de 2).
        Byte es 8 bits, 1 Kbyte es 1024 bytes, 1 MegaByte es 1024 Kbytes.
      </p>
      <p className="mt-2">
        Esto es sólo una forma compleja de decir que la computadora almacena y
        procesa información en forma de unos y ceros, que manejan distintas
        unidades al agruparse cada cierta cantidad. Y cualquier algoritmo o
        instrucción que se le dé a la computadora debe estar codificado de
        manera tal que se pueda representar en términos de estos dos estados:
        uno y cero, o tensión y no tensión.
      </p>
      <p className="mt-2">
        Si los programas son desarrollados por humanos (algunos son
        desarrollados por otros programas) y ejecutados por una computadora,
        tenemos que resolver la comunicación entre ellos (humanos y
        computadoras) para lograr que finalmente el algoritmo escrito por el
        programador sea entendido y aplicado por la máquina. No queda otra que
        utilizar un lenguaje que permita lograr una comunicación efectiva.
      </p>

      <h4 className="mt-4">
        <strong>Lenguaje de programación</strong>
      </h4>
      <p className="mt-2">
        ¿Qué es un lenguaje? Un lenguaje es un protocolo de comunicación.
      </p>
      <p className="mt-2">
        ¿Y qué es un protocolo?: Un protocolo es un conjunto de normas
        consensuadas.
      </p>
      <p className="mt-2">
        Así que, si logramos que un Lenguaje que pueda ser comprendido, tanto
        por el humano, como por la máquina, obtendremos lo que buscamos: una
        comunicación efectiva.
      </p>
      <p className="mt-2">
        Al principio, el lenguaje elegido era el que la máquina conocía, en el
        mejor de los casos, todo se expresaba con una colección de órdenes
        (primitivas) conocidas por el procesador y que llamamos Lenguaje
        Assembler. Pero eso se hacía difícil. Había que intentar salvar la
        diferencia entre las dos puntas de la comunicación en un punto medio,
        idealmente más cerca del programador. Se hizo evidente la necesidad de
        emplear otra clase de lenguaje.
      </p>
      <p className="mt-2">
        Un Lenguaje de Programación está dentro del grupo de los Lenguajes
        Formales. Estos son lenguajes que tienen un conjunto acotado y definido
        de elementos válidos (tokens o palabras) y reglas de construcción
        específicas de sentencias u oraciones válidas (reglas de sintaxis).
        Ejemplos de esta clase de lenguajes son los idiomas o Lenguas Vivas, el
        Lenguaje Matemático, el de Partituras Musicales, etc. Un lenguaje no
        formal sería aquel que tiene una fuerte polisemia, es decir que sus
        elementos pueden tener múltiples significados (como los cuadros, las
        películas, las composiciones musicales o los emojis; son todos de
        interpretación abierta).
      </p>
      <p className="mt-2">
        Pero no sólo alcanza con tener un lenguaje, porque si escribo un
        programa con cualquier tipo de lenguaje formal la computadora podría de
        todas formas no entender nada, no reconocer ninguna orden o primitiva
        (lo mismo que si una persona me pide un vaso de agua en chino; es un
        lenguaje pero yo quizás no puedo traducirlo sin las herramientas
        adecuadas de traducción).
      </p>
      <p className="mt-2">
        Será necesario traducirle a la computadora esas órdenes en código
        máquina (assembler). Un Lenguaje diseñado con todas las condiciones que
        hemos definido (formal, sin ambigüedades, acotado) facilita la
        traducción automática empleando programas traductores.
      </p>
      <p className="mt-2">
        Usar un Lenguaje de Programación, en lugar de expresarnos con lenguaje
        coloquial (un lenguaje informal, familiar, con el que nos comunicaríamos
        con nuestros amigos y amigas, por ejemplo), hará nuestro trabajo más
        complicado, ya que tiene reglas estrictas que respetar y no admite
        ninguna clase de errores o sobreentendidos.
      </p>

      <h4 className="mt-4">
        <strong>Traductores</strong>
      </h4>
      <p className="mt-2">
        Un lenguaje de programación con las características que definimos
        previamente (formal, sin ambigüedades, acotado), se identifica como un
        Lenguaje de Alto Nivel. Un lenguaje como assembler, más cercano al
        código máquina, se identifica como Lenguaje de Bajo Nivel.
      </p>
      <p className="mt-2">
        La traducción de un programa escrito en un lenguaje de alto nivel a su
        versión en assembler, es realizada por otro lenguaje especializado.
        Existen dos tipos de programas traductores: Intérpretes o Compiladores.
      </p>
      <p className="mt-2">
        Con la técnica de compilación, se lee y posteriormente traduce
        completamente un programa y, sólo entonces, puede ser ejecutado. Un
        traductor intérprete traduce sentencia a sentencia, a medida que se
        solicita su ejecución. En este curso emplearemos un lenguaje de
        programación (Python) que emplea técnica de traducción por intérprete.
        Los programas escritos en lenguaje de alto nivel se denominan programas
        fuente porque desde allí parten los traductores para generar una versión
        ejecutable.
      </p>
      <p className="mt-2">
        Un programa fuente es un archivo de instrucciones. Esas instrucciones,
        aunque respetan la sintaxis del lenguaje de programación en que fue
        escrito, no dejan de ser texto sencillo, sin controles de formateo o
        alguna otra cosa especial. Por eso podemos editar un programa fuente con
        cualquier editor, por muy básico que sea. Una vez escrito y guardado,
        levantamos el programa fuente desde un programa intérprete para que
        gestione la traducción y ejecución del mismo.
      </p>
      <p className="mt-2">
        Para mayor comodidad del programador, así como tenemos aplicaciones para
        editar documentos de texto que nos permiten hacer algunos trabajos con
        imágenes, tablas de datos, etc., podemos trabajar durante todo el ciclo
        de vida de un programa (escribimos, probamos, corregimos, volvemos a
        probar, y así hasta que la versión nos conforme y podamos liberarla) con
        herramientas integradas en una única app que cubre todas las necesidades
        de trabajo que puedan surgir. Abrimos esa herramienta y desde allí
        cubrimos todos los momentos y necesidades de la actividad de
        programación. Las aplicaciones que permiten hacer esto se denominan
        Ambientes Centrados en Lenguajes o Entornos de Desarrollo. Para
        desarrollar la práctica de este curso existen muchos ambientes
        disponibles, todos de acceso gratuito, y podrás elegir el que más se
        ajuste a tu gusto y comodidad.
      </p>

      <h4 className="mt-4">
        <strong>Python</strong>
      </h4>
      <p className="mt-2">
        En este curso emplearemos como herramienta de programación el Lenguaje
        Python. Un lenguaje de alto nivel, interpretable, multi paradigma, multi
        plataforma. Es fácil explicar por qué es el elegido. Tanto como para el
        DT de la selección argentina argumentar por qué convoca a Messi. En la
        actualidad es uno de los lenguajes más estudiados y su uso para la
        construcción de aplicaciones variadas sigue creciendo.
      </p>
      <p className="mt-2">
        Decir que es multi paradigma es equivalente a decir que se pueden
        construir programas con distintos enfoques o modelos de resolución de
        problemas usando el mismo lenguaje. Y claro, ya que estamos, también
        podemos mezclar paradigmas en un mismo programa.{" "}
      </p>
      <p className="mt-2">
        También es multiplataforma, es decir que un programa en Python puede
        ejecutarse en distintos SO. Esto es apenas un poco más frecuente que lo
        anterior, sobre todo si el lenguaje es interpretable (no compilable).
      </p>
      <p className="mt-2">
        Es abierto, es decir que podemos ver el código de las herramientas que
        provee; como consecuencia directa, es gratis. Además de una Organización
        (Python Software Foundation) que monitorea su evolución y consistencia,
        existe una vasta comunidad de usuarios. Ellos colaboran en la resolución
        de problemas, en el apoyo al aprendizaje y la extensión y mejora del
        mismo, sobre todo con la provisión de librerías o módulos, que es la
        manera más simple de extender un paquete de herramientas. En la
        actualidad (diciembre 2022) la cantidad de bibliotecas disponibles
        superan largamente las 7000.
      </p>
      <p className="mt-2">
        Permite el desarrollo rápido de aplicaciones (RAD) y esto es invaluable
        para iniciarnos en programación. No necesitamos escribir cosas extras y
        de difícil comprensión para confeccionar un programa simple. Podemos ir
        directo al grano.
      </p>
      <p className="mt-2">
        Tiene una excelente administración de memoria, lo que lo convierte en
        competidor seguro en aplicaciones que manipulan grandes volúmenes de
        datos (como en analítica de datos, inteligencia artificial, etc.).
      </p>
      <p className="mt-2">
        Y lo mejor de todo: Es un lenguaje diseñado por programadores que
        piensan en la salud de programadores. Saben qué necesitamos, qué nos
        complica la vida innecesariamente. Intentan volver más fácil nuestro
        trabajo.
      </p>

      <h4 className="mt-4">
        <strong>Hola mundo</strong>
      </h4>
      <p className="mt-2">
        ¿Cómo escribimos un programa en Python que muestre por pantalla la frase
        Hola Mundo? (Tradicionalmente el primer programa que debe escribir todo
        programador). Pensemos, el programa debe mostrar algo, no necesita
        ninguna información de afuera, sabe exactamente lo que debe mostrar y es
        una información constante; por lo tanto, deberá usar la función print()
        para mostrar por pantalla.
      </p>
      <div class="code-box">
        <div class="code-header">Python</div>
        <pre>
          <code>
            <span className="function">print</span>(
            <span className="string">"Hola Mundo"</span>)
            <span className="comment"> # Hola Mundo</span>
          </code>
        </pre>
      </div>

      <p className="mt-2">
        Observemos que en el print() colocamos la frase dentro de los
        paréntesis. print() es una función y dentro de los paréntesis debemos
        colocar los parámetros de funcionamiento. En el caso de print(), qué
        queremos que muestre por pantalla.
      </p>
      <p className="mt-2">
        La frase Hola Mundo la escribimos entre comillas simples. Siempre que
        queramos que se muestre texto constante (como en este caso, un cartel de
        salida) debe avisársele a Python que es un texto encerrándolo entre
        comillas simples o dobles (una u otra, no mezcladas).
      </p>
      <p className="mt-2">
        Vamos a escribir un programa que muestre la edad de Juan, que es 30:
      </p>
      <div class="code-box">
        <div class="code-header">Python</div>
        <pre>
          <code>
            <span className="function">print</span>(
            <span className="string">"La edad de Juan es 30"</span>)
            <span className="comment"> # La edad de Juan es 30</span>
          </code>
        </pre>
      </div>

      <p className="mt-2">Otra forma de hacerlo es así</p>
      <div class="code-box">
        <div class="code-header">Python</div>
        <pre>
          <code>
            oracion = <span className="string">"La edad de Juan es 30"</span>
            <br />
            <span className="function">print</span>(oracion)
            <span className="comment"> # La edad de Juan es 30</span>
          </code>
        </pre>
      </div>

      {/* Practica */}
      <h3 className="text-2xl font-semibold text-[#1d2554] mt-6">Práctica</h3>
      <hr />
      <ul className="flex gap-2 flex-wrap">
        <Link
          to={`/juegos-estaticos-informacion-completa/ejercicio-1`}
          className="bg-[#1d2554] text-white px-4 py-2 rounded mt-4 hover:bg-[#374785] transition-colors"
        >
          Ejercicio 1
        </Link>
        <Link
          to={`/juegos-estaticos-informacion-completa/ejercicio-2`}
          className="bg-[#1d2554] text-white px-4 py-2 rounded mt-4 hover:bg-[#374785] transition-colors"
        >
          Ejercicio 2
        </Link>
        <Link
          to={`/juegos-estaticos-informacion-completa/ejercicio-3`}
          className="bg-[#1d2554] text-white px-4 py-2 rounded mt-4 hover:bg-[#374785] transition-colors"
        >
          Ejercicio 3
        </Link>
        <Link
          to={`/juegos-estaticos-informacion-completa/ejercicio-4`}
          className="bg-[#1d2554] text-white px-4 py-2 rounded mt-4 hover:bg-[#374785] transition-colors"
        >
          Ejercicio 4
        </Link>
        <Link
          to={`/juegos-estaticos-informacion-completa/ejercicio-5`}
          className="bg-[#1d2554] text-white px-4 py-2 rounded mt-4 hover:bg-[#374785] transition-colors"
        >
          Ejercicio 5
        </Link>
        <Link
          to={`/juegos-estaticos-informacion-completa/ejercicio-6`}
          className="bg-[#1d2554] text-white px-4 py-2 rounded mt-4 hover:bg-[#374785] transition-colors"
        >
          Ejercicio 6
        </Link>
        <Link
          to={`/juegos-estaticos-informacion-completa/ejercicio-7`}
          className="bg-[#1d2554] text-white px-4 py-2 rounded mt-4 hover:bg-[#374785] transition-colors"
        >
          Ejercicio 7
        </Link>
        <Link
          to={`/juegos-estaticos-informacion-completa/ejercicio-8`}
          className="bg-[#1d2554] text-white px-4 py-2 rounded mt-4 hover:bg-[#374785] transition-colors"
        >
          Ejercicio 8
        </Link>
        <Link
          to={`/juegos-estaticos-informacion-completa/ejercicio-9`}
          className="bg-[#1d2554] text-white px-4 py-2 rounded mt-4 hover:bg-[#374785] transition-colors"
        >
          Ejercicio 9
        </Link>
        <Link
          to={`/juegos-estaticos-informacion-completa/ejercicio-10`}
          className="bg-[#1d2554] text-white px-4 py-2 rounded mt-4 hover:bg-[#374785] transition-colors"
        >
          Ejercicio 10
        </Link>
        <Link
          to={`/juegos-estaticos-informacion-completa/ejercicio-11`}
          className="bg-[#1d2554] text-white px-4 py-2 rounded mt-4 hover:bg-[#374785] transition-colors"
        >
          Ejercicio 11
        </Link>
        <Link
          to={`/juegos-estaticos-informacion-completa/ejercicio-12`}
          className="bg-[#1d2554] text-white px-4 py-2 rounded mt-4 hover:bg-[#374785] transition-colors"
        >
          Ejercicio 12
        </Link>
        <Link
          to={`/juegos-estaticos-informacion-completa/ejercicio-13`}
          className="bg-[#1d2554] text-white px-4 py-2 rounded mt-4 hover:bg-[#374785] transition-colors"
        >
          Ejercicio 13
        </Link>
        <Link
          to={`/juegos-estaticos-informacion-completa/ejercicio-14`}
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

export default Unidad2;
