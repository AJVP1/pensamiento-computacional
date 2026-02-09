import CodeBox from "../../components/CodeBox";
import ExerciseLayout from "../../components/ExerciseLayout";

function Ejercicio7() {
  return (
    <ExerciseLayout number={7}>
      <h3 className="text-2xl font-semibold mt-4">Enunciado</h3>
      <p className="mt-2">
        Se pide ahora crear 3 tuplas como las del ejercicio 5, con un nombre y
        una edad. A continuación, guardarlas en una lista. Pensar, ¿De que nos
        servirá guardar las tuplas en una lista en vez de tenerlas por separado?
      </p>

      <h3 className="text-2xl font-semibold mt-4">Solución</h3>
      <CodeBox title="Python">
        esMayor = 5 &gt; 3<br />
        <span className="function">print</span>(esMayor)
      </CodeBox>
    </ExerciseLayout>
  );
}

export default Ejercicio7;
