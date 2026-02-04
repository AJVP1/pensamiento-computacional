import CodeBox from "../../components/CodeBox";
import ExerciseLayout from "../../components/ExerciseLayout";

function Ejercicio11() {
  return (
    <ExerciseLayout number={11}>
      <h3 className="text-2xl font-semibold mt-4">Enunciado</h3>
      <p className="mt-2">
        En un almacén están buscando la forma de hacer los cobros más
        automáticamente. Para esto, se nos pide crear una función que reciba un
        número entero que representa lo que hay que cobrar, le pida al usuario
        ingresar un monto, y se vaya mostrando por pantalla cuánto falta para
        completar el pago. Repetir este proceso hasta que la deuda sea 0 o
        menor.
      </p>

      <h3 className="text-2xl font-semibold mt-4">Solución</h3>
      <CodeBox title="Python">
        <span className="keyword">def</span> cobrar(deuda):
        <br />
        &nbsp;&nbsp;<span className="keyword">while</span> deuda &ge; 0:
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;monto = <span className="function">float</span>(
        <span className="function">input</span>("Ingrese el monto a pagar: "))
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;deuda -= monto
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;<span className="function">print</span>("Falta
        por pagar: ", deuda)
        <br />
        <br />
        total_a_cobrar = <span className="function">int</span>(
        <span className="function">input</span>("Ingrese el total a cobrar: "))
        <br />
        cobrar(total_a_cobrar)
      </CodeBox>
    </ExerciseLayout>
  );
}

export default Ejercicio11;
