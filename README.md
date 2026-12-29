# Biro's Lanches

Site com cardápio, carrinho e checkout (React, TypeScript e Vite).

## Como rodar
Requer Node.js 20 ou mais recente.

    npm install
    npm run dev      # abre em http://localhost:5173
    npm run build    # gera a versão de publicação em dist/

## Onde alterar
- Dados da lanchonete e horários: `src/data.ts`
- Itens e preços: `src/menu.ts`
- Formas de pagamento e texto do resumo: `src/order.ts`
- Cores e estilos: `src/styles.css`
- Fotos e logo: `src/assets/` (imagens provisórias; troque mantendo os nomes)

## Pendências
O site não envia pedidos nem processa pagamentos. O cliente confirma por telefone.

`preview.html` é uma cópia pronta para abrir direto no navegador, sem instalar nada.
