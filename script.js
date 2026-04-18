/* ── MOBILE MENU ──────────────────────────────────────── */
function toggleMobileMenu() {
    const menu = document.getElementById('mobileMenu');
    const icon = document.getElementById('hamburgerIcon');
    const isOpen = !menu.classList.contains('hidden');
    menu.classList.toggle('hidden');
    icon.className = isOpen ? 'fas fa-bars' : 'fas fa-times';
}

/* ── TOAST ────────────────────────────────────────────── */
function showToast(msg) {
    const t = document.getElementById('toast');
    t.textContent = msg;
    t.style.opacity = '1';
    t.style.transform = 'translateY(0)';
    setTimeout(() => {
        t.style.opacity = '0';
        t.style.transform = 'translateY(16px)';
    }, 3000);
}

/* ── NEWSLETTER (Mailchimp demo) ───────────────────────── */
function submitNewsletter(e) {
    e.preventDefault();
    const form  = e.target;
    const email = form.querySelector('input[type="email"]').value;
    const btn   = document.getElementById('newsletterBtn');
    const orig  = btn.textContent;

    // Basic email check
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showToast('Please enter a valid email address.');
        return;
    }

    // Step 1 — Loading state
    btn.textContent = 'Subscribing…';
    btn.disabled = true;
    btn.style.opacity = '0.75';

    // Step 2 — Simulate Mailchimp API call (~1.5s)
    setTimeout(() => {
        // Step 3 — Success state (Mailchimp-style)
        btn.textContent = '✓ Subscribed!';
        btn.style.opacity = '1';
        btn.style.background = '#16a34a';
        btn.style.borderColor = '#16a34a';

        // Show inline confirmation banner
        const banner = document.createElement('p');
        banner.id = 'mc-success';
        banner.style.cssText = 'margin-top:0.8rem;font-size:0.82rem;color:#16a34a;text-align:center;';
        banner.innerHTML = '&#10003; Almost finished! Check your inbox and click the confirmation link.';
        if (!document.getElementById('mc-success')) {
            form.insertAdjacentElement('afterend', banner);
        }

        showToast('Welcome aboard! Check your email to confirm.');

        // Reset after 4s
        setTimeout(() => {
            btn.textContent = orig;
            btn.disabled = false;
            btn.style.background = '';
            btn.style.borderColor = '';
            const b = document.getElementById('mc-success');
            if (b) b.remove();
            form.reset();
        }, 4000);
    }, 1500);
}

/* ── TESTIMONIAL CAROUSEL ─────────────────────────────── */
let currentSlide = 0;
const testimonialCSS = `
.testimonial-slide { display:none; animation:fadeSlide 0.5s ease; }
.testimonial-slide.active-slide { display:block; }
@keyframes fadeSlide { from{opacity:0;transform:translateY(12px)} to{opacity:1;transform:translateY(0)} }
`;
const styleEl = document.createElement('style');
styleEl.textContent = testimonialCSS;
document.head.appendChild(styleEl);

function goToTestimonial(n) {
    const slides = document.querySelectorAll('.testimonial-slide');
    const dots = document.querySelectorAll('.dot');
    slides[currentSlide].classList.remove('active-slide');
    dots[currentSlide].classList.remove('bg-accent', 'w-3', 'h-3');
    dots[currentSlide].classList.add('bg-gray-600', 'w-2', 'h-2');
    currentSlide = n;
    slides[currentSlide].classList.add('active-slide');
    dots[currentSlide].classList.add('bg-accent', 'w-3', 'h-3');
    dots[currentSlide].classList.remove('bg-gray-600', 'w-2', 'h-2');
}
function nextTestimonial() {
    const slides = document.querySelectorAll('.testimonial-slide');
    goToTestimonial((currentSlide + 1) % slides.length);
}
function prevTestimonial() {
    const slides = document.querySelectorAll('.testimonial-slide');
    goToTestimonial((currentSlide - 1 + slides.length) % slides.length);
}
// Auto-advance every 5 seconds
setInterval(nextTestimonial, 5000);

