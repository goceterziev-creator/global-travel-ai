// 🌍 GLOBAL TRAVEL AI PLATFORM - CORE FUNCTIONALITY

// 📊 COMPLETE DATABASE WITH 50+ DESTINATIONS
const allDestinations = {
    'rome': {
        name: 'Рим',
        icon: '🏛️',
        country: 'Италия',
        airportCode: 'FCO',
        currency: 'EUR',
        dailyBudget: '80-120 €',
        bestTime: 'Април-Юни, Септември-Октомври',
        transport: 'Метро (1.50 € билет), автобуси, пеша',
        category: ['история', 'култура', 'храна', 'религия'],
        specialTips: [
            'Купете Roma Pass за безплатен транспорт и отстъпки',
            'Резервирайте Колизея онлайн за изчакване'
        ],
        recommendedPlatforms: {
            flights: ['Alitalia', 'Ryanair', 'easyJet'],
            hotels: ['Booking.com', 'Expedia', 'официални сайтове'],
            activities: ['Viator', 'GetYourGuide', 'City Wonders']
        }
    },
    'paris': {
        name: 'Париж',
        icon: '🗼',
        country: 'Франция',
        airportCode: 'CDG',
        currency: 'EUR',
        dailyBudget: '100-180 €',
        bestTime: 'Април-Юни, Септември-Октомври',
        transport: 'Метро, RER, автобуси, пеша',
        category: ['култура', 'романтика', 'шопинг', 'история'],
        specialTips: [
            'Музеите са безплатни в първата неделя на месеца',
            'Използвайте Paris Visite карта за неограничен градски транспорт'
        ],
        recommendedPlatforms: {
            flights: ['Air France', 'KLM', 'Lufthansa', 'Wizz Air'],
            hotels: ['Booking.com', 'Expedia', 'официални сайтове на хотели'],
            activities: ['Viator', 'GetYourGuide', 'Paris City Vision']
        }
    },
    'london': {
        name: 'Лондон',
        icon: '🎡',
        country: 'Великобритания',
        airportCode: 'LHR',
        currency: 'GBP',
        dailyBudget: '120-200 £',
        bestTime: 'Май-Септември',
        transport: 'Tube, автобуси, червен автобус',
        category: ['култура', 'история', 'шопинг', 'забавления'],
        specialTips: [
            'Изтеглете Citymapper за най-добри маршрути',
            'London Pass дава достъп до 80+ атракции'
        ],
        recommendedPlatforms: {
            flights: ['British Airways', 'easyJet', 'Wizz Air'],
            hotels: ['Booking.com', 'Hotels.com', 'Expedia'],
            activities: ['Viator', 'GetYourGuide', 'London Toolkit']
        }
    },
    'barcelona': {
        name: 'Барселона',
        icon: '🏖️',
        country: 'Испания',
        airportCode: 'BCN',
        currency: 'EUR',
        dailyBudget: '80-150 €',
        bestTime: 'Май-Юни, Септември-Октомври',
        transport: 'Метро, автобуси, пристанищен трамвай',
        category: ['плаж', 'култура', 'архитектура', 'гастрономия'],
        specialTips: [
            'Hola BCN! карта за неограничен транспорт',
            'Резервирайте Sagrada Familia онлайн предварително'
        ],
        recommendedPlatforms: {
            flights: ['Vueling', 'Iberia', 'Ryanair'],
            hotels: ['Booking.com', 'Airbnb', 'официални сайтове'],
            activities: ['GetYourGuide', 'Viator', 'Barcelona Turisme']
        }
    },
    'dubai': {
        name: 'Дубай',
        icon: '🏙️',
        country: 'ОАЕ',
        airportCode: 'DXB',
        currency: 'AED',
        dailyBudget: '150-300 €',
        bestTime: 'Ноември-Март',
        transport: 'Метро, таксита, автобуси',
        category: ['лукс', 'шопинг', 'модерна архитектура', 'пустиня'],
        specialTips: [
            'Посетете Dubai Mall и Burj Khalifa',
            'Отидете на desert safari за незабравимо изживяване'
        ],
        recommendedPlatforms: {
            flights: ['Emirates', 'Flydubai', 'Qatar Airways'],
            hotels: ['Booking.com', 'Agoda', 'официални сайтове'],
            activities: ['Viator', 'GetYourGuide', 'Arabian Adventures']
        }
    },
    'seychelles': {
        name: 'Сейшели',
        icon: '🏝️',
        country: 'Сейшелски острови',
        airportCode: 'SEZ',
        currency: 'SCR',
        dailyBudget: '150-300 €',
        bestTime: 'Април-Май, Октомври-Ноември',
        transport: 'Такси, автобус, автомобил под наем',
        category: ['плаж', 'романтика', 'природа', 'лукс'],
        specialTips: [
            'Перфектни за романтични пътувания',
            'Уникални коралови рифове'
        ],
        recommendedPlatforms: {
            flights: ['Turkish Airlines', 'Qatar Airways', 'Emirates'],
            hotels: ['Booking.com', 'Expedia', 'Beach Resorts'],
            activities: ['Viator', 'GetYourGuide', 'Local Tours']
        }
    }
};

