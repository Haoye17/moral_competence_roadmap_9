document.addEventListener("click", async (event) => {
  const button = event.target.closest("[data-copy-target]");
  if (!button) {
    return;
  }

  const target = document.getElementById(button.dataset.copyTarget);
  if (!target) {
    return;
  }

  const text = target.textContent || "";

  try {
    await navigator.clipboard.writeText(text);
    const previousLabel = button.dataset.copyDefault || button.textContent;
    button.textContent = button.dataset.copySuccess || "Copied";
    button.classList.add("is-copied");
    window.setTimeout(() => {
      button.textContent = previousLabel;
      button.classList.remove("is-copied");
    }, 1600);
  } catch (error) {
    console.error("Failed to copy text", error);
  }
});
