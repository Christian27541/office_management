# Office API + React Frontend

This bundle contains:
- `clinicSystem/`: Spring Boot 4.1.2 / Java 17 backend source and Maven launcher scripts.
- `office-frontend/`: React source files for the Office page.

## Backend
1. Create the PostgreSQL database `clinic_db` yourself.
2. Edit `clinicSystem/src/main/resources/application.properties` with your real database username and password.
3. From `clinicSystem`, run `mvnw.cmd -q compile` on Windows or `./mvnw -q compile` on macOS/Linux.
4. Start with `mvnw.cmd spring-boot:run` on Windows or `./mvnw spring-boot:run` elsewhere.

## Frontend
1. Run `npm create vite@latest office-frontend -- --template react`.
2. Enter the generated folder and run `npm install` then `npm install axios`.
3. Replace the generated `src` folder with the `office-frontend/src` folder in this bundle.
4. Keep the generated `package.json` and `vite.config.js` unchanged.
5. Run `npm run dev`.

No database creation, deletion, or reset command is included.