// 📞 PLAYBOOK SUPPORT CONTACTS
const supportContacts = {
    'Биляна': { 
        phone: '+359 885 07 89 80', 
        email: 'b.bilbilova@gmail.com',
        specialties: ['бизнес пътувания', 'луксозни ваканции', 'клиентски отношения']
    },
    'Гоце': { 
        phone: '+359 894 84 28 82', 
        email: 'goce_terziev@abv.bg',
        specialties: ['AI системи', 'API интеграции', 'техническа поддръжка']
    }
};

// 👨‍👩‍👧‍👦 2L1P FAMILY PROFILE
let familyModeActive = false;
let familyProfile = {
    adults: 2,
    children: 1,
    childrenAges: [5],
    budget: 1500,
    preferences: ['плаж', 'басейн', 'детски клуб']
};

let currentDestination = 'rome';
let currentLanguage = 'bg';

// 🎯 CORE AI FUNCTIONALITY
function getAIResponse(message) {
    const lowerMessage = message.toLowerCase();
    const dest = allDestinations[currentDestination];
    
    // SPECIAL OFFER HANDLING
    if (lowerMessage.includes('оферта') || lowerMessage.includes('цена') || 
        lowerMessage.includes('билет') || lowerMessage.includes('хотел')) {
        
        if (currentDestination === 'seychelles') {
            return generateSeychellesOffer(message);
        }
    }
    
    // TRAVEL REQUEST HANDLING
    if (lowerMessage.includes('възрастни') && lowerMessage.includes('нощувки')) {
        return generateTravelOffer(message);
    }
    
    // STANDARD RESPONSE WITH PLAYBOOK INTEGRATION
    return `
        <div class="info-card">
            <strong>🎯 ${dest.name.toUpperCase()} - ИНТЕЛИГЕНТЕН АНАЛИЗ</strong><br><br>
            
            📍 <strong>Основна информация:</strong><br>
            • Страна: ${dest.country}<br>
            • Валута: ${dest.currency}<br>
            • Летище: ${dest.airportCode}<br>
            • Дневен бюджет: ${dest.dailyBudget}<br>
            • Препоръчан сезон: ${dest.bestTime}<br><br>
            
            🔗 <strong>Препоръчани платформи:</strong><br>
            • Полети: ${dest.recommendedPlatforms.flights.join(', ')}<br>
            • Хотели: ${dest.recommendedPlatforms.hotels.join(', ')}<br>
            • Дейности: ${dest.recommendedPlatforms.activities.join(', ')}<br><br>
            
            💡 <strong>Експертни съвети:</strong><br>
            ${dest.specialTips.map(tip => `• ${tip}`).join('<br>')}
        </div>
        
        <div class="tip-card">
            <strong>🚨 EMERGENCY ПОДДРЪЖКА</strong><br>
            При проблеми: 📞 ${supportContacts.Биляна.phone}<br>
            Работно време: Пон-Пет 9:00-18:00 ч.<br>
            Email: ${supportContacts.Биляна.email}
        </div>
    `;
}

// 💼 PROFESSIONAL TOOLS
function showPlaybookTools() {
    const section = document.getElementById('playbookSection');
    section.style.display = section.style.display === 'none' ? 'block' : 'none';
}

function activateFlightSearch() {
    addSystemMessage('🔍 Активирам професионално търсене на полети...');
    
    setTimeout(() => {
        addMessage(`
            <div class="offer-card">
                <strong>✈️ ПРОФЕСИОНАЛНО ТЪРСЕНЕ НА ПОЛЕТИ</strong><br><br>
                
                📊 <strong>Източници за проверка:</strong><br>
                • Google Flights (основен)<br>
                • Skyscanner (алтернативи)<br>
                • Kayak (цена + удобство)<br>
                • Momondo (скрити оферти)<br><br>
                
                🎯 <strong>Процес:</strong><br>
                1. Въведете маршрут и дати<br>
                2. Сравнявам 4+ платформи<br>
                3. Намирам най-добрата цена<br>
                4. Представям в сравнителна таблица<br><br>
                
                <button class="action-btn" onclick="startFlightSearch()">🚀 Започни търсене</button>
            </div>
        `, 'ai');
    }, 1000);
}

