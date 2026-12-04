const fs = require("fs");

const orders = JSON.parse(fs.readFileSync("./test.json", "utf8"));

const updatedOrders = orders.map((order) => {
  const { orderNumber, totalAmount, ...rest } = order;

  return {
    ...rest,
    assign_userId: "0175d25d-4c08-4b6e-b694-cbf62f093cfd",
  };
});

fs.writeFileSync(
  "./updated-orders.json",
  JSON.stringify(updatedOrders, null, 4),
);

console.log(`${updatedOrders.length} orders updated successfully!`);
