const { test, expect } = require('@playwright/test');
const AcademyPOManager = require('../pages/AcademyPOManager');
const dataSets = require("../utils/placeorderTestData.json");

for (const dataSet of dataSets) {
test(`@Webst Client App login for ${dataSet.productName}`, async ({ page }) => {
   const poManager = new AcademyPOManager(page);
   const {
      loginPage,
      registrationPage,
      dashboardPage,
      cartPage,
      checkoutPage,
      ordersPage
   } = poManager;
   await loginPage.open();
   const { emailName, emailDomain, productName } = dataSet;
   // TEST_USER_PASSWORD overrides the default from the JSON test data.
   const password = process.env.TEST_USER_PASSWORD || dataSet.password;

await loginPage.openRegistration();
const uniqueEmail = `${emailName}+${Date.now()}${emailDomain}`;
console.log(uniqueEmail);
await registrationPage.register(uniqueEmail, password);
await expect(registrationPage.accountCreationSuccess).toContainText("Account Created Successfully");
await registrationPage.continueToLogin();

console.log("Logging in with:" +uniqueEmail);
await loginPage.login(uniqueEmail, password);

await dashboardPage.addProductToCart(productName);
await dashboardPage.openCart();

await cartPage.waitForItems();
const cartProduct = cartPage.getProduct(productName);
await expect(cartProduct).toBeVisible();
await cartPage.checkout();

await checkoutPage.selectCountry("ind", "India");
await expect(checkoutPage.emailSummary).toHaveText(uniqueEmail);
const orderId = await checkoutPage.placeOrder();
await expect(checkoutPage.confirmationMessage).toHaveText(" Thankyou for the order. ");
console.log("Order ID: " + orderId);

await ordersPage.openOrder(orderId);
await expect(ordersPage.orderIdSummaryPage).toContainText(orderId);
});
}