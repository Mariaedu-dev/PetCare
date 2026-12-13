# PetCare — cuidado em dia

Evolução do Dog App, projeto acadêmico de Maria Eduarda originalmente desenvolvido na disciplina Coding: Mobile.

## Problema e proposta
Tutores precisam organizar compromissos de cuidado e localizar serviços para seus pets. O PetCare reúne essas atividades em uma aplicação web progressiva, sem exigir cadastro online.

## Funcionalidades
- Dashboard com total de cuidados pendentes, concluídos e vencidos.
- Cadastro, edição e exclusão de múltiplos pets (nome, raça e idade); agenda vinculada a cada animal, com filtro por pet.
- Agenda: criar, editar, excluir, concluir e reabrir compromissos; filtros por status.
- Busca de clínicas, pet shops e hospitais veterinários pelo Google Maps, por cidade/bairro ou geolocalização opcional; lupa abre uma pesquisa geral em nova aba.
- Exploração de imagens de cães pela Dog CEO API (imagens ilustrativas, não anúncios de adoção).
- PWA com cache da interface para uso offline depois da primeira visita; dados locais com localStorage.

## Acessibilidade e aparência
- Botão lateral abre um painel com tamanho de texto de 100% a 200%, temas claro/escuro/automático e restauração do padrão.
- Preferências são armazenadas separadamente em `localStorage` (`petcare-access-v1`).
- Navegação por teclado, foco visível, link para pular ao conteúdo e respeito à preferência por movimento reduzido.
- Fotos são renderizadas sem cortes, preservando a proporção original da Dog CEO API.

- Integração do widget oficial VLibras (tradução automática do português para Libras, requer internet; não substitui intérprete humano). Documentação: https://www.vlibras.gov.br/doc/widget/installation/webpageintegration.html

## Estrutura do código
```text
petcare-v3/
├── index.html
├── css/
│   ├── style.css          # Entrada dos estilos
│   ├── base.css           # Variáveis, tipografia e reset
│   ├── layout.css         # Navegação e estrutura
│   ├── components.css     # Botões, formulários e diálogos
│   ├── pages.css          # Dashboard, agenda, serviços e exploração
│   ├── responsive.css     # Ajustes por largura de tela
│   └── accessibility.css  # Temas, escala de texto e painel
├── js/
│   ├── main.js           # Inicialização e navegação
│   ├── storage.js        # Persistência de dados
│   ├── ui.js             # Utilitários de interface
│   ├── care.js           # Perfil e agenda
│   ├── services.js       # Geolocalização e mapas
│   ├── dogs.js           # Dog CEO API
│   └── accessibility.js  # Preferências de acessibilidade
├── icons/
├── manifest.json
└── service-worker.js
```

## Como executar
1. Extraia o ZIP e abra a pasta `petcare-v3` no VS Code.
2. Execute `python -m http.server 8000` no terminal da pasta (ou use a extensão Live Server).
3. Abra http://localhost:8000 no navegador.

Para produção, publique a pasta em uma hospedagem estática HTTPS, como Netlify. Service worker e geolocalização precisam de contexto seguro (HTTPS ou localhost); abrir index.html diretamente não permite testar integralmente a PWA.

## Tecnologias
HTML5, CSS3, JavaScript Vanilla, LocalStorage, Geolocation API, Service Worker, Web App Manifest, Dog CEO API e links de pesquisa do Google Maps. Sem dependências de instalação ou chaves de API.

## Limitações do MVP
- Os dados anteriores de um único pet são migrados para a lista de pets na mesma origem do site. Compromissos sem perfil permanecem sem vínculo; é possível editar e associar um pet. Para evitar perda de histórico, a exclusão de um pet com cuidados vinculados é bloqueada até reatribuir ou excluir seus cuidados.
- Sem contas, backend, sincronização, backup, notificações automáticas ou recomendações clínicas.
- Dados permanecem neste navegador e podem ser perdidos ao limpar os dados do site; não registrar informações sensíveis.
- Pesquisa de serviços e imagens requer internet. Horários e disponibilidade devem ser confirmados diretamente.
- O nome da raça é extraído do identificador da API, não de reconhecimento visual.

## Roteiro de validação manual
1. Cadastrar um pet, atualizar a página e editar seu perfil.
2. Criar um cuidado no passado e outro no futuro; conferir os três contadores.
3. Concluir, reabrir, filtrar, editar e excluir cuidados; conferir persistência.
4. Testar busca manual por cidade e geolocalização autorizada/negada.
5. Testar carregamento de imagem online e erro sem conexão.
6. Após a instalação do service worker, recarregar offline e validar perfil e agenda.
7. Conferir layout em 375 px, 768 px e desktop; navegar por teclado.
8. Alternar temas, aumentar o texto até 200%, recarregar e restaurar padrões.
9. Carregar imagens verticais, horizontais e quadradas; verificar ausência de cortes e distorção.
10. Cadastrar dois pets, atribuir cuidados, filtrar, editar e recarregar; verificar bloqueio de exclusão com vínculos.
11. Digitar cidade/bairro, clicar na lupa e pressionar Enter; conferir a consulta no Maps.
12. Com internet, abrir o VLibras e selecionar texto para tradução; conferir o posicionamento em desktop e mobile.

## Evolução futura
Pesquisa com tutores para validar o problema; lembretes consentidos; sincronização segura e exportação dos dados. A aplicação não substitui acompanhamento veterinário.
