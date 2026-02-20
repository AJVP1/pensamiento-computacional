// importamos Link para navegacion interna
import { Link, Outlet } from "react-router-dom";
import CodeBox from "../../components/CodeBox";

export const Unidad6 = () => {
  const ejercicios = Array.from({ length: 16 }, (_, i) => i + 1);

  return (
    <section className="bg-[#fafafa] max-w-270 mx-auto p-6">
      <h2 className="text-4xl font-bold text-center text-[#1d2554] mt-6">
        Entrada y salida de información
      </h2>
      <h3 className="text-2xl font-semibold text-[#1d2554] mt-6">
        <strong>Teoría</strong>
      </h3>
      <hr />
      <h4 className="mt-6 text-sm md:text-base lg:text-lg">
        <strong>1. Archivos</strong>
      </h4>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        Las estructuras de datos persistentes, conocidas como archivos, son
        aquellas que permanecen más allá de la ejecución del programa que las
        creó, almacenándose en dispositivos no volátiles. Permiten guardar
        información para reutilizarla posteriormente o compartirla entre
        usuarios, procesos y equipos.
      </p>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        Cuando se generan datos en un programa y se necesita acceder a ellos más
        adelante, deben almacenarse en archivos con nombre, extensión y
        organización interna adecuada. Todos los lenguajes de programación
        permiten trabajar con archivos mediante instrucciones específicas.
      </p>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        Existen muchos tipos de archivos, cada uno con características y formas
        de manejo particulares, que pueden requerir algoritmos especiales según
        su estructura, tipo de datos y tamaño. El apunte se enfoca en brindar
        pautas básicas para trabajar con archivos simples y sus operaciones
        esenciales.
      </p>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        En una arquitectura Von Neumann, los datos deben cargarse en Memoria
        Interna (MI) para poder procesarse. Por ello, no es posible trabajar
        directamente sobre un archivo almacenado en dispositivos externos:
        primero debe copiarse a la MI, y cualquier modificación debe volver a
        guardarse en el archivo.
      </p>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        Dado que los archivos suelen ser grandes, no se cargan completos en
        memoria, sino por partes. El Sistema Operativo gestiona este intercambio
        mediante buffers, áreas de memoria que permiten leer y escribir datos en
        bloques. En lugar de traer un único dato, se carga un bloque completo
        para optimizar el rendimiento.
      </p>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        Abrir un archivo implica que el SO cree un buffer y registre información
        como su nombre, ubicación y modo de uso. Un programa puede tener varios
        archivos abiertos al mismo tiempo, por lo que se les asigna un nombre
        interno o alias para diferenciarlos dentro del programa.
      </p>

      <h5 className="mt-6 text-sm md:text-base lg:text-lg">
        <em>1.1 Primitivas generales</em>
      </h5>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        En Python, los archivos se abren con la función open(), que solicita al
        Sistema Operativo crear el vínculo de trabajo y devuelve la dirección
        inicial del buffer asociado al archivo. Esa dirección debe guardarse en
        una variable, que funcionará como nombre interno o alias del archivo
        dentro del programa. Este alias apunta al inicio del buffer y es la
        única forma de referenciar al archivo una vez que ha sido abierto.
      </p>
      <CodeBox title="Python">
        archivo = <span className="function">open</span>("nombre.extension",
        "modo")
      </CodeBox>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        Debe indicarse el nombre y extensión con el que fue guardado; así como
        localización completa, o relativa en los directorios (el inefable path).
        El modo se puede aclarar, pero tiene un valor por default de lectura.
        Por ejemplo:
      </p>
      <CodeBox title="Python">
        archivo = <span className="function">open</span>("texto.txt", "r")
      </CodeBox>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        Al finalizar el uso de un archivo, es fundamental cerrarlo para liberar
        el espacio de buffer y asegurar que se completen las operaciones de
        escritura pendientes. Debido al trabajo por bloques, el Sistema
        Operativo no graba inmediatamente cada dato modificado, sino que acumula
        varias escrituras antes de realizarlas. La operación de cierre fuerza la
        grabación de todo lo pendiente. En Python, el cierre se realiza mediante
        el método close().
      </p>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        Los modos (para qué será empleado el archivo dentro del programa) pueden
        ser los siguientes (debemos emplear el símbolo para especificar la
        acción):
      </p>
      <ul className="list-disc list-inside mt-2 text-sm md:text-base lg:text-lg">
        <li>
          r (lectura):Si no aclaramos nada, el modo de apertura es r, pero
          también se puede aclarar.
        </li>
        <li>
          w (escritura):Si no existe el archivo, se crea uno nuevo. Si ya
          existe, se sobreescribe.
        </li>
        <li>
          a (agregar):Si no existe el archivo, se crea uno nuevo. Si ya existe,
          se agrega al final del archivo.
        </li>
      </ul>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        Otra forma de abrir archivo sin la necesidad de usar close es usando el
        with open as:
      </p>
      <CodeBox title="Python">
        with <span className="function">open</span>("texto.txt", "r")
        <span className="keyword"> as</span> archivo: <br />
        &nbsp;&nbsp;&nbsp;&nbsp;lines = archivo.readlines() <br />
        &nbsp;&nbsp;&nbsp;&nbsp;print(lines)
        <br />
      </CodeBox>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        Donde todo el código dentro del bloque with va a mantener el archivo
        abierto. Saliendo del mismo, cualquier intento de acceder al archivo va
        a devolver un error.
      </p>

      <h5 className="mt-6 text-sm md:text-base lg:text-lg">
        <em>1.2 Tipos de archivos</em>
      </h5>
      <ul className="list-disc list-inside mt-2 text-sm md:text-base lg:text-lg">
        <li>
          Archivos de texto (txt): Contienen datos en formato legible por
          humanos, organizados en líneas de texto. Se pueden abrir con editores
          de texto y procesar con funciones de lectura y escritura de texto.
        </li>
        <li>
          Archivos separados por comas (csv): Son archivos de texto que
          almacenan datos tabulares, donde cada línea representa un registro y
          los campos están separados por comas. Se utilizan comúnmente para
          intercambiar datos entre aplicaciones.
        </li>
      </ul>

      <h5 className="mt-6 text-sm md:text-base lg:text-lg">
        <em>1.3 Métodos de lectura</em>
      </h5>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        Python ofrece varios métodos para leer el contenido de un archivo. Cada
        uno es útil según la necesidad: leer todo el archivo de una vez, leer
        línea por línea, o leer una cantidad específica de caracteres.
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
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="border border-gray-300 px-4 py-2">
              <code>read()</code>
            </td>
            <td className="border border-gray-300 px-4 py-2">
              Lee todo el contenido del archivo y lo devuelve como un string.
            </td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">
              <code>read(n)</code>
            </td>
            <td className="border border-gray-300 px-4 py-2">
              Lee los primeros n caracteres del archivo.
            </td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">
              <code>readline()</code>
            </td>
            <td className="border border-gray-300 px-4 py-2">
              Lee una línea completa del archivo (incluyendo el salto de línea).
            </td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">
              <code>readlines()</code>
            </td>
            <td className="border border-gray-300 px-4 py-2">
              Lee todas las líneas y las devuelve como una lista de strings.
            </td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">
              <code>for line in archivo:</code>
            </td>
            <td className="border border-gray-300 px-4 py-2">
              Itera sobre el archivo línea por línea (más eficiente para
              archivos grandes).
            </td>
          </tr>
        </tbody>
      </table>

      <p className="mt-2 text-sm md:text-base lg:text-lg">
        <strong>Ejemplo con read():</strong> Leer todo el contenido del archivo
      </p>
      <CodeBox title="Python">
        <span className="keyword">with</span>{" "}
        <span className="function">open</span>(
        <span className="string">"archivo.txt"</span>,{" "}
        <span className="string">"r"</span>)<span className="keyword"> as</span>{" "}
        archivo:
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;contenido = archivo.
        <span className="function">read</span>()
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;<span className="function">print</span>
        (contenido)
      </CodeBox>

      <p className="mt-2 text-sm md:text-base lg:text-lg">
        <strong>Ejemplo con readline():</strong> Leer línea por línea
      </p>
      <CodeBox title="Python">
        <span className="keyword">with</span>{" "}
        <span className="function">open</span>(
        <span className="string">"archivo.txt"</span>,{" "}
        <span className="string">"r"</span>)<span className="keyword"> as</span>{" "}
        archivo:
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;linea1 = archivo.
        <span className="function">readline</span>()
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;linea2 = archivo.
        <span className="function">readline</span>()
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;<span className="function">print</span>(linea1)
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;<span className="function">print</span>(linea2)
      </CodeBox>

      <p className="mt-2 text-sm md:text-base lg:text-lg">
        <strong>Ejemplo con readlines():</strong> Leer todas las líneas como
        lista
      </p>
      <CodeBox title="Python">
        <span className="keyword">with</span>{" "}
        <span className="function">open</span>(
        <span className="string">"archivo.txt"</span>,{" "}
        <span className="string">"r"</span>)<span className="keyword"> as</span>{" "}
        archivo:
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;lineas = archivo.
        <span className="function">readlines</span>()
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;<span className="keyword">for</span> linea{" "}
        <span className="keyword">in</span> lineas:
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
        <span className="function">print</span>(linea.
        <span className="function">strip</span>())
        <span className="comment"> # strip() quita saltos de línea</span>
      </CodeBox>

      <p className="mt-2 text-sm md:text-base lg:text-lg">
        <strong>Ejemplo con iteración directa:</strong> Forma más eficiente para
        archivos grandes
      </p>
      <CodeBox title="Python">
        <span className="keyword">with</span>{" "}
        <span className="function">open</span>(
        <span className="string">"archivo.txt"</span>,{" "}
        <span className="string">"r"</span>)<span className="keyword"> as</span>{" "}
        archivo:
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;<span className="keyword">for</span> linea{" "}
        <span className="keyword">in</span> archivo:
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
        <span className="function">print</span>(linea.
        <span className="function">strip</span>())
      </CodeBox>

      <h5 className="mt-6 text-sm md:text-base lg:text-lg">
        <em>1.4 Métodos de escritura</em>
      </h5>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        Para escribir información en un archivo, Python proporciona métodos que
        permiten guardar texto y datos de forma persistente. Es importante
        recordar que el modo de apertura determina si se sobrescribe el archivo
        (modo "w") o se agrega al final (modo "a").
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
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="border border-gray-300 px-4 py-2">
              <code>write(texto)</code>
            </td>
            <td className="border border-gray-300 px-4 py-2">
              Escribe el string dado en el archivo. No agrega saltos de línea
              automáticamente.
            </td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">
              <code>writelines(lista)</code>
            </td>
            <td className="border border-gray-300 px-4 py-2">
              Escribe una lista de strings en el archivo. No agrega saltos de
              línea automáticamente.
            </td>
          </tr>
        </tbody>
      </table>

      <p className="mt-2 text-sm md:text-base lg:text-lg">
        <strong>Ejemplo con write() en modo "w":</strong> Crear un archivo nuevo
        o sobrescribir uno existente
      </p>
      <CodeBox title="Python">
        <span className="keyword">with</span>{" "}
        <span className="function">open</span>(
        <span className="string">"salida.txt"</span>,{" "}
        <span className="string">"w"</span>)<span className="keyword"> as</span>{" "}
        archivo:
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;archivo.<span className="function">write</span>(
        <span className="string">"Primera línea\n"</span>)<br />
        &nbsp;&nbsp;&nbsp;&nbsp;archivo.<span className="function">write</span>(
        <span className="string">"Segunda línea\n"</span>)<br />
        &nbsp;&nbsp;&nbsp;&nbsp;archivo.<span className="function">write</span>(
        <span className="string">"Tercera línea\n"</span>)
      </CodeBox>

      <p className="mt-2 text-sm md:text-base lg:text-lg">
        <strong>Ejemplo con write() en modo "a":</strong> Agregar contenido al
        final de un archivo existente
      </p>
      <CodeBox title="Python">
        <span className="keyword">with</span>{" "}
        <span className="function">open</span>(
        <span className="string">"salida.txt"</span>,{" "}
        <span className="string">"a"</span>)<span className="keyword"> as</span>{" "}
        archivo:
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;archivo.<span className="function">write</span>(
        <span className="string">"Esta línea se agrega al final\n"</span>)
      </CodeBox>

      <p className="mt-2 text-sm md:text-base lg:text-lg">
        <strong>Ejemplo con writelines():</strong> Escribir múltiples líneas
        desde una lista
      </p>
      <CodeBox title="Python">
        lineas = [<span className="string">"Línea 1\n"</span>,{" "}
        <span className="string">"Línea 2\n"</span>,{" "}
        <span className="string">"Línea 3\n"</span>]
        <br />
        <span className="keyword">with</span>{" "}
        <span className="function">open</span>(
        <span className="string">"salida.txt"</span>,{" "}
        <span className="string">"w"</span>)<span className="keyword"> as</span>{" "}
        archivo:
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;archivo.
        <span className="function">writelines</span>(lineas)
      </CodeBox>

      <h5 className="mt-6 text-sm md:text-base lg:text-lg">
        <em>1.5 Ejemplos prácticos completos</em>
      </h5>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        A continuación se presentan ejemplos que combinan diferentes operaciones
        de lectura y escritura para resolver problemas comunes.
      </p>

      <p className="mt-4 text-sm md:text-base lg:text-lg">
        <strong>Ejemplo 1:</strong> Leer un archivo y contar las palabras
      </p>
      <CodeBox title="Python">
        <span className="keyword">with</span>{" "}
        <span className="function">open</span>(
        <span className="string">"documento.txt"</span>,{" "}
        <span className="string">"r"</span>)<span className="keyword"> as</span>{" "}
        archivo:
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;contenido = archivo.
        <span className="function">read</span>()
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;palabras = contenido.
        <span className="function">split</span>()
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;<span className="function">print</span>(
        <span className="string">
          f"El archivo tiene &#123;len(palabras)&#125; palabras"
        </span>
        )
      </CodeBox>

      <p className="mt-4 text-sm md:text-base lg:text-lg">
        <strong>Ejemplo 2:</strong> Leer un archivo, procesar cada línea y
        escribir el resultado en otro archivo
      </p>
      <CodeBox title="Python">
        <span className="keyword">with</span>{" "}
        <span className="function">open</span>(
        <span className="string">"nombres.txt"</span>,{" "}
        <span className="string">"r"</span>)<span className="keyword"> as</span>{" "}
        entrada:
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;<span className="keyword">with</span>{" "}
        <span className="function">open</span>(
        <span className="string">"nombres_mayusculas.txt"</span>,{" "}
        <span className="string">"w"</span>)<span className="keyword"> as</span>{" "}
        salida:
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
        <span className="keyword">for</span> linea{" "}
        <span className="keyword">in</span> entrada:
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;nombre_mayus
        = linea.<span className="function">strip</span>().
        <span className="function">upper</span>()
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;salida.
        <span className="function">write</span>(nombre_mayus +{" "}
        <span className="string">"\n"</span>)
      </CodeBox>

      <p className="mt-4 text-sm md:text-base lg:text-lg">
        <strong>Ejemplo 3:</strong> Filtrar líneas de un archivo y guardar solo
        las que cumplan una condición
      </p>
      <CodeBox title="Python">
        <span className="keyword">with</span>{" "}
        <span className="function">open</span>(
        <span className="string">"numeros.txt"</span>,{" "}
        <span className="string">"r"</span>)<span className="keyword"> as</span>{" "}
        entrada:
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;<span className="keyword">with</span>{" "}
        <span className="function">open</span>(
        <span className="string">"numeros_pares.txt"</span>,{" "}
        <span className="string">"w"</span>)<span className="keyword"> as</span>{" "}
        salida:
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
        <span className="keyword">for</span> linea{" "}
        <span className="keyword">in</span> entrada:
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;numero
        = <span className="function">int</span>(linea.
        <span className="function">strip</span>())
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
        <span className="keyword">if</span> numero %{" "}
        <span className="number">2</span> == <span className="number">0</span>:
        <span className="comment"> # Si es par</span>
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;salida.
        <span className="function">write</span>(
        <span className="function">str</span>(numero) +{" "}
        <span className="string">"\n"</span>)
      </CodeBox>

      <p className="mt-4 text-sm md:text-base lg:text-lg">
        <strong>Ejemplo 4:</strong> Agregar información a un archivo de log
        (registro)
      </p>
      <CodeBox title="Python">
        <span className="keyword">from</span> datetime{" "}
        <span className="keyword">import</span> datetime
        <br />
        <br />
        <span className="keyword">def</span>{" "}
        <span className="function">registrar_evento</span>(mensaje):
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;timestamp = datetime.
        <span className="function">now</span>().
        <span className="function">strftime</span>(
        <span className="string">"%Y-%m-%d %H:%M:%S"</span>)<br />
        &nbsp;&nbsp;&nbsp;&nbsp;<span className="keyword">with</span>{" "}
        <span className="function">open</span>(
        <span className="string">"eventos.log"</span>,{" "}
        <span className="string">"a"</span>)<span className="keyword"> as</span>{" "}
        log:
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;log.
        <span className="function">write</span>(
        <span className="string">
          f"[&#123;timestamp&#125;] &#123;mensaje&#125;\n"
        </span>
        )
        <br />
        <br />
        <span className="comment">
          # Uso: agregar eventos al archivo de log
        </span>
        <br />
        <span className="function">registrar_evento</span>(
        <span className="string">"Usuario inició sesión"</span>)<br />
        <span className="function">registrar_evento</span>(
        <span className="string">"Archivo procesado correctamente"</span>)
      </CodeBox>

      <h4 className="mt-6 text-sm md:text-base lg:text-lg">
        <strong>2. Manejo de errores</strong>
      </h4>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        En el trabajo con datos los errores son inevitables y su depuración
        forma parte natural del desarrollo de software. En áreas como Analítica
        de Datos, mejorar la calidad de la información —incluida la eliminación
        de errores— puede consumir hasta un tercio del tiempo de un proyecto.
        Además, cuanto más tarde se detecta un error, mayor es el costo de
        corregirlo.
      </p>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        En los sistemas, el ingreso de datos es uno de los puntos donde más
        errores se producen, pero también el lugar más económico para
        detectarlos y solucionarlos. Para disminuir la tasa de errores se puede
        simplificar el formato de los datos, adaptarlos a sistemas de lectura
        automática y validar los ingresos.
      </p>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        La validación de ingreso es el proceso de verificar y eventualmente
        rechazar datos para detectar posibles errores. Debe asumirse siempre que
        el usuario puede equivocarse. No todos los errores pueden identificarse
        ni siempre conviene validarlos; se recomienda validar cuando sea posible
        y cuando la relación costo-beneficio lo justifique, especialmente en
        datos que pertenecen a subconjuntos finitos y verificables, como edades,
        fechas o ciertos valores numéricos. En cambio, no siempre es posible
        comprobar la veracidad de datos como nombres o la exactitud real de una
        edad dentro de un rango válido.
      </p>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        Ante un ingreso erróneo pueden considerarse distintas acciones, pero la
        práctica más adecuada es solicitar el reingreso del dato, siendo
        tolerantes y ofreciendo nuevas oportunidades sin permitir que el
        programa avance hasta recibir un valor válido.
      </p>

      <h5 className="mt-6 text-sm md:text-base lg:text-lg">
        <em>2.1 Manejo de excepciones</em>
      </h5>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        Una excepción es un evento que ocurre durante la ejecución de un
        programa e interrumpe su flujo normal. Es un objeto de Python que
        representa un error y contiene información sobre él.
      </p>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        Cuando se produce una excepción, el mensaje indica la posición donde
        ocurrió el error (por ejemplo, celda y línea), el tipo de error o nombre
        de la excepción (como NameError) y una breve descripción del problema.
        Un caso típico es definir una variable como “names” y luego llamarla
        “name”, lo que genera un NameError porque ese identificador no está
        definido.
      </p>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        Python incluye múltiples excepciones predefinidas y también permite
        crear excepciones personalizadas según las necesidades del programa.
      </p>

      <table className="w-9/10 mx-auto border-collapse border border-gray-300 mt-4 mb-6 rounded-2xl overflow-hidden shadow-md">
        <thead>
          <tr className="bg-gray-200">
            <th className="border border-gray-300 px-4 py-2 text-left">
              Excepción
            </th>
            <th className="border border-gray-300 px-4 py-2 text-left">
              Causa del error
            </th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="border border-gray-300 px-4 py-2">
              <code>SyntaxError</code>
            </td>
            <td className="border border-gray-300 px-4 py-2">
              Error de sintaxis: el código no respeta las reglas del lenguaje.
            </td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">
              <code>NameError</code>
            </td>
            <td className="border border-gray-300 px-4 py-2">
              Se usa un nombre de variable o función que no está definido.
            </td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">
              <code>TypeError</code>
            </td>
            <td className="border border-gray-300 px-4 py-2">
              Operación o función aplicada a un tipo de dato incorrecto.
            </td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">
              <code>ValueError</code>
            </td>
            <td className="border border-gray-300 px-4 py-2">
              Valor inválido para el tipo de dato esperado.
            </td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">
              <code>IndexError</code>
            </td>
            <td className="border border-gray-300 px-4 py-2">
              Índice fuera de rango en listas o secuencias.
            </td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">
              <code>KeyError</code>
            </td>
            <td className="border border-gray-300 px-4 py-2">
              Clave inexistente al acceder a un diccionario.
            </td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">
              <code>AttributeError</code>
            </td>
            <td className="border border-gray-300 px-4 py-2">
              Se intenta acceder a un atributo o método que no existe.
            </td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">
              <code>ZeroDivisionError</code>
            </td>
            <td className="border border-gray-300 px-4 py-2">
              División por cero.
            </td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">
              <code>FileNotFoundError</code>
            </td>
            <td className="border border-gray-300 px-4 py-2">
              Archivo inexistente o ruta incorrecta al abrir un archivo.
            </td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">
              <code>ImportError</code>
            </td>
            <td className="border border-gray-300 px-4 py-2">
              Error al importar un módulo o un objeto de un módulo.
            </td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">
              <code>ModuleNotFoundError</code>
            </td>
            <td className="border border-gray-300 px-4 py-2">
              El módulo no está instalado o no se encuentra en el entorno.
            </td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">
              <code>AssertionError</code>
            </td>
            <td className="border border-gray-300 px-4 py-2">
              Falla una condición en una sentencia <code>assert</code>.
            </td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">
              <code>EOFError</code>
            </td>
            <td className="border border-gray-300 px-4 py-2">
              Se alcanza el fin de archivo o de entrada inesperadamente.
            </td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">
              <code>FloatingPointError</code>
            </td>
            <td className="border border-gray-300 px-4 py-2">
              Error en operaciones de coma flotante.
            </td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">
              <code>GeneratorExit</code>
            </td>
            <td className="border border-gray-300 px-4 py-2">
              Se solicita la finalización de un generador.
            </td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">
              <code>KeyboardInterrupt</code>
            </td>
            <td className="border border-gray-300 px-4 py-2">
              El usuario interrumpe la ejecución (por ejemplo, Ctrl+C).
            </td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">
              <code>MemoryError</code>
            </td>
            <td className="border border-gray-300 px-4 py-2">
              No hay memoria suficiente para completar la operación.
            </td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">
              <code>OSError</code>
            </td>
            <td className="border border-gray-300 px-4 py-2">
              Error relacionado con el sistema operativo (archivos, permisos,
              E/S).
            </td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">
              <code>ReferenceError</code>
            </td>
            <td className="border border-gray-300 px-4 py-2">
              Se usa una referencia débil a un objeto que ya fue recolectado.
            </td>
          </tr>
        </tbody>
      </table>

      <h5 className="mt-6 text-sm md:text-base lg:text-lg">
        <em>2.2 try/except</em>
      </h5>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        Para capturar y manejar excepciones, disponemos de la sentencia
        estructurada try/except. Python ejecuta el código e intenta realizar una
        acción siguiendo la instrucción try y si tiene éxito, el programa
        prosigue con normalidad. Sin embargo, si en el intento emerge un error,
        la sentencia lo captura y lo trata de una manera conveniente en la
        cláusula except. En otras palabras, el código que sigue a la instrucción
        except es la respuesta del programa frente a cualquier excepción de la
        cláusula try. Por ejempo:
      </p>
      <CodeBox title="Python">
        <span className="keyword">try</span>:<br />
        &nbsp;&nbsp;&nbsp;&nbsp;resultado = 10 / 0
        <br />
        <span className="keyword">except</span> ZeroDivisionError:
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;<span className="function">print</span>(
        <span className="string">"No se puede dividir por cero"</span>)
      </CodeBox>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        En este ejemplo, el bloque try intenta realizar una división por cero,
        lo que genera un ZeroDivisionError. La cláusula except captura esta
        excepción específica y ejecuta el código para imprimir un mensaje de
        error, evitando que el programa se detenga abruptamente.
      </p>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        Los errores deben escribirse exactamente como los identifica Python. En
        el ejemplo, el Código de error que pretendemos capturar es:
        ZeroDivisionError. Debe anotarse tal cual.
      </p>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        También podríamos querer “no hacer nada” frente a una excepción, pero
        evitando que el programa se bloquee. Para ello, existe pass. Quizá pass
        puede parecer poco útil en un primer momento, pero puede volverse tu
        mejor amigo. Por ejemplo, mientras estás pensando la estructura del
        código, y querés ir probando algunas líneas cuando aún no está
        terminado, y evitar que el programa se interrumpa. Por ejemplo:
      </p>
      <CodeBox title="Python">
        <span className="keyword">try</span>:<br />
        &nbsp;&nbsp;&nbsp;&nbsp;resultado = 10 / 0
        <br />
        <span className="keyword">except</span>:
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;<span className="keyword">pass</span>
      </CodeBox>

      <h5 className="mt-6 text-sm md:text-base lg:text-lg">
        <em>2.3 try/except/else</em>
      </h5>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        Además de las cláusulas try y except, también podemos usar una cláusula
        else cuando deseamos ejecutar un bloque de código específico sólo si no
        ocurre ninguna excepción en el bloque try.
      </p>
      <CodeBox title="Python">
        <span className="keyword">try</span>:<br />
        &nbsp;&nbsp;&nbsp;&nbsp;resultado = 10 / 0
        <br />
        <span className="keyword">except</span>:
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;<span className="function">print</span>(
        <span className="string">"Ocurrió una excepción"</span>)
        <span className="keyword">else</span>:
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;<span className="function">print</span>(
        <span className="string">"No hubo excepciones"</span>)
      </CodeBox>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        No es recomendable colocar demasiado código dentro del bloque try
        porque:
      </p>
      <ul className="list-disc pl-5 mt-2 text-sm md:text-base lg:text-lg">
        <li>Aumenta la probabilidad de capturar excepciones no previstas.</li>
        <li>
          Reduce la claridad del programa, ya que el try debe indicar qué parte
          específica puede fallar y el except cómo se manejará ese error.
        </li>
      </ul>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        Por ello, el bloque try debe contener solo las líneas estrictamente
        necesarias que puedan generar la excepción que se desea manejar.
      </p>

      <h5 className="mt-6 text-sm md:text-base lg:text-lg">
        <em>2.4 try/except/else/finally</em>
      </h5>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        Finalmente, también existe la cláusula finally, que se ejecuta siempre,
        independientemente de si ocurrió una excepción o no. Es útil para
        realizar tareas de limpieza o liberar recursos.
      </p>
      <CodeBox title="Python">
        <span className="keyword">try</span>:<br />
        &nbsp;&nbsp;&nbsp;&nbsp;resultado = 10 / 0
        <br />
        <span className="keyword">except</span>:
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;<span className="function">print</span>(
        <span className="string">"Ocurrió una excepción"</span>)
        <span className="keyword">else</span>:
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;<span className="function">print</span>(
        <span className="string">"No hubo excepciones"</span>)
        <span className="keyword">finally</span>:
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;<span className="function">print</span>(
        <span className="string">"Esto se ejecuta siempre"</span>)
      </CodeBox>

      <p className="mt-2 text-sm md:text-base lg:text-lg">
        En este ejemplo, el bloque finally se ejecutará tanto si ocurre una
        excepción como si no, asegurando que el mensaje "Esto se ejecuta
        siempre" se imprima en ambos casos.
      </p>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        Esta propiedad es extremadamente útil para cualquier situación en la que
        se requiera una limpieza vital después de una operación, como por
        ejemplo, cuando se trabaja con archivos. Si encontramos algún problema
        mientras procesamos los datos de un archivo y aún así queremos cerrarlo
        al terminar, finally nos asegura que esto suceda. Si bien, finally es
        muy utilizado en código más avanzado, sigue siendo una herramienta
        importante que debemos conocer en esta etapa.
      </p>

      <h5 className="mt-6 text-sm md:text-base lg:text-lg">
        <em>2.5 Raise</em>
      </h5>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        En Python, raise nos permite lanzar una excepción si se produce una
        cierta condición. La declaración raise es útil en situaciones en las que
        necesitamos generar una excepción personalizada como al recibir datos
        incorrectos o cualquier error de validación.
      </p>
      <CodeBox title="Python">
        <span className="keyword">def</span>{" "}
        <span className="function">validar_edad</span>(edad):
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;<span className="keyword">if</span> edad &lt;{" "}
        <span className="number">0</span>:
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;raise ValueError(
        <span className="string">"La edad no puede ser negativa"</span>)
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;<span className="keyword">elif</span> edad &gt;{" "}
        <span className="number">120</span>:
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;raise ValueError(
        <span className="string">"La edad no puede ser mayor a 120"</span>)
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;<span className="keyword">else</span>:
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
        <span className="function">print</span>(
        <span className="string">f"Edad válida: &#123;edad&#125;"</span>)
        <br />
        <br />
        <span className="comment"># Uso: validar edades de ejemplo</span>
        <br />
        <span className="function">validar_edad</span>(
        <span className="number">25</span>)<br />
        <span className="function">validar_edad</span>(
        <span className="number">-5</span>)<br />
        <span className="function">validar_edad</span>(
        <span className="number">150</span>)
      </CodeBox>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        No es correcto lanzar una excepción para atajarla inmediatamente con un
        except. Lanzar una excepción se suele utilizar para “elevar” el error a
        una función previa y manejar el error desde ahí. Hay que usar raise de
        forma razonable.
      </p>

      {/* Practica */}
      <h3 className="text-2xl font-semibold text-[#1d2554] mt-6">Práctica</h3>
      <hr />
      <ul className="flex gap-2 flex-wrap">
        {ejercicios.map((num) => (
          <Link
            key={num}
            to={`/entrada-salida-informacion/ejercicio-${num}`}
            className="bg-[#1d2554] text-white px-4 py-2 rounded mt-4 hover:bg-[#374785] transition-colors"
          >
            Ejercicio {num}
          </Link>
        ))}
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
