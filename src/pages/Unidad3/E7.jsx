import CodeBox from "../../components/CodeBox";
import ExerciseLayout from "../../components/ExerciseLayout";

function Ejercicio7() {
  return (
    <ExerciseLayout number={7}>
      <h3 className="text-2xl font-semibold mt-4">Enunciado</h3>
      <p className="mt-2">
        Crear una función que una un string y un entero, ambos dentro de un
        string.
      </p>

      <h3 className="text-2xl font-semibold mt-4">Solución</h3>
      <CodeBox title="Python">
        <span className="keyword">def</span> unir_string_entero(cadena, numero):
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;resultado = cadena + numero <br />
        &nbsp;&nbsp;&nbsp;&nbsp;<span className="keyword">return </span>
        resultado
        <br />
        <br />
        texto = unir_string_entero(
        <span className="string">"El número es: "</span>,
        <span className="number">10</span>) <br />
        <span className="comment">
          # texto ahora contiene "El número es: 10"
        </span>
      </CodeBox>
    </ExerciseLayout>
  );
}

export default Ejercicio7;
