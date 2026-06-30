
function validarFormulario(event) {
    // impede o envio padrão do formulário
    event.preventDefault();

    const nome = document.getElementById('nome').value.trim();
    const email = document.getElementById('email').value.trim();
    const mensagem = document.getElementById('mensagem').value.trim();

    // limpa erros anteriores
    document.getElementById('erro-nome').textContent = '';
    document.getElementById('erro-email').textContent = '';
    document.getElementById('erro-mensagem').textContent = '';

    let valido = true;

    // verifica se o nome foi colocado
    if (nome === '') {
        document.getElementById('erro-nome').textContent = 'Por favor, informe seu nome.';
        valido = false;
    }

    // Vverifica se o email ta certo
    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email === '') {
        document.getElementById('erro-email').textContent = 'Por favor, informe seu e-mail.';
        valido = false;
    } else if (!regexEmail.test(email)) {
        document.getElementById('erro-email').textContent = 'E-mail inválido. Ex: usuario@dominio.com';
        valido = false;
    }

    // verifica se a mensagem foi preenchida
    if (mensagem === '') {
        document.getElementById('erro-mensagem').textContent = 'Por favor, escreva sua mensagem.';
        valido = false;
    }

    // se tudo estiver certo, limpa o formulário e exibe o a caixinha
    if (valido) {
        document.getElementById('formulario').reset();
        abrirModal();
    }
}



function abrirModal() {
    document.getElementById('modal-overlay').classList.add('ativo');
}

function fecharModal() {
    document.getElementById('modal-overlay').classList.remove('ativo');
}

// fecha o modal se clicar fora dele
document.getElementById('modal-overlay').addEventListener('click', function(event) {
    if (event.target === this) {
        fecharModal();
    }
});



function alternarTema() {
    const corpo = document.body;
    const btn = document.getElementById('tema-btn');

    corpo.classList.toggle('tema-claro');

    // troca o ícone conforme o tema ativo
    if (corpo.classList.contains('tema-claro')) {
        btn.textContent = '🌙';
    } else {
        btn.textContent = '☀️';
    }
}



// destaca o link do menu correspondente à seção visível na tela
const secoes = document.querySelectorAll('.secao, .cabecalho');
const linksMenu = document.querySelectorAll('.menu-link');

window.addEventListener('scroll', () => {
    let atual = '';

    secoes.forEach(secao => {
        const topo = secao.offsetTop - 100;
        if (window.scrollY >= topo) {
            atual = secao.getAttribute('id');
        }
    });

    linksMenu.forEach(link => {
        link.classList.remove('ativo');
        if (link.getAttribute('href') === '#' + atual) {
            link.classList.add('ativo');
        }
    });
});
