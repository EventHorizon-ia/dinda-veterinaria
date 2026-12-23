# Dinda Clínica Veterinária e PetShop — site institucional demonstrativo

Site de página única, responsivo e sem etapa de build, criado como **demonstração comercial** para apresentação à Dinda Clínica Veterinária e PetShop. O projeto foi desenvolvido por **EventHorizon** e usa apenas HTML5, CSS3 e JavaScript puro, com fontes e imagens hospedadas localmente.

> **Importante:** este é um site demonstrativo. Serviços, descrições, endereço, horários e link do Instagram são conteúdos editáveis ou ilustrativos e devem ser confirmados pela clínica antes de qualquer publicação oficial. Veja [Créditos e avisos](creditos.html) ou o arquivo `creditos.html`.

---

## Visão geral

- Página única em português do Brasil com as seções, nesta ordem: **Hero → Sobre → Serviços → Diferenciais → Avaliações → Galeria → Agendamento → Contato/Rodapé**.
- Identidade visual própria: verde profundo, verde suave, creme, branco e dourado discreto; tipografia editorial (Fraunces + Manrope); símbolo de pata com coração.
- Ação principal: **agendamento via WhatsApp**. O formulário organiza os dados em uma mensagem e abre o WhatsApp com o texto pronto. Trata-se de uma **solicitação de horário**, não de uma confirmação automática.
- Reputação exibida com os únicos dados fornecidos: **4,7 de 5** e **266 avaliações**, sem depoimentos ou histórias inventadas.
- Contato: WhatsApp **(14) 98233-1309** (`https://wa.me/5514982331309`).
- Sem back-end, banco de dados, cookies de análise ou rastreadores.

## O que está incluído

| Arquivo | Função |
| --- | --- |
| `index.html` | Página principal com todo o conteúdo e a marcação semântica. |
| `creditos.html` | Créditos das fotografias e fontes, avisos de demonstração e informações de privacidade. |
| `assets/css/styles.css` | Identidade visual, componentes, animações e responsividade (aprox. 320px a telas largas). |
| `assets/js/config.js` | **Configurações editáveis**: WhatsApp, Instagram, endereço, horários e mensagem padrão. |
| `assets/js/main.js` | Interações: cabeçalho, menu móvel, animações de revelação, navegação ativa, formulário, lightbox e botão flutuante. |
| `assets/fonts/` | Fraunces (normal e itálico) e Manrope em WOFF2, subconjunto latino. |
| `assets/images/` | Fotos otimizadas em WebP, favicon, ícones de toque e imagem de compartilhamento `og-dinda.png` (1200 × 630). |
| `_headers` | Cabeçalhos de segurança e cache sugeridos para Netlify / Cloudflare Pages (opcional). |
| `robots.txt` | Diretrizes básicas para buscadores. |

## Como visualizar localmente

Recomendamos servir a pasta por HTTP local, para que fontes e imagens carreguem exatamente como em produção:

```powershell
# Na pasta do projeto (requer Node.js)
npx serve .
```

Ou use a extensão **Live Server** do VS Code, ou qualquer servidor estático (Apache, Nginx, XAMPP etc.). Também é possível abrir `index.html` diretamente no navegador; nesse caso, alguns navegadores podem bloquear o carregamento das fontes locais por política de origem, exibindo as fontes de reserva.

## Como personalizar

### 1. Configurações gerais — `assets/js/config.js`

Abra o arquivo e ajuste:

| Campo | Para que serve |
| --- | --- |
| `whatsappNumber` | Número no formato internacional, somente dígitos (`5514982331309`). |
| `whatsappDisplay` | Como o número aparece na tela (`(14) 98233-1309`). |
| `instagramUrl` | Link do perfil oficial no Instagram. Deixe vazio (`''`) para ocultar os links do Instagram. |
| `address` | Endereço exibido no rodapé. Use `\n` para separar linhas. |
| `hours` | Dias e horários de funcionamento. Use `\n` para separar linhas. |
| `defaultMessage` | Texto inicial dos botões de contato direto pelo WhatsApp. |

O `main.js` aplica esses valores aos elementos marcados com `data-config`, `data-wa-default` e `data-year`.

> **Ao trocar o número de WhatsApp:** além de `config.js`, atualize as referências estáticas do número em `index.html` — procure por `5514982331309` e `(14) 98233-1309` no HTML (links de reserva, `<noscript>`, link de fallback do formulário e telefone do JSON-LD). O JavaScript reescreve os links marcados com `data-wa-default`, mas os textos de reserva sem JavaScript continuam usando o valor do HTML.

### 2. Conteúdo e placeholders — `index.html`

- **Endereço e horários:** estão no rodapé com `data-config="address"` e `data-config="hours"`. O texto inicial é um modelo editável.
- **Serviços:** os cinco cartões (Consultas veterinárias, Cuidados preventivos, Exames veterinários, Atendimento para cães e gatos, Produtos e acessórios) são **demonstrativos** e estão identificados como tal na página. Valide a lista real com a clínica.
- **Diferenciais:** os quatro princípios (cuidado individualizado, atenção de perto, atendimento acolhedor, compromisso com o bem-estar) não são promessas de resultado nem certificações.
- **Avaliações:** 4,7 e 266 avaliações foram informados pela empresa. Não há depoimentos fictícios. Se a clínica tiver o perfil oficial em uma plataforma de avaliações, você pode adicionar um link para ele na seção.
- **Instagram:** os textos “Perfil da Dinda” e “Link configurável para o perfil oficial” podem ser ajustados quando o perfil real for informado.
- **Galeria:** as seis fotos são ilustrativas. Substitua os arquivos em `assets/images/` mantendo os nomes ou atualize `src`, `srcset`, `data-full`, `data-alt`, `alt` e legenda no HTML.

