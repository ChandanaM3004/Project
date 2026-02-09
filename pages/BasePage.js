class BasePage {
  constructor(page) {
    this.page = page;
    this.nextButton = page.getByRole('button', { name: 'Next »' });
  }

  async clickNext() {
    await this.nextButton.click();
  }

  async selectByValue(locator, value) {
    await locator.selectOption(String(value));
  }

  async fill(locator, value) {
    await locator.click();
    await locator.fill(String(value));
  }
}

module.exports = { BasePage };