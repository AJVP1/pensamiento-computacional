import CodeBox from "../../components/CodeBox";
import ExerciseLayout from "../../components/ExerciseLayout";

function Ejercicio26() {
  return (
    <ExerciseLayout number={26}>
      <h3 className="text-2xl font-semibold mt-4">Enunciado</h3>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        Sol tiene una lista de diccionarios donde guarda todas las películas que
        vió. La información que tiene para cada una es: el nombre de la serie,
        año en que salió, y la puntuación que le puso del 1 al 10. Hace mucho
        que quiere que Tomás empiece a ver las películas que ella considera que
        son las mejores que vio. Hacer una función que reciba el diccionario de
        las películas que vió Sol, y que devuelva una nueva lista de
        diccionarios donde sólo estén las películas que tienen puntaje mayor a
        7.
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

export default Ejercicio26;
