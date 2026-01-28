import ExerciseLayout from "../../components/ExerciseLayout";

function Ejercicio8() {
  return (
    <ExerciseLayout number={8}>
      <h3 className="text-2xl font-semibold mt-4">Enunciado</h3>
      <p className="mt-2">
        Esta semana vimos que cuando programamos podemos guardar datos en
        variables. Teniendo en cuenta esto y recordando el concepto de variable
        que se estudió esta semana, guardar el texto “¡Hola mundo!” en una
        variable e imprimir el texto usando esa variable.
      </p>
      <h3 className="text-2xl font-semibold mt-4">Solución</h3>
      <div class="code-box">
        <div class="code-header">Python</div>
        <pre>
          <code>
            oracion = <span className="string">"¡Hola mundo!"</span>
            <br />
            <span className="function">print</span>(oracion)
            <span className="comment"> # ¡Hola mundo!</span>
          </code>
        </pre>
      </div>
    </ExerciseLayout>
  );
}

export default Ejercicio8;
