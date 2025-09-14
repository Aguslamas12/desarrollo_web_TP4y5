import React from 'react'
import { Link } from 'react-router-dom'

export default function HomePage() {
  return (
    <div>
        <h1>Bienvenidos a la pagina web</h1>
        <ul>
          <li>
            <h4>
              <Link to='/Tarea'>Ir a las tareas</Link>
            </h4>
          </li>
          <li>
            <h4>
              <Link to='/CrearTarea'>Crear una tarea</Link>
            </h4>
          </li>
        </ul>
    </div>
  )
}
