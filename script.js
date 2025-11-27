let cart = JSON.parse(localStorage.getItem("cart")) || [];

fetch("products.json")
.then(res => res.json())
.then(products => {
    let html = "";
    products.forEach(p => {
        html += `
            <div class='card'>
                <img src='${p.image}' width='150'>
                <h3>${p.name}</h3>
                <p>₹${p.price}</p>
                <button onclick='addToCart(${p.id},"${p.name}",${p.price})'>Add to Cart</button>
            </div>
        `;
    });
    document.getElementById("product-list").innerHTML = html;
});

function addToCart(id, name, price) {
    cart.push({ id, name, price });
    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Added to cart!");
}
