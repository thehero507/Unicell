// ==========================================
// Unicel - funciones.js
// Catálogo real con descripciones detalladas, banner interactivo en movimiento,
// animación fly-to-cart, cajón lateral de carrito en vivo
// y generación de factura comercial al finalizar compra
// ==========================================

const PRODUCTOS_BASE = [
    // ==========================================
    // CATEGORÍA 1: CELULARES (10 equipos reales de las principales marcas)
    // ==========================================
    {
        "id": 1, "marca": "Celulares", "nombre": "Samsung Galaxy S24 Ultra",
        "detalle": "512 GB · 12 GB RAM · Titanio 5G",
        "descripcion": "Marco de titanio con S-Pen integrado, pantalla Dynamic AMOLED 2X de 6.8\" QHD+ a 120Hz y cámara cuádruple de 200 MP con zoom óptico 5x.",
        "precio": 1299, "oferta": 0, "imagen": "imagenes/samsung-1.jpg"
    },
    {
        "id": 2, "marca": "Celulares", "nombre": "Samsung Galaxy A55 5G",
        "detalle": "256 GB · 8 GB RAM · Super AMOLED",
        "descripcion": "Cuerpo con marco de metal y Gorilla Glass Victus+, pantalla Super AMOLED de 6.6\" a 120Hz, cámara de 50 MP con estabilización óptica y certificación IP67.",
        "precio": 449, "oferta": 10, "imagen": "imagenes/samsung-4.jpg"
    },
    {
        "id": 3, "marca": "Celulares", "nombre": "Apple iPhone 15 Pro Max",
        "detalle": "256 GB · Titanio · Chip A17 Pro",
        "descripcion": "Diseño en titanio aeroespacial, chip A17 Pro, pantalla Super Retina XDR ProMotion de 6.7\", botón de acción y cámara de 48 MP con zoom óptico 5x.",
        "precio": 1199, "oferta": 0, "imagen": "imagenes/iphone-11.jpg"
    },
    {
        "id": 4, "marca": "Celulares", "nombre": "Apple iPhone 15 Plus",
        "detalle": "128 GB · Pantalla 6.7\" · 5G",
        "descripcion": "Gran pantalla Super Retina XDR de 6.7\" con Dynamic Island, cámara principal de 48 MP con teleobjetivo 2x, chip A16 Bionic y batería de máxima duración.",
        "precio": 899, "oferta": 10, "imagen": "imagenes/iphone-13.jpg"
    },
    {
        "id": 5, "marca": "Celulares", "nombre": "Motorola Razr 40 Ultra",
        "detalle": "256 GB · 12 GB RAM · Plegable",
        "descripcion": "Icónico plegable con pantalla externa interactiva de 3.6\" a 144Hz, pantalla interna pOLED de 6.9\" a 165Hz y sonido espacial Dolby Atmos.",
        "precio": 999, "oferta": 0, "imagen": "imagenes/motorola-23.jpg"
    },
    {
        "id": 6, "marca": "Celulares", "nombre": "Motorola Edge 40 Neo",
        "detalle": "256 GB · 12 GB RAM · IP68 68W",
        "descripcion": "Diseño ultradelgado en colores Pantone con protección sumergible IP68, pantalla curva pOLED de 144Hz y carga TurboPower de 68W.",
        "precio": 399, "oferta": 0, "imagen": "imagenes/motorola-21.jpg"
    },
    {
        "id": 7, "marca": "Celulares", "nombre": "Honor Magic6 Pro",
        "detalle": "512 GB · 12 GB RAM · Cámara 180MP",
        "descripcion": "Sistema de cámara Falcon con teleobjetivo periscópico de 180 MP, pantalla LTPO OLED con vidrio NanoCrystal y batería de 5600 mAh.",
        "precio": 1099, "oferta": 0, "imagen": "imagenes/honor-31.jpg"
    },
    {
        "id": 8, "marca": "Celulares", "nombre": "Honor 90 5G",
        "detalle": "512 GB · 12 GB RAM · Cámara 200MP",
        "descripcion": "Cámara principal de 200 MP y cámara selfie de 50 MP 4K, pantalla AMOLED cuádruple curva con atenuación PWM de 3840Hz y carga de 66W.",
        "precio": 499, "oferta": 15, "imagen": "imagenes/honor-33.jpg"
    },
    {
        "id": 9, "marca": "Celulares", "nombre": "Xiaomi 14 Leica",
        "detalle": "512 GB · 12 GB RAM · Lentes Leica",
        "descripcion": "Lentes ópticos Leica Summilux con triple cámara de 50 MP, procesador Snapdragon 8 Gen 3, pantalla AMOLED CrystalRes de 120Hz y carga de 90W.",
        "precio": 899, "oferta": 0, "imagen": "imagenes/xiaomi-41.jpg"
    },
    {
        "id": 10, "marca": "Celulares", "nombre": "Xiaomi Redmi Note 13 Pro",
        "detalle": "256 GB · 8 GB RAM · Cámara 200MP",
        "descripcion": "Sensor de 200 MP con estabilización óptica OIS y zoom 4x sin pérdida, pantalla AMOLED de 120Hz con biseles ultradelgados y carga turbo de 67W.",
        "precio": 329, "oferta": 20, "imagen": "imagenes/xiaomi-45.jpg"
    },

    // ==========================================
    // CATEGORÍA 2: CARGADORES (10 productos reales)
    // ==========================================
    {
        "id": 11, "marca": "Cargadores", "nombre": "Cargador Apple 20W USB-C Original",
        "detalle": "20W Power Delivery · Puerto USB-C · MHJA3AM",
        "descripcion": "Adaptador de corriente USB-C de 20W original de Apple para carga rápida y segura de iPhone (50% de batería en 30 minutos) y iPad.",
        "precio": 25, "oferta": 0, "imagen": "imagenes/cargador-11.jpg"
    },
    {
        "id": 12, "marca": "Cargadores", "nombre": "Cargador Samsung Super Fast 45W",
        "detalle": "45W PD 3.0 PPS · Incluye Cable USB-C 5A",
        "descripcion": "Cargador de pared original Samsung EP-T4510 con tecnología Super Fast Charging 2.0 y cable USB-C a USB-C de 5 amperios incluido en caja.",
        "precio": 39, "oferta": 15, "imagen": "imagenes/cargador-12.jpg"
    },
    {
        "id": 13, "marca": "Cargadores", "nombre": "Cargador Inalámbrico Apple MagSafe",
        "detalle": "15W Magnético · Qi Compatible · Cable 1m",
        "descripcion": "Alineación magnética perfecta para iPhone con carga inalámbrica rápida de hasta 15W y compatibilidad total con estuches de AirPods.",
        "precio": 45, "oferta": 0, "imagen": "imagenes/cargador-13.jpg"
    },
    {
        "id": 14, "marca": "Cargadores", "nombre": "Cargador Anker Nano II 65W GaN",
        "detalle": "3 Puertos (2 USB-C + 1 USB-A) · GaN II",
        "descripcion": "Cargador ultracompacto con nitruro de galio (GaN II) capaz de cargar simultáneamente tu smartphone 5G, tablet y laptop a máxima velocidad.",
        "precio": 49, "oferta": 0, "imagen": "imagenes/cargador-14.jpg"
    },
    {
        "id": 15, "marca": "Cargadores", "nombre": "Cargador Xiaomi HyperCharge 67W",
        "detalle": "67W Carga Turbo · Incluye Cable Tipo-C",
        "descripcion": "Combo oficial Xiaomi de carga rápida de 67W con chip de identificación inteligente, protección térmica de 10 capas y cable de 6A incluido.",
        "precio": 29, "oferta": 0, "imagen": "imagenes/cargador-15.jpg"
    },
    {
        "id": 16, "marca": "Cargadores", "nombre": "Cargador Motorola TurboPower 68W",
        "detalle": "68W GaN · Cable USB-C a USB-C 6.5A",
        "descripcion": "Cargador original Motorola TurboPower de 68W con tecnología GaN y salida USB-C PD para cargar celulares Motorola, Samsung y iPhone.",
        "precio": 35, "oferta": 0, "imagen": "imagenes/cargador-16.jpg"
    },
    {
        "id": 17, "marca": "Cargadores", "nombre": "Estación Inalámbrica 3 en 1 Belkin",
        "detalle": "BoostCharge Pro MagSafe · 15W Rápido",
        "descripcion": "Soporte de carga inalámbrica oficial con MagSafe de 15W para cargar tu iPhone, Apple Watch y AirPods al mismo tiempo con acabado en acero.",
        "precio": 129, "oferta": 10, "imagen": "imagenes/cargador-17.jpg"
    },
    {
        "id": 18, "marca": "Cargadores", "nombre": "Cargador de Auto Anker PowerDrive 40W",
        "detalle": "Doble Puerto USB-C PD · Cuerpo Metálico",
        "descripcion": "Adaptador de carga rápida para vehículo con 2 puertos USB-C Power Delivery independientes de 20W cada uno y sistema de seguridad MultiProtect.",
        "precio": 24, "oferta": 0, "imagen": "imagenes/cargador-18.jpg"
    },
    {
        "id": 19, "marca": "Cargadores", "nombre": "Cable Apple USB-C Trenzado 240W (2m)",
        "detalle": "Diseño Tejido · 2 Metros · Carga hasta 240W",
        "descripcion": "Cable de carga original Apple de 2 metros con diseño trenzado de alta resistencia y conectores USB-C en ambos extremos para carga y transferencia.",
        "precio": 29, "oferta": 0, "imagen": "imagenes/cargador-19.jpg"
    },
    {
        "id": 20, "marca": "Cargadores", "nombre": "Cargador Ugreen Nexode 100W GaN",
        "detalle": "4 Puertos (3 USB-C + 1 USB-A) · PD 3.0",
        "descripcion": "Estación de pared de 100W con 4 puertos de carga rápida inteligente y sensores Thermal Guard para alimentar hasta 4 equipos a la vez.",
        "precio": 65, "oferta": 0, "imagen": "imagenes/cargador-20.jpg"
    },

    // ==========================================
    // CATEGORÍA 3: AUDÍFONOS (10 productos reales)
    // ==========================================
    {
        "id": 21, "marca": "Audífonos", "nombre": "Apple AirPods Pro (2.ª Gen) USB-C",
        "detalle": "Cancelación Activa ANC · Estuche MagSafe IP54",
        "descripcion": "Chip H2 de Apple con cancelación activa de ruido hasta 2 veces superior, audio adaptativo, modo Ambiente y estuche de carga MagSafe con USB-C.",
        "precio": 249, "oferta": 10, "imagen": "imagenes/audifono-21.jpg"
    },
    {
        "id": 22, "marca": "Audífonos", "nombre": "Samsung Galaxy Buds2 Pro",
        "detalle": "Audio Hi-Fi 24-bit · ANC Inteligente · IPX7",
        "descripcion": "Sonido de estudio de 24 bits con altavoces coaxiales de 2 vías, cancelación activa de ruido con 3 micrófonos de alta sensibilidad y resistencia IPX7.",
        "precio": 179, "oferta": 0, "imagen": "imagenes/audifono-22.jpg"
    },
    {
        "id": 23, "marca": "Audífonos", "nombre": "Apple AirPods (3.ª Generación)",
        "detalle": "Audio Espacial · Resistencia IPX4 · MagSafe",
        "descripcion": "Diseño contorneado con seguimiento dinámico de la cabeza en Audio Espacial, ecualización adaptativa, sensor de presión y hasta 30 horas de batería.",
        "precio": 169, "oferta": 0, "imagen": "imagenes/audifono-23.jpg"
    },
    {
        "id": 24, "marca": "Audífonos", "nombre": "Sony WF-1000XM5 Noise Cancelling",
        "detalle": "Hi-Res Audio LDAC · Micrófonos IA · 24h",
        "descripcion": "La mejor cancelación de ruido inalámbrica del mercado con procesador integrado V2, unidad de diafragma Dynamic Driver X y llamadas ultranítidas.",
        "precio": 279, "oferta": 0, "imagen": "imagenes/audifono-24.jpg"
    },
    {
        "id": 25, "marca": "Audífonos", "nombre": "Xiaomi Redmi Buds 5 Pro ANC",
        "detalle": "Doble Driver Coaxial · ANC 52dB · 38 Horas",
        "descripcion": "Certificación Hi-Res Audio Wireless con códec LDAC, cancelación activa de ruido de hasta 52 dB y hasta 38 horas de reproducción con su estuche.",
        "precio": 69, "oferta": 15, "imagen": "imagenes/audifono-25.jpg"
    },
    {
        "id": 26, "marca": "Audífonos", "nombre": "Audífonos Diadema JBL Tune 510BT",
        "detalle": "Sonido JBL Pure Bass · Bluetooth 5.0 · 40h",
        "descripcion": "Audífonos inalámbricos plegables y ligeros con el famoso sonido JBL Pure Bass, conexión multipunto y hasta 40 horas de autonomía continua.",
        "precio": 49, "oferta": 0, "imagen": "imagenes/audifono-26.jpg"
    },
    {
        "id": 27, "marca": "Audífonos", "nombre": "Apple AirPods Max Inalámbricos",
        "detalle": "Audio Alta Fidelidad · ANC Pro · Aluminio",
        "descripcion": "Cascos de aluminio anodizado con diadema de malla transpirable, Digital Crown para control de volumen y sonido envolvente de calidad cinematográfica.",
        "precio": 529, "oferta": 0, "imagen": "imagenes/audifono-27.jpg"
    },
    {
        "id": 28, "marca": "Audífonos", "nombre": "Motorola Moto Buds+ Sound by Bose",
        "detalle": "Acústica Bose · Dolby Head Tracking · Hi-Res",
        "descripcion": "Calibrados en colaboración con Bose para bajos profundos y voces cristalinas, cancelación de ruido dinámica y estuche con carga inalámbrica.",
        "precio": 129, "oferta": 0, "imagen": "imagenes/audifono-28.jpg"
    },
    {
        "id": 29, "marca": "Audífonos", "nombre": "Apple EarPods Originales USB-C",
        "detalle": "Conector USB-C · Micrófono y Control Remoto",
        "descripcion": "Audífonos alámbricos originales de Apple con conector USB-C directo, audio sin latencia y mando integrado en el cable para llamadas y música.",
        "precio": 22, "oferta": 0, "imagen": "imagenes/audifono-29.jpg"
    },
    {
        "id": 30, "marca": "Audífonos", "nombre": "Bocina Portátil JBL Flip 6 Bluetooth",
        "detalle": "Sumergible IP67 · 12h Batería · PartyBoost",
        "descripcion": "Sistema de altavoces de 2 vías para un sonido potente y nítido en cualquier lugar, totalmente resistente al agua y al polvo con certificación IP67.",
        "precio": 119, "oferta": 0, "imagen": "imagenes/audifono-30.jpg"
    },

    // ==========================================
    // CATEGORÍA 4: COVERS Y PROTECCIÓN (10 productos reales)
    // ==========================================
    {
        "id": 31, "marca": "Covers y Protección", "nombre": "Funda Apple Silicona con MagSafe",
        "detalle": "Interior de Microfibra · Imanes MagSafe",
        "descripcion": "Acabado exterior sedoso y suave al tacto con forro interior de microfibra e imanes integrados que se alinean a la perfección con tu iPhone.",
        "precio": 49, "oferta": 0, "imagen": "imagenes/cover-31.jpg"
    },
    {
        "id": 32, "marca": "Covers y Protección", "nombre": "Funda Transparente Apple MagSafe",
        "detalle": "Policarbonato Óptico · Antiamarilleo",
        "descripcion": "Luce el color original de tu celular con materiales flexibles y revestimiento resistente a los arañazos y al amarilleamiento con el paso del tiempo.",
        "precio": 49, "oferta": 0, "imagen": "imagenes/cover-32.jpg"
    },
    {
        "id": 33, "marca": "Covers y Protección", "nombre": "Cover Spigen Tough Armor MagFit",
        "detalle": "Grado Militar · Espuma Impact · Kickstand",
        "descripcion": "Doble capa de TPU y policarbonato reforzada con tecnología Extreme Impact Foam, anillo magnético MagFit y pestaña trasera desplegable para videos.",
        "precio": 35, "oferta": 10, "imagen": "imagenes/cover-33.jpg"
    },
    {
        "id": 34, "marca": "Covers y Protección", "nombre": "Cover OtterBox Defender Series Pro",
        "detalle": "Protección Multicapa · Uso Rudo Extremo",
        "descripcion": "Supera 5 veces el estándar militar de caídas (MIL-STD-810G), incluye cubiertas en los puertos contra polvo y funda con clip giratorio para cinturón.",
        "precio": 55, "oferta": 0, "imagen": "imagenes/cover-34.jpg"
    },
    {
        "id": 35, "marca": "Covers y Protección", "nombre": "Cover Samsung Standing Grip S24 Ultra",
        "detalle": "Correa de Agarre + Soporte · Original Samsung",
        "descripcion": "Estuche oficial de Samsung con correa trasera ergonómica anticaídas que se bloquea para funcionar como soporte horizontal de escritorio.",
        "precio": 45, "oferta": 0, "imagen": "imagenes/cover-35.jpg"
    },
    {
        "id": 36, "marca": "Covers y Protección", "nombre": "Cartera Magnética con MagSafe",
        "detalle": "Capacidad 3 Tarjetas · Blindaje Magnético",
        "descripcion": "Porta tus tarjetas de identificación y crédito adheridas magnéticamente al reverso de tu celular o encima de tu funda compatible con MagSafe.",
        "precio": 59, "oferta": 0, "imagen": "imagenes/cover-36.jpg"
    },
    {
        "id": 37, "marca": "Covers y Protección", "nombre": "Vidrio Templado 9H Spigen Glas.tR EZ Fit",
        "detalle": "Pack de 2 Unidades · Bandeja Auto-Alineación",
        "descripcion": "Cristal templado con dureza 9H, recubrimiento oleofóbico antihuellas y marco instalador EZ Fit para colocarlo sin burbujas en 10 segundos.",
        "precio": 24, "oferta": 0, "imagen": "imagenes/cover-37.jpg"
    },
    {
        "id": 38, "marca": "Covers y Protección", "nombre": "Vidrio Templado Privacidad Anti-Espía 9H",
        "detalle": "Filtro de Visión 28° · Bordes Curvos 5D",
        "descripcion": "Protege tu pantalla de golpes y mantiene tu información privada: la pantalla solo es visible de frente y se oscurece ante miradas laterales.",
        "precio": 18, "oferta": 0, "imagen": "imagenes/cover-38.jpg"
    },
    {
        "id": 39, "marca": "Covers y Protección", "nombre": "Protector de Lentes de Cámara Spigen Optik",
        "detalle": "Anillos de Aluminio + Cristal 9H Antirreflejo",
        "descripcion": "Anillos individuales de vidrio templado 9H con bisel metálico que protegen los lentes de la cámara contra rayones sin alterar las fotos nocturnas.",
        "precio": 19, "oferta": 0, "imagen": "imagenes/cover-39.jpg"
    },
    {
        "id": 40, "marca": "Covers y Protección", "nombre": "Cover Híbrido Magnético Anillo 360°",
        "detalle": "Aro MagSafe Giratorio · Esquinas Air-Guard",
        "descripcion": "Funda traslúcida antigolpes con anillo magnético giratorio de 360 grados en aleación de aluminio que sirve como agarre seguro, soporte y MagSafe.",
        "precio": 25, "oferta": 0, "imagen": "imagenes/cover-40.jpg"
    },

    // ==========================================
    // CATEGORÍA 5: ACCESORIOS (10 productos reales de tienda móvil)
    // ==========================================
    {
        "id": 41, "marca": "Accesorios", "nombre": "Power Bank Anker 737 PowerCore 24000mAh",
        "detalle": "140W Salida PD 3.1 · Pantalla Digital Smart",
        "descripcion": "Batería portátil de ultra capacidad (24,000 mAh) con carga bidireccional de 140W y pantalla a color que muestra potencia y tiempo restante en vivo.",
        "precio": 139, "oferta": 15, "imagen": "imagenes/accesorio-41.jpg"
    },
    {
        "id": 42, "marca": "Accesorios", "nombre": "Batería Magnética Anker MagGo 10000mAh",
        "detalle": "Inalámbrica Qi2 15W · Soporte Plegable",
        "descripcion": "Power bank magnético inalámbrico de 10,000 mAh con certificación Qi2 de 15W, pantalla lateral de porcentaje y soporte trasero integrado.",
        "precio": 69, "oferta": 0, "imagen": "imagenes/accesorio-42.jpg"
    },
    {
        "id": 43, "marca": "Accesorios", "nombre": "Power Bank Samsung 20000mAh 45W",
        "detalle": "Super Fast Charging 2.0 · 3 Puertos USB-C",
        "descripcion": "Batería externa original Samsung EB-P4520 de 20,000 mAh con salida de hasta 45W para cargar hasta 3 dispositivos simultáneamente.",
        "precio": 59, "oferta": 0, "imagen": "imagenes/accesorio-43.jpg"
    },
    {
        "id": 44, "marca": "Accesorios", "nombre": "Power Bank Xiaomi Redmi 20000mAh 18W",
        "detalle": "Doble Salida USB-A · Carga Rápida Bidireccional",
        "descripcion": "Gran capacidad de 20,000 mAh con celdas de polímero de litio de alta densidad, doble puerto de salida rápida de 18W y modo de baja corriente.",
        "precio": 29, "oferta": 0, "imagen": "imagenes/accesorio-44.jpg"
    },
    {
        "id": 45, "marca": "Accesorios", "nombre": "Localizador Inteligente Apple AirTag",
        "detalle": "Chip U1 Banda Ultraancha · Red Encontrar · IP67",
        "descripcion": "Rastrea tus llaves, mochila o equipaje desde la app Encontrar de tu iPhone con Rastreo Preciso, bocina integrada y resistencia al agua IP67.",
        "precio": 35, "oferta": 0, "imagen": "imagenes/accesorio-45.jpg"
    },
    {
        "id": 46, "marca": "Accesorios", "nombre": "Soporte Magnético MagSafe Belkin Auto",
        "detalle": "Montura para Rejilla · Giro 360° · Organizador",
        "descripcion": "Soporte de vehículo de alta potencia magnética compatible con MagSafe para colocar el celular con una sola mano en orientación vertical u horizontal.",
        "precio": 39, "oferta": 0, "imagen": "imagenes/accesorio-46.jpg"
    },
    {
        "id": 47, "marca": "Accesorios", "nombre": "Memoria MicroSD SanDisk Extreme 256GB",
        "detalle": "Hasta 190 MB/s · Clase A2 V30 U3 · 4K UHD",
        "descripcion": "Expande el almacenamiento de tu smartphone Android, cámara o consola con velocidades de lectura de hasta 190 MB/s e incluye adaptador SD.",
        "precio": 32, "oferta": 0, "imagen": "imagenes/accesorio-47.jpg"
    },
    {
        "id": 48, "marca": "Accesorios", "nombre": "Smartwatch Samsung Galaxy Watch6 44mm",
        "detalle": "Cristal de Zafiro · Super AMOLED · Sensor BioActive",
        "descripcion": "Reloj inteligente con bisel ultradelgado, monitoreo avanzado de sueño, ritmo cardíaco, composición corporal BIA, GPS y pagos desde la muñeca.",
        "precio": 269, "oferta": 10, "imagen": "imagenes/accesorio-48.jpg"
    },
    {
        "id": 49, "marca": "Accesorios", "nombre": "Smartwatch Apple Watch SE (2.ª Gen) 44mm",
        "detalle": "GPS · Chip S8 SiP · Sumergible 50 Metros",
        "descripcion": "El compañero ideal para tu iPhone con notificaciones de llamadas y mensajes, seguimiento de entrenamientos, detección de choques y ritmo cardíaco.",
        "precio": 249, "oferta": 0, "imagen": "imagenes/accesorio-49.jpg"
    },
    {
        "id": 50, "marca": "Accesorios", "nombre": "Estabilizador Gimbal DJI Osmo Mobile 6",
        "detalle": "Estabilización 3 Ejes · Brazo Extensible · ActiveTrack",
        "descripcion": "Estabilizador inteligente plegable para grabar videos profesionales con tu celular sin vibraciones, con seguimiento automático de rostro ActiveTrack 6.0.",
        "precio": 149, "oferta": 0, "imagen": "imagenes/accesorio-50.jpg"
    }
];

