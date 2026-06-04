

• Instrucciones paso a paso para instalar dependencias

    1 .- Instalar docker 
    2 .- Consola:
        docker compose build --no-cache
        docker compose up

• Comando(s) para levantar el backend
    docker build -t backend .
    docker run -p 8080:8080 backend

• Comando(s) para levantar el frontend
    docker build -t front .
    docker run -p 3000:5173 front

• Variables de entorno de ejemplo (.env.example)

    Backend: 
    JWT_SECRET=qPIMEtTzsFr0Ef9jQhDEtmOLTSbPktgjk08ophikKVVlsVTIqI
    JWT_REFRESH_SECRET=2AKMCEg3cKLMsL89Mw3xLb6P4tdS9RveqdD9dPqhHVknWzS4Fy
    DB_URL=mongodb+srv://carlosjavierarizaperez_db_user:o4rEGDAikASQhrcT@test.pyhkmic.mongodb.net/?appName=Test
    PORT=8080

    frontend
    VITE_API_URL=http://localhost:8080

• Descripcion breve de las decisiones tecnicas tomadas

    Backend: Últimamente he estado desarrollando con Python, aunque no es mi fuerte (Go, Rust). Puedo determinar que cumple con los requerimientos planteados al usar FastAPI, MongoDB.


    Front: En este caso diría que React + con fetch, almacenamiento en localStorage y Vite.

    curls usados
    
    curl -X POST http://localhost:8080/auth/login \
    -H "Content-Type: application/json" \
    -d '{
    "username":"admin",
    "password":"1234"
    }'

    curl -X POST http://localhost:8080/auth/refresh \
    -H "Content-Type: application/json" \
    -d "{
    \"refresh_token\":\"$REFRESH\"
    }"

    curl -X POST http://localhost:8080/numbers \
    -H "Authorization: Bearer $TOKEN" \
    -H "Content-Type: application/json" \
    -d '{
    "value":42
    }'

    curl -X GET \
    "http://localhost:8080/numbers?page=1&limit=10" \
    -H "Authorization: Bearer $TOKEN"

    curl -X GET \
    http://localhost:8080/numbers/ID_AQUI \
    -H "Authorization: Bearer $TOKEN"

    curl -X PUT \
    http://localhost:8080/numbers/ID_AQUI \
    -H "Authorization: Bearer $TOKEN" \
    -H "Content-Type: application/json" \
    -d '{
    "value":999
    }'

    curl -X DELETE \
    http://localhost:8080/numbers/ID_AQUI \
    -H "Authorization: Bearer $TOKEN"

    curl -X GET \
    http://localhost:8080/stats \
    -H "Authorization: Bearer $TOKEN"
    
