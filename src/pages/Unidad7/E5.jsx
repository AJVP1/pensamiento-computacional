import CodeBox from "../../components/CodeBox";
import ExerciseLayout from "../../components/ExerciseLayout";

function Ejercicio5() {
  return (
    <ExerciseLayout number={5}>
      <h3 className="text-2xl font-semibold mt-4">Enunciado</h3>
      <p className="mt-2">¿Qué cantidad de películas hay de cada género?</p>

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
