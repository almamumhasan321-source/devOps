# shiftnest-rota

Tiny rota service used to show the delivery practices in the report.
ShiftNest is a fictional start-up. The app has no third-party packages on purpose.

    npm test
    docker compose up --build --wait
    open http://localhost:3000/health     # app
    open http://localhost:9090/targets    # Prometheus
