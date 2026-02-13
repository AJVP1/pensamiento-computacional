import CodeBox from "../../components/CodeBox";
import ExerciseLayout from "../../components/ExerciseLayout";

function Ejercicio29() {
  return (
    <ExerciseLayout number={29}>
      <h3 className="text-2xl font-semibold mt-4">Enunciado</h3>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        Se quiere guardar la información de un grupo de maratonistas. Se
        necesita guardar su nombre, DNI, y todas las maratones que corrió, de la
        cual a su vez se quiere tener el nombre de cada una, el año, el puesto
        en que salió el maratonista, y el tiempo que tardó en terminarla.
      </p>
      <ul className="list-disc list-inside mt-2">
        <li className="mt-2 text-sm md:text-base lg:text-lg">
          Crear el diccionario que represente esta situación. AYUDA: Queremos
          guardar muchos maratonistas, y a su vez, muchas maratones para cada
          maratonista, entonces ¿Qué tipo de dato debería ser el campo que
          guarda todas las maratones? ¿Y qué tipo de dato es la maratón en sí?
        </li>
        <li className="mt-2 text-sm md:text-base lg:text-lg">
          Teniendo una lista de diccionarios de maratonistas, ordenarlos
          alfabéticamente.
        </li>
        <li className="mt-2 text-sm md:text-base lg:text-lg">
          Ordenar las maratones de cada maratonista según el tiempo que tardó en
          completar cada una de forma ascendente
        </li>
      </ul>

      <h3 className="text-2xl font-semibold mt-4">Solución</h3>
      <CodeBox title="Python">
        maratonistas = [{"{"}"nombre": "Juan", "DNI": 12345678, "maratones": [{" "}
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
        {"{"}"nombre": "Maratón de Buenos Aires", "año": 2022, "puesto": 5,
        "tiempo": 3.5{"}"}, <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
        {"{"}"nombre": "Maratón de Nueva York", "año": 2021, "puesto": 10,
        "tiempo": 3.8{"}"}, <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
        {"{"}"nombre": "Maratón de Chicago", "año": 2023, "puesto": 3, "tiempo":
        3.2{"}"}]{"}"}, <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{"{"}"nombre": "Maria",
        "DNI": 87654321, "maratones": [ <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
        {"{"}"nombre": "Maratón de Buenos Aires", "año": 2022, "puesto": 15,
        "tiempo": 4.0{"}"}, <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
        {"{"}"nombre": "Maratón de Nueva York", "año": 2021, "puesto": 20,
        "tiempo": 4.5{"}"}, <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
        {"{"}"nombre": "Maratón de Chicago", "año": 2023, "puesto": 8, "tiempo":
        3.9{"}"}]{"}"}
        {"]"} <br />
        <br />
        maratonistas_ordenados = sorted(maratonistas, key=lambda x: x["nombre"])
        <br />
        <span className="function">print</span>(maratonistas_ordenados)
        <br />
        <br />
        <span className="keyword">for</span> maratonista{" "}
        <span className="keyword">in</span> maratonistas:
        <br />
        &nbsp;&nbsp;maratonista["maratones"] = sorted(maratonista["maratones"],
        key=lambda x: x["tiempo"])
        <br />
        &nbsp;&nbsp;<span className="function">print</span>(maratonista)
      </CodeBox>
    </ExerciseLayout>
  );
}

export default Ejercicio29;
