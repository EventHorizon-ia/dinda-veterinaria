/* ==========================================================================
   DINDA — Interações do site
   --------------------------------------------------------------------------
   1. Configuração (WhatsApp, Instagram, endereço e horários)
   2. Cabeçalho fixo e menu móvel
   3. Animações de revelação ao rolar
   4. Link ativo na navegação
   5. Atalhos dos serviços para o formulário
   6. Formulário de solicitação de agendamento
   7. Lightbox da galeria
   ========================================================================== */
(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     Configuração
     ------------------------------------------------------------------------ */
  var DEFAULTS = {
    whatsappNumber: '5514982331309',
    whatsappDisplay: '(14) 98233-1309',
    instagramUrl: 'https://www.instagram.com/',
    address: 'Endereço da clínica\nRua, número · Bairro · Cidade/UF',
    hours: 'Horários de funcionamento\nA confirmar com a clínica',
    defaultMessage: 'Olá! Vim pelo site da Dinda e gostaria de falar com a equipe.'
  };

  var config = Object.assign({}, DEFAULTS, window.DINDA_CONFIG || {});
  config.whatsappNumber = String(config.whatsappNumber || DEFAULTS.whatsappNumber).replace(/\D/g, '');
  config.whatsappDisplay = String(config.whatsappDisplay || DEFAULTS.whatsappDisplay);
  config.instagramUrl = String(config.instagramUrl == null ? '' : config.instagramUrl).trim();
  config.address = String(config.address == null ? '' : config.address);
  config.hours = String(config.hours == null ? '' : config.hours);
  config.defaultMessage = String(config.defaultMessage || DEFAULTS.defaultMessage);

  var prefersReducedMotion = false;
  try {
    prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  } catch (error) { /* navegadores antigos */ }

  function waLink(message) {
    return 'https://wa.me/' + config.whatsappNumber + '?text=' + encodeURIComponent(message);
  }

  /* ------------------------------------------------------------------------
     Inicialização
     ------------------------------------------------------------------------ */
  function init() {
    applyConfig();
    initHeader();
    initMobileMenu();
    initReveal();
    initActiveNav();
    initFloatingCta();
    initBooking();
    initLightbox();
  }

  /* ------------------------------------------------------------------------
     1. Configuração
     ------------------------------------------------------------------------ */
  function applyConfig() {
    var defaultWa = waLink(config.defaultMessage);

    document.querySelectorAll('[data-config="whatsapp-display"]').forEach(function (el) {
      el.textContent = config.whatsappDisplay;
    });

    document.querySelectorAll('[data-config="instagram"]').forEach(function (el) {
      if (!config.instagramUrl) {
        el.hidden = true;
        return;
      }
      el.href = config.instagramUrl;
    });

    document.querySelectorAll('[data-config="address"]').forEach(function (el) {
      el.textContent = config.address;
    });

    document.querySelectorAll('[data-config="hours"]').forEach(function (el) {
      el.textContent = config.hours;
    });

    document.querySelectorAll('[data-wa-default]').forEach(function (el) {
      el.href = defaultWa;
    });

    document.querySelectorAll('[data-year]').forEach(function (el) {
      el.textContent = String(new Date().getFullYear());
    });
  }

  /* ------------------------------------------------------------------------
     2. Cabeçalho fixo e menu móvel
     ------------------------------------------------------------------------ */
  function initHeader() {
    var header = document.querySelector('[data-header]');
    if (!header) return;

    var ticking = false;
    function update() {
      header.classList.toggle('is-scrolled', window.scrollY > 10);
      ticking = false;
    }
    window.addEventListener('scroll', function () {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    }, { passive: true });
    update();
  }

  function initMobileMenu() {
    var menu = document.querySelector('[data-menu]');
    var toggle = document.querySelector('[data-menu-toggle]');
    if (!menu || !toggle) return;

    var isOpen = false;
    var closeTimer = 0;
    var desktopQuery = window.matchMedia('(min-width: 1061px)');

    function focusableItems() {
      var items = Array.prototype.slice.call(menu.querySelectorAll('a[href], button:not([disabled])'));
      return items.filter(function (el) {
        return el.offsetWidth > 0 || el.offsetHeight > 0 || el.getClientRects().length > 0;
      });
    }

    function openMenu() {
      if (isOpen) return;
      isOpen = true;
      window.clearTimeout(closeTimer);
      menu.hidden = false;
      // Força o navegador a registrar o estado inicial antes da transição.
      void menu.offsetWidth;
      window.requestAnimationFrame(function () {
        if (isOpen) menu.classList.add('is-open');
      });
      document.body.classList.add('menu-open');
      toggle.setAttribute('aria-expanded', 'true');
      toggle.setAttribute('aria-label', 'Fechar menu');
      var items = focusableItems();
      if (items.length) {
        window.setTimeout(function () {
          if (isOpen && items[0]) items[0].focus({ preventScroll: true });
        }, 60);
      }
    }

    function closeMenu(returnFocus) {
      if (!isOpen) return;
      isOpen = false;
      menu.classList.remove('is-open');
      document.body.classList.remove('menu-open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Abrir menu');
      window.clearTimeout(closeTimer);
      closeTimer = window.setTimeout(function () {
        if (!isOpen) menu.hidden = true;
      }, 380);
      if (returnFocus) toggle.focus({ preventScroll: true });
    }

    toggle.addEventListener('click', function () {
      if (isOpen) closeMenu(false);
      else openMenu();
    });

    // Fechar ao escolher um destino do menu.
    menu.querySelectorAll('a[href]').forEach(function (link) {
      link.addEventListener('click', function () {
        closeMenu(false);
      });
    });

    // O logotipo no cabeçalho fica acima do menu; fechar antes de navegar.
    var brand = document.querySelector('[data-header] .brand');
    if (brand) {
      brand.addEventListener('click', function () {
        closeMenu(false);
      });
    }

    document.addEventListener('keydown', function (event) {
      if (!isOpen) return;

      if (event.key === 'Escape' || event.key === 'Esc') {
        event.preventDefault();
        closeMenu(true);
        return;
      }

      if (event.key !== 'Tab') return;

      // Mantém o foco entre o botão do menu e os itens do menu aberto.
      var trap = [toggle].concat(focusableItems());
      var first = trap[0];
      var last = trap[trap.length - 1];
      var active = document.activeElement;

      if (!menu.contains(active) && active !== toggle) {
        event.preventDefault();
        first.focus({ preventScroll: true });
      } else if (event.shiftKey && active === first) {
        event.preventDefault();
        last.focus({ preventScroll: true });
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus({ preventScroll: true });
      }
    });

    function handleBreakpoint() {
      if (desktopQuery.matches) closeMenu(false);
    }
    if (typeof desktopQuery.addEventListener === 'function') {
      desktopQuery.addEventListener('change', handleBreakpoint);
    } else if (typeof desktopQuery.addListener === 'function') {
      desktopQuery.addListener(handleBreakpoint);
    }
  }

  /* ------------------------------------------------------------------------
     3. Animações de revelação
     ------------------------------------------------------------------------ */
  function initReveal() {
    var items = Array.prototype.slice.call(document.querySelectorAll('[data-reveal]'));
    if (!items.length) return;

    // Escalonamento suave para itens do mesmo grupo.
    document.querySelectorAll('[data-reveal-group]').forEach(function (group) {
      var children = Array.prototype.slice.call(group.querySelectorAll('[data-reveal]'));
      children.forEach(function (child, index) {
        child.style.setProperty('--reveal-delay', Math.min(index * 70, 420) + 'ms');
      });
    });

    function showAll() {
      items.forEach(function (item) { item.classList.add('is-visible'); });
    }

    if (!('IntersectionObserver' in window) || prefersReducedMotion) {
      showAll();
      return;
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      root: null,
      rootMargin: '0px 0px -8% 0px',
      threshold: 0.08
    });

    items.forEach(function (item) { observer.observe(item); });
  }

  /* ------------------------------------------------------------------------
     4. Link ativo na navegação
     ------------------------------------------------------------------------ */
  function initActiveNav() {
    var links = Array.prototype.slice.call(document.querySelectorAll('[data-nav-link]'));
    if (!links.length) return;

    var sections = links.map(function (link) {
      var id = link.getAttribute('href');
      return id && id.charAt(0) === '#' ? document.querySelector(id) : null;
    }).filter(Boolean);

    if (!sections.length) return;

    var header = document.querySelector('[data-header]');
    var ticking = false;

    function update() {
      ticking = false;
      var headerH = header ? header.offsetHeight : 0;
      var probe = window.scrollY + headerH + Math.min(window.innerHeight * 0.35, 280);
      var atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      var current = null;

      sections.forEach(function (section) {
        if (section.offsetTop <= probe) current = section;
      });

      if (atBottom) current = sections[sections.length - 1];

      links.forEach(function (link) {
        var isCurrent = current && link.getAttribute('href') === '#' + current.id;
        if (isCurrent) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    }

    window.addEventListener('scroll', function () {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    }, { passive: true });
    window.addEventListener('resize', update);
    update();
  }

  /* ------------------------------------------------------------------------
     4b. Botão flutuante de WhatsApp
     Evita cobrir o cartão de avaliação, o formulário de agendamento e os
     créditos do rodapé — nesses trechos o contato já está em destaque.
     ------------------------------------------------------------------------ */
  function initFloatingCta() {
    var cta = document.querySelector('.whatsapp-float');
    if (!cta || !('IntersectionObserver' in window)) return;

    var zones = Array.prototype.slice.call(document.querySelectorAll('.rating-card, #agendamento, #contato'));
    if (!zones.length) return;

    var visibleZones = [];
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        var index = visibleZones.indexOf(entry.target);
        if (entry.isIntersecting && index === -1) visibleZones.push(entry.target);
        if (!entry.isIntersecting && index !== -1) visibleZones.splice(index, 1);
      });
      var tucked = visibleZones.length > 0;
      cta.classList.toggle('is-tucked', tucked);
      if (tucked) {
        cta.setAttribute('tabindex', '-1');
        cta.setAttribute('aria-hidden', 'true');
      } else {
        cta.removeAttribute('tabindex');
        cta.removeAttribute('aria-hidden');
      }
    }, { threshold: 0.01 });

    zones.forEach(function (zone) { observer.observe(zone); });
  }

  /* ------------------------------------------------------------------------
     5. Formulário de solicitação de agendamento
     ------------------------------------------------------------------------ */
  function toLocalISO(date) {
    var y = date.getFullYear();
    var m = String(date.getMonth() + 1).padStart(2, '0');
    var d = String(date.getDate()).padStart(2, '0');
    return y + '-' + m + '-' + d;
  }

  function parseLocalDate(value) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value || '')) return null;
    var parts = value.split('-').map(Number);
    var date = new Date(parts[0], parts[1] - 1, parts[2]);
    if (
      date.getFullYear() !== parts[0] ||
      date.getMonth() !== parts[1] - 1 ||
      date.getDate() !== parts[2]
    ) return null;
    return date;
  }

  function startOfToday() {
    var now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), now.getDate());
  }

  function formatDateLong(date) {
    var text = '';
    try {
      text = new Intl.DateTimeFormat('pt-BR', {
        weekday: 'long', day: '2-digit', month: 'long', year: 'numeric'
      }).format(date);
    } catch (error) {
      text = date.toLocaleDateString('pt-BR');
    }
    return text.charAt(0).toUpperCase() + text.slice(1);
  }

  function cleanText(value) {
    return String(value || '').replace(/\s+/g, ' ').trim();
  }

  function initBooking() {
    var form = document.querySelector('[data-booking-form]');
    if (!form) return;

    var success = document.querySelector('[data-booking-success]');
    var summary = document.querySelector('[data-booking-summary]');
    var fallback = document.querySelector('[data-whatsapp-fallback]');
    var resetBtn = document.querySelector('[data-booking-reset]');
    var successTitle = document.querySelector('[data-success-title]');
    var status = document.querySelector('[data-form-status]');
    var notes = form.querySelector('#notes');
    var notesCount = document.querySelector('[data-notes-count]');
    var dateInput = form.querySelector('#preferred-date');
    var serviceSelect = form.querySelector('#service');

    var fields = {
      'tutor-name': {
        validate: function (value) {
          var v = cleanText(value);
          if (!v) return 'Informe o nome do tutor.';
          if (v.length < 2) return 'O nome do tutor precisa ter pelo menos 2 caracteres.';
          return '';
        }
      },
      'pet-name': {
        validate: function (value) {
          var v = cleanText(value);
          if (!v) return 'Informe o nome do animal.';
          return '';
        }
      },
      'species': {
        validate: function (value) {
          if (!value) return 'Selecione a espécie.';
          return '';
        }
      },
      'service': {
        validate: function (value) {
          if (!value) return 'Selecione o serviço desejado.';
          return '';
        }
      },
      'preferred-date': {
        validate: function (value) {
          if (!value) return 'Selecione a data de preferência.';
          var date = parseLocalDate(value);
          if (!date) return 'Informe uma data válida.';
          if (date.getTime() < startOfToday().getTime()) return 'Escolha uma data a partir de hoje.';
          return '';
        }
      },
      'preferred-time': {
        validate: function (value) {
          if (!value) return 'Selecione o horário de preferência.';
          return '';
        }
      }
    };

    var fieldIds = Object.keys(fields);

    // Limita a data mínima ao dia de hoje (horário local).
    function syncMinDate() {
      if (dateInput) dateInput.min = toLocalISO(startOfToday());
    }
    syncMinDate();

    function setError(input, message) {
      var wrapper = input.closest('.field');
      var errorEl = form.querySelector('[data-error-for="' + input.id + '"]');
      if (wrapper) wrapper.classList.toggle('is-invalid', Boolean(message));
      if (message) input.setAttribute('aria-invalid', 'true');
      else input.removeAttribute('aria-invalid');
      if (errorEl) errorEl.textContent = message || '';
    }

    function validateField(id) {
      var input = form.querySelector('#' + id);
      if (!input) return '';
      var message = fields[id].validate(input.value);
      setError(input, message);
      return message;
    }

    function validateAll() {
      var firstInvalid = null;
      fieldIds.forEach(function (id) {
        var message = validateField(id);
        if (message && !firstInvalid) firstInvalid = form.querySelector('#' + id);
      });
      return firstInvalid;
    }

    function clearErrors() {
      fieldIds.forEach(function (id) {
        var input = form.querySelector('#' + id);
        if (input) setError(input, '');
      });
      if (status) status.textContent = '';
    }

    function updateNotesCount() {
      if (!notes || !notesCount) return;
      notesCount.textContent = String(notes.value.length);
    }

    function highlightService() {
      if (!serviceSelect) return;
      var wrapper = serviceSelect.closest('.field');
      if (!wrapper) return;
      wrapper.classList.remove('is-highlight');
      // Reinicia a animação de destaque.
      void wrapper.offsetWidth;
      wrapper.classList.add('is-highlight');
      window.setTimeout(function () {
        wrapper.classList.remove('is-highlight');
      }, 1400);
    }

    function showForm() {
      if (!success) return;
      success.hidden = true;
      form.hidden = false;
    }

    function resetBooking(shouldFocus) {
      form.reset();
      clearErrors();
      updateNotesCount();
      showForm();
      syncMinDate();
      if (shouldFocus) {
        var first = form.querySelector('#tutor-name');
        if (first) first.focus({ preventScroll: true });
      }
    }

    // Revalidação em tempo real apenas em campos já marcados com erro.
    fieldIds.forEach(function (id) {
      var input = form.querySelector('#' + id);
      if (!input) return;
      var eventName = input.tagName === 'SELECT' || input.type === 'date' ? 'change' : 'input';
      input.addEventListener(eventName, function () {
        var wrapper = input.closest('.field');
        if (wrapper && wrapper.classList.contains('is-invalid')) validateField(id);
        if (status && !form.querySelector('.field.is-invalid')) status.textContent = '';
      });
    });

    if (notes) {
      notes.addEventListener('input', updateNotesCount);
      updateNotesCount();
    }

    if (dateInput) {
      dateInput.addEventListener('change', syncMinDate);
      dateInput.addEventListener('blur', syncMinDate);
    }
    window.addEventListener('focus', syncMinDate);

    // Atalho dos cartões de serviço: pré-seleciona o serviço no formulário.
    document.querySelectorAll('[data-service-link]').forEach(function (link) {
      link.addEventListener('click', function () {
        var value = link.getAttribute('data-service-link');
        if (!serviceSelect || !value) return;

        // Se o painel de sucesso estiver visível, volta ao formulário.
        if (success && !success.hidden) resetBooking(false);

        var optionExists = Array.prototype.some.call(serviceSelect.options, function (option) {
          return option.value === value;
        });
        if (!optionExists) return;

        serviceSelect.value = value;
        serviceSelect.dispatchEvent(new Event('change', { bubbles: true }));
        highlightService();
        if (status) status.textContent = '';
      });
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        resetBooking(true);
      });
    }

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      syncMinDate();

      var firstInvalid = validateAll();

      if (firstInvalid) {
        if (status) status.textContent = 'Revise os campos destacados para continuar.';
        firstInvalid.focus();
        return;
      }

      if (status) status.textContent = '';

      var tutor = cleanText(form.querySelector('#tutor-name').value);
      var pet = cleanText(form.querySelector('#pet-name').value);
      var species = form.querySelector('#species').value;
      var service = form.querySelector('#service').value;
      var dateValue = form.querySelector('#preferred-date').value;
      var time = form.querySelector('#preferred-time').value;
      var notesValue = String(notes ? notes.value : '').replace(/\s+/g, ' ').trim();
      var date = parseLocalDate(dateValue);
      var prettyDate = date ? formatDateLong(date) : dateValue;

      var messageLines = [
        'Olá! Gostaria de solicitar um horário na Dinda.',
        '',
        '*Solicitação de agendamento*',
        '• *Tutor(a):* ' + tutor,
        '• *Animal:* ' + pet,
        '• *Espécie:* ' + species,
        '• *Serviço desejado:* ' + service,
        '• *Data de preferência:* ' + prettyDate,
        '• *Horário de preferência:* ' + time
      ];
      if (notesValue) messageLines.push('• *Observações:* ' + notesValue);
      messageLines.push('', 'Aguardo a confirmação de disponibilidade. Obrigado(a)!');

      var message = messageLines.join('\n');
      var link = waLink(message);

      var summaryLines = [
        'Tutor(a): ' + tutor,
        'Animal: ' + pet + ' (' + species + ')',
        'Serviço: ' + service,
        'Preferência: ' + prettyDate + ' · ' + time
      ];
      if (notesValue) summaryLines.push('Observações: ' + notesValue);

      if (summary) summary.textContent = summaryLines.join('\n');
      if (fallback) fallback.href = link;

      // Abre o WhatsApp em nova aba; o painel de sucesso oferece o link manual.
      var opened = null;
      try {
        opened = window.open(link, '_blank', 'noopener,noreferrer');
      } catch (error) {
        opened = null;
      }
      if (opened) {
        try { opened.opener = null; } catch (error) { /* ignorado */ }
      }

      if (success) {
        form.hidden = true;
        success.hidden = false;
        if (successTitle) {
          window.requestAnimationFrame(function () {
            successTitle.focus({ preventScroll: true });
          });
        }
        var panel = success.closest('.booking__form-wrap');
        if (panel && typeof panel.scrollIntoView === 'function') {
          var rect = panel.getBoundingClientRect();
          if (rect.top < 0 || rect.top > window.innerHeight * 0.6) {
            panel.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'center' });
          }
        }
      }
    });
  }

  /* ------------------------------------------------------------------------
     6. Lightbox da galeria
     ------------------------------------------------------------------------ */
  function initLightbox() {
    var dialog = document.getElementById('lightbox');
    var triggers = Array.prototype.slice.call(document.querySelectorAll('[data-lightbox]'));
    if (!dialog || !triggers.length) return;

    var img = dialog.querySelector('[data-lightbox-img]');
    var caption = dialog.querySelector('[data-lightbox-caption]');
    var counter = dialog.querySelector('[data-lightbox-counter]');
    var closeBtn = dialog.querySelector('[data-lightbox-close]');
    var prevBtn = dialog.querySelector('[data-lightbox-prev]');
    var nextBtn = dialog.querySelector('[data-lightbox-next]');

    var index = 0;
    var lastTrigger = null;
    var touchStartX = 0;
    var touchStartY = 0;
    var supportsDialog = typeof dialog.showModal === 'function';

    function itemAt(i) {
      return {
        full: triggers[i].getAttribute('data-full'),
        caption: triggers[i].getAttribute('data-caption') || '',
        alt: triggers[i].getAttribute('data-alt') || '',
        trigger: triggers[i]
      };
    }

    function preload(i) {
      var data = itemAt((i + triggers.length) % triggers.length);
      if (!data.full) return;
      var preloadImg = new Image();
      preloadImg.src = data.full;
    }

    function show(i) {
      index = (i + triggers.length) % triggers.length;
      var item = itemAt(index);

      img.classList.remove('is-loaded');
      img.alt = item.alt;
      img.src = item.full;

      function markLoaded() {
        img.classList.add('is-loaded');
      }
      if (img.complete && img.naturalWidth > 0) {
        window.requestAnimationFrame(markLoaded);
      } else {
        img.onload = markLoaded;
        img.onerror = markLoaded;
      }

      if (caption) caption.textContent = item.caption;
      if (counter) counter.textContent = (index + 1) + ' / ' + triggers.length;

      triggers.forEach(function (trigger, n) {
        if (n === index) trigger.setAttribute('aria-current', 'true');
        else trigger.removeAttribute('aria-current');
      });

      // Pré-carrega as imagens vizinhas para navegação fluida.
      if (triggers.length > 2) {
        preload(index + 1);
        preload(index - 1);
      }
    }

    function openLightbox(i, trigger) {
      lastTrigger = trigger || null;
      show(i);
      document.documentElement.classList.add('lightbox-open');
      if (supportsDialog) {
        if (!dialog.open) dialog.showModal();
      } else {
        dialog.setAttribute('open', '');
      }
      // Foco inicial em um controle do diálogo.
      var initial = closeBtn || nextBtn || prevBtn;
      if (initial) {
        window.requestAnimationFrame(function () {
          initial.focus({ preventScroll: true });
        });
      }
    }

    function closeLightbox() {
      document.documentElement.classList.remove('lightbox-open');
      if (supportsDialog) {
        if (dialog.open) dialog.close();
      } else {
        dialog.removeAttribute('open');
      }
      img.classList.remove('is-loaded');
      if (lastTrigger && typeof lastTrigger.focus === 'function') {
        lastTrigger.focus({ preventScroll: true });
      }
      lastTrigger = null;
    }

    function go(step) {
      show(index + step);
    }

    triggers.forEach(function (trigger, i) {
      trigger.addEventListener('click', function () {
        openLightbox(i, trigger);
      });
    });

    if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
    if (prevBtn) prevBtn.addEventListener('click', function () { go(-1); });
    if (nextBtn) nextBtn.addEventListener('click', function () { go(1); });

    dialog.addEventListener('cancel', function (event) {
      event.preventDefault();
      closeLightbox();
    });

    dialog.addEventListener('keydown', function (event) {
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        go(-1);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        go(1);
      }
    });

    // Clique fora da imagem e dos botões fecha o lightbox.
    dialog.addEventListener('click', function (event) {
      var target = event.target;
      if (target === dialog) {
        closeLightbox();
        return;
      }
      if (
        target === dialog.querySelector('.lightbox__shell') &&
        !event.target.closest('.lightbox__figure, button')
      ) {
        // O shell cobre a tela; cliques nas áreas vazias equivalem ao fundo.
        closeLightbox();
      }
    });

    // Gestos de deslizar em telas sensíveis ao toque.
    dialog.addEventListener('touchstart', function (event) {
      if (!event.changedTouches || event.changedTouches.length !== 1) return;
      touchStartX = event.changedTouches[0].clientX;
      touchStartY = event.changedTouches[0].clientY;
    }, { passive: true });

    dialog.addEventListener('touchend', function (event) {
      if (!event.changedTouches || event.changedTouches.length !== 1) return;
      var dx = event.changedTouches[0].clientX - touchStartX;
      var dy = event.changedTouches[0].clientY - touchStartY;
      if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4) {
        go(dx < 0 ? 1 : -1);
      }
    }, { passive: true });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
