const { test, expect } = require('@playwright/test');
const { HomePage } = require('../pages/HomePage');
const { VehicleDataPage } = require('../pages/VehicleDataPage');
const { InsurantDataPage } = require('../pages/InsurantDataPage');

const { truckVehicle, truckInsurantRam } = require('../TestData/truck.data');

test('TC05 - Truck - Enter Insurant Data', async ({ page }) => {
  const home = new HomePage(page);
  const vehicle = new VehicleDataPage(page);
  const insurant = new InsurantDataPage(page);

  await home.goto();
  await home.selectVehicleType('Truck');

  await vehicle.fillTruck(truckVehicle);
  await vehicle.clickNext();

  await insurant.fillInsurantData(truckInsurantRam);
  await insurant.clickNext();
});