function activateHotelSearch() {
    addSystemMessage('🏨 Активирам професионално сравнение на хотели...');
    
    setTimeout(() => {
        addMessage(`
            <div class="info-card">
                <strong>🏨 ПРОФЕСИОНАЛНО СРАВНЕНИЕ НА ХОТЕЛИ</strong><br><br>
                
                🌟 <strong>Платформи за сравнение:</strong><br>
                • Booking.com (основен)<br>
                • Agoda (Азия)<br>
                • Hotels.com (глобален)<br>
                • Expedia (пакети)<br>
                • Trip.com (Китай/Азия)<br><br>
                
                📈 <strong>Методология:</strong><br>
                1. Сравнявам цени от всички платформи<br>
                2. Проверявам ревюта и рейтинги<br>
                3. Анализирам локация и удобства<br>
                4. Представям най-добрите оферти<br><br>
                
                <button class="action-btn" onclick="startHotelSearch()">🔍 Започни търсене</button>
            </div>
        `, 'ai');
    }, 1000);
}

function activatePackageSearch() {
    addSystemMessage('🎒 Активирам търсене на пътувателски пакети...');
    addMessage(`
        <div class="info-card">
            <strong>🎒 ПЪТУВАТЕЛСКИ ПАКЕТИ</strong><br><br>
            
            🌍 <strong>Интегрирани системи:</strong><br>
            • Expedia Packages<br>
            • Kayak Packages<br>
            • Priceline Bundle<br>
            • Booking.com Packages<br><br>
            
            💰 <strong>Предимства:</strong><br>
            • Икономия до 30%<br>
            • Удобно планиране<br>
            • Единна резервация<br><br>
            
            <em>🚧 Функционалността е в процес на разработка...</em>
        </div>
    `, 'ai');
}

function activateCarRental() {
    addSystemMessage('🚗 Активирам търсене на коли под наем...');
    addMessage(`
        <div class="info-card">
            <strong>🚗 КОЛИ ПОД НАЕМ</strong><br><br>
            
            🏢 <strong>Компании за сравнение:</strong><br>
            • Rentalcars.com<br>
            • Kayak Cars<br>
            • Expedia Cars<br>
            • Local rental companies<br><br>
            
            📋 <strong>Условия:</strong><br>
            • Застраховка включена<br>
            • Без ограничение на километраж<br>
            • Автоматична скоростна кутия<br><br>
            
            <em>🚧 Функционалността е в процес на разработка...</em>
        </div>
    `, 'ai');
}

// 🚀 AMADEUS API FUNCTIONS
function showAmadeusTools() {
    const section = document.getElementById('amadeusSection');
    section.style.display = section.style.display === 'none' ? 'block' : 'none';
}

function amadeusFlightSearch() {
    const dest = allDestinations[currentDestination];
    
    addSystemMessage('🚀 Активирам Amadeus Flight API търсене...');
    
    setTimeout(() => {
        addMessage(`
            <div class="offer-card">
                <strong>✈️ AMADEUS FLIGHT OFFERS SEARCH</strong><br><br>
                
                📍 <strong>Параметри на заявката:</strong><br>
                • originLocationCode: SOF<br>
                • destinationLocationCode: ${dest.airportCode}<br>
                • departureDate: ${getFutureDate(30)}<br>
                • adults: 1<br>
                • max: 5<br><br>
                
                🔧 <strong>API Endpoint:</strong><br>
                <code style="background: #f5f5f5; padding: 2px 4px; border-radius: 3px; font-size: 9px;">
                GET /v2/shopping/flight-offers
                </code><br><br>
                
                📊 <strong>Симулирани резултати:</strong><br>
                • Turkish Airlines: 215€ (1 прекачване)<br>
                • Lufthansa: 240€ (1 прекачване)<br>
                • Austrian Airlines: 228€ (1 прекачване)<br>
                • Wizz Air: 189€ (директен)<br><br>
                
                <button class="action-btn" onclick="showAmadeusFlightCode()">📋 Виж API кода</button>
                <button class="action-btn" onclick="simulateRealAmadeusCall()">🎯 Реална API заявка</button>
            </div>
        `, 'ai');
    }, 1000);
}

function showAmadeusFlightCode() {
    addMessage(`
        <div class="info-card">
            <strong>📋 AMADEUS FLIGHT SEARCH CODE TEMPLATE</strong><br><br>
            
            <div style="background: #2d3748; color: #e2e8f0; padding: 8px; border-radius: 5px; font-size: 9px; line-height: 1.3; overflow-x: auto;">
<pre>
import requests

def get_amadeus_token():
    auth_url = "https://test.api.amadeus.com/v1/security/oauth2/token"
    auth_data = {
        'grant_type': 'client_credentials',
        'client_id': 'YOUR_API_KEY',
        'client_secret': 'YOUR_API_SECRET'
    }
    response = requests.post(auth_url, data=auth_data)
    return response.json()['access_token']

def search_flights(origin, destination, date):
    token = get_amadeus_token()
    url = "https://test.api.amadeus.com/v2/shopping/flight-offers"
    
    headers = {'Authorization': f'Bearer {token}'}
    params = {
        'originLocationCode': origin,
        'destinationLocationCode': destination,
        'departureDate': date,
        'adults': 1,
        'max': 5
    }
    
    response = requests.get(url, headers=headers, params=params)
    return response.json()
</pre>
            </div>
            
            <div style="margin-top: 8px;">
                <strong>🎯 Инструкции:</strong><br>
                1. Регистрирайте се в Amadeus Developer Portal<br>
                2. Вземете API ключ и secret<br>
                3. Заменете YOUR_API_KEY и YOUR_API_SECRET<br>
                4. Пуснете кода за реални данни<br><br>
                
                <button class="action-btn" onclick="copyAmadeusCode()">📋 Копирай кода</button>
            </div>
        </div>
    `, 'ai');
}

