// importamos Link de react-router-dom
import { Link } from "react-router-dom";

// importamos los módulos desde el archivo JSON
import modulos from "../data/modulos.json";

const Bienvenida = () => {
  return (
    <section className="bg-[#fafafa] max-w-237 mx-auto p-6">
      <h1 className="text-4xl font-bold text-center mt-6">
        Pensamiento Computacional
      </h1>

      <p className="mx-auto text-lg mt-10 text-justify">
        El pensamiento computacional es una disciplina que ha sido definida como
        “el conjunto de procesos de pensamiento implicados en la formulación de
        problemas y sus soluciones, de manera que dichas soluciones sean
        representadas de una forma que puedan ser efectivamente ejecutadas por
        un agente de procesamiento de información”, entendiendo por esto último
        a un humano, una máquina o una combinación de ambos.
      </p>
      <p className="mx-auto text-lg mt-6 text-justify">
        Las herramientas básicas en las que se funda el pensamiento
        computacional son la descomposición, la abstracción, el reconocimiento
        de patrones y la algoritmia. Está ampliamente aceptado que estas
        herramientas no sirven solamente a los profesionales de Ciencias de la
        Computación y de Informática, sino a cualquier persona que deba resolver
        problemas, con lo cual el pensamiento computacional deviene en una
        técnica de resolución de problemas. Actualmente, los y las profesionales
        de la Ingeniería requieren de una capacidad analítica que les permita
        resolver problemas, y en ese sentido el pensamiento computacional se
        convierte en un soporte invaluable de esa competencia (cada vez más las
        ciencias de la computación y la informática constituyen una ciencia
        básica para todas las ingenierías).
      </p>
      <p className="mx-auto text-lg mt-6 text-justify">
        Si bien el pensamiento computacional no necesariamente requiere del uso
        de computadoras, la programación de computadoras se convierte en su
        complemento ideal. En primer lugar, porque permite comprobar, mediante
        la codificación de un algoritmo en un programa, la validez de la
        solución encontrada al problema, de manera sencilla y prácticamente
        inmediata. En segundo lugar, porque la programación incentiva la
        creatividad, la capacidad para la autoorganización y el trabajo en
        equipo. En tercer lugar, porque la programación constituye un recurso
        habitual del trabajo en el campo profesional de la ingeniería.
      </p>

      <h2 className="mt-6 text-[#1d2554] font-semibold">Unidades:</h2>
      <nav className="flex gap-4 mt-4 overflow-x-auto scroll-smooth pb-4 [&::-webkit-scrollbar]:h-1.5 [&::-webkit-scrollbar-thumb]:bg-[#1d2554] [&::-webkit-scrollbar-thumb]:rounded-full">
        {modulos.map((modulo) => (
          <Link
            to={modulo.link}
            key={modulo.id}
            className="bg-white p-4 rounded shadow-sm border-t-4 border-[#1d2554] hover:shadow-xl hover:border-[#C5A059] min-w-60 pb-4"
          >
            <h3 className="flex items-center text-base mb-4 text-[#1d2554] h-12.5 hyphens-auto wrap-break-word">
              {modulo.titulo}
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed hyphens-auto wrap-break-word">
              {modulo.descripcion}
            </p>
          </Link>
        ))}
      </nav>
    </section>
  );
};

export default Bienvenida;
