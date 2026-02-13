import CodeBox from "../../components/CodeBox";
import ExerciseLayout from "../../components/ExerciseLayout";

function Ejercicio26() {
  return (
    <ExerciseLayout number={26}>
      <h3 className="text-2xl font-semibold mt-4">Enunciado</h3>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        Sol tiene una lista de diccionarios donde guarda todas las películas que
        vió. La información que tiene para cada una es: el nombre de la serie,
        año en que salió, y la puntuación que le puso del 1 al 10. Hace mucho
        que quiere que Tomás empiece a ver las películas que ella considera que
        son las mejores que vio. Hacer una función que reciba el diccionario de
        las películas que vió Sol, y que devuelva una nueva lista de
        diccionarios donde sólo estén las películas que tienen puntaje mayor a
        7.
      </p>

      <h3 className="text-2xl font-semibold mt-4">Solución</h3>
      <CodeBox title="Python">
        peliculas = [ <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{"{"}"nombre":
        "Inception", "año": 2010, "puntuación": 9{"}"},
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{"{"}"nombre": "The
        Matrix", "año": 1999, "puntuación": 8.5{"}"},
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{"{"}"nombre": "The
        Room", "año": 2003, "puntuación": 3.7{"}"},
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{"{"}"nombre":
        "Interstellar", "año": 2014, "puntuación": 8.6{"}"},
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{"{"}"nombre": "Cats",
        "año": 2019, "puntuación": 2.8{"}"}
        <br />
        ] <br /> <br />
        <span className="keyword">def</span> peliculas_recomendadas(peliculas):
        <br />
        &nbsp;&nbsp;recomendadas = []
        <br />
        &nbsp;&nbsp;<span className="keyword">for</span> pelicula{" "}
        <span className="keyword">in</span> peliculas:
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;<span className="keyword">if </span>
        pelicula["puntuación"] &gt; 7:
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;recomendadas.append(pelicula)
        <br />
        &nbsp;&nbsp;<span className="keyword">return</span> recomendadas
        <br />
        <br />
        peliculas_para_tomas = peliculas_recomendadas(peliculas)
        <br />
        <span className="function">print</span>(peliculas_para_tomas)
      </CodeBox>
    </ExerciseLayout>
  );
}

export default Ejercicio26;
