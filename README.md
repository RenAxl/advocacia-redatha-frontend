# Advocacia Redatha Frontend

Projeto React 18 com TypeScript 4.9 e Vite 4.5.

A pasta se chama `advocacia-redatha-frontend`. O campo `name` do `package.json`
foi mantido como `locadora-rdt-front-react`, conforme a configuração solicitada.
As versões das dependências e o override de `node-releases` também foram
mantidos conforme solicitado.

## Desenvolvimento

Na pasta do projeto:

```bash
npm install
npm run dev
```

O Vite informa no terminal o endereço local, normalmente `http://localhost:5173`.
O comando `npm start` também inicia o servidor de desenvolvimento.

## Compilação

```bash
npm run build
```

O comando verifica o TypeScript e gera os arquivos de produção em `dist/`.
Para visualizar a compilação localmente:

```bash
npm run preview
```

## Estrutura inicial

- `src/main.tsx`: inicialização do React, BrowserRouter e estilos das bibliotecas.
- `src/App.tsx`: componente inicial da aplicação.
- `vite.config.ts`: configuração do Vite com o plugin React.
- `tsconfig.json`: configuração do TypeScript.

Bootstrap, PrimeReact, PrimeFlex, PrimeIcons e Font Awesome têm seus estilos
carregados na entrada da aplicação. Axios está disponível para futuras chamadas
HTTP. A integração com o backend ainda não está implementada.
