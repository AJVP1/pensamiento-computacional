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
        <span className="keyword">def</span> mostrar_productos(prod, precios):
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;<span className="keyword">for</span> codigo,
        nombre <span className="keyword">in</span> prod.items():
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
        <span className="function">print</span>(codigo, ":", nombre, "- $",
        precios[codigo])
        <br />
        <br />
        <span className="keyword">def</span> pedir_opcion():
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;<span className="keyword">while</span>{" "}
        <span className="keyword">True</span>:<br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
        <span className="keyword">try</span>:<br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;opcion
        = <span className="function">int</span>(input("Ingrese la opción
        (código): ").strip())
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
        <span className="keyword">except</span>{" "}
        <span className="keyword">ValueError</span>:<br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;print("Error:
        ingrese un número entero para la opción.")
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;continue
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
        <span className="keyword">if</span> opcion{" "}
        <span className="keyword">not in</span> productos:
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;print("Error:
        opción no válida. Intente de nuevo.")
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;continue
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
        <span className="keyword">return</span> opcion
        <br />
        <br />
        <span className="keyword">def</span> pedir_cantidad():
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;<span className="keyword">while</span>{" "}
        <span className="keyword">True</span>:<br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
        <span className="keyword">try</span>:<br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;cantidad
        = <span className="function">int</span>(input("Ingrese la cantidad:
        ").strip())
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
        <span className="keyword">except</span>{" "}
        <span className="keyword">ValueError</span>:<br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;print("Error:
        ingrese un número entero para la cantidad.")
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;continue
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
        <span className="keyword">if</span> cantidad &lt;= 0:
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;print("Error:
        la cantidad debe ser mayor que cero.")
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;continue
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
        <span className="keyword">return</span> cantidad
        <br />
        <br />
        mostrar_productos(productos, precios)
        <br />
        opcion = pedir_opcion()
        <br />
        cantidad = pedir_cantidad()
        <br />
        total = precios[opcion] * cantidad
        <br />
        <span className="function">print</span>("Total a pagar:", total)
        <br />
      </CodeBox>
    </ExerciseLayout>
  );
}

export default Ejercicio16;
