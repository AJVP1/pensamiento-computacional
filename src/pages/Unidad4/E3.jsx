import CodeBox from "../../components/CodeBox";
import ExerciseLayout from "../../components/ExerciseLayout";

function Ejercicio3() {
  return (
    <ExerciseLayout number={3}>
      <h3 className="text-2xl font-semibold mt-4">Enunciado</h3>
      <p className="mt-2">
        Repetir pero para la expresión que permite saber si un número es par y
        menor a 10.
      </p>

      <h3 className="text-2xl font-semibold mt-4">Solución</h3>
      <CodeBox title="Python">
        esParYMenor10 = (4 % 2 == 0) and (4 &lt; 10)
        <br />
        <span className="function">print</span>(esParYMenor10)
      </CodeBox>
    </ExerciseLayout>
  );
}

export default Ejercicio3;
