/**
 * Mapeo de Sucursales - Víctor Hogar
 * Sistema de asignación de sucursal por localidad del cliente
 */

// ═══════════════════════════════════════════════════════════════
// SUCURSALES DE VÍCTOR HOGAR
// ═══════════════════════════════════════════════════════════════

const BRANCHES = [
    {
        id: 'grand_bourg_1',
        name: 'Grand Bourg - Seguí',
        address: 'Seguí 1493, Grand Bourg',
        locality: 'Grand Bourg'
    },
    {
        id: 'grand_bourg_2',
        name: 'Grand Bourg - Callao',
        address: 'Callao 1456, Grand Bourg',
        locality: 'Grand Bourg'
    },
    {
        id: 'lujan',
        name: 'Luján',
        address: 'San Martín 418, Luján',
        locality: 'Luján'
    },
    {
        id: 'maschwitz',
        name: 'Ingeniero Maschwitz',
        address: 'Av. Villanueva 1655, Ingeniero Maschwitz',
        locality: 'Ingeniero Maschwitz'
    },
    {
        id: 'pilar_1',
        name: 'Pilar - Rivadavia',
        address: 'Rivadavia 560, Pilar',
        locality: 'Pilar'
    },
    {
        id: 'pilar_2',
        name: 'Pilar - San Martín',
        address: 'San Martín 601, Pilar',
        locality: 'Pilar'
    },
    {
        id: 'polvorines',
        name: 'Los Polvorines',
        address: 'Perón 3433, Los Polvorines',
        locality: 'Los Polvorines'
    },
    {
        id: 'escobar',
        name: 'Escobar',
        address: 'Tapia de Cruz 383, Escobar',
        locality: 'Escobar'
    },
    {
        id: 'caseros',
        name: 'Caseros',
        address: 'Av. San Martín 2314, Caseros',
        locality: 'Caseros'
    },
    {
        id: 'morris',
        name: 'William Morris',
        address: 'Villegas 1999, W. Morris',
        locality: 'William Morris'
    },
    {
        id: 'virreyes_1',
        name: 'Virreyes - Avellaneda 1844',
        address: 'Avellaneda 1844, Virreyes',
        locality: 'Virreyes'
    },
    {
        id: 'virreyes_2',
        name: 'Virreyes - Avellaneda 1907',
        address: 'Avellaneda 1907, Virreyes',
        locality: 'Virreyes'
    },
    {
        id: 'ramos',
        name: 'Ramos Mejía',
        address: 'Bolívar 44, Ramos Mejía',
        locality: 'Ramos Mejía'
    }
];

// ═══════════════════════════════════════════════════════════════
// MAPEO DE LOCALIDADES A SUCURSALES
// Cada localidad se asigna a la sucursal principal más cercana
// ═══════════════════════════════════════════════════════════════

