// PAKAMODA - Catálogo general de productos
// Este archivo se reescribe desde el panel de administración

const productos = [
    {
        "id": 1,
        "nombre": "Top básico rosa",
        "categoria": "mujer",
        "subcategoria": "blusas-tops",
        "precio": 3000,
        "descripcion": "Top básico de color rosa, ideal para crear conjuntos casuales y modernos. Combínalo con jeans, faldas o pantalones de vestir.",
        "imagen": "../assets/img/mujer/top-rosa.png",
        "tallas": [
            "XS",
            "S",
            "M",
            "L"
        ],
        "nuevo": true
    },
    {
        "id": 10,
        "nombre": "Camiseta blanca",
        "categoria": "mujer",
        "subcategoria": "blusas-tops",
        "precio": 179,
        "descripcion": "Camiseta blanca de estilo clásico y versátil. Una prenda básica para complementar cualquier conjunto de uso diario.",
        "imagen": "../assets/img/mujer/camiseta-blanca.png",
        "tallas": [
            "XS",
            "S",
            "M",
            "L",
            "XL"
        ],
        "nuevo": false
    },
    {
        "id": 13,
        "nombre": "Blusa de satén",
        "categoria": "mujer",
        "subcategoria": "blusas-tops",
        "precio": 329,
        "descripcion": "Blusa de satén con acabado elegante y delicado, ideal para ocasiones especiales o conjuntos de estilo formal.",
        "imagen": "../assets/img/mujer/blusa-saten.png",
        "tallas": [
            "XS",
            "S",
            "M",
            "L"
        ],
        "nuevo": true
    },
    {
        "id": 2,
        "nombre": "Pantalón de vestir",
        "categoria": "mujer",
        "subcategoria": "pantalones-jeans",
        "precio": 449,
        "descripcion": "Pantalón de vestir de estilo elegante y moderno. Perfecto para crear conjuntos formales y casuales.",
        "imagen": "../assets/img/mujer/pantalon-vestir.png",
        "tallas": [
            "S",
            "M",
            "L",
            "XL"
        ],
        "nuevo": false
    },
    {
        "id": 3,
        "nombre": "Jeans Wide Leg",
        "categoria": "mujer",
        "subcategoria": "pantalones-jeans",
        "precio": 549,
        "descripcion": "Jeans de mezclilla de corte amplio que ofrecen un estilo moderno y relajado. Ideales para combinar con tops y blusas.",
        "imagen": "../assets/img/mujer/jeans-wide-leg.png",
        "tallas": [
            "XS",
            "S",
            "M",
            "L"
        ],
        "nuevo": true
    },
    {
        "id": 11,
        "nombre": "Jeans rectos",
        "categoria": "mujer",
        "subcategoria": "pantalones-jeans",
        "precio": 399,
        "descripcion": "Jeans clásicos de corte recto, versátiles y fáciles de combinar para diferentes ocasiones.",
        "imagen": "../assets/img/mujer/jeans-rectos.png",
        "tallas": [
            "S"
        ],
        "nuevo": false
    },
    {
        "id": 4,
        "nombre": "Falda plisada",
        "categoria": "mujer",
        "subcategoria": "vestidos-faldas",
        "precio": 379,
        "descripcion": "Falda con diseño plisado que aporta movimiento y elegancia. Ideal para conjuntos femeninos y modernos.",
        "imagen": "../assets/img/mujer/falda-plisada.png",
        "tallas": [
            "S",
            "M",
            "L"
        ],
        "nuevo": false
    },
    {
        "id": 12,
        "nombre": "Falda de mezclilla",
        "categoria": "mujer",
        "subcategoria": "vestidos-faldas",
        "precio": 349,
        "descripcion": "Falda casual de mezclilla con un estilo juvenil y versátil, perfecta para combinar con camisetas y tops.",
        "imagen": "../assets/img/mujer/falda-mezclilla.png",
        "tallas": [
            "XS",
            "S",
            "M",
            "L"
        ],
        "nuevo": true
    },
    {
        "id": 14,
        "nombre": "Vestido floral",
        "categoria": "mujer",
        "subcategoria": "vestidos-faldas",
        "precio": 499,
        "descripcion": "Vestido con estampado floral de estilo femenino y fresco, ideal para paseos, reuniones y ocasiones casuales.",
        "imagen": "../assets/img/mujer/vestido-floral.png",
        "tallas": [
            "XS",
            "S",
            "M",
            "L",
            "XL"
        ],
        "nuevo": true
    },
    {
        "id": 15,
        "nombre": "Top asimétrico negro",
        "categoria": "mujer",
        "subcategoria": "blusas-tops",
        "precio": 249,
        "descripcion": "Top negro de un solo hombro con diseño asimétrico y ajuste moderno. Ideal para crear conjuntos juveniles y elegantes.",
        "imagen": "../assets/img/mujer/top-asimetrico.png",
        "tallas": [
            "XS",
            "S",
            "M",
            "L"
        ],
        "nuevo": true
    },
    {
        "id": 16,
        "nombre": "Top corset de mezclilla",
        "categoria": "mujer",
        "subcategoria": "blusas-tops",
        "precio": 349,
        "descripcion": "Top de mezclilla azul claro estilo corset, con costuras decorativas y diseño ajustado. Perfecto para un look urbano y juvenil.",
        "imagen": "../assets/img/mujer/top-corset-mezclilla.png",
        "tallas": [
            "XS",
            "S",
            "M",
            "L"
        ],
        "nuevo": true
    },
    {
        "id": 17,
        "nombre": "Pantalón cargo",
        "categoria": "mujer",
        "subcategoria": "pantalones-jeans",
        "precio": 479,
        "descripcion": "Pantalón cargo verde olivo de corte amplio con bolsillos laterales. Ideal para conjuntos urbanos y relajados.",
        "imagen": "../assets/img/mujer/pantalon-cargo.png",
        "tallas": [
            "XS",
            "S",
            "M",
            "L",
            "XL"
        ],
        "nuevo": true
    },
    {
        "id": 18,
        "nombre": "Jeans flare negros",
        "categoria": "mujer",
        "subcategoria": "pantalones-jeans",
        "precio": 529,
        "descripcion": "Jeans negros de tiro alto y corte acampanado. Una prenda moderna y versátil para conjuntos casuales o elegantes.",
        "imagen": "../assets/img/mujer/jeans-flare-negros.png",
        "tallas": [
            "XS",
            "S",
            "M",
            "L",
            "XL"
        ],
        "nuevo": true
    },
    {
        "id": 19,
        "nombre": "Vestido corto negro",
        "categoria": "mujer",
        "subcategoria": "vestidos-faldas",
        "precio": 459,
        "descripcion": "Vestido corto negro con escote cuadrado y diseño ajustado. Ideal para fiestas, reuniones y salidas especiales.",
        "imagen": "../assets/img/mujer/vestido-negro.png",
        "tallas": [
            "XS",
            "S",
            "M",
            "L"
        ],
        "nuevo": true
    },
    {
        "id": 20,
        "nombre": "Falda satinada vino",
        "categoria": "mujer",
        "subcategoria": "vestidos-faldas",
        "precio": 399,
        "descripcion": "Falda midi de satén color vino con caída fluida y acabado brillante. Perfecta para crear conjuntos modernos y sofisticados.",
        "imagen": "../assets/img/mujer/falda-satinada-vino.png",
        "tallas": [
            "XS",
            "S",
            "M",
            "L"
        ],
        "nuevo": true
    },
    {
        "id": 21,
        "nombre": "Blusa blanca de botones",
        "categoria": "mujer",
        "subcategoria": "blusas-tops",
        "precio": 299,
        "descripcion": "Blusa blanca de botones, clásica y fresca. Funciona igual para la oficina que para un look casual.",
        "imagen": "../assets/img/mujer/blusa-blanca-de-botones.webp",
        "tallas": [
            "S",
            "M",
            "L",
            "XL"
        ],
        "nuevo": false
    },
    {
        "id": 22,
        "nombre": "Blusa con olanes",
        "categoria": "mujer",
        "subcategoria": "blusas-tops",
        "precio": 349,
        "descripcion": "Blusa con olanes de estilo romántico y femenino. Ideal para combinar con faldas o jeans.",
        "imagen": "../assets/img/mujer/blusa-con-olanes.jpg",
        "tallas": [
            "XS",
            "S",
            "M"
        ],
        "nuevo": false
    },
    {
        "id": 23,
        "nombre": "Short de mezclilla",
        "categoria": "mujer",
        "subcategoria": "pantalones-jeans",
        "precio": 299,
        "descripcion": "Short de mezclilla cómodo y juvenil, perfecto para días calurosos.",
        "imagen": "../assets/img/mujer/short-de-mezclilla.jpg",
        "tallas": [
            "XS",
            "S",
            "M"
        ],
        "nuevo": false
    },
    {
        "id": 24,
        "nombre": "Leggings deportivos",
        "categoria": "mujer",
        "subcategoria": "pantalones-jeans",
        "precio": 329,
        "descripcion": "Leggings deportivos elásticos y cómodos, ideales para hacer ejercicio o para un look deportivo.",
        "imagen": "../assets/img/mujer/leggings-deportivos.webp",
        "tallas": [
            "XS",
            "S",
            "M",
            "L"
        ],
        "nuevo": false
    },
    {
        "id": 25,
        "nombre": "Vestido midi negro",
        "categoria": "mujer",
        "subcategoria": "vestidos-faldas",
        "precio": 599,
        "descripcion": "Vestido midi negro de estilo elegante, fácil de combinar para cenas y eventos.",
        "imagen": "../assets/img/mujer/vestido-midi-negro.jpg",
        "tallas": [
            "S",
            "M",
            "L",
            "XL"
        ],
        "nuevo": false
    },
    {
        "id": 26,
        "nombre": "Vestido de lino",
        "categoria": "mujer",
        "subcategoria": "vestidos-faldas",
        "precio": 549,
        "descripcion": "Vestido de lino ligero y fresco, perfecto para paseos y días de verano.",
        "imagen": "../assets/img/mujer/vestido-de-lino.jpg",
        "tallas": [
            "XS",
            "S",
            "M"
        ],
        "nuevo": false
    },
    {
        "id": 27,
        "nombre": "Conjunto casual",
        "categoria": "mujer",
        "subcategoria": "chamarras-conjuntos",
        "precio": 649,
        "descripcion": "Conjunto casual de dos piezas, cómodo y listo para usar en el día a día.",
        "imagen": "../assets/img/mujer/conjunto-casual.jpg",
        "tallas": [
            "S",
            "M",
            "L",
            "XL"
        ],
        "nuevo": false
    },
    {
        "id": 28,
        "nombre": "Chamarra de mezclilla",
        "categoria": "mujer",
        "subcategoria": "chamarras-conjuntos",
        "precio": 699,
        "descripcion": "Chamarra de mezclilla clásica que nunca pasa de moda. Ideal para las tardes frescas.",
        "imagen": "../assets/img/mujer/chamarra-de-mezclilla.avif",
        "tallas": [
            "S",
            "M",
            "L"
        ],
        "nuevo": false
    },
    {
        "id": 29,
        "nombre": "Suéter tejido",
        "categoria": "mujer",
        "subcategoria": "chamarras-conjuntos",
        "precio": 399,
        "descripcion": "Suéter tejido suave y calientito para los días de frío.",
        "imagen": "../assets/img/mujer/sueter-tejido.avif",
        "tallas": [
            "S",
            "M",
            "L",
            "XL"
        ],
        "nuevo": false
    },
    {
        "id": 101,
        "nombre": "Zapatillas de tacón clásicas",
        "categoria": "zapatos",
        "subcategoria": "tacones",
        "precio": 799,
        "descripcion": "Zapatillas de diseño clásico.",
        "imagen": "../assets/img/zapatos/zapatos1.jpg",
        "tallas": [
            "23",
            "24",
            "25",
            "26"
        ],
        "nuevo": false
    },
    {
        "id": 102,
        "nombre": "Zapatillas de tacón medio",
        "categoria": "zapatos",
        "subcategoria": "tacones",
        "precio": 699,
        "descripcion": "Zapatillas con tacón de altura media.",
        "imagen": "../assets/img/zapatos/zapato2.webp",
        "tallas": [
            "23",
            "24",
            "25",
            "26"
        ],
        "nuevo": false
    },
    {
        "id": 103,
        "nombre": "Zapatillas negras tacón bloque",
        "categoria": "zapatos",
        "subcategoria": "tacones",
        "precio": 849,
        "descripcion": "Zapatillas negras con tacón de bloque.",
        "imagen": "../assets/img/zapatos/zapato3.jpg",
        "tallas": [
            "23",
            "24",
            "25",
            "26"
        ],
        "nuevo": false
    },
    {
        "id": 104,
        "nombre": "Zapatillas rosa tacón bloque",
        "categoria": "zapatos",
        "subcategoria": "tacones",
        "precio": 829,
        "descripcion": "Zapatillas rosas con tacón de bloque.",
        "imagen": "../assets/img/zapatos/zapato4.avif",
        "tallas": [
            "23",
            "24",
            "25",
            "26"
        ],
        "nuevo": false
    },
    {
        "id": 105,
        "nombre": "Sandalias de plataforma",
        "categoria": "zapatos",
        "subcategoria": "sandalias",
        "precio": 659,
        "descripcion": "Sandalias con plataforma.",
        "imagen": "../assets/img/zapatos/zapato5.avif",
        "tallas": [
            "23",
            "24",
            "25",
            "26"
        ],
        "nuevo": false
    },
    {
        "id": 106,
        "nombre": "Zapatos con pulsera y tacón",
        "categoria": "zapatos",
        "subcategoria": "tacones",
        "precio": 749,
        "descripcion": "Zapatos con pulsera ajustable.",
        "imagen": "../assets/img/zapatos/zapato6.webp",
        "tallas": [
            "23",
            "24",
            "25",
            "26"
        ],
        "nuevo": false
    },
    {
        "id": 201,
        "nombre": "Bolso bucket",
        "categoria": "accesorios",
        "subcategoria": "bolsas",
        "precio": 899,
        "descripcion": "Bolso estilo bucket.",
        "imagen": "../assets/img/accesorios/bucket.avif",
        "tallas": [],
        "nuevo": false
    },
    {
        "id": 202,
        "nombre": "Collar con dije de corazón",
        "categoria": "accesorios",
        "subcategoria": "joyeria",
        "precio": 199,
        "descripcion": "Collar con dije en forma de corazón.",
        "imagen": "../assets/img/accesorios/collar_corazoo.avif",
        "tallas": [],
        "nuevo": false
    },
    {
        "id": 203,
        "nombre": "Lentes de sol cat-eye",
        "categoria": "accesorios",
        "subcategoria": "lentes",
        "precio": 249,
        "descripcion": "Lentes de sol estilo cat-eye.",
        "imagen": "../assets/img/accesorios/lenteseye.avif",
        "tallas": [],
        "nuevo": false
    },
    {
        "id": 204,
        "nombre": "Aretes de aro dorados",
        "categoria": "accesorios",
        "subcategoria": "joyeria",
        "precio": 149,
        "descripcion": "Aretes de aro de color dorado.",
        "imagen": "../assets/img/accesorios/aretesdorados.jpg",
        "tallas": [],
        "nuevo": false
    },
    {
        "id": 205,
        "nombre": "Bolso crossbody",
        "categoria": "accesorios",
        "subcategoria": "bolsas",
        "precio": 549,
        "descripcion": "Bolso de estilo cruzado.",
        "imagen": "../assets/img/accesorios/bolsocrossbody.avif",
        "tallas": [],
        "nuevo": false
    },
    {
        "id": 206,
        "nombre": "Bolso gris",
        "categoria": "accesorios",
        "subcategoria": "bolsas",
        "precio": 399,
        "descripcion": "Bolso gris de diseño sencillo y elegante, fácil de combinar.",
        "imagen": "../assets/img/accesorios/bolso-gris.jpg",
        "tallas": [],
        "nuevo": false
    },
    {
        "id": 207,
        "nombre": "Top de verano blanco",
        "categoria": "mujer",
        "subcategoria": "blusas-tops",
        "precio": 8000,
        "descripcion": "top de color blanco para dama",
        "imagen": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSC_euSlHbjxyumqeHjZPK97qbhAzLTtOcXeKEj8VYQXw&s=10",
        "tallas": [
            "S"
        ],
        "nuevo": false
    }
];

const ultimoIdProducto = 207;

if (typeof module !== "undefined") module.exports = productos;