// Slides del banner deslizante horizontal: Escena 3D de productos y descuentos + VIDEOS REALES + BLACK DAYS
const SLIDES_BANNER = [
    {
        tipo: "ofertas3d",
        tabSub: "01 • 3D EN VIVO",
        tabTitulo: "Productos y Descuentos 3D"
    },
    {
        tipo: "video",
        idProducto: 1,
        idsVitrina: [1, 3, 9],
        tabSub: "02 • VIDEO 5G",
        tabTitulo: "Experiencia Móvil Unicel",
        etiqueta: "Video Comercial Unicel • Celulares y Accesorios en Panamá",
        titulo: "Celulares 5G, Cargadores y Accesorios Originales",
        descripcion: "Todo para tu experiencia móvil en un solo lugar: Smartphones desbloqueados, cargadores de carga rápida, audífonos, covers antigolpes y power banks.",
        chips: ["Celulares 5G", "Cargadores Originales", "Audífonos y Covers", "Entrega en Todo Panamá"],
        videoReal: "imagenes/video-celulares-1.mp4"
    },
    {
        tipo: "blackdays",
        tabSub: "03 • BLACK DAYS",
        tabTitulo: "Ofertas con Cuenta Regresiva",
        idsOferta: [1, 12, 21]
    },
    {
        tipo: "video",
        idProducto: 3,
        idsVitrina: [3, 13, 21],
        tabSub: "04 • VIDEO APPLE",
        tabTitulo: "iPhone 15 Pro Max & MagSafe",
        etiqueta: "Apple Original en Unicel • Video en Acción",
        titulo: "Ecosistema iPhone, MagSafe y AirPods Pro",
        descripcion: "Encuentra el iPhone 15 Pro Max junto a sus cargadores MagSafe de 20W, AirPods Pro USB-C, fundas de silicona originales y AirTag con garantía oficial.",
        chips: ["iPhone 15 Pro Max", "Cargadores 20W & MagSafe", "AirPods Pro USB-C", "Garantía Oficial"],
        videoReal: "imagenes/video-celulares-2.mp4"
    },
    {
        tipo: "video",
        idProducto: 7,
        idsVitrina: [7, 5, 9],
        tabSub: "05 • VIDEO FLAGSHIPS",
        tabTitulo: "Samsung, Honor, Motorola y Xiaomi",
        etiqueta: "Tecnología Móvil Completa • Unicel",
        titulo: "Las Mejores Marcas de Celulares y Carga Rápida",
        descripcion: "Equipos Samsung, Apple, Motorola, Honor y Xiaomi acompañados de cargadores GaN de hasta 100W, baterías portátiles Anker y protección 9H.",
        chips: ["10 Celulares Destacados", "Carga Rápida GaN", "Covers Grado Militar", "Power Banks"],
        videoReal: "imagenes/video-celulares-3.mp4"
    }
];

const SUCURSALES_INFO = {
    "Panamá Oeste": {
        universidad: "Universidad de Panamá — CRU Panamá Oeste",
        direccion: "Vía Interamericana, Entrada El Coco, Kiosco Tecnológico Universitario, Módulo U-07, frente al Pabellón Académico, La Chorrera",
        horario: "Lun–Sáb • 8:00 a.m. – 6:30 p.m.",
        mapaQuery: "Centro Regional Universitario de Panamá Oeste, La Chorrera, Panamá"
    },
    "Ciudad de Panamá": {
        universidad: "Universidad de Panamá — Campus Central / CRUSAM",
        direccion: "Av. Simón Bolívar (Vía Transístmica), Plaza Estudiantil Hacia la Luz, Local 104, junto a la Facultad de Informática (y Módulo B-12 en CRU San Miguelito)",
        horario: "Lun–Sáb • 8:00 a.m. – 7:00 p.m.",
        mapaQuery: "Universidad de Panamá Campus Octavio Méndez Pereira, Ciudad de Panamá"
    },
    "David, Chiriquí": {
        universidad: "Universidad de Panamá — Punto de Enlace Chiriquí",
        direccion: "Vía Interamericana, Plaza Estudiantil U-nicell Occidente, Local C-03, David, Chiriquí",
        horario: "Lun–Sáb • 8:30 a.m. – 6:00 p.m.",
        mapaQuery: "David, Chiriquí, Panamá"
    },
    "Chiriquí": {
        universidad: "Universidad de Panamá — Punto de Enlace Chiriquí",
        direccion: "Vía Interamericana, Plaza Estudiantil U-nicell Occidente, Local C-03, David, Chiriquí",
        horario: "Lun–Sáb • 8:30 a.m. – 6:00 p.m.",
        mapaQuery: "David, Chiriquí, Panamá"
    },
    "Colón": {
        universidad: "Universidad de Panamá — CRU Colón",
        direccion: "Arco Iris, Paseo Gorgas, Pabellón Estudiantil U-nicell, Local 05, entrada principal del Campus, Colón",
        horario: "Lun–Sáb • 8:30 a.m. – 6:00 p.m.",
        mapaQuery: "Centro Regional Universitario de Colón, Panamá"
    },
    "Coclé": {
        universidad: "Universidad de Panamá — CRU Coclé",
        direccion: "Vía Interamericana, Llano Marín, Módulo Universitario D-02, frente a la Plaza Estudiantil, Penonomé",
        horario: "Lun–Sáb • 8:30 a.m. – 5:30 p.m.",
        mapaQuery: "Centro Regional Universitario de Coclé, Penonomé, Panamá"
    },
    "Veraguas": {
        universidad: "Universidad de Panamá — CRU Veraguas",
        direccion: "Vía Panamericana, Galería Universitaria Santiago, Local V-04, edificio de Servicios Estudiantiles, Santiago",
        horario: "Lun–Sáb • 8:30 a.m. – 5:30 p.m.",
        mapaQuery: "Centro Regional Universitario de Veraguas, Santiago, Panamá"
    },
    "Herrera": {
        universidad: "Universidad de Panamá — CRU Azuero",
        direccion: "Calle Pastor Solís, Pabellón Tecnológico Universitario, Módulo H-01, Chitré, Herrera",
        horario: "Lun–Sáb • 8:30 a.m. – 5:30 p.m.",
        mapaQuery: "Centro Regional Universitario de Azuero, Chitré, Panamá"
    },
    "Los Santos": {
        universidad: "Universidad de Panamá — Extensión Los Santos",
        direccion: "Vía Las Tablas–Pedasí, Plaza Estudiantil Azuero, Local L-03, Las Tablas, Los Santos",
        horario: "Lun–Sáb • 8:30 a.m. – 5:30 p.m.",
        mapaQuery: "Universidad de Panamá Extensión Docente de Los Santos, Las Tablas, Panamá"
    }
};

function obtenerInfoSucursal(nombre) {
    return SUCURSALES_INFO[nombre] || SUCURSALES_INFO["Ciudad de Panamá"];
}

function obtenerUrlsGoogleMaps(consulta) {
    var q = encodeURIComponent(consulta);
    return {
        embed: "https://maps.google.com/maps?q=" + q + "&t=&z=15&ie=UTF8&iwloc=&output=embed",
        enlace: "https://www.google.com/maps/search/?api=1&query=" + q
    };
}

