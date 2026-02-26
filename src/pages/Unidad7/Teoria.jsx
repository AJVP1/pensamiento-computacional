// importamos Link para navegacion interna
import { Link, Outlet } from "react-router-dom";
import CodeBox from "../../components/CodeBox";

export const Unidad7 = () => {
  const ejercicios = Array.from({ length: 12 }, (_, i) => i + 1);

  return (
    <section className="bg-[#fafafa] max-w-270 mx-auto p-6">
      <h2 className="text-4xl font-bold text-center text-[#1d2554] mt-6">
        Bibliotecas
      </h2>
      <h3 className="text-2xl font-semibold text-[#1d2554] mt-6">
        <strong>Teoría</strong>
      </h3>
      <hr />
      <h4 className="mt-6 text-sm md:text-base lg:text-lg">
        <strong>1. Pandas</strong>
      </h4>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        Pandas es una biblioteca de Python que se utiliza para el análisis y la
        manipulación de datos en bruto. Es una herramienta poderosa que puede
        ayudar a los usuarios a limpiar, transformar y analizar datos de una
        manera rápida y eficiente.
      </p>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        La estructura de datos principal en Pandas se llama DataFrame. Es una
        tabla de datos bidimensional que se compone de filas y columnas, y se
        asemeja a una hoja de cálculo de Excel. Los DataFrames son útiles para
        almacenar y manipular grandes cantidades de datos y proporcionan una
        gran cantidad de funcionalidades, como la selección y filtrado de datos,
        la agregación de datos y la realización de operaciones matemáticas y
        estadísticas.
      </p>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        Podemos importar pandas en nuestro código de Python utilizando la
        siguiente línea de código:
      </p>
      <CodeBox language="python">import pandas as pd</CodeBox>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        En este ejemplo, estamos importando la biblioteca Pandas y asignándola
        al alias "pd". Esto nos permite utilizar las funciones de Pandas en
        nuestro código utilizando el prefijo "pd.". Podemos verificar que Pandas
        se ha importado correctamente ejecutando el siguiente código:
      </p>
      <CodeBox language="python">print(pd.__version__)</CodeBox>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        Esto imprimirá la versión de Pandas que estamos utilizando en nuestro
        entorno de Python.
      </p>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        Supongamos que tenemos un diccionario de Python con algunos datos y
        queremos convertirlo en un DataFrame de Pandas. Podemos hacerlo
        utilizando la función `pd.DataFrame()`. Aquí hay un ejemplo:
      </p>
      <CodeBox language="python">
        {`import pandas as pd

# Crear un diccionario de Python con algunos datos
data = {
    'Nombre': ['Alice', 'Bob', 'Charlie'],
    'Edad': [25, 30, 35],
    'Ciudad': ['New York', 'Los Angeles', 'Chicago']
}

# Convertir el diccionario en un DataFrame de Pandas
df = pd.DataFrame(data)

# Mostrar el DataFrame
print(df)`}
      </CodeBox>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        En este ejemplo, hemos creado un diccionario llamado "data" que contiene
        tres claves: "Nombre", "Edad" y "Ciudad". Cada clave tiene una lista de
        valores correspondientes. Luego, utilizamos la función `pd.DataFrame()`
        para convertir este diccionario en un DataFrame de Pandas llamado "df".
        Finalmente, imprimimos el DataFrame para ver su contenido. El resultado
        será una tabla con las columnas "Nombre", "Edad" y "Ciudad", y las filas
        correspondientes a cada persona.
      </p>

      <h5 className="mt-6 text-sm md:text-base lg:text-lg">
        <em>1.1 Métodos de DataFrames</em>
      </h5>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        Pandas es una biblioteca muy útil para el análisis de datos y es
        ampliamente utilizada en la comunidad de ciencia de datos. Con su amplia
        gama de funcionalidades, Pandas puede ayudar a los usuarios a realizar
        tareas complejas de análisis de datos de manera rápida y eficiente. Una
        tabla con las funciones más comunes de Pandas se muestra a continuación:
      </p>
      <table className="w-9/10 mx-auto border-collapse border border-gray-300 mt-4 mb-6 rounded-2xl overflow-hidden shadow-md text-sm md:text-base lg:text-lg">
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
            <td className="border border-gray-300 px-4 py-2">
              <code>read_csv()</code>
            </td>
            <td className="border border-gray-300 px-4 py-2">
              Carga un archivo CSV en un DataFrame.
            </td>
            <td className="border border-gray-300 px-4 py-2">
              <code>pd.read_csv("datos.csv")</code>
            </td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">
              <code>head(n)</code>
            </td>
            <td className="border border-gray-300 px-4 py-2">
              Muestra las primeras n filas del DataFrame.
            </td>
            <td className="border border-gray-300 px-4 py-2">
              <code>df.head(5)</code>
            </td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">
              <code>tail(n)</code>
            </td>
            <td className="border border-gray-300 px-4 py-2">
              Muestra las últimas n filas del DataFrame.
            </td>
            <td className="border border-gray-300 px-4 py-2">
              <code>df.tail(5)</code>
            </td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">
              <code>info()</code>
            </td>
            <td className="border border-gray-300 px-4 py-2">
              Resume la estructura del DataFrame (tipos, nulos, memoria).
            </td>
            <td className="border border-gray-300 px-4 py-2">
              <code>df.info()</code>
            </td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">
              <code>describe()</code>
            </td>
            <td className="border border-gray-300 px-4 py-2">
              Estadísticas descriptivas de columnas numéricas.
            </td>
            <td className="border border-gray-300 px-4 py-2">
              <code>df.describe()</code>
            </td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">
              <code>shape</code>
            </td>
            <td className="border border-gray-300 px-4 py-2">
              Devuelve (filas, columnas) del DataFrame.
            </td>
            <td className="border border-gray-300 px-4 py-2">
              <code>df.shape</code>
            </td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">
              <code>columns</code>
            </td>
            <td className="border border-gray-300 px-4 py-2">
              Lista de nombres de columnas.
            </td>
            <td className="border border-gray-300 px-4 py-2">
              <code>df.columns</code>
            </td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">
              <code>map()</code>
            </td>
            <td className="border border-gray-300 px-4 py-2">
              Aplica una función a cada valor de una serie.
            </td>
            <td className="border border-gray-300 px-4 py-2">
              <code>df["Edad"].map(lambda x: x + 1)</code>
            </td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">
              <code>replace()</code>
            </td>
            <td className="border border-gray-300 px-4 py-2">
              Reemplaza valores en una serie o DataFrame.
            </td>
            <td className="border border-gray-300 px-4 py-2">
              <code>df["Ciudad"].replace("New York", "NY")</code>
            </td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">
              <code>loc[] / iloc[]</code>
            </td>
            <td className="border border-gray-300 px-4 py-2">
              Selección de filas/columnas por etiqueta o posición.
            </td>
            <td className="border border-gray-300 px-4 py-2">
              <code>df.loc[0, "Nombre"]</code>
            </td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">
              <code>df[condición]</code>
            </td>
            <td className="border border-gray-300 px-4 py-2">
              Filtra filas que cumplen una condición booleana.
            </td>
            <td className="border border-gray-300 px-4 py-2">
              <code>df[df["Edad"] &gt; 30]</code>
            </td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">
              <code>df[(cond1) &amp; (cond2)]</code>
            </td>
            <td className="border border-gray-300 px-4 py-2">
              Filtra filas por múltiples condiciones (AND/OR).
            </td>
            <td className="border border-gray-300 px-4 py-2">
              <code>df[(df["Edad"] &gt; 20) &amp; (df["Ciudad"] == "NY")]</code>
            </td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">
              <code>between()</code>
            </td>
            <td className="border border-gray-300 px-4 py-2">
              Filtra valores dentro de un rango en una serie/columna.
            </td>
            <td className="border border-gray-300 px-4 py-2">
              <code>df["Edad"].between(20, 30)</code>
            </td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">
              <code>sort_values()</code>
            </td>
            <td className="border border-gray-300 px-4 py-2">
              Ordena el DataFrame por una o más columnas.
            </td>
            <td className="border border-gray-300 px-4 py-2">
              <code>df.sort_values("Edad")</code>
            </td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">
              <code>groupby()</code>
            </td>
            <td className="border border-gray-300 px-4 py-2">
              Agrupa datos para aplicar agregaciones.
            </td>
            <td className="border border-gray-300 px-4 py-2">
              <code>df.groupby("Ciudad")["Edad"].mean()</code>
            </td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">
              <code>value_counts()</code>
            </td>
            <td className="border border-gray-300 px-4 py-2">
              Cuenta la frecuencia de valores en una columna.
            </td>
            <td className="border border-gray-300 px-4 py-2">
              <code>df["Ciudad"].value_counts()</code>
            </td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">
              <code>sum()</code>
            </td>
            <td className="border border-gray-300 px-4 py-2">
              Suma valores numéricos por columna o fila.
            </td>
            <td className="border border-gray-300 px-4 py-2">
              <code>df["Edad"].sum()</code>
            </td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">
              <code>isna()</code>
            </td>
            <td className="border border-gray-300 px-4 py-2">
              Detecta valores faltantes (NaN).
            </td>
            <td className="border border-gray-300 px-4 py-2">
              <code>df.isna().sum()</code>
            </td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">
              <code>isnull()</code>
            </td>
            <td className="border border-gray-300 px-4 py-2">
              Alias de <code>isna()</code> para detectar nulos.
            </td>
            <td className="border border-gray-300 px-4 py-2">
              <code>df.isnull().sum()</code>
            </td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">
              <code>fillna()</code>
            </td>
            <td className="border border-gray-300 px-4 py-2">
              Rellena valores faltantes.
            </td>
            <td className="border border-gray-300 px-4 py-2">
              <code>df.fillna(0)</code>
            </td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">
              <code>dropna()</code>
            </td>
            <td className="border border-gray-300 px-4 py-2">
              Elimina filas o columnas con valores faltantes.
            </td>
            <td className="border border-gray-300 px-4 py-2">
              <code>df.dropna()</code>
            </td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">
              <code>drop()</code>
            </td>
            <td className="border border-gray-300 px-4 py-2">
              Elimina filas o columnas por etiqueta o índice.
            </td>
            <td className="border border-gray-300 px-4 py-2">
              <code>df.drop(columns=["Edad"])</code>
            </td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2">
              <code>to_csv()</code>
            </td>
            <td className="border border-gray-300 px-4 py-2">
              Exporta el DataFrame a un archivo CSV.
            </td>
            <td className="border border-gray-300 px-4 py-2">
              <code>df.to_csv("salida.csv", index=False)</code>
            </td>
          </tr>
        </tbody>
      </table>

      <h4 className="mt-6 text-sm md:text-base lg:text-lg">
        <strong>2. Matplotlib</strong>
      </h4>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        Matplotlib es probablemente la biblioteca de Python más usada para crear
        gráficos, también llamados plots. Provee una forma rápida de graficar
        datos en varios formatos de alta calidad que pueden ser compartidos y/o
        publicados. En esta sección vamos a ver los usos más comunes de
        matplotlib.
      </p>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        Podemos importar matplotlib en nuestro código de Python utilizando la
        siguiente línea de código:
      </p>
      <CodeBox language="python">import matplotlib.pyplot as plt</CodeBox>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        Las primeras funciones que vamos a ver son plot y show. La función plot
        se utiliza para crear gráficos de líneas, mientras que la función show
        se utiliza para mostrar el gráfico en pantalla. Aquí hay un ejemplo de
        cómo usar estas funciones:
      </p>
      <CodeBox language="python">
        {`import matplotlib.pyplot as plt

# Datos de ejemplo
x = [1, 2, 3, 4, 5]
y = [2, 3, 5, 7, 11]

# Crear un gráfico de líneas
plt.plot(x, y)

# Mostrar el gráfico
plt.show()`}
      </CodeBox>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        En este ejemplo, hemos creado dos listas de datos: "x" e "y". Luego,
        utilizamos la función `plt.plot()` para crear un gráfico de líneas con
        los datos proporcionados. Finalmente, llamamos a `plt.show()` para
        mostrar el gráfico en pantalla. El resultado será un gráfico de líneas
        que muestra la relación entre los valores de "x" e "y".
      </p>

      <h5 className="mt-6 text-sm md:text-base lg:text-lg">
        <em>2.1 Partes de una figura</em>
      </h5>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        Una figura de Matplotlib se compone de varias partes, cada una con su
        propia función y propósito. Las partes principales de una figura de
        Matplotlib son:
      </p>
      <ul className="list-disc list-inside mt-2 text-sm md:text-base lg:text-lg">
        <li>
          <strong>Figura (Figure):</strong> Es el contenedor principal que
          contiene todos los elementos gráficos. Es el lienzo sobre el cual se
          dibujan los gráficos.
        </li>
        <li>
          <strong>Título (Title):</strong> Es el texto que aparece en la parte
          superior de la figura.
        </li>
        <li>
          <strong>Etiquetas (Labels):</strong> Son los textos que describen los
          ejes, títulos y leyendas del gráfico.
        </li>
        <li>
          <strong>Etiquetas de Ejes (tick labels):</strong> Son los números o
          categorías que aparecen a lo largo de los ejes para indicar las
          unidades o categorías de los datos.
        </li>
        <li>
          <strong>Ejes (Axes):</strong> Son las áreas dentro de la figura donde
          se dibujan los gráficos. Una figura puede contener uno o más ejes.
        </li>
        <li>
          <strong>Bordes (Spine):</strong> Son los bordes de la figura que
          delimitan los ejes.
        </li>
        <li>
          <strong>Gráficos (Plots):</strong> Son las representaciones visuales
          de los datos, como gráficos de líneas, barras, dispersión, etc.
        </li>
        <li>
          <strong>Lineas (line):</strong> Son las líneas que se dibujan en el
          gráfico para representar relación entre los datos.
        </li>
        <li>
          <strong>Marcadores (markers):</strong> Son los marcadores que se
          dibujan en el gráfico para representar puntos específicos de los
          datos.
        </li>
        <li>
          <strong>Leyenda (Legend):</strong> Es una caja que explica el
          significado de los diferentes elementos gráficos en el gráfico.
        </li>
        <li>
          <strong>Grilla (Grid):</strong> Son las líneas de fondo que ayudan a
          visualizar mejor la posición de los datos en el gráfico.
        </li>
      </ul>

      <h5 className="mt-6 text-sm md:text-base lg:text-lg">
        <em>2.2 Aspecto de los gráficos</em>
      </h5>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        Matplotlib ofrece una amplia variedad de opciones para personalizar el
        aspecto de los gráficos. Algunas de las opciones más comunes incluyen:
      </p>
      <ul className="list-disc list-inside mt-2 text-sm md:text-base lg:text-lg">
        <li>
          <strong>Colores:</strong> Puedes cambiar el color de las líneas,
          barras, puntos y otros elementos gráficos utilizando la opción
          "color".
        </li>
        <li>
          <strong>Estilos de línea:</strong> Puedes cambiar el estilo de las
          líneas (sólida, discontinua, punteada, etc.) utilizando la opción
          "linestyle".
        </li>
        <li>
          <strong>Marcadores:</strong> Puedes cambiar el tipo de marcador
          (círculo, cuadrado, triángulo, etc.) utilizando la opción "marker".
        </li>
        <li>
          <strong>Tamaño de los marcadores:</strong> Puedes cambiar el tamaño de
          los marcadores utilizando la opción "markersize".
        </li>
        <li>
          <strong>Transparencia:</strong> Puedes ajustar la transparencia de los
          elementos gráficos utilizando la opción "alpha".
        </li>
      </ul>
      <p className="mt-2 text-sm md:text-base lg:text-lg">Por ejemplo:</p>
      <CodeBox language="python">
        {`import matplotlib.pyplot as plt

# Datos de ejemplo
x = [1, 2, 3, 4, 5]
y = [2, 3, 5, 7, 11]

# Crear un gráfico de líneas con personalización
plt.plot(x, y, color='red', linestyle='--', marker='o', markersize=8, alpha=0.7)

# Mostrar el gráfico
plt.show()`}
      </CodeBox>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        En este ejemplo, hemos creado un gráfico de líneas con varias opciones
        de personalización. La línea es roja y discontinua, los marcadores son
        círculos de tamaño 8 y la transparencia es del 70%. Puedes experimentar
        con diferentes opciones para crear gráficos que se ajusten a tus
        necesidades y preferencias.
      </p>

      <h5 className="mt-6 text-sm md:text-base lg:text-lg">
        <em>2.3 Grilla</em>
      </h5>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        Para leer facilmente cada punto, podemos agregar una grilla a nuestro
        gráfico. Esto se puede hacer utilizando la función `plt.grid()`. Aquí
        hay un ejemplo de cómo agregar una grilla a un gráfico:
      </p>
      <CodeBox language="python">
        {`import matplotlib.pyplot as plt

# Datos de ejemplo
x = [1, 2, 3, 4, 5]
y = [2, 3, 5, 7, 11]

# Crear un gráfico de líneas
plt.plot(x, y)

# Agregar una grilla
plt.grid()

# Mostrar el gráfico
plt.show()`}
      </CodeBox>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        En este ejemplo, hemos creado un gráfico de líneas y luego hemos llamado
        a `plt.grid()` para agregar una grilla al gráfico. La grilla ayudará a
        visualizar mejor la posición de los datos en el gráfico. Puedes
        personalizar la apariencia de la grilla utilizando opciones como
        "color", "linestyle" y "linewidth".
      </p>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        Si a esta deseamos modificarla, como por ejemplo, el color, el estilo de
        línea, o si sólo deseamos que se vea en uno de los ejes, podemos
        indicarlo utilizando parámetros muy similares a los vistos anteriormente
        pero en la funcion `plt.grid()`. Por ejemplo:
      </p>
      <CodeBox language="python">
        {`import matplotlib.pyplot as plt

# Datos de ejemplo
x = [1, 2, 3, 4, 5]
y = [2, 3, 5, 7, 11]

# Crear un gráfico de líneas
plt.plot(x, y)

# Agregar una grilla personalizada
plt.grid(axis = 'y', color='blue', linestyle='--', linewidth=0.5)

# Mostrar el gráfico
plt.show()`}
      </CodeBox>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        En este ejemplo, hemos personalizado la grilla para que sea solo en el
        eje y, azul, con un estilo de línea discontinua y un ancho de línea de
        0.5. Puedes experimentar con diferentes opciones para crear una grilla
        que se ajuste a tus necesidades y preferencias.
      </p>

      <h5 className="mt-6 text-sm md:text-base lg:text-lg">
        <em>2.4 Títulos</em>
      </h5>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        Una de las partes más importantes para que un gráfico se pueda entender
        es ponerle un título y explicar qué significa cada eje. Esto se puede
        hacer utilizando las funciones `plt.title()`, `plt.xlabel()` y
        `plt.ylabel()`. Aquí hay un ejemplo de cómo agregar títulos a un
        gráfico:
      </p>
      <CodeBox language="python">
        {`import matplotlib.pyplot as plt

# Datos de ejemplo
x = [1, 2, 3, 4, 5]
y = [2, 3, 5, 7, 11]

# Crear un gráfico de líneas
plt.plot(x, y)

# Agregar títulos
plt.title("Gráfico de Ejemplo")
plt.xlabel("Eje X")
plt.ylabel("Eje Y")

# Mostrar el gráfico
plt.show()`}
      </CodeBox>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        En este ejemplo, hemos agregado un título al gráfico utilizando
        `plt.title()`, y hemos etiquetado los ejes x e y utilizando
        `plt.xlabel()` y `plt.ylabel()`, respectivamente. Esto ayuda a que el
        gráfico sea más comprensible y fácil de interpretar. Puedes personalizar
        la apariencia de los títulos utilizando opciones como "fontsize",
        "color" y "fontweight".
      </p>

      <h5 className="mt-6 text-sm md:text-base lg:text-lg">
        <em>2.5 Referencias</em>
      </h5>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        El gráfico con el que estamos trabajando sólo cuenta con una línea: en
        caso de tener más de una, el uso de referencias es escencial para lograr
        el entendimiento del mismo. Para ellos, dentro de la función
        `plt.plot()`, podemos agregar un parámetro llamado "label" que nos
        permite asignar una etiqueta a cada línea. Luego, para mostrar la
        leyenda con estas etiquetas, podemos utilizar la función `plt.legend()`.
        Aquí hay un ejemplo de cómo agregar referencias a un gráfico con
        múltiples líneas:
      </p>
      <CodeBox language="python">
        {`import matplotlib.pyplot as plt

# Datos de ejemplo
x = [1, 2, 3, 4, 5]
y1 = [2, 3, 5, 7, 11]
y2 = [1, 4, 6, 8, 10]

# Crear un gráfico de líneas con referencias
plt.plot(x, y1, label='Línea 1')
plt.plot(x, y2, label='Línea 2')

# Agregar la leyenda
plt.legend()

# Mostrar el gráfico
plt.show()`}
      </CodeBox>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        En este ejemplo, hemos creado un gráfico con dos líneas y les hemos
        asignado etiquetas utilizando el parámetro "label". Luego, hemos llamado
        a `plt.legend()` para mostrar la leyenda en el gráfico, lo que permite
        identificar fácilmente cada línea. Puedes personalizar la ubicación y
        apariencia de la leyenda utilizando opciones como "loc", "fontsize" y
        "frameon".
      </p>

      <h5 className="mt-6 text-sm md:text-base lg:text-lg">
        <em>2.6 Características de los ejes</em>
      </h5>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        Como podemos identificar en los gráficos anteriores, python decidió las
        características de los ejes: el rango, la escala, los ticks, etc. Sin
        embargo, podemos modificar estas características utilizando las
        funciones `plt.xlim()`, `plt.ylim()`, `plt.xticks()` y `plt.yticks()`.
        Aquí hay un ejemplo de cómo modificar las características de los ejes:
      </p>
      <CodeBox language="python">
        {`import matplotlib.pyplot as plt

# Datos de ejemplo
x = [1, 2, 3, 4, 5]
y = [2, 3, 5, 7, 11]

# Crear un gráfico de líneas
plt.plot(x, y)

# Modificar las características de los ejes
plt.xlim(0, 6)  # Establecer el rango del eje x
plt.ylim(0, 12) # Establecer el rango del eje y
plt.xticks([1, 2, 3, 4, 5]) # Establecer los ticks del eje x
plt.yticks([0, 2, 4, 6, 8, 10]) # Establecer los ticks del eje y

# Mostrar el gráfico
plt.show()`}
      </CodeBox>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        En este ejemplo, hemos modificado el rango de los ejes x e y utilizando
        `plt.xlim()` y `plt.ylim()`, respectivamente. También hemos establecido
        los ticks de los ejes utilizando `plt.xticks()` y `plt.yticks()`. Esto
        nos permite personalizar la apariencia de los ejes y hacer que el
        gráfico sea más fácil de interpretar. Puedes experimentar con diferentes
        opciones para encontrar la configuración que mejor se adapte a tus datos
        y necesidades.
      </p>

      <h5 className="mt-6 text-sm md:text-base lg:text-lg">
        <em>2.7 Tipos de gráficos</em>
      </h5>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        Matplotlib ofrece una amplia variedad de tipos de gráficos para
        visualizar datos de diferentes maneras. Algunos de los tipos de gráficos
        más comunes incluyen:
      </p>
      <ul className="list-disc list-inside mt-2 text-sm md:text-base lg:text-lg">
        <li>
          <strong>
            Líneas (<code>plt.plot(x, y)</code>):
          </strong>{" "}
          Conecta puntos de datos con líneas para mostrar la relación entre dos
          variables.
        </li>
        <li>
          <strong>
            Barras (<code>plt.bar(x, y)</code> o <code>plt.barh()</code>):
          </strong>{" "}
          Usa rectángulos para representar datos categóricos. Vertical u
          horizontal según necesidad.
        </li>
        <li>
          <strong>
            Dispersión (<code>plt.scatter(x, y)</code>):
          </strong>{" "}
          Muestra puntos individuales para visualizar la relación entre dos
          variables.
        </li>
        <li>
          <strong>
            Pastel (<code>plt.pie(x, labels=None, autopct='%1.1f%%')</code>):
          </strong>{" "}
          Divide un círculo en porciones proporcionales para datos categóricos.
          Ideal para mostrar composición del total. Argumentos: <code>x</code>{" "}
          (datos),
          <code>labels</code> (etiquetas), <code>autopct</code> (formato de
          porcentaje).
        </li>
        <li>
          <strong>
            Histograma (
            <code>plt.hist(x, bins=10, color='blue', edgecolor='black')</code>):
          </strong>{" "}
          Agrupa datos numéricos en intervalos (bins) y muestra su frecuencia
          con barras. Argumentos: <code>x</code> (datos), <code>bins</code>{" "}
          (número de intervalos),
          <code>color</code> (color de barras), <code>edgecolor</code> (borde de
          barras).
        </li>
        <li>
          <strong>
            Caja (<code>plt.boxplot(x, labels=None, patch_artist=True)</code>):
          </strong>{" "}
          Visualiza la distribución de datos mediante cuartiles, mediana y
          valores atípicos. Argumentos: <code>x</code> (datos),{" "}
          <code>labels</code> (etiquetas),
          <code>patch_artist</code> (llenar de color las cajas).
        </li>
      </ul>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        Cada tipo de gráfico es útil para visualizar diferentes aspectos de los
        datos, por lo que es importante elegir el tipo de gráfico adecuado para
        comunicar eficazmente la información que deseas transmitir. Puedes
        experimentar con diferentes tipos de gráficos para encontrar el que
        mejor se adapte a tus datos y necesidades.
      </p>

      <h5 className="mt-6 text-sm md:text-base lg:text-lg">
        <em>2.8 Grilla de gráficos</em>
      </h5>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        También podríamos querer ver varios axes en una misma figura. Para ello,
        tenemos que definir, como si se tratase de una tabla, cuántas columnas
        ncols y cuantas nrows de gráficos deseamos. Por ejemplo, supongamos que
        quiero ver dos gráficos en una misma fila:
      </p>
      <CodeBox language="python">
        {`import matplotlib.pyplot as plt

# Datos de ejemplo
x = [1, 2, 3, 4, 5]
y1 = [2, 3, 5, 7, 11]
y2 = [1, 4, 6, 8, 10]

# Crear una figura con una grilla de gráficos (1 fila, 2 columnas)
fig, axs = plt.subplots(nrows=1, ncols=2)

# Gráfico en el primer eje
axs[0].plot(x, y1)
axs[0].set_title('Gráfico 1')

# Gráfico en el segundo eje
axs[1].plot(x, y2)
axs[1].set_title('Gráfico 2')

# Ajustar el espacio entre los gráficos
plt.tight_layout()

# Mostrar la figura con ambos gráficos
plt.show()`}
      </CodeBox>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        En este ejemplo, hemos creado una figura con una grilla de gráficos que
        tiene 1 fila y 2 columnas utilizando `plt.subplots()`. Luego, hemos
        dibujado un gráfico en cada uno de los ejes (axs[0] y axs[1]) y les
        hemos asignado títulos. Finalmente, hemos ajustado el espacio entre los
        gráficos utilizando `plt.tight_layout()` y mostrado la figura con ambos
        gráficos. Puedes experimentar con diferentes configuraciones de filas y
        columnas para crear la grilla de gráficos que mejor se adapte a tus
        necesidades.
      </p>

      <h5 className="mt-6 text-sm md:text-base lg:text-lg">
        <em>2.9 Gráficos usando dataframes</em>
      </h5>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        Si tenemos nuestros datos en un dataframe, también podemos graficarlos
        directamente utilizando el método `plot()` del dataframe. Este método es
        una interfaz de alto nivel que facilita la creación de gráficos a partir
        de los datos en el dataframe. Aquí hay un ejemplo de cómo graficar datos
        desde un dataframe:
      </p>
      <CodeBox language="python">
        {`import pandas as pd
import matplotlib.pyplot as plt

# Crear un dataframe de ejemplo
data = {'A': [1, 2, 3, 4, 5],
        'B': [2, 3, 5, 7, 11]}
df = pd.DataFrame(data)

# Graficar los datos del dataframe
df.plot(x='A', y='B', kind='line')

# Agregar títulos y etiquetas
plt.title('Gráfico desde DataFrame')
plt.xlabel('Columna A')
plt.ylabel('Columna B')

# Mostrar el gráfico
plt.show()`}
      </CodeBox>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        En este ejemplo, hemos creado un dataframe con dos columnas, "A" y "B".
        Luego, hemos utilizado el método `plot()` del dataframe para crear un
        gráfico de líneas que muestra la relación entre las columnas "A" y "B".
        Finalmente, hemos agregado títulos y etiquetas a los ejes antes de
        mostrar el gráfico. Puedes experimentar con diferentes tipos de gráficos
        utilizando el parámetro "kind" en el método `plot()`, como "bar",
        "scatter", "hist", etc.
      </p>

      {/* Practica */}
      <h3 className="text-2xl font-semibold text-[#1d2554] mt-6">Práctica</h3>
      <hr />
      <ul className="flex gap-2 flex-wrap">
        {ejercicios.map((num) => (
          <Link
            key={num}
            to={`/bibliotecas/ejercicio-${num}`}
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
