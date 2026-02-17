onload = () => {
    const c = setTimeout(() => {
      
      document.body.classList.remove("not-loaded");
      clearTimeout(c);
      
    }, 1000);
    
  };

  // ===== Surprise button open Love Modal =====
const surpriseBtn = document.getElementById("surpriseBtn");

if (surpriseBtn) {
  surpriseBtn.addEventListener("click", () => {
    // open popup without needing an orbit item
    // (it will show the yes/no popup)
    openLoveModal(null);
  });
}

// تعديل صغير داخل openLoveModal باش يقبل null
// Replace your openLoveModal(it) with this version:
function openLoveModal(it) {
  pendingItem = it; // can be null

  if (loveText) {
    const msg = loveDeclarations[Math.floor(Math.random() * loveDeclarations.length)];
    loveText.textContent = msg;
  }

  loveModal.classList.add("show");
  loveModal.setAttribute("aria-hidden", "false");
  resetNoButtonPosition();
}

// And update YES click so it works if pendingItem is null:
if (btnYes) {
  btnYes.addEventListener("click", () => {
    closeLoveModal();
    if (pendingItem) openItem(pendingItem); // only opens media if an item exists
    pendingItem = null;
  });
}
