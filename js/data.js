// Datos reales del catálogo BioSoyl (lista comerciante, $ UY, IVA incluido). El PVP sugerido es un EJEMPLO (+45 %).
const TC=41;
const DIVS=[
{id:'biosoyl',n:'BioSoyl',s:'Combustible ecológico',img:'p-hero.jpg',mon:'UYU',note:'Lista comerciante en pesos uruguayos, IVA incluido.'},
{id:'pesca',n:'Pesca y camping',s:'Zafra 2026/2027',img:'pesca/001.jpg',mon:'USD',note:'Lista en dólares, IVA incluido. Algunos precios son desde: cada medida o color tiene el suyo.'},
{id:'rumbo',n:'Rumbo',s:'Mates, termos, botellas y paraguas',img:'rumbo/QY5005.jpg',mon:'USD',note:'Precios en dólares por unidad. El precio es el mismo para todos los colores del modelo.'},
{id:'limpieza',n:'Limpieza y hogar',s:'YPE, Assolan, Perfex, Tixan',img:'perfex-producto-1.png',sinPrecio:true}];
const CATORD={biosoyl:['Latas','Bidones','Equipos','Accesorios'],pesca:['Reels','Cañas','Tanzas','Anzuelos','Herramientas y cuchillos','Boyas y plomadas','Cajas y conservadoras','Soportes y accesorios','Linternas y luz','Lentes','Camping y niños'],rumbo:['Mates y termos','Termos y yerberas','Bombillas y repuestos','Materas','Jarros y vasos','Botellas','Paraguas']};
const LIMP=[{n:'Tixan YPE',img:'tixan-producto-1-1.png',t:'Lavado y cuidado de la ropa'},{n:'Perfex',img:'perfex-producto-1.png',t:'Esponjas y limpieza multiuso'},{n:'Assolan',img:'assolan-producto-1-1.png',t:'Limpieza del hogar'}];
const P=[
{id:'lata350',cat:'Latas',n:'Lata chica',u:'350 g',precio:192.5,img:'p-lata350.jpg',d:'Lista para encender. Ideal para una salida corta o para llevar en la mochila.'},
{id:'lata500',cat:'Latas',n:'Lata mediana',u:'500 g',precio:215.6,img:'p-lata500.jpg',d:'El tamaño intermedio: más duración sin cargar peso de más.'},
{id:'lata750',cat:'Latas',n:'Lata grande',u:'750 g',precio:275.66,img:'p-lata750.jpg',d:'La de más autonomía para camping, calefacción o cocinar para varios.'},
{id:'bidon4',cat:'Bidones',n:'Bidón 4 kg',u:'balde con tapa y asa metálica',precio:897.82,img:'p-bidon.jpg',d:'Combustible a granel en balde plástico con tapa y asa metálica.'},
{id:'bidon10',cat:'Bidones',n:'Bidón 10 kg',u:'balde con tapa y asa metálica',precio:2310,img:'p-bidon.jpg',d:'Combustible a granel en balde plástico con tapa y asa metálica.',ref:1},
{id:'bidon18',cat:'Bidones',n:'Bidón 18 kg',u:'balde con tapa y asa metálica',precio:3850,img:'p-bidon.jpg',d:'Combustible a granel en balde plástico con tapa y asa metálica.',ref:1},
{id:'estufa',cat:'Equipos',n:'Estufa',u:'para interior, con quemadores de lata',precio:6006,img:'p-estufa.jpg',d:'Estufa para interior que funciona con quemadores de lata BioSoyl.'},
{id:'asador',cat:'Equipos',n:'Asador',u:'ahumador de exterior con puerta de carga',precio:5082,img:'p-asador.jpg',d:'Ahumador de exterior con puerta de carga, para usar con BioSoyl.'},
{id:'fogon2020',cat:'Accesorios',n:'Fogón de madera',u:'medida 20 × 20',precio:947.1,img:'p-fogon.jpg',d:'Base de madera para la lata. Convierte la lata en un fogón de jardín.'},
{id:'fogon2040',cat:'Accesorios',n:'Fogón de madera',u:'medida 20 × 40',precio:1224.3,img:'p-fogon.jpg',d:'Base de madera para la lata, en la medida larga.'},
{id:'cocina',cat:'Accesorios',n:'Cocina de camping',u:'soporte para cocinar sobre la lata',precio:1108.8,img:'p-cocina.jpg',d:'Soporte para cocinar y calentar sobre la lata.'}
];
P.forEach(p=>{p.div='biosoyl';p.mon='UYU'});
P.push(...EXTRA);
P.forEach(p=>{if(!p.marca)p.marca=p.div==='biosoyl'?'BioSoyl':p.div==='rumbo'?'Rumbo':''});
P.forEach(p=>{p.pvp=Math.round(p.precio*(p.mon==='USD'?TC:1)*1.45/10)*10});
const BRANDS=[
{n:'YPE',img:'marca_ype.png',t:'Limpieza del hogar',d:'La marca de limpieza más vendida de Brasil.'},
{n:'Assolan',img:'marca_assolan.png',t:'Limpieza del hogar',d:'Línea de la familia YPE.'},
{n:'Perfex',img:'marca_perfex.png',t:'Limpieza del hogar',d:'Línea de la familia YPE.'},
{n:'Tixan YPE',img:'marca_tixan.png',t:'Cuidado de la ropa',d:'Lavado y cuidado de la ropa.'},
{n:'KR',img:'marca_kr.png',t:'Limpieza',d:'Productos de limpieza.'},
{n:'Línea Bella',img:'marca_linea_bella.png',t:'Marca representada',d:''},
{n:'Mazzaferro',img:'marca_mazzaferro.png',t:'Marca representada',d:''},
{n:'Astória',img:'marca_astoria.png',t:'Marca representada',d:''},
{n:'Chef Gourmet',img:'marca_chef_gourmet-1.png',t:'Marca representada',d:''}
];
