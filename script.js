const MENU = [
  {
    name: "Sate Kambing (10 tusuk)",
    price: 10000,
    desc: "Daging kambing lembut, bumbu medok",
    img: "sate.jpeg",
  },
 
];

const menuList = document.getElementById("menuList");

function rupiah(v) {
  return "Rp " + v.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

function renderMenu(filter = "") {
  menuList.innerHTML = "";
  const filtered = MENU.filter((m) =>
    (m.name + m.desc).toLowerCase().includes(filter.toLowerCase())
  );
  if (filtered.length === 0) {
    menuList.innerHTML = "<div class='muted'>Menu tidak ditemukan 😢</div>";
    return;
  }
  filtered.forEach((item) => {
    const el = document.createElement("div");
    el.className = "menu-item";
    el.innerHTML = `
      <div class="menu-thumb">
        <img src="${item.img}" alt="${item.name}">
      </div>
      <div class="menu-body">
        <div class="menu-title">
          <h3>${item.name}</h3>
          <div class="price">${rupiah(item.price)}</div>
        </div>
        <div class="desc">${item.desc}</div>
      </div>
    `;
    menuList.appendChild(el);
  });
}

renderMenu();

document.getElementById("search").addEventListener("input", (e) =>
  renderMenu(e.target.value)
);
document.getElementById("clearSearch").addEventListener("click", () => {
  document.getElementById("search").value = "";
  renderMenu();
});
