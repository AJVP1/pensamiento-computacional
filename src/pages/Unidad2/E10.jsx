import CodeBox from "../../components/CodeBox";
import ExerciseLayout from "../../components/ExerciseLayout";

function Ejercicio10() {
  return (
    <ExerciseLayout number={10}>
      <h3 className="text-2xl font-semibold mt-4">Enunciado</h3>
      <p className="mt-2">
        Vamos con otro un poco más complejo. Para el siguiente programa a
        realizar, se pide hacer dos variables que guarden dentro números, y
        luego sumarlos. El resultado se tendrá que guardar en otra variable, y
        luego imprimir este resultado. Es decir:
      </p>
      <h3 className="text-2xl font-semibold mt-4">Solución</h3>
      <CodeBox title="Python">
        numero1 = <span className="number">8</span>
        <br />
        numero2 = <span className="number">5</span>
        <br />
        suma = numero1 + numero2
        <br />
        <span className="function">print</span>(suma)
        <span className="comment"> # 13</span>
      </CodeBox>
    </ExerciseLayout>
  );
}

export default Ejercicio10;
