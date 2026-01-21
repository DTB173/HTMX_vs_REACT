const { faker } = require("@faker-js/faker");
const fs = require("fs");

const ROWS = 2000;

const items = [];

for (let i = 0; i < ROWS; i++) {
  items.push({
    id: i + 1,
    name: faker.person.fullName(),
    email: faker.internet.email(),
    amount: faker.finance.amount(),
    status: faker.helpers.arrayElement(["active", "inactive"]),
    createdAt: faker.date.past().toISOString(),
  });
}

fs.writeFileSync("data.json", JSON.stringify(items, null, 2));

