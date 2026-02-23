const form = document.getElementById("formCadastro");

form.addEventListener("submit", function(event){
    event.preventDefault()

    const dados = {
        nome: document.getElementById("nome").value,
        email: document.getElementById("email").value,
        telefone: document.getElementById("telefone").value,
        escolha: document.querySelector('input[name="escolha"]:checked').value,
        atualizacoes: document.getElementById("atualizacoes").checked
    };

    console.log(dados)
})