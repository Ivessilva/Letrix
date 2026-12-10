# Letrix: o que já está pronto, o que falta e quanto custa

Atualizado em 10/12/2026.

## Já está pronto (custo zero)

- **Site do jogo** no GitHub Pages (grátis): https://ivessilva.github.io/Letrix/
- **Banco de contas na nuvem** no Supabase, plano gratuito, região São Paulo (projeto "Letrix").
  - Tabela de perfis e tabela de progresso, cada usuário só lê e altera os próprios dados.
  - O plano do usuário (Grátis ou Pro) só pode ser alterado pelo servidor, então ninguém consegue "se dar" o Pro.
  - Exclusão de conta pelo próprio usuário, apagando perfil e progresso na hora.
- **Login com Google** já programado no app. Falta só ativar (veja abaixo, é grátis).
- **Contas neste aparelho e Visitante** continuam funcionando sem internet.
- **Proteção legal básica**:
  - [Política de privacidade](privacidade.html) seguindo a LGPD.
  - [Termos de uso](termos.html), com aviso de que o corretor não substitui revisão humana, sem promessa de aprovação e sem vínculo com Inep, ENEM ou bancas.
  - Aceite obrigatório dos termos com registro de data e versão.
  - Ano de nascimento: menores de 12 anos só usam o modo Visitante; de 12 a 17 anos precisam confirmar a autorização do responsável.
  - Botões "Exportar progresso" (baixar meus dados) e "Excluir minha conta".
  - Sem anúncios, sem rastreadores e sem venda de dados.
- **Estrutura do plano Pro** preparada no banco e um aviso "Letrix Pro em breve" no app.

## Falta fazer, também grátis (você precisa fazer, porque usa a sua conta)

### 1. Ativar o login com Google (uns 15 minutos)

1. Acesse o Google Cloud Console (console.cloud.google.com) com sua conta Google e crie um projeto chamado **Letrix**.
2. Em **APIs e serviços → Tela de consentimento OAuth** (ou "Google Auth Platform → Branding"), escolha **Externo** e preencha:
   - Nome do app: Letrix
   - E-mail de suporte: seu e-mail
   - Página inicial: `https://ivessilva.github.io/Letrix/`
   - Política de privacidade: `https://ivessilva.github.io/Letrix/privacidade.html`
   - Termos de uso: `https://ivessilva.github.io/Letrix/termos.html`
   - Domínios autorizados: `ivessilva.github.io` e `zjhjnvsuyoaxbkeattsg.supabase.co`
   - Escopos: só os básicos (e-mail, perfil, openid). Depois publique o app ("Publicar aplicativo").
3. Em **Credenciais → Criar credenciais → ID do cliente OAuth**:
   - Tipo: **Aplicativo da Web**
   - Origens JavaScript autorizadas: `https://ivessilva.github.io`
   - URIs de redirecionamento autorizados: `https://zjhjnvsuyoaxbkeattsg.supabase.co/auth/v1/callback`
   - Copie o **ID do cliente** e a **chave secreta do cliente**.
4. No Supabase (supabase.com/dashboard), abra o projeto **Letrix**:
   - **Authentication → Sign In / Providers → Google**: ative, cole o ID e a chave secreta, salve.
   - **Authentication → URL Configuration**: em Site URL coloque `https://ivessilva.github.io/Letrix/` e em Redirect URLs adicione `https://ivessilva.github.io/Letrix/**`.

Pronto: o botão Google da tela de entrada passa a funcionar sozinho, sem mudar o código.

### 2. Criar um e-mail de contato

Crie um e-mail só para o Letrix (por exemplo, no Gmail) e me passe. Ele entra na Política de privacidade e nos Termos como canal oficial para pedidos de dados (a LGPD exige um canal de contato). Hoje o canal indicado é sua página do GitHub.

### 3. Manter o banco ativo

No plano gratuito, o Supabase **pausa o projeto depois de 7 dias sem nenhum acesso**. Enquanto houver usuários entrando, ele fica ativo. Se pausar, basta reativar no painel.

## O que tem custo (para quando houver verba)

| Item | Para quê | Custo aproximado |
|---|---|---|
| Domínio próprio (ex.: letrix.com.br) | Endereço profissional e e-mail com o nome do app | cerca de R$ 40 por ano (Registro.br) |
| E-mail transacional (Resend, Brevo ou similar) | Login por e-mail e avisos | grátis até alguns milhares de e-mails por mês, exige domínio próprio |
| Supabase Pro | Banco sem pausa, backups diários, mais capacidade | US$ 25 por mês |
| Correção de redação com IA | Recurso principal do plano Pro | custo por redação corrigida, cobre-se com o preço do Pro |
| Google Play | Publicar o app na Play Store | US$ 25, pagamento único |
| Apple App Store | Publicar no iPhone | US$ 99 por ano |
| Meio de pagamento (Asaas, Mercado Pago, Stripe) | Cobrar o Pro por Pix e cartão | sem mensalidade, só taxa por venda |
| MEI ou empresa | Emitir nota e receber como empresa | taxa mensal do MEI (DAS) |
| Revisão por advogado | Conferir termos e privacidade antes de começar a cobrar | variável |

## Ordem sugerida

1. Ativar o login com Google e criar o e-mail de contato (grátis).
2. Divulgar o app grátis e acompanhar quantas pessoas voltam depois de 7 dias.
3. Com usuários fiéis: domínio próprio, MEI e meio de pagamento.
4. Lançar o Letrix Pro (preço sugerido de R$ 19,90 a R$ 29,90 por mês) e a correção de redação com IA.
5. Revisão jurídica antes da primeira cobrança.
