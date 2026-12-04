import allure from '@wdio/allure-reporter'
import { env } from "./config/env";


export const config: WebdriverIO.Config = {
    runner: 'local',
    services: [['appium', { command: 'appium' }]],
    specs: ['./features/**/*.feature'],
    maxInstances: 1,
    capabilities: [{
         platformName: 'Android',
        'appium:automationName': 'UiAutomator2',
        'appium:app': env.appPath,
        'appium:deviceName': env.deviceName,
        'appium:platformVersion': env.platformVersion,
        'appium:newCommandTimeout': 120,
        'appium:adbExecTimeout': 60_000,
        'appium:autoGrantPermissions': true
    }],
    framework: 'cucumber',
    cucumberOpts: {
        require: ['./features/step-definitions/**/*.ts'],
        timeout: 120_000,
    },
    waitforTimeout: 15_000,
    connectionRetryCount: 2,
    reporters: [
        'spec',
        ['allure', {
            outputDir: 'allure-results',
            useCucumberStepReporter: true,
            disableWebdriverScreenshotsReporting: true,
            disableWebdriverStepsReporting: true,
            reportedEnvironmentVars:{
                platform: 'Android',
                Device: env.deviceName,
                'Android Version': env.platformVersion,
            }
        }]
    ],

    async beforeScenario(world) {
        for (const tag of world.pickle.tags) {
            const name = tag.name.replace('@', '');

            if (name.startsWith('severity=')) {
                allure.addSeverity(name.split('=')[1]);
            } else if ( !name.includes('=')) {
                allure.addTag(name);
            }
        }
    }
}
