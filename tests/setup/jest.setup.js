const { connect, clearDatabase, closeDatabase } = require("./mongo");

beforeAll(async () => {
  await connect();
});
afterEach(async () => {
  await clearDatabase();
});
afterAll(async () => {
  await closeDatabase();
});
