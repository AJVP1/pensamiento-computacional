import CodeBox from "../../components/CodeBox";
import ExerciseLayout from "../../components/ExerciseLayout";

function Ejercicio4() {
  return (
    <ExerciseLayout number={4}>
      <h3 className="text-2xl font-semibold mt-4">Enunciado</h3>
      <p className="mt-2">Se tiene un archivo con el siguiente texto:</p>
      <p className="mt-2">
        Paco Peco, chico rico, <br />
        insultaba como un loco <br />
        a su tío Federico; <br />
        y éste dijo: Poco a poco, <br />
        Paco Peco, poco pico. Me han dicho que has dicho un dicho <br />
        que han dicho que he dicho yo, <br />
        el que lo ha dicho, mintió, <br />
        y en caso que hubiese dicho <br />
        ese dicho que tú has dicho <br />
        que han dicho que he dicho yo, <br />
        dicho y redicho quedó. <br />
        y estaría muy bien dicho, <br />
        siempre que yo hubiera dicho <br />
        ese dicho que tú has dicho <br />
        que han dicho que he dicho yo.
      </p>
      <p className="mt-2">
        Se pide hacer un programa que pida dos palabras: una que se quiera
        reemplazar y la palabra por la que se quiera reemplazar, cambie el texto
        y lo guarde en el archivo otra vez. Por ejemplo, si la función recibe
        “poco” y “mucho”, reemplaza “poco” por “mucho” todas las veces que
        aparezca en el texto.
      </p>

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
