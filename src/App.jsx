import { Navigate, Route, Routes } from 'react-router-dom'
import Layout from './layout/Layout.jsx'
import HomePage from './pages/HomePage.jsx'
import PlaceholderPage from './pages/PlaceholderPage.jsx'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="collections" element={<PlaceholderPage />} />
        <Route path="new" element={<PlaceholderPage />} />
        <Route path="stories" element={<PlaceholderPage />} />
        <Route path="shops" element={<PlaceholderPage />} />
        <Route path="cart" element={<PlaceholderPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
