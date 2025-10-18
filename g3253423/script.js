// Dữ liệu người dùng
const users = [
  { email: "ex@example.com", password: "123456", role: "admin" },
  { email: "user@example.com", password: "123456", role: "user" },
];

// Đăng nhập
if (document.getElementById("loginForm")) {
  document.getElementById("loginForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const user = users.find(
      (u) => u.email === email && u.password === password
    );

    if (user) {
      localStorage.setItem("currentUser", JSON.stringify(user));
      if (user.role === "admin") window.location.href = "admin.html";
      else window.location.href = "home.html";
    } else {
      document.getElementById("error").textContent =
        "❌ Sai email hoặc mật khẩu!";
    }
  });
}

// Kiểm tra đăng nhập
const currentUser = JSON.parse(localStorage.getItem("currentUser"));
if (
  (window.location.pathname.endsWith("admin.html") ||
    window.location.pathname.endsWith("home.html")) &&
  !currentUser
) {
  window.location.href = "login.html";
}

// Danh sách sản phẩm
let products = JSON.parse(localStorage.getItem("products")) || [];

function renderProducts() {
  const list = document.getElementById("productList");
  if (!list) return;
  list.innerHTML = "";
  if (products.length === 0) {
    list.innerHTML = "<p>Chưa có sản phẩm nào!</p>";
    return;
  }
  products.forEach((p, i) => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `<h3>${p.name}</h3><p>💰 Giá: ${p.price}đ</p><p>${p.desc}</p>`;
    if (currentUser && currentUser.role === "admin") {
      const del = document.createElement("button");
      del.textContent = "Xóa";
      del.onclick = () => {
        products.splice(i, 1);
        localStorage.setItem("products", JSON.stringify(products));
        renderProducts();
      };
      card.appendChild(del);
    }
    list.appendChild(card);
  });
}
renderProducts();

// Thêm sản phẩm
if (document.getElementById("addProductForm")) {
  document.getElementById("addProductForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("name").value;
    const price = document.getElementById("price").value;
    const desc = document.getElementById("desc").value;
    products.push({ name, price, desc });
    localStorage.setItem("products", JSON.stringify(products));
    e.target.reset();
    renderProducts();
  });
}

// Đăng xuất
if (document.getElementById("logout")) {
  document.getElementById("logout").addEventListener("click", () => {
    localStorage.removeItem("currentUser");
    window.location.href = "login.html";
  });
}
