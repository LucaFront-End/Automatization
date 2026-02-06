const { runPipeline } = require("./pipeline");
const { clearSession } = require("./sessions");
const fs = require("fs");

async function test() {
    const userId = "debug-user-99";
    clearSession(userId);

    console.log("1. Iniciando prestamo...");
    await runPipeline("quiero un prestamo", userId);

    console.log("\n2. Mandando info parcial (Nombre y DNI solamente)...");
    // Faltan: Localidad, Monto, Banco.
    const msg = "Luca Dessena 48379858";
    const result = await runPipeline(msg, userId);

    console.log("\nRespuesta del bot:");
    console.log(result.response);

    console.log("\nEstado de la sesión:");
    console.dir(result.session);

    fs.writeFileSync("debug_result.json", JSON.stringify(result, null, 2), "utf8");
}

test();
