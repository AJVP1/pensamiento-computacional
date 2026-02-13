import CodeBox from "../../components/CodeBox";
import ExerciseLayout from "../../components/ExerciseLayout";

function Ejercicio27() {
  return (
    <ExerciseLayout number={27}>
      <h3 className="text-2xl font-semibold mt-4">Enunciado</h3>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        Un profesor guarda las notas del primer parcial de sus alumnos en una
        lista de diccionarios que guarda la siguiente información:
      </p>
      <ul className="list-disc list-inside mt-2">
        <li className="mt-2 text-sm md:text-base lg:text-lg">
          El nombre del alumno.
        </li>
        <li className="mt-2 text-sm md:text-base lg:text-lg">
          Apellido del alumno.
        </li>
        <li className="mt-2 text-sm md:text-base lg:text-lg">
          Intento del parcial (si es el primer intento, segundo intento, etc).
        </li>
        <li className="mt-2 text-sm md:text-base lg:text-lg">
          Nota del parcial.
        </li>
      </ul>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        Se pide hacer una función que, dado esta lista de diccionarios, devuelva
        el promedio de las notas en la primera oportunidad que rindieron los
        alumnos.
      </p>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        ¿Cómo harían para generalizar la función y que el intento sea
        parametrizable? Es decir, que no solamente sirve para el intento 1, sino
        que también pueda servir para los demás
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

export default Ejercicio27;
