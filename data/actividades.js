// data/actividades.js
const actividades = [
  {
    id: 1,
    titulo: "Travesía de las Cumbres",
    descripcion: "Una ruta de alta sierra de 11 km con vistas panorámicas impresionantes. Ideal para longboard y admirar el paisaje desde 1270 metros de altura.",
    tipo: 'scenic_route', // Cambiar a clave de traducción
    duracion: '1:30 horas',
    ubicacion: 'Entre Potrero de los Funes y La Punta',
    comoLlegar: 'Tomá la Calle Los Paraísos desde Potrero de los Funes',
    mapaUrl: 'https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d53418.95770388624!2d-66.2841983!3d-33.1961375!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95d4406c9769f4df%3A0xee2035340eca0378!2sMirador%20de%20la%20Punta!5e0!3m2!1ses!2sar!4v1727413049875!5m2!1ses!2sar',
  },
  {
    id: 2,
    titulo: "Quebrada de los Cóndores",
    descripcion: "Portal de ingreso al valle con paredes graníticas perfectas. Disfrutá de una tarde junto al río Potrero.",
    tipo: 'natural_area', // Cambiar a clave de traducción
    duracion: '1 hora',
    ubicacion: 'Entrada de Potrero de los Funes',
    comoLlegar: 'Ubicada en el acceso principal a Potrero de los Funes',
    mapaUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15874.258044131051!2d-66.24929045389233!3d-33.23632971698669!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95d43fd45e5df31f%3A0xbcae846e2d14936a!2sQuebrada%20de%20los%20C%C3%B3ndores!5e0!3m2!1ses!2sar!4v1727414071459!5m2!1ses!2sar',
  },
  {
    id: 3,
    titulo: "Lago Potrero de los Funes",
    descripcion: "Espejo de agua de 91 hectáreas ideal para pesca, windsurf y canotaje. Rodeado por el famoso Circuito Internacional.",
    tipo: 'lake', // Cambiar a clave de traducción
    duracion: 'Todo el día',
    ubicacion: 'Centro de Potrero de los Funes',
    comoLlegar: 'Accesible desde el centro de la localidad',
    mapaUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13349.685066952065!2d-66.24420395152288!3d-33.229265426511745!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95d4156304a2f087%3A0x932b6ed40a2b221!2sEmbalse%20Potrero%20de%20los%20Funes!5e0!3m2!1ses!2sar!4v1727414105925!5m2!1ses!2sar',
  },
  {
    id: 5,
    titulo: "Parque Nativo",
    descripcion: "Parque Nativo es un espacio de 7 hectáreas de naturaleza que combina flora nativa y exótica, ideal para disfrutar de un día al aire libre. Perfecto para un día de campo con todas las comodidades. Cuenta con senderos señalizados, zonas de picnic con parrillas, y áreas recreativas para niños. Ofrece actividades como avistamiento de aves, paseos en bicicleta, y talleres de fotografía natural. La entrada es totalmente gratuita y está abierto todos los días de 08:00 a 19:00, incluyendo feriados.",
    tipo: 'nature_park', // Cambiar a clave de traducción
    duracion: '3-4 horas',
    ubicacion: 'Sobre el Circuito Internacional',
    comoLlegar: 'Tomá el camino hacia El Volcán desde Potrero de los Funes',
    mapaUrl: 'https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d26699.364463850987!2d-66.233904!3d-33.229284!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95d4157a8b283eb5%3A0x7156cf6fb364fbea!2sParque%20Nativo!5e0!3m2!1ses!2sar!4v1738951966356!5m2!1ses!2sar',
  },
  {
    id: 6,
    titulo: "Salto de la Moneda",
    descripcion: "Sendero ascendente con flora autóctona que lleva a un impresionante salto de agua de 10 metros de altura.",
    tipo: 'waterfall', // Cambiar a clave de traducción
    duracion: '1-2 horas',
    ubicacion: 'Al norte de Potrero de los Funes',
    comoLlegar: 'Seguí el sendero señalizado desde el centro de la localidad',
    mapaUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13353.943771547963!2d-66.24101165154718!3d-33.20135442096605!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95d4155361f0e58d%3A0xbdffc9171e831650!2sSalto%20de%20la%20Moneda!5e0!3m2!1ses!2sar!4v1738952023914!5m2!1ses!2sar',
  },
  {
    id: 7,
    titulo: "Parroquia San Antonio de Padua",
    descripcion: "Histórica capilla de 1957 con un pesebre electrónico único, ubicada en el corazón de Potrero de los Funes.",
    tipo: 'historic_site', // Cambiar a clave de traducción
    duracion: '30 minutos',
    ubicacion: 'Centro Cívico de Potrero de los Funes',
    comoLlegar: 'Ubicada en el centro de la localidad, fácilmente accesible a pie',
    mapaUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13353.943771547963!2d-66.24101165154718!3d-33.20135442096605!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95d43e84f2bedf27%3A0xddfce233bbd733f0!2sCapilla%20San%20Antonio!5e0!3m2!1ses!2sar!4v1738952065194!5m2!1ses!2sar',
  },
  {
    id: 9,
    titulo: "Paseo del Lago",
    descripcion: "Punto panorámico con vistas impresionantes del lago y las sierras circundantes.",
    tipo: 'viewpoint', // Cambiar a clave de traducción
    duracion: '1 hora',
    ubicacion: 'Al este del Lago Potrero de los Funes',
    comoLlegar: 'Seguí las señales desde el Circuito Internacional',
    mapaUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3337.272422918556!2d-66.23616522496036!3d-33.23316578641621!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95d4157cdf2383b5%3A0x1d8ae56ec70f82d6!2sLago%20Potrero%20De%20Los%20Funes!5e0!3m2!1ses!2sar!4v1727414266581!5m2!1ses!2sar',
  },
  {
    id: 10,
    titulo: "Valle de Piedra",
    descripcion: "Un impresionante valle con formaciones rocosas milenarias que crean un paisaje único. Ideal para trekking, fotografía y actividades al aire libre.",
    tipo: 'natural_area', // Cambiar a clave de traducción
    duracion: '2-3 horas',
    ubicacion: 'Al sureste de Potrero de los Funes',
    comoLlegar: 'Tomá la Ruta Provincial 9 en dirección al Valle de Piedra desde el centro de la localidad.',
    mapaUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d11233.371665180171!2d-66.23675503122277!3d-33.16946579069872!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95d46a9c9b80ced7%3A0x6f1782d567d7daea!2sValle%20De%20Piedra!5e0!3m2!1ses!2sar!4v1738952159702!5m2!1ses!2sar'
  },
  {
    id: 11,
    titulo: "Laguna de las Uvas",
    descripcion: "Una laguna rodeada de viñedos y paisajes pintorescos. Perfecta para un día de relajación, caminatas suaves y degustaciones de productos regionales.",
    tipo: 'lagoon', // Cambiar a clave de traducción
    duracion: '2 horas',
    ubicacion: 'A 5 km al norte de Potrero de los Funes',
    comoLlegar: 'Accedé por los senderos ubicados atrás de la Capilla de la localidad.',
    mapaUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3339.248200975208!2d-66.21264692496324!3d-33.18135868378072!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95d46b56fdc3a4a5%3A0xec2ee72efc14d5e9!2sLagunas%20de%20las%20Uvas!5e0!3m2!1ses!2sar!4v1738952201790!5m2!1ses!2sar'
  },
];
module.exports = actividades;
