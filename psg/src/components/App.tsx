// src/components/App.tsx
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HomePsg from './HomePsg'; // Importando com o nome novo!
import Login from './Login';

export default function App() {
  return (
    <BrowserRouter basename="/PSG-LANDING-PAGE">
      <Routes>
        <Route path="/" element={<HomePsg />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </BrowserRouter>
  );
}