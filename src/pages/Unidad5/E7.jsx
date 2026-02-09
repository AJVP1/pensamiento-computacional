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
        persona1 = ("Juan", 25)
        <br />
        persona2 = ("María", 30)
        <br />
        persona3 = ("Pedro", 20)
        <br />
        lista_personas = [persona1, persona2, persona3]
        <br />
        <span className="function">print</span>(lista_personas)
      </CodeBox>

      <p className="mt-4">
        Guardar las tuplas en una lista nos permite organizarlas de manera más
        eficiente y acceder a ellas de forma más sencilla. En lugar de tener
        variables separadas para cada persona, podemos almacenar todas las
        tuplas en una sola lista, lo que facilita la gestión y manipulación de
        los datos. Además, podemos recorrer la lista para realizar operaciones
        sobre cada tupla, como imprimir la información de cada persona o
        realizar cálculos con sus edades.
      </p>
    </ExerciseLayout>
  );
}

export default Ejercicio7;
