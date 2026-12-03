# VassCommerce Web

Painel front-end para gerenciar o catálogo de produtos da VassCommerce. Construído com React e Vite, consome uma API REST em Spring Boot.

Este projeto foi desenvolvido como entrega da atividade guiada da disciplina Laboratório de Programação FullStack, Universidade de Vassouras, sob orientação do Prof. Me. Tássio Auad.

## O que o projeto faz

O VassCommerce Web é uma interface que permite visualizar, criar, editar e excluir produtos de um catálogo. Ele não armazena dados: toda a informação fica em uma API separada (o arquivo `vasscommerce-api.jar`, fornecido pelo professor). O front-end apenas consome essa API.

Funcionalidades principais:

- **Vitrine de produtos**: lista os produtos em cartões, mostrando preço, categoria, estoque e botões de ação.
- **Filtros**: filtrar por categoria (faz nova requisição à API) e buscar por nome (filtra localmente, sem requisição).
- **Cadastro de produto**: formulário para criar um novo produto, com validação que mostra os erros devolvidos pela API embaixo de cada campo.
- **Edição de produto**: o mesmo formulário serve para editar, vindo já preenchido com os dados do produto.
- **Exclusão de produto**: remove um produto após confirmação, sem recarregar a lista.
- **Tratamento de erros**: erros de validação (400) aparecem sob cada campo; erros de regra de negócio (422) aparecem no topo; API fora do ar mostra mensagem clara.

## Tecnologias utilizadas

- **React 19**: biblioteca para construir a interface com componentes reutilizáveis.
- **Vite 8**: ferramenta de build e servidor de desenvolvimento (rápido, com hot reload).
- **JavaScript (ESNext)**: linguagem do projeto (sem TypeScript).
- **fetch + AbortController**: para fazer requisições HTTP e cancelar requisições obsoletas.
- **CSS Modules**: para isolar o estilo de cada componente.
- **Oxlint**: análise estática de código (`npm run lint`).

A API consumida é feita em **Spring Boot 4** com **JPA** e banco **H2 em memória**, rodando na porta 8080.

## Estrutura do projeto

O projeto segue o padrão **feature-first**: o código é organizado por funcionalidade de negócio (catálogo) e por reuso compartilhado (shared), não por tipo de arquivo.

```
vasscommerce-web/
├── public/                     # Assets estáticos (favicon)
├── src/
│   ├── features/
│   │   └── catalogo/           # Tudo sobre produtos e categorias
│   │       ├── index.js        # Barril: expõe as páginas ao App
│   │       ├── components/     # Peças de UI da feature
│   │       │   ├── index.js            # Barril dos componentes
│   │       │   ├── FiltroProdutos.jsx  # Select de categoria + busca
│   │       │   ├── ListaProdutos.jsx   # Lista com .map e key estável
│   │       │   ├── ProdutoCard.jsx     # Cartão de um produto
│   │       │   ├── ProdutoCard.module.css  # Estilo isolado do cartão
│   │       │   └── ProdutoForm.jsx     # Formulário (criar e editar)
│   │       ├── hooks/          # Estado + efeitos reaproveitáveis
│   │       │   ├── useProdutos.js      # Lista produtos + filtro categoria
│   │       │   ├── useProduto.js       # Busca um produto por id
│   │       │   └── useCategorias.js    # Lista categorias
│   │       ├── pages/          # Telas (orquestram hooks e componentes)
│   │       │   ├── CatalogoPage.jsx    # Vitrine + filtros + exclusão
│   │       │   └── ProdutoFormPage.jsx # Decide POST vs PUT
│   │       ├── services/       # Nome para cada endpoint da API
│   │       │   ├── categoriasService.js
│   │       │   └── produtosService.js
│   │       └── utils/
│   │           └── produtoFormulario.js # Conversão formulário <-> DTO
│   ├── shared/                 # O que qualquer feature pode reusar
│   │   ├── api/
│   │   │   └── http.js         # Única função que chama fetch
│   │   ├── components/
│   │   │   ├── index.js        # Barril
│   │   │   ├── Aviso.jsx       # Mensagens info/sucesso/erro
│   │   │   ├── Cabecalho.jsx   # Barra de navegação
│   │   │   └── Campo.jsx       # Rótulo + controle + mensagem de erro
│   │   └── utils/
│   │       └── formatarMoeda.js # Formata valor em R$
│   ├── App.jsx                 # Torre de controle (troca de telas)
│   ├── main.jsx                # Ponto de entrada do React
│   └── index.css               # CSS global (cores, botões, grade)
├── index.html                  # HTML raiz
├── vite.config.js              # Configuração do Vite (proxy, alias)
├── jsconfig.json               # Faz o editor entender o alias @
├── package.json                # Scripts e dependências
└── README.md                   # Este documento
```

