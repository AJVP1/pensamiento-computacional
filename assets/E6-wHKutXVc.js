import{j as a,C as e}from"./index-D3URA217.js";import{E as n}from"./ExerciseLayout-Blm-Ztmk.js";function t(){return a.jsxs(n,{number:6,children:[a.jsx("h3",{className:"text-2xl font-semibold mt-4",children:"Enunciado"}),a.jsx("p",{className:"mt-2mt-2 text-sm md:text-base lg:text-lg",children:"Sea el siguiente dataframe"}),a.jsx(e,{language:"python",children:`
data = {
    'nombre': ['Titanic', 'Kil Bill', 'Matrix', 'El padrino', 'Avatar',
                        'Casablanca', 'El exorcista',  'Soy leyenda',
                        'El club de la pelea', 'Mujercitas'],
    'director': ['James Cameron', 'Quentin Tarantino', 'Hermanas Wachowski',
                        'Francis Ford Coppola', 'James Cameron', 'Michael Curtiz',
                        'William Friedkin', 'Francis Lawrence','David Fincher',
                        'Greta Gerwig'],
    'año': [1997, 2004, 1999, 1972, 2009, 1942, 1973, 2007, 1999, 2019],
    'género': ['romance', 'acción', 'ciencia ficción', 'drama', 'ciencia ficción', 'drama', 'terror',
                        'ciencia ficción', 'drama', 'drama'],
    'puntaje': [8.6, None, 6.9, 7.5, 9.1, 6.0, None, None, 9.4, 8.0]
}

# Convertir el diccionario en un DataFrame de Pandas
df = pd.DataFrame(data)`}),a.jsx("p",{className:"mt-2",children:"Mostrar las películas que tengan puntaje entre 6 y 8 y cuyo año de estreno sea anterior a los 2000."}),a.jsx("h3",{className:"text-2xl font-semibold mt-4",children:"Solución"}),a.jsx(e,{title:"Python",children:'df[(df["puntaje"].between(6, 8)) & (df["año"] < 2000)]'})]})}export{t as default};
