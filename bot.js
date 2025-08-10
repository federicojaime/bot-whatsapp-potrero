// bot.js - CÓNDOR GUÍA - Bot Inteligente y Cálido de Potrero de los Funes
const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');

// Importar datos
const alojamientos = require('./data/alojamientos');
const restaurantes = require('./data/restaurantes');
const actividades = require('./data/actividades');

class CondorGuiaBot {
    constructor() {
        this.client = new Client({
            authStrategy: new LocalAuth({
                clientId: "condor-guia"
            }),
            puppeteer: {
                headless: true  // ← VOLVER A TRUE
            }
        });

        this.userSessions = new Map();
        this.initializeBot();
    }

    initializeBot() {
        this.client.on('qr', (qr) => {
            console.log('🦅 CÓNDOR GUÍA iniciando...');
            console.log('📱 Escanea este código QR con WhatsApp:');
            qrcode.generate(qr, { small: true });
            console.log('Abre WhatsApp > Dispositivos vinculados > Vincular dispositivo');
        });

        this.client.on('ready', () => {
            console.log('🦅✨ ¡CÓNDOR GUÍA está volando y listo para ayudar!');
            console.log('🏔️ Guiando turistas en Potrero de los Funes 24/7');
        });

        this.client.on('message', async (message) => {
            await this.handleMessage(message);
        });

        this.client.initialize();
    }

    async handleMessage(message) {
        if (message.from.includes('@g.us') || message.fromMe) return;

        const userPhone = message.from;
        const messageText = message.body.trim();

        console.log(`📨 ${userPhone}: ${messageText}`);

        try {
            if (!this.userSessions.has(userPhone)) {
                this.userSessions.set(userPhone, {
                    step: 'inicio',
                    preferences: {},
                    lastInteraction: Date.now()
                });
            }

            const userSession = this.userSessions.get(userPhone);

            if (Date.now() - userSession.lastInteraction > 30 * 60 * 1000) {
                userSession.step = 'inicio';
                userSession.preferences = {};
            }

            userSession.lastInteraction = Date.now();

            const response = await this.processNaturalMessage(messageText.toLowerCase(), userSession);

            if (response) {
                await message.reply(response);
            }

        } catch (error) {
            console.error('❌ Error:', error);
            await message.reply('🦅 ¡Uy! Tuve un problemita técnico. ¡Dame un segundito y probá de nuevo! 😊');
        }
    }

    async processNaturalMessage(text, userSession) {
        if (this.isGreeting(text) || userSession.step === 'inicio') {
            userSession.step = 'conversando';
            return this.getWelcomeMessage();
        }

        return this.analyzeAndRespond(text, userSession);
    }

    analyzeAndRespond(text, userSession) {
        // Alojamientos
        if (this.isAskingForAccommodation(text)) {
            return this.findAccommodations(text, userSession);
        }

        // Restaurantes
        if (this.isAskingForFood(text)) {
            return this.findRestaurants(text, userSession);
        }

        // Actividades
        if (this.isAskingForActivities(text)) {
            return this.findActivities(text, userSession);
        }

        // Información general
        if (this.isAskingForInfo(text)) {
            return this.provideGeneralInfo(text);
        }

        // Clima
        if (this.isAskingForWeather(text)) {
            return this.getWeatherInfo();
        }

        // Contacto
        if (this.isAskingForContact(text)) {
            return this.getContactInfo();
        }

        // Precios
        if (this.isAskingForPrices(text)) {
            return this.providePriceInfo();
        }

        // Respuesta por defecto con buena onda
        return this.getHelpfulResponse();
    }

    // FUNCIONES DE DETECCIÓN
    isGreeting(text) {
        const greetings = ['hola', 'buenas', 'buenos dias', 'buenas tardes', 'buenas noches',
            'ola', 'hello', 'hi', 'inicio', 'empezar', 'menu', 'condor'];
        return greetings.some(greeting => text.includes(greeting));
    }

    isAskingForAccommodation(text) {
        const keywords = ['alojamiento', 'hotel', 'cabaña', 'apart', 'dormir', 'hostal',
            'posada', 'quedarse', 'hospedaje', 'lugar para', 'donde quedarme'];
        return keywords.some(keyword => text.includes(keyword));
    }

    isAskingForFood(text) {
        const keywords = ['restaurante', 'comida', 'comer', 'gastronomia', 'café', 'bar',
            'pizza', 'parrilla', 'almorzar', 'cenar', 'donde comer'];
        return keywords.some(keyword => text.includes(keyword));
    }

