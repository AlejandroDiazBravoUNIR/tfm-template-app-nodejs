# tfm-template-app-nodejs

Aplicación "Hello World" en Node.js (Express) lista para desplegarse con la plataforma IDP.

- `src/config.json` y `Dockerfile` contienen `{{placeholders}}` que resuelve el autoservicio 2.
- `GET /` devuelve información del entorno; `GET /health` se usa como comprobación de salud.
- Cuando sustituyas esta aplicación por la tuya, conserva el `Dockerfile`, `package.json` (con `npm test`) y la ruta `/health`.

Pipelines: `ci-on-pr` (tests, build y Trivy) y `ci-on-push` (además publica en ECR y despliega en ECS).
