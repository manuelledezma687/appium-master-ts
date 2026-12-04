@smoke @checker
Feature: Symptom Checker

Scenario: user goes to Symptom checker and evaluate autocomplete function

    Given the user goes to Home App 
    And the user set admin credentials
    And the user press SymptomChecker
    And the user press Start
    And the user accepts the terms and conditions
    When the user types "fever" in symptom chat
    Then the user can see the message "Fever on and off, " in autocomplete