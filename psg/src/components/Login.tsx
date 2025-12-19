// src/components/Login.tsx
import { Link } from 'react-router-dom'
// Importamos a logo do PSG para usar no lugar da logo da Tailwind
import logoPsg from '../assets/LogoPSG.png'

export default function Login() {
  return (
    // ADICIONEI: 'min-h-screen' e 'bg-[#0b1623]' para manter o fundo azul escuro do PSG
    <div className="flex min-h-screen flex-col justify-center px-6 py-12 lg:px-8 bg-[#0b1623]">
      
      <div className="sm:mx-auto sm:w-full sm:max-w-sm">
        {/* LOGO DO PSG AQUI */}
        <img
          alt="Paris Saint-Germain"
          src={logoPsg}
          className="mx-auto h-16 w-auto"
        />
        <h2 className="mt-10 text-center text-2xl/9 font-bold tracking-tight text-white">
          Acesse sua área de sócio
        </h2>
      </div>

      <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
        <form action="#" method="POST" className="space-y-6">
          <div>
            <label htmlFor="email" className="block text-sm/6 font-medium text-gray-100">
              Email
            </label>
            <div className="mt-2">
              <input
                id="email"
                name="email"
                type="email"
                required
                autoComplete="email"
                // Ajustei o 'focus' para vermelho (red-600) em vez de roxo (indigo)
                className="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-red-600 sm:text-sm/6"
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between">
              <label htmlFor="password" className="block text-sm/6 font-medium text-gray-100">
                Senha
              </label>
              <div className="text-sm">
                <a href="#" className="font-semibold text-red-400 hover:text-red-300">
                  Esqueceu a senha?
                </a>
              </div>
            </div>
            <div className="mt-2">
              <input
                id="password"
                name="password"
                type="password"
                required
                autoComplete="current-password"
                // Ajustei o 'focus' para vermelho
                className="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-red-600 sm:text-sm/6"
              />
            </div>
          </div>

          <div>
            <button
              type="submit"
              // Botão VERMELHO (#DA291C) oficial do PSG
              className="flex w-full justify-center rounded-md bg-[#DA291C] px-3 py-1.5 text-sm/6 font-semibold text-white hover:bg-red-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600 shadow-lg transition-all"
            >
              Entrar
            </button>
          </div>
        </form>

        <p className="mt-10 text-center text-sm/6 text-gray-400">
          Não é sócio torcedor?{' '}
          <a href="#" className="font-semibold text-red-400 hover:text-red-300">
            Cadastre-se grátis
          </a>
        </p>
        
        {/* Link IMPORTANTE para voltar para o site principal */}
        <p className="mt-4 text-center text-sm/6">
           <Link to="/" className="font-semibold text-white hover:text-gray-300 transition-colors">
             &larr; Voltar para Home
           </Link>
        </p>
      </div>
    </div>
  )
}