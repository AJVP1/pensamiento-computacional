import CodeBox from "../../components/CodeBox";
import ExerciseLayout from "../../components/ExerciseLayout";

function Ejercicio12() {
  return (
    <ExerciseLayout number={12}>
      <h3 className="text-2xl font-semibold mt-4">Enunciado</h3>
      <p className="mt-2">
        Escribir código que recorra los números del 1 al 20 y determine para
        cada uno si es par o impar, imprimiendo un mensaje por pantalla en cada
        caso. Es decir, el output esperado sería:
      </p>

      <h3 className="text-2xl font-semibold mt-4">Solución</h3>
      <CodeBox title="Python">
        <span className="keyword">for</span> numero{" "}
        <span className="keyword">in</span>{" "}
        <span className="function">range</span>(1, 21):
        <br />
        &nbsp;&nbsp;<span className="keyword">if</span> numero % 2 == 0:
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;
        <span className="function">print</span>("el número", numero, "es par")
        <br />
        &nbsp;&nbsp;<span className="keyword">else</span>:
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;
        <span className="function">print</span>("el número", numero, "es impar")
      </CodeBox>
    </ExerciseLayout>
  );
}

export default Ejercicio12;
