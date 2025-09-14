import React, { use } from 'react';
import { useState, useEffect } from 'react';
import  { Link } from 'react-router-dom';

export default function TareasPage() {

    const [tareas, setTareas] = useState([])

    useEffect(() => {
        const timer = setTimeout(() => {
            setTareas([
                { id: 1, titulo: "Terminar el tp de react" },
                { id: 2, titulo: "Hacer ejercicio" },
                { id: 3, titulo: "Leer algo" },
            ]);
            }, 1001);

        return () => clearTimeout(timer);
    }, []);

  return (
    <div>
        <h1>Lista de Tareas</h1>
        {tareas.length === 0 ? (
            <p>Cargando...</p>
        ) : (
            <ul>
                {tareas.map((tarea) => (
                    <li key={tarea.id}> 
                        <Link to={`/tarea/${tarea.id}`}>{tarea.titulo}</Link>
                    </li>
                ))}
            </ul>
        )}
    </div>
  )
}