// ==========================================
// CONFIGURACIÓN
// ==========================================
const ITBMS = 0.07;          // Impuesto de Panamá (7%)
const ENVIO_DOMICILIO = 5;   // Costo de entrega a domicilio
const META_ENVIO_GRATIS = 500;
const CLAVE = "unicelCarrito";
const CLAVE_SUCURSAL = "unicelSucursal";
const CLAVE_TEMA = "unicelTema";
const CLAVE_AGREGADOS = "unicelProductosAgregados";
const CLAVE_ELIMINADOS = "unicelProductosEliminados";
const CLAVE_EDITADOS = "unicelProductosEditados";
const CLAVE_MODO_ADMIN = "unicelModoAdmin";
const MARCAS = ["Celulares", "Cargadores", "Audífonos", "Covers y Protección", "Accesorios"];
const IMAGEN_MARCA = {
    "Celulares": "imagenes/samsung-1.jpg",
    "Cargadores": "imagenes/cargador-11.jpg",
    "Audífonos": "imagenes/audifono-21.jpg",
    "Covers y Protección": "imagenes/cover-31.jpg",
    "Accesorios": "imagenes/accesorio-41.jpg"
};
const SUBTITULO_CATEGORIA = {
    "Celulares": "10 celulares reales (5 marcas)",
    "Cargadores": "10 cargadores y cables reales",
    "Audífonos": "10 audífonos y bocinas reales",
    "Covers y Protección": "10 covers y vidrios 9H reales",
    "Accesorios": "10 power banks y accesorios"
};
const SUBCATEGORIAS_POR_CATEGORIA = {
    "Celulares": [
        { clave: "Samsung", etiqueta: "Samsung" },
        { clave: "Apple", etiqueta: "Apple (iPhone)" },
        { clave: "Motorola", etiqueta: "Motorola" },
        { clave: "Honor", etiqueta: "Honor" },
        { clave: "Xiaomi", etiqueta: "Xiaomi" }
    ],
    "Cargadores": [
        { clave: "Apple", etiqueta: "Apple & MagSafe" },
        { clave: "Samsung", etiqueta: "Samsung Super Fast" },
        { clave: "Anker", etiqueta: "Anker GaN" },
        { clave: "Xiaomi", etiqueta: "Xiaomi HyperCharge" },
        { clave: "Motorola", etiqueta: "Motorola TurboPower" },
        { clave: "Belkin", etiqueta: "Belkin" },
        { clave: "Ugreen", etiqueta: "Ugreen" }
    ],
    "Audífonos": [
        { clave: "Apple", etiqueta: "Apple AirPods & EarPods" },
        { clave: "Samsung", etiqueta: "Samsung Galaxy Buds" },
        { clave: "Sony", etiqueta: "Sony" },
        { clave: "Xiaomi", etiqueta: "Xiaomi Redmi Buds" },
        { clave: "JBL", etiqueta: "JBL" },
        { clave: "Motorola", etiqueta: "Motorola Moto Buds" }
    ],
    "Covers y Protección": [
        { clave: "Apple", etiqueta: "Apple" },
        { clave: "Spigen", etiqueta: "Spigen" },
        { clave: "Samsung", etiqueta: "Samsung" },
        { clave: "OtterBox", etiqueta: "OtterBox" },
        { clave: "MagSafe", etiqueta: "MagSafe" },
        { clave: "Vidrio", etiqueta: "Vidrios Templados 9H" }
    ],
    "Accesorios": [
        { clave: "Anker", etiqueta: "Anker" },
        { clave: "Samsung", etiqueta: "Samsung" },
        { clave: "Apple", etiqueta: "Apple" },
        { clave: "Xiaomi", etiqueta: "Xiaomi" },
        { clave: "Belkin", etiqueta: "Belkin" },
        { clave: "SanDisk", etiqueta: "SanDisk" },
        { clave: "DJI", etiqueta: "DJI" }
    ]
};
const MARCAS_GLOBALES = ["Samsung", "Apple", "Xiaomi", "Motorola", "Honor", "Anker", "Sony", "JBL", "Spigen", "OtterBox", "Belkin", "Ugreen", "SanDisk", "DJI"];

function obtenerSubcategoriaProducto(p) {
    if (p.subcategoria) return p.subcategoria;
    var texto = (p.nombre + " " + p.detalle + " " + p.descripcion).toLowerCase();
    for (var i = 0; i < MARCAS_GLOBALES.length; i++) {
        if (texto.indexOf(MARCAS_GLOBALES[i].toLowerCase()) !== -1) return MARCAS_GLOBALES[i];
    }
    if (texto.indexOf("magsafe") !== -1) return "MagSafe";
    if (texto.indexOf("vidrio") !== -1 || texto.indexOf("lentes") !== -1) return "Vidrio";
    return "";
}

function coincideSubcategoria(p, subcategoria) {
    if (!subcategoria || subcategoria === "Todas") return true;
    var subLower = subcategoria.toLowerCase();
    if (p.subcategoria && p.subcategoria.toLowerCase() === subLower) return true;
    var texto = (p.nombre + " " + p.detalle + " " + p.descripcion).toLowerCase();
    if (subLower === "apple") {
        return texto.indexOf("apple") !== -1 || texto.indexOf("iphone") !== -1 || texto.indexOf("airpods") !== -1;
    }
    if (subLower === "vidrio") {
        return texto.indexOf("vidrio") !== -1 || texto.indexOf("lentes") !== -1;
    }
    return texto.indexOf(subLower) !== -1;
}

function contarProductosSubcategoria(categoria, subClave) {
    return PRODUCTOS.filter(function (p) {
        var enCat = categoria === "Todas" ||
            (categoria === "Ofertas" ? p.oferta > 0 : p.marca === categoria);
        return enCat && coincideSubcategoria(p, subClave);
    }).length;
}

var PRODUCTOS = [];
var ultimoProductoEliminado = null;
var imagenSubidaDataUrl = "";
var idEditandoProducto = null;
var imagenEditandoActual = "";
var usuarioCambioSelectImg = false;
var ultimaFacturaHTML = "";
var ultimoNumeroFactura = "";

// ==========================================
// MODO ADMIN Y GESTIÓN DINÁMICA DEL CATÁLOGO (INCLUIR, MODIFICAR Y ELIMINAR)
// ==========================================
function esModoAdmin() {
    return localStorage.getItem(CLAVE_MODO_ADMIN) === "1";
}

function leerProductosAgregados() {
    try { return JSON.parse(localStorage.getItem(CLAVE_AGREGADOS)) || []; }
    catch (e) { return []; }
}

function leerIdsEliminados() {
    try { return JSON.parse(localStorage.getItem(CLAVE_ELIMINADOS)) || []; }
    catch (e) { return []; }
}

function leerProductosEditados() {
    try { return JSON.parse(localStorage.getItem(CLAVE_EDITADOS)) || {}; }
    catch (e) { return {}; }
}

function hayCambiosCatalogo() {
    return leerProductosAgregados().length > 0 ||
        leerIdsEliminados().length > 0 ||
        Object.keys(leerProductosEditados()).length > 0;
}

function cargarCatalogo() {
    var agregados = leerProductosAgregados();
    var eliminados = leerIdsEliminados();
    var editados = leerProductosEditados();
    var baseActivos = PRODUCTOS_BASE.filter(function (p) {
        return eliminados.indexOf(p.id) === -1;
    }).map(function (p) {
        var cambios = editados[String(p.id)];
        return cambios ? Object.assign({}, p, cambios, { id: p.id }) : p;
    });
    var agregadosActivos = agregados.filter(function (p) {
        return eliminados.indexOf(p.id) === -1;
    });
    PRODUCTOS = agregadosActivos.concat(baseActivos);
    actualizarEstadoBotonRestaurar();
}

function actualizarUIAdmin() {
    var activo = esModoAdmin();
    if (document.body) {
        document.body.classList.toggle("modo-admin", activo);
    }
    var btnTop = $("btnAdminModo");
    if (btnTop) {
        btnTop.textContent = activo ? "Admin: Activo" : "Admin";
        btnTop.classList.toggle("activo", activo);
    }
    var btnCat = $("btnToggleAdminCatalogo");
    if (btnCat) {
        btnCat.textContent = activo ? "Panel Admin (Activo)" : "Modo Admin";
        btnCat.classList.toggle("activo", activo);
    }
    document.querySelectorAll(".solo-admin").forEach(function (el) {
        if (el.id === "btnRestaurarCatalogo") {
            el.hidden = !(activo && hayCambiosCatalogo());
        } else {
            el.hidden = !activo;
        }
    });
}

function establecerModoAdmin(activo, silencioso) {
    localStorage.setItem(CLAVE_MODO_ADMIN, activo ? "1" : "0");
    actualizarUIAdmin();
    refrescarVistasCatalogo();
    if (!silencioso) {
        var caja = $("aviso");
        if (caja) {
            caja.innerHTML =
                '<div class="aviso-prod">' +
                    '<div class="aviso-prod-texto">' +
                        '<small>' + (activo ? 'Modo Administrador activado' : 'Modo Administrador desactivado') + '</small>' +
                        '<strong>' + (activo ? 'Ya puedes incluir, modificar o eliminar productos en la interfaz gráfica.' : 'Volviste a la vista estándar de cliente.') + '</strong>' +
                    '</div>' +
                '</div>';
            caja.classList.add("ver");
            clearTimeout(mostrarAvisoInteractivo.t);
            mostrarAvisoInteractivo.t = setTimeout(function () {
                caja.classList.remove("ver");
            }, 3500);
        }
    }
}

function actualizarEstadoBotonRestaurar() {
    var btnRest = $("btnRestaurarCatalogo");
    if (btnRest) {
        btnRest.hidden = !(esModoAdmin() && hayCambiosCatalogo());
    }
    var enlaceTotal = $("enlaceTotalCatalogo");
    if (enlaceTotal) {
        enlaceTotal.textContent = "Ver los " + PRODUCTOS.length + " productos →";
    }
}

function refrescarVistasCatalogo() {
    cargarCatalogo();
    var pagina = document.body.dataset.pagina;
    if (pagina === "inicio") {
        var contCatInicio = $("categoriasInicio");
        if (contCatInicio) {
            contCatInicio.innerHTML = MARCAS.map(function (m) {
                var cant = PRODUCTOS.filter(function (p) { return p.marca === m; }).length;
                return '<a class="categoria" href="productos.html?marca=' + encodeURIComponent(m) + '">' +
                    '<img src="' + IMAGEN_MARCA[m] + '" alt="' + m + '">' +
                    '<div><h3>' + m + '</h3><p>' + cant + (cant === 1 ? ' producto' : ' productos') + '</p></div></a>';
            }).join("");
        }
        $("ofertas").innerHTML = PRODUCTOS.filter(function (p) { return p.oferta; })
            .slice(0, 4).map(tarjetaProducto).join("");
        $("destacados").innerHTML = MARCAS.map(function (m) {
            return PRODUCTOS.filter(function (p) { return p.marca === m; })
                .sort(function (a, b) { return b.precio - a.precio; })[0];
        }).filter(Boolean).map(tarjetaProducto).join("");
        renderizarCategoriasInicio();
        if (typeof iniciarCarruselBanner === "function") iniciarCarruselBanner();
    } else if (pagina === "productos") {
        renderizarFiltrosProductos();
        mostrarProductos();
    } else if (pagina === "contacto") {
        var selProd = $("selectorProductoForm");
        if (selProd) {
            selProd.innerHTML = MARCAS.map(function (m) {
                var opciones = PRODUCTOS.filter(function (p) { return p.marca === m; }).map(function (p) {
                    return '<option value="' + p.id + '">' + p.nombre + ' (' + p.detalle + ') — ' + dinero(precioFinal(p)) + '</option>';
                }).join("");
                return '<optgroup label="' + m + '">' + opciones + '</optgroup>';
            }).join("");
        }
        mostrarResumenPedido();
    } else if (pagina === "carrito") {
        mostrarCarrito();
    }
    actualizarContador();
    renderizarCajonCarrito();
    actualizarUIAdmin();
    var modalAdmin = $("modalAdminPanel");
    if (modalAdmin && modalAdmin.classList.contains("abierto") && typeof renderizarListaAdmin === "function") {
        renderizarListaAdmin();
    }
}

function eliminarProductoCatalogo(id) {
    var prod = buscarProducto(id);
    if (!prod) return;

    ultimoProductoEliminado = prod;

    var agregados = leerProductosAgregados();
    var esAgregado = agregados.some(function (p) { return p.id === id; });

    if (esAgregado) {
        agregados = agregados.filter(function (p) { return p.id !== id; });
        localStorage.setItem(CLAVE_AGREGADOS, JSON.stringify(agregados));
    } else {
        var eliminados = leerIdsEliminados();
        if (eliminados.indexOf(id) === -1) {
            eliminados.push(id);
            localStorage.setItem(CLAVE_ELIMINADOS, JSON.stringify(eliminados));
        }
    }

    // Si estaba en el carrito, también lo quitamos del carrito
    var carritoActual = leerCarrito();
    if (carritoActual.some(function (i) { return i.id === id; })) {
        guardarCarrito(carritoActual.filter(function (i) { return i.id !== id; }));
    }

    cerrarModales();
    refrescarVistasCatalogo();

    var caja = $("aviso");
    if (caja) {
        caja.innerHTML =
            '<div class="aviso-prod">' +
                '<img src="' + prod.imagen + '" alt="' + prod.nombre + '">' +
                '<div class="aviso-prod-texto">' +
                    '<small style="color:#fb7185;">Producto eliminado del catálogo</small>' +
                    '<strong>' + prod.nombre + '</strong>' +
                    '<span>Categoría: ' + prod.marca + ' • Catálogo actual: ' + PRODUCTOS.length + ' productos</span>' +
                '</div>' +
            '</div>' +
            '<div class="aviso-acciones">' +
                '<button type="button" class="aviso-btn-ver" onclick="deshacerEliminarProducto()">Deshacer eliminación</button>' +
                '<button type="button" class="aviso-btn-pagar" onclick="restaurarCatalogoBase()">Restaurar catálogo (50)</button>' +
            '</div>';
        caja.classList.add("ver");
        clearTimeout(mostrarAvisoInteractivo.t);
        mostrarAvisoInteractivo.t = setTimeout(function () {
            caja.classList.remove("ver");
        }, 5500);
    }
}

function deshacerEliminarProducto() {
    if (!ultimoProductoEliminado) return;
    var prod = ultimoProductoEliminado;
    ultimoProductoEliminado = null;

    var eliminados = leerIdsEliminados();
    if (eliminados.indexOf(prod.id) !== -1) {
        eliminados = eliminados.filter(function (id) { return id !== prod.id; });
        localStorage.setItem(CLAVE_ELIMINADOS, JSON.stringify(eliminados));
    } else {
        var agregados = leerProductosAgregados();
        if (!agregados.some(function (p) { return p.id === prod.id; })) {
            agregados.unshift(prod);
            localStorage.setItem(CLAVE_AGREGADOS, JSON.stringify(agregados));
        }
    }

    var caja = $("aviso");
    if (caja) caja.classList.remove("ver");
    refrescarVistasCatalogo();
}

function restaurarCatalogoBase() {
    localStorage.removeItem(CLAVE_AGREGADOS);
    localStorage.removeItem(CLAVE_ELIMINADOS);
    localStorage.removeItem(CLAVE_EDITADOS);
    ultimoProductoEliminado = null;
    var caja = $("aviso");
    if (caja) caja.classList.remove("ver");
    refrescarVistasCatalogo();
}

cargarCatalogo();

// ==========================================
// UTILIDADES
// ==========================================
function dinero(n) { return "B/. " + n.toFixed(2); }

function precioFinal(p) { return p.oferta ? p.precio * (1 - p.oferta / 100) : p.precio; }

function buscarProducto(id) { return PRODUCTOS.find(function (p) { return p.id === id; }); }

function $(id) { return document.getElementById(id); }

function obtenerSucursal() {
    return localStorage.getItem(CLAVE_SUCURSAL) || "Panamá Oeste";
}

// ==========================================
// CARRITO (LocalStorage)
// ==========================================
function leerCarrito() {
    try { return JSON.parse(localStorage.getItem(CLAVE)) || []; }
    catch (e) { return []; }
}

function guardarCarrito(carrito) {
    localStorage.setItem(CLAVE, JSON.stringify(carrito));
    actualizarContador();
    renderizarCajonCarrito();
}

function calcularSubtotal() {
    return leerCarrito().reduce(function (s, i) {
        var prod = buscarProducto(i.id);
        return s + (prod ? precioFinal(prod) * i.cantidad : 0);
    }, 0);
}

function actualizarContador() {
    var carrito = leerCarrito();
    var totalItems = carrito.reduce(function (s, i) { return s + i.cantidad; }, 0);
    var c = $("contadorCarrito");
    if (c) c.textContent = totalItems;

    var subtotal = calcularSubtotal();
    var totalConImpuesto = subtotal + subtotal * ITBMS;
    var th = $("totalHeaderCarrito");
    if (th) th.textContent = dinero(totalConImpuesto);
}

