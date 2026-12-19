# Trilha Jovem Ativa

Quero um app de dinâmicas para cultos de jovens, no estilo do https://appdinamicasparajovens.lovable.app/. Comece a construir uma versão mínima, com a tela inicial e 3 dinâmicas por categoria, sem incluir os bônus por enquanto. Depois vou pedindo o resto aos poucos (para economizar créditos).

## Locked
- Visual de app de celular (coluna central), cabeçalho azul-escuro com ícone ✦. Título "Dinâmicas para Cultos de Jovens", subtítulo "Atividades para encontros, cultos e grupos de jovens".
- Tela de boas-vindas: "Seja muito bem-vindo(a)!" e botão "🚀 COMEÇAR AGORA".
- Início: cartões de estatística (dinâmicas, categorias, concluídas), busca "Buscar dinâmica ou categoria..." e 12 categorias com emoji: Quebra-gelo, Integração, Descontração, Reflexão, Jogos e desafios, Comunhão, Fé e propósito, Com a Bíblia, Conversas e conexões, Momentos de avivamento, Pequenos grupos e células, Eventos especiais.
- 45 dinâmicas na categoria Quebra-gelo e 3 em cada uma das outras 11 categorias (78 no total).
- Página de cada dinâmica: categoria, título, Objetivo, Participantes · Duração, Materiais necessários (com "Opção sem custo"), Como realizar (passo a passo numerado), Dica para o líder e botão "Marcar como concluída" (progresso salvo no aparelho).
- Fora desta versão, a pedido do usuário: bônus exclusivos, materiais adicionais e tela de ofertas/checkout ("+ Conteúdos").

## Não repetir estes problemas do app de referência
- Passo a passo genérico que não descreve a atividade — cada dinâmica precisa de instruções reais e específicas.
- Dinâmicas duplicadas ou com títulos parecidos.
- Erros de escrita e pluralização (ex.: "Emojí", "Benção", "1 dinâmicas concluídas"); contadores e progresso devem bater com o que foi concluído.
- Endereço que não muda entre telas (o voltar do celular fecha o app e não dá para compartilhar uma dinâmica) — cada tela/dinâmica com sua própria URL.
- Lista sem marcar as concluídas; subtítulo repetindo o objetivo; busca sem mostrar quantos resultados.

## Open
Arquitetura, layout em telas maiores, estados vazios (ex.: busca sem resultado), acessibilidade e os números exibidos (mostrar a quantidade real de dinâmicas, não "530").

Build a real working app, not a clickable prototype.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://trilha-jovem-ativa.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/be430f7a-ed85-424d-8e22-fea8cf58192f).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
