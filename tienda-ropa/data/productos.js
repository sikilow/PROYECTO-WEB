// PAKAMODA - Catálogo general de productos

const productos = [

    // =====================================
    // MUJER
    // =====================================

    {
        id: 1,
        nombre: "Top básico rosa",
        categoria: "mujer",
        subcategoria: "blusas-tops",
        precio: 199,
        descripcion: "Top básico de color rosa.",
        imagen: "",
        tallas: ["XS", "S", "M", "L"],
        nuevo: true
    },
    {
        id: 2,
        nombre: "Pantalón de vestir",
        categoria: "mujer",
        subcategoria: "pantalones-jeans",
        precio: 449,
        descripcion: "Pantalón de vestir para mujer.",
        imagen: "",
        tallas: ["S", "M", "L", "XL"],
        nuevo: false
    },
    {
        id: 3,
        nombre: "Jeans Wide Leg",
        categoria: "mujer",
        subcategoria: "pantalones-jeans",
        precio: 549,
        descripcion: "Jeans de mezclilla de corte amplio.",
        imagen: "../assets/img/mujer/jeans-wide-leg.png",
        tallas: ["XS", "S", "M", "L"],
        nuevo: true
    },
    {
        id: 4,
        nombre: "Falda plisada",
        categoria: "mujer",
        subcategoria: "vestidos-faldas",
        precio: 379,
        descripcion: "Falda con diseño plisado.",
        imagen: "../assets/img/mujer/falda-plisada.png",
        tallas: ["S", "M", "L"],
        nuevo: false
    },
    {
        id: 10,
        nombre: "Camiseta blanca",
        categoria: "mujer",
        subcategoria: "blusas-tops",
        precio: 179,
        descripcion: "Camiseta básica de color blanco.",
        imagen: "",
        tallas: ["XS", "S", "M", "L", "XL"],
        nuevo: false
    },
    {
        id: 11,
        nombre: "Jeans rectos",
        categoria: "mujer",
        subcategoria: "pantalones-jeans",
        precio: 499,
        descripcion: "Jeans clásicos de corte recto.",
        imagen: "../assets/img/mujer/jeans-rectos.png",
        tallas: ["S", "M", "L"],
        nuevo: false
    },
    {
        id: 12,
        nombre: "Falda de mezclilla",
        categoria: "mujer",
        subcategoria: "vestidos-faldas",
        precio: 349,
        descripcion: "Falda casual de mezclilla.",
        imagen: "../assets/img/mujer/falda-mezclilla.png",
        tallas: ["XS", "S", "M", "L"],
        nuevo: true
    },

    // =====================================
    // ZAPATOS
    // =====================================

    {
        id: 101,
        nombre: "Zapatillas de tacón clásicas",
        categoria: "zapatos",
        subcategoria: "tacones",
        precio: 799,
        descripcion: "Zapatillas de diseño clásico.",
        imagen: "../assets/img/zapatos/zapatos1.jpg",
        tallas: ["23", "24", "25", "26"],
        nuevo: false
    },
    {
        id: 102,
        nombre: "Zapatillas de tacón medio",
        categoria: "zapatos",
        subcategoria: "tacones",
        precio: 699,
        descripcion: "Zapatillas con tacón de altura media.",
        imagen: "../assets/img/zapatos/zapato2.webp",
        tallas: ["23", "24", "25", "26"],
        nuevo: false
    },
    {
        id: 103,
        nombre: "Zapatillas negras tacón bloque",
        categoria: "zapatos",
        subcategoria: "tacones",
        precio: 849,
        descripcion: "Zapatillas negras con tacón de bloque.",
        imagen: "../assets/img/zapatos/zapato3.jpg",
        tallas: ["23", "24", "25", "26"],
        nuevo: false
    },
    {
        id: 104,
        nombre: "Zapatillas rosa tacón bloque",
        categoria: "zapatos",
        subcategoria: "tacones",
        precio: 829,
        descripcion: "Zapatillas rosas con tacón de bloque.",
        imagen: "../assets/img/zapatos/zapato4.avif",
        tallas: ["23", "24", "25", "26"],
        nuevo: false
    },
    {
        id: 105,
        nombre: "Sandalias de plataforma",
        categoria: "zapatos",
        subcategoria: "sandalias",
        precio: 659,
        descripcion: "Sandalias con plataforma.",
        imagen: "../assets/img/zapatos/zapato5.avif",
        tallas: ["23", "24", "25", "26"],
        nuevo: false
    },
    {
        id: 106,
        nombre: "Zapatos con pulsera y tacón",
        categoria: "zapatos",
        subcategoria: "tacones",
        precio: 749,
        descripcion: "Zapatos con pulsera ajustable.",
        imagen: "../assets/img/zapatos/zapato6.webp",
        tallas: ["23", "24", "25", "26"],
        nuevo: false
    },

    // =====================================
    // ACCESORIOS
    // =====================================

    {
        id: 201,
        nombre: "Bolso bucket",
        categoria: "accesorios",
        subcategoria: "bolsas",
        precio: 899,
        descripcion: "Bolso estilo bucket.",
        imagen: "",
        tallas: [],
        nuevo: false
    },
    {
        id: 202,
        nombre: "Collar con dije de corazón",
        categoria: "accesorios",
        subcategoria: "joyeria",
        precio: 199,
        descripcion: "Collar con dije en forma de corazón.",
        imagen: "",
        tallas: [],
        nuevo: false
    },
    {
        id: 203,
        nombre: "Lentes de sol cat-eye",
        categoria: "accesorios",
        subcategoria: "lentes",
        precio: 249,
        descripcion: "Lentes de sol estilo cat-eye.",
        imagen: "",
        tallas: [],
        nuevo: false
    },
    {
        id: 204,
        nombre: "Aretes de aro dorados",
        categoria: "accesorios",
        subcategoria: "joyeria",
        precio: 149,
        descripcion: "Aretes de aro de color dorado.",
        imagen: "",
        tallas: [],
        nuevo: false
    },
    {
        id: 205,
        nombre: "Bolso crossbody",
        categoria: "accesorios",
        subcategoria: "bolsas",
        precio: 549,
        descripcion: "Bolso de estilo cruzado.",
        imagen: "",
        tallas: [],
        nuevo: false
    }

];