import CodeBox from "../../components/CodeBox";
import ExerciseLayout from "../../components/ExerciseLayout";

function Ejercicio4() {
  return (
    <ExerciseLayout number={4}>
      <h3 className="text-2xl font-semibold mt-4">Enunciado</h3>
      <p className="mt-2">
        Escribir un programa que le pida a un usuario su año de nacimiento y
        otro año, y le diga qué edad tenía el usuario en el año ingresado.
      </p>

      <h3 className="text-2xl font-semibold mt-4">Solución</h3>
      <CodeBox title="Python">
        año_nacimiento = <span className="function">int</span>(
        <span className="function">input</span>("Por favor, ingresa tu año de
        nacimiento: ")) <br />
        año_consulta = <span className="function">int</span>(
        <span className="function">input</span>("Por favor, ingresa el año en el
        que querés saber tu edad: ")) <br />
        edad = año_consulta - año_nacimiento <br />
        <span className="function">print</span>( f"En el año
        &#123;año_consulta&#125; tenías &#123;edad&#125; años.")
      </CodeBox>
    </ExerciseLayout>
  );
}

export default Ejercicio4;
