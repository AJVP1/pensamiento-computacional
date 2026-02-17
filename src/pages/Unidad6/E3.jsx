import CodeBox from "../../components/CodeBox";
import ExerciseLayout from "../../components/ExerciseLayout";

function Ejercicio3() {
  return (
    <ExerciseLayout number={3}>
      <h3 className="text-2xl font-semibold mt-4">Enunciado</h3>
      <p className="mt-2">
        En un hogar se quieren organizar mejor con las compras, por lo que se
        quiere guardar en un archivo la lista de productos que se necesitan para
        la próxima vez que la familia vaya al supermercado. Se pide hacer un
        programa que cree un archivo de compras.txt (Ayuda: abrir el archivo en
        modo w) y le pregunte al usuario qué necesita comprar hasta que ingrese
        una X. Por ejemplo:
      </p>
      <ul className="list-disc list-inside mt-2 text-sm md:text-base lg:text-lg">
        <li>¿Qué producto necesita comprar?</li>
        <li>Leche</li>
        <li>¿Qué producto necesita comprar?</li>
        <li>Arroz</li>
        <li>¿Qué producto necesita comprar?</li>
        <li>Fideos</li>
      </ul>

      <h3 className="text-2xl font-semibold mt-4">Solución</h3>
      <CodeBox title="Python">
        <span className="keyword">with</span> open("compras.txt", "w"){" "}
        <span className="keyword">as</span> archivo:
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;producto = input("¿Qué producto necesita
        comprar? ")
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;archivo.
        <span className="function">write</span>(producto + "\\n") <br />
        &nbsp;&nbsp;&nbsp;&nbsp; <span className="keyword">while</span> producto
        != "X":
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;producto = input( "¿Qué
        producto necesita comprar? " ) <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;archivo.
        <span className="function">write</span>(producto + "\\n")
      </CodeBox>
    </ExerciseLayout>
  );
}

export default Ejercicio3;
