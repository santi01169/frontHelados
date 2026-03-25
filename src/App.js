import { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [helados, setHelados] = useState([]);
  const [nombre, setNombre] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [estado, setEstado] = useState("ACTIVO");
  const [editandoId, setEditandoId] = useState(null);

  // Estados para ventas
  const [ventas, setVentas] = useState([]);
  const [cliente, setCliente] = useState("");
  const [heladoId, setHeladoId] = useState("");
  const [envase, setEnvase] = useState("CONO");
  const [bolas, setBolas] = useState(1);

  const API_URL = "http://localhost:8080/helados";
  const VENTAS_URL = "http://localhost:8080/ventas";

  useEffect(() => {
    getHelados();
    getVentas();
  }, []);

  const getHelados = async () => {
    try {
      const res = await axios.get(API_URL);
      setHelados(res.data);
    } catch (error) {
      console.error("Error:", error);
    }
  };

  const getVentas = async () => {
    try {
      const res = await axios.get(VENTAS_URL);
      setVentas(res.data);
    } catch (error) {
      console.error("Error:", error);
    }
  };

  const createVenta = async () => {
    if (!cliente || !heladoId || !envase || !bolas) return;

    try {
      await axios.post(VENTAS_URL, {
        cliente: cliente,
        helado: { id: parseInt(heladoId) },
        envase: envase,
        bolas: parseInt(bolas),
      });

      setCliente("");
      setHeladoId("");
      setEnvase("CONO");
      setBolas(1);
      getVentas();
    } catch (error) {
      console.error(error);
    }
  };

  const createHelado = async () => {
    if (!nombre || !descripcion) return;

    try {
      await axios.post(API_URL, {
        nombre: nombre,
        descripcion: descripcion,
        estado: estado,
      });

      setNombre("");
      setDescripcion("");
      setEstado("ACTIVO");
      getHelados();
    } catch (error) {
      console.error(error);
    }
  };

  const updateHelado = async () => {
    try {
      await axios.put(`${API_URL}/${editandoId}`, {
        nombre: nombre,
        descripcion: descripcion,
        estado: estado,
      });

      setNombre("");
      setDescripcion("");
      setEstado("ACTIVO");
      setEditandoId(null);
      getHelados();
    } catch (error) {
      console.error(error);
    }
  };

  const deleteHelado = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      getHelados();
    } catch (error) {
      console.error(error);
    }
  };

  const iniciarEdicion = (helado) => {
    setNombre(helado.nombre);
    setDescripcion(helado.descripcion);
    setEstado(helado.estado);
    setEditandoId(helado.id);
  };

  const cancelarEdicion = () => {
    setNombre("");
    setDescripcion("");
    setEstado("ACTIVO");
    setEditandoId(null);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>CRUD Helados 🍦</h1>

      <div>
        <h2>{editandoId ? "Editar Helado" : "Crear Helado"}</h2>
        <input
          type="text"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          placeholder="Nombre"
          style={{ marginRight: "10px", padding: "5px" }}
        />
        <input
          type="text"
          value={descripcion}
          onChange={(e) => setDescripcion(e.target.value)}
          placeholder="Descripción"
          style={{ marginRight: "10px", padding: "5px" }}
        />
        <select 
          value={estado} 
          onChange={(e) => setEstado(e.target.value)}
          style={{ marginRight: "10px", padding: "5px" }}
        >
          <option value="ACTIVO">ACTIVO</option>
          <option value="INACTIVO">INACTIVO</option>
        </select>
        
        {editandoId ? (
          <>
            <button onClick={updateHelado} style={{ padding: "5px 15px", marginRight: "5px" }}>
              Guardar
            </button>
            <button onClick={cancelarEdicion} style={{ padding: "5px 15px" }}>
              Cancelar
            </button>
          </>
        ) : (
          <button onClick={createHelado} style={{ padding: "5px 15px" }}>
            Agregar
          </button>
        )}
      </div>

      <hr />

      <h2>Lista de Helados</h2>
      <ul>
        {helados.map((helado) => (
          <li key={helado.id} style={{ marginBottom: "10px" }}>
            <strong>ID:</strong> {helado.id} | 
            <strong> Nombre:</strong> {helado.nombre} | 
            <strong> Descripción:</strong> {helado.descripcion} | 
            <strong> Estado:</strong> {helado.estado}
            <button 
              onClick={() => iniciarEdicion(helado)}
              style={{ marginLeft: "10px", padding: "3px 10px" }}
            >
              Editar
            </button>
            <button 
              onClick={() => deleteHelado(helado.id)}
              style={{ marginLeft: "5px", padding: "3px 10px" }}
            >
              Eliminar
            </button>
          </li>
        ))}
      </ul>

      <hr />

      <h2>Crear Venta</h2>
      <div>
        <input
          type="text"
          value={cliente}
          onChange={(e) => setCliente(e.target.value)}
          placeholder="Cliente"
          style={{ marginRight: "10px", padding: "5px" }}
        />
        <select 
          value={heladoId} 
          onChange={(e) => setHeladoId(e.target.value)}
          style={{ marginRight: "10px", padding: "5px" }}
        >
          <option value="">Selecciona un helado</option>
          {helados.map((h) => (
            <option key={h.id} value={h.id}>{h.nombre}</option>
          ))}
        </select>
        <select 
          value={envase} 
          onChange={(e) => setEnvase(e.target.value)}
          style={{ marginRight: "10px", padding: "5px" }}
        >
          <option value="CONO">CONO</option>
          <option value="VASITO">VASITO</option>
          <option value="POTE">POTE</option>
        </select>
        <input
          type="number"
          value={bolas}
          onChange={(e) => setBolas(e.target.value)}
          min="1"
          style={{ marginRight: "10px", padding: "5px", width: "60px" }}
        />
        <button onClick={createVenta} style={{ padding: "5px 15px" }}>
          Registrar Venta
        </button>
      </div>

      <hr />

      <h2>Lista de Ventas</h2>
      <ul>
        {ventas.map((venta) => (
          <li key={venta.id} style={{ marginBottom: "10px" }}>
            <strong>Cliente:</strong> {venta.cliente} | 
            <strong> Helado:</strong> {venta.helado.nombre} | 
            <strong> Envase:</strong> {venta.envase} | 
            <strong> Bolas:</strong> {venta.bolas}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;