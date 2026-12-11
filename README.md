# Acervo — Exercício 02

Estante de livros em HTML, CSS e JavaScript puro. Abra index.html no navegador. Não há dependências nem processo de compilação.

## Uso

- Cadastre título, autor, situação de leitura e capa em Novo livro.
- Consulte os registros na grade ou na lista. A busca ignora acentos e aceita título ou autor.
- O lápis abre a edição. A lixeira pede confirmação antes da exclusão.
- Os oito livros iniciais são exemplos. As mudanças ficam no localStorage do navegador, separadas por origem. Não há sincronização entre dispositivos.

## Estrutura

- index.html contém os controles, o formulário e a caixa de diálogo.
- style.css utiliza Grid para a estante e Flexbox para os controles. A grade utiliza uma, duas, três ou quatro colunas conforme a largura disponível.
- app.js contém o CRUD e os exemplos comentados de chamadas GET, POST, PUT e DELETE para uma API futura.

## Publicação

1. Crie um repositório vazio no GitHub. Envie os quatro arquivos deste projeto para a raiz da branch main.
2. Na Vercel, importe esse repositório como novo projeto. Selecione Other, mantenha a raiz do projeto e deixe o comando de build vazio.
3. Selecione Deploy. Abra a URL gerada, cadastre um livro, recarregue, edite e exclua o registro de teste.
4. Entregue os links do repositório e da aplicação publicada.
