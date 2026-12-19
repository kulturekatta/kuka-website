const draftForm = document.querySelector("[data-save]");
const publishForm = document.querySelector("[data-publish]");
let dirty = false;

function updateRowButtons() {
  for (const button of document.querySelectorAll("[data-add]")) {
    const rows = document.querySelector(`[data-rows="${button.dataset.add}"]`);
    button.disabled = rows.children.length >= Number(button.dataset.limit);
  }
}

draftForm.addEventListener("input", () => { dirty = true; });
draftForm.addEventListener("click", (event) => {
  const add = event.target.closest("[data-add]");
  const remove = event.target.closest("[data-remove-row]");
  const clear = event.target.closest("[data-clear-image]");
  if (add) {
    const name = add.dataset.add;
    const row = document.getElementById(`${name}-template`).content.cloneNode(true);
    const input = row.querySelector("input:not([type=hidden])");
    document.querySelector(`[data-rows="${name}"]`).append(row);
    input?.focus();
  } else if (remove) {
    remove.closest("[data-row]").remove();
  } else if (clear) {
    const fields = clear.closest(".photo-fields");
    for (const input of fields.querySelectorAll("input")) input.value = "";
    fields.querySelector(".thumbnail")?.remove();
    clear.remove();
    fields.querySelector("input[type=file]").focus();
  } else {
    return;
  }
  dirty = true;
  updateRowButtons();
});

window.addEventListener("beforeunload", (event) => {
  if (!dirty) return;
  event.preventDefault();
  event.returnValue = "";
});

function bindAsyncSubmit(form) {
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const message = form.querySelector("[data-status]");
    if (form === publishForm && dirty) {
      message.textContent = "Save your draft edits before adding the entry to the archive.";
      return;
    }
    const button = form.querySelector("button[type=submit]");
    button.disabled = true;
    message.textContent = form === draftForm ? "Saving draft…" : "Updating the local archive…";
    try {
      const response = await fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message || "The changes could not be saved.");
      dirty = false;
      window.location.assign(result.location);
    } catch (error) {
      message.textContent = error.message || "The changes could not be saved. Try again.";
      button.disabled = false;
    }
  });
}

updateRowButtons();
bindAsyncSubmit(draftForm);
if (publishForm) bindAsyncSubmit(publishForm);
