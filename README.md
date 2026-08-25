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

<img width="785" height="461" alt="Screenshot 2026-08-25 101851" src="https://github.com/user-attachments/assets/aa37dc30-9dde-468a-b62a-0b08d8a193f6" />

<img width="694" height="328" alt="Screenshot 2026-08-25 105221" src="https://github.com/user-attachments/assets/5110c24a-0d63-4ac3-8a5e-843935d474c0" />

<img width="787" height="454" alt="Screenshot 2026-08-25 101948" src="https://github.com/user-attachments/assets/1fa6d21e-dc23-46e8-bf67-b6d30e6876b3" />

<img width="689" height="389" alt="Screenshot 2026-08-25 103116" src="https://github.com/user-attachments/assets/90cd8c00-b26c-4c95-8a4d-0b7f93eb3a64" />
