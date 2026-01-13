console.log("Bags UI loaded");

// Carousel Functionality
let currentSlide = 0;
const slides = document.querySelectorAll('.carousel-slide');
const totalSlides = slides.length;
let autoPlayInterval;

function initCarousel() {
  const dotsContainer = document.getElementById('carouselDots');
  
  // Create dots
  for (let i = 0; i < totalSlides; i++) {
    const dot = document.createElement('div');
    dot.className = `carousel-dot ${i === 0 ? 'active' : ''}`;
    dot.addEventListener('click', () => goToSlide(i));
    dotsContainer.appendChild(dot);
  }
  
  // Previous button
  document.getElementById('prevBtn').addEventListener('click', () => {
    goToSlide(currentSlide - 1);
    resetAutoPlay();
  });
  
  // Next button
  document.getElementById('nextBtn').addEventListener('click', () => {
    goToSlide(currentSlide + 1);
    resetAutoPlay();
  });
  
  // Start autoplay
  startAutoPlay();
}

function goToSlide(index) {
  if (index < 0) index = totalSlides - 1;
  if (index >= totalSlides) index = 0;
  
  currentSlide = index;
  const track = document.getElementById('carouselTrack');
  track.style.transform = `translateX(-${currentSlide * 100}%)`;
  
  // Update dots
  document.querySelectorAll('.carousel-dot').forEach((dot, i) => {
    dot.classList.toggle('active', i === currentSlide);
  });
}

function startAutoPlay() {
  autoPlayInterval = setInterval(() => {
    goToSlide(currentSlide + 1);
  }, 5000);
}

function resetAutoPlay() {
  clearInterval(autoPlayInterval);
  startAutoPlay();
}

// Table Sorting Functionality
let currentSort = { column: null, direction: null };

function initSorting() {
  document.querySelectorAll('.sortable').forEach(header => {
    header.addEventListener('click', () => {
      const sortType = header.dataset.sort;
      sortTable(sortType);
    });
  });
}

function sortTable(column) {
  const table = document.getElementById('missionsTable');
  const rows = Array.from(table.querySelectorAll('.row:not(.head)'));
  
  // Determine sort direction
  let direction = 'desc';
  if (currentSort.column === column && currentSort.direction === 'desc') {
    direction = 'asc';
  }
  
  // Sort rows
  rows.sort((a, b) => {
    const aValue = parseFloat(a.dataset[column]);
    const bValue = parseFloat(b.dataset[column]);
    
    if (direction === 'desc') {
      return bValue - aValue;
    } else {
      return aValue - bValue;
    }
  });
  
  // Update DOM
  rows.forEach(row => table.appendChild(row));
  
  // Update sort indicators
  document.querySelectorAll('.sortable').forEach(header => {
    header.classList.remove('sorted-asc', 'sorted-desc');
    if (header.dataset.sort === column) {
      header.classList.add(`sorted-${direction}`);
    }
  });
  
  currentSort = { column, direction };
  
  // Animate rows
  animateRows();
}

