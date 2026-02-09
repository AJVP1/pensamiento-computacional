import CodeBox from "../../components/CodeBox";
import ExerciseLayout from "../../components/ExerciseLayout";

function Ejercicio19() {
  return (
    <ExerciseLayout number={19}>
      <h3 className="text-2xl font-semibold mt-4">Enunciado</h3>
      <p className="mt-2">
        Santiago armó una lista con el pedido de empanadas de su familia pero
        ahora quiere saber la cantidad de gustos diferentes que tiene que pedir.
        Podemos pensar la lista de empanadas como una lista de strings, entonces
        deberíamos devolver la cantidad de strings diferentes que hay en una
        lista.
      </p>

      <h3 className="text-2xl font-semibold mt-4">Solución</h3>
      <CodeBox title="Python">
        esMayor = 5 &gt; 3<br />
        <span className="function">print</span>(esMayor)
      </CodeBox>
    </ExerciseLayout>
  );
}

export default Ejercicio19;
