// Seletores
const form = document.querySelector('#form-post');
const titulo = document.querySelector('#titulo');
const conteudo = document.querySelector('#conteudo');

const tituloRenderizar = document.querySelector('#renderizador-titulo');
const conteudoRenderizar = document.querySelector('#renderizador-conteudo');

// Evento de submit
form.addEventListener('submit', function (event) {
  event.preventDefault();

  // Objeto obrigatório
  const data = {
    title: titulo.value,
    body: conteudo.value,
    userId: 1
  };

  // Fetch POST
  fetch('https://jsonplaceholder.typicode.com/posts', {
    method: 'POST',
    body: JSON.stringify(data),
    headers: {
      "Content-type": "application/json; charset=UTF-8"
    }
  })
    .then(response => response.json())
    .then(data => {
      console.log(data);

      // Renderização
      tituloRenderizar.innerHTML = data.title;
      conteudoRenderizar.innerHTML = data.body;

      // Limpar inputs
      titulo.value = '';
      conteudo.value = '';
    })
    .catch(error => {
      console.error('Erro:', error);
    });
});
