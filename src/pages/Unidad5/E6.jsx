import CodeBox from "../../components/CodeBox";
import ExerciseLayout from "../../components/ExerciseLayout";

function Ejercicio6() {
  return (
    <ExerciseLayout number={6}>
      <h3 className="text-2xl font-semibold mt-4">Enunciado</h3>
      <p className="mt-2">
        Hacer una lista con 5 nombres, y realizar las siguientes actividades con
        la misma:
      </p>
      <ul className="mt-4 list-disc list-inside">
        <li>
          Cambiar el último elemento de la lista y cambiar el último nombre por
          “Juan”. Olvidándonos de que sabemos que tiene 5 elementos, ¿Cómo
          podría saber cuál es el último elemento si no sé la longitud?
        </li>
        <li>
          Devolver el nombre que esté a dos posiciones del final. ¿Cómo hacemos
          para que nos funcione para cualquier lista y no solo para la que tenga
          5 elementos?
        </li>
        <li>Recorrer la lista e imprimir cada nombre por pantalla.</li>
        <li>Recorrer la lista e imprimir cada nombre por pantalla.</li>
      </ul>

      <h3 className="text-2xl font-semibold mt-4">Solución</h3>
      <CodeBox title="Python">
        esMayor = 5 &gt; 3<br />
        <span className="function">print</span>(esMayor)
      </CodeBox>
    </ExerciseLayout>
  );
}

export default Ejercicio6;