### O que significa cada pasta

- **`features/catalogo/`**: contém tudo que é específico do catálogo de produtos (componentes, hooks, páginas, serviços, utilitários). Se você for mexer em algo relacionado a produtos, é aqui.
- **`shared/`**: contém tudo que pode ser reusado por qualquer feature (cliente HTTP, componentes genéricos como Aviso e Campo, utilitários como formatarMoeda).
- **`components/` dentro de `features/catalogo/`**: peças de UI específicas do catálogo (cartão, lista, formulário, filtro).
- **`hooks/`**: funções que encapsulam estado e efeitos (buscar dados, lidar com carregamento e erro).
- **`pages/`**: telas completas que combinam hooks e componentes.
- **`services/`**: funções que dão nome a cada endpoint da API (listarProdutos, criarProduto, etc.). As telas nunca montam URLs; elas chamam esses serviços.
- **`utils/`**: funções auxiliares (converter formulário para DTO, validar campos).

### O que é um "barril" (index.js)

Cada pasta tem um `index.js` que exporta tudo que está dentro dela. Isso permite importar assim:

```javascript
import { ListaProdutos, ProdutoCard } from '../components'
```

em vez de:

```javascript
import ListaProdutos from '../components/ListaProdutos'
import ProdutoCard from '../components/ProdutoCard'
```

### O que é o alias `@`

No `vite.config.js` e no `jsconfig.json`, configuramos `@` para apontar para `src/`. Assim, em vez de escrever:

```javascript
import { request } from '../../../shared/api/http'
```

escrevemos:

```javascript
import { request } from '@/shared/api/http'
```

Fica mais limpo e não quebra se você mover o arquivo de pasta.

## Pré-requisitos

Antes de rodar, você precisa ter instalado:

- **Node.js** (versão 22 ou 24, que já traz o npm). Verifique com `node -v` e `npm -v`.
- **JDK 17 ou superior** (apenas para rodar a API). Verifique com `java -version`.
- **Navegador moderno** (Chrome, Edge ou Firefox) com DevTools (F12).

### Windows/PowerShell

Se ao rodar `npm run dev` aparecer o erro "execução de scripts está desabilitada", abra o PowerShell como administrador e execute:

```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned
```

Depois digite `S` (de Sim) e dê Enter.

## Como rodar o projeto

O projeto tem duas partes que precisam rodar ao mesmo tempo: a API (back-end) e o front-end.

### Passo 1: Rodar a API

A API é fornecida pelo professor (arquivo `vasscommerce-api.jar`) e **não está neste repositório**. Salve o `.jar` em uma pasta sua e execute, a partir dessa pasta:

```bash
java -jar vasscommerce-api.jar
```

Aguarde aparecer a mensagem `Started VassCommerceApiApplication`. A API fica disponível em `http://localhost:8080`.

**Importante**: deixe este terminal aberto. A API guarda os dados em memória, então cada vez que você reinicia, tudo volta aos dados de exemplo (5 categorias e 10 produtos).

### Passo 2: Instalar e rodar o front-end

Abra **outro terminal** (não feche o da API), entre na pasta do projeto e execute:

```bash
npm install
npm run dev
```

O front-end fica disponível em `http://localhost:5173`. O hot reload está ativo: ao salvar qualquer arquivo, o navegador atualiza sozinho.

### Passo 3: Testar

Abra `http://localhost:5173` no navegador. Você deve ver a vitrine com os produtos de exemplo.

Para testar a comunicação com a API, acesse `http://localhost:5173/api/categorias`: deve aparecer o JSON das categorias.

## Configuração

### Proxy (vite.config.js)

O front roda na porta 5173 e a API na porta 8080. Para o navegador, são origens diferentes, o que causaria erro de CORS. A solução é pedir ao Vite que repasse tudo que começa com `/api` para a API:

```javascript
const proxyDaApi = { '/api': 'http://localhost:8080' }

export default defineConfig({
  plugins: [react()],
  resolve: { alias: { '@': path.resolve(import.meta.dirname, './src') } },
  server:  { proxy: proxyDaApi },
  preview: { proxy: proxyDaApi },
})
```

Assim, quando o front chama `/api/produtos`, o Vite repassa para `http://localhost:8080/api/produtos` sem que o navegador perceba.

### Alias @ (jsconfig.json)

```json
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": { "@/*": ["src/*"] },
    "jsx": "react-jsx"
  },
  "include": ["src"]
}
```

Isso faz o VS Code (ou outro editor) entender o alias `@` e autocompletar os caminhos.

### Não há variáveis de ambiente

