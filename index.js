// Завдання 1. Інформація про курс
const course = {
  title: "Full-Stack Developer",
  teacher: "Maya",
  students: ["Maria", "Anna", "Dmitry"],
  isActive: true,
  details: {
    duration: "6 months",
    level: "beginner",
    format: "online",
  },
};

console.log(course.title);
console.log(course.teacher);

console.log(course.details.duration);
console.log(course.details["duration"]);

course.students.push("Kirill", "Ivan");

course.isActive = false;

course.price = 5000;

course.details.startDate = "14.09.2026";

delete course.details.format;

console.log(course);

// Завдання 2. Об'єкт користувача
const name = "Nastya";
const age = 23;
const city = "Lviv";
const email = "nastya@example.com";

const user = {
  name,
  age,
  city,
  email,
};

user.getInfo = function () {
  return `${this.name} is ${this.age} years old and lives in ${this.city}.`;
};

console.log(user.getInfo());

// Завдання 3. Управління замовленням
const order = {
  id: 101,
  customer: "John",
  products: [
    { name: "Laptop", price: 1200, quantity: 1 },
    { name: "Mouse", price: 30, quantity: 2 },
    { name: "Keyboard", price: 80, quantity: 1 },
  ],
  status: "pending",

  addProduct(name, price, quantity) {
    this.products.push({ name, price, quantity });
  },

  changeStatus(newStatus) {
    this.status = newStatus;
  },

  getTotalPrice() {
    let total = 0;
    for (const product of this.products) {
      total += product.price * product.quantity;
    }
    return total;
  },
};

order.addProduct("Monitor", 900, 3);
console.log(order.products);

order.changeStatus("shipped");
console.log(order.status);

console.log(order.getTotalPrice());

// Завдання 4. Перебір властивостей об'єкта
const employee = {
  firstName: "Anna",
  lastName: "Smith",
  position: "Developer",
  salary: 3000,
  department: "IT",
};

for (const key in employee) {
  console.log(key);
}

for (const key in employee) {
  console.log(employee[key]);
}

console.log(Object.keys(employee));

console.log(Object.values(employee));

console.log(Object.entries(employee));

// Завдання 5. Власні та успадковані властивості
const vehicle = {
  wheels: 4,
  fuel: "petrol",
  maxSpeed: 200,
};

const car = Object.create(vehicle);
car.brand = "Toyota";
car.model = "Camry";

for (const key in car) {
  console.log(key);
}

for (const key in car) {
  if (car.hasOwnProperty(key)) {
    console.log(key);
  }
}

console.log(car.hasOwnProperty("wheels"));

// Завдання 6. Налаштування властивостей об'єкта
const account = {
  username: "developer",
  balance: 1500,
};

Object.defineProperty(account, "role", {
  value: "admin",
  writable: false,
  configurable: false,
  enumerable: false,
});

console.log(account);

console.log(Object.keys(account));

account.role = "user";
console.log(account.role);

delete account.role;
console.log(account.role);

console.log(Object.getOwnPropertyDescriptors(account));
