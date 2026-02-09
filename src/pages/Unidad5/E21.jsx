import CodeBox from "../../components/CodeBox";
import ExerciseLayout from "../../components/ExerciseLayout";

function Ejercicio21() {
  return (
    <ExerciseLayout number={21}>
      <h3 className="text-2xl font-semibold mt-4">Enunciado</h3>
      <p className="mt-2">
        Un matrimonio está organizando una fiesta y tiene que armar una lista de
        invitados. Cada uno tiene su propia tupla y guarda en ella a todos los
        que quiere invitar.
      </p>
      <p className="mt-2">
        Si alguien cancela tienen que sacarlo de la tupla. Hacer una función que
        reciba la tupla y un nombre, y devuelva una nueva tupla sin el nombre
        pasado por parámetro. Las tuplas son inmutables, entonces ¿Cómo podemos
        hacer para “eliminar” un elemento de una tupla? Recordemos que las
        tuplas tienen definido el operador +, pero no el operador -.
      </p>

      <h3 className="text-2xl font-semibold mt-4">Solución</h3>
      <CodeBox title="Python">
        invitados = ("Ana", "Juan", "Sofía", "Carlos")
        <br />
        <br />
        <span className="keyword">def</span> eliminar_invitado(tupla, nombre):
        <br />
        &nbsp;&nbsp;x = list(tupla)
        <br />
        &nbsp;&nbsp;x.remove(nombre)
        <br />
        &nbsp;&nbsp;<span className="keyword">return</span> tuple(x)
        <br />
        <br />
        nueva_lista = eliminar_invitado(invitados, "Sofía")
        <br />
        <span className="function">print</span>(nueva_lista)
      </CodeBox>
    </ExerciseLayout>
  );
}

export default Ejercicio21;
