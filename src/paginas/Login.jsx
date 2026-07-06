import { useState } from "react"

export default function Login({ navegar, setUsuarioLogado }) {
    const [email, setEmail] = useState('')
    const [senha, setSenha] = useState('')

    const entrar = async () => {
        const resultado = await fetch(
            'http://localhost:3000/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, senha })
            }
        )
        const data = await resultado.json()
        
        if (!resultado.ok) {
            alert(data.error || "Erro ao realizar login.")
        } else {
            setUsuarioLogado(data.usuario)
            navegar('produtos')
        }
    }

    return (
        <div>
            <h1>Login</h1>
            <hr />

            <p>Email:</p>
            <input type="text"
                id="email"
                value={email}
                placeholder="insira seu email aqui!"
                onChange={(e) => setEmail(e.target.value)}
            />
            <br />

            <p>Senha:</p>
            <input type="password"
                id="senha"
                value={senha}
                placeholder="insira sua senha aqui!"
                onChange={(e) => setSenha(e.target.value)}
            />
            <br /><br />

            <button onClick={() => entrar()}>Entrar</button>
            
            <br /><br />
            <button onClick={() => navegar('cadastro')}>Criar conta</button>
        </div>
    )
}