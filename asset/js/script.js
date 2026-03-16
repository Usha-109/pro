const modal = document.getElementById('loginModal');
        const openBtn = document.getElementById('openLoginBtn');
        const closeBtn = document.getElementById('closeLoginBtn');

        // 2. When User Icon is clicked -> Show Modal
        openBtn.addEventListener('click', () => {
            modal.style.display = 'flex';
        });

        // 3. When X is clicked -> Hide Modal
        closeBtn.addEventListener('click', () => {
            modal.style.display = 'none';
        });

        // 4. When clicking outside the box -> Hide Modal
        window.addEventListener('click', (event) => {
            if (event.target == modal) {
                modal.style.display = 'none';
            }
        });
        function showWishlist(){
    document.getElementById("wishlistPage").classList.toggle("hidden");
}

let images = document.querySelectorAll(".image-box img");
let index = 0;

setInterval(() => {
    images[index].classList.remove("active");
    index = (index + 1) % images.length;
    images[index].classList.add("active");
}, 3000);

function openCart(){
    document.getElementById("cartModal").style.display = "flex";
}

function closeCart(){
    document.getElementById("cartModal").style.display = "none";
}