// Category Filtering
function initCategoryFilters() {
  document.querySelectorAll('.category-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const category = btn.dataset.category;
      filterByCategory(category);
      
      // Update active state
      document.querySelectorAll('.category-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });
}

function filterByCategory(category) {
  const rows = document.querySelectorAll('.row:not(.head)');
  
  rows.forEach(row => {
    if (category === 'all' || row.dataset.category === category) {
      row.style.display = 'grid';
    } else {
      row.style.display = 'none';
    }
  });
  
  animateRows();
}

// Animation helper
function animateRows() {
  const visibleRows = document.querySelectorAll('.row:not(.head):not([style*="display: none"])');
  
  visibleRows.forEach((row, index) => {
    row.style.opacity = '0';
    row.style.transform = 'translateY(20px)';
    
    setTimeout(() => {
      row.style.transition = 'all 0.5s ease';
      row.style.opacity = '1';
      row.style.transform = 'translateY(0)';
    }, 50 * index);
  });
}

// Initial load animations
document.addEventListener('DOMContentLoaded', () => {
  // Ticker hover pause functionality
  const tickerScroll = document.getElementById('tickerScroll');
  const topTicker = document.getElementById('topTicker');
  
  if (tickerScroll && topTicker) {
    topTicker.addEventListener('mouseenter', () => {
      tickerScroll.classList.add('paused');
    });
    
    topTicker.addEventListener('mouseleave', () => {
      tickerScroll.classList.remove('paused');
    });
  }
  
  // Initialize carousel
  initCarousel();
  
  // Initialize sorting
  initSorting();
  
  // Initialize category filters
  initCategoryFilters();
  
  // Initialize show rows
  if (document.querySelector('.show-rows-container')) {
    initShowRows();
  }
  
  // Initial row animation
  const rows = document.querySelectorAll('.row:not(.head)');
  
  rows.forEach((row, index) => {
    row.style.opacity = '0';
    row.style.transform = 'translateY(20px)';
    
    setTimeout(() => {
      row.style.transition = 'all 0.5s ease';
      row.style.opacity = '1';
      row.style.transform = 'translateY(0)';
    }, 100 * index);
  });
  
  // Add ripple effect to support buttons
  const buttons = document.querySelectorAll('.support-btn, .view-mission-btn, .primary, .secondary');
  
  buttons.forEach(button => {
    button.addEventListener('click', function(e) {
      const rect = this.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const ripple = document.createElement('span');
      ripple.style.position = 'absolute';
      ripple.style.left = x + 'px';
      ripple.style.top = y + 'px';
      ripple.style.width = '0px';
      ripple.style.height = '0px';
      ripple.style.borderRadius = '50%';
      ripple.style.background = 'rgba(255, 255, 255, 0.5)';
      ripple.style.transform = 'translate(-50%, -50%)';
      ripple.style.animation = 'ripple-animation 0.6s ease-out';
      ripple.style.pointerEvents = 'none';
      
      this.style.position = 'relative';
      this.style.overflow = 'hidden';
      this.appendChild(ripple);
      
      setTimeout(() => ripple.remove(), 600);
    });
  });
  
  // Animate hero mission card on load
  const heroMission = document.querySelector('.hero-mission');
  if (heroMission) {
    heroMission.style.opacity = '0';
    heroMission.style.transform = 'translateX(30px)';
    
    setTimeout(() => {
      heroMission.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
      heroMission.style.opacity = '1';
      heroMission.style.transform = 'translateX(0)';
    }, 300);
  }
  
  // Parallax effect for background stars (subtle)
  document.addEventListener('mousemove', (e) => {
    const stars1 = document.querySelector('.stars');
    const stars2 = document.querySelector('.stars2');
    
    if (stars1 && stars2) {
      const x = e.clientX / window.innerWidth;
      const y = e.clientY / window.innerHeight;
      
      stars1.style.transform = `translate(${x * 10}px, ${y * 10}px)`;
      stars2.style.transform = `translate(${x * -15}px, ${y * -15}px)`;
    }
  });
});

// Add ripple animation keyframes via style tag
const style = document.createElement('style');
style.textContent = `
  @keyframes ripple-animation {
    to {
      width: 200px;
      height: 200px;
      opacity: 0;
    }
  }
`;
document.head.appendChild(style);

// Show Rows Functionality
function initShowRows() {
  const showRowsBtns = document.querySelectorAll('.show-rows-btn[data-rows]');
  
  showRowsBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const rowsToShow = parseInt(btn.dataset.rows);
      
      // Update active state
      showRowsBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      // Show/hide rows
      const rows = document.querySelectorAll('.row:not(.head)');
      rows.forEach((row, index) => {
        if (index < rowsToShow) {
          row.style.display = 'grid';
        } else {
          row.style.display = 'none';
        }
      });
    });
  });
}

// Initialize show rows on page load
if (document.querySelector('.show-rows-container')) {
  initShowRows();
}
