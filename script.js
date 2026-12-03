const menuIcon = document.querySelector('#menu-icon');
const navLinks = document.querySelector('.nav-buttons');
const themeSwitch= document.getElementById('theme-switch')
// Open and close menu using the menu icon
menuIcon.onclick = () => {
    navLinks.classList.toggle('active');
};

// Close menu after clicking a navigation link
navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

const enableDarkmode=()=>{
    document.body.classList.add('darkmode')
    localStorage.setItem('darkmode','active')
}

const disableDarkmode=()=>{
    document.body.classList.remove('darkmode')
    localStorage.setItem('darkmode',null)
}

if (localStorage.getItem('darkmode') === 'active') {
    enableDarkmode();
} else {
    disableDarkmode();
}
themeSwitch.addEventListener('click',()=>{
    if (document.body.classList.contains('darkmode')) {
        disableDarkmode();
    } else {
        enableDarkmode();
    }
})


// CONTACT FORM FUNCTIONALITY

const contactForm = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');

contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const sendButton = contactForm.querySelector('.send-btn');
    const buttonText = sendButton.querySelector('span');

    // Show loading state
    sendButton.disabled = true;
    buttonText.textContent = 'Sending...';
    formStatus.textContent = '';

    try {
        const response = await fetch(contactForm.action, {
            method: 'POST',
            body: new FormData(contactForm),
            headers: {
                'Accept': 'application/json'
            }
        });

        if (response.ok) {
            formStatus.textContent = 'Message sent successfully! Thank you for contacting me.';
            formStatus.style.color = 'green';

            contactForm.reset();
        } else {
            formStatus.textContent = 'Something went wrong. Please try again.';
            formStatus.style.color = 'red';
        }

    } catch (error) {
        formStatus.textContent = 'Network error. Please check your connection.';
        formStatus.style.color = 'red';
    }

    // Restore button
    sendButton.disabled = false;
    buttonText.textContent = 'Send Message';
});
