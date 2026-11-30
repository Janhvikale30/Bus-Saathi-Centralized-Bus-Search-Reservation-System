# Bus Saathi — React frontend

React (Vite) frontend for the RedBus / Neeta Travels / Purple Travels backend.

## Run
1. Start MySQL, **NeetaTravels (9091)**, **PurpleTravels (9092)**, then **RedBus (9090)**.
2. In this folder:
   ```
   npm install
   npm run dev
   ```
3. Open http://localhost:5173  (this port is already allowed in the backend CorsConfig).

`/api/*` is proxied to `http://localhost:9090` (see `vite.config.js`), so the login session cookie works with no CORS issues.

## Logins
- **Admin:** username `admin`, password `Admin@123` (created by DataInitializer on first start)
- **Customer:** register from the customer login page.

## Screens
| Role | Screen | Backend |
|---|---|---|
| Admin | Add / edit / delete buses (ID, name, boarding, destination, fare, seats) | `POST /api/redbus/createneeta|createpurple`, `PUT /api/redbus/{neeta|purple}/update/{id}`, `DELETE /api/redbus/{neeta|purple}/delete/{id}` |
| Admin | All bookings | `GET /api/bookings` |
| Customer | All buses, search by from / to / bus ID / name | `GET /api/redbus/getAll` (filtered in the browser) |
| Customer | Seat map + book | `GET /api/bookings/seats/{id}?date=`, `POST /api/bookings` |
| Customer | Payment UI (static demo: UPI / Card / Netbanking / Wallet) | method name sent with booking |
| Customer | My bookings + cancel | `GET /api/bookings/my`, `PUT /api/bookings/{id}/cancel` |

Deploying separately from the backend? Copy `.env.example` to `.env`, set `VITE_API_URL`, and add that origin to the backend `CorsConfig`.