    isAskingForActivities(text) {
        const keywords = ['actividad', 'que hacer', 'entretenimiento', 'paseo', 'turismo',
            'aventura', 'deporte', 'lago', 'trekking', 'kayak', 'diversion'];
        return keywords.some(keyword => text.includes(keyword));
    }

    isAskingForInfo(text) {
        const keywords = ['información', 'como llegar', 'ubicacion', 'distancia', 'direccion',
            'donde queda', 'como ir', 'llegar', 'ubicado'];
        return keywords.some(keyword => text.includes(keyword));
    }

    isAskingForWeather(text) {
        const keywords = ['clima', 'tiempo', 'temperatura', 'lluvia', 'frio', 'calor', 'pronóstico'];
        return keywords.some(keyword => text.includes(keyword));
    }

    isAskingForContact(text) {
        const keywords = ['contacto', 'telefono', 'email', 'consulta', 'hablar', 'comunicar'];
        return keywords.some(keyword => text.includes(keyword));
    }

    isAskingForPrices(text) {
        const keywords = ['precio', 'costo', 'cuanto', 'tarifa', 'valor', 'barato', 'económico'];
        return keywords.some(keyword => text.includes(keyword));
    }

    // FUNCIÓN PARA MEZCLAR ARRAYS ALEATORIAMENTE
    shuffleArray(array) {
        const shuffled = [...array];
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        return shuffled;
    }

    // RESPUESTAS PRINCIPALES
    getWelcomeMessage() {
        const welcomes = [
            `🦅 ¡Hola! Soy *CÓNDOR GUÍA*, tu compañero de aventuras en Potrero de los Funes! 

🏔️ Estás a punto de conocer uno de los lugares más hermosos de San Luis, ¡y estoy acá para ayudarte a vivir una experiencia increíble!

💬 Contame, ¿qué te gustaría saber?
• 🏨 Alojamientos (hoteles, cabañas, apart)
• 🍽️ Gastronomía (restaurantes, cafés)  
• 🏃‍♂️ Actividades (aventura, lago, familia)
• ℹ️ Información general
• 📞 Contacto directo

¡Hablame como si fuéramos amigos! Te voy a ayudar a armar el viaje perfecto 😊`,

            `🦅 ¡Qué bueno que llegaste hasta acá! Soy *CÓNDOR GUÍA* y estoy re contento de poder ayudarte.

🌊 Potrero de los Funes te está esperando con su lago cristalino, las sierras que te van a enamorar y una calidez que no vas a encontrar en otro lado.

✨ ¿En qué puedo darte una mano?
Preguntame lo que necesites: alojamiento, comida, actividades, o lo que se te ocurra. ¡Estoy para hacer tu estadía inolvidable!

🗣️ Hablame tranqui, como si estuviéramos tomando un mate juntos 😄`
        ];

        return welcomes[Math.floor(Math.random() * welcomes.length)];
    }

