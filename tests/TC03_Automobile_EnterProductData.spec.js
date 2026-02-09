const { test, expect } = require('@playwright/test');
const { HomePage } = require('../pages/HomePage');
const { VehicleDataPage } = require('../pages/VehicleDataPage');
const { InsurantDataPage } = require('../pages/InsurantDataPage');
const { ProductDataPage } = require('../pages/ProductDataPage');

const {
  automobileVehicle,
  automobileInsurantJohn,
  automobileProduct
} = require('../TestData/automobile.data');

test('TC03 - Automobile - Enter Product Data', async ({ page }) => {
  const home = new HomePage(page);
  const vehicle = new VehicleDataPage(page);
  const insurant = new InsurantDataPage(page);
  const product = new ProductDataPage(page);

  await home.goto();
  await home.selectVehicleType('Automobile');

  await vehicle.fillAutomobile(automobileVehicle);
  await vehicle.clickNext();

  await insurant.fillInsurantData(automobileInsurantJohn);
  await insurant.clickNext();

  await product.fillProductData(automobileProduct);
  await product.clickNext();
});