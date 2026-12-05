// Contact form: builds a mailto: link and opens the visitor's own email app.
// No server or third-party service involved.
(function () {
  const form = document.getElementById("contact-form");
  if (!form) return;

  const to = form.dataset.email;
  const status = document.getElementById("form-status");
  const fields = ["name", "email", "subject", "message"].map((id) => document.getElementById(id));

  // Pre-fill subject from ?subject=... (used by "Send me a note" links on blog posts)
  const presetSubject = new URLSearchParams(location.search).get("subject");
  if (presetSubject) document.getElementById("subject").value = presetSubject.slice(0, 150);

  const messages = {
    name: "Please add your name.",
    email: "Please add a valid email so I can reply.",
    subject: "Please add a subject.",
    message: "Please write a message.",
  };

  function validate(input) {
    const value = input.value.trim();
    let ok = value.length > 0;
    if (ok && input.type === "email") ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    const error = document.getElementById(input.id + "-error");
    error.textContent = ok ? "" : messages[input.id];
    input.setAttribute("aria-invalid", ok ? "false" : "true");
    return ok;
  }

  fields.forEach((input) =>
    input.addEventListener("blur", () => {
      if (input.value) validate(input);
    })
  );

  // Exposed for testing: returns the mailto URL for the current form values.
  function buildMailto() {
    const [name, email, subject, message] = fields.map((f) => f.value.trim());
    const body = `${message}\n\n--\n${name}\n${email}`;
    return (
      "mailto:" + encodeURIComponent(to).replace("%40", "@") +
      "?subject=" + encodeURIComponent(subject) +
      "&body=" + encodeURIComponent(body.replace(/\r?\n/g, "\r\n"))
    );
  }
  form.buildMailto = buildMailto;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const results = fields.map(validate);
    if (results.includes(false)) {
      fields[results.indexOf(false)].focus();
      status.textContent = "";
      return;
    }
    window.location.href = buildMailto();
    status.textContent =
      "Your email app should open with the message ready. If nothing happened, copy the address on this page and email me directly.";
  });

  // Copy-address fallback
  const copyBtn = document.getElementById("copy-email");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(copyBtn.dataset.email);
        copyBtn.textContent = "Copied!";
      } catch {
        copyBtn.textContent = "Select and copy";
      }
      setTimeout(() => (copyBtn.textContent = "Copy"), 2000);
    });
  }
})();
