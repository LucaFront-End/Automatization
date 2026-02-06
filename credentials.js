/**
 * Gestión de Credenciales por Sucursal - Víctor Hogar
 * Credenciales para plataformas financieras (ArgenPesos, Santander)
 */

require('dotenv').config();

// ═══════════════════════════════════════════════════════════════
// CONFIGURACIÓN DE CREDENCIALES
// ═══════════════════════════════════════════════════════════════
// Las credenciales se cargan desde .env para seguridad
// Formato esperado en .env:
// ARGENPESOS_<BRANCH_ID>_USER=usuario
// ARGENPESOS_<BRANCH_ID>_PASS=contraseña
// SANTANDER_USER=usuario_general
// SANTANDER_PASS=contraseña_general

/**
 * Obtiene las credenciales de ArgenPesos para una sucursal
 * @param {string} branchId - ID de sucursal (ej: 'grand_bourg_1')
 * @returns {object|null} - { user, pass } o null si no existen
 */
function getArgenPesosCredentials(branchId) {
    const upperBranchId = branchId.toUpperCase();
    const user = process.env[`ARGENPESOS_${upperBranchId}_USER`];
    const pass = process.env[`ARGENPESOS_${upperBranchId}_PASS`];

    if (!user || !pass) {
        console.warn(`⚠️ Credenciales ArgenPesos no encontradas para sucursal: ${branchId}`);
        return null;
    }

    return { user, pass };
}

/**
 * Obtiene las credenciales de Santander (credenciales únicas para todas las sucursales)
 * @returns {object|null} - { user, pass } o null si no existen
 */
function getSantanderCredentials() {
    const user = process.env.SANTANDER_USER;
    const pass = process.env.SANTANDER_PASS;

    if (!user || !pass) {
        console.warn('⚠️ Credenciales Santander no configuradas');
        return null;
    }

    return { user, pass };
}

/**
 * Verifica si existen credenciales para una sucursal
 * @param {string} branchId 
 * @returns {object} - { argenpesos: boolean, santander: boolean }
 */
function checkCredentials(branchId) {
    return {
        argenpesos: getArgenPesosCredentials(branchId) !== null,
        santander: getSantanderCredentials() !== null
    };
}

module.exports = {
    getArgenPesosCredentials,
    getSantanderCredentials,
    checkCredentials
};

// ═══════════════════════════════════════════════════════════════
// EJEMPLO DE CONFIGURACIÓN EN .env
// ═══════════════════════════════════════════════════════════════
/*
# Santander (credenciales únicas)
SANTANDER_USER=usuario_santander
SANTANDER_PASS=contraseña_santander

# ArgenPesos por sucursal
ARGENPESOS_GRAND_BOURG_1_USER=usuario_gb1
ARGENPESOS_GRAND_BOURG_1_PASS=pass_gb1

ARGENPESOS_GRAND_BOURG_2_USER=usuario_gb2
ARGENPESOS_GRAND_BOURG_2_PASS=pass_gb2

ARGENPESOS_LUJAN_USER=usuario_lujan
ARGENPESOS_LUJAN_PASS=pass_lujan

ARGENPESOS_MASCHWITZ_USER=usuario_maschwitz
ARGENPESOS_MASCHWITZ_PASS=pass_maschwitz

ARGENPESOS_PILAR_1_USER=usuario_pilar1
ARGENPESOS_PILAR_1_PASS=pass_pilar1

ARGENPESOS_PILAR_2_USER=usuario_pilar2
ARGENPESOS_PILAR_2_PASS=pass_pilar2

ARGENPESOS_POLVORINES_USER=usuario_polvorines
ARGENPESOS_POLVORINES_PASS=pass_polvorines

ARGENPESOS_ESCOBAR_USER=usuario_escobar
ARGENPESOS_ESCOBAR_PASS=pass_escobar

ARGENPESOS_CASEROS_USER=usuario_caseros
ARGENPESOS_CASEROS_PASS=pass_caseros

ARGENPESOS_MORRIS_USER=usuario_morris
ARGENPESOS_MORRIS_PASS=pass_morris

ARGENPESOS_VIRREYES_1_USER=usuario_virreyes1
ARGENPESOS_VIRREYES_1_PASS=pass_virreyes1

ARGENPESOS_VIRREYES_2_USER=usuario_virreyes2
ARGENPESOS_VIRREYES_2_PASS=pass_virreyes2

ARGENPESOS_RAMOS_USER=usuario_ramos
ARGENPESOS_RAMOS_PASS=pass_ramos
*/