/* ── QUICK VIEW MODAL ─────────────────────────────────── */
function openQuickView(name, category, price, sizes, colors, img, desc) {
    const sizeList = sizes.split(',').map(s =>
        `<button onclick="selectPwSize(this)" class="pw-size-btn border border-gray-300 px-3 py-1.5 text-sm hover:border-accent hover:text-accent transition-colors">${s.trim()}</button>`
    ).join('');
    const colorList = colors.split(',').map(c =>
        `<button onclick="selectPwColor(this)" class="pw-color-btn border border-gray-200 px-3 py-1.5 text-sm hover:border-accent hover:text-accent transition-colors">${c.trim()}</button>`
    ).join('');

    document.getElementById('qvContent').innerHTML = `
        <div class="grid grid-cols-1 md:grid-cols-2">
            <div class="aspect-[3/4] bg-neutral overflow-hidden">
                <img src="${img}" alt="${name}" class="w-full h-full object-cover">
            </div>
            <div class="p-8 flex flex-col">
                <div class="flex justify-between items-start mb-4">
                    <div>
                        <p class="text-xs font-bold tracking-widest text-accent uppercase mb-1">${category}</p>
                        <h2 class="text-2xl font-bold text-primary">${name}</h2>
                    </div>
                    <button onclick="closeQuickView()" class="text-gray-400 hover:text-primary transition-colors text-xl leading-none">✕</button>
                </div>
                <p class="text-2xl font-bold text-accent mb-4">${price}</p>
                <p class="text-gray-600 text-sm leading-relaxed mb-6">${desc}</p>
                <div class="mb-4">
                    <p class="text-xs font-bold tracking-widest text-primary mb-2">SELECT SIZE</p>
                    <div class="flex flex-wrap gap-2">${sizeList}</div>
                </div>
                <div class="mb-6">
                    <p class="text-xs font-bold tracking-widest text-primary mb-2">SELECT COLOUR</p>
                    <div class="flex flex-wrap gap-2">${colorList}</div>
                </div>
                <button onclick="addToCartPw('${name}','${price}'); closeQuickView();" class="w-full bg-primary text-white py-4 font-bold hover:bg-accent transition-all tracking-wider">
                    ADD TO CART
                </button>
            </div>
        </div>
    `;
    document.getElementById('qvModal').classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}
function closeQuickView() {
    document.getElementById('qvModal').classList.add('hidden');
    document.body.style.overflow = '';
}
function selectPwSize(btn) {
    document.querySelectorAll('.pw-size-btn').forEach(b => { b.classList.remove('bg-primary','text-white','border-primary'); b.classList.add('border-gray-300'); });
    btn.classList.add('bg-primary','text-white','border-primary');
    btn.classList.remove('border-gray-300');
}
function selectPwColor(btn) {
    document.querySelectorAll('.pw-color-btn').forEach(b => { b.classList.remove('bg-primary','text-white','border-primary'); b.classList.add('border-gray-200'); });
    btn.classList.add('bg-primary','text-white','border-primary');
    btn.classList.remove('border-gray-200');
}
function addToCartPw(name, price) {
    showToast(`${name} (${price}) added to cart`);
}
document.getElementById('qvModal').addEventListener('click', function(e) {
    if (e.target === this) closeQuickView();
});

// Reveal Animations (IntersectionObserver = smoother than scroll handlers)
(function setupReveal() {
    const revealEls = document.querySelectorAll('.reveal');
    if (!revealEls.length) return;

    // Fallback for older browsers
    if (!('IntersectionObserver' in window)) {
        const onScroll = () => {
            const windowHeight = window.innerHeight;
            const elementVisible = 150;

            revealEls.forEach(el => {
                if (el.classList.contains('active')) return;
                const elementTop = el.getBoundingClientRect().top;
                if (elementTop < windowHeight - elementVisible) el.classList.add('active');
            });

            // If everything is visible we can stop listening
            const stillInactive = Array.from(revealEls).some(el => !el.classList.contains('active'));
            if (!stillInactive) window.removeEventListener('scroll', onScroll);
        };

        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();
        return;
    }

    const observer = new IntersectionObserver(
        (entries, obs) => {
            for (const entry of entries) {
                if (!entry.isIntersecting) continue;
                entry.target.classList.add('active');
                obs.unobserve(entry.target);
            }
        },
        { threshold: 0.15, rootMargin: '0px 0px -10% 0px' }
    );

    revealEls.forEach(el => observer.observe(el));
})();

// FAQ Accordion Toggle (accessible, no inline onclick)
(function setupAccordion() {
    const items = document.querySelectorAll('.accordion-item');
    if (!items.length) return;

    items.forEach((item, index) => {
        const btn = item.querySelector('button');
        const content = item.querySelector('.accordion-content');
        const icon = btn ? btn.querySelector('i') : null;

        if (!btn || !content) return;

        const contentId = `accordion-content-${index}`;
        content.id = contentId;

        const setIconExpanded = (expanded) => {
            if (!icon) return;
            if (expanded) {
                icon.classList.remove('fa-plus');
                icon.classList.add('fa-minus');
            } else {
                icon.classList.remove('fa-minus');
                icon.classList.add('fa-plus');
            }
        };

        const isInitiallyExpanded = item.classList.contains('active');
        btn.setAttribute('aria-controls', contentId);
        btn.setAttribute('aria-expanded', isInitiallyExpanded ? 'true' : 'false');
        setIconExpanded(isInitiallyExpanded);

        btn.addEventListener('click', () => {
            const wasExpanded = item.classList.contains('active');

            // One-open-at-a-time behavior
            items.forEach(other => {
                if (other === item) return;
                other.classList.remove('active');

                const otherBtn = other.querySelector('button');
                if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');

                const otherIcon = otherBtn ? otherBtn.querySelector('i') : null;
                if (otherIcon) {
                    otherIcon.classList.remove('fa-minus');
                    otherIcon.classList.add('fa-plus');
                }
            });

            item.classList.toggle('active');
            const nowExpanded = !wasExpanded; // toggle result
            btn.setAttribute('aria-expanded', nowExpanded ? 'true' : 'false');
            setIconExpanded(nowExpanded);
        });
    });
})();
