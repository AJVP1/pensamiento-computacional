import CodeBox from "../../components/CodeBox";
import ExerciseLayout from "../../components/ExerciseLayout";

function Ejercicio1() {
  return (
    <ExerciseLayout number={1}>
      <h3 className="text-2xl font-semibold mt-4">Enunciado</h3>
      <p className="mmt-2 text-sm md:text-base lg:text-lg">
        Mostrar la información del DataFrame con el método info(), ¿Cómo se
        llaman y qué tipo de dato tiene cada columna? ¿Cuántos elementos nulos
        hay en cada columna? Interpretar qué información se guarda en esta tabla
        y para qué puede servir.
      </p>

      <h3 className="text-2xl font-semibold mt-4">Solución</h3>
      <CodeBox title="Python">
        <span className="keyword">with</span>{" "}
        <span className="function">open</span>("pregunta.txt", "r+"){" "}
        <span className="keyword">as</span> archivo:
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;pregunta = archivo.
        <span className="function">read</span>() <br />
        &nbsp;&nbsp;&nbsp;&nbsp;<span className="function">print</span>
        (pregunta) <br />
        &nbsp;&nbsp;&nbsp;&nbsp;respuesta ={" "}
        <span className="function">input</span>("Ingrese su respuesta: ")
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;archivo.<span className="function">write</span>
        (respuesta)
      </CodeBox>
    </ExerciseLayout>
  );
}

export default Ejercicio1;
