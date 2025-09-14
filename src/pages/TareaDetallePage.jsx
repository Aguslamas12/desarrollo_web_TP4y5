import React from 'react';
import { useParams } from "react-router-dom";


export default function TareaDetallePage() {
    
    const { id } = useParams();

    return (
        <div>
            <h1>Detalles de la Tarea</h1>
            <h4>Detalle de la tarea ID: {id}</h4>
        </div>
    );
}