import CodeBox from "../../components/CodeBox";
import ExerciseLayout from "../../components/ExerciseLayout";

function Ejercicio19() {
  return (
    <ExerciseLayout number={19}>
      <h3 className="text-2xl font-semibold mt-4">Enunciado</h3>
      <p className="mt-2">
        Santiago armó una lista con el pedido de empanadas de su familia pero
        ahora quiere saber la cantidad de gustos diferentes que tiene que pedir.
        Podemos pensar la lista de empanadas como una lista de strings, entonces
        deberíamos devolver la cantidad de strings diferentes que hay en una
        lista.
      </p>

      <h3 className="text-2xl font-semibold mt-4">Solución</h3>
      <CodeBox title="Python">
        lista_empanadas = ["carne", "jamón y queso", "carne", "humita", "jamón y
        queso"]
        <br />
        lista_sin_repetidos = []
        <br />
        <br />
        <span className="keyword">for</span> empanada
        <span className="keyword"> in</span> lista_empanadas:
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;<span className="keyword">if</span> empanada
        <span className="keyword"> not in</span> lista_sin_repetidos:
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;lista_sin_repetidos.append(
        empanada)
        <br />
        <br />
        <br />
        cantidad_gustos = <span className="function">len</span>
        (lista_sin_repetidos)
        <br />
        <span className="function">print</span>("Cantidad de gustos
        diferentes:", cantidad_gustos)
      </CodeBox>
    </ExerciseLayout>
  );
}

export default Ejercicio19;
