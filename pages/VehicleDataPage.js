const { BasePage } = require('./BasePage');

class VehicleDataPage extends BasePage {
  constructor(page) {
    super(page);

    // Common
    this.make = page.locator('#make');
    this.enginePerformance = page.locator('#engineperformance');
    this.dateOfManufacture = page.locator('#dateofmanufacture');
    this.numberOfSeats = page.locator('#numberofseats');
    this.fuelType = page.locator('#fuel');
    this.listPrice = page.locator('#listprice');
    this.licensePlateNumber = page.locator('#licenseplatenumber');
    this.annualMileage = page.locator('#annualmileage');

    // Truck-only
    this.payload = page.locator('#payload');
    this.totalWeight = page.locator('#totalweight');
  }

  async fillAutomobile(data) {
    await this.selectByValue(this.make, data.make);
    await this.fill(this.enginePerformance, data.enginePerformance);
    await this.fill(this.dateOfManufacture, data.dateOfManufacture);
    await this.selectByValue(this.numberOfSeats, data.numberOfSeats);
    await this.selectByValue(this.fuelType, data.fuelType);
    await this.fill(this.listPrice, data.listPrice);
    await this.fill(this.licensePlateNumber, data.licensePlateNumber);
    await this.fill(this.annualMileage, data.annualMileage);
  }

  async fillTruck(data) {
    await this.fill(this.enginePerformance, data.enginePerformance);
    await this.fill(this.dateOfManufacture, data.dateOfManufacture);
    await this.selectByValue(this.numberOfSeats, data.numberOfSeats);
    await this.selectByValue(this.fuelType, data.fuelType);
    await this.fill(this.payload, data.payload);
    await this.fill(this.totalWeight, data.totalWeight);
    await this.fill(this.listPrice, data.listPrice);
    await this.fill(this.licensePlateNumber, data.licensePlateNumber);
    await this.fill(this.annualMileage, data.annualMileage);
  }
}

module.exports = { VehicleDataPage };
``