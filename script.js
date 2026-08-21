const skins = [
  "AK47 Skin", "MP40 Skin", "M1887 Skin", "SCAR Skin",
  "AWM Skin", "UMP Skin", "Gloo Wall", "Katana Skin"
];

const selected = new Set();
const skinGrid = document.querySelector("#skinGrid");
const selectionStatus = document.querySelector("#selectionStatus");
const formStatus = document.querySelector("#formStatus");
const toast = document.querySelector("#toast");

skins.forEach((name, index) => {
  const item = document.createElement("button");
  item.type = "button";
  item.className = "skin";
  item.innerHTML = `
    <div class="skin-icon">${["🔫","⚡","💥","🎯","❄️","🔥","🧱","⚔️"][index]}</div>
    <div class="skin-name">${name}</div>
  `;

  item.addEventListener("click", () => {
    if (selected.has(name)) {
      selected.delete(name);
      item.classList.remove("selected");
    } else {
      if (selected.size >= 4) {
        showToast("Maksimal 4 skin.");
        return;
      }
      selected.add(name);
      item.classList.add("selected");
    }
    updateSelection();
  });

  skinGrid.appendChild(item);
});

function updateSelection() {
  selectionStatus.textContent =
    selected.size ? `${selected.size} skin dipilih: ${[...selected].join(", ")}` : "Belum dipilih (max 4)";
  formStatus.textContent =
    selected.size ? "Siap dikirim." : "Skin belum dipilih. Pilih 1–4 skin di atas.";
}

document.querySelector("#requestForm").addEventListener("submit", (event) => {
  event.preventDefault();

  if (!selected.size) {
    showToast("Pilih minimal 1 skin.");
    return;
  }

  const name = document.querySelector("#name").value.trim();
  const ffid = document.querySelector("#ffid").value.trim();

  if (!name || !ffid) {
    showToast("Nama dan ID Free Fire wajib diisi.");
    return;
  }

  showToast("Permintaan demo berhasil dibuat.");
  event.target.reset();
});

document.querySelector("#redeemIdForm").addEventListener("submit", (event) => {
  event.preventDefault();

  const id = document.querySelector("#redeemId").value.trim();
  if (!id) return;

  document.querySelector("#displayId").textContent = id;
  document.querySelector("#redeemPanel").classList.remove("hidden");
});

document.querySelector("#changeIdBtn").addEventListener("click", () => {
  document.querySelector("#redeemPanel").classList.add("hidden");
  document.querySelector("#redeemId").focus();
});

document.querySelector("#redeemBtn").addEventListener("click", () => {
  const code = document.querySelector("#code").value.trim();

  if (!code) {
    showToast("Masukkan kode terlebih dahulu.");
    return;
  }

  document.querySelector("#redeemResult").textContent =
    "Demo saja: kode tidak dikirim ke server atau akun Free Fire.";
});

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2500);
}
