/* script.js */
document.addEventListener('DOMContentLoaded', function() {

    // --- Loading Screen ---
    const loadingScreen = document.getElementById('loadingScreen');
    window.addEventListener('load', () => {
        if (loadingScreen) {
            loadingScreen.style.opacity = '0';
            setTimeout(() => {
                loadingScreen.style.display = 'none';
            }, 500);
        }
    });

    // --- 
    // **********************************************
    // * "SMART NAVIGATION" BLOCK
    // **********************************************
    // ---
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
    const sections = document.querySelectorAll('.section');

    function showSectionFromHash() {
        
        let hash;
        // 'activeSection' is the global variable set in index.html by Flask
        if (typeof activeSection !== 'undefined' && activeSection) {
            hash = '#' + activeSection; 
        } else {
            hash = window.location.hash || '#home';
        }

        let sectionId = hash.substring(1);

        if (!document.getElementById(sectionId)) {
            sectionId = 'home';
            hash = '#home'; 
        }

        sections.forEach(section => {
            section.classList.remove('active');
        });

        const activeSectionElement = document.getElementById(sectionId);
        if (activeSectionElement) {
            activeSectionElement.classList.add('active');
        } else {
            document.getElementById('home').classList.add('active');
        }
        
        // This is the fix for the maps
        if (sectionId === 'regional') {
            initIndiaMap();
        }
        if (sectionId === 'weather') {
            initFarmMap();
        }
        // Check for both dashboard IDs
        if (sectionId === 'satellite') {
            initSatelliteMap();
        }
        if (sectionId === 'user-dashboard'){
            // You can add a function here to load user-specific charts if needed
        }


        navLinks.forEach(link => {
            const linkHref = link.getAttribute('href');
            
            // Clear all active first
            link.classList.remove('active');
            
            // Add 'active' class based on matching hash or route
            if (linkHref === hash || linkHref === `/#${sectionId}`) {
                link.classList.add('active');
            } else if (linkHref.includes('analysis') && sectionId === 'analysis') {
                link.classList.add('active');
            } else if (linkHref.includes('dashboard') && sectionId === 'user-dashboard') {
                link.classList.add('active');
            } else if (linkHref.includes('login') && sectionId === 'login') {
                link.classList.add('active');
            } else if (linkHref.includes('signup') && sectionId === 'signup') {
                link.classList.add('active');
            } else if ( (linkHref === '/' || linkHref === '/#home' || linkHref === 'http://127.0.0.1:5000/') && sectionId === 'home') {
                 link.classList.add('active');
            }
        });
    }

    // Run the function when the page loads
    showSectionFromHash();

    // Add event listeners ONLY to hash links
    document.querySelectorAll('a[href*="#"]').forEach(link => {
        link.addEventListener('click', (e) => {
            // Check if it's a local hash link (starts with /#)
            if(link.getAttribute('href').startsWith('/#')) {
                // Manually trigger the hash change logic
                setTimeout(() => {
                    activeSection = null; // Reset this so hashes work
                    showSectionFromHash();

                    // Close the mobile menu if open
                    const navbarCollapse = document.getElementById('navbarNav');
                    if (navbarCollapse && navbarCollapse.classList.contains('show')) {
                        new bootstrap.Collapse(navbarCollapse).hide();
                    }
                }, 0);
            }
        });
    });
    // --- END OF NAVIGATION BLOCK ---


    // --- Chatbot Toggle ---
    const chatbotToggle = document.getElementById('chatbotToggle');
    const chatbotContainer = document.getElementById('chatbotContainer');
    
    window.toggleChatbot = () => {
        if (chatbotContainer) {
            chatbotContainer.classList.toggle('active');
        }
    };

    window.handleQuickAction = (section) => {
        if(section === 'soil') {
            window.location.href = "/analysis";
            toggleChatbot(); 
        }
        console.log("Quick action for:", section);
    }
    
    window.togglePassword = (id) => {
        const input = document.getElementById(id);
        const icon = input.nextElementSibling.querySelector('i');
        if (input.type === "password") {
            input.type = "text";
            icon.classList.remove('fa-eye');
            icon.classList.add('fa-eye-slash');
        } else {
            input.type = "password";
            icon.classList.remove('fa-eye-slash');
            icon.classList.add('fa-eye');
        }
    }


    // --- Regional Page ---
    window.selectState = (stateId) => {
        document.querySelectorAll('.state-option').forEach(opt => {
            opt.classList.remove('active');
        });
        document.querySelectorAll('.region-content').forEach(content => {
            content.style.display = 'none';
        });

        const activeState = document.querySelector(`.state-option[data-state="${stateId}"]`);
        if (activeState) {
            activeState.classList.add('active');
        }
        
        const contentToShow = document.getElementById(`${stateId}-content`);
        if (contentToShow) {
            contentToShow.style.display = 'block';
        }
    };
    
    const punjabContent = document.getElementById('punjab-content');
    if (punjabContent) {
        punjabContent.style.display = 'block';
    }

    // --- 
    // **********************************************
    // * LEAFLET MAPS INITIALIZATION
    // **********************************************
    // ---
    
    const cartoVoyager = L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
        subdomains: 'abcd',
        maxZoom: 20
    });

    const esriSatellite = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
        attribution: 'Tiles &copy; Esri &mdash; Source: Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, UPR-EGP, and the GIS User Community'
    });

    let isIndiaMapInitialized = false;
    let isFarmMapInitialized = false;
    let isSatelliteMapInitialized = false;

    function initIndiaMap() {
        if (isIndiaMapInitialized || !document.getElementById('indiaMap')) return;
        try {
            const indiaMap = L.map('indiaMap').setView([20.5937, 78.9629], 5);
            cartoVoyager.addTo(indiaMap);
            L.marker([20.5937, 78.9629]).addTo(indiaMap).bindPopup('India').openPopup();
            isIndiaMapInitialized = true;
        } catch (e) { console.error("Error initializing India Map:", e); }
    }
    
    function initFarmMap() {
        if (isFarmMapInitialized || !document.getElementById('farmMap')) return;
        try {
            const cartoVoyager2 = L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
                attribution: '&copy; <a href="https.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https.carto.com/attributions">CARTO</a>'
            });
            const farmMap = L.map('farmMap').setView([20.59, 78.96], 15);
            cartoVoyager2.addTo(farmMap);
            L.polygon([
                [20.59, 78.96],
                [20.595, 78.96],
                [20.595, 78.965],
                [20.59, 78.965]
            ]).addTo(farmMap).bindPopup('Zone A - Wheat Field');
            isFarmMapInitialized = true;
        } catch (e) { console.error("Error initializing Farm Map:", e); }
    }

    function initSatelliteMap() {
        if (isSatelliteMapInitialized || !document.getElementById('satelliteMap')) return;
        try {
            const satelliteMap = L.map('satelliteMap').setView([20.59, 78.96], 15);
            esriSatellite.addTo(satelliteMap);
            isSatelliteMapInitialized = true;
        } catch (e) { console.error("Error initializing Satellite Map:", e); }
    }
    // --- END OF LEAFLET MAPS ---


    // --- Chart.js (Initialize with placeholder data) ---
    const createChart = (ctx, type, data, options) => {
        if (ctx) {
            new Chart(ctx, { type, data, options });
        }
    };

    const options = { responsive: true, maintainAspectRatio: false };
    
    try {
        createChart(
            document.getElementById('moistureChart'),
            'line',
            {
                labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
                datasets: [{
                    label: 'Soil Moisture (%)',
                    data: [45, 50, 55, 52, 60, 65, 62],
                    borderColor: '#0d6efd',
                    tension: 0.1
                }]
            },
            options
        );

        createChart(
            document.getElementById('priceChart'),
            'line',
            {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
                datasets: [
                    { label: 'Wheat', data: [7.2, 7.5, 7.3, 7.8, 8.0, 7.9], borderColor: '#198754' },
                    { label: 'Corn', data: [6.5, 6.4, 6.6, 6.3, 6.7, 6.5], borderColor: '#ffc107' }
                ]
            },
            options
        );

        createChart(
            document.getElementById('healthChart'),
            'doughnut',
            {
                labels: ['Healthy (80%)', 'Stressed (15%)', 'Poor (5%)'],
                datasets: [{
                    data: [80, 15, 5],
                    backgroundColor: ['#198754', '#ffc107', '#dc3545']
                }]
            },
            options
        );

        createChart(
            document.getElementById('yieldChart'),
            'bar',
            {
                labels: ['Wheat', 'Corn', 'Soybean'],
                datasets: [{
                    label: 'Predicted Yield (tons/acre)',
                    data: [4.5, 5.2, 3.8],
                    backgroundColor: ['#0d6efd', '#198754', '#ffc107']
                }]
            },
            options
        );
    } catch (e) {
        console.error("Error initializing Chart.js:", e);
    }

    // --- FullCalendar (Initialize) ---
    try {
        const calendarEl = document.getElementById('cropCalendar');
        if (calendarEl) {
            const calendar = new FullCalendar.Calendar(calendarEl, {
                initialView: 'dayGridMonth',
                headerToolbar: {
                    left: 'prev,next today',
                    center: 'title',
                    right: 'dayGridMonth,timeGridWeek,listWeek'
                },
                events: [
                    { title: 'Wheat Planting', start: '2025-10-15', end: '2025-10-20', backgroundColor: '#198754' },
                    { title: 'Corn Harvest', start: '2025-10-20', end: '2025-10-25', backgroundColor: '#ffc107' },
                    { title: 'Soil Testing', start: '2025-11-01', backgroundColor: '#0dcaf0' },
                    { title: 'Apply Fertilizer', start: '2025-11-05', backgroundColor: '#fd7e14' }
                ]
            });
            calendar.render();
        }
    } catch (e) {
        console.error("Error initializing FullCalendar:", e);
    }
    
    // --- 
    // **********************************************
    // * THIS IS THE CORRECT MODAL HANDLER CODE
    // **********************************************
    // ---
    const analysisModal = document.getElementById('analysisModal');
    if (analysisModal) {
        // We use 'show.bs.modal' which fires when the modal is about to be shown
        analysisModal.addEventListener('show.bs.modal', function (event) {
            // Button that triggered the modal
            const button = event.relatedTarget;
            
            // Extract info from data-* attributes
            const id = button.getAttribute('data-id');
            const result = button.getAttribute('data-result');
            const n = button.getAttribute('data-n');
            const p = button.getAttribute('data-p');
            const k = button.getAttribute('data-k');
            const temp = button.getAttribute('data-temp');
            const humidity = button.getAttribute('data-humidity');
            const ph = button.getAttribute('data-ph');
            const rainfall = button.getAttribute('data-rainfall');
            
            // Find the elements inside the modal
            const modalId = analysisModal.querySelector('#modal-id');
            const modalResult = analysisModal.querySelector('#modal-result');
            const modalN = analysisModal.querySelector('#modal-n');
            const modalP = analysisModal.querySelector('#modal-p');
            const modalK = analysisModal.querySelector('#modal-k');
            const modalTemp = analysisModal.querySelector('#modal-temp');
            const modalHumidity = analysisModal.querySelector('#modal-humidity');
            const modalPh = analysisModal.querySelector('#modal-ph');
            const modalRainfall = analysisModal.querySelector('#modal-rainfall');
            
            // Update the modal's content
            if(modalId) modalId.textContent = id;
            if(modalResult) modalResult.textContent = result;
            if(modalN) modalN.textContent = n;
            if(modalP) modalP.textContent = p;
            if(modalK) modalK.textContent = k;
            if(modalTemp) modalTemp.textContent = temp + ' °C';
            if(modalHumidity) modalHumidity.textContent = humidity + ' %';
            if(modalPh) modalPh.textContent = ph;
            if(modalRainfall) modalRainfall.textContent = rainfall + ' mm';
        });
    }

});