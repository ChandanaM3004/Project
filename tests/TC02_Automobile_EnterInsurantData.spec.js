const { test, expect } = require('@playwright/test');
const { HomePage } = require('../pages/HomePage');
const { VehicleDataPage } = require('../pages/VehicleDataPage');
const { InsurantDataPage } = require('../pages/InsurantDataPage');
const { automobileVehicle, automobileInsurantJohn } = require('../TestData/automobile.data');

test('TC02 - Automobile - Enter Insurant Data', async ({ page }) => {
  const home = new HomePage(page);
  const vehicle = new VehicleDataPage(page);
  const insurant = new InsurantDataPage(page);

  await home.goto();
  await home.selectVehicleType('Automobile');

  await vehicle.fillAutomobile(automobileVehicle);
  await vehicle.clickNext();

  await insurant.fillInsurantData(automobileInsurantJohn);
  await insurant.clickNext();
});