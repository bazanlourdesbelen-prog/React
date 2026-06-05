import { StrictMode } from 'react' //controlar errores en el desarrollo, no se recomienda usar en producción
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App /> //componente principal de la aplicación, se recomienda tener un solo componente raíz. ¿Qué es? App, y dentro de este componente se pueden importar otros componentes para organizar mejor el código
  </StrictMode>,
)

//TODO LO QUE ES HTML VA EN MINUSCULA Y TODO LO QUE TIENE UNA MAYUSCULA ES UN COMPONENTE DE REACT, POR CONVENCION LOS COMPONENTES DE REACT SE ESCRIBEN CON LA PRIMERA LETRA EN MAYUSCULA, PARA DIFERENCIARLOS DE LOS ELEMENTOS HTML. 
// SI SE ESCRIBE UN ELEMENTO CON LA PRIMERA LETRA EN MINUSCULA, REACT LO INTERPRETA COMO UN ELEMENTO HTML, MIENTRAS QUE SI SE ESCRIBE CON LA PRIMERA LETRA EN MAYUSCULA, REACT LO INTERPRETA COMO UN COMPONENTE DE REACT.
