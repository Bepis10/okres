# VAULT RAG — Guía DevOps
**Responsable:**
**Proyecto:** PPS 2026 — UNSO CIBER

---

## Comandos Docker

```bash
# Levantar todos los contenedores
docker compose up -d

# Levantar solo Postgres y Qdrant
docker compose up -d postgres qdrant

# Ver estado de los contenedores
docker compose ps

# Ver logs de un servicio
docker compose logs -f app

# Apagar todo
docker compose down

# Apagar y borrar volúmenes (cuidado: borra los datos)
docker compose down -v



---

## API Qdrant

Dentro de la red interna el app accede en `http://qdrant:6333`.

**Crear colección:**
```bash
curl -X PUT http://qdrant:6333/collections/documentos \
  -H "Content-Type: application/json" \
  -d '{"vectors": {"size": 1536, "distance": "Cosine"}}'
```

**Buscar documentos:**
```bash
curl -X POST http://qdrant:6333/collections/documentos/points/search \
  -H "Content-Type: application/json" \
  -d '{"vector": [0.1, 0.2], "limit": 5, "with_payload": true}'
```

---

## API Postgres

**Conectarse para debugging:**
```bash
docker compose exec postgres psql -U vault_user -d vault_db
```

---

## Estándares cumplidos

- ✅ OCI — URLs completas en Dockerfile y docker-compose.yml
- ✅ NIST 800-218 — Sin contraseñas hardcodeadas en el código
- ✅ NIST 800-207 — Solo el contenedor app está expuesto a internet