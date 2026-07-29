// Change navbar appearance on scroll
const navbar = document.getElementById('mainNav');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Simple order alert for interactive UI
function orderAlert(itemName) {
    alert(`You clicked on ${itemName}! In a full application, this would open an ordering modal or add the item to a cart.`);
}