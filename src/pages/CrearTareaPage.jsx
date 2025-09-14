import React from 'react'
import { useForm } from 'react-hook-form';

export default function CrearTareaPage() {
  const {register, handleSubmit, formState:{errors}} = useForm()
  const onSubmit= (data) => {
    console.log(data)
  }
  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div>
        <label htmlFor="titulo">Titulo:</label>
        <input id="titulo" type="text"
          {...register("titulo",{required:true} )}
        />
        {errors.titulo && <span style={{color:"red"}}>Este campo es obligatorio</span>}
      </div>
      <button type='submit'>Enviar Tarea</button>
    </form>
  )
}
