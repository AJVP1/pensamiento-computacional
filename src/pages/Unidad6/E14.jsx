import CodeBox from "../../components/CodeBox";
import ExerciseLayout from "../../components/ExerciseLayout";

function Ejercicio14() {
  return (
    <ExerciseLayout number={14}>
      <h3 className="text-2xl font-semibold mt-4">Enunciado</h3>
      <p className="mmt-2 text-sm md:text-base lg:text-lg">
        Para jugar al chinchón con un único mazo de cartas españolas, el número
        de jugadores puede ser: dos, tres o cuatro. Crear una función que pida
        al usuario informar el número de jugadores, considerando que este puede
        ingresar:
      </p>
      <ul className="list-disc list-inside mt-2 text-sm md:text-base lg:text-lg">
        <li>un valor no válido, por ejemplo, una palabra.</li>
        <li>
          un valor menor a 2, en en cuyo caso, mostrar el mensaje "Debe haber al
          menos 2 jugadores."
        </li>
        <li>
          un valor mayor a 4, en cuyo caso, mostrar el mensaje "Se puede jugar
          con un máximo de 4 jugadores."
        </li>
        <li>un valor válido, en cuyo caso, mostrarlo.</li>
      </ul>

      <h3 className="text-2xl font-semibold mt-4">Solución</h3>
      <CodeBox title="Python">
        <span className="keyword">with</span>{" "}
        <span className="function">open</span>("pregunta.txt", "r+"){" "}
        <span className="keyword">as</span> archivo:
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;pregunta = archivo.
        <span className="function">read</span>() <br />
        &nbsp;&nbsp;&nbsp;&nbsp;<span className="function">print</span>
        (pregunta) <br />
        &nbsp;&nbsp;&nbsp;&nbsp;respuesta ={" "}
        <span className="function">input</span>("Ingrese su respuesta: ")
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;archivo.<span className="function">write</span>
        (respuesta)
      </CodeBox>
    </ExerciseLayout>
  );
}

export default Ejercicio14;
