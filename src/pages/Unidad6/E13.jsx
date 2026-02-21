import CodeBox from "../../components/CodeBox";
import ExerciseLayout from "../../components/ExerciseLayout";

function Ejercicio13() {
  return (
    <ExerciseLayout number={13}>
      <h3 className="text-2xl font-semibold mt-4">Enunciado</h3>
      <p className="mmt-2 text-sm md:text-base lg:text-lg">
        Crear una función cuyos parámetros sean una lista y un índice de
        posición para mostrar el valor de la lista en esa ubicación.
      </p>
      <ul className="list-disc list-inside mt-2 text-sm md:text-base lg:text-lg">
        <li>
          ¿Qué ocurre si ingreso un índice que se encuentra fuera del rango?
        </li>
        <li>
          Si el valor del índice ingresado se encuentra dentro del rango,
          mostrar el valor. En caso contrario, mostrar un mensaje apropiado para
          dicho error.
        </li>
      </ul>

      <h3 className="text-2xl font-semibold mt-4">Solución</h3>
      <p className="mmt-2 text-sm md:text-base lg:text-lg">
        Para la primera parte, si se ingresa un índice que se encuentra fuera
        del rango, se generará un error de tipo IndexError, indicando que el
        índice está fuera del rango de la lista.
      </p>
      <p className="mmt-2 text-sm md:text-base lg:text-lg">
        Para la segunda parte, el programa podría ser el siguiente:
      </p>
      <p className="mmt-2 text-sm md:text-base lg:text-lg">
        La función podría ser la siguiente:
      </p>
      <CodeBox title="Python">
        <span className="keyword">def</span> mostrar_valor_en_indice(lista,
        indice): <br />
        &nbsp;&nbsp;&nbsp;&nbsp;<span className="keyword">try</span>: <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;valor = lista[indice]{" "}
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
        <span className="function">print</span>("El valor del indice es:",
        valor) <br />
        &nbsp;&nbsp;&nbsp;&nbsp;<span className="keyword">except</span>{" "}
        IndexError: <br />
        &nbsp;&nbsp;&nbsp;&nbsp; <span className="function">print</span>("Error:
        El índice está fuera del rango de la lista.")
      </CodeBox>
      <p className="mmt-2 text-sm md:text-base lg:text-lg">Ejemplo de uso:</p>
      <CodeBox title="Python">
        mi_lista = [10, 20, 30, 40, 50] <br />
        mostrar_valor_en_indice(mi_lista, 2) <br />
        mostrar_valor_en_indice(mi_lista, 5)
      </CodeBox>
    </ExerciseLayout>
  );
}

export default Ejercicio13;
