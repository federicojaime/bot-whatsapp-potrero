const MenuService = require('./menuService');

class ResponseService {
    constructor() {
        this.menuService = new MenuService();
    }

    getAccommodationOptions() {
        return `🏨 *ALOJAMIENTOS EN POTRERO*

*¿Qué tipo de alojamiento buscás?*

🏨 *Hoteles* - Comfort y servicios
🏡 *Cabañas* - Naturaleza y privacidad  
🏢 *Apart Hotels* - Estadías largas

También podés preguntar por:
- "precio promedio"
- "con piscina" 
- "pet friendly"
- "vista al lago"

${this.menuService.getBackToMenuOption()}`;
    }

    getHotels() {
        return `🏨 *HOTELES RECOMENDADOS*

🌟 *Hotel Potrero de los Funes*
📍 Ruta 18 Km. 16
⭐ 4.8/5 - Lujo y vista al lago
💰 Desde $25,000/noche
📞 2664 440038

🌟 *Posada Spa Terrazas*  
📍 Av. Circuito del Lago
⭐ 4.6/5 - Spa y wellness
💰 Consultar precios
📞 266 4777751

🌟 *Aguamansa Apart Hotel*
📍 Ruta N° 18 Camino a El Volcán
⭐ 4.3/5 - Vista a las sierras
💰 Desde $18,000/noche
📞 2664 851673

¿Te interesa alguno en particular? 
Escribí el nombre para más info.

${this.menuService.getBackToMenuOption()}`;
    }

    getActivitiesOptions() {
        return `🏃‍♂️ *ACTIVIDADES EN POTRERO*

*¿Qué tipo de aventura buscás?*

🌊 *Deportes acuáticos* - Lago y agua
🎢 *Aventura extrema* - Adrenalina pura
👨‍👩‍👧‍👦 *Para toda la familia* - Diversión segura
🚶‍♂️ *Senderismo* - Naturaleza y caminatas

También podés preguntar:
- "precios de actividades"
- "horarios" 
- "reservas"
- "que hacer hoy"

${this.menuService.getBackToMenuOption()}`;
    }

    getWaterActivities() {
        return `🌊 *ACTIVIDADES ACUÁTICAS*

🚣 *Escuela de Canotaje*
- Kayak y canoa para todos los niveles
- 📍 Club Náutico Potrero
- ⏰ 2-3 horas por clase
- 💰 Consultar precios

🚲 *Hidropedales*
- Paseo familiar por el lago
- 📍 Muelle principal
- ⏰ 30 min a 1 hora
- 💰 Sin reserva previa
- 🕙 10:00hs a 18:00hs

🏊‍♂️ *Natación en el Lago*
- Aguas cristalinas
- Temporada: Primavera-Verano-Otoño
- 🆓 Actividad gratuita

¿Necesitás más info de alguna?

${this.menuService.getBackToMenuOption()}`;
    }

    getContactInfo() {
        return `📞 *CONTACTO DIRECTO*

🏢 *Oficina de Turismo*
📧 turismopotrerodelosfunes@gmail.com
📱 +54 266 4770432

⏰ *Horarios de atención:*
Lunes a Domingo: 8:00 a 20:00hs

📍 *Ubicación:*
Centro de Potrero de los Funes
San Luis, Argentina

🌐 *Web oficial:*
www.turismoenpotrerodelosfunes.com

💬 *¿Querés hablar con una persona?*
Llamanos o escribinos por WhatsApp en horario de oficina.

${this.menuService.getBackToMenuOption()}`;
    }

    getWeatherInfo() {
        return `🌤️ *CLIMA EN POTRERO*

❄️ *TEMPORADA ACTUAL: INVIERNO*

🌡️ *Temperaturas típicas:*
- Día: 5°C a 15°C  
- Noche: -2°C a 8°C

☁️ *Condiciones:*
- Días soleados y frescos
- Noches frías (ideal para fogones)
- Posible escarcha matinal
- Aire puro y seco

🧥 *Qué llevar:*
- Campera abrigada
- Ropa en capas
- Calzado cerrado
- Gorro y guantes para la noche

🏔️ *Actividades de invierno:*
- Caminatas matinales con escarcha
- Fogones junto al lago
- Fotografía de paisajes helados

${this.menuService.getBackToMenuOption()}`;
    }

    getLocationInfo() {
        return `📍 *CÓMO LLEGAR A POTRERO*

🚗 *En auto desde San Luis capital:*
- 📏 Distancia: 25 km (30 minutos)
- 🛣️ Ruta: Autopista de las Serranías Puntanas
- ⛽ Hay estaciones de servicio en el camino

✈️ *Desde otras provincias:*
- Aeropuerto más cercano: San Luis (30 km)
- Desde Córdoba: 200 km (2.5 horas)
- Desde Mendoza: 180 km (2 horas)
- Desde Buenos Aires: 750 km (8 horas)

🚌 *Transporte público:*
- Hay servicios desde San Luis
- Consultar horarios en terminal

🗺️ *Coordenadas GPS:*
-33.2659, -66.2438

*Google Maps:* "Potrero de los Funes, San Luis"

${this.menuService.getBackToMenuOption()}`;
    }
}

module.exports = ResponseService;