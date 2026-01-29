import CodeBox from "../../components/CodeBox";
import ExerciseLayout from "../../components/ExerciseLayout";

function Ejercicio3() {
  return (
    <ExerciseLayout number={3}>
      <h3 className="text-2xl font-semibold mt-4">Enunciado</h3>
      <p className="mt-2">
        Crear un programa que le solicite al usuario un entero y determine si es
        par, mostrando por pantalla un mensaje que indique el resultado. Para
        determinar si un número es par o impar, se puede determinar con el uso
        del operador %, les dejamos a ustedes el cómo.
      </p>

      <h3 className="text-2xl font-semibold mt-4">Solución</h3>
      <CodeBox title="Python">
        numero = <span className="function">int</span>(
        <span className="function">input</span>("Por favor, ingresa un entero:
        "))
        <br />
        <span className="keyword">if</span> numero %
        <span className="number">2</span> == <span className="number">0</span>:
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp; <span className="function">print</span>(
        <span className="string">"El número es par."</span>) <br />
        <span className="keyword">else</span>: <br />
        &nbsp;&nbsp;&nbsp;&nbsp; <span className="function">print</span>(
        <span className="string">"El número es impar."</span>)
      </CodeBox>
    </ExerciseLayout>
  );
}

export default Ejercicio3;
