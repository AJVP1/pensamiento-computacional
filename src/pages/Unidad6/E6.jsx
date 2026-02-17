import CodeBox from "../../components/CodeBox";
import ExerciseLayout from "../../components/ExerciseLayout";

function Ejercicio6() {
  return (
    <ExerciseLayout number={6}>
      <h3 className="text-2xl font-semibold mt-4">Enunciado</h3>
      <p className="mt-2">
        Una profesora tiene una lista de diccionarios para guardar las notas que
        sacaron sus alumnos en el último parcial que tomó. Cada uno de esos
        diccionarios tiene el nombre del alumno, su apellido, su dni y la nota
        que sacó.
      </p>
      <ul className="list-disc list-inside mt-2 text-sm md:text-base lg:text-lg">
        <li>
          Hacer una función que reciba este diccionario, y guarde las notas en
          un archivo csv, llamados notas.csv
        </li>
        <li>
          Tiempo después de guardar las notas, la profesora quiso saber la
          cantidad de alumnos que aprobaron. Hacer una función que lea el
          archivo creado en el ejercicio anterior, y devolver la cantidad de
          alumnos aprobados (su nota es mayor a 4).
        </li>
      </ul>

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