// ==========================================
// INTERACTIVIDAD AVANZADA AL AGREGAR PRODUCTO
// ==========================================
function animarVueloAlCarrito(imgOrigen) {
    var destino = $("btnAbrirCajon");
    if (!imgOrigen || !destino) return;

    var rectOrig = imgOrigen.getBoundingClientRect();
    var rectDest = destino.getBoundingClientRect();

    var clon = document.createElement("img");
    clon.src = imgOrigen.src;
    clon.className = "img-voladora";
    clon.style.left = (rectOrig.left + rectOrig.width / 2 - 36) + "px";
    clon.style.top = (rectOrig.top + rectOrig.height / 2 - 36) + "px";
    document.body.appendChild(clon);

    var dx = (rectDest.left + rectDest.width / 2) - (rectOrig.left + rectOrig.width / 2);
    var dy = (rectDest.top + rectDest.height / 2) - (rectOrig.top + rectOrig.height / 2);

    requestAnimationFrame(function () {
        clon.style.transform = "translate(" + dx + "px, " + dy + "px) scale(0.22) rotate(12deg)";
        clon.style.opacity = "0.25";
    });

    setTimeout(function () {
        if (clon.parentNode) clon.parentNode.removeChild(clon);
        destino.classList.remove("rebote");
        void destino.offsetWidth;
        destino.classList.add("rebote");
    }, 730);
}

function mostrarAvisoInteractivo(p) {
    var caja = $("aviso");
    if (!caja) return;
    var carrito = leerCarrito();
    var totalItems = carrito.reduce(function (s, i) { return s + i.cantidad; }, 0);
    var subtotal = calcularSubtotal();

    caja.innerHTML =
        '<div class="aviso-prod">' +
            '<img src="' + p.imagen + '" alt="' + p.nombre + '">' +
            '<div class="aviso-prod-texto">' +
                '<small>Agregado a tu carrito Unicel</small>' +
                '<strong>' + p.nombre + '</strong>' +
                '<span>' + dinero(precioFinal(p)) + ' • ' + totalItems + ' equipo(s) (' + dinero(subtotal) + ')</span>' +
            '</div>' +
        '</div>' +
        '<div class="aviso-acciones">' +
            '<button type="button" class="aviso-btn-ver" onclick="abrirCajonCarrito()">Ver carrito rápido</button>' +
            '<a href="contacto.html" class="aviso-btn-pagar">Finalizar compra</a>' +
        '</div>';

    caja.classList.add("ver");
    clearTimeout(mostrarAvisoInteractivo.t);
    mostrarAvisoInteractivo.t = setTimeout(function () {
        caja.classList.remove("ver");
    }, 4000);
}

function agregarAlCarrito(id, btnElemento) {
    var p = buscarProducto(id);
    if (!p) return;

    var imgOrigen = null;
    if (btnElemento && btnElemento.closest) {
        var contenedor = btnElemento.closest(".tarjeta, .slide-contenido, .modal-producto");
        if (contenedor) imgOrigen = contenedor.querySelector("img");
    }
    animarVueloAlCarrito(imgOrigen);

    if (btnElemento) {
        var textoOriginal = btnElemento.innerHTML;
        btnElemento.classList.add("agregado-ok");
        btnElemento.innerHTML = "¡Agregado!";
        setTimeout(function () {
            btnElemento.classList.remove("agregado-ok");
            btnElemento.innerHTML = textoOriginal;
        }, 1200);
    }

    var carrito = leerCarrito();
    var item = carrito.find(function (i) { return i.id === id; });
    if (item) { item.cantidad++; } else { carrito.push({ id: id, cantidad: 1 }); }
    guardarCarrito(carrito);

    mostrarAvisoInteractivo(p);
}

function cambiarCantidad(id, cambio) {
    var carrito = leerCarrito();
    var item = carrito.find(function (i) { return i.id === id; });
    if (!item) return;
    item.cantidad += cambio;
    if (item.cantidad < 1) item.cantidad = 1;
    if (item.cantidad > 10) item.cantidad = 10;
    guardarCarrito(carrito);
    if (document.body.dataset.pagina === "carrito") mostrarCarrito();
    if (document.body.dataset.pagina === "contacto") mostrarResumenPedido();
}

function eliminarDelCarrito(id) {
    guardarCarrito(leerCarrito().filter(function (i) { return i.id !== id; }));
    if (document.body.dataset.pagina === "carrito") mostrarCarrito();
    if (document.body.dataset.pagina === "contacto") mostrarResumenPedido();
}

function vaciarCarrito() {
    guardarCarrito([]);
    if (document.body.dataset.pagina === "carrito") mostrarCarrito();
    if (document.body.dataset.pagina === "contacto") mostrarResumenPedido();
}

// ==========================================
// CAJÓN LATERAL DEL CARRITO & MODAL VISTA RÁPIDA
// ==========================================
function inicializarComponentesFlotantes() {
    var envoltorio = document.createElement("div");
    envoltorio.innerHTML =
        '<div id="fondoModal" class="fondo-modal" onclick="cerrarModales()"></div>' +
        '<aside id="cajonCarrito" class="cajon-carrito" aria-label="Carrito rápido">' +
            '<div class="cajon-encabezado">' +
                '<h3>Mi Carrito Unicel</h3>' +
                '<button type="button" class="btn-cerrar" onclick="cerrarModales()" aria-label="Cerrar">&times;</button>' +
            '</div>' +
            '<div class="cajon-envio-barra" id="barraEnvioCajon"></div>' +
            '<div class="cajon-lista" id="listaCajonCarrito"></div>' +
            '<div class="cajon-pie" id="pieCajonCarrito"></div>' +
        '</aside>' +
        '<div id="modalProducto" class="modal-producto" role="dialog" aria-modal="true"></div>' +
        '<div id="modalNuevoProducto" class="modal-producto" role="dialog" aria-modal="true"></div>' +
        '<div id="modalAdminPanel" class="modal-producto modal-admin" role="dialog" aria-modal="true"></div>' +
        '<a href="https://wa.me/50762839352?text=Hola%20U-nicell%2C%20quiero%20informaci%C3%B3n%20sobre%20celulares%20y%20accesorios." target="_blank" rel="noopener noreferrer" class="btn-whatsapp-flotante" aria-label="Chatear por WhatsApp con U-nicell (+507 6283-9352)">' +
            '<span class="wa-tooltip">Chatea por WhatsApp</span>' +
            '<svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true"><path d="M16.04 3C8.85 3 3 8.81 3 15.96c0 2.29.6 4.53 1.74 6.5L3 29l6.73-1.76a13.06 13.06 0 0 0 6.31 1.61h.01c7.19 0 13.04-5.82 13.04-12.97C29.09 8.81 23.23 3 16.04 3zm7.58 18.37c-.32.9-1.87 1.72-2.59 1.83-.66.1-1.5.14-2.42-.15-.56-.18-1.27-.41-2.18-.8-3.83-1.65-6.33-5.51-6.52-5.76-.19-.26-1.56-2.06-1.56-3.94 0-1.87.98-2.8 1.33-3.18.35-.38.76-.48 1.01-.48.25 0 .51.01.73.02.24.01.55-.09.86.65.32.76 1.09 2.65 1.19 2.84.1.19.16.41.03.66-.13.26-.19.41-.38.64-.19.22-.4.5-.57.67-.19.19-.39.39-.17.77.22.38.99 1.63 2.13 2.64 1.47 1.3 2.7 1.7 3.09 1.89.38.19.6.16.82-.1.22-.25.95-1.1 1.21-1.48.25-.38.51-.32.86-.19.35.13 2.22 1.04 2.6 1.23.38.19.64.29.73.45.1.16.1.94-.22 1.84z"/></svg>' +
        '</a>';
    document.body.appendChild(envoltorio);

    var btnAbrir = $("btnAbrirCajon");
    if (btnAbrir) {
        btnAbrir.addEventListener("click", abrirCajonCarrito);
    }
    renderizarCajonCarrito();
    actualizarEstadoBotonRestaurar();
}

function abrirCajonCarrito() {
    var cajaAviso = $("aviso");
    if (cajaAviso) cajaAviso.classList.remove("ver");
    renderizarCajonCarrito();
    $("fondoModal").classList.add("abierto");
    $("cajonCarrito").classList.add("abierto");
}

function cerrarModales() {
    var f = $("fondoModal");
    var c = $("cajonCarrito");
    var m = $("modalProducto");
    var mn = $("modalNuevoProducto");
    var ma = $("modalAdminPanel");
    if (f) f.classList.remove("abierto");
    if (c) c.classList.remove("abierto");
    if (m) m.classList.remove("abierto");
    if (mn) mn.classList.remove("abierto");
    if (ma) ma.classList.remove("abierto");
}

function abrirModalAdmin() {
    if (!esModoAdmin()) {
        establecerModoAdmin(true, true);
    }
    var modal = $("modalAdminPanel");
    if (!modal) return;

    var opcionesCat = '<option value="Todas">Todas las categorías</option>' + MARCAS.map(function (m) {
        return '<option value="' + m + '">' + m + '</option>';
    }).join("");

    modal.innerHTML =
        '<div class="admin-panel-header">' +
            '<div>' +
                '<span class="badge-real" style="margin:0;">Modo Administrador • U-nicell</span>' +
                '<h2 style="font-size:1.35rem;margin-top:4px;">Gestión Gráfica del Catálogo</h2>' +
                '<p style="font-size:.86rem;color:var(--gris);margin-top:2px;">Edita precios, nombres, descuentos, categorías o imágenes directamente desde la interfaz.</p>' +
            '</div>' +
            '<button type="button" class="btn-cerrar" onclick="cerrarModales()">&times;</button>' +
        '</div>' +
        '<div class="admin-panel-acciones">' +
            '<button type="button" class="boton btn-nuevo-prod" onclick="abrirModalNuevoProducto()">+ Incluir nuevo producto</button>' +
            (hayCambiosCatalogo() ? '<button type="button" class="boton sec" onclick="restaurarCatalogoBase()">Restaurar catálogo base (50)</button>' : '') +
            '<button type="button" class="boton btn-eliminar-modal" onclick="establecerModoAdmin(false);cerrarModales();">Salir de Modo Admin</button>' +
            '<button type="button" class="boton sec" onclick="cerrarModales()">Editar directo en tarjetas</button>' +
        '</div>' +
        '<div class="admin-filtros-bar">' +
            '<input type="search" id="adminBuscarProd" placeholder="Buscar producto por nombre, marca o detalle..." oninput="renderizarListaAdmin()">' +
            '<select id="adminFiltroCat" onchange="renderizarListaAdmin()">' + opcionesCat + '</select>' +
        '</div>' +
        '<div id="adminListaProductos" class="admin-lista-productos"></div>';

    renderizarListaAdmin();
    $("fondoModal").classList.add("abierto");
    modal.classList.add("abierto");
}

function renderizarListaAdmin() {
    var cont = $("adminListaProductos");
    if (!cont) return;
    var q = $("adminBuscarProd") ? $("adminBuscarProd").value.trim().toLowerCase() : "";
    var cat = $("adminFiltroCat") ? $("adminFiltroCat").value : "Todas";

    var lista = PRODUCTOS.filter(function (p) {
        var okCat = cat === "Todas" || p.marca === cat;
        var sub = obtenerSubcategoriaProducto(p);
        var okTxt = !q || (p.nombre + " " + p.marca + " " + sub + " " + p.detalle).toLowerCase().indexOf(q) !== -1;
        return okCat && okTxt;
    });

    if (!lista.length) {
        cont.innerHTML = '<p class="vacio">No hay productos que coincidan con el filtro.</p>';
        return;
    }

    cont.innerHTML = lista.map(function (p) {
        var sub = obtenerSubcategoriaProducto(p);
        return '<div class="admin-prod-fila">' +
            '<img src="' + p.imagen + '" alt="' + p.nombre + '">' +
            '<div class="admin-prod-datos">' +
                '<small>#' + p.id + ' • ' + p.marca + (sub ? ' › ' + sub : '') + (p.oferta ? ' • -' + p.oferta + '% OFF' : '') + '</small>' +
                '<strong>' + p.nombre + '</strong>' +
                '<span>' + dinero(precioFinal(p)) + (p.oferta ? ' (Antes ' + dinero(p.precio) + ')' : '') + '</span>' +
            '</div>' +
            '<div class="admin-prod-btns">' +
                '<button type="button" class="boton btn-editar-admin" onclick="abrirModalEditarProducto(' + p.id + ')">Modificar</button>' +
                '<button type="button" class="boton btn-eliminar-modal" onclick="eliminarProductoCatalogo(' + p.id + ')">Eliminar</button>' +
            '</div>' +
        '</div>';
    }).join("");
}

function abrirModalNuevoProducto() {
    abrirFormularioProducto(null);
}

function abrirModalEditarProducto(id) {
    var prod = buscarProducto(id);
    if (!prod) return;
    abrirFormularioProducto(prod);
}

function abrirFormularioProducto(prodAEditar) {
    var modal = $("modalNuevoProducto");
    if (!modal) return;
    var adminModal = $("modalAdminPanel");
    if (adminModal) adminModal.classList.remove("abierto");
    var vistaModal = $("modalProducto");
    if (vistaModal) vistaModal.classList.remove("abierto");

    imagenSubidaDataUrl = "";
    usuarioCambioSelectImg = false;
    idEditandoProducto = prodAEditar ? prodAEditar.id : null;
    imagenEditandoActual = prodAEditar ? prodAEditar.imagen : "";

    var catPreseleccionada = prodAEditar
        ? prodAEditar.marca
        : ((typeof filtroMarca !== "undefined" && MARCAS.indexOf(filtroMarca) !== -1) ? filtroMarca : "Celulares");
    var opcionesCat = MARCAS.map(function (m) {
        return '<option value="' + m + '"' + (m === catPreseleccionada ? ' selected' : '') + '>' + m + '</option>';
    }).join("");

    var opcionesImgReal = PRODUCTOS_BASE.map(function (p) {
        var selected = prodAEditar && prodAEditar.imagen === p.imagen ? ' selected' : '';
        return '<option value="' + p.imagen + '" data-cat="' + p.marca + '"' + selected + '>[' + p.marca + '] ' + p.nombre + '</option>';
    }).join("");

    var esEdicion = Boolean(prodAEditar);
    var tituloModal = esEdicion ? "Modificar Producto (#" + prodAEditar.id + ")" : "Incluir Nuevo Producto al Catálogo";
    var textoBoton = esEdicion ? "Guardar cambios del producto" : "Guardar e incluir en el catálogo";

    modal.innerHTML =
        '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">' +
            '<div>' +
                '<span class="badge-real" style="margin:0;">Modo Administrador • U-nicell</span>' +
                '<h2 style="font-size:1.35rem;margin-top:4px;">' + tituloModal + '</h2>' +
            '</div>' +
            '<button type="button" class="btn-cerrar" onclick="cerrarModales()">&times;</button>' +
        '</div>' +
        '<form id="formNuevoProducto" class="form-nuevo-prod" onsubmit="guardarNuevoProductoCatalogo(event)" novalidate>' +
            '<div class="grid-form-2">' +
                '<label>Categoría de la tienda *' +
                    '<select id="npCategoria" required onchange="alCambiarCategoriaNuevoProd(false)">' + opcionesCat + '</select>' +
                '</label>' +
                '<label>Marca / Subcategoría' +
                    '<select id="npSubcategoria"></select>' +
                '</label>' +
                '<label>Nombre del producto *' +
                    '<input type="text" id="npNombre" required placeholder="Ej: Cargador Samsung 25W o iPhone 15">' +
                '</label>' +
                '<label>Precio en Balboas (B/.) *' +
                    '<input type="number" id="npPrecio" required min="1" step="0.01" placeholder="Ej: 35.00">' +
                '</label>' +
                '<label>Descuento / Oferta (%)' +
                    '<input type="number" id="npOferta" min="0" max="90" value="0" placeholder="0">' +
                '</label>' +
            '</div>' +
            '<label style="display:block;margin-top:10px;">Detalle o especificaciones cortas *' +
                '<input type="text" id="npDetalle" required placeholder="Ej: Carga Rápida USB-C · 25W · Original">' +
            '</label>' +
            '<label style="display:block;margin-top:10px;">Descripción del producto *' +
                '<textarea id="npDescripcion" rows="2" required placeholder="Describe las características principales y garantía del producto..."></textarea>' +
            '</label>' +
            '<div class="caja-img-nuevo-prod">' +
                '<div class="controles-img-nuevo-prod">' +
                    '<label style="display:block;margin-bottom:8px;"><strong>Fotografía del Producto</strong> (Sube una foto desde tu PC/celular o elige una existente):' +
                        '<input type="file" id="npArchivoImg" accept="image/*" onchange="procesarImagenSubida(this)" style="margin-top:5px;">' +
                    '</label>' +
                    '<div class="grid-form-2">' +
                        '<label style="font-size:.82rem;">O usar foto existente:' +
                            '<select id="npSelectImg" onchange="usuarioCambioSelectImg=true;actualizarPreviaImagenNuevoProd()">' + opcionesImgReal + '</select>' +
                        '</label>' +
                        '<label style="font-size:.82rem;">O pegar URL / ruta de imagen:' +
                            '<input type="text" id="npUrlImg" placeholder="https://... o imagenes/..." oninput="actualizarPreviaImagenNuevoProd()">' +
                        '</label>' +
                    '</div>' +
                '</div>' +
                '<div class="previa-img-nuevo-prod">' +
                    '<img id="npImgPrevia" src="' + (esEdicion ? prodAEditar.imagen : IMAGEN_MARCA[catPreseleccionada]) + '" alt="Vista previa">' +
                    '<small>Vista previa</small>' +
                '</div>' +
            '</div>' +
            '<p id="npError" class="error" style="margin-top:8px;"></p>' +
            '<div style="display:flex;gap:10px;margin-top:12px;flex-wrap:wrap;">' +
                '<button type="submit" class="boton" style="flex:1;">' + textoBoton + '</button>' +
                '<button type="button" class="boton sec" onclick="abrirModalAdmin()">Volver al Panel Admin</button>' +
                '<button type="button" class="boton sec" onclick="cerrarModales()">Cancelar</button>' +
            '</div>' +
        '</form>';

    alCambiarCategoriaNuevoProd(esEdicion);

    if (esEdicion) {
        $("npNombre").value = prodAEditar.nombre;
        $("npPrecio").value = prodAEditar.precio;
        $("npOferta").value = prodAEditar.oferta || 0;
        $("npDetalle").value = prodAEditar.detalle;
        $("npDescripcion").value = prodAEditar.descripcion;
        var subActual = obtenerSubcategoriaProducto(prodAEditar);
        if ($("npSubcategoria") && subActual) {
            $("npSubcategoria").value = subActual;
        }
        if ($("npUrlImg") && !PRODUCTOS_BASE.some(function (b) { return b.imagen === prodAEditar.imagen; }) && prodAEditar.imagen.indexOf("data:") !== 0) {
            $("npUrlImg").value = prodAEditar.imagen;
        }
        actualizarPreviaImagenNuevoProd();
    }

    $("fondoModal").classList.add("abierto");
    modal.classList.add("abierto");
}

