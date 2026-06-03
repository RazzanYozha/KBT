import './style.css'

document.addEventListener('DOMContentLoaded', () => {
  // Navigation elements
  const homeView = document.getElementById('home-view');
  const formView = document.getElementById('form-view');
  const orderBtn = document.getElementById('order-btn');
  const backBtn = document.getElementById('back-btn');

  // Form & Modal elements
  const form = document.getElementById('locker-form');
  const submitBtn = document.getElementById('submit-btn');
  const modal = document.getElementById('success-modal');
  const closeModalBtn = document.getElementById('close-modal');
  const waBtn = document.getElementById('wa-btn');
  const assignedLockerDisplay = document.getElementById('assigned-locker');
  const assignedPackageDisplay = document.getElementById('assigned-package');

  let currentRegistration = null;

  // View Navigation Logic
  orderBtn.addEventListener('click', () => {
    homeView.classList.remove('active');
    formView.classList.add('active');
    window.scrollTo(0, 0);
  });

  backBtn.addEventListener('click', () => {
    formView.classList.remove('active');
    homeView.classList.add('active');
    window.scrollTo(0, 0);
  });

  // Generate a random sporty locker number (e.g., A-12, B-45)
  const generateLockerNumber = () => {
    const blocks = ['A', 'B', 'C', 'D', 'E', 'F'];
    const randomBlock = blocks[Math.floor(Math.random() * blocks.length)];
    const randomNumber = Math.floor(Math.random() * 99) + 1;
    return `${randomBlock}-${randomNumber.toString().padStart(2, '0')}`;
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Change button state
    const originalBtnText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<span>Processing...</span>';
    submitBtn.disabled = true;

    // Get form data
    const formData = new FormData(form);
    currentRegistration = {
      name: formData.get('name'),
      email: formData.get('email'),
      phone: formData.get('phone'),
      event: formData.get('event'),
      bib: formData.get('bib'),
      package: formData.get('package'),
      lockerNumber: generateLockerNumber()
    };

    // Simulate API call delay
    setTimeout(() => {
      // Update modal
      assignedLockerDisplay.textContent = currentRegistration.lockerNumber;
      assignedPackageDisplay.textContent = currentRegistration.package + " PACKAGE";
      
      // Show modal
      modal.classList.remove('hidden');
      
      // Reset form and button
      form.reset();
      submitBtn.innerHTML = originalBtnText;
      submitBtn.disabled = false;
    }, 800);
  });

  closeModalBtn.addEventListener('click', () => {
    modal.classList.add('hidden');
    currentRegistration = null;
    
    // Optionally go back to home after successful registration
    // formView.classList.remove('active');
    // homeView.classList.add('active');
    // window.scrollTo(0, 0);
  });

  // Handle WhatsApp Link
  waBtn.addEventListener('click', () => {
    if (!currentRegistration) return;
    
    // Format the phone number (assuming Indonesian number starting with 0, change to 62)
    let formattedPhone = currentRegistration.phone.trim();
    if (formattedPhone.startsWith('0')) {
      formattedPhone = '62' + formattedPhone.substring(1);
    } else if (formattedPhone.startsWith('+')) {
      formattedPhone = formattedPhone.substring(1);
    }

    const message = `Halo ${currentRegistration.name}! 🏃‍♂️💨\n\nTerima kasih telah mendaftar Smartsport Locker untuk event *${currentRegistration.event}*.\n\nDetail Pendaftaran:\n- Nomor Peserta: ${currentRegistration.bib}\n- Paket: ${currentRegistration.package}\n\n🔐 *NOMOR LOKER ANDA: ${currentRegistration.lockerNumber}*\n\nSimpan pesan ini sebagai bukti. Selamat berlari!`;
    
    const encodedMessage = encodeURIComponent(message);
    const waUrl = `https://wa.me/${formattedPhone}?text=${encodedMessage}`;
    
    window.open(waUrl, '_blank');
  });
});
