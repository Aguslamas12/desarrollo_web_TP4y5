import React from 'react'
import { Link } from 'react-router-dom'

export default function NavBar() {
  return (
    <div>
        <nav>
            <ul>
                <li><Link to='/Home'>Inicio</Link></li>
                <li><Link to='/CrearTarea'>Crear Tarea</Link></li>
                <li><Link to='/Tarea'>Tarea</Link></li>
                <li><Link to='/Tarea/:id'>Detalle Tarea</Link></li>
            </ul>
        </nav>
    </div>
  )
}
