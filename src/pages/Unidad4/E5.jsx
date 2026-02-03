import CodeBox from "../../components/CodeBox";
import ExerciseLayout from "../../components/ExerciseLayout";

function Ejercicio5() {
  return (
    <ExerciseLayout number={5}>
      <h3 className="text-2xl font-semibold mt-4">Enunciado</h3>
      <p className="mt-2">
        Crear el programa al que sea imposible ganarle en el juego de “Piedra,
        papel o tijera”. Cada elemento va a ser representado con una letra: R
        para piedra, P para papel y T para tijera.
      </p>

      <h3 className="text-2xl font-semibold mt-4">Solución</h3>
      <CodeBox title="Python">
        <span className="function">print</span>("Juguemos")
        <br />
        usuario = <span className="function">input</span>("Elige R, P o T: ")
        <br />
        <br />
        <span className="keyword">while</span> usuario{" "}
        <span className="keyword">not in</span> ['R', 'P', 'T']:
        <br />
        &nbsp;&nbsp;<span className="function">print</span>("Elección inválida.
        Por favor elige R, P o T.")
        <br />
        &nbsp;&nbsp;usuario = <span className="function">input</span>()
        <br />
        &nbsp;&nbsp;<span className="keyword">if</span> usuario == 'R':
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;computadora = 'P' # Papel gana a piedra
        <br />
        &nbsp;&nbsp;<span className="keyword">elif</span> usuario == 'P':
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;computadora = 'T' # Tijera gana a papel
        <br />
        &nbsp;&nbsp;<span className="keyword">else</span>: # usuario == 'T'
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;computadora = 'R' # Piedra gana a tijera
        <br />
        <br />
        <span className="function">print</span>("Tú elegiste:", usuario)
        <br />
        <span className="function">print</span>("La computadora eligió:",
        computadora)
        <br />
        <span className="function">print</span>("¡La computadora gana siempre!")
      </CodeBox>
    </ExerciseLayout>
  );
}

export default Ejercicio5;
