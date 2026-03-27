const nomes = [];
function renderizarLista() {
    const lista = document.getElementById('lista');
    while (lista.firstChild) {
        lista.removeChild(lista.firstChild);
    }

    nomes.forEach(nome => {
        const div = document.createElement('div');
        div.textContent = nome;
        div.style.padding = '10px';
        div.style.margin = '5px 0';
        div.style.backgroundColor = '#f0f0f0';
        div.style.border = '1px solid #ccc';
        div.style.borderRadius = '4px';
        lista.appendChild(div);
    });
}

document.getElementById('adicionar').addEventListener('click', function() {
    const inputNome = document.getElementById('nome');
    const nome = inputNome.value.trim();
    
    if (nome !== '') {
        nomes.push(nome);
        inputNome.value = '';
        renderizarLista();
    }
});

document.getElementById('limpar').addEventListener('click', function() {
    const lista = document.getElementById('lista');
    
    while (lista.firstChild) {
        lista.removeChild(lista.firstChild);
    }
    
    nomes.length = 0;
});