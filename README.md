# Bodas de Namoro

Um site estático, romântico e responsivo para acompanhar o tempo de namoro
desde 19 de julho de 2023. A página calcula automaticamente:

- anos, meses e dias juntos;
- total de dias do relacionamento;
- dias restantes até o próximo 19 de julho;
- boda correspondente ao aniversário;
- próximas bodas e datas;
- mensagem especial no dia 19 de julho.

O projeto usa apenas HTML, CSS e JavaScript puro. Não há backend, processo de
build, dependências ou APIs externas.

## Como abrir

Abra o arquivo `index.html` diretamente no navegador. Como os arquivos são
estáticos, não é necessário instalar ou executar nada.

## Como personalizar

As configurações principais ficam no começo de `script.js`.

### Alterar o nome do casal

Edite o valor de `COUPLE_NAME`:

```js
const COUPLE_NAME = "Nome 1 & Nome 2";
```

### Alterar a data inicial

Edite `START_DATE` usando o formato `AAAA-MM-DD`:

```js
const START_DATE = "2023-07-19";
```

### Alterar as bodas

Edite, remova ou acrescente itens no objeto `BODAS_NAMORO`:

```js
const BODAS_NAMORO = {
  1: "Bodas de Milagre",
  2: "Bodas de Dedo-de-moça",
  3: "Bodas de Cristal",
};
```

Quando um ano ainda não estiver na lista, o site mostra automaticamente
`11º aniversário de namoro`, por exemplo.

## Como publicar no GitHub Pages

1. Crie um repositório no GitHub e envie os arquivos para a branch `main`.
2. Abra **Settings** no repositório.
3. No menu lateral, acesse **Pages**.
4. Em **Build and deployment**, escolha **Deploy from a branch**.
5. Selecione a branch `main`, a pasta `/ (root)` e clique em **Save**.
6. Aguarde a publicação. O endereço terá o formato
   `https://SEU-USUARIO.github.io/NOME-DO-REPOSITORIO/`.

## Estrutura

```text
.
├── index.html
├── style.css
├── script.js
└── README.md
```
