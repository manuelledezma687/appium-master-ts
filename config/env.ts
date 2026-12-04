import 'dotenv/config'
import path from "node:path";


export const env = {
    appiumHost: process.env.APPIUM_HOST?.trim() || '',
    appiumPort: Number(process.env.APPIUM_PORT || 4723),
    deviceName: process.env.DEVICE_NAME || 'Android Emulator',
    platformVersion: process.env.PLATFORM_VERSION || '',
    appPath: path.resolve(process.env.APP_PATH || './app/app.apk'),
    admin: {
        email: process.env.ADMIN_EMAIL || '',
        password: process.env.ADMIN_PASSWORD || '',
    },
}
