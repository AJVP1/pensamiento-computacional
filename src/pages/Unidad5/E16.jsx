import CodeBox from "../../components/CodeBox";
import ExerciseLayout from "../../components/ExerciseLayout";

function Ejercicio16() {
  return (
    <ExerciseLayout number={16}>
      <h3 className="text-2xl font-semibold mt-4">Enunciado</h3>
      <p className="mt-2">
        Hacer una función que reciba dos strings, un string y un substring, es
        decir, que el primero contiene al segundo, se pide devolver el string
        habiendo eliminado el substring del mismo.
      </p>

      <h3 className="text-2xl font-semibold mt-4">Solución</h3>
      <CodeBox title="Python">
        esMayor = 5 &gt; 3<br />
        <span className="function">print</span>(esMayor)
      </CodeBox>
    </ExerciseLayout>
  );
}

export default Ejercicio16;
