import { HashRouter, Routes, Route, Navigate } from 'react-router-dom'
import { ClientProvider } from './store/ClientContext.jsx'
import { NavBar } from './components/NavBar.jsx'
import { Dashboard } from './components/Dashboard.jsx'
import { ClientList } from './components/ClientList.jsx'
import { ClientDetail } from './components/ClientDetail.jsx'
import { AddClient } from './components/AddClient.jsx'
import { Templates } from './components/Templates.jsx'
import { Settings } from './components/Settings.jsx'

export default function App() {
  return (
    <ClientProvider>
      <HashRouter>
        <div style={{ display: 'flex', flexDirection: 'column', height: '100dvh' }}>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/clients" element={<ClientList />} />
            <Route path="/clients/add" element={<AddClient />} />
            <Route path="/clients/:id" element={<ClientDetail />} />
            <Route path="/templates" element={<Templates />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
          <NavBar />
        </div>
      </HashRouter>
    </ClientProvider>
  )
}
