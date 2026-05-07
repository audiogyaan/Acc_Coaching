// ===== HERO STATS COUNTER ANIMATION =====

const counters = document.querySelectorAll('.stat-num');

const startCounter = () => {
  counters.forEach(counter => {
    const target = +counter.getAttribute('data-target');
    let count = 0;

    const speed = target / 100;

    const updateCounter = () => {
      count += speed;

      if (count < target) {
        counter.innerText = Math.floor(count);
        requestAnimationFrame(updateCounter);
      } else {
        counter.innerText = target;
      }
    };

    updateCounter();
  });
};

// Run when page loads
window.addEventListener('load', startCounter);
document.getElementById("contactForm").addEventListener("submit", function(e){

    e.preventDefault();

    let name = document.querySelector('input[type="text"]').value;
    let phone = document.querySelector('input[type="tel"]').value;
    let studentClass = document.querySelectorAll('select')[0].value;
    let subject = document.querySelectorAll('select')[1].value;
    let message = document.querySelector('textarea').value;

    let whatsappMessage =
`New Admission Inquiry

Student Name: ${name}
Phone: ${phone}
Class: ${studentClass}
Subject: ${subject}
Message: ${message}`;

    let whatsappURL =
`https://wa.me/916388996838?text=${encodeURIComponent(whatsappMessage)}`;

    window.open(whatsappURL, "_blank");

});