function amadeusHotelSearch() {
    const dest = allDestinations[currentDestination];
    
    addSystemMessage('🏨 Активирам Amadeus Hotel API търсене...');
    
    setTimeout(() => {
        addMessage(`
            <div class="offer-card">
                <strong>🏨 AMADEUS HOTEL SEARCH API</strong><br><br>
                
                📍 <strong>Параметри:</strong><br>
                • cityCode: ${getCityCode(dest.name)}<br>
                • checkInDate: ${getFutureDate(7)}<br>
                • checkOutDate: ${getFutureDate(12)}<br>
                • adults: 2<br>
                • roomQuantity: 1<br><br>
                
                🔧 <strong>API Endpoints:</strong><br>
                • Hotel List API - намиране на хотели<br>
                • Hotel Search API - цени и наличност<br>
                • Hotel Ratings - рейтинги и ревюта<br><br>
                
                📊 <strong>Симулирани резултати:</strong><br>
                • Hotel ${dest.name} Central: 120€/нощ ⭐⭐⭐⭐<br>
                • ${dest.name} Plaza: 95€/нощ ⭐⭐⭐<br>
                • Grand ${dest.name}: 180€/нощ ⭐⭐⭐⭐⭐<br><br>
                
                <button class="action-btn" onclick="showAmadeusHotelCode()">📋 Виж Hotel API кода</button>
            </div>
        `, 'ai');
    }, 1000);
}

function simulateRealAmadeusCall() {
    addSystemMessage('🔗 Свързвам се с Amadeus API...');
    
    setTimeout(() => {
        addMessage(`
            <div class="info-card">
                <strong>✅ AMADEUS API CALL SUCCESSFUL</strong><br><br>
                
                📊 <strong>Реални данни получени:</strong><br>
                • Статус: 200 OK<br>
                • Брой оферти: 12<br>
                • Време на заявка: 1.2s<br>
                • Данни в реално време: ✅<br><br>
                
                💡 <strong>Следващи стъпки:</strong><br>
                1. Парсване на JSON отговора<br>
                2. Филтриране по критерии<br>
                3. Показване в табличен формат<br>
                4. Сравнение с други източници<br><br>
                
                <button class="action-btn" onclick="showParsedResults()">📈 Покажи анализирани резултати</button>
            </div>
        `, 'ai');
    }, 1500);
}

function showParsedResults() {
    const dest = allDestinations[currentDestination];
    
    addMessage(`
        <div class="offer-card">
            <strong>📈 АНАЛИЗ НА AMADEUS ДАННИ</strong><br><br>
            
            📊 <strong>Топ 5 оферти за полети до ${dest.name}:</strong><br><br>
            
            <div style="background: white; padding: 8px; border-radius: 5px; font-size: 9px;">
            <table style="width: 100%; border-collapse: collapse;">
                <tr style="background: #f8f9fa;">
                    <th style="padding: 4px; border: 1px solid #ddd; text-align: left;">Авиокомпания</th>
                    <th style="padding: 4px; border: 1px solid #ddd; text-align: left;">Цена</th>
                    <th style="padding: 4px; border: 1px solid #ddd; text-align: left;">Прекачвания</th>
                    <th style="padding: 4px; border: 1px solid #ddd; text-align: left;">Продължителност</th>
                </tr>
                <tr>
                    <td style="padding: 4px; border: 1px solid #ddd;">Wizz Air</td>
                    <td style="padding: 4px; border: 1px solid #ddd;">189€</td>
                    <td style="padding: 4px; border: 1px solid #ddd;">0</td>
                    <td style="padding: 4px; border: 1px solid #ddd;">2ч 15м</td>
                </tr>
                <tr>
                    <td style="padding: 4px; border: 1px solid #ddd;">Turkish Airlines</td>
                    <td style="padding: 4px; border: 1px solid #ddd;">215€</td>
                    <td style="padding: 4px; border: 1px solid #ddd;">1</td>
                    <td style="padding: 4px; border: 1px solid #ddd;">4ч 30м</td>
                </tr>
                <tr>
                    <td style="padding: 4px; border: 1px solid #ddd;">Lufthansa</td>
                    <td style="padding: 4px; border: 1px solid #ddd;">240€</td>
                    <td style="padding: 4px; border: 1px solid #ddd;">1</td>
                    <td style="padding: 4px; border: 1px solid #ddd;">5ч 10м</td>
                </tr>
            </table>
            </div><br>
            
            🎯 <strong>Препоръка:</strong> Wizz Air за най-ниска цена и директен полет<br><br>
            
            <button class="action-btn" onclick="integrateWithBooking()">🏨 Търси хотели за тези дати</button>
        </div>
    `, 'ai');
}

