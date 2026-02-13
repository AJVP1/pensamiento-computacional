import CodeBox from "../../components/CodeBox";
import ExerciseLayout from "../../components/ExerciseLayout";

function Ejercicio28() {
  return (
    <ExerciseLayout number={28}>
      <h3 className="text-2xl font-semibold mt-4">Enunciado</h3>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        En una fábrica, se hace un chequeo de calidad a los productos antes de
        cada entrega. El resultado del chequeo de la entrega se guarda en una
        lista de diccionarios, donde cada diccionario tiene la siguiente
        información de cada producto:
      </p>
      <ul className="list-disc list-inside mt-2">
        <li className="mt-2 text-sm md:text-base lg:text-lg">
          El nombre del producto.
        </li>
        <li className="mt-2 text-sm md:text-base lg:text-lg">
          Fecha de vencimiento del producto.
        </li>
        <li className="mt-2 text-sm md:text-base lg:text-lg">
          Si el producto pasó el chequeo de calidad o no.
        </li>
      </ul>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        Se pide hacer una función que reciba esta lista de diccionarios y
        elimine todos los productos que no pasaron el chequeo de calidad.
        Devolver en una tupla el diccionario con los elementos eliminados y la
        cantidad de elementos que quedaron en el diccionario.
      </p>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        Dado que la tupla es inmutable y nosotros no podemos ir agregando
        elementos a una tupla, ¿En qué momento deberíamos crear la tupla?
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

export default Ejercicio28;
