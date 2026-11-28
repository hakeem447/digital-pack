const cfg = window.COMPANY_CONFIG || {};
document.querySelectorAll("[data-company]").forEach(el => el.textContent = cfg.companyName || "Your Company");
document.title = `${cfg.companyName || "Your Company"} | Custom Disposable Packaging & Printing`;
document.getElementById("year").textContent = new Date().getFullYear();

const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("mainNav");
menuToggle.addEventListener("click", () => nav.classList.toggle("open"));
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => nav.classList.remove("open")));

document.getElementById("filters").addEventListener("click", e => {
  const button = e.target.closest("[data-filter]");
  if (!button) return;
  document.querySelectorAll(".filter").forEach(b => b.classList.toggle("active", b === button));
  const filter = button.dataset.filter;
  document.querySelectorAll(".product-card").forEach(card => {
    card.classList.toggle("hide", filter !== "all" && card.dataset.category !== filter);
  });
});

document.querySelectorAll(".choose-product").forEach(button => {
  button.addEventListener("click", () => {
    document.getElementById("productSelect").value = button.dataset.product;
    document.getElementById("quote").scrollIntoView({behavior:"smooth"});
  });
});

const artwork = document.getElementById("artwork");
artwork.addEventListener("change", () => {
  const file = artwork.files && artwork.files[0];
  document.getElementById("fileName").textContent = file ? `Selected: ${file.name} — share this file with us after sending the enquiry.` : "No file selected.";
});

document.getElementById("quoteForm").addEventListener("submit", e => {
  e.preventDefault();
  const form = new FormData(e.currentTarget);
  const data = Object.fromEntries(form.entries());
  const message = [
    `New quotation enquiry for ${cfg.companyName || "our company"}`,
    `Name: ${data.name}`,
    `Business: ${data.business || "Not provided"}`,
    `Phone: ${data.phone}`,
    `Email: ${data.email || "Not provided"}`,
    `Product: ${data.product}`,
    `Estimated quantity: ${data.quantity}`,
    `Requirement: ${data.message}`,
    `Artwork: ${(artwork.files && artwork.files[0]) ? artwork.files[0].name : "Not attached"}`
  ].join("\n");
  const status = document.getElementById("formStatus");
  const number = (cfg.whatsappNumber || "").replace(/\D/g, "");
  if (number) {
    const url = `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener");
    status.textContent = "Your enquiry has been prepared in WhatsApp. Please review it and press Send there. Uploads must be attached separately in WhatsApp.";
  } else if (cfg.email) {
    window.location.href = `mailto:${cfg.email}?subject=${encodeURIComponent("New packaging quotation enquiry")}&body=${encodeURIComponent(message)}`;
    status.textContent = "Your email app has been opened with the enquiry details. Add your business email in config.js.";
  } else {
    status.textContent = "Demo mode: enquiry details are ready, but no company WhatsApp number or email is configured. Add your real contact details in config.js before publishing.";
    alert(message + "\n\nAdd your real WhatsApp number or email in config.js to receive customer enquiries.");
  }
});