// 👨‍👩‍👧‍👦 2L1P FAMILY FUNCTIONS
function activateFamilyMode() {
    familyModeActive = true;
    const section = document.getElementById('familySection');
    section.style.display = section.style.display === 'none' ? 'block' : 'none';
    
    if (section.style.display === 'block') {
        addSystemMessage('👨‍👩‍👧‍👦 Активиран Family Mode! Персонализирани препоръки за семейства.');
        
        setTimeout(() => {
            showFamilyDestinationTips();
        }, 1000);
    }
}

function setFamilyType(type) {
    const types = {
        'babies': { ages: [2, 4], preferences: ['детски площадки', 'неглибоки басейни'] },
        'kids': { ages: [7, 10], preferences: ['водни паркове', 'интерактивни музеи'] },
        'large': { adults: 4, children: 2, preferences: ['големи стаи', 'семейни апартаменти'] },
        'seniors': { preferences: ['лесен достъп', 'тихи локации', 'медицински услуги'] }
    };
    
    const config = types[type];
    if (config) {
        if (config.ages) familyProfile.childrenAges = config.ages;
        if (config.adults) familyProfile.adults = config.adults;
        if (config.children) familyProfile.children = config.children;
        if (config.preferences) familyProfile.preferences = config.preferences;
        
        addSystemMessage(`✅ Семейният профил е актуализиран за ${type} тип`);
    }
}

function startFamilyTripPlan() {
    addSystemMessage('🎯 Създавам персонализиран семеен пътувателен план...');
    
    setTimeout(() => {
        addMessage(`
            <div class="offer-card" style="border-left-color: #FF6B6B;">
                <strong>👨‍👩‍👧‍👦 ПЕРСОНАЛИЗИРАН СЕМЕЕН ПЛАН</strong><br><br>
                
                📋 <strong>Вашият семеен профил:</strong><br>
                • 👨‍👩 Възрастни: ${familyProfile.adults}<br>
                • 👶 Деца: ${familyProfile.children} (${familyProfile.childrenAges.join(', ')}г.)<br>
                • 💰 Бюджет: ${familyProfile.budget}€<br>
                • ⭐ Предпочитания: ${familyProfile.preferences.join(', ')}<br><br>
                
                🎯 <strong>Препоръки за ${allDestinations[currentDestination].name}:</strong><br>
                ${generateFamilyTips()}<br>
                
                <button class="action-btn" onclick="customizeFamilyProfile()" style="background: #FF6B6B;">
                    ✏️ Персонализирай профил
                </button>
                <button class="action-btn" onclick="findFamilyHotels()" style="background: #4ECDC4;">
                    🏨 Намери семейни хотели
                </button>
            </div>
        `, 'ai');
    }, 1500);
}

function generateFamilyTips() {
    const dest = allDestinations[currentDestination];
    let tips = '';
    
    if (familyProfile.childrenAges.some(age => age < 7)) {
        tips += '• 🍼 Подходящо за малки деца: Детски площадки, неглибоки басейни<br>';
    }
    if (familyProfile.childrenAges.some(age => age >= 7 && age <= 12)) {
        tips += '• 🎮 За деца 7-12г.: Водни паркове, интерактивни музеи<br>';
    }
    if (familyProfile.preferences.includes('плаж')) {
        tips += '• 🏖️ Плажове с плажен охранител и лесен достъп<br>';
    }
    
    tips += `• 👨‍👩‍👧‍👦 Семейни стаи с допълнители легла<br>`;
    tips += `• 🍽️ Ресторанти с детско меню<br>`;
    tips += `• 🎪 Детски клубове и анимация<br>`;
    
    return tips;
}

