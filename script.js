// Dropdown Toggle Function
function toggleDropdown() {
  const dropdown = document.getElementById('dropdown');
  if (dropdown) {
    dropdown.classList.toggle('hidden');
  }
}

// Close dropdown when clicking outside
document.addEventListener('click', (e) => {
  const dropdown = document.getElementById('dropdown');
  const dropdownContainer = document.getElementById('dropdown-container');
  
  if (dropdown && dropdownContainer) {
    if (!dropdownContainer.contains(e.target)) {
      dropdown.classList.add('hidden');
    }
  }
});

// Smooth scroll for anchor links
document.addEventListener('DOMContentLoaded', () => {
  // Add stagger animation delay to items
  const staggerItems = document.querySelectorAll('.stagger-item');
  staggerItems.forEach((item, index) => {
    item.style.animationDelay = `${index * 0.1}s`;
  });

  // Intersection Observer for fade-in animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('fade-in');
      }
    });
  }, observerOptions);

  // Observe all stagger items
  staggerItems.forEach(item => {
    observer.observe(item);
  });
});

// Function to handle responsive navigation
window.addEventListener('resize', () => {
  const dropdown = document.getElementById('dropdown');
  if (dropdown && window.innerWidth > 768) {
    dropdown.classList.add('hidden');
  }
});

// Add active state to navigation based on current page
window.addEventListener('DOMContentLoaded', () => {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('nav a');
  
  navLinks.forEach(link => {
    const linkPage = link.getAttribute('href');
    if (linkPage === currentPage) {
      link.classList.add('bg-blue-600');
      link.classList.remove('bg-blue-500');
    }
  });
});