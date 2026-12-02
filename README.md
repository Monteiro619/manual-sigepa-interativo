# SIGEPA na prática

Um manual interativo e não oficial para consultar os principais procedimentos do SIGEPA sem precisar percorrer o documento inteiro a cada dúvida.

**[Acessar o manual](https://monteiro619.github.io/manual-sigepa-interativo/)**

![Resumo visual do fluxo de reserva](dist/assets/diagrams/reservar.svg)

## Sobre o projeto

Criei este projeto a partir do manual do SIGEPA de junho de 2023. A ideia foi reorganizar o conteúdo por tarefa e transformar um documento extenso em uma consulta mais direta para o dia a dia.

O guia reúne os fluxos de acesso, créditos, passageiros, reserva, emissão, remarcação, cancelamento e reembolso. Cada capítulo apresenta o objetivo, o que precisa estar em mãos, a sequência de passos e uma forma de conferir o resultado.

## O que foi trabalhado

- navegação por jornadas e tarefas;
- busca por procedimentos, termos e companhias aéreas;
- seleção de telas reais do manual acompanhada de resumos visuais para todos os procedimentos;
- modo de leitura, ajuste do tamanho do texto e versão para impressão;
- layout responsivo para celular, tablet, notebook e monitor amplo;
- cuidados de acessibilidade, como navegação por teclado, foco visível e redução de movimento.

## Tecnologias

O projeto foi feito com HTML, CSS e JavaScript puro. Preferi manter a estrutura simples, sem framework ou etapa de compilação, para que o conteúdo seja fácil de consultar, manter e publicar.

## Estrutura

```text
dist/
├── index.html
├── styles.css
├── app.js
└── assets/
    ├── diagrams/
    ├── icons/
    └── screens/
```

O GitHub Pages publica diretamente a pasta `dist` por meio do workflow em `.github/workflows/pages.yml`.

## Executar localmente

Na raiz do repositório, inicie um servidor estático:

```bash
python3 -m http.server 8000 --directory dist
```

Depois, abra `http://localhost:8000` no navegador.

## Fonte e responsabilidade

O conteúdo foi reorganizado com base no **Manual SIGEPA — 06/06/2023**. Este é um projeto pessoal, sem vínculo institucional com a Câmara dos Deputados. Regras, contatos e procedimentos podem mudar; antes de realizar uma operação, confirme as orientações vigentes nos canais oficiais.

As marcas, telas e informações institucionais pertencem aos seus respectivos titulares.

## Autor

Gabriel Monteiro Ramos — arquivista, analista de dados e software.