function alCambiarCategoriaNuevoProd(mantenerImagen) {
    var selCat = $("npCategoria");
    var selImg = $("npSelectImg");
    var selSub = $("npSubcategoria");
    if (!selCat) return;
    var cat = selCat.value;
    if (selSub) {
        var subs = SUBCATEGORIAS_POR_CATEGORIA[cat] || [];
        selSub.innerHTML = subs.map(function (s) {
            return '<option value="' + s.clave + '">' + s.etiqueta + '</option>';
        }).join("") + '<option value="">Otra marca</option>';
    }
    if (selImg && !mantenerImagen) {
        for (var i = 0; i < selImg.options.length; i++) {
            if (selImg.options[i].getAttribute("data-cat") === cat) {
                selImg.selectedIndex = i;
                break;
            }
        }
    }
    actualizarPreviaImagenNuevoProd();
}

function procesarImagenSubida(input) {
    if (!input.files || !input.files[0]) return;
    var archivo = input.files[0];
    var lector = new FileReader();
    lector.onload = function (e) {
        var img = new Image();
        img.onload = function () {
            var canvas = document.createElement("canvas");
            canvas.width = 400;
            canvas.height = 400;
            var ctx = canvas.getContext("2d");
            ctx.fillStyle = "#ffffff";
            ctx.fillRect(0, 0, 400, 400);
            var pad = 20;
            var disp = 400 - pad * 2;
            var escala = Math.min(disp / img.width, disp / img.height);
            var w = Math.round(img.width * escala);
            var h = Math.round(img.height * escala);
            var x = Math.round((400 - w) / 2);
            var y = Math.round((400 - h) / 2);
            ctx.drawImage(img, x, y, w, h);
            imagenSubidaDataUrl = canvas.toDataURL("image/jpeg", 0.88);
            actualizarPreviaImagenNuevoProd();
        };
        img.src = e.target.result;
    };
    lector.readAsDataURL(archivo);
}

function actualizarPreviaImagenNuevoProd() {
    var imgPrevia = $("npImgPrevia");
    if (!imgPrevia) return;
    var urlManual = $("npUrlImg") ? $("npUrlImg").value.trim() : "";
    var urlSelect = $("npSelectImg") ? $("npSelectImg").value : "imagenes/samsung-1.jpg";
    imgPrevia.src = imagenSubidaDataUrl || urlManual || (usuarioCambioSelectImg ? urlSelect : (imagenEditandoActual || urlSelect));
}

function guardarNuevoProductoCatalogo(e) {
    e.preventDefault();
    var err = $("npError");
    if (err) err.textContent = "";

    var categoria = $("npCategoria").value;
    var subcategoria = $("npSubcategoria") ? $("npSubcategoria").value.trim() : "";
    var nombre = $("npNombre").value.trim();
    var precio = parseFloat($("npPrecio").value);
    var oferta = Math.max(0, Math.min(90, parseInt($("npOferta").value, 10) || 0));
    var detalle = $("npDetalle").value.trim();
    var descripcion = $("npDescripcion").value.trim();
    var urlManual = $("npUrlImg") ? $("npUrlImg").value.trim() : "";
    var urlSelect = $("npSelectImg") ? $("npSelectImg").value : IMAGEN_MARCA[categoria];
    var imagenFinal = imagenSubidaDataUrl || urlManual || (usuarioCambioSelectImg ? urlSelect : (imagenEditandoActual || urlSelect));

    if (nombre.length < 2) {
        if (err) err.textContent = "Escribe el nombre del producto.";
        return;
    }
    if (isNaN(precio) || precio <= 0) {
        if (err) err.textContent = "Ingresa un precio válido mayor a B/. 0.00.";
        return;
    }
    if (detalle.length < 2) {
        if (err) err.textContent = "Escribe el detalle o especificación corta del producto.";
        return;
    }
    if (descripcion.length < 5) {
        if (err) err.textContent = "Escribe una breve descripción del producto.";
        return;
    }

    var prodResultado = null;
    var fueEdicion = Boolean(idEditandoProducto);

    if (fueEdicion) {
        var datosActualizados = {
            marca: categoria,
            subcategoria: subcategoria,
            nombre: nombre,
            detalle: detalle,
            descripcion: descripcion,
            precio: precio,
            oferta: oferta,
            imagen: imagenFinal
        };
        var agregadosExistentes = leerProductosAgregados();
        var idxAgr = agregadosExistentes.findIndex(function (p) { return p.id === idEditandoProducto; });
        if (idxAgr !== -1) {
            agregadosExistentes[idxAgr] = Object.assign({}, agregadosExistentes[idxAgr], datosActualizados, { id: idEditandoProducto });
            localStorage.setItem(CLAVE_AGREGADOS, JSON.stringify(agregadosExistentes));
            prodResultado = agregadosExistentes[idxAgr];
        } else {
            var editados = leerProductosEditados();
            editados[String(idEditandoProducto)] = datosActualizados;
            localStorage.setItem(CLAVE_EDITADOS, JSON.stringify(editados));
            prodResultado = Object.assign({ id: idEditandoProducto }, datosActualizados);
        }
    } else {
        var maxId = PRODUCTOS_BASE.concat(leerProductosAgregados()).reduce(function (m, p) {
            return Math.max(m, p.id);
        }, 50);

        prodResultado = {
            id: maxId + 1,
            marca: categoria,
            subcategoria: subcategoria,
            nombre: nombre,
            detalle: detalle,
            descripcion: descripcion,
            precio: precio,
            oferta: oferta,
            imagen: imagenFinal
        };

        var agregados = leerProductosAgregados();
        agregados.unshift(prodResultado);
        localStorage.setItem(CLAVE_AGREGADOS, JSON.stringify(agregados));
    }

    idEditandoProducto = null;
    imagenEditandoActual = "";
    usuarioCambioSelectImg = false;

    cerrarModales();

    if (document.body.dataset.pagina === "productos" && typeof filtroMarca !== "undefined") {
        if (filtroMarca !== "Todas" && filtroMarca !== categoria) {
            filtroMarca = categoria;
        }
    }
    refrescarVistasCatalogo();

    var caja = $("aviso");
    if (caja && prodResultado) {
        caja.innerHTML =
            '<div class="aviso-prod">' +
                '<img src="' + prodResultado.imagen + '" alt="' + prodResultado.nombre + '">' +
                '<div class="aviso-prod-texto">' +
                    '<small>' + (fueEdicion ? 'Producto modificado en el catálogo Unicel' : 'Producto incluido en el catálogo Unicel') + '</small>' +
                    '<strong>' + prodResultado.nombre + '</strong>' +
                    '<span>' + prodResultado.marca + ' • ' + dinero(precioFinal(prodResultado)) + '</span>' +
                '</div>' +
            '</div>' +
            '<div class="aviso-acciones">' +
                '<button type="button" class="aviso-btn-ver" onclick="abrirVistaRapida(' + prodResultado.id + ')">Ver ficha</button>' +
                '<button type="button" class="aviso-btn-pagar" onclick="agregarAlCarrito(' + prodResultado.id + ')">+ Agregar al carrito</button>' +
            '</div>';
        caja.classList.add("ver");
        clearTimeout(mostrarAvisoInteractivo.t);
        mostrarAvisoInteractivo.t = setTimeout(function () {
            caja.classList.remove("ver");
        }, 4500);
    }
}

function renderizarCajonCarrito() {
    var lista = $("listaCajonCarrito");
    var pie = $("pieCajonCarrito");
    var barra = $("barraEnvioCajon");
    if (!lista || !pie || !barra) return;

    var carrito = leerCarrito();
    var subtotal = calcularSubtotal();
    var porcentaje = Math.min(100, Math.round((subtotal / META_ENVIO_GRATIS) * 100));
    var mensajeEnvio = subtotal >= META_ENVIO_GRATIS
        ? "<strong>¡Felicidades!</strong> Tienes envío a domicilio prioritario disponible."
        : "Sucursal activa: <strong>" + obtenerSucursal() + "</strong> (Retiro gratis en tienda)";

    barra.innerHTML =
        '<div>' + mensajeEnvio + '</div>' +
        '<div class="progreso-envio-pista"><div class="progreso-envio-relleno" style="width:' + porcentaje + '%"></div></div>';

    if (!carrito.length) {
        lista.innerHTML = '<p class="vacio" style="margin-top:20px;">Tu carrito está vacío.<br>Agrega un smartphone para comenzar.</p>';
        pie.innerHTML = '<a href="productos.html" class="boton azul" style="width:100%;">Explorar celulares</a>';
        return;
    }

    lista.innerHTML = carrito.map(function (i) {
        var p = buscarProducto(i.id);
        var unit = precioFinal(p);
        return '<div class="cajon-item">' +
            '<img src="' + p.imagen + '" alt="' + p.nombre + '">' +
            '<div class="cajon-item-info">' +
                '<strong>' + p.nombre + '</strong>' +
                '<small>' + p.marca + ' • ' + dinero(unit) + ' c/u</small>' +
                '<div class="cantidad" style="margin-top:6px;">' +
                    '<button type="button" onclick="cambiarCantidad(' + p.id + ', -1)">−</button>' +
                    '<span>' + i.cantidad + '</span>' +
                    '<button type="button" onclick="cambiarCantidad(' + p.id + ', 1)">+</button>' +
                '</div>' +
            '</div>' +
            '<div style="text-align:right;">' +
                '<strong style="display:block;font-size:.95rem;">' + dinero(unit * i.cantidad) + '</strong>' +
                '<button type="button" class="quitar" onclick="eliminarDelCarrito(' + p.id + ')">Quitar</button>' +
            '</div>' +
        '</div>';
    }).join("");

    var impuesto = subtotal * ITBMS;
    pie.innerHTML =
        '<div class="linea"><span>Subtotal</span><span>' + dinero(subtotal) + '</span></div>' +
        '<div class="linea"><span>ITBMS (7%)</span><span>' + dinero(impuesto) + '</span></div>' +
        '<div class="linea total"><span>Total</span><span>' + dinero(subtotal + impuesto) + '</span></div>' +
        '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px;">' +
            '<a href="carrito.html" class="boton sec">Ver carrito</a>' +
            '<a href="contacto.html" class="boton azul">Ir a pagar</a>' +
        '</div>';
}

function abrirVistaRapida(id) {
    var p = buscarProducto(id);
    var modal = $("modalProducto");
    if (!p || !modal) return;

    var sucursal = obtenerSucursal();
    var subcat = obtenerSubcategoriaProducto(p);
    var partes = p.detalle.split("·");

    modal.innerHTML =
        '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">' +
            '<span class="badge-real" style="margin:0;">Ficha Técnica y Descripción • Unicel</span>' +
            '<button type="button" class="btn-cerrar" onclick="cerrarModales()">&times;</button>' +
        '</div>' +
        '<div class="modal-grid">' +
            '<div class="modal-img-caja">' +
                '<img src="' + p.imagen + '" alt="' + p.nombre + '">' +
            '</div>' +
            '<div>' +
                '<span class="marca" style="color:var(--azul-vivo);font-weight:800;font-size:.82rem;text-transform:uppercase;">' + p.marca + (subcat ? ' • ' + subcat : '') + '</span>' +
                '<h2 style="font-size:1.6rem;margin:2px 0 6px;">' + p.nombre + '</h2>' +
                '<p style="color:var(--gris);font-size:.9rem;line-height:1.48;margin-bottom:10px;">' + p.descripcion + '</p>' +
                '<div class="bloque-precio">' +
                    '<span class="precio ' + (p.oferta ? 'precio-oferta' : '') + '" style="font-size:1.65rem;">' + dinero(precioFinal(p)) + '</span>' +
                    (p.oferta ? '<span class="precio-antes">' + dinero(p.precio) + '</span>' : '') +
                '</div>' +
                '<ul class="lista-specs-modal">' +
                    '<li><span>Capacidad / Memoria</span><strong>' + (partes[0] || p.detalle) + '</strong></li>' +
                    '<li><span>Configuración</span><strong>' + (partes.slice(1).join(" · ") || "5G Desbloqueado") + '</strong></li>' +
                    '<li><span>Disponibilidad inmediata</span><strong style="color:var(--verde);">En ' + sucursal + '</strong></li>' +
                    '<li><span>Garantía Unicel</span><strong>12 meses en Panamá</strong></li>' +
                    '<li><span>Atención directa</span><a href="https://wa.me/50762839352?text=' + encodeURIComponent("Hola U-nicell, me interesa el producto: " + p.nombre) + '" target="_blank" rel="noopener noreferrer" style="color:#16a34a;font-weight:800;">WhatsApp +507 6283-9352</a></li>' +
                '</ul>' +
                '<div style="display:flex;gap:10px;flex-wrap:wrap;">' +
                    '<button type="button" class="boton" style="flex:1;" onclick="agregarAlCarrito(' + p.id + ', this)">Agregar al carrito</button>' +
                    (esModoAdmin()
                        ? '<button type="button" class="boton btn-editar-admin" onclick="abrirModalEditarProducto(' + p.id + ')">Modificar producto</button>' +
                          '<button type="button" class="boton btn-eliminar-modal" onclick="eliminarProductoCatalogo(' + p.id + ')">Eliminar del catálogo</button>'
                        : '') +
                    '<button type="button" class="boton sec" onclick="cerrarModales()">Cerrar</button>' +
                '</div>' +
            '</div>' +
        '</div>';

    $("fondoModal").classList.add("abierto");
    modal.classList.add("abierto");
}

