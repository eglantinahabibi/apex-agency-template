window.addEventListener('DOMContentLoaded', () => {
    const introCover = document.getElementById('intro-cover');
    const laptopWrapper = document.getElementById('laptop-wrapper');
    const welcomeScreen = document.querySelector('.welcome-screen');
    const typedTextElement = document.getElementById("typed-text");

    let zoomProgress = 1; // Fillimi i zmadhimit (scale 1)
    let isIntroFinished = false;

    const textToType = "We Build Digital Experiences That Drive Growth.";
    let charIndex = 0;

    function typeEffect() {
        if (typedTextElement && charIndex < textToType.length) {
            typedTextElement.textContent += textToType.charAt(charIndex);
            charIndex++;
            setTimeout(typeEffect, 45);
        }
    }

    // Parandalojmë zbritjen e faqes poshtë gjatë intro-s
    window.scrollTo(0, 0);

    function handleScrollZoom(deltaY) {
        if (isIntroFinished) return;

        // Rrisim ose zvogëlojmë zmadhimin në bazë të lëvizjes së mausit
        if (deltaY > 0) {
            zoomProgress += 0.25; // Shpejtësia e zmadhimit (mund ta ulësh për ta bërë akoma më të ngadaltë)
        } else if (deltaY < 0 && zoomProgress > 1) {
            zoomProgress -= 0.25;
        }

        // Zmadhojmë laptopin
        laptopWrapper.style.transform = `scale(${zoomProgress})`;

        // Zbehim tekstin "WELCOME" gradualisht gjatë zmadhimit
        if (zoomProgress > 1.5 && welcomeScreen) {
            welcomeScreen.style.opacity = Math.max(0, 1 - (zoomProgress - 1.5) / 2);
        } else if (welcomeScreen) {
            welcomeScreen.style.opacity = '1';
        }

        // Kur laptopi zmadhohet plotësisht (scale >= 6.5)
        if (zoomProgress >= 6.5) {
            isIntroFinished = true;
            
            // Fshehim koverin me tranzicion të ëmbël
            introCover.style.opacity = '0';
            introCover.style.pointerEvents = 'none';

            setTimeout(() => {
                introCover.style.display = 'none';
                // Detyrojmë të jemi te kreu i faqes (Menuja)
                window.scrollTo(0, 0);
                // Nisim shkrimin e tekstit
                typeEffect();
            }, 400);
        }
    }

    // Rregullimi i lëvizjes me Maus (Desktop)
    window.addEventListener('wheel', (e) => {
        if (!isIntroFinished) {
            e.preventDefault(); // Ngrin scroll-in e trupit të faqes
            handleScrollZoom(e.deltaY);
        }
    }, { passive: false });

    // Rregullimi i lëvizjes me Touch (Celular)
    let touchStartY = 0;
    window.addEventListener('touchstart', (e) => {
        touchStartY = e.touches[0].clientY;
    });

    window.addEventListener('touchmove', (e) => {
        if (!isIntroFinished) {
            let touchEndY = e.touches[0].clientY;
            let deltaY = touchStartY - touchEndY;
            
            if (Math.abs(deltaY) > 5) {
                e.preventDefault();
                handleScrollZoom(deltaY);
                touchStartY = touchEndY;
            }
        }
    }, { passive: false });
});
// =========================================
// INTERACTIVE CARD STACK CYCLING
// =========================================
// =========================================
// DYNAMIC 5-CARD STACK CYCLING
// =========================================
// =========================================
// CARD STACK CYCLING WITH PAGINATION DOTS
// =========================================
document.addEventListener('DOMContentLoaded', () => {
    const cardStack = document.getElementById('cardStack');
    const pageDots = document.querySelectorAll('.page-dot');
    if (!cardStack) return;

    let isAnimating = false;
    let currentIndex = 0;

    cardStack.addEventListener('click', () => {
        if (isAnimating) return;
        isAnimating = true;

        const cards = Array.from(cardStack.querySelectorAll('.code-card'));
        const topCard = cards[0];

        topCard.classList.add('swiping');

        setTimeout(() => {
            cards.forEach(card => {
                card.classList.remove('card-top', 'card-mid', 'card-back', 'card-hidden', 'swiping');
            });

            cardStack.appendChild(topCard);

            const updatedCards = Array.from(cardStack.querySelectorAll('.code-card'));

            updatedCards[0].classList.add('card-top');
            updatedCards[1].classList.add('card-mid');
            updatedCards[2].classList.add('card-back');

            for (let i = 3; i < updatedCards.length; i++) {
                updatedCards[i].classList.add('card-hidden');
            }

            // Përditësojmë indikatorin e aktivizuar (dots)
            currentIndex = (currentIndex + 1) % pageDots.length;
            pageDots.forEach((dot, index) => {
                if (index === currentIndex) {
                    dot.classList.add('active');
                } else {
                    dot.classList.remove('active');
                }
            });

            isAnimating = false;
        }, 400);
    });
});
// =========================================
// MISSION CARD INTERACTIVE TILT EFFECT
// =========================================
document.addEventListener('DOMContentLoaded', () => {
    const missionCards = document.querySelectorAll('.mission-card');

    missionCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = ((y - centerY) / centerY) * -7;
            const rotateY = ((x - centerX) / centerX) * 7;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
        });
    });
});
// =========================================
// INTERACTIVE PORTFOLIO FILTER & INFO DISPLAY
// =========================================
document.addEventListener('DOMContentLoaded', () => {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const workCards = document.querySelectorAll('.work-card');
    const filterNotice = document.getElementById('filter-notice');

    // Mesazhet për çdo kategori
    const categoryMessages = {
        'all': 'Showing all available template demos and pre-built layouts.',
        'business': 'Showing 2 Templates optimized for Corporate, SaaS, and Modern Agencies.',
        'food': 'Showing 1 Template built specifically for Restaurants, Cafes, and Digital Menus.',
        'creative': 'Showing 1 Template tailored for Graphic Designers, Freelancers, and Portfolios.'
    };

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Hiq 'active' nga të gjithë butonat dhe shtoje te ky që u klikua
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            // Përditëso tekstin e mesazhit
            if (filterNotice) {
                filterNotice.style.opacity = '0';
                setTimeout(() => {
                    filterNotice.textContent = categoryMessages[filterValue] || 'Showing filtered templates.';
                    filterNotice.style.opacity = '1';
                }, 200);
            }

            // Filtrimi i kartave me animacion
            workCards.forEach(card => {
                const category = card.getAttribute('data-category');

                if (filterValue === 'all' || filterValue === category) {
                    card.style.display = 'flex';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1)';
                    }, 50);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.92)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
});
// =========================================
// DEMO LIVE PREVIEW MODAL LOGIC
// =========================================
document.addEventListener('DOMContentLoaded', () => {
    const demoModal = document.getElementById('demoModal');
    const closeModalBtn = document.getElementById('closeModalBtn');
    const workLinks = document.querySelectorAll('.work-link');
    const modalDemoTitle = document.getElementById('modalDemoTitle');
    const modalUrlBar = document.getElementById('modalUrlBar');
    const deviceBtns = document.querySelectorAll('.device-btn');
    const previewScreen = document.getElementById('previewScreen');

    // Hapjen e Modal-it kur klikohet Explore Live Demo
    workLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const card = link.closest('.work-card');
            const title = card.querySelector('h3').textContent;
            
            modalDemoTitle.textContent = title;
            modalUrlBar.textContent = `https://apex-template.com/demos/${title.toLowerCase().replace(/[^a-z0-0]/g, '-')}`;

            demoModal.classList.add('active');
        });
    });

    // Mbyllja e Modal-it
    closeModalBtn.addEventListener('click', () => {
        demoModal.classList.remove('active');
    });

    demoModal.addEventListener('click', (e) => {
        if (e.target === demoModal) {
            demoModal.classList.remove('active');
        }
    });

    // Ndryshimi i pamjes sipas pajisjes (Desktop, Tablet, Mobile)
    deviceBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            deviceBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const device = btn.getAttribute('data-device');
            previewScreen.className = `demo-preview-screen ${device}-view`;
        });
    });
});
// =========================================
// PRICING TOGGLE LOGIC
// =========================================
document.addEventListener('DOMContentLoaded', () => {
    const pricingToggle = document.getElementById('pricingToggle');
    const prices = document.querySelectorAll('.price');
    const periods = document.querySelectorAll('.period');
    const monthlyLabel = document.getElementById('monthlyLabel');
    const yearlyLabel = document.getElementById('yearlyLabel');

    if (pricingToggle) {
        pricingToggle.addEventListener('change', () => {
            const isYearly = pricingToggle.checked;

            if (isYearly) {
                // Kur zgjidhet Yearly
                monthlyLabel.classList.remove('active');
                yearlyLabel.classList.add('active');

                prices.forEach(price => {
                    const yearlyPrice = price.getAttribute('data-yearly');
                    
                    // Animacion i lehtë i numrit kur ndryshon
                    price.style.opacity = '0';
                    setTimeout(() => {
                        price.textContent = yearlyPrice;
                        price.style.opacity = '1';
                    }, 150);
                });

                periods.forEach(p => p.textContent = '/mo (billed yearly)');
            } else {
                // Kur zgjidhet Monthly
                yearlyLabel.classList.remove('active');
                monthlyLabel.classList.add('active');

                prices.forEach(price => {
                    const monthlyPrice = price.getAttribute('data-monthly');
                    
                    price.style.opacity = '0';
                    setTimeout(() => {
                        price.textContent = monthlyPrice;
                        price.style.opacity = '1';
                    }, 150);
                });

                periods.forEach(p => p.textContent = '/month');
            }
        });
    }
});
// =========================================
// LIVE AUTOMATIC STATS (STARTING FROM 0)
// =========================================
document.addEventListener('DOMContentLoaded', () => {
    let votes = parseInt(localStorage.getItem('app_votes')) || 0;
    let scoreSum = parseFloat(localStorage.getItem('app_score_sum')) || 0;
    let inquiries = parseInt(localStorage.getItem('app_inquiries')) || 0;
    let messages = parseInt(localStorage.getItem('app_messages')) || 0;

    const stars = document.querySelectorAll('#starRating i');
    const submitBtn = document.getElementById('submitRatingBtn');
    const ratingMsg = document.getElementById('ratingMsg');
    const totalVotesEl = document.getElementById('totalVotes');
    const satisfactionPercentEl = document.getElementById('satisfactionPercent');
    const satisfactionBar = document.getElementById('satisfactionBar');
    const inquiryCountEl = document.getElementById('inquiryCount');
    const messagesCountEl = document.getElementById('messagesCount');

    let selectedRating = 0;

    function updateStatsUI() {
        if (totalVotesEl) totalVotesEl.textContent = votes;
        
        let avgPercent = votes > 0 ? ((scoreSum / (votes * 5)) * 100).toFixed(1) : '0.0';
        if (satisfactionPercentEl) satisfactionPercentEl.textContent = avgPercent + '%';
        if (satisfactionBar) satisfactionBar.style.width = avgPercent + '%';

        if (inquiryCountEl) inquiryCountEl.textContent = inquiries;
        if (messagesCountEl) messagesCountEl.textContent = messages;
    }

    updateStatsUI();

    // 1. VLERËSIMI ME YJE
    stars.forEach(star => {
        star.addEventListener('click', () => {
            selectedRating = parseInt(star.getAttribute('data-value'));
            stars.forEach((s, idx) => {
                if (idx < selectedRating) s.classList.add('active');
                else s.classList.remove('active');
            });
            if (submitBtn) submitBtn.disabled = false;
        });
    });

    if (submitBtn) {
        submitBtn.addEventListener('click', () => {
            if (selectedRating > 0) {
                votes += 1;
                scoreSum += selectedRating;
                localStorage.setItem('app_votes', votes);
                localStorage.setItem('app_score_sum', scoreSum);
                updateStatsUI();
                ratingMsg.textContent = 'Thank you for your feedback!';
                submitBtn.disabled = true;
                selectedRating = 0;
                stars.forEach(s => s.classList.remove('active'));
            }
        });
    }

    // 2. SERVICE INQUIRIES: Klikimi te butonat e paketa/pricing (Get Started, Free Consultation)
    const serviceBtns = document.querySelectorAll('.pricing-btn, .btn-primary');
    serviceBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            inquiries += 1;
            localStorage.setItem('app_inquiries', inquiries);
            updateStatsUI();
        });
    });

    // 3. MESSAGES SENT: Klikimi te butonat "Get in Touch" ose çdo buton kontakti rrit mesazhet (+1)
    const contactBtns = document.querySelectorAll('a[href*="contact"], .btn-secondary, .btn-get-in-touch');
    contactBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            messages += 1;
            localStorage.setItem('app_messages', messages);
            updateStatsUI();
        });
    });
});
// =========================================
// SERVICE WHEEL FIXED ROTATION LOGIC
// =========================================
document.addEventListener('DOMContentLoaded', () => {
    const orbit = document.getElementById('serviceWheel');
    if (!orbit) return;

    const cards = orbit.querySelectorAll('.wheel-card');
    const total = cards.length;
    const radius = 170; // Distanca nga qendra te kartat (in pixels)
    let activeIndex = 0;
    let currentAngle = 0;

    // 1. Poziciono kartat në rreth dhe mbaji tekstet drejt
    function positionCards() {
        cards.forEach((card, i) => {
            // Këndi për secilën kartë
            const angleDeg = i * (360 / total);
            const angleRad = (angleDeg * Math.PI) / 180;

            // Llogarit koordinatat X dhe Y
            const x = Math.round(radius * Math.cos(angleRad));
            const y = Math.round(radius * Math.sin(angleRad));

            // Ruaj këndin te karta
            card.dataset.angle = angleDeg;

            // Poziciono kartën pa e rrotulluar tekstin
            card.style.transform = `translate(${x}px, ${y}px)`;
        });
    }

    // 2. Funksioni që bën rrotullimin e kontrolluar
    function rotateTo(index) {
        cards[activeIndex].classList.remove('active');
        activeIndex = index;
        cards[activeIndex].classList.add('active');

        // Këndi që duhet të rrotullohet rrethina që karta me index të vijë te poshtë ose në krye
        const targetAngle = -(index * (360 / total));
        
        orbit.style.transform = `rotate(${targetAngle}deg)`;

        // Kundër-rrotullo kartat që teksti të rri SAKTEËSISHT DREJT gjithmonë
        cards.forEach((card) => {
            const x = Math.round(radius * Math.cos((card.dataset.angle * Math.PI) / 180));
            const y = Math.round(radius * Math.sin((card.dataset.angle * Math.PI) / 180));
            card.style.transform = `translate(${x}px, ${y}px) rotate(${-targetAngle}deg)`;
        });
    }

    positionCards();

    // 3. Rrotullim Automatik çdo 3.5 sekonda
    let interval = setInterval(() => {
        let nextIndex = (activeIndex + 1) % total;
        rotateTo(nextIndex);
    }, 3500);

    // Klikimi manual te kartat
    cards.forEach((card, i) => {
        card.addEventListener('click', () => {
            clearInterval(interval);
            rotateTo(i);
            interval = setInterval(() => {
                let nextIndex = (activeIndex + 1) % total;
                rotateTo(nextIndex);
            }, 3500);
        });
    });
});
// =========================================
// FOOTER FORM MESSAGE INCREMENT LOGIC
// =========================================
const footerForm = document.getElementById('footerContactForm');
const ctaMsg = document.getElementById('ctaFormMsg');

