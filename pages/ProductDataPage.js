const { BasePage } = require('./BasePage');

class ProductDataPage extends BasePage {
  constructor(page) {
    super(page);

    this.startDate = page.locator('#startdate');
    this.insuranceSum = page.locator('#insurancesum');
    this.meritRating = page.locator('#meritrating');
    this.damageInsurance = page.locator('#damageinsurance');
    this.courtesyCar = page.locator('#courtesycar');

    this.optionalByText = (name) => page.getByText(name, { exact: true });
  }

  async fillProductData(data) {
    await super.fill(this.startDate, data.startDate);
    await this.selectByValue(this.insuranceSum, data.insuranceSum);
    await this.selectByValue(this.meritRating, data.meritRating);
    await this.selectByValue(this.damageInsurance, data.damageInsurance);

    if (Array.isArray(data.optionalProducts)) {
      for (const opt of data.optionalProducts) {
        await this.optionalByText(opt).click();
      }
    }

    await this.selectByValue(this.courtesyCar, data.courtesyCar);
  }
}

module.exports = { ProductDataPage };