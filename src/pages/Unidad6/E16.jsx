import CodeBox from "../../components/CodeBox";
import ExerciseLayout from "../../components/ExerciseLayout";

function Ejercicio16() {
  return (
    <ExerciseLayout number={16}>
      <h3 className="text-2xl font-semibold mt-4">Enunciado</h3>
      <p className="mmt-2 text-sm md:text-base lg:text-lg">
        El kiosko de la facultad quiere automatizar un letrero que tome datos de
        un programa y le cobre al estudiante. Se tienen dos diccionarios, uno
        con un código y el producto, y otro con el código y el precio de cada
        producto. Se quiere hacer un programa que muestre la información de la
        siguiente forma en la pantalla: <br />
        1: Coca-Cola - $100 <br />
        2: Agua - $50 <br />
        3: Galletitas - $80 <br />
      </p>{" "}
      <p className="mmt-2 text-sm md:text-base lg:text-lg">
        Y le pida al usuario una opción y una cantidad. Luego, debe imprimir el
        total a pagar. Se debe considerar que el usuario podría ingresar una
        opción que no está en el diccionario, o ingresar una opción que no sea
        un número. El usuario debe en esos casos imprimir un mensaje de error
        que sea descriptivo y volver a pedirle al usuario que ingrese una
        opción.
      </p>
      <h3 className="text-2xl font-semibold mt-4">Solución</h3>
      <CodeBox title="Python">
        <span className="keyword">with</span>{" "}
        <span className="function">open</span>("pregunta.txt", "r+"){" "}
        <span className="keyword">as</span> archivo:
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;pregunta = archivo.
        <span className="function">read</span>() <br />
        &nbsp;&nbsp;&nbsp;&nbsp;<span className="function">print</span>
        (pregunta) <br />
        &nbsp;&nbsp;&nbsp;&nbsp;respuesta ={" "}
        <span className="function">input</span>("Ingrese su respuesta: ")
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;archivo.<span className="function">write</span>
        (respuesta)
      </CodeBox>
    </ExerciseLayout>
  );
}

export default Ejercicio16;
