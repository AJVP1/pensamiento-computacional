import ExerciseLayout from "../../components/ExerciseLayout";

function Ejercicio6() {
  return (
    <ExerciseLayout number={6}>
      <h3 className="text-2xl font-semibold mt-4">Enunciado</h3>
      <p className="mt-2">
        Contás con un listado de cosas a comprar y tenes que ir a un
        supermercado que cuenta con distintas góndolas o pasillos. Cada góndola
        o pasillo puede contar con varios, uno o ninguno de los productos de tu
        lista. ¿Cuál sería el listado de instrucciones para poder terminar lo
        más rápido posible?
      </p>
      <h3 className="text-2xl font-semibold mt-4">Solución</h3>
      <ol className="list-decimal list-inside mt-2 space-y-1">
        <li>Revisar el listado de cosas a comprar.</li>
        <li>
          Identificar en qué góndola o pasillo se encuentra cada producto.
        </li>
        <li>
          Planificar una ruta eficiente que minimice el tiempo y la distancia
          entre góndolas.
        </li>
        <li>Ir a cada góndola siguiendo la ruta planificada.</li>
        <li>
          Buscar y recoger los productos de la lista que se encuentren en esa
          góndola.
        </li>
        <li>Marcar los productos recogidos para evitar duplicados.</li>
        <li>Continuar con la siguiente góndola según la ruta planificada.</li>
        <li>
          Verificar que todos los productos de la lista hayan sido recogidos.
        </li>
        <li>Proceder a la caja para pagar y finalizar la compra.</li>
      </ol>
    </ExerciseLayout>
  );
}

export default Ejercicio6;
