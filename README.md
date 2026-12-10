# Letrix · Gramática em jogo

Jogo interativo para aprender português no nível avançado, seguindo a norma-padrão brasileira e o Acordo Ortográfico de 1990. Cada regra vem com a explicação do porquê, e o visual imita uma folha de caderno amassada, escrita a caneta e a lápis.

**Jogue agora:** https://ivessilva.github.io/Letrix/

## O que tem no jogo

- **13 capítulos e 113 desafios:** acentuação, crase, pontuação, concordância verbal e nominal, regência, colocação pronominal, ortografia e parônimos, verbos, estilo e semântica, sintaxe, ortografia das letras e pronomes.
- **Manual completo** com 103 regras, exemplos e busca.
- **Tipos de desafio:** múltipla escolha, encontrar o erro, reescrever digitando, pôr vírgulas e montar a frase.
- **Desafio do dia**, modo **Relâmpago** de 60 segundos e **Revisão** dos erros.
- **Prova escrita** com nota de 0 a 10, corrigida na hora.
- **Corretor de textos** que procura dezenas de erros frequentes, explica cada um e indica o capítulo para estudar.
- **Pontuação de aprendizado** de 0 a 100, domínio por capítulo e **comparativo entre textos** para acompanhar a evolução da escrita.
- **Contas no aparelho:** entrar ou criar conta, com PIN opcional de 4 números; entrar como visitante; ou entrar com um arquivo de progresso trazido de outro aparelho.
- **Aparência:** tipo de folha (pautada, quadriculada, pontilhada, lisa, bloco amarelo, papel antigo, lousa verde), cor da caneta, tema claro ou escuro, tamanho da letra e papel amassado.
- **Celular com cara de app:** menu inferior com Início, Treinar, Prova, Corretor e Mais.
- **Exportar e importar progresso** para continuar em outro aparelho.

## Como rodar

O jogo é um único arquivo, `index.html`, mais as páginas `privacidade.html` e `termos.html`. Abra o arquivo no navegador ou publique a pasta em qualquer hospedagem de site estático, como o GitHub Pages.

Sem login com Google, o progresso fica salvo só no navegador (localStorage). Com login, ele é sincronizado com o banco de dados do projeto.

## Contas e privacidade

- **Entrar com Google:** conta na nuvem (Supabase, região São Paulo) com o progresso salvo e disponível em qualquer aparelho. Para ativar, siga o passo 1 de [PROXIMOS-PASSOS.md](PROXIMOS-PASSOS.md).
- **Conta neste aparelho e Visitante:** funcionam sem internet e não enviam dados.
- [Política de privacidade](privacidade.html) e [Termos de uso](termos.html), com aceite registrado, verificação de idade, autorização do responsável para menores, exportação e exclusão de conta.
- Cada usuário só acessa os próprios dados (Row Level Security) e o plano Pro só pode ser liberado pelo servidor.

O que já está pronto, o que falta e quanto custa cada próximo passo: [PROXIMOS-PASSOS.md](PROXIMOS-PASSOS.md).

## Sobre o corretor

O corretor funciona com regras fixas, sem inteligência artificial. Ele reconhece erros frequentes, como "fazem dois anos", "haviam muitas pessoas", "a nível de", "há anos atrás", crase antes de verbo e acentos esquecidos, mas não substitui uma revisão completa.

## Tecnologias

HTML, CSS e JavaScript puros, com supabase-js (via jsDelivr) para as contas. Fontes Caveat e Patrick Hand, do Google Fonts.
