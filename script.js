
const products = [
  {
    id: 1,
    name: "BIA OVERSIZED TEE",
    lkr: 6500,
    usd: 21,
    category: "Unisex",
    sizes: ["S", "M", "L"]
  },
  {
    id: 2,
    name: "BIA ESSENTIAL HOODIE",
    lkr: 12500,
    usd: 40,
    category: "Unisex",
    sizes: ["S", "M", "L"]
  }
];

let cart = [];

function addToCart(id) {
  const product = products.find(p => p.id === id);
  cart.push(product);
  updateCart();
}

function updateCart() {
  const bag = document.querySelector(".bag");
  bag.textContent = `BAG (${cart.length})`;
  console.log("BIA Shopping Bag:", cart);
}

function changeCurrency(currency) {
  document.querySelectorAll(".price").forEach(price => {
    const lkr = price.dataset.lkr;
    const usd = price.dataset.usd;
    price.textContent = currency === "USD"
      ? "$" + usd
      : "LKR " + Number(lkr).toLocaleString();
  });
}

function orderWhatsApp(productName) {
  const phone = "94789190678";
  const message = encodeURIComponent(
    "Hello BIA! I want to order: " + productName
  );
  window.open(`https://wa.me/${phone}?text=${message}`, "_blank");
}

console.log("BIA Official Store Loaded");
