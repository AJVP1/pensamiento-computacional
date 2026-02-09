import CodeBox from "../../components/CodeBox";
import ExerciseLayout from "../../components/ExerciseLayout";

function Ejercicio14() {
  return (
    <ExerciseLayout number={14}>
      <h3 className="text-2xl font-semibold mt-4">Enunciado</h3>
      <p className="mt-2">
        Hacer una función que reciba un string y que imprima solamente los
        caracteres que sean vocales.
      </p>

      <h3 className="text-2xl font-semibold mt-4">Solución</h3>
      <CodeBox title="Python">
        texto = "Hola Mundo"
        <br />
        <br />
        <span className="keyword">def</span> imprimir_vocales(texto):
        <br />
        &nbsp;&nbsp;vocales = "aeiouAEIOU"
        <br />
        &nbsp;&nbsp;<span className="keyword">for</span> caracter
        <span className="keyword"> in</span> texto:
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
        <span className="keyword">if</span> caracter
        <span className="keyword"> in</span> vocales:
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
        <span className="function">print</span>(caracter)
        <br /> <br />
        imprimir_vocales(texto)
      </CodeBox>
    </ExerciseLayout>
  );
}

export default Ejercicio14;
