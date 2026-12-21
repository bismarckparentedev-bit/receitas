# Receitas

Caderno de receitas para o celular, com modo cozinhar passo a passo, cronômetros e planejamento de eventos. Funciona offline e os dados ficam só no aparelho.

## O que faz

- Anota receitas divididas em três partes: **Ingredientes e medidas** (com ajuste de porções), **Preparo** e **Fluxo**.
- **Modo cozinhar**: uma etapa por tela, com cronômetro opcional por etapa. Ao zerar, toca alarme e vibra, e pode avançar sozinho para a próxima etapa. Cronômetros em paralelo (como o forno) continuam rodando enquanto você segue.
- **Eventos** (ex.: Ceia de Natal): cada prato é uma receita, com porções ajustadas ao número de convidados, lista de compras somada e sugestão de horário para começar cada prato.
- Importa e exporta receitas, eventos e backup completo em JSON. Também importa colando um texto simples.
- Tema claro e escuro, instalável como app (PWA).

## Como rodar

Na pasta do projeto:

```
python -m http.server 8766
```

Abra `http://127.0.0.1:8766/index.html`. No Chrome do Android, abra o menu e escolha "Instalar e criar atalho → Instalar".

## Estrutura

- `index.html`: interface e lógica (HTML, CSS e JavaScript em um arquivo só)
- `sw.js`: cache offline e avisos dos cronômetros
- `manifest.json` e `icon-*.png`: dados da instalação como app

Os dados ficam no `localStorage` do navegador (chave `rc`). Há um botão para carregar receitas de exemplo na tela inicial.

Licença: [MIT](LICENSE).