// ==========================================
// TARJETA DE PRODUCTO (CON DESCRIPCIÓN Y OPCIÓN DE ELIMINAR DEL CATÁLOGO)
// ==========================================
function tarjetaProducto(p) {
    var etiqueta = p.oferta ? '<span class="etiqueta">-' + p.oferta + '%</span>' : "";
    var subcat = obtenerSubcategoriaProducto(p);
    var clasePrecio = p.oferta ? "precio precio-oferta" : "precio";
    var precio = '<div class="bloque-precio"><span class="' + clasePrecio + '">' + dinero(precioFinal(p)) + '</span>' +
        (p.oferta ? '<span class="precio-antes">' + dinero(p.precio) + '</span>' : "") + '</div>';
    var controlesAdmin = esModoAdmin()
        ? '<div class="acciones-admin-tarjeta">' +
              '<button type="button" class="btn-editar-catalogo" onclick="event.stopPropagation();abrirModalEditarProducto(' + p.id + ')" title="Modificar este producto" aria-label="Modificar producto">Editar</button>' +
              '<button type="button" class="btn-eliminar-catalogo" onclick="event.stopPropagation();eliminarProductoCatalogo(' + p.id + ')" title="Eliminar este producto del catálogo" aria-label="Eliminar del catálogo">Eliminar</button>' +
          '</div>'
        : '';

    return '<article class="tarjeta">' + etiqueta +
        controlesAdmin +
        '<div class="tarjeta-img" onclick="abrirVistaRapida(' + p.id + ')">' +
            '<img src="' + p.imagen + '" alt="' + p.marca + ' ' + p.nombre + '" loading="lazy">' +
            '<button type="button" class="btn-vista-rapida" onclick="event.stopPropagation();abrirVistaRapida(' + p.id + ')">Vista rápida</button>' +
        '</div>' +
        '<div class="info">' +
            '<div class="tarjeta-meta">' +
                '<span class="marca">' + p.marca + (subcat ? ' • ' + subcat : '') + '</span>' +
                '<span class="stock-sucursal">En stock</span>' +
            '</div>' +
            '<h3>' + p.nombre + '</h3>' +
            '<span class="detalle">' + p.detalle + '</span>' +
            '<p class="descripcion-prod">' + p.descripcion + '</p>' +
            precio +
            '<div class="acciones-tarjeta">' +
                '<button type="button" class="boton" onclick="agregarAlCarrito(' + p.id + ', this)">Agregar al carrito</button>' +
                '<button type="button" class="boton-comprar-ya" onclick="comprarAhora(' + p.id + ')" title="Ir directo al Formulario de Compra">Comprar</button>' +
            '</div>' +
        '</div></article>';
}

function comprarAhora(id) {
    var carrito = leerCarrito();
    var item = carrito.find(function (i) { return i.id === id; });
    if (item) item.cantidad++;
    else carrito.push({ id: id, cantidad: 1 });
    guardarCarrito(carrito);
    window.location.href = "contacto.html";
}

// ==========================================
// BANNER DESLIZANTE EN VIDEO + BLACK DAYS UNICEL (INICIO)
// ==========================================
var indiceSlide = 0;
var temporizadorSlide = null;
var temporizadorBlackDays = null;
var segundosRestantesBlackDays = (8 * 86400) + (10 * 3600) + (23 * 60) + 29; // 08 DÍAS : 10 HORAS : 23 MIN : 29 SEG

function renderizarSlideBlackDays(s, idx) {
    return '<article class="slide-banner slide-black-days ' + (idx === 0 ? 'activo' : '') + '" data-slide="' + idx + '">' +
        '<div class="black-days-foco-rojo"></div>' +
        '<div class="black-days-foco-verde"></div>' +
        '<svg class="black-days-curva-svg" viewBox="0 0 400 440" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">' +
            '<path d="M390 -20 C 120 110, 120 330, 395 460" stroke="#ffffff" stroke-width="14" stroke-linecap="round" opacity="0.92"/>' +
        '</svg>' +
        '<div class="black-days-contenedor">' +
            '<div class="black-days-logo-box">' +
                '<span class="black-days-script">Black</span>' +
                '<span class="black-days-bold">DAYS</span>' +
            '</div>' +
            '<div class="black-days-reloj-wrap">' +
                '<div class="black-days-reloj">' +
                    '<div class="reloj-unidad">' +
                        '<div class="reloj-caja" id="bdDias">08</div>' +
                        '<span class="reloj-etiqueta">DÍAS</span>' +
                    '</div>' +
                    '<span class="reloj-dos-puntos">:</span>' +
                    '<div class="reloj-unidad">' +
                        '<div class="reloj-caja" id="bdHoras">10</div>' +
                        '<span class="reloj-etiqueta">HORAS</span>' +
                    '</div>' +
                    '<span class="reloj-dos-puntos">:</span>' +
                    '<div class="reloj-unidad">' +
                        '<div class="reloj-caja" id="bdMin">23</div>' +
                        '<span class="reloj-etiqueta">MIN</span>' +
                    '</div>' +
                    '<span class="reloj-dos-puntos">:</span>' +
                    '<div class="reloj-unidad">' +
                        '<div class="reloj-caja" id="bdSeg">29</div>' +
                        '<span class="reloj-etiqueta">SEG</span>' +
                    '</div>' +
                '</div>' +
            '</div>' +
        '</div>' +
    '</article>';
}

function renderizarSlideVideo(s, idx) {
    return '<article class="slide-banner ' + (idx === 0 ? 'activo' : '') + '" data-slide="' + idx + '">' +
        '<video class="slide-video-real" src="' + s.videoReal + '" autoplay muted loop playsinline preload="auto"></video>' +
    '</article>';
}

function obtenerProductosOferta3D() {
    var preferidos = [8, 10, 21];
    var seleccionados = [];
    preferidos.forEach(function (id) {
        var p = buscarProducto(id);
        if (p) seleccionados.push(p);
    });
    if (seleccionados.length < 3) {
        var extras = PRODUCTOS.filter(function (p) {
            return p.oferta > 0 && seleccionados.every(function (x) { return x.id !== p.id; });
        }).sort(function (a, b) { return b.oferta - a.oferta; });
        while (seleccionados.length < 3 && extras.length) {
            seleccionados.push(extras.shift());
        }
    }
    if (seleccionados.length < 3) {
        var otros = PRODUCTOS.filter(function (p) {
            return seleccionados.every(function (x) { return x.id !== p.id; });
        });
        while (seleccionados.length < 3 && otros.length) {
            seleccionados.push(otros.shift());
        }
    }
    return seleccionados;
}

function renderizarSlideOfertas3D(s, idx) {
    var prods = obtenerProductosOferta3D();
    var heroProd = prods[1] || prods[0];
    var maxDesc = prods.reduce(function (m, p) { return Math.max(m, p.oferta || 0); }, 0) || 20;
    var posiciones = ["carta-izq", "carta-centro", "carta-der"];

    var cartasHTML = prods.map(function (p, i) {
        var descTag = p.oferta > 0 ? "-" + p.oferta + "% OFF" : "TOP 3D";
        var precioAntes = p.oferta > 0 ? '<del>' + dinero(p.precio) + '</del>' : "";
        return '<button type="button" class="carta-3d ' + posiciones[i] + '" onclick="abrirVistaRapida(' + p.id + ')" aria-label="Ver ' + p.nombre + ' con ' + descTag + '">' +
            '<span class="descuento-3d-pill">' + descTag + '</span>' +
            '<div class="carta-3d-img"><img src="' + p.imagen + '" alt="' + p.nombre + '"></div>' +
            '<div class="carta-3d-info">' +
                '<small>' + p.marca + '</small>' +
                '<strong>' + p.nombre + '</strong>' +
                '<div class="carta-3d-precios">' + precioAntes + '<span>' + dinero(precioFinal(p)) + '</span></div>' +
            '</div>' +
        '</button>';
    }).join("");

    return '<article class="slide-banner slide-ofertas-3d ' + (idx === 0 ? 'activo' : '') + '" data-slide="' + idx + '">' +
        '<div class="grid-suelo-3d" aria-hidden="true"></div>' +
        '<div class="luz-3d-verde" aria-hidden="true"></div>' +
        '<div class="luz-3d-oro" aria-hidden="true"></div>' +
        '<div class="slide-3d-contenido">' +
            '<div class="banner-3d-texto">' +
                '<span class="badge-3d"><span class="punto-vivo"></span> DESCUENTOS 3D • SEMANA U-NICELL</span>' +
                '<h1>Productos con Hasta <span>-' + maxDesc + '% OFF</span></h1>' +
                '<p>Descubre celulares 5G, audífonos ANC y cargadores rápidos en vitrina 3D animada con retiro gratis en sedes universitarias de Panamá.</p>' +
                '<div class="banner-3d-acciones">' +
                    '<a class="boton boton-3d-oro" href="productos.html?marca=Ofertas">Ver ofertas flash →</a>' +
                    (heroProd ? '<button type="button" class="boton boton-3d-sec" onclick="abrirVistaRapida(' + heroProd.id + ')">Ver -' + (heroProd.oferta || maxDesc) + '% destacado</button>' : '') +
                '</div>' +
            '</div>' +
            '<div class="escena-3d-productos" onmousemove="inclinarEscena3D(event, this)" onmouseleave="resetearEscena3D(this)">' +
                '<div class="anillo-3d" aria-hidden="true"></div>' +
                '<div class="tarjetas-3d-escena">' + cartasHTML + '</div>' +
            '</div>' +
        '</div>' +
    '</article>';
}

function inclinarEscena3D(e, elem) {
    var escena = elem.querySelector(".tarjetas-3d-escena");
    if (!escena) return;
    var rect = elem.getBoundingClientRect();
    var x = (e.clientX - rect.left) / rect.width - 0.5;
    var y = (e.clientY - rect.top) / rect.height - 0.5;
    escena.style.transform = "rotateY(" + (x * 16) + "deg) rotateX(" + (-y * 12) + "deg)";
}

function resetearEscena3D(elem) {
    var escena = elem.querySelector(".tarjetas-3d-escena");
    if (escena) escena.style.transform = "rotateY(0deg) rotateX(0deg)";
}

function iniciarRelojBlackDays() {
    if (temporizadorBlackDays) clearInterval(temporizadorBlackDays);

    function actualizarCajasReloj() {
        var total = segundosRestantesBlackDays;
        var dias = Math.floor(total / 86400);
        var horas = Math.floor((total % 86400) / 3600);
        var min = Math.floor((total % 3600) / 60);
        var seg = total % 60;

        var elD = $("bdDias"), elH = $("bdHoras"), elM = $("bdMin"), elS = $("bdSeg");
        if (elD) elD.textContent = dias < 10 ? "0" + dias : String(dias);
        if (elH) elH.textContent = horas < 10 ? "0" + horas : String(horas);
        if (elM) elM.textContent = min < 10 ? "0" + min : String(min);
        if (elS) elS.textContent = seg < 10 ? "0" + seg : String(seg);

        if (segundosRestantesBlackDays > 0) {
            segundosRestantesBlackDays--;
        } else {
            segundosRestantesBlackDays = (8 * 86400) + (10 * 3600) + (23 * 60) + 29;
        }
    }

    actualizarCajasReloj();
    temporizadorBlackDays = setInterval(actualizarCajasReloj, 1000);
}

function iniciarCarruselBanner() {
    var cajaSlides = $("slidesBanner");
    if (!cajaSlides) return;

    cajaSlides.innerHTML = SLIDES_BANNER.map(function (s, idx) {
        if (s.tipo === "ofertas3d") {
            return renderizarSlideOfertas3D(s, idx);
        }
        if (s.tipo === "blackdays") {
            return renderizarSlideBlackDays(s, idx);
        }
        return renderizarSlideVideo(s, idx);
    }).join("");

    var cajaPuntos = $("carruselPuntos");
    if (cajaPuntos) {
        cajaPuntos.innerHTML = SLIDES_BANNER.map(function (s, idx) {
            return '<button type="button" class="carrusel-punto ' + (idx === 0 ? 'activo' : '') + '" data-ir="' + idx + '" aria-label="Ir a ' + (s.tabTitulo || ('banner ' + (idx + 1))) + '"></button>';
        }).join("");
        cajaPuntos.querySelectorAll(".carrusel-punto").forEach(function (btn) {
            btn.addEventListener("click", function () {
                irASlide(parseInt(this.getAttribute("data-ir"), 10) || 0);
            });
        });
    }

    // Asegurar que todos los videos reales del banner se reproduzcan de inmediato
    document.querySelectorAll(".slide-video-real").forEach(function (v) {
        v.muted = true;
        var p = v.play();
        if (p && typeof p.catch === "function") p.catch(function () {});
    });

    iniciarRelojBlackDays();

    var heroe = $("heroCarrusel");
    if (heroe && !heroe.dataset.listo) {
        heroe.dataset.listo = "1";
        $("btnSlideAnt").addEventListener("click", function () { cambiarSlide(-1); });
        $("btnSlideSig").addEventListener("click", function () { cambiarSlide(1); });
        heroe.addEventListener("mouseenter", detenerTimerSlide);
        heroe.addEventListener("mouseleave", programarTimerSlide);
    }

    programarTimerSlide();
}

function inclinarVitrina(e, elem) {
    var rect = elem.getBoundingClientRect();
    var x = (e.clientX - rect.left) / rect.width - 0.5;
    var y = (e.clientY - rect.top) / rect.height - 0.5;
    elem.style.transform = "rotateY(" + (x * 10) + "deg) rotateX(" + (-y * 10) + "deg)";
}

function resetearVitrina(elem) {
    elem.style.transform = "rotateY(0deg) rotateX(0deg)";
}

function irASlide(nuevoIndice) {
    var pista = $("slidesBanner");
    var slides = document.querySelectorAll(".slide-banner");
    var tabs = document.querySelectorAll(".tab-slide");
    var puntos = document.querySelectorAll(".carrusel-punto");
    if (!slides.length || !pista) return;

    indiceSlide = (nuevoIndice + slides.length) % slides.length;
    pista.style.transform = "translateX(-" + (indiceSlide * 100) + "%)";

    slides.forEach(function (s, idx) {
        var activo = idx === indiceSlide;
        s.classList.toggle("activo", activo);
        var vid = s.querySelector("video");
        if (vid && activo) {
            vid.muted = true;
            var pr = vid.play();
            if (pr && typeof pr.catch === "function") pr.catch(function () {});
        }
    });
    tabs.forEach(function (t, idx) { t.classList.toggle("activo", idx === indiceSlide); });
    puntos.forEach(function (p, idx) { p.classList.toggle("activo", idx === indiceSlide); });
    programarTimerSlide();
}

function cambiarSlide(paso) {
    irASlide(indiceSlide + paso);
}

function detenerTimerSlide() {
    clearInterval(temporizadorSlide);
}

function programarTimerSlide() {
    detenerTimerSlide();
    temporizadorSlide = setInterval(function () {
        cambiarSlide(1);
    }, 7500);
}

// ==========================================
// PÁGINA: INICIO
// ==========================================
function renderizarCategoriasInicio() {
    var menu = $("menuCategoriasInicio");
    if (!menu) return;

    var gruposHTML = MARCAS.map(function (cat) {
        var subs = SUBCATEGORIAS_POR_CATEGORIA[cat] || [];
        var subLinks = subs.map(function (s) {
            var total = contarProductosSubcategoria(cat, s.clave);
            return '<a href="productos.html?marca=' + encodeURIComponent(cat) + '&sub=' + encodeURIComponent(s.clave) + '">' +
                '<span>' + s.etiqueta + '</span><small>' + total + '</small></a>';
        }).join("");

        return '<div class="cat-grupo" data-cat="' + cat + '">' +
            '<div class="cat-fila">' +
                '<a href="productos.html?marca=' + encodeURIComponent(cat) + '" class="cat-link"><span>' + cat + '</span></a>' +
                '<button type="button" class="cat-toggle" aria-expanded="false" aria-label="Ver marcas en ' + cat + '"><span class="cat-flecha" aria-hidden="true">›</span></button>' +
            '</div>' +
            '<div class="subcat-lista" hidden>' + subLinks + '</div>' +
        '</div>';
    }).join("");

    menu.innerHTML =
        '<a href="productos.html"><span>Todos los productos</span><span class="cat-flecha" aria-hidden="true">›</span></a>' +
        gruposHTML +
        '<a href="productos.html?marca=Ofertas"><span>Ofertas Flash</span><span class="cat-flecha" aria-hidden="true">›</span></a>';

    if (!menu.dataset.listo) {
        menu.dataset.listo = "1";
        menu.addEventListener("click", function (e) {
            var btn = e.target.closest(".cat-toggle");
            if (!btn) return;
            var grupo = btn.closest(".cat-grupo");
            var lista = grupo ? grupo.querySelector(".subcat-lista") : null;
            if (!lista) return;

            var abrir = lista.hidden;
            menu.querySelectorAll(".cat-grupo").forEach(function (g) {
                var sub = g.querySelector(".subcat-lista");
                var tgl = g.querySelector(".cat-toggle");
                if (sub) sub.hidden = true;
                if (tgl) tgl.setAttribute("aria-expanded", "false");
                g.classList.remove("abierto");
            });

            if (abrir) {
                lista.hidden = false;
                btn.setAttribute("aria-expanded", "true");
                grupo.classList.add("abierto");
            }
        });
    }
}

