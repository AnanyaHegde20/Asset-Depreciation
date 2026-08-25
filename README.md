# Asset Depreciation API

A simple Node.js + Express REST API that calculates the straight-line depreciation of an asset year by year.

## Technology Used

- Node.js
- Express.js
- JavaScript (ES Modules off — CommonJS)
- Jest + Supertest (testing)

## Depreciation Formula

Straight-line depreciation:

```
Annual Depreciation = (Cost - Salvage Value) / Duration
```

## API Endpoint

```
POST /calculate_asset_depreciation
Content-Type: application/json
```

### Request Example

```json
{
  "cost": 50000,
  "salvageValue": 10000,
  "duration": 5
}
```

### Response Example

```json
{
  "yearlyDepreciation": [
    { "year": 1, "depreciation": 8000 },
    { "year": 2, "depreciation": 8000 },
    { "year": 3, "depreciation": 8000 },
    { "year": 4, "depreciation": 8000 },
    { "year": 5, "depreciation": 8000 }
  ]
}
```

## Validation Rules

Invalid input returns **HTTP 400** with a JSON error message, e.g. `{ "error": "..." }`.

- `cost` — required, must be a positive number
- `salvageValue` — required, must be a number >= 0 and cannot be greater than `cost`
- `duration` — required, must be a positive integer

## Installation

```bash
npm install
```

## Start the Server

```bash
npm start
```

The server runs on `http://localhost:3000`.

## Run Tests

```bash
npm test
```

## Project Structure

```
asset-depreciation/
├── src/
│   ├── app.js                        # Express app setup
│   ├── server.js                     # Server entry point
│   ├── routes/
│   │   └── depreciation.routes.js    # Route definitions
│   ├── controllers/
│   │   └── depreciation.controller.js # Request validation & response handling
│   └── services/
│       └── depreciation.service.js    # Depreciation calculation logic
├── tests/
│   └── depreciation.test.js          # API tests (Jest + Supertest)
├── package.json
├── .gitignore
└── README.md
```

## Screenshots of Postman validation

<img width="785" height="478" alt="Screenshot 2026-08-25 101851" src="https://github.com/user-attachments/assets/1bbf86a5-7998-4f84-99da-c03ceb7fd3da" />

<img width="694" height="341" alt="Screenshot 2026-08-25 105221" src="https://github.com/user-attachments/assets/f5f3b30d-264f-4b43-9075-6a35f00c5871" />


<img width="787" height="476" alt="Screenshot 2026-08-25 101948" src="https://github.com/user-attachments/assets/21bae687-a351-441c-a9e5-56cbdb3f3e34" />

<img width="689" height="397" alt="Screenshot 2026-08-25 103116" src="https://github.com/user-attachments/assets/dc025804-ecf5-4273-97d5-c30c4dd9d9c2" />


