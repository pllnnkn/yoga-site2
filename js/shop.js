function sort() {
    let price = document.getElementById("price");
    let title = document.getElementById("title");


    
    
    document.getElementById('node_for_insert').innerHTML = '';

    if (price.checked) {
        getResponce(); 
    }

    if (title.checked) {
        getResponce1(); 
    }
}

function updateTotal() {
    let sum = 0;
    document.querySelectorAll('#node_for_insert input[type="checkbox"]:checked').forEach(box => {
        sum += Number(box.dataset.price);
    });
    document.getElementById('total').textContent = sum;
}

function search() {
    let price = document.getElementById("price");
    let title = document.getElementById("title");

    document.getElementById('node_for_insert').innerHTML = '';

    if (price.checked) {
        getResponce();
    } else if (title.checked) {
        getResponce1();
    }
}


async function getResponce() {
    let responce = await fetch("json/shop.json");
    let content = await responce.text();
    content = JSON.parse(content);
    
    
    let content_price = content.sort((a, b) => a.price - b.price);

    
    let word = document.getElementById('search').value.toLowerCase();
    let content_filter = content_price.filter((product) => {
        return (
            product.title.toLowerCase().includes(word) ||
            product.description.toLowerCase().includes(word) ||
            product.price.toString().includes(word)
        );
    });

    let node_for_insert = document.getElementById("node_for_insert");
    
    
    for (let key in content_filter) {
        node_for_insert.innerHTML += `
        <li style="width: 310px" class="d-flex flex-column m-1 p-1 border bg-body">
            <img style="width: 180px; height: 180px; object-fit: cover;" class="align-self-center" src="${content_filter[key].img}">
            <h5 class="card-title">${content_filter[key].title}</h5>
            <p class="card-text">${content_filter[key].description}. Цена ${content_filter[key].price} р.</p>
            <input type="hidden" name="vendor_code" value="${content_filter[key].vendor_code}">
            <p class="card-text">Заказать <input class="w-25" type="checkbox" name="check" value="0" data-price="${content_filter[key].price}" onClick='this.value = this.checked ? 1 : 0;${content_filter[key].price}'></p>
        </li>
        `;
    }
    updateTotal();
}


async function getResponce1() {
    let responce = await fetch("json/shop.json");
    let content = await responce.text();
    content = JSON.parse(content);
    
    
    let content_title = content.sort((a, b) => {
        const nameA = a.title.toUpperCase();
        const nameB = b.title.toUpperCase();
        if (nameA < nameB) return -1;
        if (nameA > nameB) return 1;
        return 0;
    });

    
    let word = document.getElementById('search').value.toLowerCase();
    let content_filter = content_title.filter((product) => {
        return (
            product.title.toLowerCase().includes(word) ||
            product.description.toLowerCase().includes(word) ||
            product.price.toString().includes(word)
        );
    });

    let node_for_insert = document.getElementById("node_for_insert");
    
    
    for (let key in content_filter) {
        node_for_insert.innerHTML += `
        <li style="width: 310px" class="d-flex flex-column m-1 p-1 border bg-body">
            <img style="width: 180px; height: 180px; object-fit: cover;" class="align-self-center" src="${content_filter[key].img}">
            <h5 class="card-title">${content_filter[key].title}</h5>
            <p class="card-text">${content_filter[key].description}. Цена ${content_filter[key].price} р.</p>
            <input type="hidden" name="vendor_code" value="${content_filter[key].vendor_code}">
            <p class="card-text">Заказать <input class="w-25" type="checkbox" name="check" value="0" data-price="${content_filter[key].price}" onClick='this.value = this.checked ? 1 : 0'></p>
        </li>
        `;
    }
    updateTotal();
}

document.getElementById('node_for_insert').addEventListener('change', updateTotal);



sort();