import CodeBox from "../../components/CodeBox";
import ExerciseLayout from "../../components/ExerciseLayout";

function Ejercicio11() {
  return (
    <ExerciseLayout number={11}>
      <h3 className="text-2xl font-semibold mt-4">Enunciado</h3>
      <p className="mmt-2 text-sm md:text-base lg:text-lg">
        Se quiere hacer un programa que le solicite al usuario un número divisor
        y un dividendo, y calcule el cociente entre ellos. AYUDA: Considerar que
        el usuario podría brindar un valor no numérico o un divisor nulo.
      </p>

      <h3 className="text-2xl font-semibold mt-4">Solución</h3>
      <CodeBox title="Python">
        <span className="keyword">while</span>{" "}
        <span className="keyword">True</span>: <br />
        &nbsp;&nbsp;&nbsp;&nbsp;divisor = input("Ingrese el divisor: ") <br />
        &nbsp;&nbsp;&nbsp;&nbsp;dividendo = input("Ingrese el dividendo: "){" "}
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp; <span className="keyword">try</span>: <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;divisor ={" "}
        <span className="function">float</span>(divisor) <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;dividendo ={" "}
        <span className="function">float</span>(dividendo) <br />
        &nbsp;&nbsp;&nbsp;&nbsp; <span className="keyword">except</span>{" "}
        ValueError: <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;print("Error: Ambos valores
        deben ser numéricos. Intente de nuevo.") <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{" "}
        <span className="keyword">continue</span> <br />
        &nbsp;&nbsp;&nbsp;&nbsp; <span className="keyword">if</span> divisor ==
        0: <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;print("Error: El divisor
        no puede ser cero. Intente de nuevo.") <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{" "}
        <span className="keyword">continue</span> <br />
        &nbsp;&nbsp;&nbsp;&nbsp;cociente = dividendo / divisor <br />
        &nbsp;&nbsp;&nbsp;&nbsp;print("El cociente de", dividendo, "entre",
        divisor, "es:", cociente) <br />
        &nbsp;&nbsp;&nbsp;&nbsp; <span className="keyword">break</span>
      </CodeBox>
    </ExerciseLayout>
  );
}

export default Ejercicio11;
