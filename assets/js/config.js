/* ==========================================================================
   DINDA — Configurações editáveis do site
   --------------------------------------------------------------------------
   Altere os valores abaixo sempre que a clínica confirmar as informações.
   O main.js aplica estes dados aos pontos marcados com data-config no HTML.
   ========================================================================== */

window.DINDA_CONFIG = Object.freeze({
  /* WhatsApp — número no formato internacional, somente dígitos */
  whatsappNumber: '5514982331309',
  whatsappDisplay: '(14) 98233-1309',

  /* [EDITÁVEL] Link do perfil oficial no Instagram */
  instagramUrl: 'https://www.instagram.com/',

  /* [EDITÁVEL] Endereço completo (use \n para separar as linhas) */
  address: 'Endereço da clínica\nRua, número · Bairro · Cidade/UF',

  /* [EDITÁVEL] Dias e horários de atendimento */
  hours: 'Horários de funcionamento\nA confirmar com a clínica',

  /* Mensagem inicial dos botões de contato direto pelo WhatsApp */
  defaultMessage: 'Olá! Vim pelo site da Dinda e gostaria de falar com a equipe.'
});
