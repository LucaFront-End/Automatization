const { runPipeline } = require("./pipeline");
const { clearSession } = require("./sessions");
const fs = require("fs");

async function test() {
    const userId = "final-repro-user";
    clearSession(userId);

    console.log("1. Usuario pregunta por préstamo...");
    await runPipeline("necesito un prestamo", userId);

    console.log("\n2. Usuario manda SOLO el monto y el celular...");
    // Faltan: Nombre, DNI, Localidad, Banco.
    const msg = "quiero 250 mil mi cel es 1122334455";
    const result = await runPipeline(msg, userId);

    console.log("\nRespuesta del bot:");
    console.log(result.response);

    fs.writeFileSync("final_debug.json", JSON.stringify(result, null, 2), "utf8");
}

test();
