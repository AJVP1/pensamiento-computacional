import ExerciseLayout from "../../components/ExerciseLayout";

function Ejercicio11() {
  return (
    <ExerciseLayout number={11}>
      <h3 className="text-2xl font-semibold mt-4">Enunciado</h3>
      <p className="mt-2">
        ¿Te animás a probar el programa del ejercicio anterior con otras
        operaciones aritméticas y combinándolas? Es decir, probar combinando la
        suma, división, resta y multiplicación. ¿Y con más variables?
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
            numero3 = <span className="number">5</span>
            <br />
            resultado = (numero1 + numero2) / numero3 - numero2 * numero1
            <br />
            <span className="function">print</span>(resultado)
            <span className="comment"> # Resultado de la operación</span>
          </code>
        </pre>
      </div>
    </ExerciseLayout>
  );
}

export default Ejercicio11;
