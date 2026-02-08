document.addEventListener('DOMContentLoaded', () => {
    console.log("BROWLY SYSTEM ONLINE");

    // Smooth Scroll for Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Maybe add a cool console effect
    const style = 'background: #000; color: #39FF14; font-size: 20px; padding: 10px; border: 1px solid #39FF14;';
    console.log("%c FIGHTGEAR READY ", style);
});
