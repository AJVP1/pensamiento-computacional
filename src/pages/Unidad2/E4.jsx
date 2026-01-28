import ExerciseLayout from "../../components/ExerciseLayout";

function Ejercicio4() {
  return (
    <ExerciseLayout number={4}>
      <h3 className="text-2xl font-semibold mt-4">Enunciado</h3>
      <p className="mt-2">
        Tenés que enviar invitaciones personalizadas para tu cumpleaños. Cada
        invitación tiene que mencionar el nombre de la persona y la relación que
        tiene con vos. Contamos con una impresora a la que le das el texto a
        enviar, un listado con los nombres de los invitados y la relación que
        cada uno tiene con vos. ¿Cómo redactarías el texto de la invitación?
      </p>

      <h3 className="text-2xl font-semibold mt-4">Solución</h3>
      <p className="mt-2">
        Para redactar el texto de la invitación personalizada, seguiría este
        formato:
      </p>
      <ol className="list-decimal list-inside mt-2 space-y-1">
        <li>Saludo personalizado con el nombre de la persona.</li>
        <li>Mención de la relación que tiene con vos.</li>
        <li>Invitación al cumpleaños con detalles como fecha, hora y lugar.</li>
        <li>Despedida cordial.</li>
      </ol>
      <p className="mt-2">
        Ejemplo: "Hola [Nombre], como mi [Relación], me encantaría que vengas a
        mi cumpleaños el [fecha] a las [hora] en [lugar]. ¡Espero verte allí!"
      </p>
    </ExerciseLayout>
  );
}

export default Ejercicio4;
