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

      <h4 className="mt-6">
        <strong>La computadora</strong>
      </h4>
      <p className="mt-2">
        Una computadora es un dispositivo capaz de procesar datos y producir
        resultados según las instrucciones que recibe de los programas que
        ejecuta. Los programas que puede correr dependen de la tecnología
        disponible y de la creatividad de quienes los desarrollan. Cualquier
        dispositivo, como un teléfono inteligente, puede considerarse una
        computadora si permite instalar y ejecutar nuevas aplicaciones.
      </p>

      <h4 className="mt-6">
        <strong>Software y Hardware</strong>
      </h4>
      <p className="mt-2">
        Las computadoras están formadas por dos componentes fundamentales e
        inseparables: el software y el hardware. El software representa la parte
        lógica y los programas que indican qué hacer, mientras que el hardware
        es el componente físico que ejecuta esas instrucciones. Aunque muchas
        ideas del software existen desde hace décadas, su aplicación práctica
        depende del avance del hardware. Por eso, el trabajo del programador es
        creativo y pragmático, y evoluciona constantemente junto con el
        desarrollo tecnológico.
      </p>

      <h4 className="mt-6">
        <strong>El Modelo de Von Neumann y la Memoria Interna</strong>
      </h4>
      <p className="mt-2">
        La arquitectura de una computadora es el modelo que define sus
        componentes y cómo se relacionan. La arquitectura predominante hoy es la
        de Von Neumann, utilizada por la mayoría de los dispositivos actuales.
      </p>
      <p className="mt-2">
        En una Arquitectura Von Neumann, se tienen tres partes:
      </p>

      <ol className="list-decimal list-inside mt-2 ml-6">
        <li className="mt-2">
          La Información necesariamente ingresa a través del Subsistema de
          Entrada - Salida (E/S). La entrada sería nuestro mouse o teclado y la
          salida, nuestra pantalla.
        </li>
        <li className="mt-2">
          Todo dato que se necesite para el procesamiento debe alojarse en
          Memoria Interna (MI), incluyendo los programas y los datos temporales
          que se generen.
        </li>
        <li className="mt-2">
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

      <h4 className="mt-6">
        <strong>El sistema operativo</strong>
      </h4>
      <p className="mt-2">
        El sistema operativo es el programa que administra la computadora y
        gestiona sus recursos, coordinando las solicitudes de los distintos
        programas que se ejecutan simultáneamente. Aunque una computadora puede
        funcionar sin un sistema operativo, en la práctica las computadoras
        modernas dependen de él para operar de forma eficiente. Por esta razón,
        muchas personas consideran que un dispositivo es una computadora si
        utiliza un sistema operativo, como Windows, Linux, iOS o Android.
      </p>

      <h4 className="mt-6">
        <strong>Programa</strong>
      </h4>
      <p className="mt-2">
        Un Programa de Computadora es un Algoritmo escrito en un Lenguaje de
        Programación. Resulta también interesante una definición matemática de
        este concepto. Podemos decir que la Ecuación General de la Programación
        es la siguiente:
      </p>
      <p className="mt-2 text-center">
        <em>Programa = Algoritmo + Datos</em>
      </p>
      <p className="mt-2">
        Esto implica que para crear un programa es tan importante diseñar
        correctamente el algoritmo como organizar adecuadamente los datos. La
        calidad del programa depende del equilibrio entre ambos: mejores datos
        pueden simplificar el algoritmo y mejorar ambos incrementa la calidad
        final.
      </p>

      <h4 className="mt-6">
        <strong>Dato</strong>
      </h4>
      <p className="mt-2">
        En tecnologías de la información, un dato es una representación
        simbólica, numérica o alfabética, preparada para ser procesada por una
        computadora y presentada como información. La información surge cuando
        al dato se le asigna un significado. Aunque la diferencia entre dato e
        información es conceptual y relevante, en la práctica del software suele
        difuminarse según el nivel de abstracción, por lo que ambos términos se
        usan a menudo de manera indistinta.
      </p>

      <h4 className="mt-6">
        <strong>Algoritmo</strong>
      </h4>
      <p className="mt-2">
        Un algoritmo es una serie ordenada y finita de pasos precisos cuyo
        objetivo es resolver un problema concreto. Cada paso debe ser claro y
        exacto, y su nivel de detalle depende de quién vaya a ejecutar el
        algoritmo. El orden de los pasos es fundamental, ya que alterarlo puede
        impedir alcanzar el resultado esperado. Un ejemplo cotidiano de
        algoritmo es una receta de cocina, donde tanto la secuencia como la
        precisión de las instrucciones son esenciales para lograr el objetivo.
      </p>
      <p className="mt-2">
        Una computadora solo puede interpretar dos estados físicos: presencia o
        ausencia de tensión, lo que da origen al sistema binario. Por esta
        razón, los algoritmos deben expresarse en instrucciones muy básicas que
        el procesador pueda entender y ejecutar. Toda la información digital se
        representa mediante bits, que son valores binarios 0 o 1, y estos se
        agrupan en unidades mayores para facilitar su manejo, como el byte (8
        bits), el kilobyte (1024 bytes) y el megabyte (1024 kilobytes).
      </p>
      <p className="mt-2">
        Las computadoras procesan y almacenan información únicamente en forma de
        unos y ceros, que representan los dos estados físicos posibles. Por
        ello, todo algoritmo o instrucción debe codificarse de manera que pueda
        expresarse en términos binarios. Como los programas son escritos por
        humanos pero ejecutados por computadoras, es necesario utilizar
        lenguajes que permitan comunicar eficazmente las ideas del programador
        en una forma comprensible para la máquina.
      </p>

      <h4 className="mt-6">
        <strong>Lenguaje de programación</strong>
      </h4>
      <p className="mt-2">
        Un lenguaje es un protocolo de comunicación, y un protocolo es un
        conjunto de normas acordadas. Para lograr una comunicación efectiva
        entre humanos y computadoras, se necesita un lenguaje que ambos puedan
        comprender. Inicialmente se utilizaba el lenguaje assembler, compuesto
        por instrucciones básicas entendidas directamente por el procesador,
        pero su complejidad para los humanos evidenció la necesidad de
        desarrollar lenguajes más cercanos al programador.
      </p>
      <p className="mt-2">
        Un lenguaje de programación pertenece a los lenguajes formales, que se
        caracterizan por tener un conjunto limitado de elementos válidos y
        reglas precisas para construir expresiones correctas. A diferencia de
        los lenguajes no formales, los formales evitan ambigüedades y múltiples
        interpretaciones. Sin embargo, no basta con que un lenguaje sea formal:
        para que una computadora entienda un programa, debe reconocer ese
        lenguaje y contar con los mecanismos necesarios para interpretarlo o
        traducirlo.
      </p>
      <p className="mt-2">
        Para que la computadora pueda ejecutar las órdenes, es necesario
        traducir los programas a código máquina o assembler mediante programas
        traductores. Los lenguajes de programación, al ser formales, precisos y
        sin ambigüedades, permiten esta traducción automática. Aunque su uso
        resulta más exigente que el lenguaje coloquial debido a sus reglas
        estrictas y a la ausencia de tolerancia a errores, esta precisión es
        indispensable para que la computadora comprenda y ejecute las
        instrucciones correctamente.
      </p>

      <h4 className="mt-6">
        <strong>Traductores</strong>
      </h4>
      <p className="mt-2">
        Los lenguajes de programación formales, precisos y acotados se denominan
        lenguajes de alto nivel, mientras que assembler es un lenguaje de bajo
        nivel por su cercanía al código máquina. Los programas escritos en
        lenguajes de alto nivel deben traducirse a assembler mediante programas
        traductores, que pueden ser compiladores o intérpretes. Los compiladores
        traducen el programa completo antes de ejecutarlo, mientras que los
        intérpretes traducen y ejecutan las instrucciones una a una. En este
        curso se utiliza Python, que emplea traducción por intérprete, y los
        programas escritos en alto nivel se denominan programas fuente.
      </p>
      <p className="mt-2">
        Un programa fuente es un archivo de texto que contiene instrucciones
        escritas según la sintaxis de un lenguaje de programación y puede
        editarse con cualquier editor básico. Para ejecutarlo, se utiliza un
        intérprete que se encarga de traducir y ejecutar dichas instrucciones.
        Para facilitar el trabajo del programador durante todo el ciclo de
        desarrollo, existen aplicaciones integradas llamadas entornos de
        desarrollo o ambientes centrados en lenguajes, que reúnen en una sola
        herramienta todas las funciones necesarias para escribir, probar,
        corregir y ejecutar programas, y suelen estar disponibles de forma
        gratuita.
      </p>

      <h4 className="mt-6">
        <strong>Python</strong>
      </h4>
      <p className="mt-2">
        En el curso se utiliza Python como lenguaje de programación por ser un
        lenguaje de alto nivel, interpretado, multiparadigma y multiplataforma.
        Su popularidad y uso continúan creciendo debido a su flexibilidad para
        resolver problemas con distintos enfoques, su capacidad de ejecutarse en
        diversos sistemas operativos y su facilidad de aprendizaje. Python es un
        lenguaje abierto y gratuito, respaldado por una organización y una
        amplia comunidad que aporta miles de bibliotecas. Permite el desarrollo
        rápido de aplicaciones, tiene una buena gestión de memoria y es
        especialmente adecuado para trabajar con grandes volúmenes de datos.
        Además, está diseñado para facilitar el trabajo y el bienestar de los
        programadores.
      </p>

      <h4 className="mt-6">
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
        Observemos que en el print(), el texto a mostrar se coloca como
        parámetro dentro de los paréntesis. Para que Python identifique una
        frase como texto constante, esta debe escribirse entre comillas simples
        o dobles, sin combinarlas.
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
          to={`/introduccion-algoritmia-programacion/ejercicio-1`}
          className="bg-[#1d2554] text-white px-4 py-2 rounded mt-4 hover:bg-[#374785] transition-colors"
        >
          Ejercicio 1
        </Link>
        <Link
          to={`/introduccion-algoritmia-programacion/ejercicio-2`}
          className="bg-[#1d2554] text-white px-4 py-2 rounded mt-4 hover:bg-[#374785] transition-colors"
        >
          Ejercicio 2
        </Link>
        <Link
          to={`/introduccion-algoritmia-programacion/ejercicio-3`}
          className="bg-[#1d2554] text-white px-4 py-2 rounded mt-4 hover:bg-[#374785] transition-colors"
        >
          Ejercicio 3
        </Link>
        <Link
          to={`/introduccion-algoritmia-programacion/ejercicio-4`}
          className="bg-[#1d2554] text-white px-4 py-2 rounded mt-4 hover:bg-[#374785] transition-colors"
        >
          Ejercicio 4
        </Link>
        <Link
          to={`/introduccion-algoritmia-programacion/ejercicio-5`}
          className="bg-[#1d2554] text-white px-4 py-2 rounded mt-4 hover:bg-[#374785] transition-colors"
        >
          Ejercicio 5
        </Link>
        <Link
          to={`/introduccion-algoritmia-programacion/ejercicio-6`}
          className="bg-[#1d2554] text-white px-4 py-2 rounded mt-4 hover:bg-[#374785] transition-colors"
        >
          Ejercicio 6
        </Link>
        <Link
          to={`/introduccion-algoritmia-programacion/ejercicio-7`}
          className="bg-[#1d2554] text-white px-4 py-2 rounded mt-4 hover:bg-[#374785] transition-colors"
        >
          Ejercicio 7
        </Link>
        <Link
          to={`/introduccion-algoritmia-programacion/ejercicio-8`}
          className="bg-[#1d2554] text-white px-4 py-2 rounded mt-4 hover:bg-[#374785] transition-colors"
        >
          Ejercicio 8
        </Link>
        <Link
          to={`/introduccion-algoritmia-programacion/ejercicio-9`}
          className="bg-[#1d2554] text-white px-4 py-2 rounded mt-4 hover:bg-[#374785] transition-colors"
        >
          Ejercicio 9
        </Link>
        <Link
          to={`/introduccion-algoritmia-programacion/ejercicio-10`}
          className="bg-[#1d2554] text-white px-4 py-2 rounded mt-4 hover:bg-[#374785] transition-colors"
        >
          Ejercicio 10
        </Link>
        <Link
          to={`/introduccion-algoritmia-programacion/ejercicio-11`}
          className="bg-[#1d2554] text-white px-4 py-2 rounded mt-4 hover:bg-[#374785] transition-colors"
        >
          Ejercicio 11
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
