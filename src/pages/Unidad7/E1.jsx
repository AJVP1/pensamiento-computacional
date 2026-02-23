import CodeBox from "../../components/CodeBox";
import ExerciseLayout from "../../components/ExerciseLayout";

function Ejercicio1() {
  return (
    <ExerciseLayout number={1}>
      <h3 className="text-2xl font-semibold mt-4">Enunciado</h3>
      <p className="mt-2mt-2 text-sm md:text-base lg:text-lg">
        Sea el siguiente dataframe
      </p>
      <CodeBox language="python">
        {`
data = {
    'nombre': ['Titanic', 'Kil Bill', 'Matrix', 'El padrino', 'Avatar',
                        'Casablanca', 'El exorcista',  'Soy leyenda',
                        'El club de la pelea', 'Mujercitas'],
    'director': ['James Cameron', 'Quentin Tarantino', 'Hermanas Wachowski',
                        'Francis Ford Coppola', 'James Cameron', 'Michael Curtiz',
                        'William Friedkin', 'Francis Lawrence','David Fincher',
                        'Greta Gerwig'],
    'año': [1997, 2004, 1999, 1972, 2009, 1942, 1973, 2007, 1999, 2019],
    'género': ['romance', 'acción', 'ciencia ficción', 'drama', 'ciencia ficción', 'drama', 'terror',
                        'ciencia ficción', 'drama', 'drama'],
    'puntaje': [8.6, None, 6.9, 7.5, 9.1, 6.0, None, None, 9.4, 8.0]
}

# Convertir el diccionario en un DataFrame de Pandas
df = pd.DataFrame(data)`}
      </CodeBox>
      <p className="mmt-2 text-sm md:text-base lg:text-lg">
        Mostrar la información del DataFrame con el método info(), ¿Cómo se
        llaman y qué tipo de dato tiene cada columna? ¿Cuántos elementos nulos
        hay en cada columna? Interpretar qué información se guarda en esta tabla
        y para qué puede servir.
      </p>

      <h3 className="text-2xl font-semibold mt-4">Solución</h3>
      <CodeBox title="Python">df.info()</CodeBox>
      <p className="mt-2mt-2 text-sm md:text-base lg:text-lg">
        El método `info()` de un DataFrame de Pandas proporciona un resumen
        conciso del DataFrame, incluyendo el número de entradas, el número de
        columnas, los nombres de las columnas, el tipo de datos de cada columna
        y la cantidad de valores no nulos en cada columna. En este caso, el
        DataFrame tiene 10 entradas y 5 columnas: "nombre", "director", "año",
        "género" y "puntaje". Las columnas "nombre", "director", "año" y
        "género" son de tipo object (cadena de texto), mientras que la columna
        "puntaje" es de tipo float64 (número decimal). La columna "puntaje"
        tiene 7 valores no nulos, lo que significa que hay 3 valores nulos en
        esa columna. Esta tabla guarda información sobre películas, incluyendo
        su nombre, director, año de lanzamiento, género y puntaje. Esta
        información puede ser útil para análisis de datos relacionados con
        películas, como comparar puntajes entre diferentes géneros o directores.
      </p>
    </ExerciseLayout>
  );
}

export default Ejercicio1;
