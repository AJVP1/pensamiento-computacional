import CodeBox from "../../components/CodeBox";
import ExerciseLayout from "../../components/ExerciseLayout";

function Ejercicio5() {
  return (
    <ExerciseLayout number={5}>
      <h3 className="text-2xl font-semibold mt-4">Enunciado</h3>
      <p className="mt-2">
        Se tiene un archivo csv que contiene información sobre el stock de una
        librería. Se guarda por cada línea, el nombre del producto, el código,
        el precio por unidad y el stock actual, es decir:
        nombre;código;precio;stock. Se pide:
      </p>
      <ul className="list-disc list-inside mt-2 text-sm md:text-base lg:text-lg">
        <li>
          Leer el archivo y mostrarlo en pantalla con el siguiente formato:{" "}
          <br /> Nombre producto: lapiceras <br />
          Código producto: 1234 <br /> Precio por unidad: 50 <br /> Stock: 100
        </li>
        <li>
          Hacer una función que reciba un diccionario que describa una línea del
          archivo y lo agregue, es decir que si se recibe un diccionario del
          tipo:
        </li>
      </ul>

      <h3 className="text-2xl font-semibold mt-4">Solución</h3>
      <p className="mt-2">Para el punto 1.</p>
      <CodeBox title="Python">
        <span className="keyword">with</span> open("texto.txt", "r"){" "}
        <span className="keyword">as</span> archivo:
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;texto = archivo.read()
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;lineas = texto.splitlines()
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;for linea in lineas:
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;nombre, codigo, precio,
        stock = linea.split(";")
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;print("Nombre
        producto:", nombre)
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;print("Código
        producto:", codigo)
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;print("Precio por
        unidad:", precio)
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;print("Stock:", stock)
      </CodeBox>
      <p className="mt-2">Para el punto 2.</p>
      <CodeBox title="Python">
        <span className="keyword">def</span> agregar_producto(producto,
        archivo):
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;linea = producto["nombre"] + ";" +
        producto["codigo"] + ";" + producto["precio"] + ";" + producto["stock"]
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;<span className="keyword">with</span>{" "}
        open(archivo, "a") <span className="keyword">as</span> f:
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;f.write(linea + "\\n")
      </CodeBox>
    </ExerciseLayout>
  );
}

export default Ejercicio5;
