import CodeBox from "../../components/CodeBox";
import ExerciseLayout from "../../components/ExerciseLayout";

function Ejercicio4() {
  return (
    <ExerciseLayout number={4}>
      <h3 className="text-2xl font-semibold mt-4">Enunciado</h3>
      <p className="mt-2">Mostrar las películas que sean de drama.</p>

      <h3 className="text-2xl font-semibold mt-4">Solución</h3>
      <CodeBox title="Python">
        <span className="keyword">with</span> open("texto.txt", "r+"){" "}
        <span className="keyword">as</span> archivo:
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;texto = archivo.read()
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;palabra = input("¿Qué palabra quiere
        reemplazar?")
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;palabraNueva = input("¿Por qué palabra quiere
        reemplazarla? ")
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;texto = texto.replace(palabra, palabraNueva)
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;archivo.seek(0)
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;archivo.write(texto)
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;archivo.truncate()
      </CodeBox>
    </ExerciseLayout>
  );
}

export default Ejercicio4;
