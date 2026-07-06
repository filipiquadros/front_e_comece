import { useEffect, useState } from "react"

export default function Usuarios({ usuarioLogado }) {
    if (!usuarioLogado || usuarioLogado.tipo !== 'adm') {
        return (
            <h2>Acesso Negado</h2>
        )
    }

    const [usuarios, setUsuarios] = useState([])
    const [modal, setModal] = useState(false)
    const [nome, setNome] = useState('')
    const [email, setEmail] = useState('')
    const [senha, setSenha] = useState('')
    const [tipo, setTipo] = useState('')
    const [id, setId] = useState(0)
    const [modaldeletar, setModalDeletar] = useState(false)


    useEffect(() => {
        buscarUsuarios()
    }, [])



    const buscarUsuarios = async () => {
        const resultado = await fetch('http://localhost:3000/usuarios')
        const data = await resultado.json()
        setUsuarios(data)
    }

    const editar = (usuario) => {
        setModal(true)
        setNome(usuario.nome)
        setEmail(usuario.email)
        setSenha(usuario.senha || '')
        setTipo(usuario.tipo)
        setId(usuario.id)
    }

    const confirmarEdicao = async () => {
        const resultado = await fetch(`http://localhost:3000/usuarios/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ nome, email, senha, tipo })
        })
        await resultado.json();
        buscarUsuarios()
    }

    const deletar = async () => {
        const resultado = await fetch(`http://localhost:3000/usuarios/${id}`, {
            method: 'DELETE',
        })
        await resultado.json();
        buscarUsuarios()
    }

    return (
        <div>
            <h1>Usuarios</h1>
            <ul>
                {usuarios.map((usuario) => (
                    <li key={usuario.id}>
                        <p>Nome Cadastrado: {usuario.nome}</p>
                        <p>E-mail de Acesso: {usuario.email}</p>
                        <p>Nível de Permissão: {usuario.tipo ? usuario.tipo.toUpperCase() : 'CLIENTE'}</p>

                        <button onClick={() => editar(usuario)}>Editar</button>
                        <br />
                        <br />
                    </li>
                ))}
            </ul>
            {modal && (
                <div className="fundo-modal">
                    <div className="modal-content">
                        <h1>Editar Usuário</h1>
                        <input type="text" value={nome} placeholder="Nome" onChange={(e) => setNome(e.target.value)} />
                        <input type="text" value={email} placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
                        <input type="password" placeholder="Senha" value={senha} onChange={(e) => setSenha(e.target.value)} />
                        <input type="text" value={tipo} placeholder="Tipo" onChange={(e) => setTipo(e.target.value)} />

                        <button onClick={() => { confirmarEdicao(), setModal(false) }}>Confirmar Edição</button>
                        <button onClick={() => setModalDeletar(true)}>Deletar Usuário</button>
                        <button onClick={() => setModal(false)}>Cancelar</button>

                        {modaldeletar && (
                            <div className="fundo-modal2">
                                <div className="modal-deletar2">
                                    <h1>Deletar Usuário: {nome}</h1>
                                    <button onClick={() => { deletar(), setModalDeletar(false), setModal(false) }}>Excluir definitivamente?</button>
                                    <button onClick={() => setModalDeletar(false)}>Cancelar</button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    )
}