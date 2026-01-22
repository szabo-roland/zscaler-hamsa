browser.runtime.sendMessage({ action: "checkCertStatus" })
  .then(response => {
    if (response && response.flagged) {
      // Apply the red border
      document.body.style.border = "10px solid red";
      document.body.style.boxSizing = "border-box";

      const label = document.createElement("div");
      label.textContent = "🧿 Zscaler is watching! 🧿";
      label.style.position = "fixed";
      label.style.top = "0";
      label.style.right = "0";
      label.style.background = "red";
      label.style.color = "white";
      label.style.padding = "10px";
      label.style.zIndex = "999999";
      label.style.fontWeight = "bold";
      document.body.appendChild(label);
    }
  })
  .catch(err => console.error("Error contacting background script:", err));
