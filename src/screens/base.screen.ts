import { $ } from '@wdio/globals';

export default class BaseScreen {

    protected async Tap(selector: string): Promise<void> {
        const element = $(selector);
        await element.waitForDisplayed();
        await element.waitForEnabled();
        await element.click();
    }

    protected async type(selector: string, text: string): Promise<void> {
        const element = $(selector);
        await element.waitForDisplayed();
        await element.clearValue();
        await element.setValue(text);
    }

    protected async isEnabled(selector: string): Promise<boolean> {
        try {
        const element = $(selector);
        await element.waitForDisplayed();
        return (await element).isEnabled();
        } catch {
            return false;
        }
    }
}