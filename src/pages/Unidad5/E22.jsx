import CodeBox from "../../components/CodeBox";
import ExerciseLayout from "../../components/ExerciseLayout";

function Ejercicio22() {
  return (
    <ExerciseLayout number={22}>
      <h3 className="text-2xl font-semibold mt-4">Enunciado</h3>
      <p className="mt-2">
        Un matrimonio está organizando una fiesta y tiene que armar una lista de
        invitados. Cada uno tiene su propia tupla y guarda en ella a todos los
        que quiere invitar.
      </p>
      <p className="mt-2">
        Cuando ya tienen a todos los invitados tienen que juntar sus tuplas,
        para eso se necesita una función que a partir de dos tuplas cree una
        sola que sea la combinación de ambas tuplas.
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

export default Ejercicio22;
