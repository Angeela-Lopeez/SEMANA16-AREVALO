import Link from 'next/link';
import { useAuth } from '../context/AuthContext';

export default function Home() {
  const { user, isAuthenticated, logout } = useAuth();

  return (
    <div style={{ padding: '2rem', fontFamily: 'sans-serif' }}>
      <h1>Sistema de Citas Psicológicas</h1>

      {!isAuthenticated && (
        <>
          <p>No has iniciado sesión.</p>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <Link href="/login">Ir a Login</Link>
            <Link href="/register">Crear cuenta</Link>
          </div>
        </>
      )}

      {isAuthenticated && (
        <>
          <p>
            Bienvenido/a <strong>{user.fullName}</strong> ({user.role})
          </p>

          <button onClick={logout}>Cerrar sesión</button>

          <h2 style={{ marginTop: '1.5rem' }}>Navegación</h2>
          <ul>
            <li>
              <Link href="/psychologists">Ver psicólogos</Link>
            </li>
            <li>
              <Link href="/my-appointments">Mis citas</Link>
            </li>
            {user.role === 'ADMIN' && (
              <li>
                <Link href="/admin/psychologists">
                  Panel Admin - Psicólogos
                </Link>
              </li>
            )}
          </ul>
        </>
      )}
    </div>
  );
}
