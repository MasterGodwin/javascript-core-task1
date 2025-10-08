// Exporting a class
export default class Car {
  constructor(brand, model) {
    this.brand = brand;
    this.model = model;
  }

  details() {
    return `Car: ${this.brand} ${this.model}`;
  }
}
