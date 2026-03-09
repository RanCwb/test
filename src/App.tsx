import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { LoginPage } from './pages/public'
import { DashboardPage } from './pages/private'
import { ProtectedRoute } from './components/routing'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Rota raiz sempre redireciona para login */}
        <Route path="/" element={<Navigate to="/login" replace />} />

        {/* Pública */}
        <Route path="/login" element={<LoginPage />} />

        {/* Privada — redireciona para /login se não autenticado */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <DashboardPage />
            </ProtectedRoute>
          }
        />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
