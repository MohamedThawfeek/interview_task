require("dotenv/config");

const app = require("./src/app");

const port = Number(process.env.PORT) || 5000;

app.listen(port, () => {
  console.log(`Order dashboard backend is running on port ${port}`);
});
