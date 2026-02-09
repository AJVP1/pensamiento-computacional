import CodeBox from "../../components/CodeBox";
import ExerciseLayout from "../../components/ExerciseLayout";

function Ejercicio12() {
  return (
    <ExerciseLayout number={12}>
      <h3 className="text-2xl font-semibold mt-4">Enunciado</h3>
      <p className="mt-2">
        Se quiere hacer un sistema en la facultad para que un alumno pueda ir
        guardando las materias que va haciendo. Para eso, crear una función que
        le pregunte al usuario la materia que quiere almacenar, e ir guardando
        la información en una lista hasta que ingrese una 'X'. ¿Qué funciones de
        listas no permiten insertar en una lista?
      </p>

      <h3 className="text-2xl font-semibold mt-4">Solución</h3>
      <CodeBox title="Python">
        materias = []
        <br />
        <br />
        <span className="keyword">while</span> True:
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;materia ={" "}
        <span className="function">input</span>( "Ingrese una materia (x para
        terminar): ")
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;<span className="keyword">if</span> materia ==
        "x":
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
        <span className="keyword">break</span>
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;materias.append(materia)
      </CodeBox>
    </ExerciseLayout>
  );
}

export default Ejercicio12;
