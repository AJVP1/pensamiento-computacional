import CodeBox from "../../components/CodeBox";
import ExerciseLayout from "../../components/ExerciseLayout";

function Ejercicio6() {
  return (
    <ExerciseLayout number={6}>
      <h3 className="text-2xl font-semibold mt-4">Enunciado</h3>
      <p className="mt-2">
        Escribir código que dado dos enteros, determine si la suma de ambos da
        menos que 100. Si la suma de ambos es menor a 100, calcular cuánto falta
        para llegar a 100 y mostrar por pantalla un mensaje con ese valor. Si la
        suma es mayor a 100, mostrar un mensaje diciendo “Llega a 100”.
      </p>

      <h3 className="text-2xl font-semibold mt-4">Solución</h3>
      <CodeBox title="Python">
        numero1 = 45
        <br />
        numero2 = 30
        <br />
        suma = numero1 + numero2
        <br />
        <br />
        <span className="keyword">if</span> suma &lt; 100:
        <br />
        &nbsp;&nbsp;faltante = 100 - suma
        <br />
        &nbsp;&nbsp;<span className="function">print</span>("Faltan", faltante,
        "para llegar a 100.")
        <br />
        <span className="keyword">else</span>:
        <br />
        &nbsp;&nbsp;<span className="function">print</span>("Llega a 100.")
      </CodeBox>
    </ExerciseLayout>
  );
}

export default Ejercicio6;
