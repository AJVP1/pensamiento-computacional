import CodeBox from "../../components/CodeBox";
import ExerciseLayout from "../../components/ExerciseLayout";

function Ejercicio13() {
  return (
    <ExerciseLayout number={13}>
      <h3 className="text-2xl font-semibold mt-4">Enunciado</h3>
      <p className="mt-2">
        Se tiene una máquina de sacar juguetes que funciona cuando se ingresa
        una determinada cantidad de fichas, y se quiere hacer una función que
        imite ese comportamiento.
      </p>

      <h3 className="text-2xl font-semibold mt-4">Solución</h3>
      <CodeBox title="Python">
        <span className="keyword">def</span> sacar_juguete(fichas):
        <br />
        &nbsp;&nbsp;<span className="keyword">while</span> fichas &lt;= 3:
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;<span className="function">print</span>("Ingresa
        tres fichas para comenzar.")
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;esFicha =
        <span className="function"> input</span>( "Escribe F para ingresar una
        ficha: ")
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;<span className="keyword">if</span> esFicha ==
        "F":
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;fichas += 1
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;<span className="keyword">else</span>:
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
        <span className="function">print</span>("Por favor, solo ingresa fichas
        reales (F).")
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;<span className="function">print</span>("Faltan
        ", 3 - fichas, "fichas.")
        <br />
        <br />
        sacar_juguete(total_fichas)
      </CodeBox>
    </ExerciseLayout>
  );
}

export default Ejercicio13;
