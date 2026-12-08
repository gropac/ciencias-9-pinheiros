/**
 * Configuração de envio automático e links da Recuperação (3º Trimestre)
 * ----------------------------------------------------------------------
 * Cole a URL do seu Google Apps Script Web App (/exec) em API_NOTAS_URL
 * para que todas as notas dos alunos sejam salvas automaticamente na sua
 * planilha do Google Sheets.
 */
window.RECUPERACAO_LINKS = {
  // URL do App da Web do Google Apps Script (termina com /exec)
  API_NOTAS_URL: "https://script.google.com/macros/s/AKfycbyJnt4GWMI-dL6Yh3d6jF9zUJfNIdcU2SxoMuWR8La9PJ13j-04eZWfH6MAKRFNgKgqfw/exec",

  // Links opcionais de Google Forms (deixe vazio se usar apenas o envio automático)
  FORMS_ENTREGA: "",
  FORMS_ESCAPE_ROOM: ""
};

/**
 * Envia automaticamente a nota para o Google Sheets via POST (sem preflight CORS).
 */
window.enviarNotaAutomatica = async function (payload) {
  var cfg = window.RECUPERACAO_LINKS || {};
  var url = String(cfg.API_NOTAS_URL || '').trim();
  if (!url) {
    return { configured: false, ok: false };
  }

  try {
    var resp = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload),
      redirect: 'follow'
    });
    if (!resp.ok) {
      return { configured: true, ok: false, error: 'Servidor respondeu com código ' + resp.status };
    }
    var json = await resp.json();
    if (json && json.ok) {
      return {
        configured: true,
        ok: true,
        duplicate: Boolean(json.duplicate),
        message: json.message || 'Nota registrada com sucesso para o professor!'
      };
    }
    return {
      configured: true,
      ok: false,
      error: (json && json.error) ? json.error : 'Não foi possível confirmar o registro.'
    };
  } catch (err) {
    return {
      configured: true,
      ok: false,
      error: 'Falha de conexão com a internet. Tente novamente ou salve o comprovante.'
    };
  }
};
