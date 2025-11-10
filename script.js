function buscaCep(event){
    event.preventDefault() /*faz com que a página não se atualize sozinha, impedindo que o formulário recarregue a página*/
    let cep = document.getElementById("cep").value
    /*fetch: faz a requisição na API do ViaCep*/
    document.getElementById("resultado").innerHTML = "<p>buscando<strong>Cep</strong></p>"
    fetch ("https://viacep.com.br/ws/" + cep + "/json/")
    .then(resposta => resposta.json())
    .then(dados => {
        if (dados.erro){
            document.getElementById("resultado").innerHTML = "<p>CEP NÃO ENCONTRADO</p>"
            return;
        }

        document.getElementById("resultado").innerHTML = 
        `Rua ${dados.logradouro} 
        Bairro ${dados.bairro} 
        Localidade ${dados.localidade}  
        Estado ${dados.estado} 
        uf ${dados.uf}` 
        
    })

    .catch (() => {
        document.getElementById("resultado").innerHTML = "<p>Erro ao buscar o cep </p>";
    })
}
