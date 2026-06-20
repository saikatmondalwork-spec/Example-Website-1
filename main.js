document.addEventListener('DOMContentLoaded', () => {
  // Filter tabs active state toggle
  const filterPills = document.querySelectorAll('.filter-pill');
  filterPills.forEach(pill => {
    pill.addEventListener('click', () => {
      // Remove active class from all pills
      filterPills.forEach(p => p.classList.remove('active'));
      // Add active class to clicked pill
      pill.classList.add('active');
    });
  });

  // Carousel navigation
  const carousels = document.querySelectorAll('.carousel-wrapper');
  
  carousels.forEach(carousel => {
    const track = carousel.querySelector('.carousel-track');
    const leftBtn = carousel.querySelector('.carousel-btn.left');
    const rightBtn = carousel.querySelector('.carousel-btn.right');
    
    // Function to calculate scroll amount (roughly width of one card + gap)
    const getScrollAmount = () => {
      const card = track.querySelector('.listing-card');
      if (card) {
        return card.offsetWidth + 12; // card width + gap
      }
      return 300;
    };

    leftBtn.addEventListener('click', () => {
      track.scrollBy({
        left: -getScrollAmount(),
        behavior: 'smooth'
      });
    });

    rightBtn.addEventListener('click', () => {
      track.scrollBy({
        left: getScrollAmount(),
        behavior: 'smooth'
      });
    });

    // Update button visibility based on scroll position
    const updateButtons = () => {
      if (track.scrollLeft <= 0) {
        leftBtn.style.opacity = '0';
        leftBtn.style.pointerEvents = 'none';
      } else {
        leftBtn.style.opacity = '';
        leftBtn.style.pointerEvents = '';
      }

      if (track.scrollLeft >= track.scrollWidth - track.clientWidth - 5) {
        rightBtn.style.opacity = '0';
        rightBtn.style.pointerEvents = 'none';
      } else {
        rightBtn.style.opacity = '';
        rightBtn.style.pointerEvents = '';
      }
    };

    track.addEventListener('scroll', updateButtons);
    // Initialize button state
    updateButtons();
  });

  // Nav link active state
  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      navLinks.forEach(l => l.classList.remove('active'));
      link.classList.add('active');
    });
  });
  
  // Heart/Favorite toggle
  const favoriteBtns = document.querySelectorAll('.card-favorite-btn');
  favoriteBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const svg = btn.querySelector('svg');
      if (svg.style.fill === 'var(--color-rausch-coral)') {
        svg.style.fill = 'rgba(0,0,0,0.2)';
        svg.style.stroke = 'white';
      } else {
        svg.style.fill = 'var(--color-rausch-coral)';
        svg.style.stroke = 'var(--color-rausch-coral)';
      }
    });
  });
});
