import CodeBox from "../../components/CodeBox";
import ExerciseLayout from "../../components/ExerciseLayout";

function Ejercicio6() {
  return (
    <ExerciseLayout number={6}>
      <h3 className="text-2xl font-semibold mt-4">Enunciado</h3>
      <p className="mt-2">
        Mostrar las películas que tengan puntaje entre 6 y 8 y cuyo año de
        estreno sea anterior a los 2000.
      </p>

      <h3 className="text-2xl font-semibold mt-4">Solución</h3>
      <p className="mt-2">Para el punto 1.</p>
      <CodeBox title="Python">
        <span className="keyword">def</span> guardar_notas(notas, archivo):
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;<span className="keyword">with</span>{" "}
        open(archivo, "a") <span className="keyword">as</span> f:
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
        <span className="keyword">for</span> nota in notas:
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;linea
        = nota["nombre"] + ";" + nota["apellido"] + ";" + str(nota["dni"]) + ";"
        + str(nota["nota"])
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;f.write(linea
        + "\\n")
      </CodeBox>
      <p className="mt-2">Para el punto 2.</p>
      <CodeBox title="Python">
        <span className="keyword">def</span> contar_aprobados(archivo):
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;aprobados = 0
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;<span className="keyword">with</span>{" "}
        open(archivo, "r") <span className="keyword">as</span> f:
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;for linea in f:
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;nombre,
        apellido, dni, nota = linea.strip().split(";")
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; if int(nota) &gt; 4:
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;<span className="function">return</span>{" "}
        aprobados += 1
        <br />
      </CodeBox>
    </ExerciseLayout>
  );
}

export default Ejercicio6;
