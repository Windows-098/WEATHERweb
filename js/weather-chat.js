import {
    auth,
    authReady,
    firebaseApp,
    firebaseConfigured,
    onAuthStateChanged,
} from './firebase-auth.js';
import {
    collection,
    doc,
    getDocs,
    getFirestore,
    limit,
    orderBy,
    query,
    serverTimestamp,
    setDoc,
} from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js';

const db = firebaseApp ? getFirestore(firebaseApp) : null;

(() => {
    let cachedWeather = null;
    let weatherRefreshPromise = null;
    const chatHistory = [];
    let activeChatId = null;
    let currentUser = null;
    let isSending = false;
    let resolveAuthState;
    const authStateReady = new Promise(resolve => {
        resolveAuthState = resolve;
    });

    const widget = document.createElement('section');
    widget.className = 'weather-chat-widget';
    widget.setAttribute('aria-label', 'Weather assistant');

    const toggle = document.createElement('button');
    toggle.className = 'weather-chat-toggle';
    toggle.type = 'button';
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-controls', 'weatherChatPanel');
    toggle.textContent = '☁  Weather help';

    const panel = document.createElement('div');
    panel.className = 'weather-chat-panel';
    panel.id = 'weatherChatPanel';
    panel.hidden = true;

    const header = document.createElement('header');
    header.className = 'weather-chat-header';
    const headingGroup = document.createElement('div');
    const heading = document.createElement('h2');
    heading.className = 'weather-chat-heading';
    heading.textContent = 'Weather assistant';
    const subheading = document.createElement('p');
    subheading.className = 'weather-chat-subheading';
    subheading.textContent = 'Ask about weather or anything else';
    headingGroup.append(heading, subheading);

    const close = document.createElement('button');
    close.className = 'weather-chat-close';
    close.type = 'button';
    close.setAttribute('aria-label', 'Close weather chat');
    close.textContent = '×';
    header.append(headingGroup, close);

    const tabs = document.createElement('div');
    tabs.className = 'weather-chat-tabs';
    tabs.setAttribute('role', 'tablist');
    const chatTab = createTab('Chat', 'chat');
    const savedTab = createTab('Saved chats', 'saved');
    tabs.append(chatTab, savedTab);

    const accountStatus = document.createElement('div');
    accountStatus.className = 'weather-chat-account-status';
    accountStatus.setAttribute('role', 'status');

    const messages = document.createElement('div');
    messages.className = 'weather-chat-messages';
    messages.setAttribute('role', 'log');
    messages.setAttribute('aria-live', 'polite');
    messages.setAttribute('aria-relevant', 'additions');

    const suggestions = document.createElement('div');
    suggestions.className = 'weather-chat-suggestions';
    ['What is the weather?', 'Should I bring an umbrella?', 'Is it good outside?']
        .forEach(prompt => {
            const button = document.createElement('button');
            button.className = 'weather-chat-suggestion';
            button.type = 'button';
            button.textContent = prompt;
            button.addEventListener('click', () => sendMessage(prompt));
            suggestions.appendChild(button);
        });

    const form = document.createElement('form');
    form.className = 'weather-chat-form';
    const input = document.createElement('input');
    input.className = 'weather-chat-input';
    input.type = 'text';
    input.maxLength = 240;
    input.placeholder = 'Ask anything...';
    input.setAttribute('aria-label', 'Message the weather assistant');
    const send = document.createElement('button');
    send.className = 'weather-chat-send';
    send.type = 'submit';
    send.textContent = 'Send';
    form.append(input, send);

    const savedChats = document.createElement('div');
    savedChats.className = 'weather-chat-saved-list';
    savedChats.hidden = true;
    const newChat = document.createElement('button');
    newChat.className = 'weather-chat-new';
    newChat.type = 'button';
    newChat.textContent = 'Start a new chat';
    const savedChatList = document.createElement('div');
    savedChatList.className = 'weather-chat-saved-items';
    savedChats.append(newChat, savedChatList);

    panel.append(header, tabs, accountStatus, messages, suggestions, form, savedChats);
    widget.append(toggle, panel);
    document.body.appendChild(widget);

    renderConversation();
    updateAccountStatus();

    toggle.addEventListener('click', () => setOpen(panel.hidden));
    close.addEventListener('click', () => setOpen(false));
    chatTab.addEventListener('click', () => setView('chat'));
    savedTab.addEventListener('click', () => setView('saved'));
    newChat.addEventListener('click', startNewChat);
    form.addEventListener('submit', event => {
        event.preventDefault();
        sendMessage(input.value);
    });
    void initializeAuth();

    function createTab(label, view) {
        const button = document.createElement('button');
        button.className = 'weather-chat-tab';
        button.type = 'button';
        button.setAttribute('role', 'tab');
        button.setAttribute('aria-selected', String(view === 'chat'));
        button.textContent = label;
        return button;
    }

    async function initializeAuth() {
        if (!firebaseConfigured || !auth || !db) {
            updateAccountStatus();
            resolveAuthState(null);
            return;
        }

        try {
            await authReady;
            onAuthStateChanged(auth, user => {
                const previousUid = currentUser?.uid || null;
                currentUser = user;
                updateAccountStatus();
                if (previousUid !== (user?.uid || null)) {
                    activeChatId = null;
                    chatHistory.length = 0;
                    cachedWeather = null;
                    savedChatList.replaceChildren();
                    renderConversation();
                }
                resolveAuthState(user);
            });
        } catch (error) {
            accountStatus.textContent = `Sign-in status could not be loaded: ${error.message}`;
            resolveAuthState(null);
        }
    }

    function updateAccountStatus() {
        accountStatus.replaceChildren();
        const message = document.createElement('span');
        if (currentUser) {
            message.textContent = `Signed in as ${currentUser.displayName || currentUser.email || 'your account'}. Chats save automatically.`;
            accountStatus.appendChild(message);
            return;
        }

        message.textContent = firebaseConfigured
            ? 'General chat is temporary. Sign in to save chats and get weather answers.'
            : 'Sign-in is not configured. You can use general chat, but weather answers and saved chats require sign-in.';
        accountStatus.append(message);
        if (firebaseConfigured) {
            const login = document.createElement('a');
            login.href = 'login.html';
            login.textContent = 'Sign in';
            accountStatus.appendChild(login);
        }
    }

    function setView(view) {
        const showChat = view === 'chat';
        chatTab.setAttribute('aria-selected', String(showChat));
        savedTab.setAttribute('aria-selected', String(!showChat));
        messages.hidden = !showChat;
        suggestions.hidden = !showChat;
        form.hidden = !showChat;
        savedChats.hidden = showChat;
        if (!showChat) void loadSavedChats();
    }

    function renderConversation() {
        messages.replaceChildren();
        addMessage('assistant', 'Hi! I can answer questions about the weather or other topics.');
        for (const message of chatHistory) addMessage(message.role, message.content);
    }

    function startNewChat() {
        activeChatId = null;
        chatHistory.length = 0;
        renderConversation();
        setView('chat');
    }

    async function loadSavedChats() {
        savedChatList.replaceChildren();
        if (!currentUser || !db) {
            const hint = document.createElement('p');
            hint.textContent = 'Sign in to see chats saved to your account.';
            savedChatList.appendChild(hint);
            return;
        }

        try {
            const chatsQuery = query(
                collection(db, 'users', currentUser.uid, 'chats'),
                orderBy('updatedAt', 'desc'),
                limit(25)
            );
            const snapshot = await getDocs(chatsQuery);
            if (snapshot.empty) {
                const empty = document.createElement('p');
                empty.textContent = 'No saved chats yet. Your conversations will appear here.';
                savedChatList.appendChild(empty);
                return;
            }

            snapshot.forEach(chatDocument => {
                const data = chatDocument.data();
                const button = document.createElement('button');
                button.className = 'weather-chat-saved-item';
                button.type = 'button';
                button.textContent = data.title || 'Saved conversation';
                button.addEventListener('click', () => openSavedChat(chatDocument.id, data));
                savedChatList.appendChild(button);
            });
        } catch (error) {
            console.error('Could not load saved chats.', error);
            const failure = document.createElement('p');
            failure.textContent = `Could not load saved chats: ${error.message}`;
            savedChatList.appendChild(failure);
        }
    }

    function openSavedChat(chatId, data) {
        const savedMessages = Array.isArray(data.messages) ? data.messages : [];
        chatHistory.splice(0, chatHistory.length, ...savedMessages
            .filter(message => (
                message
                && ['user', 'assistant'].includes(message.role)
                && typeof message.content === 'string'
            ))
            .slice(-12)
            .map(message => ({ role: message.role, content: message.content })));
        activeChatId = chatId;
        renderConversation();
        setView('chat');
    }

    async function persistConversation() {
        if (!currentUser || !db || chatHistory.length === 0) return;

        const user = currentUser;
        const messagesToSave = chatHistory.slice(-12);
        const title = messagesToSave.find(message => message.role === 'user')?.content.slice(0, 240)
            || 'Weather chat';
        const chatsCollection = collection(db, 'users', user.uid, 'chats');
        const isNewChat = !activeChatId;
        const chatDocument = isNewChat
            ? doc(chatsCollection)
            : doc(db, 'users', user.uid, 'chats', activeChatId);
        if (isNewChat) activeChatId = chatDocument.id;

        const data = {
            title,
            messages: messagesToSave,
            updatedAt: serverTimestamp(),
        };
        if (isNewChat) data.createdAt = serverTimestamp();

        try {
            await setDoc(chatDocument, data, { merge: true });
            updateAccountStatus();
        } catch (error) {
            console.error('Could not save chat to Firestore.', error);
            accountStatus.textContent = `This chat could not be saved: ${error.message}`;
        }
    }

    function setOpen(open) {
        panel.hidden = !open;
        toggle.setAttribute('aria-expanded', String(open));
        if (open) input.focus();
        else toggle.focus();
    }

    function sendMessage(text) {
        const question = text.trim();
        if (!question || isSending) return;
        addMessage('user', question);
        input.value = '';
        isSending = true;
        send.disabled = true;
        handleUserMessage(question)
            .catch(async error => {
                console.error('Weather assistant request failed.', error);
                const failedWeatherLocation = error.weatherLocation
                    ? ` for ${error.weatherLocation}`
                    : '';
                const message = error.name === 'WeatherRefreshError'
                    ? `Oh, I’m so, so sorry—I tried three times to find the weather${failedWeatherLocation}, but the answer never made its way back. I know even a small forecast can feel like a little handrail while you plan your day, and I’m sorry I couldn’t give you that comfort this time. Please give it a little while and try again; I’ll be right here, ready to look with you.`
                    : error.name === 'SignInRequiredError'
                        ? 'Please sign in before asking for weather information.'
                        : error.name === 'LocationNotFoundError'
                            ? 'I couldn’t find that place in the global location database. Try a nearby city, town, or region.'
                        : 'I’m sorry, the AI assistant is temporarily unavailable. Please try again in a moment.';
                addMessage('assistant', message);
                if (chatHistory[chatHistory.length - 1]?.role === 'user') {
                    chatHistory.push({ role: 'assistant', content: message });
                    if (chatHistory.length > 12) chatHistory.shift();
                    await persistConversation();
                }
            })
            .finally(() => {
                isSending = false;
                send.disabled = false;
            });
    }

    async function handleUserMessage(question) {
        await authStateReady;
        const requiresWeather = isWeatherQuestion(question);
        if (requiresWeather && !currentUser) {
            addMessage('assistant', 'Please sign in to get weather answers. General questions are still available while signed out.');
            return;
        }

        chatHistory.push({ role: 'user', content: question });
        if (chatHistory.length > 12) chatHistory.shift();
        await persistConversation();

        const reply = await answerQuestion(question);
        chatHistory.push({ role: 'assistant', content: reply });
        if (chatHistory.length > 12) chatHistory.shift();
        addMessage('assistant', reply);
        await persistConversation();
    }

    function isWeatherQuestion(question) {
        return /\b(weather|forecast|temperature|temp|rain|raining|umbrella|precipitation|snow|wind|humidity|humid|sunny|cloudy|storm|thunder|drizzle|outside|outdoors|feels like|hot|cold|warm|degrees|celsius|fahrenheit|wear today|weather conditions|weather today|weather in)\b/i
            .test(question);
    }

    function addMessage(role, text) {
        const message = document.createElement('div');
        message.className = `weather-chat-message weather-chat-message-${role}`;
        message.textContent = text;
        messages.appendChild(message);
        messages.scrollTop = messages.scrollHeight;
    }

    function readText(ids) {
        for (const id of ids) {
            const element = document.getElementById(id);
            const value = element?.textContent?.trim();
            if (value) return value;
        }
        return '';
    }

    function getWeather() {
        const location = readText(['heroCity', 'heroCityName']);
        if (cachedWeather && cachedWeather.location === location) return cachedWeather;
        const temperatureText = readText(['heroTemp', 'heroTempDegree']);
        const temperatureMatch = temperatureText.match(/-?\d+(?:\.\d+)?/);
        const condition = readText(['heroDesc', 'heroConditionDesc']);
        const humidityText = readText(['valHumidity', 'metricHumidity']);
        const windText = readText(['valWind', 'metricWindSpeed']);
        const rainText = readText(['valRain', 'metricPrecipitation']);
        return {
            location: location && !/select a location/i.test(location) ? location : '',
            temperature: temperatureMatch ? Number(temperatureMatch[0]) : null,
            condition: condition && !/select to load|--/i.test(condition) ? condition : '',
            humidity: Number.parseFloat(humidityText),
            wind: Number.parseFloat(windText),
            windText,
            rain: Number.parseFloat(rainText),
            rainText,
        };
    }

    function hasCompleteWeather(weather) {
        return Boolean(weather?.location && weather.condition)
            && Number.isFinite(weather.temperature)
            && Number.isFinite(weather.humidity)
            && Number.isFinite(weather.wind)
            && Number.isFinite(weather.rain);
    }

    function getSelectedLocation() {
        const label = readText(['heroCity', 'heroCityName']);
        const city = label.split(',')[0].trim();
        if (!city) throw new Error('No weather location is selected.');

        const internationalLocations = typeof INTERNATIONAL_WEATHER_LOCATIONS === 'undefined'
            ? []
            : INTERNATIONAL_WEATHER_LOCATIONS;
        const internationalLocation = internationalLocations.find(
            location => location.name.toLowerCase() === city.toLowerCase()
        );
        const cityElement = document.getElementById('heroCityName');
        const latitude = Number(cityElement?.dataset?.latitude);
        const longitude = Number(cityElement?.dataset?.longitude);
        const countryCode = internationalLocation?.countryCode
            || cityElement?.dataset?.countryCode
            || 'VN';

        return {
            label,
            query: `${city},${countryCode}`,
            name: city,
            country: internationalLocation?.country || label.split(',').slice(1).join(',').trim() || 'Vietnam',
            countryCode,
            ...(Number.isFinite(latitude) && Number.isFinite(longitude) ? { latitude, longitude } : {}),
            ...(Number.isInteger(Number(cityElement?.dataset?.geonameId))
                ? { geonameId: Number(cityElement.dataset.geonameId) }
                : {}),
        };
    }

    function getQuestionLocation(question) {
        const normalizedQuestion = normalizeLocationName(question);
        if (!normalizedQuestion) return null;

        const locations = new Map();
        const dashboardLocations = typeof WEATHER_LOCATIONS_DATA === 'undefined'
            ? []
            : WEATHER_LOCATIONS_DATA;
        for (const location of dashboardLocations) {
            if (
                typeof isWeatherLocationUnavailable === 'function'
                && isWeatherLocationUnavailable(location)
            ) {
                continue;
            }
            locations.set(location.name, {
                name: location.name,
                country: location.country || 'Vietnam',
                countryCode: location.countryCode || 'VN',
            });
        }

        const locationNames = typeof WEATHER_LOCATION_NAMES === 'undefined'
            ? []
            : WEATHER_LOCATION_NAMES;
        for (const name of locationNames) {
            if (locations.has(name)) continue;
            const internationalLocation = typeof INTERNATIONAL_WEATHER_LOCATIONS === 'undefined'
                ? null
                : INTERNATIONAL_WEATHER_LOCATIONS.find(location => location.name === name);
            const location = {
                name,
                country: internationalLocation?.country || 'Vietnam',
                countryCode: internationalLocation?.countryCode || 'VN',
            };
            if (
                typeof isWeatherLocationUnavailable === 'function'
                && isWeatherLocationUnavailable(location)
            ) {
                continue;
            }
            locations.set(name, location);
        }

        const internationalLocations = typeof INTERNATIONAL_WEATHER_LOCATIONS === 'undefined'
            ? []
            : INTERNATIONAL_WEATHER_LOCATIONS;
        for (const location of internationalLocations) {
            if (
                !locations.has(location.name)
                && (
                    typeof isWeatherLocationUnavailable !== 'function'
                    || !isWeatherLocationUnavailable(location)
                )
            ) {
                locations.set(location.name, location);
            }
        }

        const aliases = {
            'Ha Noi': ['Hanoi'],
            'Ho Chi Minh City': ['Ho Chi Minh', 'Saigon', 'HCMC'],
        };
        const candidates = Array.from(locations.values())
            .flatMap(location => [location.name, ...(aliases[location.name] || [])]
                .map(name => ({ location, normalizedName: normalizeLocationName(name) })))
            .sort((left, right) => right.normalizedName.length - left.normalizedName.length);
        const paddedQuestion = ` ${normalizedQuestion} `;
        const match = candidates.find(({ normalizedName }) => (
            paddedQuestion.includes(` ${normalizedName} `)
        ));
        if (!match) return null;

        return {
            label: `${match.location.name}, ${match.location.country || 'Vietnam'}`,
            query: `${match.location.name},${match.location.countryCode || 'VN'}`,
            name: match.location.name,
            country: match.location.country || 'Vietnam',
            countryCode: match.location.countryCode || 'VN',
        };
    }

    function normalizeLocationName(value) {
        return value.normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, ' ')
            .trim();
    }

    function getWeatherForLocation(location) {
        if (cachedWeather?.location === location.label) return cachedWeather;
        if (getSelectedLocation().query.toLowerCase() === location.query.toLowerCase()) {
            return getWeather();
        }
        return null;
    }

    async function resolveQuestionLocation(question) {
        const knownLocation = getQuestionLocation(question);
        if (knownLocation) return knownLocation;

        const searchTerm = extractQuestionLocation(question);
        if (!searchTerm) return getSelectedLocation();
        if (typeof GEOCODING_API_URL === 'undefined' || !GEOCODING_API_URL) {
            throw new Error('Global location search is not configured.');
        }

        const url = new URL(GEOCODING_API_URL);
        url.searchParams.set('name', searchTerm);
        url.searchParams.set('count', '10');
        url.searchParams.set('language', 'en');
        url.searchParams.set('format', 'json');
        const response = await fetch(url, { cache: 'force-cache' });
        if (!response.ok) {
            const error = new Error(`Global place search failed (${response.status}).`);
            error.name = 'WeatherLookupError';
            throw error;
        }

        const result = await response.json();
        const location = (Array.isArray(result.results) ? result.results : [])
            .find(candidate => (
                typeof candidate.name === 'string'
                && typeof candidate.country_code === 'string'
                && Number.isFinite(candidate.latitude)
                && Number.isFinite(candidate.longitude)
                && (
                    typeof isWeatherLocationUnavailable !== 'function'
                    || !isWeatherLocationUnavailable({
                        name: candidate.name,
                        countryCode: candidate.country_code.toUpperCase(),
                        geonameId: candidate.id,
                    })
                )
            ));
        if (!location) {
            const error = new Error(`No supported weather location matched "${searchTerm}".`);
            error.name = 'LocationNotFoundError';
            throw error;
        }

        const countryCode = location.country_code.toUpperCase();
        return {
            name: location.name,
            country: location.country || countryCode,
            countryCode,
            admin1: location.admin1 || '',
            latitude: location.latitude,
            longitude: location.longitude,
            geonameId: location.id,
            featureCode: location.feature_code || '',
            label: [location.name, location.admin1, location.country].filter(Boolean).join(', '),
            query: `${location.name},${countryCode}`,
        };
    }

    function extractQuestionLocation(question) {
        const placePatterns = [
            /\b(?:weather|forecast|temperature|temp|rain(?:ing)?|umbrella|precipitation|snow|wind|humidity|humid|sunny|cloudy|storm|thunder|drizzle|outside|outdoors|feels like|hot|cold|warm|degrees|celsius|fahrenheit)\b.*?\b(?:in|at)\s+([A-Za-zÀ-ÿ0-9][A-Za-zÀ-ÿ0-9\s,.'-]{1,80})/i,
            /\b(?:weather|forecast|temperature|conditions?|umbrella)\s+for\s+([A-Za-zÀ-ÿ0-9][A-Za-zÀ-ÿ0-9\s,.'-]{1,80})/i,
        ];
        const match = placePatterns.map(pattern => question.match(pattern)).find(Boolean);
        if (!match) return '';

        return match[1]
            .replace(/\s+\b(?:for|on)\s+(?:today|tomorrow|tonight|now|currently|this morning|this afternoon|this evening|this weekend|next week)\b.*$/i, '')
            .replace(/\b(?:today|tomorrow|tonight|currently|right now|this morning|this afternoon|this evening|this weekend|next week)\b.*$/i, '')
            .trim()
            .replace(/[,.]+$/, '');
    }

    async function fetchCurrentWeather(location) {
        if (typeof WEATHER_API_URL === 'undefined' || !WEATHER_API_URL) {
            throw new Error('Weather service is not configured.');
        }

        const weatherUrl = new URL(WEATHER_API_URL);
        if (Number.isFinite(location.latitude) && Number.isFinite(location.longitude)) {
            weatherUrl.searchParams.set('lat', String(location.latitude));
            weatherUrl.searchParams.set('lon', String(location.longitude));
        } else {
            weatherUrl.searchParams.set('q', location.query);
        }
        const response = await fetch(weatherUrl, { cache: 'no-store' });
        if (!response.ok) {
            const error = new Error(`Weather request failed (${response.status}).`);
            error.status = response.status;
            throw error;
        }

        const data = await response.json();
        const temperature = data.main?.temp;
        const humidity = data.main?.humidity;
        const wind = data.wind?.speed;
        const condition = data.weather?.[0]?.description;
        const rain = data.rain?.['1h'] ?? 0;
        if (
            !Number.isFinite(temperature)
            || !Number.isFinite(humidity)
            || !Number.isFinite(wind)
            || !Number.isFinite(rain)
            || typeof condition !== 'string'
            || !condition
        ) {
            throw new Error('Weather response is missing required values.');
        }

        const cityName = data.name || location.label;
        cachedWeather = {
            location: location.label || cityName,
            temperature,
            condition,
            humidity,
            wind,
            windText: `${wind} m/s`,
            rain,
            rainText: `${rain.toFixed(1)} mm`,
        };
        return cachedWeather;
    }

    async function refreshWeatherWithRetries(location) {
        if (weatherRefreshPromise?.location === location.label) {
            return weatherRefreshPromise.promise;
        }

        const promise = (async () => {
            let lastError;
            for (let attempt = 0; attempt < 3; attempt += 1) {
                try {
                    return await fetchCurrentWeather(location);
                } catch (error) {
                    lastError = error;
                    if (attempt < 2) {
                        await new Promise(resolve => setTimeout(resolve, 500 * (2 ** attempt)));
                    }
                }
            }
            if (
                lastError?.status === 404
                && typeof markWeatherLocationUnavailable === 'function'
            ) {
                markWeatherLocationUnavailable(location);
            }
            throw lastError;
        })();

        weatherRefreshPromise = { location: location.label, promise };
        try {
            return await promise;
        } finally {
            if (weatherRefreshPromise?.promise === promise) weatherRefreshPromise = null;
        }
    }

    async function answerQuestion(question) {
        await authStateReady;
        const user = currentUser;
        const requiresWeather = isWeatherQuestion(question);
        const location = requiresWeather ? await resolveQuestionLocation(question) : null;
        let weather = requiresWeather ? getWeatherForLocation(location) : null;
        if (requiresWeather && !hasCompleteWeather(weather)) {
            try {
                weather = await refreshWeatherWithRetries(location);
            } catch (error) {
                error.name = 'WeatherRefreshError';
                error.weatherLocation = location.label || location.name;
                throw error;
            }
        }
        if (!user || !hasCompleteWeather(weather)) weather = null;

        if (typeof WEATHER_API_URL === 'undefined' || !WEATHER_API_URL) {
            throw new Error('Chat service is not configured.');
        }
        const chatApiUrl = WEATHER_API_URL.replace(/\/weather\/?$/, '/chat');
        if (chatApiUrl === WEATHER_API_URL) throw new Error('Chat service is not configured.');

        const headers = { 'Content-Type': 'application/json' };
        if (user) headers.Authorization = `Bearer ${await user.getIdToken()}`;
        const requestBody = JSON.stringify({
            messages: chatHistory.slice(-12),
            weather,
        });
        let response = await fetch(chatApiUrl, {
            method: 'POST',
            headers,
            body: requestBody,
        });
        let result = await response.json();
        if (response.status === 401 && result.requiresSignIn && user) {
            headers.Authorization = `Bearer ${await user.getIdToken(true)}`;
            response = await fetch(chatApiUrl, {
                method: 'POST',
                headers,
                body: requestBody,
            });
            result = await response.json();
        }
        if (response.status === 401 && result.requiresSignIn) {
            const error = new Error('Sign-in is required for weather assistance.');
            error.name = 'SignInRequiredError';
            throw error;
        }
        if (!response.ok || typeof result.reply !== 'string' || !result.reply.trim()) {
            throw new Error('AI assistant request failed.');
        }
        return result.reply.trim();
    }
})();
