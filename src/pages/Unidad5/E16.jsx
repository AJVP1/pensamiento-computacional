import CodeBox from "../../components/CodeBox";
import ExerciseLayout from "../../components/ExerciseLayout";

function Ejercicio16() {
  return (
    <ExerciseLayout number={16}>
      <h3 className="text-2xl font-semibold mt-4">Enunciado</h3>
      <p className="mt-2">
        Hacer una función que reciba dos strings, un string y un substring, es
        decir, que el primero contiene al segundo, se pide devolver el string
        habiendo eliminado el substring del mismo.
      </p>

      <h3 className="text-2xl font-semibold mt-4">Solución</h3>
      <CodeBox title="Python">
        texto = "Hola Mundo"
        <br />
        substring = "Mundo"
        <br />
        <br />
        <span className="keyword">def</span> eliminar_substring(texto,
        substring):
        <br />
        &nbsp;&nbsp;return texto.replace(substring, "")
        <br />
        <br />
        <span className="function">print</span>( eliminar_substring(texto,
        substring))
      </CodeBox>
    </ExerciseLayout>
  );
}

export default Ejercicio16;
