import CodeBox from "../../components/CodeBox";
import ExerciseLayout from "../../components/ExerciseLayout";

function Ejercicio27() {
  return (
    <ExerciseLayout number={27}>
      <h3 className="text-2xl font-semibold mt-4">Enunciado</h3>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        Un profesor guarda las notas del primer parcial de sus alumnos en una
        lista de diccionarios que guarda la siguiente información:
      </p>
      <ul className="list-disc list-inside mt-2">
        <li className="mt-2 text-sm md:text-base lg:text-lg">
          El nombre del alumno.
        </li>
        <li className="mt-2 text-sm md:text-base lg:text-lg">
          Apellido del alumno.
        </li>
        <li className="mt-2 text-sm md:text-base lg:text-lg">
          Intento del parcial (si es el primer intento, segundo intento, etc).
        </li>
        <li className="mt-2 text-sm md:text-base lg:text-lg">
          Nota del parcial.
        </li>
      </ul>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        Se pide hacer una función que, dado esta lista de diccionarios, devuelva
        el promedio de las notas en la primera oportunidad que rindieron los
        alumnos.
      </p>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        ¿Cómo harían para generalizar la función y que el intento sea
        parametrizable? Es decir, que no solamente sirve para el intento 1, sino
        que también pueda servir para los demás
      </p>

      <h3 className="text-2xl font-semibold mt-4">Solución</h3>
      <CodeBox title="Python">
        notas = [ <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{"{"}"nombre": "Ana",
        "apellido": "García", "intento": 1, "nota": 8.5{"}"},
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{"{"}"nombre": "Juan",
        "apellido": "Pérez", "intento": 1, "nota": 7.0{"}"},
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{"{"}"nombre": "Sofía",
        "apellido": "López", "intento": 2, "nota": 9.0{"}"},
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{"{"}"nombre": "Carlos",
        "apellido": "Gómez", "intento": 1, "nota": 6.5{"}"},
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{"{"}"nombre": "Lucía",
        "apellido": "Martínez", "intento": 2, "nota": 8.0{"}"}
        <br />
        ] <br /> <br />
        <span className="keyword">def</span> promedio_primer_intento(notas):
        <br />
        &nbsp;&nbsp;total = 0
        <br />
        &nbsp;&nbsp;contador = 0
        <br />
        &nbsp;&nbsp;<span className="keyword">for</span> nota{" "}
        <span className="keyword">in</span> notas:
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;<span className="keyword">if </span>
        nota["intento"] == 1:
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;total += nota["nota"]
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;contador += 1
        <br />
        &nbsp;&nbsp;<span className="keyword">return</span> total / contador
        <br />
        <br />
        promedio = promedio_primer_intento(notas)
        <br />
        <span className="function">print</span>(promedio) <br /> <br />
        <span className="keyword">def</span> promedio_intento(notas, intento):
        <br />
        &nbsp;&nbsp;total = 0
        <br />
        &nbsp;&nbsp;contador = 0
        <br />
        &nbsp;&nbsp;<span className="keyword">for</span> nota{" "}
        <span className="keyword">in</span> notas:
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;<span className="keyword">if </span>
        nota["intento"] == intento:
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;total += nota["nota"]
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;contador += 1
        <br />
        &nbsp;&nbsp;<span className="keyword">return</span> total / contador
        <br />
        <br />
        promedio_intento_2 = promedio_intento(notas, 2)
        <br />
        <span className="function">print</span>(promedio_intento_2)
      </CodeBox>
    </ExerciseLayout>
  );
}

export default Ejercicio27;
