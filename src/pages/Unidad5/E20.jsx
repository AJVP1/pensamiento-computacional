import CodeBox from "../../components/CodeBox";
import ExerciseLayout from "../../components/ExerciseLayout";

function Ejercicio20() {
  return (
    <ExerciseLayout number={20}>
      <h3 className="text-2xl font-semibold mt-4">Enunciado</h3>
      <p className="mt-2">
        Manuel y su pareja armaron una lista numerada con las actividades de
        mantenimiento de la casa. Decidieron dividirse las tareas, a Manuel le
        tocó hacer todas las actividades con número par, por eso necesitamos
        hacer una función que reciba una lista de enteros, y devuelva otra lista
        que solamente contenga números pares, que vienen a ser las tareas de
        Manuel.
      </p>

      <h3 className="text-2xl font-semibold mt-4">Solución</h3>
      <CodeBox title="Python">
        esMayor = 5 &gt; 3<br />
        <span className="function">print</span>(esMayor)
      </CodeBox>
    </ExerciseLayout>
  );
}

export default Ejercicio20;
