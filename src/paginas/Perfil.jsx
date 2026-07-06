export default function Perfil({ usuarioLogado }) {
    if (!usuarioLogado) {
        return <p>Você precisa estar logado para ver essa página.</p>
    }

    return (
        <div>
            <h2>Meu Perfil</h2>
            <hr />
            <p>Nome Cadastrado: {usuarioLogado.nome}</p>
            <p>E-mail de Acesso: {usuarioLogado.email}</p>
            <p>Nível de Permissão: {usuarioLogado.tipo.toUpperCase()}</p>
        </div>
    )
}