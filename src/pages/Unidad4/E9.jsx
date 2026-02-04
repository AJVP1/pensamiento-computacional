import CodeBox from "../../components/CodeBox";
import ExerciseLayout from "../../components/ExerciseLayout";

function Ejercicio9() {
  return (
    <ExerciseLayout number={9}>
      <h3 className="text-2xl font-semibold mt-4">Enunciado</h3>
      <p className="mt-2">
        Se quiere mejorar el programa para enseñar matemáticas pensado en el
        ejercicio anterior. Ahora se necesita una funcionalidad que permita a
        los niños aprender las tablas. Crear una función que reciba un número
        entero e imprima por pantalla la tabla de ese número del 1 al 10.
      </p>

      <h3 className="text-2xl font-semibold mt-4">Solución</h3>
      <CodeBox title="Python">
        <span className="keyword">def</span> tabla(numero):
        <br />
        <span className="keyword">for</span> i{" "}
        <span className="keyword">in</span>{" "}
        <span className="function">range</span>(1, 11):
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;<span className="function">print</span>("el
        resultado de", numero, "x", i, "es", numero * i)
        <br />
        <br />
        numero = <span className="function">int</span>(
        <span className="function">input</span>("Por favor, ingresa un entero:
        "))
        <br />
        tabla(numero)
      </CodeBox>
    </ExerciseLayout>
  );
}

export default Ejercicio9;
