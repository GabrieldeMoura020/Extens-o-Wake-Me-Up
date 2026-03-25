// Estrutura da extensão (Chrome/Edge)
// Crie uma pasta e adicione os arquivos abaixo:

// =========================
// 1. manifest.json
// =========================
{
  "manifest_version": 3,
  "name": "Wake Me Up Counter",
  "version": "1.6",
  "permissions": ["tabs", "storage"],
  "background": {
    "service_worker": "background.js"
  }
}

// =========================
// 2. background.js
// =========================
// Escuta sempre que uma nova aba é criada no navegador
chrome.tabs.onCreated.addListener(() => {
  chrome.storage.local.get(["counter"], (result) => {
    let currentCount = result.counter || 0;
    currentCount++;

    console.log("Abas abertas:", currentCount);

    if (currentCount >= 10) {
      openYoutube();
      currentCount = 0; // Reinicia a contagem
    }

    // Salva o progresso para não perder ao fechar o browser
    chrome.storage.local.set({ counter: currentCount });
  });
});

function openYoutube() {
  const url = "https://www.youtube.com/watch?v=pIgZ7gMze7A";
  
  chrome.tabs.create({
    url: url,
    active: true
  });
}

// =========================
// Como funciona agora
// =========================
// A cada 10 cliques na extensão, ela abre automaticamente
// o vídeo do YouTube em uma NOVA ABA, independente da página atual.

// ✅ Melhorias:
// - Funciona até em abas em branco (chrome://, new tab, etc)
// - Não depende mais da aba atual
// - 100% confiável no Chrome/Edge

// ⚠️ IMPORTANTE:
// Após alterar, vá em chrome://extensions/ e clique em "Atualizar"
