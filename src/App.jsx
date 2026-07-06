import { useState } from 'react'
import './App.css'
import Cadastro from './paginas/Cadastro'
import Login from './paginas/Login'
import Usuarios from './paginas/Usuarios'
import Produtos from './paginas/Produtos'
import Perfil from './paginas/Perfil'
import CriarProduto from './paginas/CriarProduto'

function App() {
  const [tela, setTela] = useState('login')
  const [usuarioLogado, setUsuarioLogado] = useState(null)

  const trocarDeTela = (pagina) => {
    setTela(pagina)
  }

  const renderizar = () => {
    if (tela === 'usuarios') {
      return <Usuarios navegar={trocarDeTela} usuarioLogado={usuarioLogado} />
    } else if (tela === 'login') {
      return <Login navegar={trocarDeTela} setUsuarioLogado={setUsuarioLogado} />
    } else if (tela === 'cadastro') {
      return <Cadastro navegar={trocarDeTela} />
    } else if (tela === 'produtos') {
      return <Produtos navegar={trocarDeTela} />
    } else if (tela === 'perfil') {
      return <Perfil usuarioLogado={usuarioLogado} />
    } else if(tela === 'criar-produto') {
      return <CriarProduto usuarioLogado={usuarioLogado} navegar={trocarDeTela} /> // Nova rota protegida
    } else {
      return <Login navegar={trocarDeTela} setUsuarioLogado={setUsuarioLogado} />
    }
  }

  return (
    <>
      <nav>
        {!usuarioLogado ? (
          <>
            <button onClick={() => trocarDeTela('login')}>Login</button>
            <button onClick={() => trocarDeTela('cadastro')}>Cadastro</button>
          </>
        ) : (
          <>
            <button onClick={() => trocarDeTela('produtos')}>Produtos</button>
            {usuarioLogado && usuarioLogado.tipo === 'adm' && (
          <button onClick={() => trocarDeTela('criar-produto')}>
          Criar Produto
          </button>
        )}
            <button onClick={() => trocarDeTela('perfil')}>Meu Perfil</button>
            {usuarioLogado.tipo === 'adm' && (<button onClick={() => trocarDeTela('usuarios')}>Painel Usuários</button>)}
            <button onClick={() => {setUsuarioLogado(null); trocarDeTela('login'); }}>Sair</button>
          </>
        )}
      </nav>
      <hr />
      {renderizar()}
    </>
  )
}

export default App