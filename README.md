# Smart Irrigation Server

Backend application for the Smart Irrigation System. This server acts as the central orchestration unit, running on a Raspberry Pi to manage communication between the user interface and the physical IoT device (ESP32).

It handles business logic, state synchronization via WebSockets, and connectivity with ESP32 microcontroller.

## Project Ecosystem

This repository acts as the core logic layer. The complete system consists of three distinct parts:

-   **Backend (This Repo):** Node.js/Express server handling API requests and WebSocket events.
-   **Frontend:** React web application for control and monitoring [https://github.com/pruden96/home-watering-system-frontend].
-   **IoT Firmware:** C++ code running on ESP32 units for valve execution [https://github.com/pruden96/home-watering-system-ESP32].

## Features

-   **RESTful API:** Provides endpoints for the frontend to fetch history, configuration, and trigger manual actions.
-   **WebSocket Server:** Uses Socket.io to broadcast real-time state changes (e.g., "Watering", "Idle") to all connected clients instantly.
-   **Device Communication:** Manages HTTP requests to/from ESP32 devices to execute physical irrigation commands.
-   **Error Handling:** Robust middleware to handle device timeouts or connection failures.

## Tech Stack

-   **Runtime:** Node.js
-   **Framework:** Express.js
-   **Language:** TypeScript
-   **Real-time Engine:** Socket.io
-   **Deployment Environment:** Raspberry Pi (Linux)

## Getting Started

### Prerequisites

-   Node.js (v18 or higher)
-   npm

### Installation

1.  Clone the repository:

    ```bash
    git clone https://github.com/pruden96/home-watering-system-backend.git
    cd home-watering-system-backend
    ```

2.  Install dependencies:
    ```bash
    npm install
    ```

### Configuration (.env)

Create a `.env` file in the root directory based on the example below.

```ini
# .env example

# Server Port
PORT=3000

# CORS Configuration (Allow frontend connections)
# If running locally, likely localhost. If on RPi, the IP of the device accessing it.
CORS_ORIGIN=http://localhost:5173,[http://192.168.1.](http://192.168.1.)X:5173

# ESP32 Configuration
# Static IP of the ESP32 device in the network
BASE_URL=[http://192.168.1.X:Y]
```
