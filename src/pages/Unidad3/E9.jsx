import CodeBox from "../../components/CodeBox";
import ExerciseLayout from "../../components/ExerciseLayout";

function Ejercicio9() {
  return (
    <ExerciseLayout number={9}>
      <h3 className="text-2xl font-semibold mt-4">Enunciado</h3>
      <p className="mt-2">
        Pedirle nombre y apellido por separado e imprimir “Apellido, Nombre”.
        Este proceso se llama concatenar cadenas.
      </p>

      <h3 className="text-2xl font-semibold mt-4">Solución</h3>
      <CodeBox title="Python">
        nombre = <span className="function">input</span>("Ingresa tu nombre: ")
        <br />
        apellido = <span className="function">input</span>("Ingresa tu apellido:
        ")
        <br />
        <span className="function">print&#40;</span>f"&#123;apellido&#125;,
        &#123;nombre&#125;"&#41;
        <span className="comment"> # Pérez, Juan</span>
      </CodeBox>
    </ExerciseLayout>
  );
}

export default Ejercicio9;
