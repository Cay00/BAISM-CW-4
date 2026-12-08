
# MobileSecLab — Android (Kotlin) dynamic analysis playground

**Flavors**
- lab: BASE_URL=http://10.0.2.2:8080, user CA trusted (easy MITM)
- resilient: BASE_URL=https://postman-echo.com, WRONG pins (bypass exercise)

## Start
1) Open in Android Studio (it will sync dependencies).
2) Optional: `cd server && python3 server.py` for local endpoints and use `labDebug`.
3) Build & run `labDebug` or `resilientDebug`.
