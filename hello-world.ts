import path from 'node:path'
import { remote } from 'webdriverio'


const driver = await remote({
    hostname: '127.0.0.1',
    port: 4723,
    path: '/',
    capabilities: {
        'appium:platformName': 'Android',
        'appium:automationName': 'UiAutomator2',
        'appium:app': path.resolve('./app/app.apk'),
        'appium:deviceName': 'samsung SM-A057G'
    },
})

console.log('Hola, esta es la segunda clase');
await driver.deleteSession();
console.log('Sesión borrada');