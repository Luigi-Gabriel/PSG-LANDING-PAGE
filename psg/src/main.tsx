import React from 'react'
import ReactDOM from 'react-dom/client'
// Importa o App (o Roteador)
import App from './components/App' 
// CORREÇÃO: Aponta para o App.css que está dentro da pasta components
import './components/App.css' 

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)