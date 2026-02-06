const { runPipeline } = require("./pipeline");
const { clearSession } = require("./sessions");
const fs = require("fs");

async function test() {
    const userId = "debug-carla-123";
    clearSession(userId);

    console.log("1. Usuario inicia flujo de prestamo...");
    await runPipeline("quiero un prestamo", userId);

    console.log("\n2. Mandando datos complejos...");
    const msg = `Carla soledad 
Leguizamon 
36509658
Pilar
$1.000,000
Si tengo recibo de sueldo cobro en el banco de la nacion
1128634761`;

    const result = await runPipeline(msg, userId);

    console.log("\nRespuesta del bot:");
    console.log(result.response);

    fs.writeFileSync("carla_debug.json", JSON.stringify(result, null, 2), "utf8");
}

test();
