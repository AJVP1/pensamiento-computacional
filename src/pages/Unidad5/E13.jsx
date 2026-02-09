import CodeBox from "../../components/CodeBox";
import ExerciseLayout from "../../components/ExerciseLayout";

function Ejercicio13() {
  return (
    <ExerciseLayout number={13}>
      <h3 className="text-2xl font-semibold mt-4">Enunciado</h3>
      <p className="mt-2">
        Se tiene un ticket de supermercado que se puede representar como una
        lista de tuplas (producto, precio).
      </p>
      <ul className="mt-4 list-disc list-inside">
        <li>
          Hacer una función que reciba la lista, calcule y devuelva el total que
          hay que pagar.
        </li>
        <li>
          Ahora se tienen dos tickets. Juntar ambos y volver a calcular el
          total.
        </li>
      </ul>
      <p className="mt-2">
        Un ejemplo de lista puede ser: [(“Detergente”, 123), (“Jabón Líquido”,
        456)] y nos tendría que devolver 579. (No copien y peguen la lista de la
        guía, porque hay caracteres que no los va a reconocer el editor de
        texto).
      </p>

      <h3 className="text-2xl font-semibold mt-4">Solución</h3>
      <CodeBox title="Python">
        esMayor = 5 &gt; 3<br />
        <span className="function">print</span>(esMayor)
      </CodeBox>
    </ExerciseLayout>
  );
}

export default Ejercicio13;