function paginaInicio() {
    iniciarCarruselBanner();
    refrescarVistasCatalogo();
}

// ==========================================
// PÁGINA: PRODUCTOS (buscador + filtros por categoría y subcategoría/marca)
// ==========================================
var filtroMarca = "Todas";
var filtroSubcategoria = "Todas";

function actualizarUrlCatalogo() {
    if (!window.history || !window.history.replaceState) return;
    try {
        var params = new URLSearchParams();
        if (filtroMarca !== "Todas") params.set("marca", filtroMarca);
        if (filtroSubcategoria !== "Todas") params.set("sub", filtroSubcategoria);
        var q = $("buscador") ? $("buscador").value.trim() : "";
        if (q) params.set("q", q);
        var qs = params.toString();
        window.history.replaceState(null, "", "productos.html" + (qs ? "?" + qs : ""));
    } catch (e) {}
}

function renderizarFiltrosProductos() {
    var cont = $("filtros");
    if (!cont) return;

    var abiertosPrevios = {};
    cont.querySelectorAll(".cat-grupo.abierto").forEach(function (g) {
        abiertosPrevios[g.dataset.cat] = true;
    });

    var gruposHTML = MARCAS.map(function (cat) {
        var subs = SUBCATEGORIAS_POR_CATEGORIA[cat] || [];
        var abierto = abiertosPrevios[cat] || filtroMarca === cat;
        var subItems =
            '<button type="button" class="subfiltro ' + (filtroMarca === cat && filtroSubcategoria === "Todas" ? "activo" : "") + '" data-cat="' + cat + '" data-sub="Todas">' +
                '<span>Todas en ' + cat + '</span>' +
            '</button>' +
            subs.map(function (s) {
                var total = contarProductosSubcategoria(cat, s.clave);
                var activo = filtroMarca === cat && filtroSubcategoria === s.clave;
                return '<button type="button" class="subfiltro ' + (activo ? "activo" : "") + '" data-cat="' + cat + '" data-sub="' + s.clave + '">' +
                    '<span>' + s.etiqueta + '</span><small>' + total + '</small>' +
                '</button>';
            }).join("");

        return '<div class="cat-grupo ' + (abierto ? "abierto" : "") + '" data-cat="' + cat + '">' +
            '<div class="cat-fila">' +
                '<button type="button" class="filtro" data-marca="' + cat + '"><span>' + cat + '</span></button>' +
                '<button type="button" class="cat-toggle" aria-expanded="' + (abierto ? "true" : "false") + '" aria-label="Expandir marcas de ' + cat + '"><span class="cat-flecha" aria-hidden="true">›</span></button>' +
            '</div>' +
            '<div class="subcat-lista"' + (abierto ? "" : " hidden") + '>' + subItems + '</div>' +
        '</div>';
    }).join("");

    cont.innerHTML =
        '<button type="button" class="filtro" data-marca="Todas"><span>Todos los productos</span><span class="cat-flecha" aria-hidden="true">›</span></button>' +
        gruposHTML +
        '<button type="button" class="filtro" data-marca="Ofertas"><span>Ofertas Flash</span><span class="cat-flecha" aria-hidden="true">›</span></button>';
}

function renderizarSubfiltrosChips() {
    var caja = $("subfiltrosChips");
    if (!caja) return;

    var opciones = [];
    var titulo = "Marcas:";
    if (SUBCATEGORIAS_POR_CATEGORIA[filtroMarca]) {
        titulo = "Subcategorías en " + filtroMarca + ":";
        opciones = SUBCATEGORIAS_POR_CATEGORIA[filtroMarca].map(function (s) {
            return { clave: s.clave, etiqueta: s.etiqueta, total: contarProductosSubcategoria(filtroMarca, s.clave) };
        });
    } else {
        titulo = filtroMarca === "Ofertas" ? "Marcas en oferta:" : "Marcas disponibles:";
        opciones = MARCAS_GLOBALES.map(function (m) {
            return { clave: m, etiqueta: m, total: contarProductosSubcategoria(filtroMarca, m) };
        }).filter(function (item) { return item.total > 0; });
    }

    var totalScope = PRODUCTOS.filter(function (p) {
        return filtroMarca === "Todas" || (filtroMarca === "Ofertas" ? p.oferta > 0 : p.marca === filtroMarca);
    }).length;

    caja.innerHTML =
        '<span class="subfiltros-etiqueta">' + titulo + '</span>' +
        '<button type="button" class="chip-subcat ' + (filtroSubcategoria === "Todas" ? "activo" : "") + '" data-chip-sub="Todas">Todas <small>(' + totalScope + ')</small></button>' +
        opciones.map(function (o) {
            return '<button type="button" class="chip-subcat ' + (filtroSubcategoria === o.clave ? "activo" : "") + '" data-chip-sub="' + o.clave + '">' +
                o.etiqueta + ' <small>(' + o.total + ')</small></button>';
        }).join("");
}

function paginaProductos() {
    var params = new URLSearchParams(window.location.search);
    var marcaParam = params.get("marca");
    var subParam = params.get("sub");
    if (MARCAS.indexOf(marcaParam) !== -1 || marcaParam === "Ofertas") filtroMarca = marcaParam;
    if (subParam) filtroSubcategoria = subParam;
    if (params.get("q")) {
        $("buscador").value = params.get("q");
        if ($("textoGlobal")) $("textoGlobal").value = params.get("q");
    }

    renderizarFiltrosProductos();

    $("filtros").addEventListener("click", function (e) {
        var tgl = e.target.closest(".cat-toggle");
        if (tgl) {
            var grupo = tgl.closest(".cat-grupo");
            var lista = grupo ? grupo.querySelector(".subcat-lista") : null;
            if (lista) {
                var abrir = lista.hidden;
                lista.hidden = !abrir;
                tgl.setAttribute("aria-expanded", abrir ? "true" : "false");
                grupo.classList.toggle("abierto", abrir);
            }
            return;
        }
        var btnSub = e.target.closest("[data-sub]");
        if (btnSub) {
            filtroMarca = btnSub.dataset.cat;
            filtroSubcategoria = btnSub.dataset.sub;
            renderizarFiltrosProductos();
            mostrarProductos();
            return;
        }
        var btn = e.target.closest("[data-marca]");
        if (btn) {
            filtroMarca = btn.dataset.marca;
            filtroSubcategoria = "Todas";
            renderizarFiltrosProductos();
            mostrarProductos();
        }
    });

    var cajaChips = $("subfiltrosChips");
    if (cajaChips) {
        cajaChips.addEventListener("click", function (e) {
            var chip = e.target.closest("[data-chip-sub]");
            if (!chip) return;
            filtroSubcategoria = chip.dataset.chipSub;
            renderizarFiltrosProductos();
            mostrarProductos();
        });
    }

    $("buscador").addEventListener("input", mostrarProductos);
    $("orden").addEventListener("change", mostrarProductos);
    mostrarProductos();
}

function mostrarProductos() {
    var texto = $("buscador").value.trim().toLowerCase();
    var orden = $("orden").value;

    var lista = PRODUCTOS.filter(function (p) {
        var coincideMarca = filtroMarca === "Todas" ||
            (filtroMarca === "Ofertas" ? p.oferta > 0 : p.marca === filtroMarca);
        var coincideSub = coincideSubcategoria(p, filtroSubcategoria);
        var subProd = obtenerSubcategoriaProducto(p);
        var coincideTexto = (p.nombre + " " + p.marca + " " + subProd + " " + p.detalle + " " + p.descripcion).toLowerCase().indexOf(texto) !== -1;
        return coincideMarca && coincideSub && coincideTexto;
    });

    if (orden === "menor") lista.sort(function (a, b) { return precioFinal(a) - precioFinal(b); });
    if (orden === "mayor") lista.sort(function (a, b) { return precioFinal(b) - precioFinal(a); });
    if (orden === "nombre") lista.sort(function (a, b) { return a.nombre.localeCompare(b.nombre); });

    document.querySelectorAll(".filtro").forEach(function (b) {
        b.classList.toggle("activo", b.dataset.marca === filtroMarca);
    });

    renderizarSubfiltrosChips();
    actualizarUrlCatalogo();

    var rutaFiltro = filtroMarca === "Todas" ? "" : " en " + (filtroMarca === "Ofertas" ? "Ofertas Flash" : filtroMarca);
    if (filtroSubcategoria !== "Todas") rutaFiltro += " › " + filtroSubcategoria;

    $("resultados").textContent = lista.length + (lista.length === 1 ? " producto" : " productos") + rutaFiltro + " disponible(s) en " + obtenerSucursal();
    $("listaProductos").innerHTML = lista.length
        ? lista.map(tarjetaProducto).join("")
        : '<p class="vacio">No encontramos productos con esa búsqueda o subcategoría. Prueba con otra marca o categoría.</p>';
}

// ==========================================
// PÁGINA: CARRITO
// ==========================================
function mostrarCarrito() {
    var carrito = leerCarrito();
    var lista = $("carritoLista");
    var resumen = $("carritoResumen");

    if (!carrito.length) {
        lista.innerHTML = '<p class="vacio">Tu carrito está vacío en este momento.</p>';
        resumen.innerHTML = '<a class="boton azul" href="productos.html">Explorar catálogo</a>';
        return;
    }

    lista.innerHTML = carrito.map(function (i) {
        var p = buscarProducto(i.id);
        var unit = precioFinal(p);
        return '<div class="item">' +
            '<img src="' + p.imagen + '" alt="' + p.nombre + '">' +
            '<div class="datos"><strong>' + p.nombre + '</strong><br>' +
            '<small style="color:var(--azul-vivo);font-weight:700;">' + p.marca + ' · ' + p.detalle + '</small><br>' +
            '<small>' + p.descripcion + '</small><br>' +
            '<small><strong>' + dinero(unit) + ' c/u</strong></small></div>' +
            '<div class="cantidad">' +
            '<button onclick="cambiarCantidad(' + p.id + ', -1)" aria-label="Quitar uno">−</button>' +
            '<span>' + i.cantidad + '</span>' +
            '<button onclick="cambiarCantidad(' + p.id + ', 1)" aria-label="Agregar uno">+</button></div>' +
            '<div class="subtotal">' + dinero(unit * i.cantidad) + '</div>' +
            '<button class="quitar" onclick="eliminarDelCarrito(' + p.id + ')">Eliminar</button></div>';
    }).join("");

    var subtotal = calcularSubtotal();
    var impuesto = subtotal * ITBMS;
    resumen.innerHTML =
        '<div class="linea"><span>Subtotal</span><span>' + dinero(subtotal) + '</span></div>' +
        '<div class="linea"><span>ITBMS (7%)</span><span>' + dinero(impuesto) + '</span></div>' +
        '<div class="linea total"><span>Total</span><span>' + dinero(subtotal + impuesto) + '</span></div>' +
        '<a class="boton azul" href="contacto.html">Ir al Formulario de Compra y Facturación</a>' +
        '<button class="boton sec" onclick="vaciarCarrito()">Vaciar carrito</button>';
}

// ==========================================
// PÁGINA: FORMULARIO DE COMPRA Y GENERACIÓN DE FACTURA COMERCIAL
// ==========================================
function totalesPedido() {
    var subtotal = calcularSubtotal();
    var envio = $("entrega") && $("entrega").value === "domicilio" ? ENVIO_DOMICILIO : 0;
    var impuesto = subtotal * ITBMS;
    return { subtotal: subtotal, impuesto: impuesto, envio: envio, total: subtotal + impuesto + envio };
}

function cambiarCantidadDesdeFormulario(id, cambio) {
    var carrito = leerCarrito();
    var item = carrito.find(function (i) { return i.id === id; });
    if (!item) return;
    item.cantidad += cambio;
    if (item.cantidad <= 0) carrito = carrito.filter(function (i) { return i.id !== id; });
    guardarCarrito(carrito);
    mostrarResumenPedido();
}

function mostrarResumenPedido() {
    var carrito = leerCarrito();
    var caja = $("resumenPedido");
    if (!caja) return;
    if (!carrito.length) {
        caja.innerHTML = '<p class="vacio">Aún no hay equipos en la lista. Selecciona un celular en el punto 1 del Formulario de Compra y pulsa "+ Añadir al pedido".</p>';
        return;
    }
    var t = totalesPedido();
    caja.innerHTML = carrito.map(function (i) {
        var p = buscarProducto(i.id);
        return '<div class="mini">' +
            '<div class="mini-prod"><img src="' + p.imagen + '" alt="' + p.nombre + '">' +
                '<div><strong>' + p.nombre + '</strong><br><small style="color:var(--gris);">' + dinero(precioFinal(p)) + ' c/u</small></div>' +
            '</div>' +
            '<div style="display:flex;align-items:center;gap:8px;">' +
                '<div class="cajon-controles">' +
                    '<button type="button" onclick="cambiarCantidadDesdeFormulario(' + p.id + ', -1)">−</button>' +
                    '<span>' + i.cantidad + '</span>' +
                    '<button type="button" onclick="cambiarCantidadDesdeFormulario(' + p.id + ', 1)">+</button>' +
                '</div>' +
                '<strong>' + dinero(precioFinal(p) * i.cantidad) + '</strong>' +
            '</div>' +
        '</div>';
    }).join("") +
        '<div class="linea" style="margin-top:8px;"><span>Subtotal</span><span>' + dinero(t.subtotal) + '</span></div>' +
        '<div class="linea"><span>ITBMS (7%)</span><span>' + dinero(t.impuesto) + '</span></div>' +
        '<div class="linea"><span>Envío</span><span>' + dinero(t.envio) + '</span></div>' +
        '<div class="linea total"><span>Total a facturar</span><span>' + dinero(t.total) + '</span></div>';
}