    findAccommodations(text, userSession) {
        let filteredAlojamientos = [...alojamientos];
        let filterApplied = false;
        let filterDescription = "";

        // Filtros específicos
        if (text.includes('piscina')) {
            filteredAlojamientos = filteredAlojamientos.filter(a =>
                a.servicios && a.servicios.some(s => s.toLowerCase().includes('piscina')));
            filterApplied = true;
            filterDescription = "con piscina";
        }

        if (text.includes('wifi')) {
            filteredAlojamientos = filteredAlojamientos.filter(a =>
                a.servicios && a.servicios.some(s => s.toLowerCase().includes('wifi')));
            filterApplied = true;
            filterDescription += (filterDescription ? " y wifi" : "con wifi");
        }

        if (text.includes('parrilla') || text.includes('asador')) {
            filteredAlojamientos = filteredAlojamientos.filter(a =>
                a.servicios && a.servicios.some(s => s.toLowerCase().includes('parrilla') || s.toLowerCase().includes('asador')));
            filterApplied = true;
            filterDescription += (filterDescription ? " y parrilla" : "con parrilla");
        }

        if (text.includes('hotel')) {
            filteredAlojamientos = filteredAlojamientos.filter(a => a.tipo.includes('hotel'));
            filterApplied = true;
            filterDescription = "hoteles";
        }

        if (text.includes('cabaña')) {
            filteredAlojamientos = filteredAlojamientos.filter(a => a.tipo.includes('cabaña'));
            filterApplied = true;
            filterDescription = "cabañas";
        }

        if (text.includes('apart')) {
            filteredAlojamientos = filteredAlojamientos.filter(a => a.tipo.includes('apart'));
            filterApplied = true;
            filterDescription = "apart hotels";
        }

        if (text.includes('barato') || text.includes('económico')) {
            filteredAlojamientos = filteredAlojamientos.filter(a => a.precio && a.precio < 200);
            filterApplied = true;
            filterDescription += (filterDescription ? " económicos" : "opciones económicas");
        }

        // MEZCLAR ALEATORIAMENTE
        const shuffledAlojamientos = this.shuffleArray(filteredAlojamientos);
        const recommendations = shuffledAlojamientos.slice(0, 4);

        if (recommendations.length === 0) {
            return `🦅 ¡Uy! No encontré alojamientos exactamente con eso que me pedís, pero no te preocupes.

🏨 Tenemos más de 120 opciones increíbles en Potrero. Desde hoteles de lujo hasta cabañas súper acogedoras.

🌐 Te recomiendo que eches un vistazo acá donde están todos:
https://www.turismoenpotrerodelosfunes.com/alojamiento

¿Querés que te cuente sobre algún tipo en particular? ¡Preguntame sin vueltas! 😊`;
        }

        let response = filterApplied
            ? `🦅 ¡Perfecto! Te encontré algunos alojamientos ${filterDescription} que te van a encantar:\n\n`
            : `🦅 ¡Genial! Te traigo algunas opciones de alojamiento que están buenísimas (elegidas al azar para que conozcas la variedad que tenemos):\n\n`;

        recommendations.forEach((aloj, index) => {
            response += `${index + 1}️⃣ *${aloj.nombre}*\n`;
            if (aloj.descripcion) response += `   ${aloj.descripcion}\n`;
            response += `   📍 ${aloj.domicilio}\n`;
            if (aloj.precio) response += `   💰 Desde $${aloj.precio.toLocaleString()}/noche\n`;
            if (aloj.calificacion) response += `   ⭐ ${aloj.calificacion}/5\n`;
            if (aloj.telefono) response += `   📞 ${aloj.telefono}\n`;
            if (aloj.servicios && aloj.servicios.length > 0) {
                response += `   ✨ ${aloj.servicios.slice(0, 4).join(', ')}\n`;
            }
            response += `\n`;
        });

        response += `🌐 *¿Querés ver todas las opciones?* Acá tenés la lista completa con fotos y más detalles:
https://www.turismoenpotrerodelosfunes.com/alojamiento

💬 Si necesitás algo específico (con jacuzzi, pet-friendly, etc.) ¡decime y te ayudo a encontrarlo! 🏔️✨`;

        return response;
    }

    findRestaurants(text, userSession) {
        let filteredRestaurants = [...restaurantes];
        let filterApplied = false;
        let filterDescription = "";

        // Filtros específicos
        if (text.includes('café') || text.includes('cafeteria')) {
            filteredRestaurants = filteredRestaurants.filter(r =>
                r.tipo && r.tipo.toLowerCase().includes('café'));
            filterApplied = true;
            filterDescription = "cafeterías";
        }

        if (text.includes('pizza')) {
            filteredRestaurants = filteredRestaurants.filter(r =>
                r.nombre.toLowerCase().includes('pizza') || (r.tipo && r.tipo.toLowerCase().includes('pizza')));
            filterApplied = true;
            filterDescription = "pizzerías";
        }

        if (text.includes('parrilla') || text.includes('asado')) {
            filteredRestaurants = filteredRestaurants.filter(r =>
                r.nombre.toLowerCase().includes('parrilla') || (r.tipo && r.tipo.toLowerCase().includes('parrilla')));
            filterApplied = true;
            filterDescription = "parrillas";
        }

        // MEZCLAR ALEATORIAMENTE
        const shuffledRestaurants = this.shuffleArray(filteredRestaurants);
        const recommendations = shuffledRestaurants.slice(0, 4);

        if (recommendations.length === 0) {
            return `🦅 ¡No encontré exactamente lo que buscás, pero tranqui!

🍽️ En Potrero tenemos una gastronomía increíble, desde restaurants con vista al lago hasta cafés súper acogedores.

🌐 Mirá todas las opciones gastronómicas acá:
https://www.turismoenpotrerodelosfunes.com/gastronomia

¿Te pinto algo en particular? ¡Contame y te ayudo! 😋`;
        }

        let response = filterApplied
            ? `🦅 ¡Excelente elección! Te encontré ${filterDescription} que están buenísimas:\n\n`
            : `🦅 ¡Qué rico! Te traigo algunas opciones gastronómicas que no te podés perder (mezcladas al azar para que pruebes de todo):\n\n`;

        recommendations.forEach((rest, index) => {
            response += `${index + 1}️⃣ *${rest.nombre}*\n`;
            response += `   📍 ${rest.direccion}\n`;
            if (rest.horario && rest.horario !== '') response += `   🕐 ${rest.horario}\n`;
            if (rest.telefono && rest.telefono !== 'Sin números') response += `   📞 ${rest.telefono}\n`;
            if (rest.redesSociales && rest.redesSociales !== '') response += `   📱 ${rest.redesSociales}\n`;
            response += `\n`;
        });

        response += `🌐 *¿Querés ver todo el mapa gastronómico?* Acá tenés la lista completa:
https://www.turismoenpotrerodelosfunes.com/gastronomia

🍽️ Desde restaurants con vista al lago hasta cafés para un buen mate, ¡en Potrero comés increíble! 😋✨`;

        return response;
    }

