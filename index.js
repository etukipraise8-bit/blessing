 const form = document.getElementById('appointmentForm');
    const msg = document.getElementById('confirmationMsg');

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const name = document.getElementById('name').value;
      const service = document.getElementById('service').value;
      const date = document.getElementById('date').value;

      msg.style.display = 'block';
      msg.textContent = `Thank you, ${name}! Your request for ${service} on ${date} has been received. We will message you shortly to confirm.`;
      form.reset();
    });