### 3. Serviços e formulário

O campo **Serviço desejado** tem opções fixas no HTML (`#service`). Os botões “Solicitar horário” dos cartões usam `data-service-link="..."` para pré-selecionar o serviço e rolar até o formulário. Ao alterar o nome de um serviço, atualize os dois lugares (opção do `<select>` e atributo `data-service-link`) e também o nome do arquivo, se necessário.

Campos do formulário: **Nome do tutor**, **Nome do animal**, **Espécie**, **Serviço desejado**, **Data de preferência**, **Horário de preferência** e **Observações (opcional)**.

## Como funciona o agendamento

1. O formulário valida os campos obrigatórios no navegador, com mensagens em português, foco no primeiro campo inválido e data mínima igual ao dia atual.
2. Com os dados válidos, o site monta uma mensagem organizada com os dados informados e abre `https://wa.me/<número>?text=...` em uma nova aba.
3. A tela de confirmação explica que a mensagem foi **preparada** e oferece um botão para abrir o WhatsApp manualmente, caso a nova aba seja bloqueada pelo navegador.
4. O texto deixa claro que o contato é uma **solicitação de agendamento** e que o horário só é confirmado após o retorno da equipe.

Nenhum dado do formulário é enviado para servidor, armazenado ou compartilhado pelo site. O envio só acontece quando o próprio usuário conclui o envio da mensagem dentro do WhatsApp.

## Acessibilidade, desempenho e SEO

- HTML semântico, hierarquia de títulos, link “Pular para o conteúdo” e textos alternativos descritivos nas imagens.
- Navegação por teclado: menu móvel com foco preso aos itens abertos, fechamento com `Esc`, retorno de foco ao botão; lightbox com foco devolvido à miniatura de origem.
- Animações de revelação e rolagem suave respeitam `prefers-reduced-motion`.
- Imagens com `width`/`height`, `srcset`, `loading="lazy"` (exceto a foto principal do hero) e `alt`; fontes locais com `font-display: swap` e pré-carregamento das fontes principais.
- SEO: título e descrição, Open Graph, Twitter Card, dados estruturados `VeterinaryCare` com `AggregateRating` (4,7 / 266) e `theme-color`.
- Sem dependências externas de JavaScript, CSS, fontes ou imagens — todo o necessário é servido pelo próprio domínio.

## Antes de publicar (checklist)

- [ ] Atualizar `assets/js/config.js`: Instagram oficial, endereço, horários e mensagem padrão.
- [ ] Revisar e validar todos os textos de serviços, diferenciais e números com a clínica.
- [ ] Substituir ou confirmar as fotografias ilustrativas e manter os créditos obrigatórios das fotos CC BY 2.0 em `creditos.html` e no rodapé da galeria.
- [ ] Trocar `og:image` e `twitter:image` de caminho relativo (`assets/images/og-dinda.png`) para a **URL absoluta** após o domínio estar no ar, por exemplo `https://www.seudominio.com.br/assets/images/og-dinda.png`.
- [ ] Adicionar `<link rel="canonical" href="https://...">`, `<meta property="og:url" content="https://...">` e, se desejado, `"url"` no JSON-LD e o sitemap em `robots.txt`.
- [ ] Revisar os rótulos “demonstrativo” (rodapé, galeria, serviços, avaliações) e decidir o que permanece na versão oficial.
- [ ] Se usar Netlify/Cloudflare Pages, conferir o arquivo `_headers`; em outros servidores, configurar cabeçalhos equivalentes.
- [ ] Testar o envio do formulário em celular e desktop, incluindo o bloqueio de pop-up do navegador.

## Créditos e licenças

- **Fotografias Unsplash:** licença Unsplash; links das fontes listados em `creditos.html`.
- **Fotografias Wikimedia Commons:** “Close-up of a veterinarian examining a maltese dog”, de **Shixart1985**, CC BY 2.0; “Close-up of a veterinarian examining a maltese dog with a stethoscope.”, de **Nenad Stojkovic**, CC BY 2.0. Ambas foram recortadas, redimensionadas e convertidas para WebP. A atribuição deve ser mantida.
- **Fontes:** Fraunces e Manrope, SIL Open Font License 1.1.
- **Marca, ícones e ilustrações vetoriais:** criados para este projeto.
- **Código e textos originais:** EventHorizon.

## Limitações conhecidas

- Não há painel administrativo nem envio de e-mail; o agendamento depende do WhatsApp.
- A galeria não inclui fotos reais da clínica (não fornecidas).
- O arquivo `_headers` só é interpretado por hospedagens que suportam esse formato.
- A imagem de compartilhamento precisa de URL absoluta para funcionar plenamente em redes sociais.
