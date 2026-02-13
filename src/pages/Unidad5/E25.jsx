import CodeBox from "../../components/CodeBox";
import ExerciseLayout from "../../components/ExerciseLayout";

function Ejercicio25() {
  return (
    <ExerciseLayout number={25}>
      <h3 className="text-2xl font-semibold mt-4">Enunciado</h3>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        Se representa un ticket de supermercado como una lista de diccionarios,
        donde cada diccionario tiene la siguiente información:
      </p>
      <ul className="list-disc list-inside mt-2">
        <li className="mt-2 text-sm md:text-base lg:text-lg">
          El nombre del producto.
        </li>
        <li className="mt-2 text-sm md:text-base lg:text-lg">
          La cantidad comprada de ese producto.
        </li>
        <li className="mt-2 text-sm md:text-base lg:text-lg">
          El precio unitario del producto.
        </li>
      </ul>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        Se pide hacer una función que reciba el ticket y devuelva el monto total
        a pagar.
      </p>

      <h3 className="text-2xl font-semibold mt-4">Solución</h3>
      <CodeBox title="Python">
        ticket = [ <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{"{"}"producto":
        "Leche", "cantidad": 2, "precio_unitario": 50.0{"}"},
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{"{"}"producto": "Pan",
        "cantidad": 1, "precio_unitario": 30.0{"}"},
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{"{"}"producto":
        "Huevos", "cantidad": 12, "precio_unitario": 5.0{"}"},
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{"{"}"producto":
        "Queso", "cantidad": 1, "precio_unitario": 80.0{"}"}
        <br />
        ] <br /> <br />
        <span className="keyword">def</span> calcular_total(ticket):
        <br />
        &nbsp;&nbsp;total = 0
        <br />
        &nbsp;&nbsp;<span className="keyword">for</span> item{" "}
        <span className="keyword">in</span> ticket:
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;total += item["cantidad"] *
        item["precio_unitario"]
        <br />
        &nbsp;&nbsp;<span className="keyword">return</span> total
        <br />
        <br />
        total_a_pagar = calcular_total(ticket)
        <br />
        <span className="function">print</span>(total_a_pagar)
      </CodeBox>
    </ExerciseLayout>
  );
}

export default Ejercicio25;
