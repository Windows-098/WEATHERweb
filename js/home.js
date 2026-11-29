        /*
         * Locations that can be checked through the current weather API
         */
        const WEATHER_LOCATION_NAMES = [
            "An Giang", "Ba Ria - Vung Tau", "Bac Giang", "Bac Kan", "Bac Lieu",
            "Bac Ninh", "Ben Tre", "Binh Dinh", "Binh Duong", "Binh Phuoc",
            "Binh Thuan", "Ca Mau", "Can Tho", "Cao Bang", "Da Nang",
            "Dak Lak", "Dak Nong", "Dien Bien", "Dong Nai", "Dong Thap",
            "Gia Lai", "Ha Giang", "Ha Nam", "Ha Noi", "Ha Tinh",
            "Hai Duong", "Hai Phong", "Hau Giang", "Ho Chi Minh City", "Hoa Binh", "Hung Yen",
            "Khanh Hoa", "Kien Giang", "Kon Tum", "Lai Chau", "Lam Dong",
            "Lang Son", "Lao Cai", "Long An", "Nam Dinh", "Nghe An",
            "Ninh Binh", "Ninh Thuan", "Phu Tho", "Phu Yen", "Quang Binh",
            "Quang Nam", "Quang Ngai", "Quang Ninh", "Quang Tri", "Soc Trang",
            "Son La", "Tay Ninh", "Thai Binh", "Thai Nguyen", "Thanh Hoa",
            "Thua Thien Hue", "Tien Giang", "Tra Vinh", "Tuyen Quang", "Vinh Long",
            "Vinh Phuc", "Yen Bai"
        ]
            .filter(province => !isWeatherLocationUnavailable({
                name: province,
                countryCode: 'VN',
            }))
            .concat(INTERNATIONAL_WEATHER_LOCATIONS.map(location => location.name))
            .filter(name => {
                const internationalLocation = INTERNATIONAL_WEATHER_LOCATIONS.find(
                    location => location.name === name
                );
                return !isWeatherLocationUnavailable({
                    name,
                    countryCode: internationalLocation?.countryCode || 'VN',
                });
            });

        /* Authentication and App State */
        let selectedProvince = "Ha Noi";
        const savedLocation = localStorage.getItem('weatherSelectedLocation');
        if (WEATHER_LOCATION_NAMES.includes(savedLocation)) selectedProvince = savedLocation;

        // DOM Elements
        const homeView = document.getElementById('homeView');
        const dashboardView = document.getElementById('dashboardView');
        const navHome = document.getElementById('navHome');
        const navDashboard = document.getElementById('navDashboard');
        const authBtnContainer = document.getElementById('authBtnContainer');
        const userProfileContainer = document.getElementById('userProfileContainer');
        const loggedUsername = document.getElementById('loggedUsername');
        const avatarInitial = document.getElementById('avatarInitial');
        const provinceList = document.getElementById('provinceList');
        const provinceSearch = document.getElementById('provinceSearch');
        const statusMsg = document.getElementById('statusMsg');

        const heroCity = document.getElementById('heroCity');
        const heroDate = document.getElementById('heroDate');
        const heroDesc = document.getElementById('heroDesc');
        const heroIcon = document.getElementById('heroIcon');
        const heroTemp = document.getElementById('heroTemp');

        const valFeelsLike = document.getElementById('valFeelsLike');
        const subFeelsLike = document.getElementById('subFeelsLike');
        const valHighLow = document.getElementById('valHighLow');
        const valHumidity = document.getElementById('valHumidity');
        const subHumidity = document.getElementById('subHumidity');
        const valWind = document.getElementById('valWind');
        const subWind = document.getElementById('subWind');
        const valPressure = document.getElementById('valPressure');
        const valVisibility = document.getElementById('valVisibility');
        const subVisibility = document.getElementById('subVisibility');
        const valClouds = document.getElementById('valClouds');
        const valSunTimes = document.getElementById('valSunTimes');
        const valRain = document.getElementById('valRain');

        const advisorPill = document.getElementById('advisorPill');
        const advisorSummary = document.getElementById('advisorSummary');

        /* View Switching Logic */
        function switchView(target) {
            if (target === 'dashboard') {
                window.location.href = 'dashboard.html';
                return;
            }
            dashboardView.classList.remove('active');
            homeView.classList.add('active');
            navHome.classList.add('active');
            navDashboard.classList.remove('active');
        }

        /* Sidebar Province Rendering */
        function renderSidebarList(filterTerm = '') {
            provinceList.innerHTML = '';

            const filtered = WEATHER_LOCATION_NAMES.filter(item => {
                const internationalLocation = INTERNATIONAL_WEATHER_LOCATIONS.find(location => location.name === item);
                return item.toLowerCase().includes(filterTerm.toLowerCase()) ||
                    internationalLocation?.country.toLowerCase().includes(filterTerm.toLowerCase());
            });

            if (filtered.length === 0) {
                provinceList.innerHTML = '<li style="padding:18px; color:#94a3b8; font-size:0.85rem; text-align:center;">No matching locations found</li>';
                document.getElementById('provinceCountBadge').textContent = '0 locations';
                return;
            }
            document.getElementById('provinceCountBadge').textContent = `${filtered.length} locations`;

            filtered.forEach(province => {
                const li = document.createElement('li');
                const isCurrent = province.toLowerCase() === selectedProvince.toLowerCase();
                const internationalLocation = INTERNATIONAL_WEATHER_LOCATIONS.find(location => location.name === province);
                li.className = `province-item ${isCurrent ? 'active' : ''}`;
                li.innerHTML = `
                    <div>
                        <div class="province-name">${province}</div>
                        <div class="province-region">${internationalLocation?.country || 'Vietnam'}</div>
                    </div>
                    <span class="province-arrow">→</span>
                `;
                li.onclick = () => {
                    selectedProvince = province;
                    renderSidebarList(provinceSearch.value);
                    loadWeatherData(province);
                };
                provinceList.appendChild(li);
            });
        }

        /* Weather Data Loading */
        function loadWeatherData(locationName) {
            hideStatus();

            showStatus(`Fetching weather for ${locationName}...`, 'loading');

            const internationalLocation = INTERNATIONAL_WEATHER_LOCATIONS.find(location => location.name === locationName);
            const countryCode = internationalLocation?.countryCode || 'VN';
            const endpoint = `${WEATHER_API_URL}?q=${encodeURIComponent(`${locationName},${countryCode}`)}`;

            fetch(endpoint)
                .then(res => {
                    if (!res.ok) {
                        if (res.status === 404) throw new Error("City not found in OpenWeather database.");
                        if (res.status === 401) throw new Error("Invalid API key.");
                        throw new Error("Unable to fetch weather data.");
                    }
                    return res.json();
                })
                .then(data => {
                    hideStatus();
                    renderLiveData(data, locationName);
                })
                .catch(err => {
                    showStatus(err.message + " Displaying offline fallback data.", 'error');
                    renderFallbackData(locationName);
                });
        }

        function renderLiveData(data, locationName) {
            heroCity.textContent = `${data.name}, ${getLocationCountry(locationName)}`;
            heroDate.textContent = formatDate(new Date());
            heroDesc.textContent = data.weather[0].description;
            heroIcon.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
            heroTemp.textContent = `${Math.round(data.main.temp)}°C`;

            const feels = Math.round(data.main.feels_like);
            valFeelsLike.textContent = `${feels}°C`;
            subFeelsLike.textContent = feels > data.main.temp ? "Warmer than air temp" : "Cooler or equal to air temp";

            valHighLow.textContent = `${Math.round(data.main.temp_max)}° / ${Math.round(data.main.temp_min)}°`;
            valHumidity.textContent = `${data.main.humidity}%`;
            subHumidity.textContent = data.main.humidity > 70 ? "High humidity level" : "Comfortable humidity";

            valWind.textContent = `${data.wind.speed} m/s`;
            subWind.textContent = `Direction: ${getWindDirection(data.wind.deg)}`;

            valPressure.textContent = `${data.main.pressure} hPa`;

            const visKm = (data.visibility / 1000).toFixed(1);
            valVisibility.textContent = `${visKm} km`;
            subVisibility.textContent = visKm >= 10 ? "Clear atmospheric view" : "Reduced visibility";

            valClouds.textContent = `${data.clouds.all}%`;

            const sunrise = formatTime(data.sys.sunrise, data.timezone);
            const sunset = formatTime(data.sys.sunset, data.timezone);
            valSunTimes.textContent = `${sunrise} / ${sunset}`;

            const rainAmount = data.rain && data.rain['1h'] ? data.rain['1h'] : 0;
            valRain.textContent = `${rainAmount.toFixed(1)} mm`;

            updateDecisionAdvisor(data.clouds.all, data.main.humidity, Math.round(data.main.temp));
        }

        function getLocationCountry(locationName) {
            return INTERNATIONAL_WEATHER_LOCATIONS.find(location => location.name === locationName)?.country || 'Vietnam';
        }

        function renderFallbackData(locationName) {
            let hash = 0;
            for (let i = 0; i < locationName.length; i++) {
                hash += locationName.charCodeAt(i);
            }

            const baseTemp = 24 + (hash % 9);
            const humidity = 58 + (hash % 32);
            const wind = (2.0 + (hash % 28) / 10).toFixed(1);
            const pressure = 1008 + (hash % 8);
            const clouds = (hash * 7) % 100;

            heroCity.textContent = `${locationName}, ${getLocationCountry(locationName)}`;
            heroDate.textContent = formatDate(new Date());
            heroDesc.textContent = clouds > 60 ? "Broken clouds" : (clouds > 25 ? "Partly cloudy" : "Sunny & clear");
            heroIcon.src = clouds > 60 ? "https://openweathermap.org/img/wn/04d@2x.png" : "https://openweathermap.org/img/wn/02d@2x.png";
            heroTemp.textContent = `${baseTemp}°C`;

            valFeelsLike.textContent = `${baseTemp + 2}°C`;
            subFeelsLike.textContent = "Slightly warmer than air temp";
            valHighLow.textContent = `${baseTemp + 3}° / ${baseTemp - 3}°`;
            valHumidity.textContent = `${humidity}%`;
            subHumidity.textContent = humidity > 70 ? "High humidity level" : "Normal relative humidity";
            valWind.textContent = `${wind} m/s`;
            subWind.textContent = "Direction: East (90°)";
            valPressure.textContent = `${pressure} hPa`;
            valVisibility.textContent = "10 km";
            subVisibility.textContent = "Clear view distance";
            valClouds.textContent = `${clouds}%`;
            valSunTimes.textContent = "05:48 / 17:42";
            valRain.textContent = 'Unavailable';

            updateDecisionAdvisor(clouds, humidity, baseTemp);
        }

        /* Outside vs Inside Advisor calculation */
        function updateDecisionAdvisor(cloudCover, humidity, temp) {
            if (cloudCover > 65 || humidity > 80 || temp > 35) {
                advisorPill.className = "advisor-pill cautious";
                advisorPill.innerHTML = "<span>⚠️</span> Indoor option";
                advisorSummary.textContent = "Heat, humidity, or cloud cover may make an indoor activity more comfortable.";
            } else {
                advisorPill.className = "advisor-pill favorable";
                advisorPill.innerHTML = "<span>✅</span> Outdoor option";
                advisorSummary.textContent = "Current weather may suit some outdoor activities. Check local conditions before heading out.";
            }
        }

        function formatDate(date) {
            return date.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric', year: 'numeric' });
        }

        function formatTime(unixSec, tzOffset = 0) {
            const d = new Date((unixSec + tzOffset) * 1000);
            return d.toUTCString().match(/(\d{2}:\d{2})/)[0];
        }

        function getWindDirection(deg) {
            const arr = ['North', 'NE', 'East', 'SE', 'South', 'SW', 'West', 'NW'];
            return arr[Math.round(deg / 45) % 8];
        }

        function showStatus(msg, type) {
            statusMsg.textContent = msg;
            statusMsg.className = `status-msg ${type}`;
            statusMsg.style.display = 'block';
        }

        function hideStatus() {
            statusMsg.style.display = 'none';
        }

        // Search Input Event
        provinceSearch.addEventListener('input', (e) => {
            renderSidebarList(e.target.value);
        });

        // Initial setup
        window.onload = () => {
            renderSidebarList();
            // Start at Home page view as requested
            switchView('home');
        };
window.switchView = function (target) {
    if (target === 'dashboard') {
        window.location.href = 'dashboard.html';
        return;
    }
    dashboardView.classList.remove('active');
    homeView.classList.add('active');
    navHome.classList.add('active');
    navDashboard.classList.remove('active');
};

window.handleDashboardAccess = function () {
    window.location.href = 'dashboard.html';
};

window.openAuthModal = function (mode = 'login') {
    window.location.href = `login.html?mode=${encodeURIComponent(mode)}`;
};