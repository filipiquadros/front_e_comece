import { useState, useEffect } from "react"

export default function Produtos() {
    const [produtos, setProdutos] = useState([])
    const [modal, setModal] = useState(false)
    const [nome, setNome] = useState('')
    const [urlImage, setUrlImage] = useState('')
    const [id, setId] = useState(0)
    const [modaldeletar, setModalDeletar] = useState(false)

    const buscarProdutos = async () => {
        const resultado = await fetch('http://localhost:3000/produtos')
        const data = await resultado.json()
        setProdutos(data)
    }

    useEffect(() => {
        buscarProdutos()
    }, [])

    const editar = (produto) => {
        setModal(true)
        setNome(produto.nome)
        setUrlImage(produto.urlImage)
        setId(produto.id)
    }

    const confirmarEdicao = async () => {
        const resultado = await fetch(`http://localhost:3000/produtos/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ nome, urlImage })
        })
        await resultado.json();
        buscarProdutos()
    }

    const deletar = async () => {
        const resultado = await fetch(`http://localhost:3000/produtos/${id}`, {
            method: 'DELETE',
        })
        await resultado.json();
        buscarProdutos();
    }

    return (
        <div>
            <h1>Produtos</h1>
            <br />
            <ul>
                {produtos.map((produto) => (
                    <li key={produto.id}>
                        <img src={produto.urlImage} alt={produto.nome} />
                        <h3>{produto.nome}</h3>
                        <button onClick={() => editar(produto)}>Editar</button>
                    </li>
                ))}
            </ul>

            {modal && (
                <div className="fundo-modal">
                    <div className="modal-content">
                        <h1>Editar Produto</h1>
                        <input type="text" value={nome} onChange={(e) => setNome(e.target.value)} />
                        <input type="text" value={urlImage} onChange={(e) => setUrlImage(e.target.value)} />
                        <button onClick={() => { confirmarEdicao(), setModal(false) }}>Confirmar Edição</button>
                        <button onClick={() => setModalDeletar(true)}>Deletar Produto</button>
                        <button onClick={() => setModal(false)}>Cancelar</button>

                        {modaldeletar && (
                            <div className="fundo-modal2">
                                <div className="modal-deletar2">
                                    <h1>Deletar Produto {nome}</h1>
                                    <button onClick={() => { deletar(), setModalDeletar(false), setModal(false) }}>Confirmar a exclusão</button> 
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