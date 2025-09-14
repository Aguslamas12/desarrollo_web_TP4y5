import logo from './logo.svg';
import './App.css';
import HomePage from './pages/HomePage';
import TareasPage from './pages/TareasPage';
import CrearTareaPage from './pages/CrearTareaPage';
import TareaDetallePage from './pages/TareaDetallePage';
import NavBar from './components/NavBar';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
function App() {
  return (
    <div className="App">
      <BrowserRouter>
      <NavBar/>
      {/*Contenedor de rutas */}
      <div>
        <Routes>
          {/* Definicion de la ruta para Home */}
          <Route path='/Home' element={<HomePage/>}/>

          {/* Definicion de la ruta para Tareas */}
          <Route path='/Tarea' element={<TareasPage/>}/>

          {/* Definicion de la ruta para CrearTareas */}
          <Route path='/CrearTarea' element={<CrearTareaPage/>}/>

          <Route path='Tarea/:id' element={<TareaDetallePage/>}/>

        </Routes>
      </div>
      </BrowserRouter>

    </div>
  );
}

export default App;
