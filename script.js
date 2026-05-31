// 1. Smooth Scroll Logic
function scrollToRooms() {
    const roomsSection = document.getElementById('rooms');
    roomsSection.scrollIntoView({ behavior: 'smooth' });
    
    setTimeout(() => {
        const reveals = document.querySelectorAll('.reveal');
        reveals.forEach(element => {
            element.classList.add('active');
        });
    }, 400);
}

// 2. Dynamic Scroll Highlight Navigation & Reveal Logic
const sections = document.querySelectorAll('.section-target');
const navItems = document.querySelectorAll('.nav-item');

window.addEventListener('scroll', () => {
    let currentSection = '';
    
    // Exact trigger algorithm to make sure 'Contact' highlights when user hits bottom
    if ((window.innerHeight + window.scrollY) >= document.documentElement.scrollHeight - 50) {
        currentSection = 'contact';
    } else {
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (window.scrollY >= (sectionTop - 160)) {
                currentSection = section.getAttribute('id');
            }
        });
    }

    // Update active navbar item class
    navItems.forEach(item => {
        item.classList.remove('active-link');
        if (item.getAttribute('href') === `#${currentSection}`) {
            item.classList.add('active-link');
        }
    });

    // Reveal Logic on Scroll
    const reveals = document.querySelectorAll('.reveal');
    reveals.forEach(element => {
        const windowHeight = window.innerHeight;
        const elementTop = element.getBoundingClientRect().top;
        const revealPoint = 100;

        if (elementTop < windowHeight - revealPoint) {
            element.classList.add('active');
        }
    });
});

// 3. Availability Check Toast Logic
const bookButtons = document.querySelectorAll('.book-btn');
const toast = document.getElementById('booking-toast');

bookButtons.forEach(button => {
    button.addEventListener('click', () => {
        toast.innerText = "Checking real-time availability... 🚀";
        toast.style.background = "#0f172a"; 
        toast.classList.add('show');
        
        setTimeout(() => {
            toast.innerText = "🎉 Hurrah! Beds are available for this month.";
            toast.style.background = "#10b981"; 
        }, 1500);

        setTimeout(() => {
            toast.classList.remove('show');
        }, 4500);
    });
});

// 4. WhatsApp Booking Redirection
function bookViaWhatsApp(roomName, roomType, price) {
    const phoneNumber = "911234567890"; // Put your phone number here
    const message = `Hello HostelVibe! 👋\n\nI am interested in booking a room:\n🏠 *Room:* ${roomName}\n🛏️ *Type:* ${roomType}\n💰 *Price:* ${price}/month\n\nPlease let me know the next steps for booking. Thank you!`;
    
    const encodedMessage = encodeURIComponent(message);
    const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
    
    window.open(whatsappURL, '_blank');
}