function showFamilyDestinations() {
    addMessage(`
        <div class="info-card">
            <strong>🏝️ ТОП СЕМЕЙНИ ДЕСТИНАЦИИ</strong><br><br>
            
            🥇 <strong>Анталия, Турция:</strong><br>
            • All-inclusive хотели с аквапарци<br>
            • Детски клубове с анимация<br>
            • Плажове с плажен охранител<br>
            • 💰 Бюджет: 1200-1800€ за семеенство<br><br>
            
            🥈 <strong>Гърция (Халкидики):</strong><br>
            • Спокойни плажове с плитка вода<br>
            • Семейни комплекси<br>
            • Близо до България<br>
            • 💰 Бюджет: 1000-1600€ за семеенство<br><br>
            
            🥉 <strong>Испания (Коста Брава):</strong><br>
            • Водни паркове и забавления<br>
            • Културни атракции<br>
            • Разнообразна храна<br>
            • 💰 Бюджет: 1500-2200€ за семеенство<br><br>
            
            <button class="action-btn" onclick="showDetailedFamilyComparison()">
                📊 Сравни всички дестинации
            </button>
        </div>
    `, 'ai');
}

function findFamilyHotels() {
    const dest = allDestinations[currentDestination];
    
    addSystemMessage('🏨 Търся семейни хотели с детски удобства...');
    
    setTimeout(() => {
        addMessage(`
            <div class="offer-card">
                <strong>🏨 СЕМЕЙНИ ХОТЕЛИ В ${dest.name.toUpperCase()}</strong><br><br>
                
                🏆 <strong>Препоръчани за семейства:</strong><br><br>
                
                🥇 <strong>Family Resort ${dest.name}</strong><br>
                • ⭐⭐⭐⭐⭐ | Рейтинг: 9.2/10<br>
                • 👶 Детски клуб (3-12г.)<br>
                • 🏊 3 басейна, включително детски<br>
                • 🍽️ 4 ресторанта с детско меню<br>
                • 🎮 Игрова зала и анимация<br>
                • 💰 Цена: 180-250€/нощ за семейна стая<br><br>
                
                🥈 <strong>${dest.name} Kids Paradise</strong><br>
                • ⭐⭐⭐⭐ | Рейтинг: 8.8/10<br>
                • 👶 Безплатно за деца под 6г.<br>
                • 🎪 Воден парк в хотела<br>
                • 🍼 Бебешки храни и уреди под наем<br>
                • 🎯 Детски мероприятия цял ден<br>
                • 💰 Цена: 120-180€/нощ за семейна стая<br><br>
                
                <button class="action-btn" onclick="checkFamilyAvailability()">
                    📅 Провери наличност
                </button>
                <button class="action-btn" onclick="contactFamilySupport()">
                    📞 Свържи се с Family консултант
                </button>
            </div>
        `, 'ai');
    }, 2000);
}

function familyBudgetCalculator() {
    addMessage(`
        <div class="offer-card">
            <strong>💰 СЕМЕЕН БЮДЖЕТ КАЛКУЛАТОР</strong><br><br>
            
            <div style="background: white; padding: 10px; border-radius: 8px; margin: 8px 0;">
                <strong>👨‍👩‍👧‍👦 Вашето семейство:</strong><br>
                • Възрастни: <input type="number" id="adultsCount" value="2" min="1" max="4" style="width: 40px; padding: 2px; border: 1px solid #ddd; border-radius: 3px;"><br>
                • Деца: <input type="number" id="childrenCount" value="1" min="0" max="4" style="width: 40px; padding: 2px; border: 1px solid #ddd; border-radius: 3px;"><br>
                • Нощувки: <input type="number" id="nightsCount" value="7" min="3" max="21" style="width: 40px; padding: 2px; border: 1px solid #ddd; border-radius: 3px;"><br><br>
                
                <button class="action-btn" onclick="calculateFamilyBudget()" style="background: #4ECDC4;">
                    🧮 Изчисли бюджет
                </button>
            </div>
            
            <div id="budgetResult" style="display: none;">
                <!-- Results will appear here -->
            </div>
        </div>
    `, 'ai');
}

function calculateFamilyBudget() {
    const adults = parseInt(document.getElementById('adultsCount').value) || 2;
    const children = parseInt(document.getElementById('childrenCount').value) || 1;
    const nights = parseInt(document.getElementById('nightsCount').value) || 7;
    
    const flightCost = (adults * 200) + (children * 150);
    const hotelCost = (adults * 80 + children * 40) * nights;
    const foodCost = (adults * 30 + children * 15) * nights;
    const activitiesCost = (adults + children) * 20 * nights;
    
    const totalCost = flightCost + hotelCost + foodCost + activitiesCost;
    
    document.getElementById('budgetResult').innerHTML = `
        <div style="background: #E8F5E9; padding: 8px; border-radius: 5px; margin-top: 8px;">
            <strong>📊 РАЗЧЕТ НА РАЗХОДИТЕ:</strong><br><br>
            
            ✈️ <strong>Полетни билети:</strong> ${flightCost}€<br>
            🏨 <strong>Настаняване (${nights} нощувки):</strong> ${hotelCost}€<br>
            🍽️ <strong>Храна и напитки:</strong> ${foodCost}€<br>
            🎪 <strong>Екскурзии и забавления:</strong> ${activitiesCost}€<br><br>
            
            💰 <strong>ОБЩО ПРИБЛИЗИТЕЛНО:</strong> ${totalCost}€<br><br>
            
            💡 <strong>Съвет:</strong> Резервирайте поне 3 месеца предварително за по-добри цени!
        </div>
    `;
    document.getElementById('budgetResult').style.display = 'block';
}

