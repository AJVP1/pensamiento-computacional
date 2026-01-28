import ExerciseLayout from "../../components/ExerciseLayout";

function Ejercicio9() {
  return (
    <ExerciseLayout number={9}>
      <h3 className="text-2xl font-semibold mt-4">Enunciado</h3>
      <p className="mt-2">
        Crear otro programa que guarde un número en una variable, y luego lo
        imprima por pantalla, como hicimos con el “¡Hola mundo!” del ejercicio
        2, sólo que ahora hay que poner el nombre de la variable en lugar del
        “¡Hola mundo!” .
      </p>
      <h3 className="text-2xl font-semibold mt-4">Solución</h3>
      <div class="code-box">
        <div class="code-header">Python</div>
        <pre>
          <code>
            numero = <span className="number">42</span>
            <br />
            <span className="function">print</span>(numero)
            <span className="comment"> # 42</span>
          </code>
        </pre>
      </div>
    </ExerciseLayout>
  );
}

export default Ejercicio9;
