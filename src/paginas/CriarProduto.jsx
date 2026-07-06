import { useState } from "react"

export default function CriarProduto({ usuarioLogado, navegar }) {
    const [nome, setNome] = useState('')
    const [urlImage, setUrlImage] = useState('')

    if (!usuarioLogado || usuarioLogado.tipo !== 'adm') {
        return (
            <div >
                <h2>Acesso Negado</h2>
                <button onClick={() => navegar('produtos')}>Voltar para Produtos</button>
            </div>
        )
    }

    const salvarProduto = async () => {
        if (!nome || !urlImage) {
            alert("Por favor, preencha todos os campos!")
            return
        }

        const resultado = await fetch('http://localhost:3000/produtos', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ nome, urlImage })
        })

        const data = await resultado.json()

        if (resultado.ok) {
            alert(data.mensagem)
            setNome('')
            setUrlImage('')
            navegar('produtos')
        } else {
            alert(data.error || "Erro ao criar produto")
        }
    }

    return (
        <div>
            <h1>Novo Produto (Painel ADM)</h1>
            <hr />

            <p>Nome do Produto:</p>
            <input
                type="text"
                value={nome}
                placeholder="Ex: Smartphones"
                onChange={(e) => setNome(e.target.value)}
            />
            <br />

            <p>URL da Imagem:</p>
            <input
                type="text"
                value={urlImage}
                placeholder="https://linkdaimagem.com/foto.jpg"
                onChange={(e) => setUrlImage(e.target.value)}
            />
            <br /><br />

            <button onClick={salvarProduto}>Salvar Produto</button>

            <button onClick={() => navegar('produtos')}>Cancelar</button>
        </div>
    )
}