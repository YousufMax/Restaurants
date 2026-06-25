document.addEventListener('DOMContentLoaded', function() {
            const container = document.getElementById('slides-container');
            const prevBtn = document.getElementById('prev-btn');
            const nextBtn = document.getElementById('next-btn');
            const indicators = document.querySelectorAll('.indicator');
            const slides = container.querySelectorAll('.flex-shrink-0');
            const totalSlides = slides.length;
            let currentSlide = 0;
            let slideInterval;

            function showSlide(index) {
                if (index < 0) {
                    currentSlide = totalSlides - 1;
                } else if (index >= totalSlides) {
                    currentSlide = 0;
                } else {
                    currentSlide = index;
                }
                const offset = -currentSlide * 100;
                container.style.transform = `translateX(${offset}%)`;

                // Update indicators
                indicators.forEach((indicator, i) => {
                    if (i === currentSlide) {
                        indicator.classList.remove('bg-white/50');
                        indicator.classList.add('bg-white');
                    } else {
                        indicator.classList.remove('bg-white');
                        indicator.classList.add('bg-white/50');
                    }
                });
            }

            function nextSlide() {
                showSlide(currentSlide + 1);
            }

            function prevSlide() {
                showSlide(currentSlide - 1);
            }

            function startAutoSlide() {
                slideInterval = setInterval(nextSlide, 5000); // Change slide every 5 seconds
            }

            function stopAutoSlide() {
                clearInterval(slideInterval);
            }

            nextBtn.addEventListener('click', function() {
                nextSlide();
                stopAutoSlide(); // Pause automatic sliding on manual control
                startAutoSlide(); // Then restart the timer
            });

            prevBtn.addEventListener('click', function() {
                prevSlide();
                stopAutoSlide(); // Pause automatic sliding on manual control
                startAutoSlide(); // Then restart the timer
            });

            indicators.forEach((indicator, i) => {
                indicator.addEventListener('click', function() {
                    showSlide(i);
                    stopAutoSlide(); // Pause automatic sliding on manual control
                    startAutoSlide(); // Then restart the timer
                });
            });

            // Start automatic sliding
            startAutoSlide();

            // Initialize visual state for the first slide
            showSlide(0);
        });
        document.addEventListener('DOMContentLoaded', function() {
            const btn = document.getElementById('mobile-menu-button');
            const menu = document.getElementById('mobile-menu');
            const menuIcon = document.getElementById('menu-icon');
            const closeIcon = document.getElementById('close-icon');

            btn.addEventListener('click', () => {
                menu.classList.toggle('hidden');
                menuIcon.classList.toggle('hidden');
                closeIcon.classList.toggle('hidden');
            });
        });
         document.addEventListener('DOMContentLoaded', function() {
            // Mobile Menu Logic
            const btn = document.getElementById('mobile-menu-button');
            const menu = document.getElementById('mobile-menu');
            const menuIcon = document.getElementById('menu-icon');
            const closeIcon = document.getElementById('close-icon');

            btn.addEventListener('click', () => {
                menu.classList.toggle('hidden');
                menuIcon.classList.toggle('hidden');
                closeIcon.classList.toggle('hidden');
            });

            // Set minimum date to today for the date picker
            const dateInput = document.getElementById('date');
            const today = new Date().toISOString().split('T')[0];
            dateInput.setAttribute('min', today);

            // Reservation Form & Popup Logic
            const form = document.getElementById('reservation-form');
            const modal = document.getElementById('confirmation-modal');
            const modalContent = document.getElementById('modal-content');
            const closeModalBtn = document.getElementById('close-modal');

            form.addEventListener('submit', function(e) {
                e.preventDefault(); // Prevent actual form submission

                // Get form values
                const name = document.getElementById('name').value;
                const phone = document.getElementById('phone').value;
                const guests = document.getElementById('guests').value;
                const dateVal = document.getElementById('date').value;
                const time = document.getElementById('time').value;

                // Format the date slightly for display
                const dateObj = new Date(dateVal);
                const options = { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' };
                const formattedDate = dateObj.toLocaleDateString('en-US', options);

                // Populate Modal
                document.getElementById('summary-name').innerText = name;
                document.getElementById('summary-phone').innerText = phone;
                document.getElementById('summary-guests').innerText = guests;
                document.getElementById('summary-date').innerText = formattedDate;
                document.getElementById('summary-time').innerText = time;

                // Show Modal with animation
                modal.classList.remove('hidden');
                // Small timeout to allow display:block to apply before animating opacity/scale
                setTimeout(() => {
                    modalContent.classList.remove('scale-95', 'opacity-0');
                    modalContent.classList.add('scale-100', 'opacity-100');
                }, 10);
            });

            // Close Modal Logic
            closeModalBtn.addEventListener('click', function() {
                // Animate out
                modalContent.classList.remove('scale-100', 'opacity-100');
                modalContent.classList.add('scale-95', 'opacity-0');
                
                setTimeout(() => {
                    modal.classList.add('hidden');
                    form.reset(); // Reset the form after successful booking
                }, 300); // Wait for transition to finish
            });
        });
        document.addEventListener('DOMContentLoaded', function() {
            
            // Function to update the date and time
            function updateLiveDateTime() {
                const now = new Date();
                
                // Format the Date (e.g., Sunday, June 21, 2026)
                const dateOptions = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
                const formattedDate = new Intl.DateTimeFormat('en-US', dateOptions).format(now);
                
                // Format the Time with seconds and AM/PM (e.g., 02:47:59 PM)
                const timeOptions = { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true };
                const formattedTime = new Intl.DateTimeFormat('en-US', timeOptions).format(now);
                
                // Find the HTML element and inject the time
                const displayElement = document.getElementById('live-datetime');
                if (displayElement) {
                    displayElement.innerHTML = `${formattedDate} <br> <span class="text-white">${formattedTime}</span>`;
                }
            }
            
            // Run it immediately once so there is no delay
            updateLiveDateTime();
            
            // Update the time every 1000 milliseconds (1 second)
            setInterval(updateLiveDateTime, 1000);
            
            // -------------------------------------------------
            // Existing Mobile Menu Logic for About Page
            const btn = document.getElementById('mobile-menu-button');
            const menu = document.getElementById('mobile-menu');
            const menuIcon = document.getElementById('menu-icon');
            const closeIcon = document.getElementById('close-icon');

            if(btn) {
                btn.addEventListener('click', () => {
                    menu.classList.toggle('hidden');
                    menuIcon.classList.toggle('hidden');
                    closeIcon.classList.toggle('hidden');
                });
            }
        });