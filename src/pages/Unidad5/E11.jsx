import CodeBox from "../../components/CodeBox";
import ExerciseLayout from "../../components/ExerciseLayout";

function Ejercicio11() {
  return (
    <ExerciseLayout number={11}>
      <h3 className="text-2xl font-semibold mt-4">Enunciado</h3>
      <p className="mt-2">
        Se tiene la siguiente lista de palabras: [“entender”, “pueden”,
        “humanos”, “los”, “que”, “código”, “escriben”, ”programadores”,
        “buenos”, “Los”, “entiende.”, “computadora”, “una”, “que”, “código”,
        “escribe”, “tonto”, “Cualquier”]. Hacer una función que reciba una
        lista, y devuelva un string uniendo las palabras desde el final de la
        lista hasta el principio con un “ ” (espacio) entre cada una, para
        formar la frase. (ver funciones de listas y strings).
      </p>

      <h3 className="text-2xl font-semibold mt-4">Solución</h3>
      <CodeBox title="Python">
        <span className="function">def</span> formatear(lista):
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;lista.reverse()
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;<span className="function">print</span>(" "
        <span className="function">join</span>(reverso))
      </CodeBox>
    </ExerciseLayout>
  );
}

export default Ejercicio11;
