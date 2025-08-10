// bot.js - CÓNDOR GUÍA - Bot Inteligente y Cálido de Potrero de los Funes
const { Client, LocalAuth, MessageMedia } = require('whatsapp-web.js');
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
                headless: true,
                args: [
                    '--no-sandbox',
                    '--disable-setuid-sandbox',
                    '--disable-dev-shm-usage',
                    '--disable-accelerated-2d-canvas',
                    '--no-first-run',
                    '--no-zygote',
                    '--single-process',
                    '--disable-gpu'
                ]
            }
        });

        this.userSessions = new Map();
        this.botReady = false;
        this.initializeBot();
    }

    initializeBot() {
        console.log('🦅 Iniciando CÓNDOR GUÍA...');

        // Evento QR
        this.client.on('qr', (qr) => {
            console.log('\n🦅 CÓNDOR GUÍA necesita conectarse');
            console.log('📱 Escanea este código QR con WhatsApp:\n');
            qrcode.generate(qr, { small: true });
            console.log('\n✅ Pasos:');
            console.log('1. Abre WhatsApp en tu celular');
            console.log('2. Ve a Configuración > Dispositivos vinculados');
            console.log('3. Toca "Vincular dispositivo"');
            console.log('4. Escanea el código QR de arriba\n');
        });

        // Evento Ready
        this.client.on('ready', () => {
            this.botReady = true;
            console.log('\n🦅✨ ¡CÓNDOR GUÍA está volando y listo para ayudar!');
            console.log('🏔️ Guiando turistas en Potrero de los Funes 24/7');
            console.log('📱 Bot conectado y funcionando correctamente\n');
        });

        // Evento de autenticación
        this.client.on('authenticated', () => {
            console.log('✅ Autenticación exitosa');
        });

        // Evento de fallo de autenticación
        this.client.on('auth_failure', (msg) => {
            console.error('❌ Fallo en la autenticación:', msg);
        });

        // Evento de desconexión
        this.client.on('disconnected', (reason) => {
            console.log('⚠️ Bot desconectado:', reason);
            this.botReady = false;
        });

        // Manejo de mensajes
        this.client.on('message', async (message) => {
            try {
                await this.handleMessage(message);
            } catch (error) {
                console.error('❌ Error procesando mensaje:', error);
                if (this.botReady) {
                    await message.reply('🦅 ¡Uy! Tuve un problemita técnico. ¡Dame un segundito y probá de nuevo! 😊');
                }
            }
        });

        // Inicializar cliente
        this.client.initialize().catch(error => {
            console.error('❌ Error inicializando cliente:', error);
        });
    }

    async handleMessage(message) {
        // Filtrar mensajes de grupos y propios
        if (message.from.includes('@g.us') || message.fromMe) {
            return;
        }

        // Verificar que el bot esté listo
        if (!this.botReady) {
            console.log('⚠️ Bot no está listo, ignorando mensaje');
            return;
        }

        const userPhone = message.from;
        const messageText = message.body.trim();

        console.log(`📨 ${userPhone}: ${messageText}`);

        // Inicializar sesión de usuario si no existe
        if (!this.userSessions.has(userPhone)) {
            this.userSessions.set(userPhone, {
                step: 'inicio',
                preferences: {},
                lastInteraction: Date.now()
            });
        }

        const userSession = this.userSessions.get(userPhone);

        // Reset de sesión si pasó mucho tiempo (30 minutos)
        if (Date.now() - userSession.lastInteraction > 30 * 60 * 1000) {
            userSession.step = 'inicio';
            userSession.preferences = {};
        }

        userSession.lastInteraction = Date.now();

        // Procesar mensaje
        const response = await this.processMessage(messageText.toLowerCase(), userSession);

        if (response) {
            await message.reply(response);
            console.log(`📤 Respuesta enviada a ${userPhone}`);
        }
    }

    async processMessage(text, userSession) {
        // Saludos o inicio
        if (this.isGreeting(text) || userSession.step === 'inicio') {
            userSession.step = 'menu_principal';
            return this.getWelcomeMessage();
        }

        // Comando volver
        if (this.isBackCommand(text)) {
            userSession.step = 'menu_principal';
            return this.getWelcomeMessage();
        }

        // Procesar según contexto
        return this.processContextualMessage(text, userSession);
    }

    processContextualMessage(text, userSession) {
        // Sobre el bot
        if (this.isAskingAboutBot(text)) {
            return this.getBotStory();
        }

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

        // Intendente
        if (this.isAskingAboutMayor(text)) {
            return this.getMayorInfo();
        }

        // Respuesta por defecto
        return this.getHelpfulResponse();
    }

    // FUNCIONES DE DETECCIÓN
    isGreeting(text) {
        const greetings = ['hola', 'buenas', 'buenos dias', 'buenas tardes', 'buenas noches',
            'ola', 'hello', 'hi', 'inicio', 'empezar', 'menu', 'condor', 'comenzar'];
        return greetings.some(greeting => text.includes(greeting));
    }

    isBackCommand(text) {
        const backCommands = ['volver', 'menu', 'inicio', 'atras', 'back', 'principal'];
        return backCommands.some(cmd => text.includes(cmd));
    }

    isAskingAboutBot(text) {
        const keywords = ['quien sos', 'que sos', 'quien eres', 'que eres', 'historia', 'sobre ti',
            'condor', 'bot', 'robot', 'asistente', 'quien', 'presentate', 'conocerte'];
        return keywords.some(keyword => text.includes(keyword));
    }

    isAskingForAccommodation(text) {
        const keywords = ['alojamiento', 'hotel', 'cabaña', 'apart', 'dormir', 'hostal',
            'posada', 'quedarse', 'hospedaje', 'lugar para dormir', 'donde quedarme',
            'donde me quedo', 'donde puedo dormir', '1'];
        return keywords.some(keyword => text.includes(keyword));
    }

    isAskingForFood(text) {
        const keywords = ['restaurante', 'comida', 'comer', 'gastronomia', 'café', 'bar',
            'pizza', 'parrilla', 'almorzar', 'cenar', 'donde comer', 'donde puedo comer',
            'que comer', 'comidas', '3'];
        return keywords.some(keyword => text.includes(keyword));
    }

    isAskingForActivities(text) {
        const keywords = ['actividad', 'que hacer', 'que puedo hacer', 'entretenimiento', 'paseo', 'turismo',
            'aventura', 'deporte', 'lago', 'trekking', 'kayak', 'diversion', '2', 'hacer en potrero',
            'actividades en potrero', 'que hay para hacer', 'opciones de entretenimiento', 'planes',
            'diversiones', 'atracciones', 'relax', 'relajarse', 'descanso', 'tranquilo', 'familia',
            'agua', 'acuaticas'];
        return keywords.some(keyword => text.includes(keyword));
    }

    isAskingForInfo(text) {
        const keywords = ['información', 'como llegar', 'ubicacion', 'distancia', 'direccion',
            'donde queda', 'como ir', 'llegar', 'ubicado', 'info', '4', 'informacion',
            'datos', 'detalles'];
        return keywords.some(keyword => text.includes(keyword));
    }

    isAskingForWeather(text) {
        const keywords = ['clima', 'tiempo', 'temperatura', 'lluvia', 'frio', 'calor', 'pronóstico'];
        return keywords.some(keyword => text.includes(keyword));
    }

    isAskingForContact(text) {
        const keywords = ['contacto', 'telefono', 'email', 'consulta', 'hablar', 'comunicar', '5'];
        return keywords.some(keyword => text.includes(keyword));
    }

    isAskingForPrices(text) {
        const keywords = ['precio', 'costo', 'cuanto', 'tarifa', 'valor', 'barato', 'económico'];
        return keywords.some(keyword => text.includes(keyword));
    }

    isAskingAboutMayor(text) {
        const keywords = ['intendente', 'alcalde', 'damian gomez', 'damián gomez', 'quien gobierna',
            'autoridades', 'gobierno local', 'quien manda'];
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

💬 *¿Qué te gustaría saber?*

1️⃣ 🏨 *Alojamientos* (hoteles, cabañas, apart)
2️⃣ 🏃‍♂️ *Actividades* (aventura, lago, familia)  
3️⃣ 🍽️ *Gastronomía* (restaurantes, cafés)
4️⃣ ℹ️ *Información general* (clima, ubicación)
5️⃣ 📞 *Contacto directo*

✨ *Escribí el número o la palabra que te interese*
Ejemplo: "1" o "alojamientos"

¡Hablame como si fuéramos amigos! 😊`,

            `🦅 ¡Qué bueno que llegaste hasta acá! Soy *CÓNDOR GUÍA* y estoy re contento de poder ayudarte.

🌊 Potrero de los Funes te está esperando con su lago cristalino, las sierras que te van a enamorar y una calidez que no vas a encontrar en otro lado.

💫 *¿En qué puedo darte una mano?*

1️⃣ 🏨 Alojamientos 
2️⃣ 🏃‍♂️ Actividades
3️⃣ 🍽️ Gastronomía  
4️⃣ ℹ️ Información
5️⃣ 📞 Contacto

🗣️ Elegí una opción o hablame tranqui, como si estuviéramos tomando un mate juntos 😄`
        ];

        return welcomes[Math.floor(Math.random() * welcomes.length)];
    }

    getBotStory() {
        return `🦅 ¡Hola! Te cuento mi historia...

Soy *CÓNDOR GUÍA*, el asistente virtual oficial de Potrero de los Funes. Mi nombre viene del majestuoso cóndor que surca los cielos de nuestras sierras puntanas.

🏔️ *Mi misión:*
Ayudar a cada visitante a descubrir la magia de Potrero de los Funes, ese rincón único de San Luis donde el lago cristalino se abraza con las montañas.

🤖 *¿Qué hago?*
- Te guío para encontrar el alojamiento perfecto
- Te cuento sobre las actividades más increíbles
- Te recomiendo dónde comer rico
- Te doy toda la info práctica que necesités
- ¡Y estoy disponible 24/7!

💙 *Mi objetivo:*
Que tu experiencia en Potrero sea tan inolvidable como el vuelo de un cóndor sobre nuestras cumbres. Cada consulta que me hacés me ayuda a ser mejor guía para vos y futuros visitantes.

🌟 *Un dato:*
Fui creado específicamente para este paraíso serrano, así que conozco cada rincón, cada sendero y cada secreto que Potrero tiene para ofrecerte.

✨ ¿Estás listo para que te acompañe en esta aventura por uno de los destinos más hermosos de Argentina?

💬 Ahora que me conocés, ¿en qué puedo ayudarte?

↩️ Escribí *"volver"* para ir al menú principal`;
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

        if (text.includes('pet') || text.includes('mascota') || text.includes('perro')) {
            filteredAlojamientos = filteredAlojamientos.filter(a =>
                a.servicios && a.servicios.some(s => s.toLowerCase().includes('pet')) ||
                a.descripcion && a.descripcion.toLowerCase().includes('pet'));
            filterApplied = true;
            filterDescription += (filterDescription ? " y pet-friendly" : "pet-friendly");
        }

        if (text.includes('jacuzzi') || text.includes('spa') || text.includes('hidromasaje')) {
            filteredAlojamientos = filteredAlojamientos.filter(a =>
                a.servicios && a.servicios.some(s => s.toLowerCase().includes('spa') || s.toLowerCase().includes('jacuzzi')) ||
                a.descripcion && a.descripcion.toLowerCase().includes('spa') || a.descripcion && a.descripcion.toLowerCase().includes('jacuzzi'));
            filterApplied = true;
            filterDescription += (filterDescription ? " y spa/jacuzzi" : "con spa/jacuzzi");
        }

        if (text.includes('jardin') || text.includes('jardín') || text.includes('parque') || text.includes('verde')) {
            filteredAlojamientos = filteredAlojamientos.filter(a =>
                a.servicios && a.servicios.some(s => s.toLowerCase().includes('jardin') || s.toLowerCase().includes('jardín')));
            filterApplied = true;
            filterDescription += (filterDescription ? " y jardín" : "con jardín");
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

        // MEZCLAR ALEATORIAMENTE y tomar solo 3
        const shuffledAlojamientos = this.shuffleArray(filteredAlojamientos);
        const recommendations = shuffledAlojamientos.slice(0, 3);

        if (recommendations.length === 0) {
            return `🦅 ¡Uy! No encontré alojamientos exactamente con eso que me pedís, pero no te preocupes.

🏨 Tenemos más de 120 opciones increíbles en Potrero. Desde hoteles de lujo hasta cabañas súper acogedoras.

🌐 Te recomiendo que eches un vistazo acá donde están todos:
https://www.turismoenpotrerodelosfunes.com/alojamiento

💬 ¿Querés que te cuente sobre algún tipo en particular? 
Escribí "hoteles", "cabañas" o "apart hotels"

↩️ Escribí *"volver"* para ir al menú principal`;
        }

        let response = filterApplied
            ? `🦅 ¡Perfecto! Te encontré algunos alojamientos ${filterDescription} que te van a encantar:\n\n`
            : `🦅 ¡Genial! Te traigo algunas opciones de alojamiento seleccionadas al azar:\n\n`;

        recommendations.forEach((aloj, index) => {
            response += `${index + 1}️⃣ *${aloj.nombre}*\n`;
            if (aloj.descripcion) response += `   ${aloj.descripcion}\n`;
            response += `   📍 ${aloj.domicilio}\n`;
            if (aloj.telefono) response += `   📞 ${aloj.telefono}\n`;
            if (aloj.servicios && aloj.servicios.length > 0) {
                response += `   ✨ ${aloj.servicios.slice(0, 3).join(', ')}\n`;
            }
            response += `\n`;
        });

        response += `🌐 *¿Querés ver todas las opciones?*
https://www.turismoenpotrerodelosfunes.com/alojamiento

💬 Si necesitás algo específico (con jacuzzi, spa, jardín, etc.) ¡decime!

↩️ Escribí *"volver"* para ir al menú principal`;

        return response;
    }

    findRestaurants(text, userSession) {
        let filteredRestaurants = [...restaurantes];
        let filterApplied = false;
        let filterDescription = "";

        // Filtros específicos
        if (text.includes('café') || text.includes('cafeteria')) {
            filteredRestaurants = filteredRestaurants.filter(r =>
                r.nombre.toLowerCase().includes('café') || r.nombre.toLowerCase().includes('cafeteri'));
            filterApplied = true;
            filterDescription = "cafeterías";
        }

        if (text.includes('pizza')) {
            filteredRestaurants = filteredRestaurants.filter(r =>
                r.nombre.toLowerCase().includes('pizza'));
            filterApplied = true;
            filterDescription = "pizzerías";
        }

        if (text.includes('parrilla') || text.includes('asado')) {
            filteredRestaurants = filteredRestaurants.filter(r =>
                r.nombre.toLowerCase().includes('parrilla'));
            filterApplied = true;
            filterDescription = "parrillas";
        }

        // MEZCLAR ALEATORIAMENTE y tomar solo 4
        const shuffledRestaurants = this.shuffleArray(filteredRestaurants);
        const recommendations = shuffledRestaurants.slice(0, 4);

        if (recommendations.length === 0) {
            return `🦅 ¡No encontré exactamente lo que buscás, pero tranqui!

🍽️ En Potrero tenemos una gastronomía increíble, desde restaurants con vista al lago hasta cafés súper acogedores.

🌐 Mirá todas las opciones gastronómicas acá:
https://www.turismoenpotrerodelosfunes.com/gastronomia

💬 ¿Te pinta algo en particular? Escribí "café", "pizza" o "parrilla"

↩️ Escribí *"volver"* para ir al menú principal`;
        }

        let response = filterApplied
            ? `🦅 ¡Excelente elección! Te encontré ${filterDescription} que están buenísimas:\n\n`
            : `🦅 ¡Qué rico! Te traigo algunas opciones gastronómicas que no te podés perder:\n\n`;

        recommendations.forEach((rest, index) => {
            response += `${index + 1}️⃣ *${rest.nombre}*\n`;
            response += `   📍 ${rest.direccion}\n`;
            if (rest.horario && rest.horario !== '') response += `   🕐 ${rest.horario}\n`;
            if (rest.telefono && rest.telefono !== 'Sin números') response += `   📞 ${rest.telefono}\n`;
            if (rest.redesSociales && rest.redesSociales !== '') response += `   📱 ${rest.redesSociales}\n`;
            response += `\n`;
        });

        response += `🌐 *¿Querés ver todo el mapa gastronómico?*
https://www.turismoenpotrerodelosfunes.com/gastronomia

🍽️ Desde restaurants con vista al lago hasta cafés para un buen mate, ¡en Potrero comés increíble! 😋

↩️ Escribí *"volver"* para ir al menú principal`;

        return response;
    }

    findActivities(text, userSession) {
        // Detectar tipo específico de actividad
        if (text.includes('relax') || text.includes('relajarse') || text.includes('descanso') || text.includes('tranquilo')) {
            return this.getRelaxActivities();
        }

        if (text.includes('aventura') || text.includes('adrenalina') || text.includes('extremo')) {
            return this.getAdventureActivities();
        }

        if (text.includes('familia') || text.includes('niños') || text.includes('chicos')) {
            return this.getFamilyActivities();
        }

        if (text.includes('agua') || text.includes('lago') || text.includes('acuaticas')) {
            return this.getWaterActivities();
        }

        // Respuesta general de actividades
        let response = `🦅 ¡Uh, las actividades! Esta es mi parte favorita porque Potrero tiene de TODO.

🌊 *En el Lago:*
- Kayak y canotaje (¡súper relajante!)
- Hidropedales familiares  
- Pesca deportiva
- Natación en aguas cristalinas

🏔️ *Aventura y Naturaleza:*
- Trekking al Salto de la Moneda
- Mountain bike por las sierras
- Cuatriciclos (¡pura adrenalina!)
- Caminatas por el Parque Nativo

👨‍👩‍👧‍👦 *Para Toda la Familia:*
- Minigolf temático
- Complejo La Salagria con tirolesa
- Renta-bike para pasear tranqui
- Circuito del lago (ideal para fotos)

⛰️ *Lugares Imperdibles:*
- Quebrada de los Cóndores
- Travesía de las Cumbres (11km de puro paisaje)
- Valle de Piedra
- Lagunas de las Uvas

🌐 *¿Querés ver todo con detalles, horarios y contactos?*
https://www.turismoenpotrerodelosfunes.com/actividades

💬 Decime qué onda tenés: ¿aventura, relax, familia, agua? ¡Te armo el plan perfecto!

↩️ Escribí *"volver"* para ir al menú principal`;

        return response;
    }

    getRelaxActivities() {
        return `🦅 ¡Perfecto! Te armo el plan más relajante de Potrero:

🧘‍♀️ *Para Relajarte al Máximo:*

🌊 *Actividades Zen:*
- Pesca deportiva en el lago (súper relajante)
- Caminata suave por el Parque Nativo
- Paseo en hidropedales sin apuro
- Contemplar el atardecer desde el mirador

🚶‍♂️ *Caminatas Tranquilas:*
- Circuito del lago (6km de paisaje puro)
- Sendero a las Lagunas de las Uvas
- Paseo por la Quebrada de los Cóndores

☕ *Momentos de Pausa:*
- Tarde de mate con vista al lago
- Picnic en el Parque Nativo
- Lectura al aire libre
- Fogón nocturno bajo las estrellas

🏔️ *Lugares para Desconectar:*
- Mirador natural con vista panorámica
- Orillas del lago para meditar
- Senderos sombreados del parque

💆‍♀️ ¿Buscás algo con spa o relajación en tu alojamiento? ¡Decime y te recomiendo lugares con esos servicios!

↩️ Escribí *"volver"* para ir al menú principal`;
    }

    getAdventureActivities() {
        return `🦅 ¡Uh, adrenalina pura! Te armo el plan más aventurero:

🔥 *Aventura y Adrenalina:*

🏍️ *Actividades Extremas:*
- Cuatriciclos por las sierras (¡pura emoción!)
- Mountain bike en senderos desafiantes
- Tirolesa en Complejo La Salagria
- Trekking challenging al Salto de la Moneda

🧗‍♂️ *Desafíos Naturales:*
- Escalada en formaciones rocosas
- Travesía de las Cumbres (11km de aventura)
- Exploración del Valle de Piedra
- Senderos técnicos de montaña

🌊 *Aventura Acuática:*
- Kayak en aguas abiertas del lago
- Windsurf (cuando hay viento)
- Natación de resistencia
- Pesca deportiva en kayak

⛰️ *Expediciones:*
- Caminata nocturna con linternas
- Observación de fauna silvestre
- Fotografía de aventura
- Campamento bajo las estrellas

🎯 *Para los Más Osados:*
- Circuito completo en bicicleta (25km)
- Trekking de día completo
- Competencias de resistencia

¿Tenés experiencia en algún deporte? ¡Contame y te sugiero el nivel perfecto!

↩️ Escribí *"volver"* para ir al menú principal`;
    }

    getFamilyActivities() {
        return `🦅 ¡Genial! Plan familiar perfecto en Potrero:

👨‍👩‍👧‍👦 *Diversión para Toda la Familia:*

🎯 *Actividades Seguras para Chicos:*
- Minigolf temático (súper divertido)
- Hidropedales familiares en el lago
- Paseo en bicicleta por el circuito
- Juegos en el Parque Nativo

🌊 *En el Lago (para todas las edades):*
- Natación en aguas tranquilas
- Construcción de castillos de arena
- Búsqueda de piedras y caracolas
- Picnic en las orillas

🚶‍♀️ *Caminatas Fáciles:*
- Sendero corto a la Quebrada de los Cóndores
- Paseo por el centro de Potrero
- Circuito del lago (se puede hacer en partes)
- Visita al Parque Nativo

🎨 *Actividades Creativas:*
- Fotografía familiar en paisajes únicos
- Recolección de hojas y flores
- Observación de aves locales
- Dibujo al aire libre

🍖 *Experiencias Compartidas:*
- Asado familiar con parrillas del parque
- Fogón nocturno con marshmallows
- Mateada con vista al lago
- Tarde de juegos al aire libre

💡 *Tip:* Muchas actividades son gratuitas y perfectas para compartir momentos únicos.

↩️ Escribí *"volver"* para ir al menú principal`;
    }

    getWaterActivities() {
        return `🦅 ¡Excelente! Te cuento todo sobre las actividades acuáticas:

🌊 *Diversión en el Agua:*

🚣 *Deportes Acuáticos:*
- Kayak individual o doble
- Canotaje familiar
- Stand up paddle (SUP)
- Windsurf cuando hay viento

🚲 *Para Relajarse en el Agua:*
- Hidropedales (súper divertido)
- Natación recreativa
- Flotar tranqui en el lago
- Juegos acuáticos familiares

🎣 *Pesca Deportiva:*
- Pesca desde la orilla
- Pesca desde kayak
- Pesca nocturna
- Torneos de pesca (temporada)

🏊‍♂️ *Natación:*
- Aguas cristalinas y limpias
- Temperatura agradable en verano
- Zonas seguras para niños
- Competencias de natación

🌅 *Experiencias Especiales:*
- Kayak al amanecer
- Paseo en hidropedal al atardecer
- Pesca con vista panorámica
- Fotografía acuática

📅 *Temporadas:*
- Verano: Todas las actividades disponibles
- Invierno: Actividades con equipo adecuado

💰 *Alquileres disponibles en el lugar*
¿Te interesa alguna actividad en particular? ¡Te doy más detalles!

↩️ Escribí *"volver"* para ir al menú principal`;
    }

    provideGeneralInfo(text) {
        return `🦅 ¡Te cuento todo sobre nuestro paraíso serrano!

📍 *Ubicación:*
- A solo 19 km de San Luis Capital (25 minutos en auto)
- Coordenadas: -33.2659, -66.2438
- Acceso por Autopista de las Serranías Puntanas

🚗 *Cómo llegar:*
- Desde San Luis: Ruta 18 hacia El Volcán
- Desde Córdoba: 200 km (2.5 horas)
- Desde Mendoza: 180 km (2 horas) 
- Desde Buenos Aires: 750 km (8 horas)

🏔️ *Lo que hace único a Potrero:*
- Lago artificial de 91 hectáreas
- Circuito Internacional de 6.2 km
- Sierras que abrazan el valle
- Aire puro de montaña
- Más de 120 alojamientos
- Gastronomía con vista al lago

❄️ *Temporada actual - INVIERNO:*
- Temperaturas: 5°C a 15°C (día) / -2°C a 8°C (noche)
- Días soleados y aire cristalino
- Ideal para fogones y caminatas matinales
- ¡Los atardeceres son mágicos!

🎯 *Distancias desde el centro:*
- Salto de la Moneda: 3 km
- Parque Nativo: 5 km  
- Valle de Piedra: 8 km
- Quebrada de los Cóndores: En el acceso

🌐 *Web oficial:*
https://www.turismoenpotrerodelosfunes.com

💬 ¿Necesitás algo más específico? 

↩️ Escribí *"volver"* para ir al menú principal`;
    }

    getWeatherInfo() {
        return `🦅 ¡Te cuento sobre nuestro clima serrano!

❄️ *INVIERNO EN POTRERO (Temporada actual):*

🌡️ *Temperaturas:*
- Día: 5°C a 15°C (súper agradable al sol)
- Noche: -2°C a 8°C (¡perfecto para fogones!)
- Sensación térmica: Seca y fresca

☀️ *Características:*
- Días soleados y cielos despejados
- Aire puro de montaña
- Poca humedad (ideal para respirar profundo)
- Vientos suaves
- Posible escarcha matinal (¡hermosa para fotos!)

🧥 *Qué traer:*
- Campera abrigada para la noche
- Ropa en capas (se saca/pone fácil)
- Calzado cerrado y cómodo
- Gorro y guantes para las noches frías
- Protector solar (el sol pega fuerte en altura)

🏔️ *Lo mejor del invierno acá:*
- Atardeceres increíbles sobre el lago
- Fogones a la noche (romántico y cálido)
- Caminatas matinales con escarcha
- Aire tan puro que te vas a sentir renovado
- ¡Menos turistas = más tranquilidad!

🌊 *El lago en invierno:*
- Aguas cristalinas como espejo
- Perfectas para fotos reflexivas
- Ideal para kayak (con abrigo adecuado)

💬 ¿Pensás venir pronto? ¡El invierno en Potrero es una experiencia única!

↩️ Escribí *"volver"* para ir al menú principal`;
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
- Web: www.turismoenpotrerodelosfunes.com
- Instagram: @potrero.encanta
- Facebook: Potrero Encanta
- TikTok: @potrero.encanta

📱 *WhatsApp directo:*
Este mismo número que estás usando ahora.
¡Guardame como "CÓNDOR GUÍA - Potrero"!

🤝 *¿Necesitás hablar con una persona?*
Llamá a la oficina en horario de atención o escribí por acá. Si no estoy disponible, alguien del equipo te va a responder.

💬 ¿En qué más te puedo ayudar?

↩️ Escribí *"volver"* para ir al menú principal`;
    }

    getMayorInfo() {
        return `🦅 ¡Te cuento sobre nuestro intendente!

👨‍💼 *Intendente Damián Gómez*

🏠 **Damián Gómez** nació y creció en Potrero de los Funes. Durante más de dos décadas fue bombero voluntario, siempre cerca de la gente y las necesidades del lugar. 

🗳️ En 2021 asumió como intendente, con la idea de impulsar el turismo, mejorar los servicios y cuidar el entorno natural que hace único a Potrero. 

⚖️ Su gestión busca equilibrar crecimiento y tradición, manteniendo la identidad que los vecinos sienten propia.

🎯 *Principales enfoques de gestión:*
- Desarrollo turístico sustentable
- Mejora de servicios públicos
- Cuidado del medio ambiente
- Fortalecimiento de la identidad local
- Apoyo a emprendedores locales

🤝 *Experiencia previa:*
- Más de 20 años como bombero voluntario
- Profundo conocimiento de la comunidad
- Compromiso con el servicio público

🏔️ Su visión es que Potrero siga siendo ese lugar especial que enamora a quienes lo visitan, sin perder la esencia que lo hace único.

💬 ¿Querés saber algo más sobre la gestión local o el gobierno de Potrero?

↩️ Escribí *"volver"* para ir al menú principal`;
    }

    providePriceInfo() {
        return `🦅 ¡Te cuento sobre los precios aproximados en Potrero para que puedas planificar!

🏨 *Alojamientos (rango general por noche):*
- Hostales/Posadas: Más económico
- Cabañas: Precio medio
- Apart Hotels: Precio medio-alto  
- Hoteles: Más exclusivo

🍽️ *Gastronomía:*
- Desayunos y meriendas: Accesible
- Almuerzos y cenas: Variedad de precios
- Cafeterías: Precios módicos
- Restaurantes: Según el lugar y menú

🏃‍♂️ *Actividades:*
- Muchas actividades al aire libre son gratuitas
- Deportes acuáticos: Consultar en el lugar
- Excursiones: Depende de la duración
- Alquiler de equipos: Precios variables

⛽ *Otros gastos:*
- Combustible desde San Luis: Moderado
- Estacionamiento: Gratis en la mayoría de lugares
- Entrada al lago: Gratis

💡 *Tips para ahorrar:*
- Vení en temporada baja (mayo-agosto)
- Alojamientos con cocina para cocinar
- Muchas actividades al aire libre son gratuitas
- Llevá abrigo para estar cómodo

🌐 *Para precios específicos:*
https://www.turismoenpotrerodelosfunes.com/alojamiento

💬 ¿Tenés un presupuesto en mente? ¡Te ayudo a armarte el plan perfecto!

↩️ Escribí *"volver"* para ir al menú principal`;
    }

    getHelpfulResponse() {
        const responses = [
            `🦅 ¡Ey! Me parece que no entendí bien, pero no hay drama.

😊 *Probá con estas opciones:*
1️⃣ Alojamientos (hoteles, cabañas)
2️⃣ Actividades (qué hacer, entretenimiento)
3️⃣ Gastronomía (restaurantes, comida)
4️⃣ Información (cómo llegar, clima)
5️⃣ Contacto (hablar con alguien)

💬 O decime más claro: 
- "¿Qué puedo hacer en Potrero?"
- "¿Dónde puedo comer?"
- "Necesito alojamiento"

↩️ Escribí *"volver"* para ir al menú principal`,

            `🦅 ¡Ups! No conecté con tu pregunta, pero te ayudo.

🤔 *¿Buscás info sobre:*
- Actividades y entretenimiento
- Lugares para dormir  
- Restaurantes y comida
- Cómo llegar a Potrero
- Hablar con una persona

¡Charlame tranqui y específico! Por ejemplo:
"¿Qué actividades hay?" o "Necesito hotel"

↩️ Escribí *"volver"* para ir al menú principal`,

            `🦅 ¡Disculpá! Creo que no pesqué bien tu consulta.

✨ *Probá preguntarme:*
- "¿Qué hacer en Potrero?"
- "Alojamientos con piscina"
- "Restaurantes recomendados"
- "¿Cómo está el clima?"
- "¿Cómo llego?"

¡Estoy acá para hacer tu experiencia en Potrero inolvidable! 💙

↩️ Escribí *"volver"* para ir al menú principal`
        ];

        return responses[Math.floor(Math.random() * responses.length)];
    }
}

// Inicializar CÓNDOR GUÍA con manejo de errores
console.log('🦅 Iniciando CÓNDOR GUÍA - Asistente de Potrero de los Funes...');
console.log('🏔️ Preparando la mejor experiencia turística...\n');

try {
    new CondorGuiaBot();
} catch (error) {
    console.error('❌ Error crítico al inicializar el bot:', error);
    process.exit(1);
}

// Manejo de errores no capturados
process.on('unhandledRejection', (reason, promise) => {
    console.error('❌ Unhandled Rejection at:', promise, 'reason:', reason);
});

process.on('uncaughtException', (error) => {
    console.error('❌ Uncaught Exception:', error);
    process.exit(1);
});