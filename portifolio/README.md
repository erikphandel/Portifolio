# Portfólio — Erik Pungartnik Handel

Projeto em React, Vite e CSS Modules. Layout responsivo em branco e azul, com Sobre mim, Projetos, Habilidades e Contato. Inclui filtros e detalhes dos projetos.

## Executar
Instale Node.js 22.12 ou superior. Abra esta pasta no VS Code e, no terminal, execute:

```bash
npm install
npm run dev
```
Abra o endereço exibido no terminal. Para encerrar, pressione Ctrl+C.

## Personalização
Edite `src/data.js` para alterar apresentação, biografia, cidade, foto, contato, habilidades e projetos. O nome já está preenchido.
Coloque sua foto e capturas de tela em `public/images/` e informe os caminhos em `src/data.js`, como `/images/foto.jpg`.
Os três projetos (loja virtual, painel financeiro e organizador de tarefas) são exemplos ilustrativos. Substitua por projetos reais do curso, com descrições, imagens e URLs de repositório e/ou demonstração. Os links vazios ficam desativados.
Após substituir os exemplos, ajuste os rótulos de exemplo em `src/main.jsx`.
O layout fica em `src/App.module.css`.

## Criar um repositório no GitHub pelo navegador
1. Acesse https://github.com/new e entre em sua conta.
2. Use `portfolio-erik` como nome. Se o avaliador precisar acessar sem convite, escolha Public.
3. Deixe desmarcadas as opções de criar README, .gitignore e licença: este projeto já inclui README e .gitignore.
4. Clique em Create repository.
5. Na página do repositório vazio, clique em uploading an existing file.
6. Arraste o conteúdo desta pasta (incluindo src, public, package.json, package-lock.json, index.html, vite.config.js, README.md e .gitignore). Não envie o ZIP nem uma pasta extra envolvendo o projeto.
7. Registre o envio com a mensagem `Adiciona portfolio` e confirme o commit.

Se você já executou npm install, não envie node_modules. Não envie dist.

## Alternativa pelo terminal
Requer Git instalado. Dentro desta pasta, execute os comandos abaixo, trocando SEU-USUARIO pelo seu usuário do GitHub. Crie antes um repositório vazio chamado portfolio-erik:

```bash
git init
git add .
git commit -m "Adiciona portfolio"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/portfolio-erik.git
git push -u origin main
```
Conclua a autenticação solicitada pelo Git. Se Git pedir sua identidade, configure seu nome e e-mail de commit e repita o commit.

## Build e publicação
```bash
npm run build
npm run preview
```
A pasta de produção é `dist`. Para Vercel ou Netlify, importe o repositório e configure `npm run build` e a saída `dist`.

Versão atual no Sites: https://portfolio-front-end-c2f347.mossybream2048.chatgpt.site
Essa versão é privada. Subir os arquivos ao GitHub não publica automaticamente o site. Para entregar, forneça um endereço acessível ao avaliador e atualize o link neste README.

## Antes da entrega
- Preencher foto, biografia, cidade, habilidades e contatos.
- Substituir os três exemplos pelos projetos reais, com imagens e links.
- Conferir o funcionamento dos links.
- Compartilhar o repositório e uma versão online acessível ao avaliador.
