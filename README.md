# BFHL API

Bajaj Finserv Health Luck API - A Node.js/Express-based REST API.

## Project Structure

```
bfhl-api/
├── src/
│   ├── app.js                 # Express app setup
│   ├── server.js              # Server entry point
│   ├── routes/                # API routes
│   │   ├── bfhl.routes.js
│   │   └── health.routes.js
│   ├── controllers/           # Route handlers
│   │   └── bfhl.controller.js
│   ├── services/              # Business logic
│   │   └── ai.service.js
│   ├── utils/                 # Utility functions
│   │   └── math.utils.js
│   ├── middlewares/           # Custom middleware
│   │   └── error.middleware.js
│   └── config/                # Configuration
│       └── env.js
├── .env
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

## Production

```bash
npm start
```

## API Endpoints

### Health Check

- **GET** `/health` - Check server health status

### BFHL API

- **GET** `/bfhl` - Get operation code
- **POST** `/bfhl` - Process data

## Environment Variables

Create a `.env` file in the root directory:

```
PORT=3000
PORT=3000
OFFICIAL_EMAIL='your email id'
GEMINI_API_KEY='your gemini key'
```

## Dependencies

- **express** - Web framework
- **dotenv** - Environment variable management
- **cors** - Cross-Origin Resource Sharing
- **axios** - HTTP client

## License

ISC
