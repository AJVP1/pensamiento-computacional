import CodeBox from "../../components/CodeBox";
import ExerciseLayout from "../../components/ExerciseLayout";

function Ejercicio2() {
  return (
    <ExerciseLayout number={2}>
      <h3 className="text-2xl font-semibold mt-4">Enunciado</h3>
      <p className="mt-2">
        Repetir el punto anterior pero con la expresión que determina que una
        letra NO es vocal
      </p>

      <h3 className="text-2xl font-semibold mt-4">Solución</h3>
      <CodeBox title="Python">
        esNoVocal = 'b' not in 'aeiou'
        <br />
        <span className="function">print</span>(esNoVocal)
      </CodeBox>
    </ExerciseLayout>
  );
}

export default Ejercicio2;
