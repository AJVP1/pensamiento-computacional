import CodeBox from "../../components/CodeBox";
import ExerciseLayout from "../../components/ExerciseLayout";

function Ejercicio2() {
  return (
    <ExerciseLayout number={2}>
      <h3 className="text-2xl font-semibold mt-4">Enunciado</h3>
      <p className="mt-2">
        Crear un programa que le solicite al usuario dos números enteros y luego
        imprima por pantalla: la suma de ambos números, la resta de ambos
        números, la multiplicación de ambos números, la división entera de ambos
        números, el resto. Más adelante podríamos crear nuestra propia
        calculadora.
      </p>

      <h3 className="text-2xl font-semibold mt-4">Solución</h3>
      <CodeBox title="Python">
        numero1 = <span className="function">int</span>(
        <span className="function">input</span>("Ingresa el primer entero: "))
        <br />
        numero2 = <span className="function">int</span>(
        <span className="function">input</span>("Ingresa el segundo entero: "))
        <br />
        <span className="function">print</span>(numero1 + numero2){" "}
        <span className="comment"> # Suma</span>
        <br />
        <span className="function">print</span>(numero1 - numero2){" "}
        <span className="comment"> # Resta</span>
        <br />
        <span className="function">print</span>(numero1 * numero2){" "}
        <span className="comment"> # Multiplicación</span>
        <br />
        <span className="function">print</span>(numero1 // numero2){" "}
        <span className="comment"> # División entera</span>
        <br />
        <span className="function">print</span>(numero1 % numero2){" "}
        <span className="comment"> # Resto</span>
      </CodeBox>
    </ExerciseLayout>
  );
}

export default Ejercicio2;
