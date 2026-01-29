import CodeBox from "../../components/CodeBox";
import ExerciseLayout from "../../components/ExerciseLayout";

function Ejercicio5() {
  return (
    <ExerciseLayout number={5}>
      <h3 className="text-2xl font-semibold mt-4">Enunciado</h3>
      <p className="mt-2">
        Crear un programa que le solicite al usuario 5 enteros y muestre por
        pantalla el promedio de ellos. Es muy común usar variables para acumular
        valores.
      </p>

      <h3 className="text-2xl font-semibold mt-4">Solución</h3>
      <CodeBox title="Python">
        numero1 = <span className="function">int</span>(
        <span className="function">input</span>("Ingresa un entero: "))
        <br />
        numero2 = <span className="function">int</span>(
        <span className="function">input</span>("Ingresa un entero: "))
        <br />
        numero3 = <span className="function">int</span>(
        <span className="function">input</span>("Ingresa un entero: "))
        <br />
        numero4 = <span className="function">int</span>(
        <span className="function">input</span>("Ingresa un entero: "))
        <br />
        numero5 = <span className="function">int</span>(
        <span className="function">input</span>("Ingresa un entero: "))
        <br />
        promedio = (numero1 + numero2 + numero3 + numero4 + numero5) /
        <span className="number">5</span>
        <br />
        <span className="function">print</span>("El promedio es:", promedio)
      </CodeBox>
    </ExerciseLayout>
  );
}

export default Ejercicio5;