O `BASE_URL = '/api'` está fixo no arquivo `shared/api/http.js`. O que resolve a comunicação em desenvolvimento é o proxy do Vite, não um arquivo `.env`.

## Build de produção

Para gerar a versão final do projeto (arquivos estáticos prontos para deploy):

```bash
npm run lint     # análise estática (Oxlint)
npm run build    # gera a pasta dist/
npm run preview  # serve dist/ em http://localhost:4173
```

O `preview` também usa o proxy, então o app funciona igual na porta 4173 desde que a API esteja rodando.

## Contrato da API

### Endpoints de produto

| Método | URI | O que faz | Sucesso | Erros |
|---|---|---|---|---|
| GET | `/api/produtos` | lista todos | 200 | - |
| GET | `/api/produtos?categoriaId=2` | só da categoria 2 | 200 | - |
| GET | `/api/produtos?nome=mon` | nome contém "mon" | 200 | - |
| GET | `/api/produtos/{id}` | busca um | 200 | 404 |
| POST | `/api/produtos` | cria | 201 | 400, 422 |
| PUT | `/api/produtos/{id}` | substitui o inteiro | 200 | 400, 404, 422 |
| DELETE | `/api/produtos/{id}` | exclui | 204 | 404 |

### DTO de entrada de produto (POST/PUT)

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

Regras de validação:

- `nome`: obrigatório, 2 a 100 caracteres
- `descricao`: opcional, até 500 caracteres
- `preco`: obrigatório, maior que zero, até 2 casas decimais
- `precoPromocional`: opcional (`null`), maior que zero e menor que `preco`
- `estoque`: obrigatório, inteiro maior ou igual a zero
- `categoriaId`: obrigatório, categoria existente

**Atenção**: `preco`, `estoque` e `categoriaId` são números, não strings.

### DTO de saída de produto (resposta)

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

Os campos `emPromocao` e `disponivel` já vêm calculados pela API. A resposta traz `categoria.id` aninhado; o envio usa `categoriaId`. Por isso existem as funções `paraDto()` e `paraFormulario()` no arquivo `produtoFormulario.js` para fazer a conversão.

## Tratamento de erros

| Status | Quando | Onde aparece no front |
|---|---|---|
| 400 | Campo inválido (com `fields`) | Mensagem sob cada campo |
| 404 | Recurso não existe | Aviso geral |
| 409 | Conflito (ex.: excluir categoria com produtos) | Aviso geral |
| 422 | Regra de negócio violada (ex.: promoção maior que preço) | Aviso no topo |
| 502/500 | API fora do ar | "A API não respondeu..." |

Corpo padrão de erro:

```json
{
  "status": 400,
  "error": "Há campos inválidos.",
  "fields": { "preco": "O preço deve ser maior que zero." },
  "path": "/api/produtos",
  "timestamp": "2026-11-12T16:00:00Z"
}
```

O arquivo `shared/api/http.js` captura `status` e `fields` em uma classe `ApiError`. O formulário distribui: `setErros(ex.campos)` (por campo) e `setErroGeral(ex.message)` (topo).

## Erros comuns

| Sintoma | Causa | Correção |
|---|---|---|
| `Unable to access jarfile` | Terminal fora da pasta do `.jar` | Use `cd` até a pasta do `.jar` |
| Porta 8080/5173 ocupada | Outra instância rodando | Feche o terminal antigo; o Vite sobe na 5174 |
| `/api` devolve HTML ou 404 | Proxy não aplicado | Confira `vite.config.js` e reinicie `npm run dev` |
| `Failed to resolve import "@/..."` | Alias não configurado | Confira `vite.config.js` + `jsconfig.json` |
| `Failed to resolve import "./X"` | Arquivo não existe | Crie o arquivo antes de exportar no barril |
| Tela em branco | Import de algo inexistente | Abra o Console (F12) |
| Produtos cadastrados sumiram | API foi reiniciada | Os dados ficam em memória e voltam ao exemplo a cada início |

## Aviso sobre o projeto

Este repositório contém o front-end (React + Vite) desenvolvido como entrega da atividade guiada da disciplina Laboratório de Programação FullStack, Universidade de Vassouras, sob orientação do Prof. Me. Tássio Auad.

A API Spring Boot (`vasscommerce-api.jar`) que este front-end consome **não está incluída neste repositório**. Ela foi fornecida pelo professor e deve ser obtida separadamente (via AVA ou distribuição em aula). O front-end foi construído para consumir essa API conforme o contrato documentado na seção "Contrato da API".

O código do front-end foi desenvolvido como parte dos requisitos de avaliação da disciplina. O uso deste código fora do contexto acadêmico deve respeitar os direitos do autor da API e as normas da instituição.