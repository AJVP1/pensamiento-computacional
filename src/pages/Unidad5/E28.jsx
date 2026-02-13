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
        productos = [ <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{"{"}"nombre": "Producto
        A", "fecha_vencimiento": "2024-12-31", "calidad": True{"}"},
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{"{"}"nombre": "Producto
        B", "fecha_vencimiento": "2023-06-30", "calidad": False{"}"},
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{"{"}"nombre": "Producto
        C", "fecha_vencimiento": "2025-03-15", "calidad": True{"}"},
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{"{"}"nombre": "Producto
        D", "fecha_vencimiento": "2024-01-20", "calidad": False{"}"},
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{"{"}"nombre": "Producto
        E", "fecha_vencimiento": "2023-11-10", "calidad": True{"}"}
        <br />
        ] <br /> <br />
        <span className="keyword">def</span>{" "}
        eliminar_productos_defectuosos(productos):
        <br />
        &nbsp;&nbsp;defectuosos = []
        <br />
        &nbsp;&nbsp;<span className="keyword">for</span> producto{" "}
        <span className="keyword">in</span> productos:
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;<span className="keyword">if </span>
        not producto["calidad"]:
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;defectuosos.append(producto)
        <br />
        &nbsp;&nbsp;productos[:] = [producto{" "}
        <span className="keyword">for</span> producto{" "}
        <span className="keyword">in</span> productos{" "}
        <span className="keyword">if </span>producto["calidad"]]
        <br />
        &nbsp;&nbsp;return (defectuosos, len(productos))
        <br />
        <br />
        resultado = eliminar_productos_defectuosos(productos)
        <br />
        <span className="function">print</span>(resultado)
      </CodeBox>
    </ExerciseLayout>
  );
}

export default Ejercicio28;
