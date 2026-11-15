const splitText = document.querySelector(".split-text");
const copyButton = document.getElementById("copyCss");
const cssCode = document.getElementById("cssCode");
const toast = document.getElementById("toast");

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 1800);
}

function toggleSplit() {
  splitText.classList.toggle("is-active");
}
splitText.addEventListener("click", toggleSplit);
splitText.addEventListener("keydown", (event) => {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    toggleSplit();
  }
});

copyButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(cssCode.textContent);
    showToast("CSS copied to clipboard");
  } catch {
    const temp = document.createElement("textarea");
    temp.value = cssCode.textContent;
    temp.style.position = "fixed";
    temp.style.opacity = "0";
    document.body.appendChild(temp);
    temp.select();
    const copied = document.execCommand("copy");
    temp.remove();
    showToast(copied ? "CSS copied to clipboard" : "Copy the CSS manually");
  }
});
