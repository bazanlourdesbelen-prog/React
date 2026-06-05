import './App.css';
import Encabezado from './components/Encabezado.jsx';
import PanelResumen from './components/PanelResumen.jsx';
import ListaTareas from './components/ListaTareas.jsx';
import PiePagina from './components/PiePagina.jsx';
function App() {
 return (
 <div className="app-shell">
 <Encabezado />
 <main className="container">
 <PanelResumen />
 <ListaTareas />
 </main>
 <PiePagina />
 </div>
 );
}
export default App;