# clinicSystem - Office API

## Requirements
- Java 17
- PostgreSQL running on localhost:5432
- A PostgreSQL database named `clinic_db` that you create yourself

Edit `src/main/resources/application.properties` and replace `YOUR_DB_USERNAME`
and `YOUR_DB_PASSWORD` with your PostgreSQL credentials.

## Compile and run
Windows:
```powershell
.\mvnw.cmd -q compile
.\mvnw.cmd spring-boot:run
```

macOS/Linux:
```bash
chmod +x mvnw
./mvnw -q compile
./mvnw spring-boot:run
```

The API runs at http://localhost:8080/api/offices.

## API tests

PowerShell (run after the application starts):
```powershell
# Save
Invoke-RestMethod -Method Post -Uri "http://localhost:8080/api/offices/save" -ContentType "application/json" -Body '{"name":"Accounts","officeNumber":"OFF-001"}'

# List all
Invoke-RestMethod -Method Get -Uri "http://localhost:8080/api/offices/all"

# Delete
Invoke-RestMethod -Method Delete -Uri "http://localhost:8080/api/offices/delete/OFF-001"
```

curl:
```bash
# Save
curl -i -X POST "http://localhost:8080/api/offices/save" -H "Content-Type: application/json" -d '{"name":"Accounts","officeNumber":"OFF-001"}'

# List all
curl -i "http://localhost:8080/api/offices/all"

# Delete
curl -i -X DELETE "http://localhost:8080/api/offices/delete/OFF-001"
```

The project uses `spring.jpa.hibernate.ddl-auto=update`; it does not create or drop
the PostgreSQL database. Do not run database reset commands.
