import ExerciseLayout from "../../components/ExerciseLayout";

function Ejercicio7() {
  return (
    <ExerciseLayout number={7}>
      <h3 className="text-2xl font-semibold mt-4">Enunciado</h3>
      <p className="mt-2">
        A lo largo del cuatrimestre vamos a ver cómo podemos darle instrucciones
        a la computadora, a medida que vayamos aprendiendo a programar . Una vez
        visto el tutorial de Replit, realice su primer programa: hacer que se
        imprima por pantalla un “¡Hola mundo!” . Ayuda: escribir print(“¡Hola
        mundo!”) y darle play (Run).
      </p>
      <h3 className="text-2xl font-semibold mt-4">Solución</h3>
      <div class="code-box">
        <div class="code-header">Python</div>
        <pre>
          <code>
            <span className="function">print</span>("¡Hola mundo!")
            <span className="comment"> # ¡Hola mundo!</span>
          </code>
        </pre>
      </div>
    </ExerciseLayout>
  );
}

export default Ejercicio7;
