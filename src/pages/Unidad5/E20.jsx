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
        tareas = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
        <br />
        tareas_manuel = []
        <br />
        <br />
        <span className="keyword">for</span> tarea
        <span className="keyword"> in</span> tareas:
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;<span className="keyword">if</span> tarea % 2 ==
        0:
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;tareas_manuel.append(tarea)
        <br />
        <br />
        <span className="function">print</span>(tareas_manuel)
      </CodeBox>
    </ExerciseLayout>
  );
}

export default Ejercicio20;
