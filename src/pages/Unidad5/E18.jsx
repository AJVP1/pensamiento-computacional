import CodeBox from "../../components/CodeBox";
import ExerciseLayout from "../../components/ExerciseLayout";

function Ejercicio18() {
  return (
    <ExerciseLayout number={18}>
      <h3 className="text-2xl font-semibold mt-4">Enunciado</h3>
      <p className="mt-2">
        Agustina está jugando a las cartas con sus amigos. A ella le gusta tener
        las cartas de su mano bien ordenadas. Esto significa que cada vez que
        tiene que agarrar una nueva carta, la quiere agregar a su mano en el
        lugar indicado para no romper el orden. Si se tiene una lista de enteros
        ordenadas de mayor a menor. Hacer una función que según esta lista
        inserte un nuevo entero, manteniendo el orden. Por ejemplo, si la lista
        es [1, 4, 6, 8] y el nuevo número es 7, la función debería devolver [1,
        4, 6, 7, 8].
      </p>

      <h3 className="text-2xl font-semibold mt-4">Solución</h3>
      <CodeBox title="Python">
        numeros = [1, 4, 6, 8]
        <br />
        <br />
        <span className="keyword">def</span> insertar_en_orden(lista, numero):
        <br />
        &nbsp;&nbsp;lista.append(numero)
        <br />
        &nbsp;&nbsp;lista.sort()
        <br />
        &nbsp;&nbsp;<span className="keyword">return</span> lista
        <br />
        <br />
        resultado = insertar_en_orden(numeros, 7)
        <br />
        <span className="function">print</span>(resultado)
      </CodeBox>
    </ExerciseLayout>
  );
}

export default Ejercicio18;
