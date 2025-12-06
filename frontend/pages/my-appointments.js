import { useEffect, useState } from "react";
import api from "../lib/api";
import { useAuth } from "../context/AuthContext";

export default function MyAppointments() {
  const { user } = useAuth();
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return; // evita llamada si no hay usuario logueado

    api
      .get("/appointments/mine")
      .then((res) => setAppointments(res.data))
      .catch((err) => console.error("Error al cargar citas:", err))
      .finally(() => setLoading(false));
  }, [user]);

  if (!user) {
    return (
      <p style={{ padding: 20 }}>
        Debes iniciar sesión para ver tus citas.
      </p>
    );
  }

  if (loading) {
    return <p style={{ padding: 20 }}>Cargando citas...</p>;
  }

  return (
    <div style={{ padding: 20 }}>
      <h1>Mis citas</h1>
      <a href="/">← Volver</a>

      {appointments.length === 0 ? (
        <p style={{ marginTop: 20 }}>No tienes citas registradas.</p>
      ) : (
        <ul>
          {appointments.map((cita) => (
            <li key={cita.id} style={{ marginBottom: 18 }}>
              <strong>Fecha:</strong> {cita.date} — {cita.time} <br />
              <strong>Psicólogo:</strong> {cita.Psychologist?.fullName} <br />
              <strong>Estado:</strong> {cita.status}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
