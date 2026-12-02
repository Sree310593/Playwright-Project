// One setup location for all page objects
// Cleaner test imports
// Less duplicate constructor code
// Easier maintenance when page objects are renamed or added


const SignupPage = require('./pageObject_AutomationExerciseE2E/SignupPage');
const ProductListingPage = require('./pageObject_AutomationExerciseE2E/ProductListingPage');
const Cart = require('./pageObject_AutomationExerciseE2E/Cart');
const Payment = require('./pageObject_AutomationExerciseE2E/Payment');
const OrderConfirmationPage = require('./pageObject_AutomationExerciseE2E/OrderConfirmationPage');
const Invoice = require('./pageObject_AutomationExerciseE2E/Invoice');

class AutomationExercisePOManager {
    constructor(page) {
        this.signupPage = new SignupPage(page);
        this.productListingPage = new ProductListingPage(page);
        this.cart = new Cart(page);
        this.payment = new Payment(page);
        this.orderConfirmationPage = new OrderConfirmationPage(page);
        this.invoice = new Invoice(page);
    }
}

module.exports = AutomationExercisePOManager;