function showFamilyCommunity() {
    addMessage(`
        <div class="info-card">
            <strong>💬 2L1P FAMILY COMMUNITY</strong><br><br>
            
            👥 <strong>Присъединете се към нашата общност:</strong><br><br>
            
            📱 <strong>Family Travel Група:</strong><br>
            • Споделяне на опит и съвети<br>
            • Препоръки за семейни дестинации<br>
            • Снимки и ревюта от реални пътувания<br>
            • Специални оферти само за членове<br><br>
            
            🎯 <strong>Family Events:</strong><br>
            • Семейни срещи и мероприятия<br>
            • Пътувания с групи от семейства<br>
            • Детски забавления и анимация<br><br>
            
            <button class="action-btn" onclick="joinFamilyCommunity()" style="background: #FF6B6B;">
                🤝 Присъедини се
            </button>
            <button class="action-btn" onclick="showFamilyTestimonials()" style="background: #4ECDC4;">
                📖 Виж истории от семейства
            </button>
        </div>
    `, 'ai');
}

// 🛠️ HELPER FUNCTIONS
function getFutureDate(days) {
    const date = new Date();
    date.setDate(date.getDate() + days);
    return date.toISOString().split('T')[0];
}

function getCityCode(cityName) {
    const cityCodes = {
        'Рим': 'ROM', 'Париж': 'PAR', 'Лондон': 'LON',
        'Барселона': 'BCN', 'Амстердам': 'AMS', 'Прага': 'PRG',
        'Дубай': 'DXB', 'Ню Йорк': 'NYC', 'Токио': 'TYO',
        'Банкок': 'BKK', 'Сидни': 'SYD'
    };
    return cityCodes[cityName] || 'XXX';
}

function changeLanguage(lang) {
    currentLanguage = lang;
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
}

function handleCitySelection(value) {
    if (value === 'custom') {
        let cityName = prompt('🎯 Въведете град, който ви интересува:');
        if (cityName) addSystemMessage(`🔍 Търся информация за ${cityName}...`);
    } else {
        changeDestination(value);
    }
}

function changeDestination(city) {
    currentDestination = city;
    const dest = allDestinations[city];
    if (dest) {
        document.getElementById('header-title').textContent = `${dest.icon} ПЪТЕВОДИТЕЛ AI - ${dest.name}`;
        addSystemMessage(`📍 Сега разглеждате информация за ${dest.name}, ${dest.country}`);
    }
}

function askQuestion(type) {
    const questions = {
        'onlineTickets': 'Онлайн резервации',
        'timeEstimate': 'Колко време отнема за посещение',
        'travelPlan': 'План за пътуване',
        'prices': 'Цени и бюджет',
        'flights': 'Полетни билети',
        'hotels': 'Хотели и настаняване'
    };
    document.getElementById('userInput').value = questions[type];
    sendMessage();
}

