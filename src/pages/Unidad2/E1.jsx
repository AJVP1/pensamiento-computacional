import ExerciseLayout from "../../components/layout/ExerciseLayout";

function Ejercicio1() {
  return (
    <ExerciseLayout number={1}>
      <h3 className="text-2xl font-semibold mt-4">Enunciado</h3>
      <p className="mt-2">Usted es el jugador 1 en el siguiente juego</p>
    </ExerciseLayout>
  );
}

export default Ejercicio1;
