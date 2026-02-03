import CodeBox from "../../components/CodeBox";
import ExerciseLayout from "../../components/ExerciseLayout";

function Ejercicio8() {
  return (
    <ExerciseLayout number={8}>
      <h3 className="text-2xl font-semibold mt-4">Enunciado</h3>
      <p className="mt-2">
        Se quiere hacer un programa para enseñar a unos niños a contar. Crear
        una función que reciba un número entero e imprima por pantalla los
        números del 1 hasta ese número con la estructura de control iterativa
        for
      </p>

      <h3 className="text-2xl font-semibold mt-4">Solución</h3>
      <CodeBox title="Python">
        <span className="keyword">def</span> contar_hasta(n):
        <br />
        &nbsp;&nbsp;<span className="keyword">for</span> i{" "}
        <span className="keyword">in </span>
        <span className="function">range</span>(1, n + 1):
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;<span className="function">print</span>(i)
        <br />
        <br />
        # Ejemplo de uso
        <br />
        contar_hasta(5) # Imprime los números del 1 al 5
      </CodeBox>
    </ExerciseLayout>
  );
}

export default Ejercicio8;
