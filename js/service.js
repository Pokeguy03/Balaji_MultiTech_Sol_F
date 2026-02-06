document.addEventListener('DOMContentLoaded', function () {
    const serviceBars = document.querySelectorAll('.service-bar');

    serviceBars.forEach(bar => {
        bar.addEventListener('click', function (e) {
            e.preventDefault(); // Prevent default if it's an anchor

            // Toggle active class on the clicked bar
            const isActive = this.classList.contains('active');

            // Close all other details
            document.querySelectorAll('.service-bar').forEach(b => {
                b.classList.remove('active');
            });
            document.querySelectorAll('.service-details').forEach(d => {
                d.classList.remove('active');
            });

            // If it wasn't active before, open it
            if (!isActive) {
                this.classList.add('active');
                // Find the next sibling which should be service-details
                const details = this.nextElementSibling;
                if (details && details.classList.contains('service-details')) {
                    details.classList.add('active');
                }
            }
        });
    });

    // Optional: Open the first service by default? 
    // const firstBar = document.querySelector('.service-bar');
    // if(firstBar) firstBar.click();
});
