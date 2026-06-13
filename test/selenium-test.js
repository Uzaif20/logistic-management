const { Builder, By, until } = require('selenium-webdriver');
const chrome = require('selenium-webdriver/chrome');

async function acceptAlertIfPresent(driver) {
    try {
        await driver.wait(until.alertIsPresent(), 5000);
        const alert = await driver.switchTo().alert();
        const alertText = await alert.getText();
        console.log('Alert:', alertText);
        await alert.accept();
    } catch (err) {
        // No alert or already handled
    }
}

async function runTests() {
    // Set up Chrome options
    const options = new chrome.Options();
    options.addArguments('--no-sandbox');
    options.addArguments('--disable-dev-shm-usage');
    options.addArguments('--disable-gpu');
    options.addArguments('--window-size=1920,1080');
    options.setPageLoadStrategy('eager');

    // Create WebDriver instance
    let driver = await new Builder()
        .forBrowser('chrome')
        .setChromeOptions(options)
        .build();

    try {
        console.log('🚀 Starting Selenium Tests...');

        // Test 1: Load the homepage
        console.log('📄 Test 1: Loading homepage...');
        await driver.get('http://localhost:3000');
        await driver.sleep(2000); // Wait for page to load
        await driver.wait(until.titleContains('TMS Pro'), 10000);
        console.log('✅ Homepage loaded successfully');

        // Test 2: Check if main elements are present
        console.log('🔍 Test 2: Checking main elements...');
        const heroTitle = await driver.findElement(By.css('h1'));
        const titleText = await heroTitle.getText();
        console.log('✅ Hero title found:', titleText);

        // Test 3: Navigate to login page
        console.log('🔗 Test 3: Navigating to login page...');
        await driver.sleep(1000);
        const loginLink = await driver.findElement(By.linkText('Partner Login'));
        await loginLink.click();
        await driver.sleep(2000);
        await driver.wait(until.urlContains('login.html'), 5000);
        console.log('✅ Login page loaded');

        // Test 4: Check login form
        console.log('📝 Test 4: Checking login form...');
        const emailField = await driver.findElement(By.id('email'));
        const passwordField = await driver.findElement(By.id('password'));
        const loginButton = await driver.findElement(By.id('loginBtn'));
        console.log('✅ Login form elements found');

        // Test 5: Navigate back to home
        console.log('🏠 Test 5: Navigating back to home...');
        const homeLink = await driver.findElement(By.linkText('Back to Home'));
        await homeLink.click();
        await driver.sleep(2000);
        await driver.wait(until.urlContains('index.html'), 5000);
        console.log('✅ Back to home page');

        // Test 7: Register a new user
        console.log('👤 Test 7: Registering a new user...');
        await driver.get('http://localhost:3000/register.html');
        await driver.sleep(2000);

        // Fill registration form
        const regName = await driver.findElement(By.id('regName'));
        const regEmail = await driver.findElement(By.id('regEmail'));
        const regPhone = await driver.findElement(By.id('regPhone'));
        const regPass = await driver.findElement(By.id('regPass'));
        const regAddr = await driver.findElement(By.id('regAddr'));

        const uniqueEmail = `testuser+${Date.now()}@example.com`;
        await regName.sendKeys('Test User');
        await regEmail.sendKeys(uniqueEmail);
        await regPhone.sendKeys('1234567890');
        await regPass.sendKeys('testpass123');
        await regAddr.sendKeys('123 Test Street, Test City');

        // Submit registration
        const regBtn = await driver.findElement(By.css('.btn-register'));
        await regBtn.click();
        await acceptAlertIfPresent(driver);

        // Check if redirected to login or login route
        const currentUrl = await driver.getCurrentUrl();
        if (currentUrl.includes('login') || currentUrl.includes('login.html')) {
            console.log('✅ User registration successful');
        } else {
            console.log('⚠️ Registration may have failed, but continuing...');
        }

        // Test 8: Login as admin
        console.log('🔐 Test 8: Logging in as admin...');
        await driver.get('http://localhost:3000/login.html');
        await driver.sleep(2000);

        const adminEmailField = await driver.findElement(By.id('email'));
        const adminPasswordField = await driver.findElement(By.id('password'));

        await adminEmailField.sendKeys('admin@gmail.com');
        await adminPasswordField.sendKeys('admin123');

        const loginBtn = await driver.findElement(By.id('loginBtn'));
        await loginBtn.click();
        await driver.sleep(3000);

        // Check if redirected to admin dashboard
        await driver.wait(until.urlContains('admin_dashboard.html'), 10000);
        console.log('✅ Admin login successful');

        // Test 9: Check admin dashboard elements
        console.log('📊 Test 9: Checking admin dashboard...');
        const dashboardTitle = await driver.findElement(By.css('h3'));
        const dashboardTitleText = await dashboardTitle.getText();
        console.log('✅ Dashboard title:', dashboardTitleText);

        // Check if stats are loaded
        const statsCards = await driver.findElements(By.css('.stat-card'));
        console.log(`✅ Found ${statsCards.length} stat cards`);

        // Test 10: Navigate to manage users
        console.log('👥 Test 10: Navigating to manage users...');
        const usersLink = await driver.findElement(By.linkText('Users'));
        await usersLink.click();
        await driver.sleep(2000);
        await driver.wait(until.urlContains('manage_users.html'), 10000);
        console.log('✅ Users management page loaded');

        // Test 11: Navigate to manage shipments
        console.log('📦 Test 11: Navigating to manage shipments...');
        const shipmentsLink = await driver.findElement(By.linkText('Shipments'));
        await shipmentsLink.click();
        await driver.sleep(2000);
        await driver.wait(until.urlContains('manage_shipments.html'), 10000);
        console.log('✅ Shipments management page loaded');

        // Test 12: Navigate to manage fleet
        console.log('🚛 Test 12: Navigating to manage fleet...');
        const fleetLink = await driver.findElement(By.linkText('Fleet'));
        await fleetLink.click();
        await driver.sleep(2000);
        await driver.wait(until.urlContains('manage_fleet.html'), 10000);
        console.log('✅ Fleet management page loaded');

        // Test 13: Navigate back to dashboard
        console.log('🏠 Test 13: Navigating back to dashboard...');
        const dashboardLink = await driver.findElement(By.linkText('Dashboard'));
        await dashboardLink.click();
        await driver.sleep(2000);
        await driver.wait(until.urlContains('admin_dashboard.html'), 10000);
        console.log('✅ Back to admin dashboard');

        // Test 14: Test customer booking flow
        console.log('🚚 Test 14: Testing customer booking flow...');
        await driver.get('http://localhost:3000/book_fleet.html');
        await driver.sleep(2000);
        const bookTitle = await driver.findElement(By.css('h1'));
        const bookTitleText = await bookTitle.getText();
        console.log('✅ Book fleet page title:', bookTitleText);

        // Test 15: Test shipment tracking
        console.log('📍 Test 15: Testing shipment tracking...');
        await driver.get('http://localhost:3000/track_shipment.html');
        await driver.sleep(2000);
        const trackTitle = await driver.findElement(By.css('h1'));
        const trackTitleText = await trackTitle.getText();
        console.log('✅ Track shipment page title:', trackTitleText);

        // Test 16: Test contact form
        console.log('📞 Test 16: Testing contact form...');
        await driver.get('http://localhost:3000/contact.html');
        await driver.sleep(2000);
        const contactForm = await driver.findElement(By.css('form'));
        console.log('✅ Contact form found');
        // Test 17: Submit contact inquiry
        console.log('📩 Test 17: Submitting contact inquiry...');
        const contactName = await driver.findElement(By.id('contactName'));
        const contactEmail = await driver.findElement(By.id('contactEmail'));
        const contactMessage = await driver.findElement(By.id('contactMessage'));

        await contactName.clear();
        await contactName.sendKeys('QA Tester');
        await contactEmail.clear();
        await contactEmail.sendKeys(`qa+${Date.now()}@example.com`);
        await contactMessage.clear();
        await contactMessage.sendKeys('This is a Selenium test inquiry.');

        const contactSubmit = await driver.findElement(By.css('#contactForm button[type="submit"]'));
        await contactSubmit.click();
        await acceptAlertIfPresent(driver);
        console.log('✅ Contact inquiry submitted');

        // Test 18: Complete COD booking flow
        console.log('🚚 Test 18: Completing COD booking flow...');
        await driver.get('http://localhost:3000/book_fleet.html');
        await driver.sleep(2000);

        const payCodLabel = await driver.findElement(By.css('label[for="payCOD"]'));
        await payCodLabel.click();
        const bookingName = await driver.findElement(By.id('custName'));
        const bookingPhone = await driver.findElement(By.id('custPhone'));
        const bookingEmail = await driver.findElement(By.id('custEmail'));
        const bookingWeight = await driver.findElement(By.id('shipWeight'));
        const bookingAddr = await driver.findElement(By.id('shipAddr'));

        await bookingName.clear();
        await bookingName.sendKeys('QA Shipment');
        await bookingPhone.clear();
        await bookingPhone.sendKeys('9876543210');
        await bookingEmail.clear();
        await bookingEmail.sendKeys(`qa-booking+${Date.now()}@example.com`);
        await bookingWeight.clear();
        await bookingWeight.sendKeys('5');
        await bookingAddr.clear();
        await bookingAddr.sendKeys('456 Test Road, Selenium City');

        const bookBtn = await driver.findElement(By.id('bookBtn'));
        await bookBtn.click();

        await acceptAlertIfPresent(driver);
        await driver.sleep(2000);
        await acceptAlertIfPresent(driver);

        await driver.wait(until.urlContains('track_shipment.html?id='), 10000);
        console.log('✅ COD booking completed and redirected to tracking');
        console.log('🎉 All tests passed!');

    } catch (error) {
        console.error('❌ Test failed:', error);
    } finally {
        // Close the browser
        await driver.quit();
        console.log('🔚 Browser closed');
    }
}

// Export for use in other files
module.exports = { runTests };

// Run if called directly
if (require.main === module) {
    runTests();
}