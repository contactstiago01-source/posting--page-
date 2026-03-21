<!DOCTYPE html>
<html lang="pt-br">
<head>
  <meta charset="UTF-8">
  <title>Posting Page</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>

  <main>
    <section>
      <h1>Criar Post</h1>

      <form id="form-post">
        <input 
          type="text" 
          id="titulo" 
          placeholder="Digite o título" 
          required
        >

        <textarea 
          id="conteudo" 
          placeholder="Escreva seu conteúdo"
          required
        ></textarea>

        <button type="submit">Postar</button>
      </form>
    </section>

    <section>
      <h1>Post Criado</h1>

      <article>
        <h2 id="renderizador-titulo"></h2>
        <p id="renderizador-conteudo"></p>
      </article>
    </section>
  </main>

  <script src="main.js"></script>
</body>
</html>
