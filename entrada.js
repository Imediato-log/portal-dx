// Mostra o botão do Google e leva o comprovante para o portal.
// O comprovante vai depois do "#": essa parte do endereço não é enviada a nenhum servidor, e o portal a apaga assim que lê.
(function () {
  const estado = (texto, erro) => { const e = document.getElementById('estado'); e.textContent = texto; e.className = erro ? 'erro' : ''; };
  const saiu = /^\?(sair|trocar)\b/.test(location.search);
  if (!/\.apps\.googleusercontent\.com$/.test(CLIENTE) || !/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(PORTAL)) {
    estado('Esta página ainda não está configurada.', true);
    return;
  }
  const s = document.createElement('script');
  s.src = 'https://accounts.google.com/gsi/client';
  s.onerror = () => estado('O login do Google não abriu. Confira a internet, atualize a página e, se usar bloqueador de anúncios, libere este endereço.', true);
  s.onload = () => {
    const g = google.accounts.id;
    if (saiu) g.disableAutoSelect();
    g.initialize({
      client_id: CLIENTE, auto_select: !saiu, itp_support: true, cancel_on_tap_outside: false,
      callback: r => { estado('Abrindo o portal…'); location.replace(PORTAL + '#t=' + r.credential); }
    });
    g.renderButton(document.getElementById('botao'), { theme: 'outline', size: 'large', text: 'signin_with', locale: 'pt-BR', width: 280 });
    if (!saiu) g.prompt(); // quem já entrou neste navegador passa direto
  };
  document.head.append(s);
})();
