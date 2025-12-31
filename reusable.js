fetch('reusable.html')
            .then(response => response.text())
            .then(data => {
            document.getElementById('reusable-placeholder').innerHTML = data;
            const currentPage = window.location.pathname.split("/").pop();
            const navLinks = document.querySelectorAll('nav ul li a');

            navLinks.forEach(link => {
             if (link.getAttribute('href') === currentPage) {
                link.classList.add('active');
            }
        });
    })
    .catch(error => console.error('Error loading reusable:', error));