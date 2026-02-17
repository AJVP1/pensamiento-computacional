import CodeBox from "../../components/CodeBox";
import ExerciseLayout from "../../components/ExerciseLayout";

function Ejercicio8() {
  return (
    <ExerciseLayout number={8}>
      <h3 className="text-2xl font-semibold mt-4">Enunciado</h3>
      <p className="mt-2">
        Santi le fue mostrando colores a sus amigos y cada amigo le fue diciendo
        si le gusta o no. Guardó cada respuesta en un .csv de la siguiente
        manera: nombre;color;le gusta, pero se dió cuenta que no es una forma
        muy práctica de guardarlo, así que lo quiere cambiar. Hacer un programa
        que lea el archivo y lo transforme en un archivo .txt.
      </p>
      <p className="mt-2">
        Es decir que si se tiene un archivo csv de la siguiente forma: <br />
        Agus, verde, sí <br />
        Tomi, rojo, no <br />
        Santi, azul, sí <br />
      </p>
      <p className="mt-2">
        El archivo .txt tiene que quedar así: <br />
        A Agus sí le gusta el verde <br />
        A Tomi no le gusta el rojo <br />
        A Santi sí le gusta el azul <br />
      </p>

      <h3 className="text-2xl font-semibold mt-4">Solución</h3>
      <CodeBox title="Python">
        <span className="keyword">with</span>{" "}
        <span className="function">open</span>("colores.csv", "r"){" "}
        <span className="keyword">as</span> archivo_csv:
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;lineas = archivo_csv.
        <span className="function">read</span>().
        <span className="function">splitlines</span>()
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;<span className="keyword">with</span>{" "}
        <span className="function">open</span>("colores.txt", "w"){" "}
        <span className="keyword">as</span> archivo_txt:
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
        <span className="keyword">for</span> linea{" "}
        <span className="keyword">in</span> lineas:
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;nombre,
        color, gusta = linea.<span className="function">split</span>(",")
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;gusta
        = gusta.<span className="function">strip</span>() <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
        <span className="keyword">if</span>
        gusta == "sí":
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;archivo_txt.
        <span className="function">write</span>( "A " + nombre + " sí le gusta
        el " + color + "\\n")
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
        <span className="keyword">else</span>:
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;archivo_txt.
        <span className="function">write</span>( "A " + nombre + " no le gusta
        el " + color + "\\n")
      </CodeBox>
    </ExerciseLayout>
  );
}

export default Ejercicio8;
