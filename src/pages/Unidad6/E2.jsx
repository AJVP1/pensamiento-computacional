import CodeBox from "../../components/CodeBox";
import ExerciseLayout from "../../components/ExerciseLayout";

function Ejercicio2() {
  return (
    <ExerciseLayout number={2}>
      <h3 className="text-2xl font-semibold mt-4">Enunciado</h3>
      <p className="mt-2mt-2 text-sm md:text-base lg:text-lg">
        En un archivo llamado regalo.txt se tiene la lista de las personas que
        quieren participar en el regalo de cumpleaños de Sol (en cada línea está
        el nombre de una persona). El encargado de organizar el regalo es Ale, y
        quiere saber más información antes de ir a comprarle algo a Sol.
      </p>
      <ul className="list-disc list-inside mt-2 text-sm md:text-base lg:text-lg">
        <li>
          Mostrar por pantalla los nombres de las personas que quieren
          participar en el regalo.
        </li>
        <li>
          Se sabe que quieren poner 1000 pesos por persona por regalo. Hacer una
          función que devuelva cuánto dinero tiene Ale para hacerle el regalo a
          Sol. Es decir si hay 5 personas, la función debería devolver 5000.
        </li>
        <li>
          Tomi sabe que si participa Santi, también participa Tomi. Se pide que
          si Santi está en el archivo de los nombres, se agregue también a Tomi.
        </li>
      </ul>

      <h3 className="text-2xl font-semibold mt-4">Solución</h3>
      <p className="mt-2mt-2 text-sm md:text-base lg:text-lg">
        Para el punto 1.
      </p>
      <CodeBox title="Python">
        <span className="keyword">with</span> open("regalo.txt", "r"){" "}
        <span className="keyword">as</span> archivo:
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;participantes = archivo.
        <span className="function">read</span>().
        <span className="function">splitlines</span>() <br />
        &nbsp;&nbsp;&nbsp;&nbsp;<span className="function">print</span>
        (participantes)
      </CodeBox>

      <p className="mt-2mt-2 text-sm md:text-base lg:text-lg">
        Para el punto 2.
      </p>
      <CodeBox title="Python">
        <span className="keyword">def</span> calcular_dinero(participantes):
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;<span className="keyword">return</span>{" "}
        len(participantes) * 1000
        <br />
        <br />
        dinero_total = calcular_dinero(participantes){" "}
        <span className="comment"># 5000</span>
      </CodeBox>

      <p className="mt-2mt-2 text-sm md:text-base lg:text-lg">
        Para el punto 3.
      </p>
      <CodeBox title="Python">
        <span className="keyword">with</span> open("regalo.txt", "r"){" "}
        <span className="keyword">as</span> archivo:
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;participantes = archivo.
        <span className="function">read</span>().
        <span className="function">splitlines</span>() <br />
        &nbsp;&nbsp;&nbsp;&nbsp;<span className="keyword">if</span> "Santi" in
        participantes:
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;participantes.append("Tomi")
        <br />
        <br />
        <span className="keyword">with</span> open("regalo.txt", "w"){" "}
        <span className="keyword">as</span> archivo:
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;archivo.
        <span className="function">write</span>("\\n".join(participantes))
        <br />
        <br />
      </CodeBox>
    </ExerciseLayout>
  );
}

export default Ejercicio2;
