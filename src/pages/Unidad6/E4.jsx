import CodeBox from "../../components/CodeBox";
import ExerciseLayout from "../../components/ExerciseLayout";

function Ejercicio4() {
  return (
    <ExerciseLayout number={4}>
      <h3 className="text-2xl font-semibold mt-4">Enunciado</h3>
      <p className="mt-2">
        Crear una lista con los números del 1 al 10. Acceder con el índice a la
        posición que contiene el número 5, e imprimirlo por pantalla. Recordar
        que el índice de las listas empiezan con 0.
      </p>

      <h3 className="text-2xl font-semibold mt-4">Solución</h3>
      <CodeBox title="Python">
        lista = <span className="function">list</span>(
        <span className="function">range</span>(1, 11))
        <br />
        numeroCinco = lista[4] <br />
        <span className="function">print</span>(numeroCinco)
      </CodeBox>
    </ExerciseLayout>
  );
}

export default Ejercicio4;
