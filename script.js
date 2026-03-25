let form = document.getElementById('Formulário');

form.addEventListener('submit', function(e){


    e.preventDefault();

    let valido = true;

    let nome = document.getElementById('nome').Value; 
    let email = document.getElementById('email').Value; 
    let senha = document.getElementById('senha').Value; 

    document.getElementById('errorNome').textContent = '';
    document.getElementById('errorEmail').textContent = '';
    document.getElementById('errorSenha').textContent = '';

    if(nome.length < 3){
        document.getElementById('errorNome').textContent = 'Nome deve ter pelo menos 3 caracteres.';
        valido = false;
    }

    if(!email.includes ('@')){
        document.getElementById('errorEmail').textContent = 'Email deve conter @';
        valido = false;
    }

    if(senha.length < 6){
        document.getElementById('errorSenha').textContent = 'Senha deve conter no mínimo 6 caracteres';
        valido = false;
    }

    if(valido){
        let resultado = document.getElementById('resultado')

        resultado.innerHTML = `
        
        Dados enviados : <br>
        Nome: ${nome} <br>
        Email: ${email} <br>
        Senha: ${senha} <br>

        `;
        form.reset();
    }
})