import CodeBox from "../../components/CodeBox";
import ExerciseLayout from "../../components/ExerciseLayout";

function Ejercicio3() {
  return (
    <ExerciseLayout number={3}>
      <h3 className="text-2xl font-semibold mt-4">Enunciado</h3>
      <p className="mt-2">
        Mostrar sólo el director y el género de todas las películas.
      </p>

      <h3 className="text-2xl font-semibold mt-4">Solución</h3>
      <CodeBox title="Python">
        <span className="keyword">with</span> open("compras.txt", "w"){" "}
        <span className="keyword">as</span> archivo:
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;producto = input("¿Qué producto necesita
        comprar? ")
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;archivo.
        <span className="function">write</span>(producto + "\\n") <br />
        &nbsp;&nbsp;&nbsp;&nbsp; <span className="keyword">while</span> producto
        != "X":
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;producto = input( "¿Qué
        producto necesita comprar? " ) <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;archivo.
        <span className="function">write</span>(producto + "\\n")
      </CodeBox>
    </ExerciseLayout>
  );
}

export default Ejercicio3;
