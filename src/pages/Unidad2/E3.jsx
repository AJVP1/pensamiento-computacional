import ExerciseLayout from "../../components/ExerciseLayout";

function Ejercicio3() {
  return (
    <ExerciseLayout number={3}>
      <h3 className="text-2xl font-semibold mt-4">Enunciado</h3>
      <p className="mt-2">
        Se te pide que organices una colecta de alimentos no perecederos por la
        Ciudad de Buenos Aires. Contamos con algunos automóviles y camionetas de
        voluntarios, un listado de donaciones, listado de los alimentos a donar,
        la disponibilidad horaria y la dirección en la cual se dejan los
        alimentos. La colecta se realiza en un solo día. ¿Cómo la organizarías?
      </p>

      <h3 className="text-2xl font-semibold mt-4">Solución</h3>
      <p className="mt-2">
        Para organizar la colecta de alimentos no perecederos, seguiría estos
        pasos:
      </p>
      <ol className="list-decimal list-inside mt-2 space-y-1">
        <li>
          Revisar el listado de donaciones para conocer la cantidad y tipo de
          alimentos disponibles.
        </li>
        <li>
          Clasificar los alimentos según su tipo (enlatados, secos, etc.) para
          facilitar la distribución.
        </li>
        <li>
          Asignar voluntarios a cada vehículo según su disponibilidad horaria y
          capacidad de carga.
        </li>
        <li>
          Planificar las rutas de recolección optimizando el tiempo y la
          distancia entre las direcciones de donación.
        </li>
        <li>
          Comunicar a los voluntarios sus horarios y rutas asignadas, asegurando
          que todos estén informados.
        </li>
        <li>
          Establecer puntos de encuentro para coordinar la recolección y
          distribución de los alimentos.
        </li>
        <li>
          Supervisar el proceso durante el día de la colecta para resolver
          cualquier inconveniente que surja.
        </li>
        <li>
          Al finalizar, agradecer a los voluntarios y donantes por su
          colaboración.
        </li>
      </ol>
    </ExerciseLayout>
  );
}

export default Ejercicio3;
