import CodeBox from "../../components/CodeBox";
import ExerciseLayout from "../../components/ExerciseLayout";

function Ejercicio8() {
  return (
    <ExerciseLayout number={8}>
      <h3 className="text-2xl font-semibold mt-4">Enunciado</h3>
      <p className="mt-2">
        Se quiere guardar información de los siguientes países: Francia,
        Argentina, Japón, Alemania, Perú.
      </p>
      <ul className="mt-4 list-disc list-inside">
        <li>
          Crear una tupla para cada país que contenga su nombre, su capital y el
          continente donde se encuentra.
        </li>
        <li>Guardar las tuplas en una lista.</li>
        <li>
          Hacer una función que reciba por parámetros la lista, e imprima la
          información de cada país con el siguiente formato: <br /> País: nombre{" "}
          <br /> Capital: capital <br /> Continente: continente.
        </li>
      </ul>

      <h3 className="text-2xl font-semibold mt-4">Solución</h3>
      <CodeBox title="Python">
        esMayor = 5 &gt; 3<br />
        <span className="function">print</span>(esMayor)
      </CodeBox>
    </ExerciseLayout>
  );
}

export default Ejercicio8;
