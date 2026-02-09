import CodeBox from "../../components/CodeBox";
import ExerciseLayout from "../../components/ExerciseLayout";

function Ejercicio22() {
  return (
    <ExerciseLayout number={22}>
      <h3 className="text-2xl font-semibold mt-4">Enunciado</h3>
      <p className="mt-2">
        Un matrimonio está organizando una fiesta y tiene que armar una lista de
        invitados. Cada uno tiene su propia tupla y guarda en ella a todos los
        que quiere invitar.
      </p>
      <p className="mt-2">
        Cuando ya tienen a todos los invitados tienen que juntar sus tuplas,
        para eso se necesita una función que a partir de dos tuplas cree una
        sola que sea la combinación de ambas tuplas.
      </p>

      <h3 className="text-2xl font-semibold mt-4">Solución</h3>
      <CodeBox title="Python">
        esMayor = 5 &gt; 3<br />
        <span className="function">print</span>(esMayor)
      </CodeBox>
    </ExerciseLayout>
  );
}

export default Ejercicio22;
