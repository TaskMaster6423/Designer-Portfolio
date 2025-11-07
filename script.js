// Function for smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        if (!this.classList.contains('cta-button')) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);

            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        }
    });
});

// ------------------- MODAL/LIGHTBOX FUNCTIONALITY -------------------

const modal = document.getElementById('lightbox-modal');
const modalContent = modal.querySelector('.modal-content');
const closeBtn = modal.querySelector('.close-button');
const portfolioItems = document.querySelectorAll('.portfolio-item');

portfolioItems.forEach(item => {
    item.addEventListener('click', () => {
        const type = item.getAttribute('data-type');
        const source = item.getAttribute('data-source');
        
        // 1. Clear previous content
        modalContent.innerHTML = ''; 

        // 2. Insert new content based on type
        if (type === 'photo') {
            const img = document.createElement('img');
            img.src = source;
            img.alt = 'Portfolio Image';
            img.classList.add('modal-media');
            modalContent.appendChild(img);
        } else if (type === 'video') {
            const iframe = document.createElement('iframe');
            iframe.src = source;
            iframe.allow = 'autoplay; fullscreen';
            iframe.allowFullscreen = true;
            iframe.frameBorder = '0';
            iframe.classList.add('modal-media');
            modalContent.appendChild(iframe);
        }

        // 3. Display the modal
        modal.style.display = 'flex';
        // Add a class to body to prevent scrolling when modal is open
        document.body.classList.add('modal-open');
    });
});

// 4. Close the modal when the close button is clicked
closeBtn.addEventListener('click', () => {
    modal.style.display = 'none';
    // Remove the body class
    document.body.classList.remove('modal-open');
    // Stop video playback by clearing the content
    modalContent.innerHTML = '';
});

// 5. Close the modal when clicking outside of the content
window.addEventListener('click', (event) => {
    if (event.target === modal) {
        modal.style.display = 'none';
        document.body.classList.remove('modal-open');
        modalContent.innerHTML = '';
    }
});