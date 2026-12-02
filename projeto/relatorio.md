
**Projeto:** Protótipo de sistema de reserva de salas corporativas

## Tecnologias utilizadas

O protótipo foi construído com HTML5, CSS3 e JavaScript sem framework de aplicação. Bootstrap 5.3 fornece o sistema de grid responsivo, navbar, formulários, tabela, badges e janelas modais. Bootstrap Icons complementa os ícones da interface, enquanto DM Sans define a tipografia. As fotografias ilustrativas das quatro salas foram incluídas na pasta local `imagens/`. Para o Preview, o projeto usa um servidor estático Python.

## Funcionalidades implementadas

A interface apresenta navegação responsiva para Home, Salas, Reservas e Contato. O catálogo contém quatro salas com foto, capacidade, equipamentos e ações para reservar ou abrir detalhes. O modal de reserva valida nome, e-mail, data e horário; ao confirmar, adiciona a reserva à tabela e mostra a mensagem “Reserva realizada com sucesso!”. O modal de detalhes informa equipamentos, recursos e regras de uso. A agenda começa com cinco reservas fictícias e diferencia os estados Confirmada, Pendente e Cancelada com badges coloridos. Cada linha também permite abrir a confirmação de exclusão. O formulário de contato valida seus campos e apresenta retorno demonstrativo.

## Principais desafios enfrentados

O principal desafio de interação foi manter catálogo, formulários, tabela e janelas modais sincronizados sem backend: a sala escolhida precisa acompanhar o modal correto e as novas reservas ou exclusões precisam refletir imediatamente na agenda. Isso foi resolvido com estado mantido em memória no JavaScript e renderização da tabela após cada alteração.

Outro cuidado foi preservar a usabilidade em telas pequenas. Os cartões fluem para colunas mais estreitas, o menu recolhe em smartphones e a tabela permanece navegável dentro de uma área com rolagem horizontal. Os formulários usam validação nativa do navegador integrada à apresentação visual do Bootstrap.

Também foi necessário diferenciar claramente os estados da reserva por cor e texto, sem depender apenas da cor, e incluir confirmação explícita antes de remover registros. O fluxo de contato e o de reserva são demonstrativos: não enviam mensagens nem gravam dados em servidor, e as alterações deixam de existir ao encerrar a sessão.

## Limitações do protótipo

Não há autenticação, banco de dados, verificação de conflitos de horário, envio de e-mail ou integração com calendário. Reservas e exclusões existem apenas enquanto a página está aberta. O formulário de contato mostra uma confirmação local e não encaminha a mensagem. Esses pontos podem ser adicionados em uma etapa posterior se o sistema for conectado a um serviço de backend.
