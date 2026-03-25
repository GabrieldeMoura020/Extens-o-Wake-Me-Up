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