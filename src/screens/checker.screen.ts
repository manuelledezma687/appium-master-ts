import { $ } from '@wdio/globals';
import BaseScreen from './base.screen';

class CheckerScreen extends BaseScreen {

    private readonly symptomCheckerButton = 'id=com.automation.medikapp:id/btn_launch_mediktor_symptom_checker';
    private readonly startSymptomChecker = 'id=com.automation.medikapp:id/btn_start_checker';
    private readonly privacyCheckbox = 'id=com.automation.medikapp:id/cb_privacy';
    private readonly termsCheckBox = 'id=com.automation.medikapp:id/cb_terms';
    private readonly continueButton = 'id=com.automation.medikapp:id/btn_continue';
    private readonly chatInput = 'id=com.automation.medikapp:id/et_chat_input';

    autocompleteOption(text: string) {
        return $(`~${text}`);
    }

    async pressSymptomCheckerButton() {
        await this.Tap(this.symptomCheckerButton);
    }

    async userStartChecker() {
        await this.Tap(this.startSymptomChecker);
    }

    async acceptsTermsAndConditions(){
        await this.Tap(this.privacyCheckbox);
        await this.Tap(this.termsCheckBox);
        await this.Tap(this.continueButton);
    }

    async typeSymptom(symptom: string){
        await this.type(this.chatInput,symptom);
    }

    async isAutocompleteOptionVisible( text: string){
        return this.isEnabled(`~${text}`);
    }

}

export default new CheckerScreen();