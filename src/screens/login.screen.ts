

import BaseScreen from "./base.screen";

class LoginScreen extends BaseScreen {

    private readonly emailInput = 'id=com.automation.medikapp:id/et_email';
    private readonly passwordInput = 'id=com.automation.medikapp:id/et_password';
    private readonly submitButton = 'id=com.automation.medikapp:id/btn_login';

    async fillEmail(email: string) {
        await this.type(this.emailInput,email);
    }

    async fillPassword(password: string) {
        await this.type(this.passwordInput,password);
    }

    async userSubmitButton() {
        await this.Tap(this.submitButton);
    }

    async userSetCredentials(email: string, password: string) {
        await this.fillEmail(email);
        await this.fillPassword(password);
        await this.userSubmitButton();
    }
}

export default new LoginScreen();