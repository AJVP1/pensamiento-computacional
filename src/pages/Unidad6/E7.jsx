import CodeBox from "../../components/CodeBox";
import ExerciseLayout from "../../components/ExerciseLayout";

function Ejercicio7() {
  return (
    <ExerciseLayout number={7}>
      <h3 className="text-2xl font-semibold mt-4">Enunciado</h3>
      <p className="mt-2">
        En un cine tienen dos archivos .txt, uno con salas y otro con nombres de
        películas. Se sabe que en la sala de una fila del archivo se va a
        transmitir la película de la misma fila del archivo de películas. Se
        pide leer los dos archivos, y crear un nuevo archivo csv que tenga el
        nuevo formato sala;pelicula.
      </p>

      <h3 className="text-2xl font-semibold mt-4">Solución</h3>
      <CodeBox title="Python">
        <span className="keyword">with</span> open("salas.txt", "r"){" "}
        <span className="keyword">as</span> archivo_salas:
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;salas = archivo_salas.
        <span className="function">read</span>().
        <span className="function">splitlines</span>() <br />
        <span className="keyword">with</span> open("peliculas.txt", "r"){" "}
        <span className="keyword">as</span> archivo_peliculas:
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;peliculas = archivo_peliculas.
        <span className="function">read</span>().
        <span className="function">splitlines</span>() <br />
        <br />
        <span className="keyword">with</span> open("cine.csv", "w"){" "}
        <span className="keyword">as</span> archivo_cine:
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;<span className="keyword">for</span> i in
        <span className="function">range</span>(len(salas)):
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;archivo_cine.write(salas[i]
        + ";" + peliculas[i] + "\\n")
      </CodeBox>
    </ExerciseLayout>
  );
}

export default Ejercicio7;
