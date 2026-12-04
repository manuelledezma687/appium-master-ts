import { Given, Then, When } from "@wdio/cucumber-framework";
import checkerScreen from "../../src/screens/checker.screen";
import { expect } from '@wdio/globals'

Given('the user goes to Home App', async () => {
    console.log('Usuario entra a la App');
});

Then('the user can see Home App Succesfully', async () => {
    console.log('Usuario ve el home de la App');
});

Given('the user press SymptomChecker', async () => {
    await checkerScreen.pressSymptomCheckerButton(); 
});

Given('the user press Start', async () => {
    await checkerScreen.userStartChecker(); 
});

Given('the user accepts the terms and conditions', async () => {
    await checkerScreen.acceptsTermsAndConditions(); 
});

When('the user types {string} in symptom chat', async (symptom: string) => {
    await checkerScreen.typeSymptom(symptom); 
});

Then('the user can see the message {string} in autocomplete', async (text: string) => {
    // await expect(checkerScreen.autocompleteOption(text)).toBeDisplayed({
    //     message: 'The message is not visible',
    // });
    await checkerScreen.isAutocompleteOptionVisible(text);
});