import CodeBox from "../../components/CodeBox";
import ExerciseLayout from "../../components/ExerciseLayout";

function Ejercicio15() {
  return (
    <ExerciseLayout number={15}>
      <h3 className="text-2xl font-semibold mt-4">Enunciado</h3>
      <p className="mmt-2 text-sm md:text-base lg:text-lg">
        Para jugar al truco con un único mazo de cartas españolas, el número de
        jugadores puede ser: dos, cuatro o seis. Crear una función que pida al
        usuario informar el número de jugadores, considerando que este puede
        ingresar:
      </p>
      <ul className="list-disc list-inside mt-2 text-sm md:text-base lg:text-lg">
        <li>un valor no válido, por ejemplo, una palabra.</li>
        <li>
          un valor menor a 2, en en cuyo caso, mostrar el mensaje "Debe haber al
          menos 2 jugadores."
        </li>
        <li>
          un valor mayor a 6, en cuyo caso, mostrar el mensaje "Se puede jugar
          con un máximo de 6 jugadores.".
        </li>
        <li>
          un valor impar, como 3 y 5, en cuyo caso, mostrar el mensaje "Debe
          haber un número par de jugadores.".
        </li>
        <li>un valor válido, en cuyo caso, mostrarlo.</li>
      </ul>

      <h3 className="text-2xl font-semibold mt-4">Solución</h3>
      <CodeBox title="Python">
        <span className="keyword">def</span> pedir_numero_jugadores(): <br />
        &nbsp;&nbsp;&nbsp;&nbsp;<span className="keyword">while</span>{" "}
        <span className="keyword">True</span>: <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
        <span className="keyword">try</span>:<br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;numero
        = <span className="function">int</span>(input("Ingrese el número de
        jugadores (2, 4 o 6): ").strip())
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
        <span className="keyword">except</span>{" "}
        <span className="keyword">ValueError</span>:<br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;print("Error:
        El valor ingresado no es un número entero. Intente de nuevo.")
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;continue
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
        <span className="keyword">if</span> numero &lt; 2:
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;print("Debe
        haber al menos 2 jugadores.")
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;continue
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
        <span className="keyword">elif</span> numero &gt; 6:
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;print("Se
        puede jugar con un máximo de 6 jugadores.")
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;continue
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
        <span className="keyword">elif</span> numero % 2 != 0:
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;print("Debe
        haber un número par de jugadores.")
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;continue
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
        <span className="keyword">else</span>:<br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
        <span className="function">print</span>("Número de jugadores:", numero)
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;return
        numero
      </CodeBox>
    </ExerciseLayout>
  );
}

export default Ejercicio15;
