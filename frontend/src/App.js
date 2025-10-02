import React, { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [contactos, setContactos] = useState([]);
  const [nuevo, setNuevo] = useState({ nombre: "", telefono: "", correo: "" });
  const [cargando, setCargando] = useState(false);

  useEffect(() => {
    obtenerContactos();
  }, []);

  const obtenerContactos = async () => {
    setCargando(true);
    try {
      const res = await axios.get("http://localhost:4000/api/contactos");
      setContactos(res.data);
    } catch (err) {
      console.error("Error al obtener contactos:", err);
      alert("Error al cargar los contactos. Verifica que el servidor esté funcionando.");
    } finally {
      setCargando(false);
    }
  };

  const crearContacto = async () => {
    if (!nuevo.nombre.trim() || !nuevo.telefono.trim() || !nuevo.correo.trim()) {
      alert("Todos los campos son obligatorios");
      return;
    }

    try {
      await axios.post("http://localhost:4000/api/contactos", nuevo);
      setNuevo({ nombre: "", telefono: "", correo: "" });
      obtenerContactos();
      alert("Contacto creado exitosamente!");
    } catch (err) {
      console.error("Error al crear contacto:", err);
      alert("Error al crear el contacto. Verifica los datos e intenta nuevamente.");
    }
  };

  const eliminarContacto = async (id) => {
    if (window.confirm("¿Estás seguro de que quieres eliminar este contacto?")) {
      try {
        await axios.delete(`http://localhost:4000/api/contactos/${id}`);
        obtenerContactos();
        alert("Contacto eliminado exitosamente!");
      } catch (err) {
        console.error("Error al eliminar contacto:", err);
        alert("Error al eliminar el contacto.");
      }
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNuevo(prev => ({ ...prev, [name]: value }));
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      crearContacto();
    }
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif", maxWidth: "800px", margin: "0 auto" }}>
      <h1 style={{ color: "#2c3e50", textAlign: "center" }}>📒 Gestión de Contactos Personales</h1>
      
      <div style={{ marginBottom: "30px", padding: "20px", border: "1px solid #ddd", borderRadius: "8px", backgroundColor: "#f8f9fa" }}>
        <h3>Agregar Nuevo Contacto</h3>
        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          <input type="text" name="nombre" placeholder="Nombre completo" value={nuevo.nombre} onChange={handleInputChange} onKeyPress={handleKeyPress} style={{ padding: "10px", borderRadius: "4px", border: "1px solid #ccc" }} />
          <input type="text" name="telefono" placeholder="Teléfono" value={nuevo.telefono} onChange={handleInputChange} onKeyPress={handleKeyPress} style={{ padding: "10px", borderRadius: "4px", border: "1px solid #ccc" }} />
          <input type="email" name="correo" placeholder="Correo electrónico" value={nuevo.correo} onChange={handleInputChange} onKeyPress={handleKeyPress} style={{ padding: "10px", borderRadius: "4px", border: "1px solid #ccc" }} />
          <button onClick={crearContacto} style={{ padding: "12px", backgroundColor: "#007bff", color: "white", border: "none", borderRadius: "4px", cursor: "pointer", fontSize: "16px" }}>➕ Agregar Contacto</button>
        </div>
      </div>

      <div style={{ marginBottom: "20px", textAlign: "center" }}>
        <button onClick={obtenerContactos} disabled={cargando} style={{ padding: "10px 20px", backgroundColor: "#28a745", color: "white", border: "none", borderRadius: "4px", cursor: "pointer" }}>
          {cargando ? "🔄 Cargando..." : "🔄 Recargar Contactos"}
        </button>
      </div>
      
      <h2>📋 Lista de Contactos</h2>
      {cargando ? (
        <p style={{ textAlign: "center" }}>Cargando contactos...</p>
      ) : contactos.length === 0 ? (
        <p style={{ textAlign: "center", padding: "20px", backgroundColor: "#fff3cd", border: "1px solid #ffeaa7", borderRadius: "4px" }}>No hay contactos registrados. ¡Agrega tu primer contacto!</p>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          {contactos.map((contacto) => (
            <div key={contacto._id} style={{ padding: "15px", border: "1px solid #ddd", borderRadius: "8px", backgroundColor: "white", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <strong style={{ fontSize: "18px", color: "#2c3e50" }}>{contacto.nombre}</strong><br />
                <span>📞 {contacto.telefono}</span><br />
                <span>📧 {contacto.correo}</span>
              </div>
              <button onClick={() => eliminarContacto(contacto._id)} style={{ padding: "8px 16px", backgroundColor: "#dc3545", color: "white", border: "none", borderRadius: "4px", cursor: "pointer" }}>🗑️ Eliminar</button>
            </div>
          ))}
        </div>
      )}

      <footer style={{ marginTop: "40px", padding: "20px", textAlign: "center", borderTop: "1px solid #ddd", color: "#6c757d" }}>
        <p><strong>Desarrollado por:</strong></p>
        <p>Cesar Guerrero Hernández • Sharol Aline Garduño Salinas</p>
        <p>Tecnologías: React • Node.js • Express • MongoDB</p>
      </footer>
    </div>
  );
}

export default App;