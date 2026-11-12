// ==========================================
// Hero Typing Effect (Programmer, Developer, Team Player)
// ==========================================
const roleElement = document.getElementById('role-text');
const roles = ['Programmer', 'Web Developer', 'Software Engineer', 'Team Player', 'Problem Solver', 'Creative Thinker'];

let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeRoleEffect() {
  if (!roleElement) return;

  const currentWord = roles[roleIndex];

  if (isDeleting) {
    // Remove one character at a time
    roleElement.textContent = currentWord.substring(0, charIndex - 1);
    charIndex--;
  } else {
    // Add one character at a time
    roleElement.textContent = currentWord.substring(0, charIndex + 1);
    charIndex++;
  }

  // Control typing and deleting speeds
  let typingSpeed = isDeleting ? 60 : 110;

  if (!isDeleting && charIndex === currentWord.length) {
    // Pause at the end of a completed word
    typingSpeed = 1600;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    // Move to the next word once fully deleted
    isDeleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    typingSpeed = 400;
  }

  setTimeout(typeRoleEffect, typingSpeed);
}

// Start the typing effect
typeRoleEffect();

const menuToggle = document.getElementById('menu-toggle');
const closeMenu = document.getElementById('close-menu');
const navbar = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.navbar a');

let autoCloseTimer;

// Function to open the left menu and start the 5-second timer
function openNavbar() {
  navbar.classList.add('active');
  clearTimeout(autoCloseTimer);
  
  autoCloseTimer = setTimeout(() => {
    closeNavbar();
  }, 5000); // Hides automatically after 5 seconds (5000ms)
}

// Function to close the menu and clear the timer
function closeNavbar() {
  navbar.classList.remove('active');
  clearTimeout(autoCloseTimer);
}

// Open when clicking the 3-dots button
menuToggle.addEventListener('click', (e) => {
  e.stopPropagation(); // Prevents the document touch/click listener from immediately closing it
  if (navbar.classList.contains('active')) {
    closeNavbar();
  } else {
    openNavbar();
  }
});

// Close when clicking the 'X' button or any nav link
closeMenu.addEventListener('click', closeNavbar);
navLinks.forEach(link => link.addEventListener('click', closeNavbar));

// Hide when scrolling the page
window.addEventListener('scroll', () => {
  if (navbar.classList.contains('active')) {
    closeNavbar();
  }
}, { passive: true });

// Hide when touching or clicking anywhere outside the left navbar
document.addEventListener('touchstart', handleOutsideInteraction, { passive: true });
document.addEventListener('click', handleOutsideInteraction);

function handleOutsideInteraction(e) {
  if (
    navbar.classList.contains('active') &&
    !navbar.contains(e.target) &&
    !menuToggle.contains(e.target)
  ) {
    closeNavbar();
  }
}

/* =========================================================
   GRADUATION VIDEO AUDIO CONTROL
   ========================================================= */
const audioControl = document.getElementById("audioControl");
if (graduationVideo && audioControl) {
    audioControl.addEventListener("click", function () {
        /* Currently muted → turn audio ON */
        if (graduationVideo.muted) {
            graduationVideo.muted = false;
            audioControl.innerHTML =
                "<i class='bx bx-volume-full'></i>";
            audioControl.setAttribute(
                "aria-label",
                "Mute graduation video"
            );
        }

        /* Currently playing audio → MUTE */
        else {
            graduationVideo.muted = true;
            audioControl.innerHTML =
                "<i class='bx bx-volume-mute'></i>";
            audioControl.setAttribute(
                "aria-label",
                "Unmute graduation video"
            );
        }
    });
}

/* =========================================================
   CONTACT FORM - WEB3FORMS
   ========================================================= */
const contactForm =document.getElementById("contactForm");
const contactStatus =document.getElementById("contactStatus");
const contactSubmit =document.getElementById("contactSubmit");

if (contactForm) {
    contactForm.addEventListener(
        "submit",
        async function (event) {
            event.preventDefault();
            /* Prevent duplicate submissions */
            if (contactSubmit.disabled) {
                return;
            }

            /* Clear previous status */
            contactStatus.className ="contact-status";
            contactStatus.innerHTML = "";

            /* Start loading */
            contactSubmit.disabled = true;
            contactSubmit.classList.add("loading");

            /* Collect form data */
            const formData =
                new FormData(contactForm);
            try {
                const response =
                    await fetch(
                        "https://api.web3forms.com/submit",
                        {
                            method: "POST",
                            headers: {
                                "Accept":
                                    "application/json"
                            },
                            body: formData
                        });

                const result =
                    await response.json();

                /* =================================================
                   SUCCESS
                   ================================================= */

                if (response.ok) {
                    contactStatus.className ="contact-status success";
                    contactStatus.innerHTML = `
                        <i class='bx bx-check-circle'></i>
                        <span>
                            Your message has been sent successfully.
                            I'll get back to you soon.
                        </span>
                    `;

                    contactSubmit.classList.remove(
                        "loading"
                    );
                    contactSubmit.classList.add(
                        "success"
                    );
                    contactSubmit.innerHTML = `
                        <span>
                            Message Sent
                        </span>

                        <i class='bx bx-check-circle'></i>
                    `;

                    /* Clear form */
                    contactForm.reset();

                    /* Return button to normal */
                    setTimeout(function () {
                        contactSubmit.classList.remove(
                            "success"
                        );
                        contactSubmit.innerHTML = `
                            <span class="submit-text">
                                Send Message
                            </span>

                            <span class="submit-loading">
                                <i class='bx bx-loader-alt bx-spin'></i>
                                Sending...
                            </span>

                            <i class='bx bx-paper-plane send-icon'></i>
                        `;
                        contactSubmit.disabled = false;
                    }, 4000);

                    /* Hide status after 6 seconds */
                    setTimeout(function () {
                        contactStatus.className =
                            "contact-status";
                        contactStatus.innerHTML = "";
                    }, 6000);
                }

                /* =================================================
                   ERROR
                   ================================================= */
                else {
                    throw new Error(
                        result.message ||
                        "Unable to send your message."
                    );
                }}
            catch (error) {
                console.error(
                    "Contact form error:",
                    error
                );
                contactStatus.className =
                    "contact-status error";
                contactStatus.innerHTML = `
                    <i class='bx bx-error-circle'></i>
                    <span>
                        Sorry, your message could not be sent.
                        Please try again.
                    </span>
                `;

                contactSubmit.classList.remove(
                    "loading"
                );
                contactSubmit.disabled = false;
            }
        }
    );
}

