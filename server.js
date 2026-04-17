const express = require('express');
const path = require('path');

const app = express();
const PORT = 4000;


app.use(express.static(path.join(__dirname, 'public')));


app.use(express.urlencoded({ extended: true }));
app.use(express.json());


app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});


app.get('/contato', (req, res) => {
  res.sendFile(path.join(__dirname, 'contato.html'));
});


app.get('/servicos', (req, res) => {
  res.sendFile(path.join(__dirname, 'servicos.html'));
});

app.get('/sobre', (req, res) => {
  res.sendFile(path.join(__dirname, 'sobre.html'));
});


app.post('/contato', (req, res) => {
  const { nome, email, mensagem } = req.body;
  console.log('📩 Nova mensagem recebida:');
  console.log(`   Nome: ${nome}`);
  console.log(`   E-mail: ${email}`);
  console.log(`   Mensagem: ${mensagem}`);
  
  res.send(`
    <!DOCTYPE html>
    <html lang="pt-BR">
    <head>
      <meta charset="UTF-8">
      <title>Mensagem Enviada – NexDigital</title>
      <link rel="stylesheet" href="/style.css">
    </head>
    <body>
      <nav class="navbar">
        <a href="/" class="logo">Nex<span>Digital</span></a>
        <ul>
          <li><a href="/">Início</a></li>
          <li><a href="/servicos">Serviços</a></li>
          <li><a href="/sobre">Sobre</a></li>
          <li><a href="/contato" class="nav-cta">Contato</a></li>
        </ul>
      </nav>
      <main class="success-page">
        <div class="success-card">
          <div class="success-icon">✓</div>
          <h1>Mensagem enviada!</h1>
          <p>Obrigado, <strong>${nome}</strong>! Entraremos em contato pelo e-mail <strong>${email}</strong> em breve.</p>
          <a href="/" class="btn-primary">Voltar ao início</a>
        </div>
      </main>
    </body>
    </html>
  `);
});

app.use((req, res) => {
  res.status(404).sendFile(path.join(__dirname, '404.html'));
});

app.listen(PORT, () => {
  console.log(`✅ Servidor rodando em http://localhost:${PORT}`);
  console.log(`   Rotas disponíveis:`);
  console.log(`   → http://localhost:${PORT}/`);
  console.log(`   → http://localhost:${PORT}/servicos`);
  console.log(`   → http://localhost:${PORT}/sobre`);
  console.log(`   → http://localhost:${PORT}/contato`);
  console.log(`\n   Pressione Ctrl+C para encerrar.`);
});