function configurarFormulario() {
    var selProd = $("selectorProductoForm");
    if (selProd) {
        selProd.innerHTML = MARCAS.map(function (m) {
            var opciones = PRODUCTOS.filter(function (p) { return p.marca === m; }).map(function (p) {
                return '<option value="' + p.id + '">' + p.nombre + ' (' + p.detalle + ') — ' + dinero(precioFinal(p)) + '</option>';
            }).join("");
            return '<optgroup label="' + m + '">' + opciones + '</optgroup>';
        }).join("");
    }

    var btnAddForm = $("btnAgregarDesdeForm");
    if (btnAddForm && selProd) {
        btnAddForm.addEventListener("click", function () {
            var idElegido = parseInt(selProd.value, 10);
            var cantElegida = Math.max(1, parseInt($("cantidadProductoForm").value, 10) || 1);
            var carrito = leerCarrito();
            var item = carrito.find(function (i) { return i.id === idElegido; });
            if (item) item.cantidad += cantElegida;
            else carrito.push({ id: idElegido, cantidad: cantElegida });
            guardarCarrito(carrito);
            mostrarResumenPedido();
            var p = buscarProducto(idElegido);
            if (p) mostrarAvisoInteractivo(p);
        });
    }

    var selProv = $("provinciaEntrega");
    if (selProv) {
        var sucActiva = obtenerSucursal();
        selProv.value = sucActiva === "David, Chiriquí" ? "Chiriquí" : sucActiva;
    }

    function actualizarPanelRetiroSucursal() {
        var panel = $("panelRetiroSucursal");
        var texto = $("textoRetiroSucursal");
        if (!panel || !texto) return;
        var esRetiro = $("entrega") && $("entrega").value === "retiro";
        panel.hidden = !esRetiro;
        if (esRetiro) {
            var prov = (selProv && selProv.value) ? selProv.value : obtenerSucursal();
            var info = obtenerInfoSucursal(prov);
            var mapas = obtenerUrlsGoogleMaps(info.mapaQuery);
            texto.innerHTML =
                '<strong>Punto universitario asignado:</strong> ' + info.universidad +
                '<br><span>Dirección: ' + info.direccion + '</span>' +
                '<br><small>Horario: ' + info.horario + '</small>' +
                '<div class="retiro-mapa-wrap">' +
                    '<iframe title="Ubicación en Google Maps de ' + info.universidad + '" src="' + mapas.embed + '" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>' +
                '</div>' +
                '<a class="sucursal-btn-mapa" style="margin-top:10px;" href="' + mapas.enlace + '" target="_blank" rel="noopener noreferrer">' +
                    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-6-5.3-6-10a6 6 0 1 1 12 0c0 4.7-6 10-6 10z"/><circle cx="12" cy="11" r="2.2"/></svg>' +
                    'Abrir ubicación en Google Maps' +
                '</a>';
        }
    }

    mostrarResumenPedido();

    $("entrega").addEventListener("change", function () {
        $("campoDireccion").hidden = this.value !== "domicilio";
        actualizarPanelRetiroSucursal();
        mostrarResumenPedido();
    });
    if (selProv) {
        selProv.addEventListener("change", actualizarPanelRetiroSucursal);
    }

    $("pago").addEventListener("change", function () {
        var val = this.value;
        var pTarjeta = $("panelPagoTarjeta");
        var pRef = $("panelPagoRef");
        if (pTarjeta) pTarjeta.hidden = val.indexOf("Tarjeta") === -1;
        if (pRef) pRef.hidden = (val.indexOf("Yappy") === -1 && val.indexOf("ACH") === -1);
    });

    $("formCompra").addEventListener("submit", function (e) {
        e.preventDefault();
        var error = $("error");
        error.textContent = "";

        // Si el carrito está vacío pero hay un celular seleccionado en el formulario, lo agregamos automáticamente
        if (!leerCarrito().length && selProd && selProd.value) {
            var idAuto = parseInt(selProd.value, 10);
            var cantAuto = Math.max(1, parseInt($("cantidadProductoForm").value, 10) || 1);
            guardarCarrito([{ id: idAuto, cantidad: cantAuto }]);
            mostrarResumenPedido();
        }

        if (!leerCarrito().length) { error.textContent = "Selecciona al menos un celular para realizar la compra."; return; }
        if ($("nombre").value.trim().length < 3) { error.textContent = "Escribe tu nombre completo o razón social para la factura."; return; }
        if ($("documento").value.trim().length < 3) { error.textContent = "Escribe tu número de cédula o RUC."; return; }
        if (!/^\S+@\S+\.\S+$/.test($("correo").value.trim())) { error.textContent = "Escribe un correo válido, por ejemplo nombre@correo.com."; return; }
        if ($("telefono").value.replace(/\D/g, "").length < 7) { error.textContent = "Escribe un teléfono de al menos 7 dígitos."; return; }
        if (!$("entrega").value) { error.textContent = "Selecciona un método de entrega."; return; }
        if ($("entrega").value === "domicilio" && $("direccion").value.trim().length < 5) { error.textContent = "Escribe la dirección exacta de entrega."; return; }
        if (!$("pago").value) { error.textContent = "Selecciona un método de pago."; return; }
        if ($("pago").value.indexOf("Tarjeta") !== -1 && $("tarjetaNumero") && $("tarjetaNumero").value.replace(/\D/g, "").length < 12) {
            error.textContent = "Ingresa un número de tarjeta válido para procesar el pago.";
            return;
        }

        confirmarPedido();
    });
}

function confirmarPedido() {
    var carrito = leerCarrito();
    var t = totalesPedido();
    var numeroFactura = "FAC-2026-" + Math.floor(100000 + Math.random() * 900000);
    ultimoNumeroFactura = numeroFactura;

    var ahora = new Date();
    var fechaTexto = ahora.toLocaleDateString("es-PA", { day: "2-digit", month: "2-digit", year: "numeric" }) +
        " • " + ahora.toLocaleTimeString("es-PA", { hour: "2-digit", minute: "2-digit" });

    var clienteNombre = $("nombre").value.trim();
    var clienteDoc = ($("documento") && $("documento").value.trim()) ? $("documento").value.trim() : "Consumidor Final";
    var clienteCorreo = $("correo").value.trim();
    var clienteTel = $("telefono").value.trim();
    var provinciaSel = ($("provinciaEntrega") && $("provinciaEntrega").value) ? $("provinciaEntrega").value : obtenerSucursal();
    var infoSuc = obtenerInfoSucursal(provinciaSel);
    var esDomicilio = $("entrega").value === "domicilio";
    var modalidadEntrega = esDomicilio ? "Entrega a domicilio (" + provinciaSel + ")" : "Retiro en sede universitaria Unicel (" + provinciaSel + ")";
    var direccionEntrega = esDomicilio ? $("direccion").value.trim() + " (" + provinciaSel + ")" : infoSuc.universidad + " — " + infoSuc.direccion;
    var metodoPago = $("pago").value;
    if ($("referenciaPago") && $("referenciaPago").value.trim()) {
        metodoPago += " (Ref: " + $("referenciaPago").value.trim() + ")";
    }
    var notasTexto = ($("notasPedido") && $("notasPedido").value.trim()) ? $("notasPedido").value.trim() : "";

    var ahorroTotal = 0;
    var filasTabla = carrito.map(function (i, idx) {
        var p = buscarProducto(i.id);
        var unitFinal = precioFinal(p);
        var descuentoUnit = p.precio - unitFinal;
        ahorroTotal += descuentoUnit * i.cantidad;
        var subtotalLinea = unitFinal * i.cantidad;

        return '<tr>' +
            '<td class="col-cen"><strong>' + i.cantidad + '</strong></td>' +
            '<td>' +
                '<div class="factura-prod-celda">' +
                    '<img src="' + p.imagen + '" alt="' + p.nombre + '">' +
                    '<div>' +
                        '<strong>' + p.marca + ' ' + p.nombre + '</strong>' +
                        '<small>' + p.detalle + '</small>' +
                        '<small>' + p.descripcion + '</small>' +
                    '</div>' +
                '</div>' +
            '</td>' +
            '<td class="col-der">' + dinero(p.precio) + '</td>' +
            '<td class="col-der">' + (p.oferta ? '<span style="color:var(--rojo);font-weight:700;">-' + p.oferta + '%</span>' : 'B/. 0.00') + '</td>' +
            '<td class="col-der">' + dinero(unitFinal) + '</td>' +
            '<td class="col-der"><strong>' + dinero(subtotalLinea) + '</strong></td>' +
        '</tr>';
    }).join("");

    var seccion = $("seccionCompra");
    if (seccion) seccion.classList.add("modo-factura");
    var panelLateral = $("panelResumenLateral");
    if (panelLateral) panelLateral.style.display = "none";

    var htmlFactura =
        '<div class="factura-box" id="facturaGenerada">' +
            '<div class="factura-encabezado">' +
                '<div class="factura-empresa">' +
                    '<img src="imagenes/logo.png" alt="Logo Unicel">' +
                    '<div>' +
                        '<h2>UNI<span>CEL</span></h2>' +
                        '<p><strong>Smartphones, Celulares 5G y Tecnología Móvil</strong></p>' +
                        '<p>Administrado por Larish Septimo • Sucursal ' + obtenerSucursal() + '</p>' +
                        '<p>Tel / WhatsApp: +507 6283-9352 • larish@unicel.com.pa</p>' +
                    '</div>' +
                '</div>' +
                '<div class="factura-meta">' +
                    '<span class="factura-badge">FACTURA EMITIDA Y PAGADA</span>' +
                    '<h3>FACTURA N.° ' + numeroFactura + '</h3>' +
                    '<p><strong>Fecha de emisión:</strong> ' + fechaTexto + '</p>' +
                    '<p><strong>Moneda:</strong> Balboas (B/.)</p>' +
                '</div>' +
            '</div>' +

            '<div class="factura-datos-grid">' +
                '<div>' +
                    '<h4>Facturado a (Cliente)</h4>' +
                    '<p><strong>' + clienteNombre + '</strong></p>' +
                    '<p>Cédula / RUC: ' + clienteDoc + '</p>' +
                    '<p>Tel: ' + clienteTel + '</p>' +
                    '<p>Correo: ' + clienteCorreo + '</p>' +
                '</div>' +
                '<div>' +
                    '<h4>Detalles de Entrega y Pago</h4>' +
                    '<p><strong>Modalidad:</strong> ' + modalidadEntrega + '</p>' +
                    '<p><strong>Destino:</strong> ' + direccionEntrega + '</p>' +
                    '<p><strong>Método de pago:</strong> ' + metodoPago + '</p>' +
                    '<p><strong>Garantía:</strong> 12 meses oficial con Unicel</p>' +
                    (notasTexto ? '<p><strong>Notas:</strong> ' + notasTexto + '</p>' : '') +
                '</div>' +
            '</div>' +

            '<div class="tabla-factura-wrap">' +
                '<table class="tabla-factura">' +
                    '<thead>' +
                        '<tr>' +
                            '<th class="col-cen">Cant.</th>' +
                            '<th>Equipo y Descripción</th>' +
                            '<th class="col-der">Precio Unit.</th>' +
                            '<th class="col-der">Desc.</th>' +
                            '<th class="col-der">Precio Final</th>' +
                            '<th class="col-der">Subtotal</th>' +
                        '</tr>' +
                    '</thead>' +
                    '<tbody>' + filasTabla + '</tbody>' +
                '</table>' +
            '</div>' +

            '<div class="factura-resumen-inferior">' +
                '<div class="factura-notas">' +
                    '<strong style="color:var(--tinta);display:block;margin-bottom:4px;">Condiciones de garantía y respaldo Unicel</strong>' +
                    'Presenta este comprobante N.° <strong>' + numeroFactura + '</strong> para hacer efectiva tu garantía de 1 año en equipos nuevos desbloqueados. Para soporte comunícate con <strong>Larish Septimo</strong> al <strong>+507 6283-9352</strong>.' +
                '</div>' +
                '<div class="factura-totales">' +
                    (ahorroTotal > 0 ? '<div class="linea" style="color:var(--verde);font-weight:700;"><span>Ahorro en ofertas</span><span>- ' + dinero(ahorroTotal) + '</span></div>' : '') +
                    '<div class="linea"><span>Subtotal neto</span><span>' + dinero(t.subtotal) + '</span></div>' +
                    '<div class="linea"><span>ITBMS (7%)</span><span>' + dinero(t.impuesto) + '</span></div>' +
                    '<div class="linea"><span>Envío</span><span>' + dinero(t.envio) + '</span></div>' +
                    '<div class="linea total"><span>TOTAL FACTURADO</span><span>' + dinero(t.total) + '</span></div>' +
                '</div>' +
            '</div>' +

            '<div class="factura-acciones">' +
                '<button type="button" class="boton azul" onclick="window.print()">Imprimir / Guardar Factura en PDF</button>' +
                '<button type="button" class="boton sec" onclick="descargarFacturaHTML()">Descargar Factura (.html)</button>' +
                '<a class="boton sec" href="productos.html">Seguir comprando</a>' +
                '<a class="boton sec" href="index.html">Volver al inicio</a>' +
            '</div>' +
        '</div>';

    $("zonaFormulario").innerHTML = htmlFactura;
    ultimaFacturaHTML = htmlFactura;
    guardarCarrito([]);
    window.scrollTo({ top: 0, behavior: "smooth" });
}

function descargarFacturaHTML() {
    if (!ultimaFacturaHTML) return;
    var docCompleto = '<!DOCTYPE html><html lang="es"><head><meta charset="UTF-8"><title>Factura ' + ultimoNumeroFactura + ' - Unicel</title>' +
        '<style>body{font-family:system-ui,Segoe UI,Arial,sans-serif;background:#f8fafc;color:#0f172a;padding:24px;}' +
        '.factura-box{max-width:860px;margin:0 auto;background:#fff;border:1px solid #cbd5e1;border-top:6px solid #23713b;border-radius:14px;padding:28px;}' +
        '.factura-encabezado{display:flex;justify-content:space-between;border-bottom:2px solid #e2e8f0;padding-bottom:16px;flex-wrap:wrap;gap:16px;}' +
        '.factura-empresa img{display:none;} .factura-acciones{display:none;}' +
        '.factura-datos-grid{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin:18px 0;background:#f1f5f9;padding:14px;border-radius:10px;}' +
        'table{width:100%;border-collapse:collapse;margin:16px 0;} th,td{padding:10px;border-bottom:1px solid #e2e8f0;text-align:left;}' +
        '.col-der{text-align:right;} .col-cen{text-align:center;} .factura-prod-celda img{display:none;}' +
        '.factura-prod-celda small{display:block;color:#64748b;font-size:12px;}' +
        '.factura-resumen-inferior{display:flex;justify-content:space-between;gap:20px;margin-top:16px;flex-wrap:wrap;}' +
        '.factura-totales{min-width:260px;background:#f1f5f9;padding:14px;border-radius:10px;}' +
        '.linea{display:flex;justify-content:space-between;padding:5px 0;} .linea.total{border-top:2px solid #cbd5e1;font-weight:900;font-size:18px;margin-top:6px;padding-top:8px;}' +
        '</style></head><body>' + ultimaFacturaHTML + '</body></html>';

    var blob = new Blob([docCompleto], { type: "text/html;charset=utf-8" });
    var url = URL.createObjectURL(blob);
    var enlace = document.createElement("a");
    enlace.href = url;
    enlace.download = ultimoNumeroFactura + "-Unicel.html";
    document.body.appendChild(enlace);
    enlace.click();
    document.body.removeChild(enlace);
    URL.revokeObjectURL(url);
}

// ==========================================
// CABECERA GLOBAL: SUCURSAL, TEMA Y BUSCADOR
// ==========================================
function inicializarCabeceraGlobal() {
    var barraDer = document.querySelector(".barra-der");
    if (barraDer && !$("btnAdminModo")) {
        var btnAdmin = document.createElement("button");
        btnAdmin.type = "button";
        btnAdmin.id = "btnAdminModo";
        btnAdmin.className = "btn-admin-top";
        btnAdmin.setAttribute("aria-label", "Abrir opciones de administrador");
        btnAdmin.textContent = "Admin";
        btnAdmin.addEventListener("click", abrirModalAdmin);
        var btnTemaRef = $("btnTema");
        if (btnTemaRef && btnTemaRef.parentNode === barraDer) {
            barraDer.insertBefore(btnAdmin, btnTemaRef);
        } else {
            barraDer.appendChild(btnAdmin);
        }
    }
    actualizarUIAdmin();

    var btnTema = $("btnTema");
    if (localStorage.getItem(CLAVE_TEMA) === "oscuro") {
        document.body.classList.add("oscuro");
        if (btnTema) btnTema.textContent = "Claro";
    }
    if (btnTema) {
        btnTema.addEventListener("click", function () {
            var esOscuro = document.body.classList.toggle("oscuro");
            localStorage.setItem(CLAVE_TEMA, esOscuro ? "oscuro" : "claro");
            btnTema.textContent = esOscuro ? "Claro" : "Oscuro";
        });
    }

    var selSucursal = $("selectorSucursal");
    var topSucursal = $("textoSucursalTop");
    var sucursalActual = obtenerSucursal();
    if (selSucursal) {
        selSucursal.value = sucursalActual;
        selSucursal.addEventListener("change", function () {
            localStorage.setItem(CLAVE_SUCURSAL, this.value);
            if (topSucursal) topSucursal.textContent = this.value;
            renderizarCajonCarrito();
            if (document.body.dataset.pagina === "productos") mostrarProductos();
        });
    }
    if (topSucursal) topSucursal.textContent = sucursalActual;

    var formGlobal = $("buscadorGlobal");
    if (formGlobal) {
        formGlobal.addEventListener("submit", function (e) {
            e.preventDefault();
            var texto = $("textoGlobal").value.trim();
            if (document.body.dataset.pagina === "productos" && $("buscador")) {
                $("buscador").value = texto;
                mostrarProductos();
            } else {
                window.location.href = "productos.html" + (texto ? "?q=" + encodeURIComponent(texto) : "");
            }
        });
    }
}

// ==========================================
// INICIO: ejecuta lo que corresponde a cada página
// ==========================================
document.addEventListener("DOMContentLoaded", function () {
    inicializarCabeceraGlobal();
    inicializarComponentesFlotantes();
    actualizarContador();

    var pagina = document.body.dataset.pagina;
    if (pagina === "inicio") paginaInicio();
    if (pagina === "productos") paginaProductos();
    if (pagina === "carrito") mostrarCarrito();
    if (pagina === "contacto") configurarFormulario();
});
