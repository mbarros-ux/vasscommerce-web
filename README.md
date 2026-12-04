# VassCommerce Web

Painel front-end para gerenciar o catálogo de produtos da VassCommerce. Construído com React e Vite, consome uma API REST em Spring Boot.

Este projeto foi desenvolvido como entrega da disciplina Laboratório de Programação FullStack, Universidade de Vassouras.

## O que o projeto faz

O VassCommerce Web é uma interface que permite visualizar, criar, editar e excluir produtos e categorias de um catálogo. Ele não armazena dados: toda a informação fica em uma API separada (o arquivo `vasscommerce-api.jar`, fornecido pelo professor). O front-end apenas consome essa API.

Funcionalidades principais:

- **Vitrine de produtos**: lista os produtos em cartões, mostrando preço, categoria, estoque e botões de ação.
- **Filtros**: filtrar por categoria (faz nova requisição à API) e buscar por nome (filtra no servidor com debounce de 400ms).
- **Cadastro e edição**: formulário único para criar e editar produtos, com validação que mostra os erros da API embaixo de cada campo.
- **Exclusão**: remove um produto ou categoria após confirmação, sem recarregar a lista.
- **Tela de categorias**: CRUD completo de categorias com tratamento do erro 409 (categoria com produtos vinculados).
- **Tratamento de erros**: erros de validação (400) aparecem sob cada campo; erros de regra de negócio (422) aparecem no topo; API fora do ar mostra mensagem clara.
- **Skeleton loading**: cartões cinzas pulsando enquanto os dados carregam.
- **Navegação por rotas**: React Router com URLs reais (`/`, `/produtos/novo`, `/produtos/:id/editar`, `/categorias`).

## Tecnologias utilizadas

- **React 19**: biblioteca para construir a interface com componentes reutilizáveis.
- **Vite 8**: ferramenta de build e servidor de desenvolvimento.
- **JavaScript (ESNext)**: linguagem do projeto.
- **Axios**: cliente HTTP para requisições.
- **React Router DOM**: navegação entre telas.
- **CSS Modules**: isolamento do estilo de cada componente.
- **Oxlint**: análise estática de código.

A API consumida é feita em **Spring Boot 4.1.2** com **JPA** e banco **H2 em memória**, rodando na porta 8080.

## Estrutura do projeto

O projeto segue o padrão **feature-first**: o código é organizado por funcionalidade de negócio e por reuso compartilhado (`shared`).

```
vasscommerce-web/
├── public/
├── src/
│   ├── features/
│   │   ├── catalogo/
│   │   │   ├── components/
│   │   │   │   ├── FiltroProdutos.jsx
│   │   │   │   ├── ListaProdutos.jsx
│   │   │   │   ├── ProdutoCard.jsx
│   │   │   │   ├── ProdutoCard.module.css
│   │   │   │   ├── ProdutoCardSkeleton.jsx
│   │   │   │   └── ProdutoForm.jsx
│   │   │   ├── hooks/
│   │   │   │   ├── useCategorias.js
│   │   │   │   ├── useProduto.js
│   │   │   │   └── useProdutos.js
│   │   │   ├── pages/
│   │   │   │   ├── CatalogoPage.jsx
│   │   │   │   └── ProdutoFormPage.jsx
│   │   │   ├── services/
│   │   │   │   ├── categoriasService.js
│   │   │   │   └── produtosService.js
│   │   │   ├── utils/
│   │   │   │   └── produtoFormulario.js
│   │   │   └── index.js
│   │   └── categorias/
│   │       ├── components/
│   │       │   ├── CategoriaForm.jsx
│   │       │   └── ListaCategorias.jsx
│   │       ├── hooks/
│   │       │   ├── useCategoria.js
│   │       │   └── useCategorias.js
│   │       ├── pages/
│   │       │   ├── CategoriasPage.jsx
│   │       │   └── CategoriaFormPage.jsx
│   │       ├── services/
│   │       │   └── categoriasService.js
│   │       ├── utils/
│   │       │   └── categoriaFormulario.js
│   │       └── index.js
│   ├── shared/
│   │   ├── api/
│   │   │   └── http.js
│   │   ├── components/
│   │   │   ├── Aviso.jsx
│   │   │   ├── Cabecalho.jsx
│   │   │   └── Campo.jsx
│   │   └── utils/
│   │       └── formatarMoeda.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── vite.config.js
├── jsconfig.json
├── package.json
└── README.md
```

## Como rodar o projeto

