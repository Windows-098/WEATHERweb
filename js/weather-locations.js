const WEATHER_API_URL = 'https://weather-api.weatherdomain.workers.dev/weather';
const GEOCODING_API_URL = 'https://geocoding-api.open-meteo.com/v1/search';
const UNAVAILABLE_WEATHER_LOCATION_STORAGE_KEY = 'weatherUnavailableLocationKeys';
const UNAVAILABLE_WEATHER_LOCATION_KEYS = new Set(readUnavailableWeatherLocationKeys());

function readUnavailableWeatherLocationKeys() {
    const stored = localStorage.getItem(UNAVAILABLE_WEATHER_LOCATION_STORAGE_KEY);
    if (!stored) return [];

    try {
        const keys = JSON.parse(stored);
        if (Array.isArray(keys) && keys.every(key => typeof key === 'string')) return keys;
        throw new Error('Stored unavailable-location data is invalid.');
    } catch (error) {
        console.error('Could not read unavailable weather locations.', error);
        return [];
    }
}

function normalizeWeatherLocationName(name) {
    return name.normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, ' ')
        .trim();
}

function getWeatherLocationKeys(location) {
    const keys = [`name:${normalizeWeatherLocationName(location.name)}|${(location.countryCode || '').toUpperCase()}`];
    if (Number.isInteger(location.geonameId)) keys.push(`id:${location.geonameId}`);
    return keys;
}

function isWeatherLocationUnavailable(location) {
    return getWeatherLocationKeys(location).some(key => UNAVAILABLE_WEATHER_LOCATION_KEYS.has(key));
}

function markWeatherLocationUnavailable(location) {
    for (const key of getWeatherLocationKeys(location)) {
        UNAVAILABLE_WEATHER_LOCATION_KEYS.add(key);
    }
    try {
        localStorage.setItem(
            UNAVAILABLE_WEATHER_LOCATION_STORAGE_KEY,
            JSON.stringify(Array.from(UNAVAILABLE_WEATHER_LOCATION_KEYS))
        );
    } catch (error) {
        console.error('Could not persist unavailable weather location.', error);
    }
}

const INTERNATIONAL_WEATHER_LOCATIONS = [
    { name: 'Tokyo', country: 'Japan', countryCode: 'JP', icon: '🇯🇵' },
    { name: 'Seoul', country: 'South Korea', countryCode: 'KR', icon: '🇰🇷' },
    { name: 'Bangkok', country: 'Thailand', countryCode: 'TH', icon: '🇹🇭' },
    { name: 'Singapore', country: 'Singapore', countryCode: 'SG', icon: '🇸🇬' },
    { name: 'Jakarta', country: 'Indonesia', countryCode: 'ID', icon: '🇮🇩' },
    { name: 'Kuala Lumpur', country: 'Malaysia', countryCode: 'MY', icon: '🇲🇾' },
    { name: 'Manila', country: 'Philippines', countryCode: 'PH', icon: '🇵🇭' },
    { name: 'Phnom Penh', country: 'Cambodia', countryCode: 'KH', icon: '🇰🇭' },
    { name: 'Vientiane', country: 'Laos', countryCode: 'LA', icon: '🇱🇦' },
    { name: 'Beijing', country: 'China', countryCode: 'CN', icon: '🇨🇳' },
    { name: 'Hong Kong', country: 'Hong Kong', countryCode: 'HK', icon: '🇭🇰' },
    { name: 'Taipei', country: 'Taiwan', countryCode: 'TW', icon: '🇹🇼' },
    { name: 'New Delhi', country: 'India', countryCode: 'IN', icon: '🇮🇳' },
    { name: 'Sydney', country: 'Australia', countryCode: 'AU', icon: '🇦🇺' },
    { name: 'London', country: 'United Kingdom', countryCode: 'GB', icon: '🇬🇧' },
    { name: 'Paris', country: 'France', countryCode: 'FR', icon: '🇫🇷' },
    { name: 'New York', country: 'United States', countryCode: 'US', icon: '🇺🇸' },
    { name: 'Los Angeles', country: 'United States', countryCode: 'US', icon: '🇺🇸' },
    { name: 'Toronto', country: 'Canada', countryCode: 'CA', icon: '🇨🇦' },
    { name: 'Dubai', country: 'United Arab Emirates', countryCode: 'AE', icon: '🇦🇪' }
];