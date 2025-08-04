import { useState, useEffect } from "react";
import "./index.css";

/*const busqueda = [

];
function app () {
  const [filtro, setFiltro]= useState({tipo:"",zona:"",precio:"",})
} */
function App() {
const [propiedades, setPropiedades] = useState([]);
  const [filtro, setFiltro] = useState({ tipo: "", zona: "", precio: "" });

  // Cargar propiedades desde Firestore aun me falta por configurarlo 
  useEffect(() => {
    const cargarDatos = async () => {
      const querySnapshot = await getDocs(collection(db, "propiedades"));
      const datos = querySnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      setPropiedades(datos);
    };
    cargarDatos();
  }, []);

  // Filtrar propiedades
  const propiedadesFiltradas = propiedades.filter((prop) => {
    return (
      (filtro.tipo === "" || prop.tipo === filtro.tipo) &&
      (filtro.zona === "" || prop.zona === filtro.zona) &&
      (filtro.precio === "" || prop.precio <= parseInt(filtro.precio))
    );
  });

  /* Generar PDF= me falta instalar el jspdf
  const generarPDF = (prop) => {
    const doc = new jsPDF();
    doc.text(`Propiedad: ${prop.tipo}`, 10, 10);
    doc.text(`Zona: ${prop.zona}`, 10, 20);
    doc.text(`Precio: $${prop.precio}`, 10, 30);
    doc.text(`Descripción: ${prop.descripcion}`, 10, 40);
    doc.save(`propiedad-${prop.id}.pdf`);
  };*/
  return (
    <div className="App">
      <h1>Panel del Agente Inmobiliario</h1>

      <form>
        <select onChange={(e) => setFiltro({ ...filtro, tipo: e.target.value })}>
          <option value="">Tipo</option>
          <option value="Casa">Casa</option>
          <option value="Departamento">Departamento</option>
        </select>

        <select onChange={(e) => setFiltro({ ...filtro, zona: e.target.value })}>
          <option value="">Zona</option>
          <option value="CDMX">CDMX</option>
          <option value="Monterrey">Monterrey</option>
        </select>

        <input
          type="number"
          placeholder="Precio máximo"
          onChange={(e) => setFiltro({ ...filtro, precio: e.target.value })}
        />
      </form>

      <table border="1">
        <thead>
          <tr>
            <th>Tipo</th>
            <th>Zona</th>
            <th>Precio</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {propiedadesFiltradas.map((prop) => (
            <tr key={prop.id}>
              <td>{prop.tipo}</td>
              <td>{prop.zona}</td>
              <td>${prop.precio}</td>
              <td>
                <button onClick={() => generarPDF(prop)}>PDF</button>
                <button onClick={() => enviarCorreo(prop)}>Enviar Email</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;