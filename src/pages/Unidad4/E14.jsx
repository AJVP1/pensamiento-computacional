import CodeBox from "../../components/CodeBox";
import ExerciseLayout from "../../components/ExerciseLayout";

function Ejercicio14() {
  return (
    <ExerciseLayout number={14}>
      <h3 className="text-2xl font-semibold mt-4">Enunciado</h3>
      <p className="mt-2">
        Crear una función que reciba un número entero e imprima los números
        primos entre 0 y el número ingresado. AYUDA: un número es primo cuando
        solamente es divisible por sí mismo y por 1, es decir que para ver si es
        primo hay que ver que el módulo (%) de ese número con los anteriores
        hasta el 1 (sin incluirlo) sea distinto de 0, o sea que no sea
        divisible.
      </p>

      <h3 className="text-2xl font-semibold mt-4">Solución</h3>
      <CodeBox title="Python">
        <span className="keyword">def</span> imprimir_primos(numero):
        <br />
        <br />
        &nbsp;&nbsp;<span className="keyword">if</span> numero &lt; 2:
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;<span className="function">print</span>("No hay
        números primos menores que 2.")
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;<span className="keyword">return</span>
        <br />
        <br />
        &nbsp;&nbsp;<span className="keyword">if</span> numero == 2:
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;<span className="function">print</span>(2)
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;<span className="keyword">return</span>
        <br />
        <br />
        &nbsp;&nbsp;<span className="keyword">for</span> i{" "}
        <span className="keyword">in</span>{" "}
        <span className="function">range</span>(2, numero):
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;<span className="keyword">if</span> numero % i
        == 0:
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
        <span className="keyword">print</span>(i)
        <br />
        <br />
        imprimir_primos(10)
      </CodeBox>
    </ExerciseLayout>
  );
}

export default Ejercicio14;
