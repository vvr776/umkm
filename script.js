/* script.js */
document.addEventListener('DOMContentLoaded', () => {
    const menuBtn = document.getElementById('menu-btn');
    const dropdownMenu = document.getElementById('dropdown-menu');

    if (menuBtn && dropdownMenu) {
        // Toggle menu saat titik tiga diklik
        menuBtn.addEventListener('click', (e) => {
            dropdownMenu.classList.toggle('hidden');
            e.stopPropagation();
        });

        // Menutup menu jika mengklik di luar area menu
        window.addEventListener('click', (e) => {
            if (!dropdownMenu.contains(e.target) && !menuBtn.contains(e.target)) {
                dropdownMenu.classList.add('hidden');
            }
        });
    }
});