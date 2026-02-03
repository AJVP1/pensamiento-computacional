import CodeBox from "../../components/CodeBox";
import ExerciseLayout from "../../components/ExerciseLayout";

function Ejercicio4() {
  return (
    <ExerciseLayout number={4}>
      <h3 className="text-2xl font-semibold mt-4">Enunciado</h3>
      <p className="mt-2">
        Crear una función que dado un número, devuelva su valor absoluto. El
        valor absoluto de un número es el mismo número sin considerar el signo.
      </p>

      <h3 className="text-2xl font-semibold mt-4">Solución</h3>
      <CodeBox title="Python">
        <span className="keyword">def</span> valor_absoluto(numero):
        <br />
        &nbsp;&nbsp;<span className="keyword">if</span> numero &lt; 0:
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;return -numero
        <br />
        &nbsp;&nbsp;<span className="keyword">else</span>:
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;return numero
        <br />
        <br />
        # Ejemplo de uso
        <br />
        <span className="function">print</span>(valor_absoluto(-5)) # Imprime 5
        <br />
        <span className="function">print</span>(valor_absoluto(3)) # Imprime 3
      </CodeBox>
    </ExerciseLayout>
  );
}

export default Ejercicio4;