const LOCALITY_TO_BRANCH = {
    // Grand Bourg y alrededores → Grand Bourg
    'grand bourg': 'grand_bourg_1',
    'pablo nogues': 'grand_bourg_1',
    'pablo nogués': 'grand_bourg_1',
    'los polvorines': 'polvorines',
    'villa de mayo': 'grand_bourg_1',
    'tierras altas': 'grand_bourg_1',
    'tortuguitas': 'grand_bourg_1',
    'jose c paz': 'grand_bourg_1',
    'josé c paz': 'grand_bourg_1',
    'jose c. paz': 'grand_bourg_1',
    'josé c. paz': 'grand_bourg_1',
    'san miguel': 'grand_bourg_1',
    'bella vista': 'grand_bourg_1',
    'muñiz': 'grand_bourg_1',
    'muniz': 'grand_bourg_1',

    // Pilar y alrededores → Pilar
    'pilar': 'pilar_1',
    'del viso': 'pilar_1',
    'fatima': 'pilar_1',
    'fátima': 'pilar_1',
    'villa rosa': 'pilar_1',
    'manzanares': 'pilar_1',
    'zelaya': 'pilar_1',
    'la lonja': 'pilar_1',
    'presidente derqui': 'pilar_1',
    'derqui': 'pilar_1',

    // Escobar y alrededores → Escobar
    'escobar': 'escobar',
    'belen de escobar': 'escobar',
    'belén de escobar': 'escobar',
    'garin': 'escobar',
    'garín': 'escobar',
    'maquinista savio': 'escobar',
    'matheu': 'escobar',
    'loma verde': 'escobar',

    // Maschwitz y alrededores → Maschwitz
    'ingeniero maschwitz': 'maschwitz',
    'maschwitz': 'maschwitz',
    'ing maschwitz': 'maschwitz',
    'ing. maschwitz': 'maschwitz',
    'dique lujan': 'maschwitz',
    'dique luján': 'maschwitz',

    // Luján y alrededores → Luján
    'lujan': 'lujan',
    'luján': 'lujan',
    'open door': 'lujan',
    'olivera': 'lujan',
    'jauregui': 'lujan',
    'jáuregui': 'lujan',
    'cortines': 'lujan',
    'torres': 'lujan',
    'carlos keen': 'lujan',

    // Caseros y alrededores → Caseros
    'caseros': 'caseros',
    'santos lugares': 'caseros',
    'ciudadela': 'caseros',
    'el palomar': 'caseros',
    'haedo': 'caseros',
    'moron': 'caseros',
    'morón': 'caseros',
    'castelar': 'caseros',
    'el libertador': 'caseros',
    'martin coronado': 'caseros',
    'martín coronado': 'caseros',
    'ciudad jardin': 'caseros',
    'ciudad jardín': 'caseros',
    'villa bosch': 'caseros',
    'loma hermosa': 'caseros',
    'tres de febrero': 'caseros',

    // William Morris y alrededores → Morris
    'william morris': 'morris',
    'w morris': 'morris',
    'w. morris': 'morris',
    'hurlingham': 'morris',
    'villa tesei': 'morris',
    'ituzaingo': 'morris',
    'ituzaingó': 'morris',

    // Virreyes y alrededores → Virreyes
    'virreyes': 'virreyes_1',
    'florida': 'virreyes_1',
    'florida oeste': 'virreyes_1',
    'villa martelli': 'virreyes_1',
    'vicente lopez': 'virreyes_1',
    'vicente lópez': 'virreyes_1',
    'olivos': 'virreyes_1',
    'la lucila': 'virreyes_1',
    'florida este': 'virreyes_1',
    'munro': 'virreyes_1',
    'carapachay': 'virreyes_1',
    'villa adelina': 'virreyes_1',
    'boulogne': 'virreyes_1',
    'san isidro': 'virreyes_1',

    // Ramos Mejía y alrededores → Ramos
    'ramos mejia': 'ramos',
    'ramos mejía': 'ramos',
    'san justo': 'ramos',
    'isidro casanova': 'ramos',
    'lomas del mirador': 'ramos',
    'villa luzuriaga': 'ramos',
    'tablada': 'ramos',
    'aldo bonzi': 'ramos',
    'tapiales': 'ramos',
    'la matanza': 'ramos',
    'gonzalez catan': 'ramos',
    'gonzález catán': 'ramos',
    'gregorio de laferrere': 'ramos',
    'laferrere': 'ramos'
};

// Sucursal por defecto si no se encuentra la localidad
const DEFAULT_BRANCH = 'grand_bourg_1';

// ═══════════════════════════════════════════════════════════════
// FUNCIONES DE BÚSQUEDA
// ═══════════════════════════════════════════════════════════════

/**
 * Normaliza una localidad para búsqueda (minúsculas, sin acentos extra)
 */
function normalizeLocality(locality) {
    if (!locality) return '';
    return locality.toLowerCase()
        .trim()
        .replace(/\s+/g, ' ');
}

/**
 * Busca la sucursal correspondiente a una localidad
 * @param {string} locality - Localidad del cliente
 * @returns {object} - Objeto con la sucursal encontrada
 */
function findBranchByLocality(locality) {
    const normalized = normalizeLocality(locality);

    // Búsqueda exacta
    if (LOCALITY_TO_BRANCH[normalized]) {
        const branchId = LOCALITY_TO_BRANCH[normalized];
        const branch = BRANCHES.find(b => b.id === branchId);
        return {
            found: true,
            branch,
            matchType: 'exact'
        };
    }

    // Búsqueda parcial (la localidad contiene o está contenida en alguna clave)
    for (const [key, branchId] of Object.entries(LOCALITY_TO_BRANCH)) {
        if (normalized.includes(key) || key.includes(normalized)) {
            const branch = BRANCHES.find(b => b.id === branchId);
            return {
                found: true,
                branch,
                matchType: 'partial'
            };
        }
    }

    // No encontrada - usar sucursal por defecto
    const defaultBranch = BRANCHES.find(b => b.id === DEFAULT_BRANCH);
    return {
        found: false,
        branch: defaultBranch,
        matchType: 'default',
        warning: `Localidad "${locality}" no encontrada. Asignando sucursal por defecto: ${defaultBranch.name}`
    };
}

/**
 * Obtiene una sucursal por su ID
 */
function getBranchById(branchId) {
    return BRANCHES.find(b => b.id === branchId) || null;
}

/**
 * Lista todas las sucursales
 */
function getAllBranches() {
    return BRANCHES;
}

/**
 * Lista todas las localidades mapeadas
 */
function getAllMappedLocalities() {
    return Object.keys(LOCALITY_TO_BRANCH);
}

module.exports = {
    BRANCHES,
    LOCALITY_TO_BRANCH,
    DEFAULT_BRANCH,
    findBranchByLocality,
    getBranchById,
    getAllBranches,
    getAllMappedLocalities
};
