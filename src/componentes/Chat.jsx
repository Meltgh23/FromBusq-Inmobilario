import React, { useState } from 'react';
import { toast } from 'react-hot-toast';
import '../index.css';

function ChatIA() {
  const [mensajes, setMensajes] = useState([]);
  const [inputMensaje, setInputMensaje] = useState('');
  const [cargando, setCargando] = useState(false);

  const enviarMensaje = async (e) => {
    e.preventDefault();
    if (!inputMensaje.trim()) return;

    const nuevoMensaje = { autor: 'cliente', texto: inputMensaje };
    setMensajes(mensajesPrevios => [...mensajesPrevios, nuevoMensaje]);
    setInputMensaje('');
    setCargando(true);

    try {
      // Reemplaza esta URL con la URL de tu función de Firebase cuando la despliegues.
      // Por ahora, para probar localmente, usa esta URL del emulador:
      const URL_FUNCION = "http://127.0.0.1:5001/nombre-de-tu-proyecto/us-central1/chatGemini";
      
      const respuesta = await fetch(URL_FUNCION, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mensajeCliente: nuevoMensaje.texto }),
      });

      const datos = await respuesta.json();
      const respuestaIA = { autor: 'ia', texto: datos.respuestaIA };
      
      setMensajes(mensajesPrevios => [...mensajesPrevios, respuestaIA]);

    } catch (error) {
      console.error("Error al enviar mensaje:", error);
      toast.error("Error: No se pudo conectar con el asistente.");
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="seccion-panel chat-contenedor">
      <div className="chat-mensajes">
        {mensajes.map((msg, index) => (
          <div key={index} className={`mensaje mensaje-${msg.autor}`}>
            {msg.texto}
          </div>
        ))}
        {cargando && <div className="cargando">Asistente escribiendo...</div>}
      </div>
      <form onSubmit={enviarMensaje} className="chat-form">
        <input
          type="text"
          value={inputMensaje}
          onChange={(e) => setInputMensaje(e.target.value)}
          placeholder="Pregunta sobre una propiedad..."
          disabled={cargando}
        />
        <button type="submit" disabled={cargando}>Enviar</button>
      </form>
    </div>
  );
}

export default ChatIA;