const { BasePage } = require('./BasePage');

class InsurantDataPage extends BasePage {
  constructor(page) {
    super(page);

    this.firstName = page.locator('#firstname');
    this.lastName = page.locator('#lastname');
    this.birthDate = page.locator('#birthdate');

    this.genderMale = page.getByText('Male', { exact: true });
    this.genderFemale = page.getByText('Female', { exact: true });

    this.streetAddress = page.locator('#streetaddress');
    this.country = page.locator('#country');
    this.zipCode = page.locator('#zipcode');
    this.city = page.locator('#city');
    this.occupation = page.locator('#occupation');

    this.website = page.locator('#website');

    this.hobbyByText = (name) => page.getByText(name, { exact: true });
  }

  async fillInsurantData(data) {
    await super.fill(this.firstName, data.firstName);
    await super.fill(this.lastName, data.lastName);
    await super.fill(this.birthDate, data.birthDate);

    if (data.gender && data.gender.toLowerCase() === 'male') await this.genderMale.click();
    if (data.gender && data.gender.toLowerCase() === 'female') await this.genderFemale.click();

    await super.fill(this.streetAddress, data.streetAddress);
    await this.selectByValue(this.country, data.country);
    await super.fill(this.zipCode, data.zipCode);
    await super.fill(this.city, data.city);
    await this.selectByValue(this.occupation, data.occupation);

    if (Array.isArray(data.hobbies)) {
      for (const hobby of data.hobbies) {
        await this.hobbyByText(hobby).click();
      }
    }

    await super.fill(this.website, data.website);
  }
}

module.exports = { InsurantDataPage };
``