async function showShop() {

  let response = await fetch("./data/shop.json");
  let content = await response.json();

  if (document.getElementById("price").checked) {
    content.sort((a, b) => a.price - b.price);
  } else {
    content.sort((a, b) => a.title.localeCompare(b.title, "ru"));
  }

  let word = document.getElementById("search").value.toLowerCase();

  let found = content.filter(product =>
    product.title.toLowerCase().includes(word) ||
    product.description.toLowerCase().includes(word) ||
    product.price.toString().includes(word)
  );

  document.getElementById("node_for_insert").innerHTML = found

    .map(product => `
      <li class="item d-flex flex-column m-1 p-1 border bg-body">
        <img class="mb-2" src="${product.img}" alt="${product.title}">
        <div class="card-bottom">
          <h6 class="card-subtitle">${product.title}</h6>
          <p class="card-text">${product.description}. Цена ${product.price} р.</p>
          <input type="hidden" name="vendor_code" value="${product.vendor_code}">
          <p class="card-text mb-0">Количество
            <input class="w-25" type="number" name="amount" value="0" min="0" max="20">
          </p>
        </div>
      </li>
    `)

    .join("");
}

showShop().catch(error => {
  console.error("Не удалось загрузить каталог:", error);
  document.getElementById("node_for_insert").innerHTML = "<li>Не удалось загрузить данные.</li>";
});
