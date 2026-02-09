import CodeBox from "../../components/CodeBox";
import ExerciseLayout from "../../components/ExerciseLayout";

function Ejercicio9() {
  return (
    <ExerciseLayout number={9}>
      <h3 className="text-2xl font-semibold mt-4">Enunciado</h3>
      <p className="mt-2">
        Una librería tiene un sistema que guarda los nombres de todos los libros
        que tienen en una lista de la siguiente forma: [“El principito”, “It”,
        “Sherlock Holmes”...]. Se quiere saber cuántos libros repetidos tienen.
        Hacer código que imprima para cada título, cuántos ejemplares hay.
        Aclaración: No se sabe la cantidad de elementos que tiene la lista, la
        lista nombrada es solo un ejemplo
      </p>

      <h3 className="text-2xl font-semibold mt-4">Solución</h3>
      <CodeBox title="Python">
        <span className="keyword">for</span> libro{" "}
        <span className="keyword">in</span> lista_libros:
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;<span className="function">print</span>(libro,
        ":", lista_libros.count(libro))
      </CodeBox>
    </ExerciseLayout>
  );
}

export default Ejercicio9;
