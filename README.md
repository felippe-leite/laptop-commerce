# Castro Notebooks — catálogo online

Landing page construída com Next.js, React e TypeScript. Inclui catálogo pesquisável, filtros por perfil, marca e preço, páginas de detalhes para cada notebook e contato pelo WhatsApp.

## Organização do código

- `src/app/`: rota principal, páginas de detalhes em `/produtos/[slug]`, layout e estilos globais.
- `src/components/layout/`: cabeçalho e rodapé.
- `src/components/sections/`: hero, benefícios e chamada para contato.
- `src/components/catalog/`: catálogo interativo, cartões e galeria de fotos nas páginas de detalhes.
- `src/data/`: dados, especificações e informações complementares dos notebooks.
- `src/lib/`: utilitários compartilhados, como a integração com WhatsApp.

## Rodar localmente

1. Instale as dependências com `npm install`.
2. Copie `.env.example` para `.env.local` e informe o número do WhatsApp em `NEXT_PUBLIC_WHATSAPP_NUMBER`, com código do país, DDD e número (somente dígitos).
3. Inicie o servidor com `npm run dev` e abra `http://localhost:3000`.

## Antes de publicar

- O símbolo transparente está em `public/images/castro-notebooks-symbol.png` e é usado também no favicon em `src/app/icon.png`. As fotos do catálogo estão em `public/images/`; as galerias das páginas de detalhes estão em `public/images/product-gallery/`, extraídas e ajustadas das capturas enviadas.
- Atualize produtos, preços, especificações, detalhes comerciais e associações de imagens em `src/data/products.ts`.
- Ajuste os textos à identidade e às condições comerciais da loja.
- Confirme disponibilidade e direitos de uso das imagens e fontes externas.

Use `npm run lint` e `npm run build` para validar o projeto.