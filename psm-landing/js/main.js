(() => {
  'use strict';
  const WA = '244921086615';
  const $ = (s, el = document) => el.querySelector(s);

  // Menu mobile
  const btn = $('.menu-btn'), menu = $('#menu');
  btn.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    btn.setAttribute('aria-expanded', open);
  });
  menu.addEventListener('click', e => {
    if (e.target.matches('a')) { menu.classList.remove('open'); btn.setAttribute('aria-expanded', false); }
  });

  // Estado "Aberto agora" (Seg-Sáb, 08:00-17:00, hora de Luanda)
  const status = $('#open-status');
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Africa/Luanda', weekday: 'short', hour: '2-digit', hour12: false
  }).formatToParts(new Date());
  const day = parts.find(p => p.type === 'weekday').value;
  const hour = +parts.find(p => p.type === 'hour').value;
  const open = day !== 'Sun' && hour >= 8 && hour < 17;
  status.textContent = open ? 'Aberto agora' : 'Fechado agora';
  status.classList.toggle('is-open', open);

  // "Pedir este kit" pré-seleciona o serviço no formulário
  const form = $('#quote-form');
  document.querySelectorAll('[data-pick]').forEach(a =>
    a.addEventListener('click', () => { form.servico.value = a.dataset.pick; })
  );

  // Formulário -> mensagem de WhatsApp
  form.addEventListener('submit', e => {
    e.preventDefault();
    const err = $('.form-error', form);
    const nome = form.nome.value.trim();
    err.hidden = !!nome;
    if (!nome) { form.nome.focus(); return; }
    const linhas = [
      `Olá, sou ${nome} e gostaria de um orçamento.`,
      `Serviço: ${form.servico.value}`,
      form.qtd.value.trim() && `Quantidade: ${form.qtd.value.trim()}`,
      form.msg.value.trim() && `Detalhes: ${form.msg.value.trim()}`
    ].filter(Boolean);
    window.open(`https://wa.me/${WA}?text=${encodeURIComponent(linhas.join('\n'))}`, '_blank', 'noopener');
  });

  $('#year').textContent = new Date().getFullYear();
})();
