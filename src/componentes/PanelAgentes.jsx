import React, { useState, useEffect } from 'react';
import { toast } from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import { auth } from '../firebase';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import Chat from "./Chat";
import "../index.css";

function PanelAgentes() {
  const [propiedades, setPropiedades] = useState([]);
  const [filtroTipo, setFiltroTipo] = useState('');
  const [filtroZona, setFiltroZona] = useState('');
  const [filtroPrecio, setFiltroPrecio] = useState('');
  const [usuario, setUsuario] = useState(null); // Estado para guardar la info. del usuario
  const navigate = useNavigate();

  // --- Lógica para la autenticación y cierre de sesión ---
  useEffect(() => {
    // Escucha los cambios en el estado de autenticación
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        // Si hay un usuario logueado, guarda su información
        setUsuario(user);
      } else {
        // Si no hay un usuario, redirígelo a la página de login
        navigate('/login');
      }
    });
       return () => unsubscribe(); // Limpieza del "oyente" al desmontar el componente
  }, [navigate]);

  // Función para cerrar la sesión
  const handleCerrarSesion = async () => {
    try {
      await signOut(auth);
      toast.success("Sesión cerrada correctamente.");
      navigate('/login');
    } catch (error) {
      console.error("Error al cerrar sesión:", error);
      toast.error("Hubo un error al cerrar la sesión.");
    }
  };

  // Cargar datos desde archivos XML
  useEffect(() => {
    const archivos = ['/inmobilario1.xml', '/inmobilario2.xml'];

    Promise.all(archivos.map(url =>
      fetch(url)
        .then(res => res.text())
        .then(xmlText => {
          const parser = new DOMParser();
          const xml = parser.parseFromString(xmlText, "text/xml");
          const nodos = Array.from(xml.getElementsByTagName("propiedad"));
          return nodos.map(nodo => ({
            id: Number(nodo.getElementsByTagName("id")[0].textContent),
            tipo: nodo.getElementsByTagName("tipo")[0].textContent,
            zona: nodo.getElementsByTagName("zona")[0].textContent,
            precio: Number(nodo.getElementsByTagName("precio")[0].textContent),
            descripcion: nodo.getElementsByTagName("descripcion")[0].textContent
          }));
        })
    ))
    .then(resultados => {
      const todas = resultados.flat();
      setPropiedades(todas);
    })
    .catch(error => {
      console.error("Error cargando XML:", error);
      toast.error("Error cargando datos de propiedades.");
    });
  }, []);

  const propiedadesFiltradas = propiedades.filter(prop => {
    return (
      (filtroTipo === '' || prop.tipo.includes(filtroTipo)) &&
      (filtroZona === '' || prop.zona.includes(filtroZona)) &&
      (filtroPrecio === '' || prop.precio <= parseInt(filtroPrecio))
    );
  });


  return (
    
    <div className="panel-agente-contenedor">
      {/* Barra superior con perfil y botón de cerrar sesión */}
      <div className="barra-superior">
        {usuario && (
          <div className="perfil-usuario">
            <span>¡Hola, {usuario.displayName || 'Agente'}!</span>
            <button onClick={handleCerrarSesion} className="boton-cerrar-sesion">
              Cerrar Sesión
            </button>
          </div>
        )}
      </div>
      <h1>Panel de Agente</h1>
      
      <div className="buscador">
        <h3>Buscador de Propiedades</h3>
        <select onChange={(e) => setFiltroTipo(e.target.value)}>
          <option value="">Tipo...</option>
          <option value="casa">Casa</option>
          <option value="apartamento">Apartamento</option>
        </select>
        <input type="text" placeholder="Zona..." onChange={(e) => setFiltroZona(e.target.value)} />
        <input type="number" placeholder="Precio máximo..." onChange={(e) => setFiltroPrecio(e.target.value)} />
      </div>
      <hr />
<Chat/>
      <div className="tabla-propiedades">
        <h3>Propiedades Disponibles</h3>
        <table>
          <thead>
            <tr>
              <th>Tipo</th>
              <th>Zona</th>
              <th>Precio</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {propiedadesFiltradas.map(prop => (
              <tr key={prop.id}>
                <td>{prop.tipo}</td>
                <td>{prop.zona}</td>
                <td>{prop.precio}</td>
                <td>
                  <button onClick={() => handleEditar(prop)}>Editar</button>
                  <button onClick={() => handleBorrar(prop.id)}>Borrar</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default PanelAgentes;