import CodeBox from "../../components/CodeBox";
import ExerciseLayout from "../../components/ExerciseLayout";

function Ejercicio7() {
  return (
    <ExerciseLayout number={7}>
      <h3 className="text-2xl font-semibold mt-4">Enunciado</h3>
      <p className="mt-2">
        Se tienen letras para representar las estaciones del año: 'V' para
        verano, 'O' para otoño, 'I' para invierno y 'P' para primavera. Crear
        una función que dada una letra, imprima por pantalla la estación del año
        que representa (es decir, si se ingresa V se mostrará por pantalla el
        mensaje “Verano”). En caso de no representar a ninguna estación mostrar
        un mensaje que diga “error”. Probar la función creada llamándola con A,
        P, O, B, V e I.
      </p>

      <h3 className="text-2xl font-semibold mt-4">Solución</h3>
      <CodeBox title="Python">
        <span className="keyword">def</span> estacion_del_ano(letra):
        <br />
        &nbsp;&nbsp;<span className="keyword">if</span> letra == 'V':
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;<span className="function">print</span>
        ("Verano")
        <br />
        &nbsp;&nbsp;<span className="keyword">elif</span> letra == 'O':
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;<span className="function">print</span>("Otoño")
        <br />
        &nbsp;&nbsp;<span className="keyword">elif</span> letra == 'I':
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;<span className="function">print</span>
        ("Invierno")
        <br />
        &nbsp;&nbsp;<span className="keyword">elif</span> letra == 'P':
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;<span className="function">print</span>
        ("Primavera")
        <br />
        &nbsp;&nbsp;<span className="keyword">else</span>:
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;<span className="function">print</span>("error")
        <br />
        <br />
        # Pruebas de la función
        <br />
        estacion_del_ano('A') # Muestra "error"
        <br />
        estacion_del_ano('P') # Muestra "Primavera"
        <br />
        estacion_del_ano('O') # Muestra "Otoño"
      </CodeBox>
    </ExerciseLayout>
  );
}

export default Ejercicio7;