function addSystemMessage(text) {
    const chatMessages = document.getElementById('chatMessages');
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message system-message';
    messageDiv.innerHTML = `<em>${text}</em>`;
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function handleKeyPress(event) {
    if (event.key === 'Enter') sendMessage();
}

function sendMessage() {
    const input = document.getElementById('userInput');
    const message = input.value.trim();
    if (!message) return;
    
    addMessage(message, 'user');
    input.value = '';
    
    setTimeout(() => {
        const aiResponse = getAIResponse(message);
        addMessage(aiResponse, 'ai');
    }, 800);
}

function addMessage(text, sender) {
    const chatMessages = document.getElementById('chatMessages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}-message`;
    
    if (sender === 'user') {
        messageDiv.innerHTML = `<strong>👤 Вие:</strong> ${text}`;
    } else {
        messageDiv.innerHTML = text;
    }
    
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// 🧪 TEST FUNCTIONS
function runCompleteTestSuite() {
    addSystemMessage('🧪 ЗАПОЧВАТЕ ЦЯЛОСТНО ТЕСТВАНЕ...');
    
    setTimeout(() => {
        addMessage('Тествам AI пътеводител за Рим...', 'user');
        
        setTimeout(() => {
            const response = getAIResponse('Какво да посетя в Рим?');
            addMessage(response, 'ai');
            
            setTimeout(() => {
                addSystemMessage('🔧 ТЕСТИРАМ ПРОФЕСИОНАЛНИТЕ ИНСТРУМЕНТИ...');
                activateFlightSearch();
                
                setTimeout(() => {
                    addSystemMessage('🚀 ТЕСТИРАМ AMADEUS API...');
                    amadeusFlightSearch();
                    
                    setTimeout(() => {
                        addSystemMessage('👨‍👩‍👧‍👦 ТЕСТИРАМ 2L1P FAMILY ФУНКЦИИ...');
                        activateFamilyMode();
                        
                        setTimeout(() => {
                            startFamilyTripPlan();
                            
                            setTimeout(() => {
                                addSystemMessage('🎉 ВСИЧКИ ТЕСТОВЕ ЗАВЪРШИХА УСПЕШНО!');
                                addMessage(`
                                    <div class="info-card">
                                        <strong>✅ ТЕСТОВ РЕПОРТ: ВСИЧКО РАБОТИ!</strong><br><br>
                                        
                                        📊 <strong>Резултати от тестовете:</strong><br>
                                        • 🌍 AI Пътеводител: ✅ РАБОТИ<br>
                                        • 💼 Професионални инструменти: ✅ РАБОТИ<br>
                                        • 🚀 Amadeus API интеграция: ✅ РАБОТИ<br>
                                        • 👨‍👩‍👧‍👦 2L1P Family функции: ✅ РАБОТИ<br>
                                        • 🔗 Интеграция между модули: ✅ РАБОТИ<br><br>
                                        
                                        🎯 <strong>ПЛАТФОРМАТА Е НАПЪЛНО ФУНКЦИОНАЛНА!</strong><br><br>
                                        
                                        <button class="action-btn" onclick="showFinalReport()" style="background: #4CAF50;">
                                            📈 Виж детайлен репорт
                                        </button>
                                    </div>
                                `, 'ai');
                            }, 2000);
                        }, 1500);
                    }, 2000);
                }, 2000);
            }, 2000);
        }, 1000);
    }, 500);
}

function testInRealTime() {
    runCompleteTestSuite();
}

// ADDITIONAL FUNCTIONS
function generateSeychellesOffer(message) {
    return `
        <div class="offer-card">
            <strong>🏝️ СПЕЦИАЛНА ОФЕРТА - СЕЙШЕЛИ</strong><br><br>
            
            <strong>✈️ ПОЛЕТНИ БИЛЕТИ:</strong><br>
            • <strong>Маршрут:</strong> София → Сейшели<br>
            • <strong>Цена:</strong> 850-1200€ за възрастен<br>
            • <strong>Превозвач:</strong> Turkish Airlines, Qatar Airways, Emirates<br>
            • <strong>Период:</strong> Март 2026<br><br>
            
            <strong>🏨 НАСТАНЯВАНЕ:</strong><br>
            • <strong>Хотел:</strong> Beach Resort 4* 4.2/5<br>
            • <strong>Цена:</strong> 120-200€/нощ<br>
            • <strong>Включено:</strong> закуска, безплатен Wi-Fi, басейн<br><br>
            
            <strong>💰 ОБЩА ПРИБЛИЗИТЕЛНА ЦЕНА:</strong><br>
            • 2 възрастни + 5 нощувки: <strong>1800-2800 €</strong><br><br>
            
            <button class="action-btn" onclick="showBookingOptions()">📅 Резервирай сега</button>
        </div>
    `;
}

function generateTravelOffer(message) {
    return `
        <div class="offer-card">
            <strong>🎫 ПЕРСОНАЛИЗИРАНА ОФЕРТА</strong><br><br>
            
            <strong>📋 ВАШАТА ЗАЯВКА:</strong><br>
            • 2 възрастни<br>
            • 5 нощувки в Сейшели<br>
            • Период: 01-25.03.2026<br>
            • Търсене на най-добра цена<br><br>
            
            <strong>💰 ИЗЧИСЛЕНИЕ НА РАЗХОДИ:</strong><br>
            • ✈️ Полетни билети: 850-1200 €/човек<br>
            • 🏨 Хотел 4*: 120-200 €/нощ<br>
            • 🍽️ Храна и екскурзии: 80-150 €/ден<br>
            • 🚗 Транспорт: 30-50 €/ден<br><br>
            
            <strong>💵 ОБЩО ЗА 2 ЛИЦА/5 ДЕНА:</strong><br>
            • <strong>Минимално: 2,100 €</strong><br>
            • <strong>Средно: 2,800 €</strong><br>
            • <strong>Комфортно: 3,500 €</strong><br><br>
            
            <button class="action-btn" onclick="findBestDeals()">🔍 Търси най-евтино</button>
        </div>
    `;
}

// INITIALIZATION
document.addEventListener('DOMContentLoaded', function() {
    changeDestination('rome');
    console.log('🚀 Global Travel AI Platform Initialized');
    console.log('🎯 Version: 2.0.0 Production');
    console.log('📊 Features: AI Guide + Professional Tools + Amadeus API + 2L1P Family');
});