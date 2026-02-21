import CodeBox from "../../components/CodeBox";
import ExerciseLayout from "../../components/ExerciseLayout";

function Ejercicio10() {
  return (
    <ExerciseLayout number={10}>
      <h3 className="text-2xl font-semibold mt-4">Enunciado</h3>
      <p className="mmt-2 text-sm md:text-base lg:text-lg">
        Crear una función, utilizando el punto anterior, que le pida al usuario
        un número entero. Utilizarla para calcular el producto entre dos números
        enteros ingresados.
      </p>

      <h3 className="text-2xl font-semibold mt-4">Solución</h3>
      <CodeBox title="Python">
        <span className="keyword">def</span> pedir_entero(): <br />
        &nbsp;&nbsp;&nbsp;&nbsp; <span className="keyword">while</span>{" "}
        <span className="keyword">True</span>: <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;numero = input( "Ingrese
        un número entero: ") <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{" "}
        <span className="keyword">try</span>: <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;return
        <span className="function">int</span>(numero) <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{" "}
        <span className="keyword">except</span>
        ValueError: <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;print("Error: El valor
        ingresado no es un número entero. Intente de nuevo.") <br />
        <br />
        numero1 = pedir_entero() <br />
        numero2 = pedir_entero() <br />
        producto = numero1 * numero2 <br />
        print("El producto de", numero1, "y", numero2, "es:", producto)
      </CodeBox>
    </ExerciseLayout>
  );
}

export default Ejercicio10;
