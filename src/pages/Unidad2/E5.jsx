import ExerciseLayout from "../../components/ExerciseLayout";

function Ejercicio5() {
  return (
    <ExerciseLayout number={5}>
      <h3 className="text-2xl font-semibold mt-4">Enunciado</h3>
      <p className="mt-2">
        Se te encargó definir qué datos son necesarios para el registro de
        estudiantes en un curso de inglés. ¿Qué datos crees que deberían ser
        obligatorios y cuáles opcionales? ¿Y si el curso es de cocina?
      </p>
      <h3 className="text-2xl font-semibold mt-4">Solución</h3>
      <p className="mt-2">
        Datos obligatorios para curso de inglés: Nombre completo, Edad, Nivel de
        inglés, Correo electrónico, Teléfono de contacto. Datos opcionales:
        Dirección, Ocupación, Intereses específicos en el aprendizaje del
        inglés.
      </p>
      <p className="mt-2">
        Datos obligatorios para curso de cocina: Nombre completo, Edad,
        Experiencia previa en cocina, Correo electrónico, Teléfono de contacto.
        Datos opcionales: Tipo de cocina preferida, Restricciones alimentarias,
        Objetivos culinarios.
      </p>
    </ExerciseLayout>
  );
}

export default Ejercicio5;
