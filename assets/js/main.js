// NexTrade Prime - Main JS
document.addEventListener('DOMContentLoaded', () => {
  initMobileNav();
  initActiveLinks();
  initFormValidation();
  initAccordions();
  initChart();
  initTicker();
  initCalculator();
});

// Mobile Navigation
function initMobileNav() {
  const hamburger = document.querySelector('.hamburger');
  const navMobile = document.querySelector('.nav-mobile');
  
  if (!hamburger) return;
  
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMobile.classList.toggle('active');
  });
  
  // Close on link click
  if (navMobile) {
    navMobile.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMobile.classList.remove('active');
      });
    });
  }
}

// Active link highlighting
function initActiveLinks() {
  const path = window.location.pathname;
  document.querySelectorAll('nav a, .nav-mobile a').forEach(link => {
    if (link.getAttribute('href') === path) {
      link.classList.add('active');
    }
  });
}

// Form Validation
function initFormValidation() {
  const forms = document.querySelectorAll('form');
  forms.forEach(form => {
    form.addEventListener('submit', (e) => {
      if (!validateForm(form)) {
        e.preventDefault();
      }
    });
  });
}

function validateForm(form) {
  let valid = true;
  const inputs = form.querySelectorAll('input[required], textarea[required], select[required]');
  
  inputs.forEach(input => {
    if (!input.value.trim()) {
      input.classList.add('error');
      valid = false;
    } else {
      input.classList.remove('error');
    }
    
    if (input.type === 'email' && !isValidEmail(input.value)) {
      input.classList.add('error');
      valid = false;
    }
  });
  
  return valid;
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Accordions
function initAccordions() {
  const accordions = document.querySelectorAll('.accordion-header');
  accordions.forEach(header => {
    header.addEventListener('click', () => {
      const content = header.nextElementSibling;
      const isOpen = content.classList.contains('open');
      
      // Close all
      document.querySelectorAll('.accordion-content.open').forEach(el => {
        el.classList.remove('open');
        el.previousElementSibling.classList.remove('active');
      });
      
      // Open clicked
      if (!isOpen) {
        content.classList.add('open');
        header.classList.add('active');
      }
    });
  });
}

// Live Chart (placeholder - integrate TradingView)
function initChart() {
  const chartContainer = document.querySelector('[data-chart]');
  if (!chartContainer) return;
  console.log('Chart widget ready');
}

// Price Ticker
function initTicker() {
  const ticker = document.querySelector('[data-ticker]');
  if (!ticker) return;
  
  const prices = [
    { symbol: 'XAUUSD', price: 2043.50, change: +12.30, pct: 0.61 },
    { symbol: 'EURUSD', price: 1.0945, change: -0.0015, pct: -0.14 },
    { symbol: 'GBPUSD', price: 1.2730, change: +0.0045, pct: 0.35 },
  ];
  
  let current = 0;
  const updateTicker = () => {
    const price = prices[current];
    const changeClass = price.change > 0 ? 'positive' : 'negative';
    ticker.innerHTML = `<div class="ticker-item"><span>${price.symbol}</span> <span>${price.price.toFixed(5)}</span> <span class="${changeClass}">${price.change > 0 ? '+' : ''}${price.change.toFixed(4)}</span></div>`;
    current = (current + 1) % prices.length;
  };
  
  updateTicker();
  setInterval(updateTicker, 4000);
}

// Account Calculator
function initCalculator() {
  const calculator = document.querySelector('[data-calculator]');
  if (!calculator) return;
  
  const inputs = calculator.querySelectorAll('input');
  const result = calculator.querySelector('[data-result]');
  
  if (!result || inputs.length < 3) return;
  
  const calculate = () => {
    const deposit = parseFloat(inputs[0]?.value) || 0;
    const leverage = parseInt(inputs[1]?.value) || 1;
    const spread = parseFloat(inputs[2]?.value) || 0.5;
    
    const tradingPower = deposit * leverage;
    const perPip = tradingPower / 100;
    const costPerTrade = perPip * spread;
    
    result.innerHTML = `<strong>Trading Power: $${tradingPower.toFixed(2)}</strong> | <strong>Cost: $${costPerTrade.toFixed(2)}</strong>`;
  };
  
  inputs.forEach(input => {
    input.addEventListener('input', calculate);
  });
  
  calculate();
}

// Smooth scroll anchors
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// Intersection Observer for lazy animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('slide-up');
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

document.querySelectorAll('.feature-card, .pricing-card').forEach(el => {
  observer.observe(el);
});

// Utilities
window.formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount);
};

window.formatNumber = (num) => num.toLocaleString();

console.log('NexTrade Prime App Ready');
