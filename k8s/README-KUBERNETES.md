# VAULT RAG — Guía Kubernetes
---

Esta carpeta contiene los archivos de Kubernetes para desplegar el proyecto VAULT RAG en el servidor de la facultad con 1600 usuarios.

---

## Arquitectura

| Contenedor | Tipo de Service | Expuesto a internet |
|---|---|---|
| app | LoadBalancer | ✅ Sí — puerto 3000 |
| postgres | ClusterIP | ❌ No — solo red interna |
| qdrant | ClusterIP | ❌ No — solo red interna |

---

## Requisitos

- minikube instalado
- kubectl instalado
- Docker Desktop corriendo

---

## Comandos

**Iniciar Kubernetes:**
```bash
minikube start --driver=docker
```

**Desplegar los 3 contenedores:**
```bash
kubectl apply -f ~/k8s-vault/
```

**Ver estado de los contenedores:**
```bash
kubectl get pods
```

**Ver servicios y puertos:**
```bash
kubectl get services
```

**Apagar todo:**
```bash
kubectl delete -f ~/k8s-vault/
```

---

## Estándares cumplidos

- ✅ OCI — URLs completas en todos los archivos
- ✅ NIST 800-207 — Solo app expuesto a internet via LoadBalancer
- ✅ NIST 800-218 — Postgres y Qdrant aislados en red interna