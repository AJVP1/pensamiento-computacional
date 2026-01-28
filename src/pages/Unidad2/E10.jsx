import ExerciseLayout from "../../components/ExerciseLayout";

function Ejercicio10() {
  return (
    <ExerciseLayout number={10}>
      <h3 className="text-2xl font-semibold mt-4">Enunciado</h3>
      <p className="mt-2">
        Vamos con otro un poco más complejo. Para el siguiente programa a
        realizar, se pide hacer dos variables que guarden dentro números, y
        luego sumarlos. El resultado se tendrá que guardar en otra variable, y
        luego imprimir este resultado. Es decir:
      </p>
      <h3 className="text-2xl font-semibold mt-4">Solución</h3>
      <div class="code-box">
        <div class="code-header">Python</div>
        <pre>
          <code>
            numero1 = <span className="number">10</span>
            <br />
            numero2 = <span className="number">20</span>
            <br />
            resultado = numero1 + numero2
            <br />
            <span className="function">print</span>(resultado)
            <span className="comment"> # 30</span>
          </code>
        </pre>
      </div>
    </ExerciseLayout>
  );
}

export default Ejercicio10;
