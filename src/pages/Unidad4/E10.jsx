import CodeBox from "../../components/CodeBox";
import ExerciseLayout from "../../components/ExerciseLayout";

function Ejercicio10() {
  return (
    <ExerciseLayout number={10}>
      <h3 className="text-2xl font-semibold mt-4">Enunciado</h3>
      <p className="mt-2">
        Crear un programa que le solicite al usuario un entero y lo imprima por
        pantalla. Recordá que podés usar las funciones input (para solicitar
        información) y print para mostrar información.
      </p>

      <h3 className="text-2xl font-semibold mt-4">Solución</h3>
      <CodeBox title="Python">
        numero = <span className="function">int</span>(
        <span className="function">input</span>("Por favor, ingresa un entero:
        "))
        <br />
        <span className="function">print</span>("El número ingresado es:",
        numero)
      </CodeBox>
    </ExerciseLayout>
  );
}

export default Ejercicio10;
