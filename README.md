# Portfólio de Ivan Barbosa

Portfólio profissional bilíngue com apresentação, projetos, habilidades técnicas, experiência e contato. O site usa Next.js com App Router, React, TypeScript e Tailwind CSS.

## Executar localmente

Use Node.js 24.x e npm. Se você usa `nvm`, execute `nvm use` para selecionar a versão indicada em [`.nvmrc`](.nvmrc).

Instale as dependências e inicie o servidor na raiz deste repositório.

```bash
npm ci
npm run dev
```

Abra o site em [localhost:3000](http://localhost:3000). A rota `/` redireciona para `/pt`. Você pode navegar pelo portfólio sem configurar o envio do formulário.

| Página | Português | Inglês |
| --- | --- | --- |
| Sobre | `/pt` | `/en` |
| Projetos | `/pt/projects` | `/en/projects` |
| Skills | `/pt/skills` | `/en/skills` |
| Experiência | `/pt/experience` | `/en/experience` |
| Contato | `/pt/contact` | `/en/contact` |

## Configurar o formulário de contato

1. No painel do Web3Forms, habilite o hCaptcha para o formulário e copie a **Access Key**.
2. Copie [`.env.example`](.env.example) para `.env.local` e preencha `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` com a chave pública do formulário. Reinicie o servidor de desenvolvimento se ele já estiver rodando.

Para testar o envio no macOS com o Google Chrome instalado, inicie o servidor com `npm run dev -- --hostname 127.0.0.1`. Em outro terminal, execute `npm run contact:local` para abrir `http://portfolio.test:3000/pt/contact` em um perfil separado do Chrome. O hCaptcha usa `portfolio.test` como hostname local. Se o servidor estiver na porta `3001`, execute `npm run contact:local -- 3001`.

## Comandos

| Comando | Uso |
| --- | --- |
| `npm test` | Testa a validação dos campos e simula respostas do Web3Forms. |
| `npm run typecheck` | Gera os tipos de rota do Next.js e verifica o TypeScript. |
| `npm run build` | Gera o build de produção. |
| `npm start` | Executa o build de produção localmente. |

## Estrutura

- [`src/app/`](src/app/) contém o layout e as rotas por idioma.
- [`src/components/`](src/components/) contém os componentes da interface.
- [`src/messages/`](src/messages/) reúne os textos em português e inglês.
- [`src/data/`](src/data/) contém os dados de contato, e [`src/lib/`](src/lib/) reúne a lógica compartilhada.
- [`public/`](public/) armazena as imagens, e [`tests/`](tests/) contém os testes do formulário.
