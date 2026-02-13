import CodeBox from "../../components/CodeBox";
import ExerciseLayout from "../../components/ExerciseLayout";

function Ejercicio29() {
  return (
    <ExerciseLayout number={29}>
      <h3 className="text-2xl font-semibold mt-4">Enunciado</h3>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        Se quiere guardar la información de un grupo de maratonistas. Se
        necesita guardar su nombre, DNI, y todas las maratones que corrió, de la
        cual a su vez se quiere tener el nombre de cada una, el año, el puesto
        en que salió el maratonista, y el tiempo que tardó en terminarla.
      </p>
      <ul className="list-disc list-inside mt-2">
        <li className="mt-2 text-sm md:text-base lg:text-lg">
          Crear el diccionario que represente esta situación. AYUDA: Queremos
          guardar muchos maratonistas, y a su vez, muchas maratones para cada
          maratonista, entonces ¿Qué tipo de dato debería ser el campo que
          guarda todas las maratones? ¿Y qué tipo de dato es la maratón en sí?
        </li>
        <li className="mt-2 text-sm md:text-base lg:text-lg">
          Teniendo una lista de diccionarios de maratonistas, ordenarlos
          alfabéticamente.
        </li>
        <li className="mt-2 text-sm md:text-base lg:text-lg">
          Ordenar las maratones de cada maratonista según el tiempo que tardó en
          completar cada una de forma ascendente
        </li>
      </ul>

      <h3 className="text-2xl font-semibold mt-4">Solución</h3>
      <CodeBox title="Python">
        invitados_1 = ("Ana", "Juan", "Sofía", "Carlos")
        <br />
        invitados_2 = ("Lucía", "Pedro", "Sofía", "Carlos")
        <br />
        lista_completa = []
        <br />
        <br />
        <span className="keyword">def</span> combinar_tuplas(tupla1, tupla2):
        <br />
        &nbsp;&nbsp;invitados_totales = tupla1 + tupla2
        <br />
        &nbsp;&nbsp;<span className="keyword">for</span> i{" "}
        <span className="keyword">in</span> invitados_totales:
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;<span className="keyword">if</span> i{" "}
        <span className="keyword">not in</span> lista_completa:
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;lista_completa.append(i)
        <br />
        &nbsp;&nbsp;<span className="keyword">return</span>{" "}
        tuple(lista_completa)
        <br />
        <br />
        invitados_totales = combinar_tuplas(invitados_1, invitados_2)
        <br />
        <span className="function">print</span>(invitados_totales)
      </CodeBox>
    </ExerciseLayout>
  );
}

export default Ejercicio29;
