import CodeBox from "../../components/CodeBox";
import ExerciseLayout from "../../components/ExerciseLayout";

function Ejercicio11() {
  return (
    <ExerciseLayout number={11}>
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
        Mostrar sólo el nombre y el año de las 3 películas más nuevas.
      </p>

      <h3 className="text-2xl font-semibold mt-4">Solución</h3>
      <CodeBox title="Python">
        df.sort_values(by="año", ascending=False).head(3)[["nombre", "año"]]
      </CodeBox>
    </ExerciseLayout>
  );
}

export default Ejercicio11;
