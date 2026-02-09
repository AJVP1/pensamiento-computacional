import CodeBox from "../../components/CodeBox";
import ExerciseLayout from "../../components/ExerciseLayout";

function Ejercicio15() {
  return (
    <ExerciseLayout number={15}>
      <h3 className="text-2xl font-semibold mt-4">Enunciado</h3>
      <p className="mt-2">
        Hacer una función que reciba un string y que lo invierta.
      </p>

      <h3 className="text-2xl font-semibold mt-4">Solución</h3>
      <CodeBox title="Python">
        texto = "Hola Mundo"
        <br />
        <span className="keyword">def</span> invertir_texto(texto):
        <br />
        &nbsp;&nbsp;<span className="keyword">return</span> texto[::-1]
        <br />
        <br />
        <span className="function">print</span>(invertir_texto(texto))
      </CodeBox>
    </ExerciseLayout>
  );
}

export default Ejercicio15;
