import CodeBox from "../../components/CodeBox";
import ExerciseLayout from "../../components/ExerciseLayout";

function Ejercicio17() {
  return (
    <ExerciseLayout number={17}>
      <h3 className="text-2xl font-semibold mt-4">Enunciado</h3>
      <p className="mt-2">
        Un chef está armando una lista de supermercado con todos los
        ingredientes que hay que comprar. Sólo quiere agregar un ingrediente a
        la lista si no lo escribió antes, así no tiene repetidos. Hacer un
        programa que inserte un nuevo elemento en una lista de strings,
        solamente si el elemento que se desea insertar no se encuentra en la
        lista. La lista de ingredientes la podemos pensar como una lista de
        strings. <br />
        Ejemplo:
        <br />
        ingredientes: ["tomate", "cebolla", "ajo", "pimiento"] <br />
        nuevo_ingrediente: "tomate" <br />
        resultado: "El ingrediente ya se encuentra en la lista" <br />
        nuevo_ingrediente: "carne" <br />
        resultado: ["tomate", "cebolla", "ajo", "pimiento", "carne"]
      </p>

      <h3 className="text-2xl font-semibold mt-4">Solución</h3>
      <CodeBox title="Python">
        esMayor = 5 &gt; 3<br />
        <span className="function">print</span>(esMayor)
      </CodeBox>
    </ExerciseLayout>
  );
}

export default Ejercicio17;
