const cartIcon = document.querySelector('#cart-icon');
const cartTab = document.querySelector('.cart-tab');
const closeBtn = document.querySelector('.close-btn');
const cartButtons  = document.querySelectorAll('.add-cart');
const cartList = document.querySelector('.cart-list');
const cartTotal = document.querySelector('.cart-total');
const cartValue = document.querySelector('.cart-value');
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");





menuToggle.addEventListener("click", function () {
    navLinks.classList.toggle("active");
});

const dropdownLinks = document.querySelectorAll(".dropdown-toggle");

dropdownLinks.forEach(link => {

    link.addEventListener("click", function(e){

        if(window.innerWidth <= 768){

            e.preventDefault();

            let dropdown = this.nextElementSibling;

            dropdown.classList.toggle("show");

        }

    });

});
console.log(document.querySelector('.close-btn'));

if(cartIcon && cartTab){
    cartIcon.addEventListener('click', () => {
        cartTab.classList.add('cart-tab-active');
    });
}

if(closeBtn && cartTab){
    closeBtn.addEventListener('click', () => {
        cartTab.classList.remove('cart-tab-active');
    });
}
let cartProduct = JSON.parse(localStorage.getItem("cartProduct")) || [];

const updateTotals = () =>{
    let totalPrice = 0;
    let totalQuantity = 0;

    document.querySelectorAll('.item').forEach(item =>{
        const quantity = parseInt(item.querySelector('.quantity-value').textContent);
        const price = parseInt(item.querySelector('.item-total').textContent.replace(/[^0-9]/g,''));

        totalPrice += price;
        totalQuantity += quantity;
    });
    if(cartTotal){
    cartTotal.textContent = `Rs:${totalPrice}`;
}

if(cartValue){
    cartValue.textContent = totalQuantity;
}
}

cartButtons.forEach(btn =>{
    btn.addEventListener('click',(e) =>{
        e.preventDefault();
        addToCart(btn);
    })
})
    

const addToCart = (btn) =>{
   console.log("Add to Cart clicked");
    if(!cartList) return;
    const card = btn.closest('.featured-img');

    const title = card.querySelector('.featured-product-description').innerText;
    const priceText = card.querySelector('p').innerText;
    const image = card.querySelector('img').src;

    const product = {
    id: title,
    title,
    price: priceText,
    image
};
    const existingProduct = cartProduct.find(item => item.id === product.id);
    if(existingProduct){
        alert('Item is already in your cart!');
        return;
    }
    cartProduct.push(product);
    localStorage.setItem("cartProduct", JSON.stringify(cartProduct));
    let quantity = 1;
    let itemPrice = parseInt(product.price.replace(/[^0-9]/g,''))


    const cartItem = document.createElement('div');
    cartItem.classList.add('item');

    cartItem.innerHTML = `
    <div class="item-image">
                <img src="${image}">
            </div>
            <div class="detail">
                <h4>${title}</h4>
                <h4 class="item-total">Rs:${itemPrice}</h4>
            </div>
            <div class="flex">
                <button type="button" class="quantity-btn minus">
                    <i class="fa-solid fa-minus"></i>
                </button>
                <h4 class="quantity-value">${quantity}</h4>
                <button type="button" class="quantity-btn plus">
                    <i class="fa-solid fa-plus"></i>
                </button>
            </div>
            
    `;
    cartList.appendChild(cartItem);
    updateTotals();
    const plusBtn = cartItem.querySelector('.plus');
    const quantityValue = cartItem.querySelector('.quantity-value');
    const itemTotal = cartItem.querySelector('.item-total');
    const minusBtn = cartItem.querySelector('.minus');
    plusBtn.addEventListener('click', (e)=>{
        e.preventDefault();
        quantity++;
        quantityValue.textContent = quantity;
        itemTotal.textContent = `Rs:${itemPrice * quantity}`;
        updateTotals();
    })
    minusBtn.addEventListener('click',(e)=>{
        console.log("MINUS CLICKED");
        e.preventDefault();
        e.stopPropagation();
        if(quantity > 1){
        quantity--;
        quantityValue.textContent = quantity;
         itemTotal.textContent = `Rs:${itemPrice * quantity}`;
         updateTotals();
        }
        else{
            cartItem.remove();
            cartProduct = cartProduct.filter(item => item.id !== product.id);
            localStorage.setItem("cartProduct", JSON.stringify(cartProduct));
            updateTotals();
        }
       
    })
}
window.addEventListener("DOMContentLoaded", () => {

    if(!cartList){
        return;
    }

    cartProduct.forEach(product => {

        let quantity = 1;
        let itemPrice = parseInt(product.price.replace(/[^0-9]/g,''));

        const cartItem = document.createElement('div');
        cartItem.classList.add('item');

        cartItem.innerHTML = `
        <div class="item-image">
            <img src="${product.image}">
        </div>

        <div class="detail">
            <h4>${product.title}</h4>
            <h4 class="item-total">Rs:${itemPrice}</h4>
        </div>

        <div class="flex">

            <button type="button" class="quantity-btn minus">-</button>

            <h4 class="quantity-value">${quantity}</h4>

            <button type="button" class="quantity-btn plus">+</button>

        </div>
        `;


        cartList.appendChild(cartItem);


        const plusBtn = cartItem.querySelector('.plus');
        const minusBtn = cartItem.querySelector('.minus');
        const quantityValue = cartItem.querySelector('.quantity-value');
        const itemTotal = cartItem.querySelector('.item-total');


        plusBtn.addEventListener('click', ()=>{

            quantity++;

            quantityValue.textContent = quantity;

            itemTotal.textContent = 
            `Rs:${itemPrice * quantity}`;

            updateTotals();

        });


        minusBtn.addEventListener('click', (e)=>{
             e.preventDefault();
             e.stopPropagation();

        if(quantity > 1){

        quantity--;

        quantityValue.textContent = quantity;

        itemTotal.textContent = `Rs:${itemPrice * quantity}`;

        updateTotals();

    }
    else{

        cartItem.remove();

        cartProduct = cartProduct.filter(
            item => item.id !== product.id
        );

        localStorage.setItem(
            "cartProduct",
            JSON.stringify(cartProduct)
        );

        updateTotals();

    }

});


    });


    updateTotals();

});