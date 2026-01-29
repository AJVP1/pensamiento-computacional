import CodeBox from "../../components/CodeBox";
import ExerciseLayout from "../../components/ExerciseLayout";

function Ejercicio6() {
  return (
    <ExerciseLayout number={6}>
      <h3 className="text-2xl font-semibold mt-4">Enunciado</h3>
      <p className="mt-2">
        Crear una función que reciba un número y muestre el anterior y el
        siguiente.
      </p>

      <h3 className="text-2xl font-semibold mt-4">Solución</h3>
      <CodeBox title="Python">
        <span className="keyword">def</span> mostrar_anteriorsiguiente(n):
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;anterior = n - <span className="number">1</span>
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;siguiente = n +<span className="number">
          1
        </span>{" "}
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;<span className="function">print</span>
        ("Anterior:", anterior) <br />
        &nbsp;&nbsp;&nbsp;&nbsp;<span className="function">print</span>
        ("Siguiente:", siguiente) <br />
        <br />
        mostrar_anteriorsiguiente(<span className="number">5</span>)
        <span className="comment">
          # Muestra "Anterior: 4" y "Siguiente: 6"
        </span>
      </CodeBox>
    </ExerciseLayout>
  );
}

export default Ejercicio6;
