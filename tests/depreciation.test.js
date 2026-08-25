const request = require("supertest");
const app = require("../src/app");

describe("POST /calculate_asset_depreciation", () => {
  it("returns yearly depreciation for valid input", async () => {
    const res = await request(app)
      .post("/calculate_asset_depreciation")
      .send({ cost: 50000, salvageValue: 10000, duration: 5 });

    expect(res.status).toBe(200);
    expect(res.body).toEqual({
      yearlyDepreciation: [
        { year: 1, depreciation: 8000 },
        { year: 2, depreciation: 8000 },
        { year: 3, depreciation: 8000 },
        { year: 4, depreciation: 8000 },
        { year: 5, depreciation: 8000 },
      ],
    });
  });

  it("rejects when fields are missing", async () => {
    const res = await request(app)
      .post("/calculate_asset_depreciation")
      .send({ cost: 50000 });

    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty("error");
  });

  it("rejects invalid cost", async () => {
    const res = await request(app)
      .post("/calculate_asset_depreciation")
      .send({ cost: -1000, salvageValue: 0, duration: 5 });

    expect(res.status).toBe(400);
    expect(res.body.error).toBe("Cost must be a positive number");
  });

  it("rejects invalid salvage value", async () => {
    const res = await request(app)
      .post("/calculate_asset_depreciation")
      .send({ cost: 50000, salvageValue: -1, duration: 5 });

    expect(res.status).toBe(400);
    expect(res.body.error).toBe(
      "Salvage value must be a number greater than or equal to 0"
    );
  });

  it("rejects salvage value greater than cost", async () => {
    const res = await request(app)
      .post("/calculate_asset_depreciation")
      .send({ cost: 50000, salvageValue: 60000, duration: 5 });

    expect(res.status).toBe(400);
    expect(res.body.error).toBe("Salvage value cannot be greater than cost");
  });

  it("rejects invalid duration", async () => {
    const res = await request(app)
      .post("/calculate_asset_depreciation")
      .send({ cost: 50000, salvageValue: 10000, duration: 2.5 });

    expect(res.status).toBe(400);
    expect(res.body.error).toBe("Duration must be a positive integer");
  });
});
