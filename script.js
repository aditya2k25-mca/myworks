const cart = [];
const addToCartButtons = document.querySelectorAll('.add-to-cart');
const cartItemsContainer = document.getElementById('cart-items');
const cartTotalDisplay = document.getElementById('cart-total');
const pdfButton = document.getElementById('download-pdf');
const payNowButton = document.getElementById('pay-now');

addToCartButtons.forEach(button => {
  button.addEventListener('click', () => {
    const productCard = button.closest('.product-card');
    const name = productCard.getAttribute('data-name');
    const price = parseFloat(productCard.getAttribute('data-price'));

    const existingProduct = cart.find(item => item.name === name);
    if (existingProduct) {
      existingProduct.quantity++;
    } else {
      cart.push({ name, price, quantity: 1 });
    }

    updateCart();
  });
});

function updateCart() {
  cartItemsContainer.innerHTML = '';

  cart.forEach(item => {
    const div = document.createElement('div');
    div.classList.add('cart-item');
    div.innerHTML = `
      <span>${item.name} x ${item.quantity}</span>
      <span>₹${(item.price * item.quantity).toFixed(2)}</span>
    `;
    cartItemsContainer.appendChild(div);
  });

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  cartTotalDisplay.textContent = `Total: ₹${total.toFixed(2)}`;
}

// PDF Bill
pdfButton.addEventListener('click', () => {
  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }

  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();

  doc.setFontSize(18);
  doc.text("ChocoDelight - Purchase Bill", 20, 20);

  doc.setFontSize(12);
  let y = 40;
  cart.forEach(item => {
    doc.text(`${item.name} x ${item.quantity} - ₹${(item.price * item.quantity).toFixed(2)}`, 20, y);
    y += 10;
  });

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  doc.text(`-----------------------------`, 20, y);
  doc.text(`Total: ₹${total.toFixed(2)}`, 20, y + 10);

  doc.save("Chocolate_Bill.pdf");
});

// Payment simulation
payNowButton.addEventListener('click', () => {
  const paymentMethod = document.querySelector('input[name="payment"]:checked');
  if (!paymentMethod) {
    alert("Please select a payment method before proceeding!");
    return;
  }

  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  alert(`Payment of ₹${total.toFixed(2)} successful via ${paymentMethod.value}!`);
});
