document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    if (!name || !email || !message) {
        document.getElementById('status').textContent = "Please fill out all fields!";
        document.getElementById('status').style.color = "red";
        return;
    }

    document.getElementById('status').textContent = `Thank you! Your message has been sent.`;
    document.getElementById('status').style.color = "green";
    
    this.reset();
});