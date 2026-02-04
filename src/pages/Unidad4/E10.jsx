import CodeBox from "../../components/CodeBox";
import ExerciseLayout from "../../components/ExerciseLayout";

function Ejercicio10() {
  return (
    <ExerciseLayout number={10}>
      <h3 className="text-2xl font-semibold mt-4">Enunciado</h3>
      <p className="mt-2">
        Crear una función que simule un cumpleaños: que dado un entero imprima
        “Que los cumplas feliz” esa cantidad de veces.
      </p>

      <h3 className="text-2xl font-semibold mt-4">Solución</h3>
      <CodeBox title="Python">
        <span className="keyword">def</span> cumpleaños(veces):
        <br />
        &nbsp;&nbsp;<span className="keyword">while</span> veces &lt; 0:
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;numero = <span className="function">int</span>(
        <span className="function">input</span>("Por favor, ingresa un entero:
        "))
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;<span className="keyword">for</span> i
        <span className="keyword"> in</span>{" "}
        <span className="function">range</span>(veces):
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
        <span className="function">print</span>( "Que los cumplas feliz")
        <br />
        <br />
        numero = <span className="function">int</span>(
        <span className="function">input</span>("Por favor, ingresa un entero:
        "))
        <br />
        cumpleaños(numero)
      </CodeBox>
    </ExerciseLayout>
  );
}

export default Ejercicio10;
