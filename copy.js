// The "copy" buttons of the install commands. They stay hidden where the browser can't copy.
const status = document.getElementById("copy-status");

for (const block of navigator.clipboard ? document.querySelectorAll(".code") : []) {
  const button = block.querySelector("button");
  let timer;
  button.hidden = false;
  button.addEventListener("click", async () => {
    let message = "הועתק";
    try {
      await navigator.clipboard.writeText(block.querySelector("code").textContent);
    } catch {
      message = "לא הועתק";
    }
    button.textContent = message;
    status.textContent = message;
    clearTimeout(timer);
    timer = setTimeout(() => {
      button.textContent = "העתקה";
      status.textContent = "";
    }, 2000);
  });
}
