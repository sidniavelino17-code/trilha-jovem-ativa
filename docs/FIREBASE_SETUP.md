# Configuração do Assistente IA — Trilha Jovem Ativa

Projeto Firebase: `brincadeiras-a3d5a`

Este guia foi escrito para ser seguido pelo navegador do celular. **Não é necessário computador, terminal, Firebase CLI ou créditos da Lovable.**

## O que já está no código

- Tela do Assistente IA em `/assistente`.
- Atalhos para planejar reuniões, encontrar dinâmicas, criar quizzes bíblicos e preparar atividades em equipe.
- Integração com Firebase AI Logic e Gemini.
- Consulta ao catálogo existente para recomendar dinâmicas sem inventar títulos.
- O catálogo atual de 488 atividades não deve ser alterado por esta funcionalidade.

O modelo configurado é `gemini-4-hydrogen`, listado atualmente como compatível com Firebase AI Logic.

## Etapa 1 — Ativar o serviço de IA no celular

1. Abra o [painel do projeto Firebase](https://console.firebase.google.com/project/brincadeiras-a3d5a/overview).
2. No menu, procure **Serviços de IA → Lógica de IA (AI Logic)**.
3. Toque em **Começar**.
4. Selecione **API Gemini Developer**.
5. Siga as telas de configuração até concluir.

Se aparecer uma solicitação para ativar faturamento, adicionar cartão ou mudar para um plano pago, **pare e peça orientação antes de confirmar**. Não é necessário contratar nada sem entender as condições.

## Etapa 2 — Proteção App Check

O Firebase passou a exigir App Check para solicitações do Firebase AI Logic. Sem a proteção configurada, o Assistente pode apresentar erro mesmo que a IA já esteja ativada.

1. No Firebase Console, abra **Segurança → App Check**.
2. Entre na aba **Apps** e localize o aplicativo Web deste projeto.
3. Para o provedor Web, o Firebase recomenda **reCAPTCHA Enterprise**.
4. A configuração do reCAPTCHA Enterprise usa uma chave de site pública. Ela pode ser usada no código do aplicativo; a chave secreta, se houver, nunca deve ser compartilhada nem colocada no GitHub.
5. Se a tela pedir criação de chave, faturamento ou cartão, não confirme nenhuma contratação: pare e peça ajuda antes.

Página direta: [App Check do projeto](https://console.firebase.google.com/project/brincadeiras-a3d5a/appcheck/apps).

**Importante:** não envie senhas, tokens de login, chaves secretas, arquivos de conta de serviço ou códigos de depuração. Se for necessário informar uma chave pública de site, confirme primeiro que a tela a identifica como *site key* ou *chave do site* — nunca como *secret key*.

## Etapa 3 — Finalizar o código

Depois que o serviço estiver ativado e o App Check Web estiver registrado, será necessário inserir no arquivo `src/lib/firebase.ts` somente a chave pública de site do reCAPTCHA Enterprise. Essa alteração será feita no GitHub, na branch de desenvolvimento, sem editar arquivos pelo celular.

Não há necessidade de usar `firebase login`, `firebase use` ou instalar programas.

## Teste

Depois da configuração e da publicação autorizada, abra **Assistente** no menu inferior e envie uma pergunta simples, por exemplo:

> Monte uma reunião de 30 minutos com uma dinâmica de integração e uma reflexão bíblica.

A IA pode cometer erros; confira referências bíblicas e adapte as sugestões à realidade do grupo.

## Segurança e custos

- Não colocar chaves secretas, tokens ou credenciais privadas no repositório.
- A configuração Firebase Web (como o ID do app) é pública; credenciais administrativas não são.
- O uso do Gemini e as avaliações do reCAPTCHA podem ter cotas e condições de preço. Confira as informações exibidas no Console antes de aceitar qualquer ativação de faturamento.
- Não mesclar esta branch com `main` nem publicar sem autorização expressa.

## Área privada (separada)

A área privada e qualquer login são independentes do Assistente IA. Não é necessário configurar e-mail/senha para testar o Assistente.