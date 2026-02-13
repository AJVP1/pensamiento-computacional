import CodeBox from "../../components/CodeBox";
import ExerciseLayout from "../../components/ExerciseLayout";

function Ejercicio24() {
  return (
    <ExerciseLayout number={24}>
      <h3 className="text-2xl font-semibold mt-4">Enunciado</h3>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        En un vivero se guardan las plantas en una lista de diccionario con la
        siguiente información: especie, si necesita luz solar o no, y el precio.
        (OBSERVACIÓN: ¿Qué tipo de dato nos permitía guardar si algo es verdad o
        no?). Ahora se necesita un sistema que guarde las plantas a medida que
        van llegando. Se pide hacer una función que reciba la lista de
        diccionarios de plantas, y los datos de la planta nueva y agregue esa
        planta a la lista de diccionarios.
      </p>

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

export default Ejercicio24;