    findActivities(text, userSession) {
        let response = `🦅 ¡Uh, las actividades! Esta es mi parte favorita porque Potrero tiene de TODO.

🌊 *En el Lago:*
• Kayak y canotaje (¡súper relajante!)
• Hidropedales familiares  
• Pesca deportiva
• Natación en aguas cristalinas

🏔️ *Aventura y Naturaleza:*
• Trekking al Salto de la Moneda
• Mountain bike por las sierras
• Cuatriciclos (¡pura adrenalina!)
• Caminatas por el Parque Nativo

👨‍👩‍👧‍👦 *Para Toda la Familia:*
• Minigolf temático
• Complejo La Salagria con tirolesa
• Renta-bike para pasear tranqui
• Circuito del lago (ideal para fotos)

⛰️ *Lugares Imperdibles:*
• Quebrada de los Cóndores
• Travesía de las Cumbres (11km de puro paisaje)
• Valle de Piedra
• Lagunas de las Uvas

🌐 *¿Querés ver todo con detalles, horarios y contactos?*
https://www.turismoenpotrerodelosfunes.com/actividades

💬 Decime qué onda tenés: ¿aventura, relax, familia, agua? ¡Te armo el plan perfecto! 🏃‍♂️✨`;

        return response;
    }

    provideGeneralInfo(text) {
        return `🦅 ¡Te cuento todo sobre nuestro paraíso serrano!

📍 *Ubicación:*
• A solo 19 km de San Luis Capital (25 minutos en auto)
• Coordenadas: -33.2659, -66.2438
• Acceso por Autopista de las Serranías Puntanas

🚗 *Cómo llegar:*
• Desde San Luis: Ruta 18 hacia El Volcán
• Desde Córdoba: 200 km (2.5 horas)
• Desde Mendoza: 180 km (2 horas) 
• Desde Buenos Aires: 750 km (8 horas)

🏔️ *Lo que hace único a Potrero:*
• Lago artificial de 91 hectáreas
• Circuito Internacional de 6.2 km
• Sierras que abrazan el valle
• Aire puro de montaña
• Más de 120 alojamientos
• Gastronomía con vista al lago

❄️ *Temporada actual - INVIERNO:*
• Temperaturas: 5°C a 15°C (día) / -2°C a 8°C (noche)
• Días soleados y aire cristalino
• Ideal para fogones y caminatas matinales
• ¡Los atardeceres son mágicos!

🎯 *Distancias desde el centro:*
• Salto de la Moneda: 3 km
• Parque Nativo: 5 km  
• Valle de Piedra: 8 km
• Quebrada de los Cóndores: En el acceso

🌐 *Web oficial:*
https://www.turismoenpotrerodelosfunes.com

¿Necesitás algo más específico? ¡Preguntame! 😊🏔️`;
    }

    getWeatherInfo() {
        return `🦅 ¡Te cuento sobre nuestro clima serrano!

❄️ *INVIERNO EN POTRERO (Temporada actual):*

🌡️ *Temperaturas:*
• Día: 5°C a 15°C (súper agradable al sol)
• Noche: -2°C a 8°C (¡perfecto para fogones!)
• Sensación térmica: Seca y fresca

☀️ *Características:*
• Días soleados y cielos despejados
• Aire puro de montaña
• Poca humedad (ideal para respirar profundo)
• Vientos suaves
• Posible escarcha matinal (¡hermosa para fotos!)

🧥 *Qué traer:*
• Campera abrigada para la noche
• Ropa en capas (se saca/pone fácil)
• Calzado cerrado y cómodo
• Gorro y guantes para las noches frías
• Protector solar (el sol pega fuerte en altura)

🏔️ *Lo mejor del invierno acá:*
• Atardeceres increíbles sobre el lago
• Fogones a la noche (romántico y cálido)
• Caminatas matinales con escarcha
• Aire tan puro que te vas a sentir renovado
• ¡Menos turistas = más tranquilidad!

🌊 *El lago en invierno:*
• Aguas cristalinas como espejo
• Perfectas para fotos reflexivas
• Ideal para kayak (con abrigo adecuado)

¿Pensás venir pronto? ¡El invierno en Potrero es una experiencia única! 😊❄️`;
    }

