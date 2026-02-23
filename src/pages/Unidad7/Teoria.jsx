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
