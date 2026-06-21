document.addEventListener('DOMContentLoaded', () => {
    // ----------------------------------------------------
    // CONSTANTS & LOCAL STORAGE KEYS
    // ----------------------------------------------------
    const STORAGE_POSTS = 'caza-posts';
    const STORAGE_SUBSCRIBERS = 'caza-subscribers';
    const STORAGE_LOGS = 'caza-logs';
    const STORAGE_SLOTS = 'caza-slots';
    const STORAGE_BOOKINGS = 'caza-bookings';
    
    // ----------------------------------------------------
    // DEFAULT DATABASES (PRE-POPULATED IF EMPTY)
    // ----------------------------------------------------
    const defaultPosts = [
        {
            id: 1,
            title: "5 Consejos para vestir a tus hijos en una sesión exterior",
            content: "Vestir de forma adecuada para una sesión de fotos al aire libre es clave para conseguir un look natural y armonioso. Te sugerimos optar por tonos neutros y terrosos (cremas, ocres, verdes secos) que combinen bien con el paisaje. Evita logos grandes o estampados muy llamativos que distraigan la atención.",
            image: "https://lh3.googleusercontent.com/sitesv/AA5AbUCO18yrFwuXTY96uvAjJvKJyxvE3FjXmbiyxDF_fo3wgGYOIb4OE3Dx0YEr0Mck3ATGmEmv01KW1EE7kA177VJ5yDs3YRNRilNap-2xg6fqyBsSyT2_5RIzgnhm9Pvexc-bPDpY6zeuXnchfIjIgP4fXVou3IsVYzf8pgL1E95P1Z73md4lKhZqXh26KTwY0z4SYhZ-G6JiDSTpk4W7zPWpLgeSSYbCKmSFxX8APrI=w1280",
            date: "18 Jun, 2026"
        },
        {
            id: 2,
            title: "Preparando a los niños: ¡El juego es la clave!",
            content: "Para cazar la mejor sonrisa, nunca obligues a tu hijo a posar de forma rígida. En nuestras sesiones al aire libre dejamos que los niños exploren, toquen las flores y corran por el campo. La diversión y el dinamismo son lo que produce retratos vivos, naturales y cargados de emociones reales.",
            image: "https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&q=80&w=400",
            date: "14 Jun, 2026"
        },
        {
            id: 3,
            title: "La magia de las fotos de Comunión en el exterior",
            content: "Las sesiones tradicionales en estudio están dando paso a divertidas y frescas sesiones en plena naturaleza. En el bosque o en un campo abierto, los niños se sienten libres de correr, saltar y jugar, lo que permite capturar sonrisas verdaderas y espontáneas. El vestido o traje se integra de forma orgánica con la luz dorada.",
            image: "https://lh3.googleusercontent.com/sitesv/AA5AbUCCIQMZvdA1ZCJQXnjFlXV-pTU7PY9nXB4NyvLAL0CVq6e-mHwtse6KsyeTq1l8ciYOzx3t65JPypWhn9F2zyYVLzZwjddn3FMrg0tGxxtcs7CJy46UYYF2V11UEGFD2EcAA_S3mbvgFfXzqc33k44WWuDm6a5VL5R7OpMGt9yqTZlrUw8dHX9nD9gIE2zaHJefd8V9G_9K9yXsW9HhM5PGQURIRc_qDVgDhuazZCc=w1280",
            date: "10 Jun, 2026"
        },
        {
            id: 4,
            title: "La importancia de la luz dorada (Golden Hour)",
            content: "Nuestras sesiones preferidas ocurren durante la última hora del sol antes del atardecer. Esta luz suave, cálida y lateral añade un aura mágica a los cabellos, suaviza las sombras de los rostros y crea destellos dorados hermosos en el bosque. Planifica tu sesión en este horario para un resultado espectacular.",
            image: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=400",
            date: "05 Jun, 2026"
        }
    ];

    const defaultOffers = [
        {
            id: 'off-1',
            title: "Fotos Comunión Exterior",
            price: 150,
            badge: "Popular",
            desc: "Sesiones relajadas y creativas en exteriores donde tu hijo o hija podrá ser él mismo.",
            image: "https://lh3.googleusercontent.com/sitesv/AA5AbUDCVCUNpg1tXvtiN9ra9FQb3EO0sXkIDNXuVS6MejQJHR7vGaZWsw022RAui0LoBXyX5ju8Wovj9bOdoubPdburyuctP7WEm6kpG50MIZJFZAseorooCWJTOcvxo6b78E6UJYWNf8E8EweqH4z_YNR3zCId9JdibLNMZL_ijzfwWS9KWdUwtVWLSsnTm5eDjyez5DIa46t4K64oqqPTAzlgkViYA9iRR1oE9m0ulUo=w1280",
            features: [
                "2 horas de sesión en exteriores de naturaleza",
                "Fotos con la familia e invitados incluidas",
                "5 fotos retocadas e impresas a elegir (13x18)",
                "Todas las fotos de la sesión sin retoque en Pendrive"
            ]
        },
        {
            id: 'off-2',
            title: "Fotos Comunión Completa",
            price: 450,
            badge: "Recomendada",
            desc: "Cobertura completa del día de la comunión, capturando la ceremonia y el convite.",
            image: "https://lh3.googleusercontent.com/sitesv/AA5AbYu5fXNJ1I-_I4fwrpb63JbLZlQ9exGwm8AgfoNYBEx-_1l9DwXON_kuvFgzIX0Pvm7_9NsqnXS7kjjeo89_pW0wdOlGHYCr6Iw5y6areMnY1jlxOvCCo8va1p1Y1f30zIRa7CkhBmbGM_zJEw13fYiqcoLVT8bOMO7lf-vLtH6ucjgsKXXwwZmlNrsw-GRbRYodPKt2UtWzREjqeyvGP700JAW6cgeWyYHorrFp4=w1280",
            features: [
                "4 horas de sesión (Ceremonia y Convite)",
                "Fotos de familia, grupos y momentos espontáneos",
                "10 fotos retocadas e impresas a elegir (13x18)",
                "Todas las fotos en alta resolución en Pendrive"
            ]
        }
    ];

    const defaultPresets = [
        {
            id: 'pre-1',
            title: "Warm Sun Lightroom Preset",
            price: 19,
            desc: "Consigue tonos cálidos de atardecer, pieles doradas y colores de naturaleza vibrantes con un solo clic.",
            image: "https://lh3.googleusercontent.com/sitesv/AA5AbUDljnn_msxigISzOxUy-glNBeci4bNTX_XvM_ixOQmBxhKmfqP2jKRHpYA8b5StBoIOs6aWjtyazOS75vDckeCPQg3mzk9Em2LV34m7UdkqJZBpSzbH9tqEn5g0epJQKLiSt6sed6Knv8fsGnKhC1DFZzI2MHwYmABRGnPM6CWi1sa-7wsQ2WZxOSmpRgIqIyWuuBHzdZD5jOf-etx55YhAvBK-e8MOCNbO2wEH=w1280"
        },
        {
            id: 'pre-2',
            title: "Guía de Estilo y Vestuario Familiar",
            price: 12,
            desc: "Documento digital PDF con combinaciones de ropa, colores según la estación y trucos para tu sesión de fotos.",
            image: "https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&q=80&w=400"
        },
        {
            id: 'pre-3',
            title: "Moody Forest Lightroom Preset",
            price: 19,
            desc: "Acentúa los tonos verdes profundos, reduce las luces y consigue retratos de bosque con misterio y carácter.",
            image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=400"
        },
        {
            id: 'pre-4',
            title: "Atardecer de Ensueño Preset",
            price: 19,
            desc: "Dale un tono anaranjado y mágico a tus retratos en la hora dorada con nuestra firma de color de Google Sites.",
            image: "https://lh3.googleusercontent.com/sitesv/AA5AbUCCIQMZvdA1ZCJQXnjFlXV-pTU7PY9nXB4NyvLAL0CVq6e-mHwtse6KsyeTq1l8ciYOzx3t65JPypWhn9F2zyYVLzZwjddn3FMrg0tGxxtcs7CJy46UYYF2V11UEGFD2EcAA_S3mbvgFfXzqc33k44WWuDm6a5VL5R7OpMGt9yqTZlrUw8dHX9nD9gIE2zaHJefd8V9G_9K9yXsW9HhM5PGQURIRc_qDVgDhuazZCc=w1280"
        }
    ];


    // Default Slots for photography booking
    const defaultSlots = [
        { id: 'slot-1', date: '2026-07-04', time: '17:00', status: 'disponible' },
        { id: 'slot-2', date: '2026-07-04', time: '19:00', status: 'disponible' },
        { id: 'slot-3', date: '2026-07-05', time: '18:00', status: 'disponible' },
        { id: 'slot-4', date: '2026-07-06', time: '17:30', status: 'disponible' }
    ];

    // ----------------------------------------------------
    // APP STATE LOADERS
    // ----------------------------------------------------
    let posts = JSON.parse(localStorage.getItem(STORAGE_POSTS));
    if (!posts || posts.length < defaultPosts.length) {
        posts = [...defaultPosts];
        localStorage.setItem(STORAGE_POSTS, JSON.stringify(posts));
    }
    
    let subscribers = JSON.parse(localStorage.getItem(STORAGE_SUBSCRIBERS)) || [];
    let activityLogs = JSON.parse(localStorage.getItem(STORAGE_LOGS)) || [];
    
    let slots = JSON.parse(localStorage.getItem(STORAGE_SLOTS)) || [...defaultSlots];
    let bookings = JSON.parse(localStorage.getItem(STORAGE_BOOKINGS)) || [];
    
    let offers = JSON.parse(localStorage.getItem('caza-offers')) || [...defaultOffers];
    
    let presets = JSON.parse(localStorage.getItem('caza-presets'));
    if (!presets || presets.length < defaultPresets.length) {
        presets = [...defaultPresets];
        localStorage.setItem('caza-presets', JSON.stringify(presets));
    }

    // ----------------------------------------------------
    // ROUTER & SCROLL
    // ----------------------------------------------------
    const navLinks = document.querySelectorAll('.nav-link:not(.scroll-link)');
    const sections = document.querySelectorAll('.view-section');

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            const targetId = link.getAttribute('data-target');
            
            navLinks.forEach(nl => nl.classList.remove('active'));
            sections.forEach(s => s.classList.remove('active-view'));

            link.classList.add('active');
            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                targetSection.classList.add('active-view');
            }
            
            window.scrollTo({ top: 0, behavior: 'smooth' });

            if (targetId === 'view-admin') {
                checkAdminAccess();
            }
        });
    });

    // Special newsletter scroll button in header
    const navBtnSub = document.getElementById('nav-btn-sub');
    if (navBtnSub) {
        navBtnSub.addEventListener('click', () => {
            // First switch to Home view if not there
            const homeLink = document.querySelector('.nav-link[data-target="view-home"]');
            if (!homeLink.classList.contains('active')) {
                homeLink.click();
            }

            // Scroll down and highlight the subscription block
            setTimeout(() => {
                const subSection = document.getElementById('section-subscription');
                if (subSection) {
                    subSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    
                    // Add visual highlight feedback
                    subSection.classList.add('highlighted-pulse');
                    setTimeout(() => {
                        subSection.classList.remove('highlighted-pulse');
                    }, 2500);
                }
            }, 150);
        });
    }

    // Hash links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#') return;

            e.preventDefault();
            
            const homeLink = document.querySelector('.nav-link[data-target="view-home"]');
            if (!homeLink.classList.contains('active')) {
                homeLink.click();
            }

            setTimeout(() => {
                const targetElement = document.querySelector(href);
                if (targetElement) {
                    targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            }, 100);
        });
    });

    // ----------------------------------------------------
    // BEFORE / AFTER SLIDER
    // ----------------------------------------------------
    const slider = document.getElementById('before-after-slider');
    const afterImageClip = document.getElementById('after-image-clip');
    const sliderHandle = document.getElementById('slider-handle');

    if (slider && afterImageClip && sliderHandle) {
        let isSliding = false;

        const setSliderPosition = (xPos) => {
            const rect = slider.getBoundingClientRect();
            let relativeX = xPos - rect.left;
            relativeX = Math.max(0, Math.min(relativeX, rect.width));
            
            const percentage = (relativeX / rect.width) * 100;
            afterImageClip.style.width = `${percentage}%`;
            sliderHandle.style.left = `${percentage}%`;
        };

        slider.addEventListener('mousedown', (e) => {
            isSliding = true;
            setSliderPosition(e.clientX);
        });

        window.addEventListener('mouseup', () => { isSliding = false; });
        window.addEventListener('mousemove', (e) => {
            if (!isSliding) return;
            setSliderPosition(e.clientX);
        });

        slider.addEventListener('touchstart', (e) => {
            isSliding = true;
            if (e.touches && e.touches[0]) {
                setSliderPosition(e.touches[0].clientX);
            }
        });

        window.addEventListener('touchend', () => { isSliding = false; });
        window.addEventListener('touchmove', (e) => {
            if (!isSliding) return;
            if (e.touches && e.touches[0]) {
                setSliderPosition(e.touches[0].clientX);
            }
        });
    }

    // ----------------------------------------------------
    // GENERAL DRAW RENDERING
    // ----------------------------------------------------
    const renderOffers = () => {
        const container = document.getElementById('offers-container');
        if (!container) return;
        
        container.innerHTML = '';
        offers.forEach(offer => {
            const card = document.createElement('article');
            card.className = 'offer-card';
            
            let featuresHtml = '';
            offer.features.forEach(f => {
                featuresHtml += `
                    <li>
                        <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round">
                            <polyline points="20 6 9 17 4 12"></polyline>
                        </svg>
                        <span>${escapeHTML(f)}</span>
                    </li>
                `;
            });

            card.innerHTML = `
                <div class="offer-img-wrapper">
                    <img src="${offer.image}" alt="${escapeHTML(offer.title)}">
                    ${offer.badge ? `<span class="offer-badge">${escapeHTML(offer.badge)}</span>` : ''}
                    <span class="price-tag">${offer.price}€</span>
                </div>
                <div class="offer-info">
                    <h3>${escapeHTML(offer.title)}</h3>
                    <p>${escapeHTML(offer.desc)}</p>
                    <ul class="offer-features">
                        ${featuresHtml}
                    </ul>
                    <button class="primary-btn booking-trigger-btn" data-title="${escapeHTML(offer.title)}">Reservar Sesión</button>
                </div>
            `;
            
            card.querySelector('.booking-trigger-btn').addEventListener('click', () => {
                openBookingModal(offer.title);
            });

            container.appendChild(card);
        });
    };

    const renderPresets = () => {
        const container = document.getElementById('presets-container');
        if (!container) return;

        container.innerHTML = '';
        presets.forEach(preset => {
            const card = document.createElement('article');
            card.className = 'preset-card';

            card.innerHTML = `
                <div class="preset-img-wrapper">
                    <img src="${preset.image}" alt="${escapeHTML(preset.title)}">
                    <span class="price-tag">${preset.price}€</span>
                </div>
                <div class="preset-info">
                    <h3>${escapeHTML(preset.title)}</h3>
                    <p>${escapeHTML(preset.desc)}</p>
                    <button class="primary-btn buy-trigger-btn" data-title="${escapeHTML(preset.title)}" data-price="${preset.price}">Comprar y Descargar</button>
                </div>
            `;

            card.querySelector('.buy-trigger-btn').addEventListener('click', () => {
                openCheckoutModal(preset.title, preset.price);
            });

            container.appendChild(card);
        });
    };

    const renderBlog = () => {
        const container = document.getElementById('blog-posts-container');
        if (!container) return;

        container.innerHTML = '';
        posts.forEach(post => {
            const card = document.createElement('article');
            card.className = 'blog-card';

            card.innerHTML = `
                <div class="blog-img-wrapper">
                    <img src="${post.image}" alt="${escapeHTML(post.title)}">
                </div>
                <div class="blog-info">
                    <span class="blog-date">${post.date}</span>
                    <h3>${escapeHTML(post.title)}</h3>
                    <p>${escapeHTML(post.content)}</p>
                </div>
            `;
            container.appendChild(card);
        });
    };

    // ----------------------------------------------------
    // CHECKOUT PRESET PURCHASE MODAL
    // ----------------------------------------------------
    const checkoutModal = document.getElementById('checkout-modal');
    const closeCheckoutBtn = document.getElementById('close-checkout-btn');
    const checkoutProdName = document.getElementById('checkout-product-name');
    const checkoutProdPrice = document.getElementById('checkout-product-price');
    const checkoutPaymentForm = document.getElementById('checkout-payment-form');
    const paymentLoader = document.getElementById('payment-loader');
    const paymentSuccessBox = document.getElementById('payment-success-box');
    const checkoutActions = document.getElementById('checkout-actions');
    const downloadPresetBtn = document.getElementById('download-preset-btn');
    
    // Card inputs formatting
    const payCardNum = document.getElementById('pay-card-num');
    const payCardExp = document.getElementById('pay-card-exp');
    
    if (payCardNum) {
        payCardNum.addEventListener('input', (e) => {
            let val = e.target.value.replace(/\D/g, '');
            let formatted = val.match(/.{1,4}/g);
            e.target.value = formatted ? formatted.join(' ') : '';
        });
    }

    if (payCardExp) {
        payCardExp.addEventListener('input', (e) => {
            let val = e.target.value.replace(/\D/g, '');
            if (val.length > 2) {
                e.target.value = val.substring(0,2) + '/' + val.substring(2,4);
            } else {
                e.target.value = val;
            }
        });
    }

    let activeCheckoutItem = { title: '', price: 0 };

    const openCheckoutModal = (title, price) => {
        activeCheckoutItem = { title, price };
        checkoutProdName.textContent = title;
        checkoutProdPrice.textContent = `${price.toFixed(2)}€`;
        
        checkoutPaymentForm.reset();
        checkoutPaymentForm.querySelector('.form-group input').disabled = false;
        checkoutPaymentForm.querySelectorAll('.form-row input').forEach(inp => inp.disabled = false);
        paymentLoader.classList.add('hidden');
        paymentSuccessBox.classList.add('hidden');
        checkoutActions.classList.remove('hidden');

        checkoutModal.classList.remove('hidden');
    };

    closeCheckoutBtn.addEventListener('click', () => {
        checkoutModal.classList.add('hidden');
    });

    checkoutPaymentForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const buyerEmail = document.getElementById('pay-email').value;

        checkoutActions.classList.add('hidden');
        paymentLoader.classList.remove('hidden');
        checkoutPaymentForm.querySelector('.form-group input').disabled = true;
        checkoutPaymentForm.querySelectorAll('.form-row input').forEach(inp => inp.disabled = true);

        setTimeout(() => {
            paymentLoader.classList.add('hidden');
            paymentSuccessBox.classList.remove('hidden');
            
            downloadPresetBtn.setAttribute('download', `${activeCheckoutItem.title.replace(/\s+/g, '_')}_Preset.zip`);
            downloadPresetBtn.href = 'data:text/plain;charset=utf-8,' + encodeURIComponent('Recurso Digital CazaSonrisas Fotografia: ' + activeCheckoutItem.title);

            const saleLog = {
                type: 'Venta',
                detail: activeCheckoutItem.title,
                user: buyerEmail,
                date: new Date().toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' }),
                amount: activeCheckoutItem.price
            };
            activityLogs.push(saleLog);
            localStorage.setItem(STORAGE_LOGS, JSON.stringify(activityLogs));

            updateAdminStats();
            renderActivityLogs();
        }, 2000);
    });

    checkoutModal.addEventListener('click', (e) => {
        if (e.target === checkoutModal) {
            checkoutModal.classList.add('hidden');
        }
    });

    // ----------------------------------------------------
    // BOOKING MODAL LOGIC (2-STEP WITH 50€ PREPAYMENT FIANZA)
    // ----------------------------------------------------
    const bookingModal = document.getElementById('booking-modal');
    const bookingSessionName = document.getElementById('booking-session-name');
    const bookingFormStep1 = document.getElementById('booking-form-step1');
    const bookingFormStep2 = document.getElementById('booking-form-step2');
    const bookingSuccessBox = document.getElementById('booking-success-box');
    const bookingPaymentLoader = document.getElementById('booking-payment-loader');
    const bookSlotSelect = document.getElementById('book-slot-select');
    
    const backToStep1Btn = document.getElementById('back-to-step1-btn');
    const bookCardNum = document.getElementById('book-card-num');
    const bookCardExp = document.getElementById('book-card-exp');

    // Temporal booking data during the checkout step
    let activeBookingSessionTitle = '';
    let step1Data = { name: '', email: '', slotId: '' };

    // Format CC in step 2
    if (bookCardNum) {
        bookCardNum.addEventListener('input', (e) => {
            let val = e.target.value.replace(/\D/g, '');
            let formatted = val.match(/.{1,4}/g);
            e.target.value = formatted ? formatted.join(' ') : '';
        });
    }
    if (bookCardExp) {
        bookCardExp.addEventListener('input', (e) => {
            let val = e.target.value.replace(/\D/g, '');
            if (val.length > 2) {
                e.target.value = val.substring(0,2) + '/' + val.substring(2,4);
            } else {
                e.target.value = val;
            }
        });
    }

    const openBookingModal = (sessionTitle) => {
        activeBookingSessionTitle = sessionTitle;
        bookingSessionName.textContent = sessionTitle;
        
        // Reset forms
        bookingFormStep1.reset();
        bookingFormStep2.reset();
        
        // Populate slots dropdown
        populateAvailableSlotsDropdown();

        // Show step 1, hide others
        bookingFormStep1.classList.remove('hidden');
        bookingFormStep2.classList.add('hidden');
        bookingSuccessBox.classList.add('hidden');
        bookingPaymentLoader.classList.add('hidden');
        
        // Enable fields
        bookingFormStep1.querySelectorAll('input, select').forEach(i => i.disabled = false);
        bookingFormStep2.querySelectorAll('input').forEach(i => i.disabled = false);

        bookingModal.classList.remove('hidden');
    };

    const populateAvailableSlotsDropdown = () => {
        bookSlotSelect.innerHTML = '';
        
        // Filter free slots
        const freeSlots = slots.filter(s => s.status === 'disponible');
        
        if (freeSlots.length === 0) {
            const opt = document.createElement('option');
            opt.disabled = true;
            opt.selected = true;
            opt.textContent = 'No hay fechas libres disponibles. Contacta con nosotros.';
            bookSlotSelect.appendChild(opt);
            bookingFormStep1.querySelector('button[type="submit"]').disabled = true;
        } else {
            bookingFormStep1.querySelector('button[type="submit"]').disabled = false;
            freeSlots.forEach(s => {
                const opt = document.createElement('option');
                opt.value = s.id;
                
                // Formatear fecha
                const dateObj = new Date(s.date);
                const formattedDate = dateObj.toLocaleDateString('es-ES', { weekday: 'short', day: 'numeric', month: 'short' });
                opt.textContent = `${formattedDate} a las ${s.time}h`;
                bookSlotSelect.appendChild(opt);
            });
        }
    };

    // Close triggers
    document.querySelectorAll('.close-booking-trigger').forEach(btn => {
        btn.addEventListener('click', () => {
            bookingModal.classList.add('hidden');
        });
    });

    bookingModal.addEventListener('click', (e) => {
        if (e.target === bookingModal) {
            bookingModal.classList.add('hidden');
        }
    });

    // Step 1: Submit (validation and advance to step 2 payment)
    bookingFormStep1.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('book-name').value;
        const email = document.getElementById('book-email').value;
        const slotId = bookSlotSelect.value;

        if (!slotId) return;

        step1Data = { name, email, slotId };

        // Toggle views
        bookingFormStep1.classList.add('hidden');
        bookingFormStep2.classList.remove('hidden');
    });

    // Go back to Step 1 from payment
    backToStep1Btn.addEventListener('click', () => {
        bookingFormStep2.classList.add('hidden');
        bookingFormStep1.classList.remove('hidden');
    });

    // Step 2: Submit (payment of 50€ fianza and record booking)
    bookingFormStep2.addEventListener('submit', (e) => {
        e.preventDefault();

        bookingPaymentLoader.classList.remove('hidden');
        bookingFormStep2.querySelectorAll('input').forEach(i => i.disabled = true);
        backToStep1Btn.classList.add('hidden');
        bookingFormStep2.querySelector('button[type="submit"]').classList.add('hidden');

        // Simulate CC payment validation
        setTimeout(() => {
            bookingPaymentLoader.classList.add('hidden');
            bookingSuccessBox.classList.remove('hidden');
            bookingFormStep2.classList.add('hidden');

            // Find selected slot details
            const selectedSlotIndex = slots.findIndex(s => s.id === step1Data.slotId);
            let dateText = 'Fecha';
            if (selectedSlotIndex !== -1) {
                // Mark slot as booked
                slots[selectedSlotIndex].status = 'reservado';
                localStorage.setItem(STORAGE_SLOTS, JSON.stringify(slots));
                
                const s = slots[selectedSlotIndex];
                const dateObj = new Date(s.date);
                dateText = `${dateObj.toLocaleDateString('es-ES', { day: 'numeric', month: 'short' })} - ${s.time}h`;
            }

            // Create Booking object
            const bookingId = `book-${Date.now()}`;
            const newBooking = {
                id: bookingId,
                name: step1Data.name,
                email: step1Data.email,
                sessionTitle: activeBookingSessionTitle,
                slotId: step1Data.slotId,
                dateText: dateText,
                paymentStatus: 'Señal Pagada (50€)',
                bookingStatus: 'Pendiente de Confirmación',
                dateCreated: new Date().toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' })
            };
            bookings.push(newBooking);
            localStorage.setItem(STORAGE_BOOKINGS, JSON.stringify(bookings));

            // Record transaction in logs
            const activityLog = {
                type: 'Reserva',
                detail: `Señal: ${activeBookingSessionTitle} (${dateText})`,
                user: `${step1Data.name} (${step1Data.email})`,
                date: new Date().toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' }),
                amount: 50.00 // prepaid deposit
            };
            activityLogs.push(activityLog);
            localStorage.setItem(STORAGE_LOGS, JSON.stringify(activityLogs));

            // Update stats & components
            updateAdminStats();
            renderBookingsTable();
            renderSlotsTable();
            renderActivityLogs();
        }, 2000);
    });

    // ----------------------------------------------------
    // NEWSLETTER SUBSCRIBER REGISTRY (RGPD & DOUBLE OPT-IN)
    // ----------------------------------------------------
    const newsletterForm = document.getElementById('newsletter-form');
    const globalToast = document.getElementById('global-toast');
    const toastCloseBtn = document.getElementById('toast-close-btn');
    const toastConfirmBtn = document.getElementById('toast-confirm-btn');
    const toastMsg = document.getElementById('toast-msg');
    const toastTitle = document.getElementById('toast-title');
    
    let pendingSubscriber = null;

    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('sub-name').value.trim();
        const email = document.getElementById('sub-email').value.trim().toLowerCase();

        const existing = subscribers.find(s => s.email === email);
        if (existing) {
            showToast('Ya estás registrado', `El correo ${email} ya figura en nuestra base de datos.`, false);
            newsletterForm.reset();
            return;
        }

        pendingSubscriber = {
            name: name,
            email: email,
            confirmed: false,
            date: new Date().toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' })
        };

        showToast('✉️ Confirma tu email', `Hemos enviado un enlace a ${email}. Para cumplir con el RGPD, confirma tu alta haciendo clic en el botón.`, true);
        newsletterForm.reset();
    });

    const showToast = (title, msg, showConfirmBtn = true) => {
        toastTitle.textContent = title;
        toastMsg.textContent = msg;
        
        if (showConfirmBtn) {
            toastConfirmBtn.classList.remove('hidden');
        } else {
            toastConfirmBtn.classList.add('hidden');
        }

        globalToast.classList.remove('hidden');
    };

    toastCloseBtn.addEventListener('click', () => {
        globalToast.classList.add('hidden');
        if (pendingSubscriber) {
            subscribers.push(pendingSubscriber);
            localStorage.setItem(STORAGE_SUBSCRIBERS, JSON.stringify(subscribers));
            pendingSubscriber = null;
            updateAdminStats();
            renderSubscribersTable();
        }
    });

    toastConfirmBtn.addEventListener('click', () => {
        if (pendingSubscriber) {
            pendingSubscriber.confirmed = true;
            subscribers.push(pendingSubscriber);
            localStorage.setItem(STORAGE_SUBSCRIBERS, JSON.stringify(subscribers));
            
            showToast('✅ Registro Completado', `¡Gracias, ${pendingSubscriber.name}! Tu correo ha sido verificado conforme al RGPD. Ya puedes cerrar este aviso.`, false);
            pendingSubscriber = null;
            
            updateAdminStats();
            renderSubscribersTable();
        }
    });

    // ----------------------------------------------------
    // FORGET MODAL (RIGHT TO BE FORGOTTEN)
    // ----------------------------------------------------
    const openForgetModalBtn = document.getElementById('open-forget-modal-btn');
    const forgetModal = document.getElementById('forget-modal');
    const closeForgetBtn = document.getElementById('close-forget-btn');
    const forgetForm = document.getElementById('forget-form');
    const forgetSuccessBox = document.getElementById('forget-success-box');
    const forgetActions = document.getElementById('forget-actions');

    openForgetModalBtn.addEventListener('click', () => {
        forgetForm.reset();
        forgetForm.querySelector('input').disabled = false;
        forgetSuccessBox.classList.add('hidden');
        forgetActions.classList.remove('hidden');
        forgetModal.classList.remove('hidden');
    });

    closeForgetBtn.addEventListener('click', () => {
        forgetModal.classList.add('hidden');
    });

    forgetForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('forget-email').value.trim().toLowerCase();

        const initialLength = subscribers.length;
        subscribers = subscribers.filter(s => s.email !== email);
        
        if (subscribers.length < initialLength) {
            localStorage.setItem(STORAGE_SUBSCRIBERS, JSON.stringify(subscribers));
            
            forgetActions.classList.add('hidden');
            forgetForm.querySelector('input').disabled = true;
            forgetSuccessBox.classList.remove('hidden');
            
            updateAdminStats();
            renderSubscribersTable();
        } else {
            alert('Este correo electrónico no figura en nuestra lista de suscriptores.');
        }
    });

    forgetModal.addEventListener('click', (e) => {
        if (e.target === forgetModal) {
            forgetModal.classList.add('hidden');
        }
    });

    // ----------------------------------------------------
    // ADMIN PANEL PROTECTIONS & ACCESS
    // ----------------------------------------------------
    const adminLock = document.getElementById('admin-lock');
    const adminDashboard = document.getElementById('admin-dashboard');
    const adminLoginForm = document.getElementById('admin-login-form');
    const loginErrorMsg = document.getElementById('login-error-msg');
    const adminLogoutBtn = document.getElementById('admin-logout-btn');

    const checkAdminAccess = () => {
        const isLoggedIn = sessionStorage.getItem('caza-admin-logged') === 'true';
        if (isLoggedIn) {
            adminLock.classList.add('hidden');
            adminDashboard.classList.remove('hidden');
            
            updateAdminStats();
            renderSubscribersTable();
            renderBookingsTable();
            renderSlotsTable();
            renderActivityLogs();
        } else {
            adminLock.classList.remove('hidden');
            adminDashboard.classList.add('hidden');
        }
    };

    adminLoginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const inputCode = document.getElementById('admin-password').value;

        if (inputCode === 'ADMIN2026') {
            sessionStorage.setItem('caza-admin-logged', 'true');
            loginErrorMsg.classList.add('hidden');
            adminLoginForm.reset();
            checkAdminAccess();
        } else {
            loginErrorMsg.classList.remove('hidden');
        }
    });

    adminLogoutBtn.addEventListener('click', () => {
        sessionStorage.removeItem('caza-admin-logged');
        checkAdminAccess();
    });

    // ----------------------------------------------------
    // ADMIN TABS NAVIGATION
    // ----------------------------------------------------
    const tabBtnBlog = document.getElementById('tab-btn-blog');
    const tabBtnProduct = document.getElementById('tab-btn-product');
    const tabBtnSlots = document.getElementById('tab-btn-slots');
    
    const adminBlogForm = document.getElementById('admin-blog-form');
    const adminProductForm = document.getElementById('admin-product-form');
    const adminSlotForm = document.getElementById('admin-slot-form');

    tabBtnBlog.addEventListener('click', () => {
        tabBtnBlog.classList.add('active');
        tabBtnProduct.classList.remove('active');
        tabBtnSlots.classList.remove('active');
        
        adminBlogForm.classList.add('active-form');
        adminProductForm.classList.remove('active-form');
        adminSlotForm.classList.remove('active-form');
    });

    tabBtnProduct.addEventListener('click', () => {
        tabBtnProduct.classList.add('active');
        tabBtnBlog.classList.remove('active');
        tabBtnSlots.classList.remove('active');
        
        adminProductForm.classList.add('active-form');
        adminBlogForm.classList.remove('active-form');
        adminSlotForm.classList.remove('active-form');
    });

    tabBtnSlots.addEventListener('click', () => {
        tabBtnSlots.classList.add('active');
        tabBtnBlog.classList.remove('active');
        tabBtnProduct.classList.remove('active');
        
        adminSlotForm.classList.add('active-form');
        adminBlogForm.classList.remove('active-form');
        adminProductForm.classList.remove('active-form');
    });

    // ----------------------------------------------------
    // ADMIN TABLES RENDERING & ACTION CONTROLS
    // ----------------------------------------------------
    
    // Stats boxes update
    const updateAdminStats = () => {
        const adminStatRevenue = document.getElementById('admin-stat-revenue');
        const adminStatSubscribers = document.getElementById('admin-stat-subscribers');
        const adminStatBookings = document.getElementById('admin-stat-bookings');
        const adminStatSlots = document.getElementById('admin-stat-slots');

        if (!adminStatRevenue) return;

        // Total revenue (Presets + deposits)
        const totalRevenue = activityLogs
            .reduce((sum, log) => sum + log.amount, 0);
        adminStatRevenue.textContent = `${totalRevenue.toFixed(2)}€`;

        adminStatSubscribers.textContent = subscribers.length;
        adminStatBookings.textContent = bookings.length;
        
        // Count available dates in agenda
        const totalFreeSlots = slots.filter(s => s.status === 'disponible').length;
        adminStatSlots.textContent = totalFreeSlots;
    };

    // Render bookings log management table
    const renderBookingsTable = () => {
        const tableBody = document.getElementById('table-bookings-body');
        if (!tableBody) return;

        tableBody.innerHTML = '';
        if (bookings.length === 0) {
            tableBody.innerHTML = `<tr><td colspan="5" style="text-align: center; color: var(--text-muted);">No hay reservas de citas registradas.</td></tr>`;
            return;
        }

        bookings.forEach(book => {
            const tr = document.createElement('tr');
            const isConfirmed = book.bookingStatus === 'Confirmada';
            
            tr.innerHTML = `
                <td><strong>${escapeHTML(book.name)}</strong><br><span style="font-size: 0.7rem; color: var(--text-secondary);">${escapeHTML(book.email)}</span></td>
                <td><strong>${escapeHTML(book.sessionTitle)}</strong><br><span style="font-size: 0.7rem; color: var(--secondary);">${escapeHTML(book.dateText)}</span></td>
                <td><span class="table-badge badge-sale">${escapeHTML(book.paymentStatus)}</span></td>
                <td>
                    <span class="table-badge ${isConfirmed ? 'badge-confirmed' : 'badge-pending'}">
                        ${escapeHTML(book.bookingStatus)}
                    </span>
                </td>
                <td>
                    ${!isConfirmed ? `<button class="confirm-btn-small confirm-action-btn" data-id="${book.id}">Confirmar</button>` : ''}
                    <button class="danger-btn-small cancel-action-btn" data-id="${book.id}">${!isConfirmed ? 'Reembolsar' : 'Cancelar'}</button>
                </td>
            `;

            // Admin confirms booking action
            if (!isConfirmed) {
                tr.querySelector('.confirm-action-btn').addEventListener('click', () => {
                    book.bookingStatus = 'Confirmada';
                    localStorage.setItem(STORAGE_BOOKINGS, JSON.stringify(bookings));
                    
                    alert(`¡Reserva para ${book.name} confirmada! Se ha enviado el correo de confirmación (simulado).`);
                    
                    updateAdminStats();
                    renderBookingsTable();
                });
            }

            // Admin cancels booking (refunding fianza and restoring available date slot)
            tr.querySelector('.cancel-action-btn').addEventListener('click', () => {
                const actionWord = !isConfirmed ? 'reembolsar' : 'cancelar';
                if (confirm(`¿Estás seguro de que deseas ${actionWord} esta reserva? El hueco de fecha volverá a estar disponible.`)) {
                    
                    // Release slot
                    const slotIndex = slots.findIndex(s => s.id === book.slotId);
                    if (slotIndex !== -1) {
                        slots[slotIndex].status = 'disponible';
                        localStorage.setItem(STORAGE_SLOTS, JSON.stringify(slots));
                    }

                    // Record refund transaction in income logs if cancelling unpaid/paid
                    if (!isConfirmed) {
                        const refundLog = {
                            type: 'Reembolso',
                            detail: `Reembolso fianza: ${book.sessionTitle}`,
                            user: book.email,
                            date: new Date().toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' }),
                            amount: -50.00
                        };
                        activityLogs.push(refundLog);
                        localStorage.setItem(STORAGE_LOGS, JSON.stringify(activityLogs));
                    }

                    // Delete booking
                    bookings = bookings.filter(b => b.id !== book.id);
                    localStorage.setItem(STORAGE_BOOKINGS, JSON.stringify(bookings));

                    alert('Reserva cancelada correctamente. Se ha liberado la fecha en el calendario.');
                    
                    updateAdminStats();
                    renderBookingsTable();
                    renderSlotsTable();
                    renderActivityLogs();
                }
            });

            tableBody.appendChild(tr);
        });
    };

    // Render available slots management table
    const renderSlotsTable = () => {
        const tableBody = document.getElementById('table-slots-body');
        if (!tableBody) return;

        tableBody.innerHTML = '';
        if (slots.length === 0) {
            tableBody.innerHTML = `<tr><td colspan="4" style="text-align: center; color: var(--text-muted);">No hay huecos habilitados en la agenda.</td></tr>`;
            return;
        }

        slots.forEach(slot => {
            const tr = document.createElement('tr');
            const isFree = slot.status === 'disponible';
            const dateObj = new Date(slot.date);
            const dateText = dateObj.toLocaleDateString('es-ES', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });

            tr.innerHTML = `
                <td><strong>${dateText}</strong></td>
                <td>${slot.time}h</td>
                <td>
                    <span class="table-badge ${isFree ? 'badge-free' : 'badge-booked'}">
                        ${isFree ? 'Disponible' : 'Reservado'}
                    </span>
                </td>
                <td>
                    ${isFree ? `<button class="danger-btn-small delete-slot-btn" data-id="${slot.id}">Eliminar</button>` : '<span style="color:var(--text-muted); font-size:0.75rem;">Ocupado</span>'}
                </td>
            `;

            if (isFree) {
                tr.querySelector('.delete-slot-btn').addEventListener('click', () => {
                    if (confirm('¿Eliminar esta fecha de los horarios disponibles para clientes?')) {
                        slots = slots.filter(s => s.id !== slot.id);
                        localStorage.setItem(STORAGE_SLOTS, JSON.stringify(slots));
                        
                        updateAdminStats();
                        renderSlotsTable();
                    }
                });
            }

            tableBody.appendChild(tr);
        });
    };

    // Render subscriber list
    const renderSubscribersTable = () => {
        const tableBody = document.getElementById('table-subscribers-body');
        if (!tableBody) return;

        tableBody.innerHTML = '';
        if (subscribers.length === 0) {
            tableBody.innerHTML = `<tr><td colspan="4" style="text-align: center; color: var(--text-muted);">No hay suscriptores registrados.</td></tr>`;
            return;
        }

        subscribers.forEach(sub => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td><strong>${escapeHTML(sub.name)}</strong></td>
                <td>${escapeHTML(sub.email)}</td>
                <td>
                    <span class="table-badge ${sub.confirmed ? 'badge-confirmed' : 'badge-pending'}">
                        ${sub.confirmed ? 'Confirmado' : 'Pendiente'}
                    </span>
                </td>
                <td>
                    <button class="danger-btn-small unsubscribe-action-btn" data-email="${escapeHTML(sub.email)}">Borrar</button>
                </td>
            `;

            tr.querySelector('.unsubscribe-action-btn').addEventListener('click', () => {
                if (confirm(`¿Borrar permanentemente a ${sub.name} de la base de datos conforme al RGPD?`)) {
                    subscribers = subscribers.filter(s => s.email !== sub.email);
                    localStorage.setItem(STORAGE_SUBSCRIBERS, JSON.stringify(subscribers));
                    
                    updateAdminStats();
                    renderSubscribersTable();
                }
            });

            tableBody.appendChild(tr);
        });
    };

    // Render activity list
    const renderActivityLogs = () => {
        const tableBody = document.getElementById('table-activity-body');
        if (!tableBody) return;

        tableBody.innerHTML = '';
        if (activityLogs.length === 0) {
            tableBody.innerHTML = `<tr><td colspan="5" style="text-align: center; color: var(--text-muted);">No hay transacciones registradas.</td></tr>`;
            return;
        }

        [...activityLogs].reverse().forEach(log => {
            const tr = document.createElement('tr');
            const isSale = log.type === 'Venta';
            const isRefund = log.type === 'Reembolso';
            
            let badgeClass = 'badge-booking';
            if (isSale) badgeClass = 'badge-sale';
            if (isRefund) badgeClass = 'badge-booked';

            const sign = (isRefund) ? '' : '';
            const amountText = (isSale || isRefund || log.amount > 0) ? `${sign}${log.amount.toFixed(2)}€` : '--';

            tr.innerHTML = `
                <td><span class="table-badge ${badgeClass}">${escapeHTML(log.type)}</span></td>
                <td><strong>${escapeHTML(log.detail)}</strong></td>
                <td>${escapeHTML(log.user)}</td>
                <td>${escapeHTML(log.date)}</td>
                <td style="${isRefund ? 'color:var(--danger);' : ''}">${amountText}</td>
            `;
            tableBody.appendChild(tr);
        });
    };

    // FORMULARIO CREAR FECHA AGENDA
    adminSlotForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const dateVal = document.getElementById('slot-date').value;
        const timeVal = document.getElementById('slot-time').value;

        if (!dateVal || !timeVal) return;

        const newSlot = {
            id: `slot-${Date.now()}`,
            date: dateVal,
            time: timeVal,
            status: 'disponible'
        };

        slots.push(newSlot);
        localStorage.setItem(STORAGE_SLOTS, JSON.stringify(slots));

        adminSlotForm.reset();
        alert('Hueco de agenda añadido correctamente.');
        
        updateAdminStats();
        renderSlotsTable();
    });

    // FORMULARIO CREAR POST BLOG (BASE64)
    adminBlogForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const title = document.getElementById('blog-title').value.trim();
        const content = document.getElementById('blog-content').value.trim();
        const imageFile = document.getElementById('blog-image').files[0];

        if (!title || !content || !imageFile) return;

        const reader = new FileReader();
        reader.onload = (event) => {
            const base64Image = event.target.result;

            const newPost = {
                id: Date.now(),
                title: title,
                content: content,
                image: base64Image,
                date: new Date().toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' })
            };

            posts.unshift(newPost);
            localStorage.setItem(STORAGE_POSTS, JSON.stringify(posts));

            adminBlogForm.reset();
            alert('¡Artículo del Blog publicado correctamente!');
            
            renderBlog();
            updateAdminStats();
        };

        reader.readAsDataURL(imageFile);
    });

    // FORMULARIO CREAR PRODUCTO / OFERTA (BASE64)
    adminProductForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const title = document.getElementById('prod-title').value.trim();
        const type = document.getElementById('prod-type').value;
        const price = parseFloat(document.getElementById('prod-price').value);
        const desc = document.getElementById('prod-desc').value.trim();
        const imageFile = document.getElementById('prod-image').files[0];

        if (!title || isNaN(price) || !desc || !imageFile) return;

        const reader = new FileReader();
        reader.onload = (event) => {
            const base64Image = event.target.result;

            if (type === 'offer') {
                const newOffer = {
                    id: `off-${Date.now()}`,
                    title: title,
                    price: price,
                    badge: "Nueva",
                    desc: desc,
                    image: base64Image,
                    features: ["Sesión personalizada en exteriores", "Todas las fotos en alta resolución en Pendrive", "Fotografía digital retocada"]
                };
                offers.push(newOffer);
                localStorage.setItem('caza-offers', JSON.stringify(offers));
                renderOffers();
            } else {
                const newPreset = {
                    id: `pre-${Date.now()}`,
                    title: title,
                    price: price,
                    desc: desc,
                    image: base64Image
                };
                presets.push(newPreset);
                localStorage.setItem('caza-presets', JSON.stringify(presets));
                renderPresets();
            }

            adminProductForm.reset();
            alert('¡Recurso/Oferta añadido con éxito a la web!');
            updateAdminStats();
        };

        reader.readAsDataURL(imageFile);
    });

    // Escape HTML tool to secure fields
    function escapeHTML(str) {
        return str.replace(/[&<>'"]/g, 
            tag => ({
                '&': '&amp;',
                '<': '&lt;',
                '>': '&gt;',
                "'": '&#39;',
                '"': '&quot;'
            }[tag] || tag)
        );
    }

    // ----------------------------------------------------
    // INITIALIZATION RUN
    // ----------------------------------------------------
    renderOffers();
    renderPresets();
    renderBlog();
});
