
# Mural Liminal

Um mural de recados anônimos com estética de "espaço liminal" (papel de parede amarelo desbotado, luz fluorescente, bordas retas). Qualquer visitante pode deixar um recado, buscar entre os recados já enviados e navegar por eles em um carrossel.

Projeto desenvolvido como atividade do curso de programação, com foco em JavaScript (manipulação do DOM e consumo de dados) e Bootstrap (grid e componentes), com um backend simples para aprendizado.

**Site no ar:** _(coloque o link aqui depois de hospedar)_

## Tecnologias

- **Front-end:** HTML5, CSS3, Bootstrap 5.3, JavaScript (sem frameworks)
- **Back-end:** Node.js e Express
- **Banco de dados:** SQLite (módulo `node:sqlite`, embutido no Node)
- **Fonte dos títulos:** Imbue (Google Fonts)

## Funcionalidades

- Enviar um recado com nome e mensagem
- Listar os recados em um carrossel, do mais novo para o mais antigo
- Buscar recados por nome ou palavra, com filtro em tempo real
- Apagar um recado, com janela de confirmação
- Contador de caracteres no campo de mensagem
- Contador de visitas guardado no banco de dados, exibido no rodapé

## Requisitos do curso

| Requisito | Onde foi aplicado |
|---|---|
| Manipulação do DOM | `script.js` cria os slides, cards e botões com `createElement`, `append` e `classList` |
| Consumo de dados | `fetch` com GET, POST e DELETE contra a API do próprio projeto |
| Validação de formulário | `required` e `maxlength` no HTML, `checkValidity()` e `was-validated` no JS, mais validação no servidor |
| Filtro dinâmico | Campo de busca que filtra os recados a cada tecla digitada |
| Modal interativo | Confirmação antes de apagar um recado |
| Grid do Bootstrap | `container`, `row` e `col-*` com breakpoints (`col-12 col-lg-4`, `col-12 col-lg-8`, `col-md-7`, `col-md-5`) |
| Navbar | Menu responsivo com botão "hambúrguer" em telas pequenas |
| Cards | Cada recado é um card do Bootstrap |
| Carousel | Os recados são exibidos como slides, com botões e contador de posição |
| Forms e Buttons | Formulário de novo recado, campo de busca e botões estilizados |
| Alert | Exibe mensagens de erro vindas do servidor |

## Como rodar

É necessário ter o [Node.js](https://nodejs.org) instalado, em versão recente (22 ou superior), porque o projeto usa o SQLite embutido (`node:sqlite`).

```bash
git clone https://github.com/SEU-USUARIO/NOME-DO-REPOSITORIO.git
cd NOME-DO-REPOSITORIO/LIMINAL/mural
npm install
npm start
```

Depois, abra `http://localhost:3000` no navegador.

O arquivo do banco (`database.db`) é criado automaticamente na primeira execução.

## Estrutura de pastas

```
LIMINAL/mural/
├── server.js          # servidor Express, rotas da API e banco de dados
├── package.json
├── database.db        # criado automaticamente (ignorado pelo Git)
└── Public/            # arquivos entregues ao navegador
    ├── index.html
    ├── css/style.css
    ├── js/script.js
    └── img/logo.png
```

## Rotas da API

| Método | Rota | O que faz |
|---|---|---|
| GET | `/api/recados` | Lista todos os recados, do mais novo para o mais antigo |
| POST | `/api/recados` | Cria um recado (`nome` e `mensagem`) |
| DELETE | `/api/recados/:id` | Apaga o recado com o ID informado |
| POST | `/api/contador` | Soma 1 ao contador de visitas e devolve o total |

## Segurança

- Os comandos SQL usam parâmetros (`?`), o que protege contra SQL injection.
- Os textos dos recados são inseridos na página com `textContent`, e não com `innerHTML`, o que protege contra XSS.
- O servidor valida os campos mesmo que o navegador já tenha validado, porque os pedidos podem ser enviados sem passar pelo site.

## Limitações conhecidas

- **Os dados podem ser apagados na hospedagem gratuita.** O banco é um arquivo local, e em planos gratuitos o disco do servidor costuma ser apagado quando ele reinicia ou fica inativo. Nesse caso, recados e contador voltam ao zero.
- **O contador conta acessos, não pessoas.** Ele soma 1 a cada vez que a página é carregada, então recarregar a página aumenta o número.
- **Qualquer visitante pode apagar qualquer recado.** Não há login nem permissões, porque o projeto é de aprendizado.
- **O primeiro acesso após um período de inatividade pode demorar cerca de um minuto**, enquanto o servidor gratuito "acorda".

## Possíveis melhorias

- Contar visitantes únicos (por exemplo, com `sessionStorage` e uma rota GET para o contador)
- Login de administrador para apagar recados
- Limite de envios por minuto contra spam
- Banco de dados com armazenamento persistente

## Autoria

Feito por Gabriel Morrinho Fernandes.