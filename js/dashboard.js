/* Vietnam locations currently resolving successfully through OpenWeather */
        const WEATHER_LOCATIONS_DATA = [
            { name: "Ha Noi", region: "North", temp: "--", weather: "Scattered Clouds", icon: "⛅", desc: "Northern Vietnam • Capital City", outsideVerdict: "Optimal for outdoor dining, cycling & West Lake walking", insideVerdict: "Midday heat peaks 11:30–14:00; recommend an air-conditioned cafe", score: 8.8 },
            { name: "Ho Chi Minh City", region: "South", temp: "--", weather: "Tropical Sun & Humid", icon: "☀️", desc: "Southern Vietnam • Mekong Metropolitan", outsideVerdict: "Morning & evening runs along Saigon River are superb", insideVerdict: "High afternoon heat index (35°C). Enjoy cozy coffee shops & modern malls", score: 7.9 },
            { name: "Da Nang", region: "Central", temp: "--", weather: "Coastal Breeze", icon: "🌤️", desc: "Central Coastal Vietnam", outsideVerdict: "My Khe Beach walking, Dragon Bridge & Son Tra Peninsula ideal", insideVerdict: "High noon sun on sandy shores; choose beachside cafes during 12:00-14:00", score: 9.2 },
            { name: "Hai Phong", region: "North", temp: "--", weather: "Pleasant Maritime", icon: "⛅", desc: "Red River Delta • Port City", outsideVerdict: "Favorable conditions for street food tours and coastal boardwalks", insideVerdict: "Slight evening sea mist; great for cozy hotpot restaurants", score: 8.6 },
            { name: "Can Tho", region: "South", temp: "--", weather: "Warm Delta Breeze", icon: "🌤️", desc: "Mekong River Delta Hub", outsideVerdict: "Cai Rang floating market early excursion highly recommended", insideVerdict: "Afternoon tropical shower potential; shelter in riverside orchard lodges", score: 8.2 },
            { name: "An Giang", region: "South", temp: "--", weather: "Sunny & Gentle", icon: "☀️", desc: "Mekong Delta Region", outsideVerdict: "Tra Su Cajuput Forest boat tour perfect today", insideVerdict: "Warm afternoon sun; visit Chau Doc local craft centers", score: 8.4 },
            { name: "Ba Ria - Vung Tau", region: "South", temp: "--", weather: "Sea Breeze & Clear", icon: "🌊", desc: "Southern Coastal Region", outsideVerdict: "Front Beach & Back Beach cycling with ocean breezes", insideVerdict: "Rooftop lounges and coastal seafood indoor halls", score: 9.1 },
            { name: "Bac Giang", region: "North", temp: "--", weather: "Partly Cloudy", icon: "⛅", desc: "Northeast Vietnam", outsideVerdict: "Pleasant weather for fruit orchard excursions", insideVerdict: "Indoor artisan tea houses during warmer midday hours", score: 8.5 },
            { name: "Bac Kan", region: "North", temp: "--", weather: "Cool Mountain Air", icon: "🍃", desc: "Northeast Highland Region", outsideVerdict: "Ba Be Lake boating and mountain trekking highly favored", insideVerdict: "Evening mountain chill; warm indoor fireside homestays", score: 9.0 },
            { name: "Bac Lieu", region: "South", temp: "--", weather: "Coastal Sunshine", icon: "☀️", desc: "Mekong Coastal Region", outsideVerdict: "Wind farm sightseeing and coastal dike exploring", insideVerdict: "Indoor visits to historical Prince of Bac Lieu mansion", score: 8.3 },
            { name: "Bac Ninh", region: "North", temp: "--", weather: "Mild & Dry", icon: "🌤️", desc: "Red River Delta", outsideVerdict: "Visiting Quan Ho cultural temples and outdoor pagodas", insideVerdict: "Traditional folk craft workshops & tea ceremonies", score: 8.7 },
            { name: "Ben Tre", region: "South", temp: "--", weather: "Gentle Canal Wind", icon: "🌴", desc: "Coconut Country Delta", outsideVerdict: "Bicycle tours along winding shaded village canals", insideVerdict: "Coconut candy craft workshops under covered shelters", score: 8.6 },
            { name: "Binh Dinh", region: "Central", temp: "--", weather: "Sunny Coastline", icon: "☀️", desc: "Central Coastal • Quy Nhon", outsideVerdict: "Eo Gio coastal cliff walkway and Ky Co beach activities", insideVerdict: "Local seafood indoor dining during midday sun peaks", score: 8.9 },
            { name: "Binh Duong", region: "South", temp: "--", weather: "Warm & Clear", icon: "🌤️", desc: "Southeast Inland Region", outsideVerdict: "Parks and eco-resorts pleasant before 11:00 AM", insideVerdict: "Modern shopping complexes and pottery gallery visits", score: 7.8 },
            { name: "Binh Phuoc", region: "South", temp: "--", weather: "Sunny Rubber Forests", icon: "⛅", desc: "Southeast Border Region", outsideVerdict: "Scenic drives through rubber and cashew plantation trails", insideVerdict: "Indoor cultural museums and cafes during noon peak", score: 8.0 },
            { name: "Binh Thuan", region: "Central", temp: "--", weather: "Dry Sand Dune Sun", icon: "🏖️", desc: "South Central Coast • Phan Thiet", outsideVerdict: "Mui Ne sand dunes surfing best at sunrise and late afternoon", insideVerdict: "Resort spa relaxation and indoor cafes from 11:30 to 14:30", score: 8.5 },
            { name: "Ca Mau", region: "South", temp: "--", weather: "Mangrove Breeze", icon: "🌊", desc: "Southernmost Tip of Vietnam", outsideVerdict: "Ca Mau Cape national park boardwalk excursions", insideVerdict: "Rest inside eco-huts and taste fresh mangrove crab", score: 8.4 },
            { name: "Cao Bang", region: "North", temp: "--", weather: "Crisp Mountain Breeze", icon: "🏞️", desc: "Northern Border Highlands", outsideVerdict: "Ban Gioc Waterfall and Nguom Ngao Cave walks sublime", insideVerdict: "Cozy local Tay homestays with warm hearth cooking", score: 9.4 },
            { name: "Dak Lak", region: "Central", temp: "--", weather: "Highland Breeze", icon: "☕", desc: "Central Highlands • Buon Ma Thuot", outsideVerdict: "Lak Lake canoeing and waterfall hikes in fresh mountain air", insideVerdict: "World Coffee Museum and premier indoor cupping rooms", score: 9.0 },
            { name: "Dak Nong", region: "Central", temp: "--", weather: "Pleasant & Fresh", icon: "🍃", desc: "Central Highlands • Geopark", outsideVerdict: "Dray Sap waterfall and volcanic cave outdoor trekking", insideVerdict: "Local pepper and coffee farm indoor tasting stations", score: 8.9 },
            { name: "Dien Bien", region: "North", temp: "--", weather: "Sunny Mountain Valley", icon: "🌤️", desc: "Northwest Highlands", outsideVerdict: "Historical valley tours and mountain pass photo scenic stops", insideVerdict: "Dien Bien Phu victory museum indoor exhibitions", score: 8.7 },
            { name: "Dong Nai", region: "South", temp: "--", weather: "Sunny Inland", icon: "☀️", desc: "Southeast Region", outsideVerdict: "Nam Cat Tien National Park hiking before midday", insideVerdict: "Indoor wellness resorts and air-conditioned dining", score: 7.9 },
            { name: "Dong Thap", region: "South", temp: "--", weather: "Warm Lotus Breeze", icon: "🪷", desc: "Mekong Lotus Province", outsideVerdict: "Tram Chim National Park bird watching outdoor boats", insideVerdict: "Lotus tea tasting rooms and village heritage houses", score: 8.5 },
            { name: "Gia Lai", region: "Central", temp: "--", weather: "Cool Pine Breeze", icon: "🌲", desc: "Central Highlands • Pleiku", outsideVerdict: "Bien Ho (Sea Lake) outdoor walks and pine trail cycling", insideVerdict: "Pleiku dry pho indoor specialty culinary explorations", score: 9.0 },
            { name: "Ha Giang", region: "North", temp: "--", weather: "Crisp Karst Mountain", icon: "⛰️", desc: "Far North Highlands • Dong Van", outsideVerdict: "Ma Pi Leng pass motor loop & Nho Que river trekking fantastic", insideVerdict: "H'mong ethnic stone house homestays and buckwheat wine", score: 9.5 },
            { name: "Ha Nam", region: "North", temp: "--", weather: "Mild & Clear", icon: "🌤️", desc: "Red River Delta", outsideVerdict: "Tam Chuc pagoda complex scenic electric cart & boat tour", insideVerdict: "Indoor temple shrines and cultural vegetarian halls", score: 8.6 },
            { name: "Ha Tinh", region: "North", temp: "--", weather: "Coastal Breeze", icon: "⛅", desc: "North Central Coast", outsideVerdict: "Thien Cam beach strolls and countryside heritage visits", insideVerdict: "Enjoy Cu Do candy tea houses and local coastal diners", score: 8.3 },
            { name: "Hai Duong", region: "North", temp: "--", weather: "Partly Cloudy", icon: "⛅", desc: "Red River Delta • East of Ha Noi", outsideVerdict: "Mild conditions for riverside walks and local heritage sites", insideVerdict: "Choose a shaded cafe during the warmer afternoon hours", score: 8.5 },
            { name: "Hau Giang", region: "South", temp: "--", weather: "Gentle Southern Breeze", icon: "🌾", desc: "Heart of Western Delta", outsideVerdict: "Lung Ngoc Hoang nature reserve boat exploration", insideVerdict: "Indoor fruit processing & sweet soup tasting stalls", score: 8.2 },
            { name: "Hoa Binh", region: "North", temp: "--", weather: "Fresh Valley Wind", icon: "🏞️", desc: "Northwest Valley Region", outsideVerdict: "Mai Chau cycling between emerald rice fields", insideVerdict: "Traditional Thai stilt house relaxation with hilltribe crafts", score: 9.1 },
            { name: "Hung Yen", region: "North", temp: "--", weather: "Partly Cloudy", icon: "⛅", desc: "Red River Delta", outsideVerdict: "Pho Hien heritage walking tours and lotus pond strolls", insideVerdict: "Longan tea and local delicacy dining spaces", score: 8.6 },
            { name: "Khanh Hoa", region: "Central", temp: "--", weather: "Sunny Coastal Turquoise", icon: "🏖️", desc: "South Central Coast • Nha Trang", outsideVerdict: "Island hopping, Hon Mun snorkeling and coastline promenade", insideVerdict: "Mud bath spas and indoor seafood dining", score: 9.3 },
            { name: "Kien Giang", region: "South", temp: "--", weather: "Tropical Island Breeze", icon: "🏝️", desc: "Phu Quoc & Gulf of Thailand", outsideVerdict: "Sao Beach white sand relaxing and sunset cable car trips", insideVerdict: "Pearl showrooms, pepper farm indoor stores and night market", score: 9.2 },
            { name: "Kon Tum", region: "Central", temp: "--", weather: "Pleasant Highland", icon: "⛪", desc: "Northern Central Highlands", outsideVerdict: "Kon Klor suspension bridge walks and communal Rong houses", insideVerdict: "Historic wooden church sanctuary visits", score: 8.8 },
            { name: "Lai Chau", region: "North", temp: "--", weather: "Cool Ridge Clouds", icon: "🏔️", desc: "Northwest High Mountain", outsideVerdict: "O Quy Ho glass bridge and mountain pass photography", insideVerdict: "Warm tea spots overlooking alpine cloud sea", score: 9.2 },
            { name: "Lam Dong", region: "Central", temp: "--", weather: "Cool Pine Highlands", icon: "🌸", desc: "Da Lat • Highland City of Eternal Spring", outsideVerdict: "Tuyen Lam lake walks, flower gardens and outdoor coffee farms", insideVerdict: "Charming vintage cafes with warm fireplace & baked treats", score: 9.6 },
            { name: "Lang Son", region: "North", temp: "--", weather: "Mild Mountain Air", icon: "🌤️", desc: "Northeast Border Province", outsideVerdict: "Tam Thanh grotto and Mau Son mountain ridge walks", insideVerdict: "Ky Lua night market indoor stalls and roasted duck halls", score: 8.7 },
            { name: "Lao Cai", region: "North", temp: "--", weather: "Misty Mountain Spring", icon: "🌁", desc: "Sa Pa & Fansipan Peak", outsideVerdict: "Muong Hoa valley trekking and terraced field photography", insideVerdict: "Herbal Red Dao wooden bath spas and fondue cafes", score: 9.4 },
            { name: "Long An", region: "South", temp: "--", weather: "Warm & Sunny", icon: "☀️", desc: "Mekong Delta Gateway", outsideVerdict: "Tan Lap floating village cajeput forest boardwalks", insideVerdict: "Indoor dining with Western delta delicacies", score: 8.1 },
            { name: "Nam Dinh", region: "North", temp: "--", weather: "Coastal Delta Breeze", icon: "⛅", desc: "Red River Delta Coastal", outsideVerdict: "Xuan Thuy national park birdwatching and Gothic church tours", insideVerdict: "Traditional beef noodle soup indoor heritage shops", score: 8.5 },
            { name: "Nghe An", region: "North", temp: "--", weather: "Warm Coast & Plains", icon: "🌤️", desc: "North Central Coast • Vinh", outsideVerdict: "Cua Lo beach promenade and Sen village historic walks", insideVerdict: "Eel soup specialty restaurants and quiet cafes", score: 8.4 },
            { name: "Ninh Binh", region: "North", temp: "--", weather: "Scenic Karst Sunshine", icon: "🛶", desc: "Trang An & Tam Coc Landscape", outsideVerdict: "Trang An rowboat tours and Hang Mua viewpoint climb", insideVerdict: "Bich Dong cave temples and mountain goat dining halls", score: 9.3 },
            { name: "Ninh Thuan", region: "Central", temp: "--", weather: "Sunny Vineyard Breeze", icon: "🍇", desc: "South Central Coast • Phan Rang", outsideVerdict: "Vinh Hy bay boat tour and pristine Rai cave coastal rocks", insideVerdict: "Ba Moi grape farm tasting and Po Klong Garai indoor gallery", score: 8.6 },
            { name: "Phu Tho", region: "North", temp: "--", weather: "Mild & Clear", icon: "🌤️", desc: "Ancestral Land • Red River", outsideVerdict: "Hung Kings Temple hill outdoor hike under green canopy", insideVerdict: "Tea factory museums and cultural exhibition halls", score: 8.6 },
            { name: "Phu Yen", region: "Central", temp: "--", weather: "Coastal Breeze", icon: "🌊", desc: "Land of Yellow Flowers & Green Grass", outsideVerdict: "Ganh Da Dia basalt columns and Dai Lanh lighthouse sunrise", insideVerdict: "Ocean tuna eye specialty dining halls", score: 9.1 },
            { name: "Quang Binh", region: "Central", temp: "--", weather: "Fresh Karst Air", icon: "🪨", desc: "Kingdom of Caves • Phong Nha", outsideVerdict: "Paradise Cave exploration and Chay River zip-line outdoors", insideVerdict: "Phong Nha town riverside cafes & spelunking briefings", score: 9.2 },
            { name: "Quang Nam", region: "Central", temp: "--", weather: "Lantern Glow Breeze", icon: "🏮", desc: "Hoi An Ancient Town", outsideVerdict: "Hoi An ancient streets by bicycle & An Bang beach swim", insideVerdict: "Lantern-lit indoor tea houses, tailor workshops & cooking classes", score: 9.4 },
            { name: "Quang Ngai", region: "Central", temp: "--", weather: "Warm Maritime", icon: "🌤️", desc: "Central Coastal • Ly Son Island", outsideVerdict: "Ly Son volcanic island scooter ride and garlic field walks", insideVerdict: "Island homestay seafood lunches during bright midday", score: 8.8 },
            { name: "Quang Ninh", region: "North", temp: "--", weather: "Emerald Bay Breeze", icon: "⛵", desc: "Ha Long Bay & Bai Tu Long", outsideVerdict: "Ha Long bay cruise deck views, kayaking & Ti Top island", insideVerdict: "Quang Ninh museum architecture and indoor pearl exhibits", score: 9.3 },
            { name: "Quang Tri", region: "Central", temp: "--", weather: "Warm Breeze", icon: "🌤️", desc: "Historic Central Region", outsideVerdict: "Historical DMZ landmarks and Cua Tung beach walks", insideVerdict: "Vinh Moc tunnels exploration under cool sheltered earth", score: 8.5 },
            { name: "Soc Trang", region: "South", temp: "--", weather: "Warm Delta Sun", icon: "🛕", desc: "Mekong Khmer Cultural Center", outsideVerdict: "Bat Pagoda and Chen Kieu Pagoda outdoor compound tours", insideVerdict: "Pia cake bakeries and tea tasting indoor venues", score: 8.4 },
            { name: "Son La", region: "North", temp: "--", weather: "Highland Mist & Sun", icon: "🍵", desc: "Moc Chau Plateau", outsideVerdict: "Heart-shaped green tea hills and Dai Yem waterfall walks", insideVerdict: "Moc Chau dairy farm indoor milk tasting and cafes", score: 9.2 },
            { name: "Tay Ninh", region: "South", temp: "--", weather: "Bright & Sunny", icon: "⛰️", desc: "Southeast • Ba Den Mountain", outsideVerdict: "Ba Den mountain cable car and summit botanical gardens", insideVerdict: "Cao Dai Holy See temple grand interior midday prayer ceremony", score: 8.7 },
            { name: "Thai Binh", region: "North", temp: "--", weather: "Coastal Paddy Breeze", icon: "🌾", desc: "Red River Delta Coastal", outsideVerdict: "Keo Pagoda historic wooden courtyard exploration", insideVerdict: "Silver craft village workshops and cozy indoor eateries", score: 8.4 },
            { name: "Thai Nguyen", region: "North", temp: "--", weather: "Green Tea Breeze", icon: "🍃", desc: "Vietnam Tea Capital", outsideVerdict: "Tan Cuong tea valley cycling and Nui Coc lake boating", insideVerdict: "Museum of Vietnam Ethnic Cultures galleries", score: 8.8 },
            { name: "Thanh Hoa", region: "North", temp: "--", weather: "Coastal & Plains", icon: "🏖️", desc: "North Central • Sam Son Beach", outsideVerdict: "Sam Son beach boardwalk and Pu Luong nature reserve walks", insideVerdict: "Citadel of Ho Dynasty stone museum interior", score: 8.6 },
            { name: "Thua Thien Hue", region: "Central", temp: "--", weather: "Poetic & Mild", icon: "🏯", desc: "Imperial Citadel of Hue", outsideVerdict: "Imperial City palace courtyards & Perfume River sunset cruise", insideVerdict: "Royal cuisine indoor banquets and royal tea houses", score: 9.3 },
            { name: "Tien Giang", region: "South", temp: "--", weather: "Warm Orchard Sun", icon: "🥭", desc: "My Tho & Thoi Son Islet", outsideVerdict: "Sampan boat rides through nipa palm canals", insideVerdict: "Honey bee farm tasting sheds and folk music performances", score: 8.4 },
            { name: "Tra Vinh", region: "South", temp: "--", weather: "Coastal Delta Breeze", icon: "🌳", desc: "Ancient Tree City • Delta", outsideVerdict: "Ba Om pond ancient tree strolls and Khmer pagoda walking", insideVerdict: "Khmer cultural museum indoor exhibitions", score: 8.5 },
            { name: "Tuyen Quang", region: "North", temp: "--", weather: "Mild Mountain Air", icon: "🌲", desc: "Northeast Mid-Highlands", outsideVerdict: "Na Hang lake outdoor boating past 99 mountains", insideVerdict: "Mineral hot springs indoor soaking baths", score: 8.9 },
            { name: "Vinh Long", region: "South", temp: "--", weather: "Fruit Garden Sun", icon: "🍊", desc: "Heart of Mekong Islands", outsideVerdict: "An Binh island cycling between rambutan and mango trees", insideVerdict: "Traditional pottery kiln brickyard workshops", score: 8.5 },
            { name: "Vinh Phuc", region: "North", temp: "--", weather: "Pleasant Hill Breeze", icon: "🌁", desc: "Tam Dao Hill Station", outsideVerdict: "Tam Dao stone church square and Silver Waterfall walks", insideVerdict: "Cozy hillside misty cafes with ginger honey tea", score: 9.1 },
            { name: "Yen Bai", region: "North", temp: "--", weather: "Fresh Alpine Valley", icon: "🌾", desc: "Mu Cang Chai Terraces", outsideVerdict: "Mu Cang Chai world-famous golden terrace photography", insideVerdict: "Thac Ba lake stilt house fish feasts and tea lounges", score: 9.4 }
        ]
            .filter(province => !isWeatherLocationUnavailable({ name: province.name, countryCode: 'VN' }))
            .map(province => ({ ...province, country: 'Vietnam', countryCode: 'VN' }))
            .concat(INTERNATIONAL_WEATHER_LOCATIONS.map(location => ({
                ...location,
                region: 'International',
                temp: '--',
                weather: 'Select to load weather',
                desc: 'International city',
                outsideVerdict: '',
                insideVerdict: '',
                score: 0
            })))
            .filter(location => !isWeatherLocationUnavailable(location));

        /* Active State */
        let currentProvince = getSavedProvince();
        let currentRegionFilter = 'all';
        let activeWeatherRequest = 0;
        let globalSearchResults = [];
        let globalSearchTimer = null;
        let globalSearchRequest = 0;

        function getSavedProvince() {
            const savedData = localStorage.getItem('weatherSelectedLocationData');
            if (savedData) {
                try {
                    const location = JSON.parse(savedData);
                    if (
                        location
                        && typeof location.name === 'string'
                        && typeof location.country === 'string'
                        && typeof location.countryCode === 'string'
                        && Number.isFinite(location.latitude)
                        && Number.isFinite(location.longitude)
                        && !isWeatherLocationUnavailable(location)
                    ) {
                        return {
                            ...location,
                            temp: '--',
                            weather: 'Select to load current conditions',
                            icon: '🌐',
                            region: 'International',
                            desc: [location.admin1, location.country].filter(Boolean).join(' • '),
                            outsideVerdict: '',
                            insideVerdict: '',
                            score: 0,
                            isGlobalSearchResult: true,
                        };
                    }
                    if (location?.name && isWeatherLocationUnavailable(location)) {
                        localStorage.removeItem('weatherSelectedLocation');
                        localStorage.removeItem('weatherSelectedLocationData');
                    }
                } catch (error) {
                    console.error('Could not restore the selected global location.', error);
                }
            }

            const savedName = localStorage.getItem('weatherSelectedLocation');
            return WEATHER_LOCATIONS_DATA.find(location => location.name === savedName)
                || WEATHER_LOCATIONS_DATA[0];
        }

        /* Initialization */
        window.addEventListener('DOMContentLoaded', () => {
            currentProvince = getSavedProvince();

            renderProvinceList();
            updateDashboard(currentProvince);
            renderHourlyTimeline();
            renderForecastStrip();
            startLiveClock();
            const status = document.getElementById('weatherStatus');
            status.textContent = 'Select a province to load live weather.';
            status.hidden = false;
        });

        /* 1. Live ICT Vietnam Clock */
        function startLiveClock() {
            function tick() {
                const now = new Date();
                // Format to Vietnam Time (UTC+7)
                const options = { timeZone: 'Asia/Ho_Chi_Minh', hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' };
                const timeString = new Intl.DateTimeFormat('en-GB', options).format(now);
                const clockEl = document.getElementById('vnLiveClock');
                if (clockEl) clockEl.textContent = timeString;
            }
            tick();
            setInterval(tick, 1000);
        }

        /* 2. Province List Rendering with Regional Filter & Search */
        function renderProvinceList() {
            const container = document.getElementById('provinceListContainer');
            const searchVal = (document.getElementById('sidebarSearch').value || '').toLowerCase();
            
            container.innerHTML = '';

            const filtered = WEATHER_LOCATIONS_DATA.filter(p => {
                const matchesSearch = `${p.name} ${p.country}`.toLowerCase().includes(searchVal);
                const matchesRegion = (currentRegionFilter === 'all') || (p.region === currentRegionFilter);
                return matchesSearch && matchesRegion && !isWeatherLocationUnavailable(p);
            });
            const globalResults = searchVal
                ? globalSearchResults.filter(location => !isWeatherLocationUnavailable(location))
                : [];

            document.getElementById('provinceCountBadge').textContent = `${filtered.length + globalResults.length} Locations`;
            document.getElementById('rf-all').textContent = `All (${WEATHER_LOCATIONS_DATA.filter(location => !isWeatherLocationUnavailable(location)).length})`;

            if (filtered.length === 0 && globalResults.length === 0) {
                const empty = document.createElement('li');
                empty.className = 'py-8 text-center text-slate-400 text-xs';
                empty.textContent = searchVal
                    ? `No location matches "${document.getElementById('sidebarSearch').value}"`
                    : 'No locations are available.';
                container.appendChild(empty);
                return;
            }

            filtered.forEach(p => {
                const isSelected = p.name === currentProvince.name;
                const li = document.createElement('li');
                li.className = `p-2.5 rounded-xl cursor-pointer transition flex items-center justify-between group ${
                    isSelected 
                        ? 'bg-sky-50 border border-sky-300 shadow-sm text-sky-950 font-semibold' 
                        : 'hover:bg-slate-50 text-slate-700 border border-transparent'
                }`;

                li.onclick = () => selectProvince(p);

                li.innerHTML = `
                    <div class="flex items-center gap-2.5 min-w-0">
                        <span class="text-lg flex-shrink-0">${p.icon}</span>
                        <div class="truncate">
                            <div class="text-xs font-bold leading-tight group-hover:text-sky-600 transition-colors ${isSelected ? 'text-sky-700' : 'text-slate-800'}">
                                ${p.name}
                            </div>
                            <span class="text-[10px] text-slate-400 font-medium">${p.country}</span>
                        </div>
                    </div>
                    <div class="flex items-center gap-2 flex-shrink-0">
                        <span class="text-xs font-mono font-bold px-2 py-0.5 rounded-md ${
                            p.temp >= 30 ? 'bg-amber-100 text-amber-800' : 'bg-slate-100 text-slate-700'
                        }">
                            ${p.temp}°C
                        </span>
                        <span class="material-symbols-outlined text-[16px] text-slate-300 group-hover:text-sky-500 transition-transform group-hover:translate-x-0.5">
                            chevron_right
                        </span>
                    </div>
                `;

                container.appendChild(li);
            });

            globalResults.forEach(location => renderGlobalLocationResult(container, location));
        }

        function renderGlobalLocationResult(container, location) {
            const item = document.createElement('li');
            item.className = 'p-2.5 rounded-xl cursor-pointer transition flex items-center justify-between group hover:bg-slate-50 text-slate-700 border border-transparent';
            item.setAttribute('role', 'button');
            item.tabIndex = 0;

            const details = document.createElement('div');
            details.className = 'flex items-center gap-2.5 min-w-0';
            const icon = document.createElement('span');
            icon.className = 'text-lg flex-shrink-0';
            icon.textContent = '🌐';
            const text = document.createElement('div');
            text.className = 'truncate';
            const name = document.createElement('div');
            name.className = 'text-xs font-bold leading-tight text-slate-800 group-hover:text-sky-600 transition-colors';
            name.textContent = location.name;
            const detailsLine = document.createElement('span');
            detailsLine.className = 'text-[10px] text-slate-400 font-medium';
            detailsLine.textContent = [location.admin1, location.country, getGlobalLocationType(location.featureCode)]
                .filter(Boolean)
                .join(' • ');
            text.append(name, detailsLine);
            details.append(icon, text);
            const arrow = document.createElement('span');
            arrow.className = 'material-symbols-outlined text-[16px] text-slate-300 group-hover:text-sky-500';
            arrow.textContent = 'chevron_right';
            item.append(details, arrow);

            item.addEventListener('click', () => selectProvince(location));
            item.addEventListener('keydown', event => {
                if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    selectProvince(location);
                }
            });
            container.appendChild(item);
        }

        function getGlobalLocationType(featureCode) {
            if (featureCode === 'PCLI') return 'Country';
            if (/^ADM\d/.test(featureCode || '')) return 'Region';
            if (featureCode === 'PPLC') return 'Capital';
            if (/^PPLA/.test(featureCode || '')) return 'City';
            if (featureCode === 'PPL') return 'City / town';
            return 'Place';
        }

        function selectProvince(province) {
            currentProvince = province;
            localStorage.setItem('weatherSelectedLocation', province.name);
            if (Number.isFinite(province.latitude) && Number.isFinite(province.longitude)) {
                localStorage.setItem('weatherSelectedLocationData', JSON.stringify({
                    name: province.name,
                    country: province.country,
                    countryCode: province.countryCode,
                    admin1: province.admin1 || '',
                    latitude: province.latitude,
                    longitude: province.longitude,
                    geonameId: province.geonameId,
                    featureCode: province.featureCode,
                }));
            } else {
                localStorage.removeItem('weatherSelectedLocationData');
            }
            renderProvinceList();
            updateDashboard(province);
            loadWeatherData(province);
        }

        /* 3. Update Entire Dashboard UI when Province Changes */
        function updateDashboard(province) {
            // Main Hero Card
            const cityHeading = document.getElementById('heroCityName');
            cityHeading.textContent = `${province.name}, ${province.country}`;
            if (Number.isFinite(province.latitude) && Number.isFinite(province.longitude)) {
                cityHeading.dataset.latitude = String(province.latitude);
                cityHeading.dataset.longitude = String(province.longitude);
                cityHeading.dataset.countryCode = province.countryCode;
                if (Number.isInteger(province.geonameId)) {
                    cityHeading.dataset.geonameId = String(province.geonameId);
                } else {
                    delete cityHeading.dataset.geonameId;
                }
            } else {
                delete cityHeading.dataset.latitude;
                delete cityHeading.dataset.longitude;
                delete cityHeading.dataset.countryCode;
                delete cityHeading.dataset.geonameId;
            }
            document.getElementById('heroRegionTag').textContent = province.isGlobalSearchResult
                ? [province.admin1, province.country, getGlobalLocationType(province.featureCode)].filter(Boolean).join(' • ')
                : province.region === 'International'
                ? `${province.country} • International city`
                : `${province.region} Vietnam • ${province.desc.split('•')[1] || province.desc}`;
            document.getElementById('heroWeatherEmoji').textContent = province.icon;
            document.getElementById('heroTempDegree').textContent = province.temp;
            document.getElementById('heroConditionDesc').textContent = province.weather;
            document.getElementById('heroTempRange').textContent = typeof province.temp === 'number'
                ? `H: ${province.temp + 3}° • L: ${province.temp - 4}°`
                : 'Select to load current conditions';

            // Activity suggestions
            document.getElementById('outsideDetails').textContent = 'Check current weather before planning outdoor activities.';
            document.getElementById('insideDetails').textContent = 'An indoor activity may be more comfortable during heat or rain.';
            
            const mainPill = document.getElementById('decisionMainPill');
            if (province.temp > 33) {
                mainPill.className = "px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider bg-amber-500 text-white shadow-sm flex items-center gap-1.5";
                mainPill.innerHTML = `<span class="material-symbols-outlined text-[14px]">warning</span> Indoor option`;
            } else {
                mainPill.className = "px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider bg-emerald-500 text-white shadow-sm flex items-center gap-1.5";
                mainPill.innerHTML = `<span class="material-symbols-outlined text-[14px]">check_circle</span> Outdoor option`;
            }

            // 9 Meteorological Metrics Dynamic Recalculation
            const feelsLike = province.temp + (province.temp > 28 ? 2 : 1);
            document.getElementById('metricFeelsLike').textContent = `${feelsLike}°C`;
            document.getElementById('metricFeelsDiff').textContent = feelsLike > province.temp ? `+${feelsLike - province.temp}°C higher` : "Equal to air temp";
            document.getElementById('metricHighLow').textContent = `${province.temp + 3}° / ${province.temp - 4}°`;

            // Pseudo-random deterministic metrics based on city name length
            const hash = province.name.length;
            const humidity = 58 + (hash * 3) % 28;
            document.getElementById('metricHumidity').textContent = `${humidity}%`;
            document.getElementById('barHumidity').style.width = `${humidity}%`;
            document.getElementById('metricHumidityStatus').textContent = humidity > 75 ? "High Tropical Moisture" : "Pleasant Comfort";

            const wind = (2.2 + (hash % 4) * 0.7).toFixed(1);
            document.getElementById('metricWindSpeed').textContent = `${wind} m/s`;
            document.getElementById('metricWindKmh').textContent = `~${Math.round(wind * 3.6)} km/h`;

            const pressure = 1010 + (hash % 6);
            document.getElementById('metricPressure').textContent = `${pressure} hPa`;

            const clouds = 20 + (hash * 9) % 65;
            document.getElementById('metricClouds').textContent = `${clouds}%`;
            document.getElementById('barClouds').style.width = `${clouds}%`;

            document.getElementById('forecastRegionSub').textContent = `${province.name} 5-Day Outlook`;
        }

        async function loadWeatherData(province) {
            const requestId = ++activeWeatherRequest;
            const status = document.getElementById('weatherStatus');
            status.className = 'mb-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-800';
            status.textContent = `Loading current weather for ${province.name}...`;
            status.hidden = false;

            const currentUrl = Number.isFinite(province.latitude) && Number.isFinite(province.longitude)
                ? `${WEATHER_API_URL}?lat=${encodeURIComponent(province.latitude)}&lon=${encodeURIComponent(province.longitude)}`
                : `${WEATHER_API_URL}?q=${encodeURIComponent(`${province.name},${province.countryCode}`)}`;

            try {
                const response = await fetch(currentUrl, { cache: 'no-store' });
                const weather = await response.json();
                if (!response.ok) {
                    const error = new Error(getWeatherApiError(response.status, weather.message));
                    error.status = response.status;
                    throw error;
                }
                if (requestId !== activeWeatherRequest) return;

                updateLiveWeather(province, weather);
                status.className = 'mb-4 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800';
                status.textContent = `Live current conditions updated for ${weather.name}, ${province.country}.`;
            } catch (error) {
                if (requestId !== activeWeatherRequest) return;
                if (error.status === 404) {
                    markWeatherLocationUnavailable(province);
                    renderProvinceList();
                    status.className = 'mb-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800';
                    status.textContent = `${province.name} was removed because OpenWeather has no current-weather data for it.`;
                    return;
                }
                status.className = 'mb-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800';
                status.textContent = `Could not load weather for ${province.name}: ${error.message}`;
                window.alert(`Could not load weather for ${province.name}.\n\n${error.message}`);
            }
        }

        function getWeatherApiError(status, apiMessage) {
            if (status === 401) return 'OpenWeather rejected the API key. Check that it is active and enabled for Current Weather.';
            if (status === 404) return 'OpenWeather could not find this location. Try another province or city.';
            if (status === 429) return 'OpenWeather request limit reached. Please wait before trying again.';
            return apiMessage || `OpenWeather request failed (${status}).`;
        }

        function updateLiveWeather(province, data) {
            const current = data.main;
            const condition = data.weather[0];
            const temperature = Math.round(current.temp);
            const feelsLike = Math.round(current.feels_like);
            const humidity = current.humidity;
            const windSpeed = data.wind.speed;
            const cloudCover = data.clouds.all;
            const timezone = data.timezone;

            province.temp = temperature;
            province.weather = condition.description;

            document.getElementById('heroCityName').textContent = `${data.name}, ${province.country}`;
            document.getElementById('heroWeatherEmoji').textContent = getWeatherEmoji(condition.icon);
            document.getElementById('heroTempDegree').textContent = temperature;
            document.getElementById('heroConditionDesc').textContent = condition.description;
            document.getElementById('heroTempRange').textContent = `H: ${Math.round(current.temp_max)}° • L: ${Math.round(current.temp_min)}°`;
            document.getElementById('heroDateTime').textContent = `${formatLocalDate(Date.now() / 1000, timezone)} • Live OpenWeather data`;

            document.getElementById('metricFeelsLike').textContent = `${feelsLike}°C`;
            document.getElementById('metricFeelsDiff').textContent = `${feelsLike >= temperature ? '+' : ''}${feelsLike - temperature}°C feels-like`;
            document.getElementById('metricFeelsSub').textContent = 'Feels-like temperature from OpenWeather';
            document.getElementById('barFeelsLike').style.width = `${clamp((feelsLike + 10) * 1.6, 0, 100)}%`;
            document.getElementById('metricHighLow').textContent = `${Math.round(current.temp_max)}° / ${Math.round(current.temp_min)}°`;
            document.getElementById('metricHumidity').textContent = `${humidity}%`;
            document.getElementById('barHumidity').style.width = `${humidity}%`;
            document.getElementById('metricHumidityStatus').textContent = humidity >= 75 ? 'High humidity' : 'Current humidity';
            document.getElementById('metricWindSpeed').textContent = `${windSpeed} m/s`;
            document.getElementById('metricWindKmh').textContent = `~${Math.round(windSpeed * 3.6)} km/h`;
            document.getElementById('metricWindDir').innerHTML = `<span class="material-symbols-outlined text-[14px] text-sky-600">navigation</span>${getWindDirection(data.wind.deg || 0)} • OpenWeather`;
            document.getElementById('metricPressure').textContent = `${current.pressure} hPa`;
            document.getElementById('metricVisibility').textContent = `${(data.visibility / 1000).toFixed(1)} km`;
            document.getElementById('metricClouds').textContent = `${cloudCover}%`;
            document.getElementById('barClouds').style.width = `${cloudCover}%`;
            document.getElementById('metricSunTimes').textContent = `${formatLocalTime(data.sys.sunrise, timezone)} / ${formatLocalTime(data.sys.sunset, timezone)}`;
            const rainAmount = data.rain && data.rain['1h'] ? data.rain['1h'] : 0;
            document.getElementById('metricPrecipitation').textContent = `${rainAmount.toFixed(1)} mm`;
            document.getElementById('barPrecipitation').style.width = `${clamp(rainAmount * 10, 0, 100)}%`;
            const hasRain = rainAmount > 0 || /rain|drizzle|thunderstorm/i.test(condition.main);
            const indoorAdvice = temperature >= 33 || humidity >= 85 || hasRain;
            document.getElementById('outsideDetails').textContent = hasRain
                ? `${condition.description} is reported now. Check local conditions before outdoor activities.`
                : `Current conditions: ${condition.description}, ${temperature}°C, ${humidity}% humidity, and ${windSpeed} m/s wind.`;
            document.getElementById('insideDetails').textContent = indoorAdvice
                ? 'Heat, humidity, or precipitation may make a sheltered activity more comfortable.'
                : 'Current conditions may allow for an indoor or outdoor activity.';
            const decision = document.getElementById('decisionMainPill');
            decision.className = indoorAdvice
                ? 'px-3.5 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-wider bg-amber-500 text-white shadow-md flex items-center gap-1.5'
                : 'px-3.5 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-wider bg-emerald-500 text-white shadow-md flex items-center gap-1.5';
            decision.innerHTML = indoorAdvice
                ? '<span class="material-symbols-outlined text-[15px]">warning</span> Indoor option may be more comfortable'
                : '<span class="material-symbols-outlined text-[15px]">check_circle</span> Outdoor conditions may be comfortable';

            renderProvinceList();
        }

        function clamp(value, min, max) {
            return Math.min(Math.max(value, min), max);
        }

        function getWeatherEmoji(iconCode) {
            const icons = {
                '01': '☀️', '02': '🌤️', '03': '⛅', '04': '☁️',
                '09': '🌧️', '10': '🌦️', '11': '⛈️', '13': '🌨️', '50': '🌫️'
            };
            return icons[iconCode.slice(0, 2)] || '🌡️';
        }

        function getWindDirection(degrees) {
            return ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'][Math.round(degrees / 45) % 8];
        }

        function formatLocalTime(unixSeconds, timezoneOffset) {
            return new Date((unixSeconds + timezoneOffset) * 1000).toISOString().slice(11, 16);
        }

        function formatLocalDate(unixSeconds, timezoneOffset) {
            return new Intl.DateTimeFormat('en-US', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                timeZone: 'UTC'
            }).format(new Date((unixSeconds + timezoneOffset) * 1000));
        }

        /* 4. 24-Hour Timeline Rendering */
        function renderHourlyTimeline(forecastItems = [], timezoneOffset = 0) {
            const container = document.getElementById('hourlyTimeline');
            container.innerHTML = '';
            const hours = forecastItems.length
                ? forecastItems.slice(0, 8).map(item => ({
                    time: formatLocalTime(item.dt, timezoneOffset),
                    temp: Math.round(item.main.temp),
                    icon: getWeatherEmoji(item.weather[0].icon),
                    pop: `${Math.round((item.pop || 0) * 100)}%`
                }))
                : [
                { time: "06:00", temp: 23, icon: "🌅", pop: "5%" },
                { time: "08:00", temp: 25, icon: "☀️", pop: "5%" },
                { time: "10:00", temp: 27, icon: "🌤️", pop: "10%" },
                { time: "12:00", temp: 30, icon: "☀️", pop: "15%" },
                { time: "14:00", temp: 31, icon: "⛅", pop: "20%" },
                { time: "16:00", temp: 29, icon: "🌤️", pop: "15%" },
                { time: "18:00", temp: 27, icon: "🌇", pop: "10%" },
                { time: "20:00", temp: 25, icon: "🌙", pop: "5%" },
                { time: "22:00", temp: 24, icon: "✨", pop: "5%" },
                { time: "00:00", temp: 23, icon: "🌌", pop: "0%" }
            ];

            hours.forEach((h, index) => {
                const isNow = index === 2; // highlight current time frame
                const chip = document.createElement('div');
                chip.className = `flex-shrink-0 flex flex-col items-center justify-between p-2.5 rounded-xl border min-w-[76px] transition ${
                    isNow 
                        ? 'bg-sky-50 border-sky-400 shadow-sm ring-1 ring-sky-300' 
                        : 'bg-slate-50/70 border-slate-200/80 hover:bg-slate-100/60'
                }`;

                chip.innerHTML = `
                    <span class="text-[10px] font-bold ${isNow ? 'text-sky-700' : 'text-slate-500'}">
                        ${isNow ? 'Now' : h.time}
                    </span>
                    <span class="text-xl my-1">${h.icon}</span>
                    <span class="text-xs font-black text-slate-800">${h.temp}°C</span>
                    <span class="text-[10px] font-medium text-sky-600 mt-1 flex items-center gap-0.5">
                        <span class="material-symbols-outlined text-[10px]">water_drop</span>${h.pop}
                    </span>
                `;
                container.appendChild(chip);
            });
        }

        /* 5. 5-Day Vietnam Forecast Strip */
        function renderForecastStrip(forecastItems = [], timezoneOffset = 0) {
            const container = document.getElementById('forecastStrip');
            container.innerHTML = '';
            const days = forecastItems.length
                ? buildDailyForecast(forecastItems, timezoneOffset)
                : [
                { day: "Mon", date: "Oct 19", icon: "⛅", hi: 30, lo: 23, desc: "Partly Cloudy" },
                { day: "Tue", date: "Oct 20", icon: "☀️", hi: 31, lo: 24, desc: "Sunny & Bright" },
                { day: "Wed", date: "Oct 21", icon: "🌦️", hi: 28, lo: 23, desc: "Light Shower" },
                { day: "Thu", date: "Oct 22", icon: "🌤️", hi: 29, lo: 22, desc: "Fresh Breeze" },
                { day: "Fri", date: "Oct 23", icon: "☀️", hi: 32, lo: 24, desc: "Clear Warm" }
            ];

            days.forEach((d, i) => {
                const box = document.createElement('div');
                box.className = `p-2.5 rounded-xl border text-center transition flex flex-col items-center justify-between ${
                    i === 0 ? 'bg-sky-50/60 border-sky-300' : 'bg-slate-50/80 border-slate-200/90 hover:bg-slate-100'
                }`;
                box.innerHTML = `
                    <span class="text-xs font-bold text-slate-800">${d.day}</span>
                    <span class="text-[10px] text-slate-400">${d.date}</span>
                    <span class="text-2xl my-1">${d.icon}</span>
                    <div class="text-xs font-bold text-slate-800">
                        ${d.hi}° <span class="text-[10px] font-normal text-slate-400">/ ${d.lo}°</span>
                    </div>
                    <span class="text-[9px] font-medium text-slate-500 mt-1 truncate max-w-full">${d.desc}</span>
                `;
                container.appendChild(box);
            });
        }

        function buildDailyForecast(items, timezoneOffset) {
            const grouped = new Map();
            items.forEach(item => {
                const localDate = new Date((item.dt + timezoneOffset) * 1000).toISOString().slice(0, 10);
                if (!grouped.has(localDate)) grouped.set(localDate, []);
                grouped.get(localDate).push(item);
            });

            return Array.from(grouped.entries()).slice(0, 5).map(([date, entries]) => {
                const midday = entries.find(item => new Date((item.dt + timezoneOffset) * 1000).getUTCHours() >= 11)
                    || entries[Math.floor(entries.length / 2)];
                const temperatures = entries.map(item => item.main.temp);
                const dayDate = new Date(`${date}T12:00:00Z`);
                return {
                    day: new Intl.DateTimeFormat('en-US', { weekday: 'short', timeZone: 'UTC' }).format(dayDate),
                    date: new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' }).format(dayDate),
                    icon: getWeatherEmoji(midday.weather[0].icon),
                    hi: Math.round(Math.max(...temperatures)),
                    lo: Math.round(Math.min(...temperatures)),
                    desc: midday.weather[0].description
                };
            });
        }

        /* 6. Filter and Search Handlers */
        function setRegionFilter(region) {
            currentRegionFilter = region;
            document.querySelectorAll('.region-chip').forEach(btn => {
                btn.className = "region-chip py-1 px-2 text-[11px] font-semibold rounded-lg bg-slate-200/80 text-slate-600 hover:bg-slate-200 text-center transition";
            });
            const activeBtn = document.getElementById(`rf-${region}`);
            if (activeBtn) {
                activeBtn.className = "region-chip active py-1 px-2 text-[11px] font-semibold rounded-lg bg-sky-600 text-white text-center transition shadow-sm";
            }
            renderProvinceList();
        }

        function filterProvinces() {
            const val = document.getElementById('sidebarSearch').value;
            const clearBtn = document.getElementById('clearSearchBtn');
            if (val.length > 0) {
                clearBtn.classList.remove('hidden');
            } else {
                clearBtn.classList.add('hidden');
            }
            renderProvinceList();
            scheduleGlobalLocationSearch(val);
        }

        function clearSearch() {
            document.getElementById('sidebarSearch').value = '';
            document.getElementById('globalSearchInput').value = '';
            document.getElementById('clearSearchBtn').classList.add('hidden');
            globalSearchRequest += 1;
            globalSearchResults = [];
            document.getElementById('locationSearchStatus').textContent = 'Search cities, towns, regions, or countries worldwide.';
            renderProvinceList();
        }

        function onGlobalSearch(query) {
            document.getElementById('sidebarSearch').value = query;
            filterProvinces();
        }

        function scheduleGlobalLocationSearch(query) {
            globalSearchRequest += 1;
            const requestId = globalSearchRequest;
            clearTimeout(globalSearchTimer);
            const trimmedQuery = query.trim();
            const status = document.getElementById('locationSearchStatus');
            if (trimmedQuery.length < 2) {
                globalSearchResults = [];
                status.textContent = 'Search cities, towns, regions, or countries worldwide.';
                renderProvinceList();
                return;
            }

            globalSearchResults = [];
            renderProvinceList();
            status.textContent = 'Searching worldwide places...';
            globalSearchTimer = setTimeout(
                () => void searchGlobalLocations(trimmedQuery, requestId),
                350
            );
        }

        async function searchGlobalLocations(query, requestId) {
            const url = new URL(GEOCODING_API_URL);
            url.searchParams.set('name', query);
            url.searchParams.set('count', '10');
            url.searchParams.set('language', 'en');
            url.searchParams.set('format', 'json');

            try {
                const response = await fetch(url, { cache: 'force-cache' });
                if (!response.ok) throw new Error(`Global place search failed (${response.status}).`);
                const result = await response.json();
                if (requestId !== globalSearchRequest) return;

                globalSearchResults = (Array.isArray(result.results) ? result.results : [])
                    .filter(location => (
                        typeof location.name === 'string'
                        && typeof location.country_code === 'string'
                        && Number.isFinite(location.latitude)
                        && Number.isFinite(location.longitude)
                    ))
                    .map(location => ({
                        name: location.name,
                        country: location.country || location.country_code,
                        countryCode: location.country_code.toUpperCase(),
                        admin1: location.admin1 || '',
                        latitude: location.latitude,
                        longitude: location.longitude,
                        geonameId: location.id,
                        featureCode: location.feature_code || '',
                        region: 'International',
                        temp: '--',
                        weather: 'Select to load current conditions',
                        icon: '🌐',
                        desc: [location.admin1, location.country].filter(Boolean).join(' • '),
                        outsideVerdict: '',
                        insideVerdict: '',
                        score: 0,
                        isGlobalSearchResult: true,
                    }))
                    .filter(location => !isWeatherLocationUnavailable(location));

                const status = document.getElementById('locationSearchStatus');
                status.textContent = globalSearchResults.length
                    ? `${globalSearchResults.length} worldwide places found.`
                    : 'No worldwide places found. Try a more specific name.';
                renderProvinceList();
            } catch (error) {
                if (requestId !== globalSearchRequest) return;
                console.error('Could not search worldwide locations.', error);
                document.getElementById('locationSearchStatus').textContent =
                    `Worldwide search failed: ${error.message}`;
            }
        }

        document.getElementById('globalSearchInput').addEventListener('keydown', event => {
            if (event.key !== 'Enter') return;
            const query = event.currentTarget.value.trim().toLowerCase();
            const match = WEATHER_LOCATIONS_DATA.find(province => province.name.toLowerCase() === query)
                || globalSearchResults.find(location => (
                    location.name.toLowerCase() === query
                    || `${location.name}, ${location.country}`.toLowerCase() === query
                ));
            if (!match) return;
            selectProvince(match);
        });

        function handleNavClick(tab) {
            const navBtnHome = document.getElementById('navBtnHome');
            const navBtnDash = document.getElementById('navBtnDash');
            if (tab === 'home') {
                navBtnHome.className = "px-3.5 py-1.5 text-xs font-semibold rounded-lg bg-sky-600/30 text-sky-300 border border-sky-500/40 shadow-sm flex items-center gap-1.5 transition";
                navBtnDash.className = "px-3.5 py-1.5 text-xs font-semibold rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition";
            } else {
                navBtnDash.className = "px-3.5 py-1.5 text-xs font-semibold rounded-lg bg-sky-600/30 text-sky-300 border border-sky-500/40 shadow-sm flex items-center gap-1.5 transition";
                navBtnHome.className = "px-3.5 py-1.5 text-xs font-semibold rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition";
            }
        }