let products_btn = document.querySelectorAll(".add_to_cart");
let products_img = document.querySelectorAll(".item-image");
let products_name = document.querySelectorAll(".item-name");
let products_price = document.querySelectorAll(".item-price");
let cartNotification = document.querySelector("header .notification");
let cartItems = document.querySelector("#cart-items");
let products = [];
let display_total_Cost = document.querySelector("#total-price");
let remove_products = document.querySelectorAll(".remove-btn");
let checkout_btn = document.querySelector("#checkout-btn");
let totalCost = 0;
let productCount = 0;

products_btn.forEach(function(element , index){
        let productImg = products_img[index].getAttribute("src");
        let productPrice = products_price[index].textContent;
        let ProductName = products_name[index].textContent;
        element.onclick = function(){
        totalCost += +(productPrice);
        display_total_Cost.textContent = totalCost;
        addProduct(productImg,ProductName,productPrice);
        productCount++;
        if(productCount){
            cartNotification.textContent = productCount;
            cartNotification.style.visibility = "visible";
            checkout_btn.style.visibility = "visible";
        }
    }
});

function addProduct(imgPath , productName , productPrice) {
    products.push( 
    `<li class="cart-item">
        <img src="${imgPath}" alt="Product" />
        <div class="item-info">
        <h3>${productName}</h3>
        <p>$${productPrice}</p>
        </div>
        <div class="remove-btn">Remove</div>
    </li>`);

    cartItems.innerHTML = "";
    for(let i = 0 ; i < products.length ; i++) {
        cartItems.innerHTML += products[i];
    }
    updateEventsOnCart();
}

function updateEventsOnCart() {
    remove_products = document.querySelectorAll(".remove-btn");
    remove_products.forEach(function(element, index) {
        element.onclick = function() {
            removeProduct(index);
        };
    });
}

function removeProduct(index) {
    products.splice(index, 1); 
    cartItems.innerHTML = "";
    for(let i = 0 ; i < products.length ; i++) {
        cartItems.innerHTML += products[i];
    }
    updateEventsOnCart();
    
    totalCost -= +(products_price[index].textContent);
    productCount--;
    display_total_Cost.textContent = totalCost;
    cartNotification.textContent = productCount;
    if(!productCount){
        cartNotification.style.visibility = "hidden";
        checkout_btn.style.visibility = "hidden";
    }
}







