import CodeBox from "../../components/CodeBox";
import ExerciseLayout from "../../components/ExerciseLayout";

function Ejercicio5() {
  return (
    <ExerciseLayout number={5}>
      <h3 className="text-2xl font-semibold mt-4">Enunciado</h3>
      <p className="mt-2">
        Crear una tupla que guarde tu nombre y tu edad. Luego, imprimir por
        pantalla tu edad, accediendo al elemento de la tupla que corresponda.
      </p>

      <h3 className="text-2xl font-semibold mt-4">Solución</h3>
      <CodeBox title="Python">
        persona = ("Juan", 25)
        <br />
        edad = persona[1]
        <br />
        <span className="function">print</span>(edad)
      </CodeBox>
    </ExerciseLayout>
  );
}

export default Ejercicio5;
