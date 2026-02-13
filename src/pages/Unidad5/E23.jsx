import CodeBox from "../../components/CodeBox";
import ExerciseLayout from "../../components/ExerciseLayout";

function Ejercicio23() {
  return (
    <ExerciseLayout number={23}>
      <h3 className="text-2xl font-semibold mt-4">Enunciado</h3>
      <p className="mt-2 text-sm md:text-base lg:text-lg">
        En una escuela se quiere tener un sistema para guardar la información de
        sus estudiantes para tener mejor organizado sus datos.
      </p>
      <ul className="list-disc list-inside mt-2">
        <li className="mt-2 text-sm md:text-base lg:text-lg">
          Crear un diccionario que sirve para representar a una persona en este
          contexto, pensar en las características que se consideren más
          relevantes para identificar a una persona (su nombre, DNI, edad, etc).
        </li>
        <li className="mt-2 text-sm md:text-base lg:text-lg">
          Agregar al diccionario creado, un campo que sea otro diccionario y
          sirva para guardar el curso del estudiante y sus características (año,
          división, orientación, etc).
        </li>
        <li className="mt-2 text-sm md:text-base lg:text-lg">
          Teniendo una lista de diccionarios de estudiantes, buscar en la lista
          la persona con mayor edad e imprimirla por pantalla.
        </li>
      </ul>

      <h3 className="text-2xl font-semibold mt-4">Solución</h3>
      <CodeBox title="Python">
        estudiantes = {"{"}"Ana": {"{"}"DNI": 12345678, "edad": 20, "curso":{" "}
        {"{"}"año": 2023, "división": "A", "orientación": "Ciencias Sociales"
        {"}"}
        {"}"}, <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;"Juan":{" "}
        {"{"}"DNI": 87654321, "edad": 22, "curso": {"{"}"año": 2023, "división":
        "B", "orientación": "Ciencias Naturales"{"}"}
        {"}"}, <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;"Sofía":{" "}
        {"{"}"DNI": 11223344, "edad": 19, "curso": {"{"}"año": 2023, "división":
        "C", "orientación": "Humanidades"{"}"}
        {"}"}, <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;"Carlos":{" "}
        {"{"}"DNI": 44332211, "edad": 21, "curso": {"{"}"año": 2023, "división":
        "D", "orientación": "Tecnología"{"}"}
        {"}"}
        {"}"} <br />
        <br />
        estudiante_mayor = <span className="function">
          max
        </span>(estudiantes, <span className="keyword">key </span>=
        <span className="keyword"> lambda</span> x: estudiantes[x]["edad"])
        <br />
        <span className="function">print</span>(estudiante_mayor)
      </CodeBox>
    </ExerciseLayout>
  );
}

export default Ejercicio23;
