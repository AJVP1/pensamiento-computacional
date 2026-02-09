import CodeBox from "../../components/CodeBox";
import ExerciseLayout from "../../components/ExerciseLayout";

function Ejercicio8() {
  return (
    <ExerciseLayout number={8}>
      <h3 className="text-2xl font-semibold mt-4">Enunciado</h3>
      <p className="mt-2">
        Se quiere guardar información de los siguientes países: Francia,
        Argentina, Japón, Alemania, Perú.
      </p>
      <ul className="mt-4 list-disc list-inside">
        <li>
          Crear una tupla para cada país que contenga su nombre, su capital y el
          continente donde se encuentra.
        </li>
        <li>Guardar las tuplas en una lista.</li>
        <li>
          Hacer una función que reciba por parámetros la lista, e imprima la
          información de cada país con el siguiente formato: <br /> País: nombre{" "}
          <br /> Capital: capital <br /> Continente: continente.
        </li>
      </ul>

      <h3 className="text-2xl font-semibold mt-4">Solución</h3>
      <CodeBox title="Python">
        francia = ("Francia", "París", "Europa")
        <br />
        argentina = ("Argentina", "Buenos Aires", "América")
        <br />
        japon = ("Japón", "Tokio", "Asia")
        <br />
        alemania = ("Alemania", "Berlín", "Europa")
        <br />
        peru = ("Perú", "Lima", "América")
        <br />
        <br />
        paises = [francia, argentina, japon, alemania, peru]
        <br />
        <br />
        <span className="keyword">def</span> imprimir_paises(lista):
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;<span className="keyword">for</span> pais{" "}
        <span className="keyword">in</span> lista:
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;nombre, capital,
        continente = pais
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;print("País:", nombre)
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;print("Capital:",
        capital)
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;print("Continente:",
        continente)
        <br />
        <br />
        imprimir_paises(paises)
      </CodeBox>
    </ExerciseLayout>
  );
}

export default Ejercicio8;
