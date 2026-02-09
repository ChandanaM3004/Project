const { BasePage } = require('./BasePage');

class HomePage extends BasePage {
  constructor(page) {
    super(page);

    this.url = 'https://sampleapp.tricentis.com/101/index.php';

    // scope to header/banner navigation to avoid picking "Offer Truck" or duplicates elsewhere
    this.topNav = page.locator('header, .navbar, #nav'); // flexible: any of these may exist
    this.automobileLink = this.topNav.getByRole('link', { name: 'Automobile', exact: true });
    this.truckLink = this.topNav.getByRole('link', { name: 'Truck', exact: true });
  }

  async goto() {
    await this.page.goto(this.url);
  }

  async selectVehicleType(type) {
    const t = type.toLowerCase();

    if (t === 'automobile') {
      await this.automobileLink.click();
    } else if (t === 'truck') {
      await this.truckLink.click();
    } else {
      throw new Error(`Unknown vehicle type: ${type}`);
    }
  }
}

module.exports = { HomePage };