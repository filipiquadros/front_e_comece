import { useState } from "react"

export default function Cadastro({ navegar }) {
    const [nome, setNome] = useState('')
    const [email, setEmail] = useState('')
    const [senha, setSenha] = useState('')
    const [tipo, setTipo] = useState('cliente')

    const cadastrar = async () => {
        const resultado = await fetch(
            'http://localhost:3000/usuarios', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ nome, email, senha, tipo })
            }
        )
        const data = await resultado.json()
        
        if (!resultado.ok) {
            alert(data.error)
        } else {
            navegar('login')
        }
    }

    return (
        <div>
            <h1>Cadastrar</h1>
            <hr />
            <p>Nome:</p>
            <input type="text"
                id="nome"
                value={nome}
                placeholder="insira seu nome aqui!"
                onChange={(e) => setNome(e.target.value)}
            />
            <br />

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
            <br />

            <p>Tipo:</p>
            <input type="text"
                id="tipo"
                value={tipo}
                placeholder="Tipo ex: adm, cliente"
                onChange={(e) => setTipo(e.target.value)}
            />
            <br /><br />

            <button onClick={() => cadastrar()}>Cadastrar</button>
            
            <br /><br />
            <button onClick={() => navegar('login')}>Já tenho conta</button>
        </div>
    )
}