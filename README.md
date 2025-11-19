# Weather Forecasting App - Server Documentation

## Overview
The Weather Forecasting App is a modular weather forecasting system that provides real-time weather updates through an interactive user interface. This server-side application is built using Node.js and Express, and it integrates with MongoDB to store user preferences for faster data access.

## Features
- Real-time weather data fetching from external APIs.
- User preference management for personalized weather updates.
- RESTful API endpoints for weather data and user preferences.
- Caching mechanism to improve performance and reduce API calls.

## Project Structure
```
server
├── src
│   ├── index.js               # Entry point for the server application
│   ├── controllers            # Contains request handling logic
│   │   └── weatherController.js
│   ├── routes                 # Defines API routes
│   │   └── weatherRoutes.js
│   ├── services               # Business logic for weather and user preferences
│   │   ├── weatherService.js
│   │   └── userPrefService.js
│   ├── models                 # Mongoose models for MongoDB
│   │   └── UserPreference.js
│   ├── config                 # Configuration files
│   │   └── db.js
│   └── utils                  # Utility functions
│       └── cache.js
├── package.json               # Server dependencies and scripts
└── README.md                  # Documentation for the server-side application
```

## Installation
1. Clone the repository:
   ```
   git clone <repository-url>
   ```
2. Navigate to the server directory:
   ```
   cd server
   ```
3. Install the dependencies:
   ```
   npm install
   ```

## Configuration
- Create a `.env` file in the server directory based on the `.env.example` file provided.
- Set the necessary environment variables for database connection and API keys.

## Running the Server
To start the server, run the following command:
```
npm start
```
The server will run on the specified port (default is 5000).

## API Endpoints
- **GET /api/weather**: Fetches weather data for a specified city.
- **POST /api/preferences**: Saves user preferences to the database.
- **GET /api/preferences**: Retrieves user preferences from the database.

## Contributing
Contributions are welcome! Please submit a pull request or open an issue for any enhancements or bug fixes.

## License
This project is licensed under the MIT License. See the LICENSE file for details.