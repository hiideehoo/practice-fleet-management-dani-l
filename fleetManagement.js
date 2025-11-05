class Vehicle {
    constructor(type, make, model, year, mileage = 0){
        this.type = type;
        this.make = make;
        this.model = model;
        this.year = year;
        this.mileage = mileage;
    }
    drive(distance){
        return this.mileage = this.mileage + distance;
    }
    getDetails(){
        return `The ${this.year} ${this.make} ${this.model} drove ${this.mileage} miles.`;
    }
}

let car = new Vehicle('car', 'Nissan', 'Altima', 2018);
car.drive(227);
console.log(car.getDetails());

let truck = new Vehicle('truck', 'Chevy', 'Silverado', 2025);
truck.drive(626);
console.log(truck.getDetails());

let tricycle = new Vehicle('tricycle', 'EVGTTI', '24/26 Adult Tricycle', 2024);
tricycle.drive(6);
console.log(tricycle.getDetails());