### 1. Subir a API (terminal A)

A API é fornecida pelo professor (arquivo `vasscommerce-api.jar`) e **não está neste repositório**. Salve o `.jar` em uma pasta sua e execute:

```bash
java -jar vasscommerce-api.jar
```

Aguarde `Started VassCommerceApiApplication`. A API fica em `http://localhost:8080`. Deixe este terminal aberto.

### 2. Rodar o front-end (terminal B)

```bash
cd vasscommerce-web
npm install
npm run dev
```

O front-end fica em `http://localhost:5173`.

### 3. Build de produção

```bash
npm run lint
npm run build       # gera a pasta dist/
npm run preview     # serve em http://localhost:4173
```

## Contrato da API

### Produtos

| Método | URI | Sucesso | Erros |
|---|---|---|---|
| GET | `/api/produtos` | 200 | — |
| GET | `/api/produtos?categoriaId=2` | 200 | — |
| GET | `/api/produtos?nome=mon` | 200 | — |
| GET | `/api/produtos/{id}` | 200 | 404 |
| POST | `/api/produtos` | 201 | 400, 422 |
| PUT | `/api/produtos/{id}` | 200 | 400, 404, 422 |
| DELETE | `/api/produtos/{id}` | 204 | 404 |

### Categorias

| Método | URI | Sucesso | Erros |
|---|---|---|---|
| GET | `/api/categorias` | 200 | — |
| GET | `/api/categorias/{id}` | 200 | 404 |
| POST | `/api/categorias` | 201 | 400, 409 |
| PUT | `/api/categorias/{id}` | 200 | 400, 404, 409 |
| DELETE | `/api/categorias/{id}` | 204 | 404, 409 |

### DTO de entrada (POST/PUT de produto)

```json
{
  "nome": "Teclado Mecânico ABNT2",
  "descricao": "Switches marrons",
  "preco": 249.90,
  "precoPromocional": 199.90,
  "estoque": 15,
  "categoriaId": 1
}
```

Regras:

- `nome`: obrigatório, 2 a 100 caracteres
- `descricao`: opcional, até 500 caracteres
- `preco`: obrigatório, maior que zero, até 2 casas decimais
- `precoPromocional`: opcional (`null`), maior que zero e menor que `preco`
- `estoque`: obrigatório, inteiro maior ou igual a zero
- `categoriaId`: obrigatório, categoria existente

Campos numéricos são números, não strings.

### DTO de saída (resposta de produto)

```json
{
  "id": 1,
  "nome": "Teclado Mecânico ABNT2",
  "descricao": "Switches marrons",
  "preco": 249.90,
  "precoPromocional": 199.90,
  "emPromocao": true,
  "estoque": 15,
  "disponivel": true,
  "categoria": { "id": 1, "nome": "Periféricos" }
}
```

Os campos `emPromocao` e `disponivel` vêm calculados pela API. A resposta traz `categoria.id` aninhado; o envio usa `categoriaId`. As funções `paraDto()` e `paraFormulario()` fazem a conversão.

## Tratamento de erros

| Status | Quando | Onde aparece |
|---|---|---|
| 400 | Campo inválido (com `fields`) | Mensagem sob cada campo |
| 404 | Recurso não existe | Aviso geral |
| 409 | Conflito (ex.: categoria com produtos) | Aviso geral |
| 422 | Regra de negócio violada | Aviso no topo |
| 500 / 502 | API fora do ar | "A API não respondeu..." |

O `ApiError` (em `http.js`) carrega `status` e `campos`. O formulário faz `setErros(ex.campos)` (por campo) e `setErroGeral(ex.message)` (topo).

## Observações

- **Dados em memória (H2)**: a API usa `jdbc:h2:mem:vasscommerce`. Reiniciar a API volta ao seed (5 categorias, 10 produtos).
- **Sem autenticação**: a API não exige token.
- **`location.state` some no F5**: avisos passados via `navigate(..., { state })` são perdidos ao recarregar. Comportamento padrão do React Router.

## Aviso sobre o projeto

Este repositório contém o front-end (React + Vite) desenvolvido como entrega da disciplina Laboratório de Programação FullStack, Universidade de Vassouras.

A API Spring Boot (`vasscommerce-api.jar`) não está incluída neste repositório. Foi fornecida pelo professor e deve ser obtida separadamente. O front-end foi construído para consumir essa API conforme o contrato documentado acima.

O uso deste código fora do contexto acadêmico deve respeitar os direitos do autor da API e as normas da instituição.
