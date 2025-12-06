document.addEventListener('DOMContentLoaded', function () {
    const form = document.getElementById('skyeyeForm');
    const successMessage = document.getElementById('successMessage');

    if (form) {
        form.addEventListener('submit', function (e) {
            e.preventDefault();

            // In a real application, here you would collect the data
            // and send it to a backend server.

            // Simulate processing delay
            const submitBtn = form.querySelector('.submit-btn');
            const originalText = submitBtn.innerHTML;

            submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> جاري الإرسال...';
            submitBtn.disabled = true;
            submitBtn.style.opacity = '0.7';

            setTimeout(function () {
                // Hide form, show success message
                form.style.display = 'none';
                successMessage.classList.remove('hidden');

                // Scroll to success message
                successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }, 1000);
        });
    }

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
});
