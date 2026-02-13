import CodeBox from "../../components/CodeBox";
import ExerciseLayout from "../../components/ExerciseLayout";

function Ejercicio24() {
  return (
    <ExerciseLayout number={24}>
      <h3 className="text-2xl font-semibold mt-4">Enunciado</h3>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        En un vivero se guardan las plantas en una lista de diccionario con la
        siguiente información: especie, si necesita luz solar o no, y el precio.
        (OBSERVACIÓN: ¿Qué tipo de dato nos permitía guardar si algo es verdad o
        no?). Ahora se necesita un sistema que guarde las plantas a medida que
        van llegando. Se pide hacer una función que reciba la lista de
        diccionarios de plantas, y los datos de la planta nueva y agregue esa
        planta a la lista de diccionarios.
      </p>

      <h3 className="text-2xl font-semibold mt-4">Solución</h3>
      <CodeBox title="Python">
        plantas = {"{"}"Orquidea": {"{"}"Luz solar": True, "precio": 123.45{"}"}
        , <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;"Girasol":{" "}
        {"{"}"Luz solar": True, "precio": 67.89{"}"}, <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;"Lirio":{" "}
        {"{"}"Luz solar": False, "precio": 45.67{"}"}, <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;"Cactus":{" "}
        {"{"}"Luz solar": True, "precio": 89.99{"}"}
        {"}"} <br /> <br />
        <span className="keyword">def</span> agregar_planta(plantas, especie,
        luz_solar, precio):
        <br />
        &nbsp;&nbsp;plantas[especie] = {"{"}"Luz solar": luz_solar, "precio":
        precio{"}"}
        <br />
        <br />
        agregar_planta(plantas, "Margarita", False, 34.56)
      </CodeBox>
    </ExerciseLayout>
  );
}

export default Ejercicio24;
