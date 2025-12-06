import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import api from "../../lib/api";
import { useAuth } from "../../context/AuthContext";

export default function PsychologistDetail() {
  const router = useRouter();
  const { id } = router.query;
  const { user } = useAuth();

  const [psychologist, setPsychologist] = useState(null);
  const [date, setDate] = useState("");
  const [available, setAvailable] = useState([]);

  useEffect(() => {
    if (!id) return;
    
    api.get(`/psychologists/${id}`).then((res) => {
      setPsychologist(res.data);
    });
  }, [id]);

  const checkAvailability = async () => {
    const res = await api.get(`/psychologists/${id}/available-times?date=${date}`);
    setAvailable(res.data.availableTimes);
  };

  const bookAppointment = async (time) => {
    await api.post("/appointments", {
      psychologistId: Number(id),
      date,
      time
    });
    alert("Cita reservada");
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Detalle del Psicólogo</h1>
      <a href="/psychologists">← Volver</a>

      {psychologist && (
        <div>
          <h2>{psychologist.fullName}</h2>
          <p><strong>Especialidad:</strong> {psychologist.specialty}</p>
          <p><strong>Email:</strong> {psychologist.email}</p>
          <p><strong>Teléfono:</strong> {psychologist.phone}</p>
        </div>
      )}

      <hr />
      <h3>Buscar disponibilidad</h3>

      <input 
        type="date" 
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />

      <button onClick={checkAvailability}>Ver horarios</button>

      <h3>Horarios disponibles</h3>
      <ul>
        {available.length === 0 && <p>No hay horarios para esta fecha</p>}
        {available.map((t) => (
          <li key={t}>
            {t}  
            <button onClick={() => bookAppointment(t)}>Reservar</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
