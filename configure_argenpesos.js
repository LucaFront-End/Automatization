const puppeteer = require('puppeteer');

(async () => {
    console.log('🔵 Abriendo Chrome con perfil de automatización...');
    console.log('👉 Por favor, configurá ArgenPesos (seleccioná Producción, logueate si querés, etc.)');
    console.log('❌ Cuando termines, cerrá el navegador para que pueda continuar con la automatización.');

    const automationProfileDir = 'd:/Workspace/Assets/Automatizacion/chrome_automation_profile';

    const browser = await puppeteer.launch({
        headless: false,
        defaultViewport: null, // Usar tamaño de ventana completo
        executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
        userDataDir: automationProfileDir,
        args: [
            '--no-sandbox',
            '--disable-setuid-sandbox',
            '--start-maximized' // Iniciar maximizado
        ]
    });

    const page = await browser.newPage();
    await page.goto('https://smarter.argenpesos.com.ar/login');

    console.log('✅ Navegador abierto. Esperando cierre...');

    // Mantener abierto hasta que se cierre manualmente el browser
    await new Promise(resolve => browser.on('disconnected', resolve));

    console.log('👋 Navegador cerrado. Configuración guardada en el perfil.');
})();
