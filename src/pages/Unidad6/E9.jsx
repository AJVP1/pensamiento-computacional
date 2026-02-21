import CodeBox from "../../components/CodeBox";
import ExerciseLayout from "../../components/ExerciseLayout";

function Ejercicio9() {
  return (
    <ExerciseLayout number={9}>
      <h3 className="text-2xl font-semibold mt-4">Enunciado</h3>
      <p className="mmt-2 text-sm md:text-base lg:text-lg">
        Se quiere hacer un programa para pedirle al usuario que ingrese un
        número entero, y en caso de que el valor ingresado no sea un número
        entero, mostrarle un mensaje apropiado.
      </p>
      <ul className="list-disc list-inside mt-2 text-sm md:text-base lg:text-lg">
        <li>Realizarlo utilizando isnumeric(). ¿Qué limitaciones encuentra?</li>
        <li>Realizarlo utilizando try/ except.</li>
      </ul>

      <h3 className="text-2xl font-semibold mt-4">Solución</h3>
      <p className="mmt-2 text-sm md:text-base lg:text-lg">
        Para la primera parte, utilizando isnumeric(), el programa podría ser el
        siguiente:
      </p>
      <CodeBox title="Python">
        numero = input("Ingrese un número entero: ") <br />
        <span className="keyword">if</span> numero.isnumeric(): <br />
        &nbsp;&nbsp;&nbsp;&nbsp;print("El número ingresado es:", numero) <br />
        <span className="keyword">else</span>: <br />
        &nbsp;&nbsp;&nbsp;&nbsp;print("Error: El valor ingresado no es un número
        entero.")
      </CodeBox>
      <p className="mmt-2 text-sm md:text-base lg:text-lg">
        La limitación de este método es que no considera números negativos ni
        decimales, ya que isnumeric() solo devuelve True para cadenas que
        contienen dígitos numéricos positivos.
      </p>
      <p className="mmt-2 text-sm md:text-base lg:text-lg">
        Para la segunda parte, utilizando try/ except, el programa podría ser el
        siguiente:
      </p>
      <CodeBox title="Python">
        <span className="keyword">try</span>: <br />
        &nbsp;&nbsp;&nbsp;&nbsp;numero = <span className="function">int</span>(
        input("Ingrese un número entero: ") ) <br />
        &nbsp;&nbsp;&nbsp;&nbsp;print("El número ingresado es:", numero) <br />
        <span className="keyword">except</span> ValueError: <br />
        &nbsp;&nbsp;&nbsp;&nbsp;print("Error: El valor ingresado no es un número
        entero.")
      </CodeBox>
    </ExerciseLayout>
  );
}

export default Ejercicio9;
