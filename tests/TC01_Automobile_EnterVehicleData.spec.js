const { test, expect } = require('@playwright/test');
const { HomePage } = require('../pages/HomePage');
const { VehicleDataPage } = require('../pages/VehicleDataPage');
const { automobileVehicle } = require('../TestData/automobile.data');

test('TC01 - Automobile - Enter Vehicle Data', async ({ page }) => {
  const home = new HomePage(page);
  const vehicle = new VehicleDataPage(page);

  await home.goto();
  await home.selectVehicleType('Automobile');

  await vehicle.fillAutomobile(automobileVehicle);
  await vehicle.clickNext();
});