    getContactInfo() {
        return `🦅 ¡Acá tenés todos los contactos para que no te quedes con dudas!

🏢 *Oficina de Turismo Potrero de los Funes:*
📧 turismopotrerodelosfunes@gmail.com
📱 +54 266 4770432
📍 Centro de Potrero de los Funes

⏰ *Horarios de atención:*
🕐 Lunes a Domingo: 8:00 a 20:00hs
(¡Siempre hay alguien para ayudarte!)

🌐 *Páginas oficiales:*
• Web: www.turismoenpotrerodelosfunes.com
• Instagram: @potrero.encanta
• Facebook: Potrero Encanta
• TikTok: @potrero.encanta

📱 *WhatsApp directo:*
Este mismo número que estás usando ahora.
¡Guardame como "CÓNDOR GUÍA - Potrero"!

🤝 *¿Necesitás hablar con una persona?*
Llamá a la oficina en horario de atención o escribí por acá. Si no estoy disponible, alguien del equipo te va a responder.

💬 *¿En qué más te puedo ayudar?*
Estoy acá 24/7 para hacer tu visita a Potrero inolvidable. ¡No dudes en consultarme lo que necesites! 😊🏔️`;
    }

    providePriceInfo() {
        return `🦅 ¡Te cuento sobre los precios en Potrero para que puedas planificar!

🏨 *Alojamientos (por noche):*
• Cabañas: $120.000 - $200.000
• Apart Hotels: $150.000 - $250.000  
• Hoteles: $180.000 - $300.000+
• Hostales: $80.000 - $150.000

*Los precios varían según temporada, servicios y capacidad*

🍽️ *Gastronomía (promedio):*
• Desayuno: $8.000 - $15.000
• Almuerzo/Cena: $15.000 - $35.000
• Café con torta: $5.000 - $8.000
• Parrilla para 2: $25.000 - $45.000

🏃‍♂️ *Actividades:*
• Hidropedales: $8.000 - $12.000 (30 min)
• Kayak/Canotaje: $15.000 - $25.000 (2hs)
• Mountain bike alquiler: $10.000 - $15.000 (día)
• Cuatriciclos: $20.000 - $35.000 (1hr)
• Minigolf: $3.000 - $5.000

⛽ *Otros gastos:*
• Combustible desde San Luis: $8.000 - $12.000
• Estacionamiento: Gratis en la mayoría de lugares
• Entrada al lago: Gratis

💡 *Tips para ahorrar:*
• Vení en temporada baja (mayo-agosto)
• Alojamientos con cocina para cocinar algo
• Muchas actividades al aire libre son gratuitas
• Llevá abrigo para no gastar en calefacción

🌐 *Comparar precios:*
https://www.turismoenpotrerodelosfunes.com/alojamiento

¿Tenés un presupuesto en mente? ¡Te ayudo a armarte el plan perfecto! 💰😊`;
    }

    getHelpfulResponse() {
        const responses = [
            `🦅 ¡Ey! Me parece que no entendí bien lo que necesitás, pero no hay drama.

😊 Contame de otra forma: ¿buscás alojamiento, comida, actividades, o info general sobre Potrero?

💬 Hablame como si estuviéramos tomando un café juntos. ¡Estoy acá para ayudarte a que tu viaje sea increíble!`,

            `🦅 ¡Disculpá! Creo que no pesqué bien tu consulta.

🤔 ¿Podrías contarme un poco más? Por ejemplo:
• "Necesito un lugar para dormir"
• "¿Dónde puedo comer rico?"  
• "¿Qué actividades hay?"
• "¿Cómo llego a Potrero?"

¡Charlame tranqui y te voy a ayudar con todo! 😊🏔️`,

            `🦅 ¡Ups! Parece que no conecté con lo que me preguntás.

✨ Probá preguntarme algo como:
• Alojamientos con piscina
• Restaurantes con vista al lago
• Actividades para familia
• Cómo está el clima
• Precios de cabañas

¡Estoy acá para hacer tu experiencia en Potrero inolvidable! 💙`
        ];

        return responses[Math.floor(Math.random() * responses.length)];
    }
}

// Inicializar CÓNDOR GUÍA
console.log('🦅 Iniciando CÓNDOR GUÍA - Asistente de Potrero de los Funes...');
console.log('🏔️ Preparando la mejor experiencia turística...');
new CondorGuiaBot();