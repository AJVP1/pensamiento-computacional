import CodeBox from "../../components/CodeBox";
import ExerciseLayout from "../../components/ExerciseLayout";

function Ejercicio3() {
  return (
    <ExerciseLayout number={3}>
      <h3 className="text-2xl font-semibold mt-4">Enunciado</h3>
      <p className="mt-2">
        Crear una secuencia con números distintos, y luego devolver el elemento
        máximo y el mínimo
      </p>

      <h3 className="text-2xl font-semibold mt-4">Solución</h3>
      <CodeBox title="Python">
        secuencia = [3, 1, 4, 1, 5, 9, 2, 6, 5, 3, 5]
        <br />
        maximo = <span className="function">max</span>(secuencia)
        <br />
        minimo = <span className="function">min</span>(secuencia)
        <br />
        <span className="function">print</span>("Máximo", maximo, "Mínimo:",
        minimo)
      </CodeBox>
    </ExerciseLayout>
  );
}

export default Ejercicio3;
