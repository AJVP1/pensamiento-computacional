import CodeBox from "../../components/CodeBox";
import ExerciseLayout from "../../components/ExerciseLayout";

function Ejercicio12() {
  return (
    <ExerciseLayout number={12}>
      <h3 className="text-2xl font-semibold mt-4">Enunciado</h3>
      <p className="mmt-2 text-sm md:text-base lg:text-lg">
        Agregar una columna que indique si la película fue vista, o no. Una
        película fue vista cuando tiene puntaje no nulo
      </p>

      <h3 className="text-2xl font-semibold mt-4">Solución</h3>
      <CodeBox title="Python">
        <span className="keyword">try</span>: <br />
        &nbsp;&nbsp;&nbsp;&nbsp;archivo = <span className="function">open</span>
        ( "file.txt", "r") <br />
        &nbsp;&nbsp;&nbsp;&nbsp;contenido = archivo.
        <span className="function">read</span>() <br />
        &nbsp;&nbsp;&nbsp;&nbsp;print(contenido) <br />
        &nbsp;&nbsp;&nbsp;&nbsp;archivo.<span className="function">close</span>
        () <br />
        <span className="keyword">except</span> FileNotFoundError: <br />
        &nbsp;&nbsp;&nbsp;&nbsp;print("No se pudo encontrar el archivo
        file.txt")
      </CodeBox>
    </ExerciseLayout>
  );
}

export default Ejercicio12;