if (footerForm) {
    footerForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Ndalon reload-in e faqes

        // Lexo mesazhet aktuale dhe shto +1
        let currentMessages = parseInt(localStorage.getItem('app_messages')) || 0;
        currentMessages += 1;
        localStorage.setItem('app_messages', currentMessages);

        // Përditëso UI nëse ekziston elementi i numërimit
        const messagesCountEl = document.getElementById('messagesCount');
        if (messagesCountEl) {
            messagesCountEl.textContent = currentMessages;
        }

        // Shfaq konfirmimin te forma
        if (ctaMsg) {
            ctaMsg.textContent = '✓ Message sent successfully! Stat updated.';
        }

        // Pastro formën
        footerForm.reset();
    });
}
// =========================================
// CORE TECHNOLOGIES INFO DISPLAY LOGIC
// =========================================
document.addEventListener('DOMContentLoaded', () => {
    const techButtons = document.querySelectorAll('.tech-btn');
    const techText = document.getElementById('techInfoText');
    const techBox = document.getElementById('techInfoBox');

    // Informacionet per secilen teknologji
    const techDetails = {
        'html-css': '<strong>HTML5 & Modern CSS3:</strong> Built using Flexbox, CSS Grid, custom properties, and BEM architecture for high responsiveness and maintainability.',
        'javascript': '<strong>Vanilla ES6+ JavaScript:</strong> Clean, zero-dependency scripting for high execution speed, light footprint, and smooth micro-interactions.',
        'php': '<strong>PHP Backend Ready:</strong> Pre-structured form handlers, dynamic components, and ready to integrate with databases or MariaDB/MySQL server.',
        'uiux': '<strong>Pixel-Perfect UI/UX:</strong> Handcrafted layout grid, high contrast hierarchy, custom icon sets, and light/dark themed sections.'
    };

    techButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Hiq 'active' nga te gjithe butonat
            techButtons.forEach(b => b.classList.remove('active'));
            
            // Shto 'active' te butoni i klikuar
            btn.classList.add('active');

            // Merr celesin e teknologjise
            const techKey = btn.dataset.tech;

            // Ndrysho tekstin me animacion te lehte
            if (techDetails[techKey]) {
                techBox.style.opacity = '0.4';
                setTimeout(() => {
                    techText.innerHTML = techDetails[techKey];
                    techBox.style.opacity = '1';
                }, 150);
            }
        });
    });
});