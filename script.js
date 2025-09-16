// script.js
// Mobile Menu Toggle
const menuBtn = document.getElementById("menu-btn");
const menuIcon = document.getElementById("menu-icon");
const mobileMenu = document.getElementById("mobile-menu");
const dropdowns = document.querySelectorAll(".mobile-dropdown button");

// Toggle Mobile Menu
menuBtn.addEventListener("click", () => {
    mobileMenu.classList.toggle("hidden");
    menuIcon.classList.toggle("fa-bars");
    menuIcon.classList.toggle("fa-times");
 });

// Toggle Dropdowns
dropdowns.forEach((btn) => {
            btn.addEventListener("click", () => {
                const dropdownContent = btn.nextElementSibling;
                dropdownContent.classList.toggle("hidden");
            });
        });

// add to cart functionality
let cart = [];
let cartOpen = false;

  function addToCart(name, price, img) {
    cart.push({ name, price, img });
    updateCartUI();
  }

  function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartUI();
  }

  function updateCartUI() {
    const cartItems = document.getElementById("cart-items");
    const cartCount = document.getElementById("cart-count");
    const cartTotal = document.getElementById("cart-total");

    cartItems.innerHTML = "";
    let total = 0;

    cart.forEach((item, index) => {
      total += item.price;
      cartItems.innerHTML += `
        <div class="flex items-center justify-between border-b pb-2">
          <img src="${item.img}" class="w-12 h-12 rounded object-cover">
          <div class="flex-1 ml-3">
            <h4 class="font-semibold">${item.name}</h4>
            <p class="text-sm text-gray-600">$${item.price.toFixed(2)}</p>
          </div>
          <button onclick="removeFromCart(${index})" class="text-red-600 hover:text-red-800">&times;</button>
        </div>
      `;
    });

    cartCount.textContent = cart.length;
    cartTotal.textContent = `$${total.toFixed(2)}`;
  }

  function toggleCart() {
    const sidebar = document.getElementById("cart-sidebar");
    cartOpen = !cartOpen;
    if (cartOpen) {
      sidebar.classList.remove("translate-x-full");
    } else {
      sidebar.classList.add("translate-x-full");
    }
  }

  function checkout() {
    if (cart.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    const checkoutItems = document.getElementById("checkout-items");
    const checkoutTotal = document.getElementById("checkout-total");

    checkoutItems.innerHTML = "";
    let total = 0;

    cart.forEach((item) => {
      total += item.price;
      checkoutItems.innerHTML += `
        <div class="flex justify-between">
          <span>${item.name}</span>
          <span>$${item.price.toFixed(2)}</span>
        </div>
      `;
    });

    checkoutTotal.textContent = `$${total.toFixed(2)}`;

    document.getElementById("checkout-modal").classList.remove("hidden");
    document.getElementById("checkout-modal").classList.add("flex");
  }

  function closeCheckout() {
    document.getElementById("checkout-modal").classList.add("hidden");
  }

  function confirmOrder() {
    alert("✅ Order confirmed! Thank you for your purchase.");
    cart = []; // clear cart
    updateCartUI();
    closeCheckout();
    toggleCart();
  }
  // Shopping Cart Modal
    const cartCount = document.getElementById( "cartCount" );
    const cartItemsContainer = document.getElementById( "cartItems" );
    const cartTotal = document.getElementById( "cartTotal" );
    const cartModal = document.getElementById( "cartModal" );
    const cartBtn = document.getElementById( "cartBtn" );
    const closeCart = document.getElementById( "closeCart" );
    const checkoutBtn = document.getElementById( "checkoutBtn" );

    let cartItems = [];
    let totalPrice = 0;

    // Add to Cart
    document.querySelectorAll( ".addToCart" ).forEach( button => {
        button.addEventListener( "click", () => {
            const product = button.dataset.product;
            const price = parseFloat( button.dataset.price );

            cartItems.push( { product, price } );
            totalPrice += price;

            cartCount.textContent = cartItems.length;

            renderCart();
            cartModal.classList.remove( "hidden" );
            cartModal.classList.add( "flex" );
        } );
    } );

    // Render Cart Items
    function renderCart() {
        cartItemsContainer.innerHTML = "";
        if ( cartItems.length === 0 ) {
            cartItemsContainer.innerHTML = '<p class="text-gray-500 text-sm">Your cart is empty.</p>';
        } else {
            cartItems.forEach( ( item, index ) => {
                const div = document.createElement( "div" );
                div.className = "flex justify-between items-center border-b pb-2";
                div.innerHTML = `
          <span>${ item.product }</span>
          <span class="text-pink-600 font-semibold">$${ item.price }</span>
          <button onclick="removeItem(${ index })" class="text-red-500 hover:text-red-700 text-sm ml-2">Remove</button>
        `;
                cartItemsContainer.appendChild( div );
            } );
        }
        cartTotal.textContent = "$" + totalPrice.toFixed( 2 );
    }

    // Remove item from cart
    function removeItem( index ) {
        totalPrice -= cartItems[ index ].price;
        cartItems.splice( index, 1 );
        cartCount.textContent = cartItems.length;
        renderCart();
    }

    // Open/Close Cart
    cartBtn.addEventListener( "click", () => {
        cartModal.classList.remove( "hidden" );
        cartModal.classList.add( "flex" );
    } );
    closeCart.addEventListener( "click", () => {
        cartModal.classList.add( "hidden" );
    } );

    // Checkout
    checkoutBtn.addEventListener( "click", () => {
        if ( cartItems.length === 0 ) {
            alert( "Your cart is empty!" );
            return;
        }
        alert( "Thank you for your purchase of $" + totalPrice.toFixed( 2 ) + "!" );
        cartItems = [];
        totalPrice = 0;
        cartCount.textContent = 0;
        renderCart();
        cartModal.classList.add( "hidden" );
    } );
// Sidebar Cart
    let carts = [];

    function toggleCart() {
        document.getElementById( "cartSidebar" ).classList.toggle( "translate-x-full" );
    }

    function addToCart( name, price, image ) {
        cart.push( { name, price, image } );
        updateCart();
        toggleCart(); // open cart automatically
    }

    function updateCart() {
        const cartItemsDiv = document.getElementById( "cartItems" );
        const cartCount = document.getElementById( "cartCount" );
        const cartTotal = document.getElementById( "cartTotal" );

        cartItemsDiv.innerHTML = "";
        let total = 0;

        cart.forEach( ( item, index ) => {
            total += item.price;

            cartItemsDiv.innerHTML += `
        <div class="flex items-center space-x-4 border-b pb-2">
          <img src="${ item.image }" class="w-12 h-12 object-cover rounded">
          <div class="flex-1">
            <h4 class="font-medium">${ item.name }</h4>
            <p class="text-sm text-gray-600">$${ item.price.toFixed( 2 ) }</p>
          </div>
          <button onclick="removeFromCart(${ index })" class="text-red-600 hover:text-red-800">✖</button>
        </div>
      `;
        } );

        if ( cart.length === 0 ) {
            cartItemsDiv.innerHTML = `<p class="text-gray-500">Your cart is empty</p>`;
        }

        cartCount.textContent = `(${ cart.length })`;
        cartTotal.textContent = `$${ total.toFixed( 2 ) }`;
    }

    function removeFromCart( index ) {
        cart.splice( index, 1 );
        updateCart();
    }

    function goToCheckout() {
        document.getElementById( "cartSidebar" ).classList.add( "translate-x-full" );
        document.getElementById( "checkoutPage" ).classList.remove( "hidden" );
    }

    function closeCheckout() {
        document.getElementById( "checkoutPage" ).classList.add( "hidden" );
    }
// 
  // Attach event listener AFTER DOM is loaded
    document.addEventListener( "DOMContentLoaded", () => {
        const checkoutForm = document.getElementById( "checkoutForm" );

        checkoutForm.addEventListener( "submit", function ( e ) {
            e.preventDefault(); // stop form from refreshing page

            // Hide checkout, show success page
            document.getElementById( "checkoutPage" ).classList.add( "hidden" );
            document.getElementById( "orderSuccessPage" ).classList.remove( "hidden" );

            // Clear cart
            cart = [];
            updateCart();
        } );
    } );

    function backToShop() {
        document.getElementById( "orderSuccessPage" ).classList.add( "hidden" );
    }