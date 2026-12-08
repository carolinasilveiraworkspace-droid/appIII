# Manual de avaliação de políticas públicas

Site estático (HTML, CSS e JavaScript, sem etapa de build).

## Arquivos

- `index.html`: página, estilos e conteúdo do manual
- `app.js`: interações (abas, menus, exercícios, calculadoras, checklists)
- `preact.module.js`: biblioteca Preact 10 (licença MIT, em `PREACT-LICENSE.txt`)
- `favicon.svg`: ícone da aba do navegador

## Deploy na Vercel

Pelo site (sem linha de comando):

1. Crie um repositório no GitHub e envie esta pasta inteira.
2. Na Vercel, clique em **Add New → Project** e importe o repositório.
3. Em **Framework Preset**, escolha **Other**. Deixe Build Command e Output Directory em branco.
4. Clique em **Deploy**.

Pela linha de comando:

```bash
npm i -g vercel
cd manual-avaliacao-politicas-publicas
vercel          # primeira vez: responde às perguntas e gera uma prévia
vercel --prod   # publica no endereço definitivo
```

## Testar no computador

Os arquivos usam módulos JavaScript, então não abrem com dois cliques no `index.html`. Rode um servidor local na pasta:

```bash
python3 -m http.server 8000
```

e acesse http://localhost:8000.
