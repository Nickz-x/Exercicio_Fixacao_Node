const usuarios = [];

function adicionarUsuario(nome, email) {
    const novoUsuario = { id: usuarios.length + 1, nome, email };
    usuarios.push(novoUsuario);
    console.log("Usuário cadastrado com sucesso!");
}

function listarUsuarios() {
    console.log("--- Lista de Usuários ---");
    console.table(usuarios);
}

// Testando o cadastro
adicionarUsuario("Nicolas", "nicolas@email.com");
adicionarUsuario("Joao", "joao@email.com");
listarUsuarios();