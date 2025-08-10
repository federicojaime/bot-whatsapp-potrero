class MenuService {
    getWelcomeMessage() {
        return `🏔️ ¡Hola! Bienvenido a *Potrero de los Funes*

🤖 Soy tu asistente virtual de turismo las 24hs.

*¿En qué puedo ayudarte?*

1️⃣ 🏨 *Alojamientos* - Hoteles, cabañas, apart
2️⃣ 🏃‍♂️ *Actividades* - Aventura, deportes, familia  
3️⃣ 🍽️ *Gastronomía* - Restaurantes y cafés
4️⃣ ℹ️ *Información* - Clima, ubicación, consejos
5️⃣ 📞 *Contacto* - Hablar con una persona

Escribí el *número* o *palabra clave* que te interese.

_Ejemplo: "1" o "alojamientos"_`;
    }

    getBackToMenuOption() {
        return `\n\n↩️ Escribí *"volver"* para ir al menú principal`;
    }
}

module.exports = MenuService;