const { test, expect } = require('@playwright/test');
const { HomePage } = require('../pages/HomePage');
const { VehicleDataPage } = require('../pages/VehicleDataPage');
const { truckVehicle } = require('../TestData/truck.data');

test('TC04 - Truck - Enter Vehicle Data', async ({ page }) => {
  const home = new HomePage(page);
  const vehicle = new VehicleDataPage(page);

  await home.goto();
  await home.selectVehicleType('Truck');

  await vehicle.fillTruck(truckVehicle);
  await vehicle.clickNext();

});