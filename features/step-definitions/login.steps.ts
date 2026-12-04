import { Given } from "@wdio/cucumber-framework";
import loginScreen from "../../src/screens/login.screen";
import { env }from '../../config/env'


Given('the user set admin credentials', async () => {
    await loginScreen.userSetCredentials(env.admin.email, env.admin.password);
});