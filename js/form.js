fetch('json/shop.json')
  .then(response => response.json())
  .then(products => {
    const select = document.querySelector('#product');
    const priceInfo = document.querySelector('#productPrice');

    select.innerHTML = products
      .map(p => `<option value="${p.title}">${p.title} (арт.${p.vendor_code})</option>`)
      .join('');

    function showPrice() {
      const p = products.find(item => item.title === select.value);
      priceInfo.textContent = 'Цена: ' + p.price + ' р.';
    }

    select.addEventListener('change', showPrice);
    
    showPrice();
  })
  .catch(error => console.error("Не удалось загрузить товары:", error));