# Documentación de API - Pokémon Backend

## Información General

**Base URL:** `http://localhost:3000`  
**Formato de Respuesta:** JSON  
**Autenticación:** No requerida

---

## Endpoints Principales

### Health Check

```http
GET /health
```

**Respuesta (200):**
```json
{
  "status": "ok",
  "message": "Backend funcionando correctamente"
}
```

---

### Listar Pokémon

```http
GET /api/items?limit={limit}&offset={offset}
```

**Parámetros:**
- `limit` (opcional, default: 20, min: 1, max: 100): Cantidad de registros por página
- `offset` (opcional, default: 0): Número de registros a saltar

**Respuesta (200):**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "pokeapi_id": 25,
      "name": "pikachu",
      "height": 4,
      "weight": 60,
      "base_experience": 112,
      "image_url": "https://...",
      "types": ["electric"],
      "stats": {
        "hp": 35,
        "attack": 55,
        "defense": 40,
        "special-attack": 50,
        "special-defense": 50,
        "speed": 90
      },
      "abilities": ["static", "lightning-rod"],
      "created_at": "2025-01-20T10:30:00.000Z",
      "updated_at": "2025-01-20T10:30:00.000Z"
    }
  ],
  "pagination": {
    "total": 150,
    "limit": 20,
    "offset": 0,
    "hasMore": true,
    "totalPages": 8,
    "currentPage": 1
  }
}
```

---

### Obtener Pokémon por ID

```http
GET /api/items/:id
```

**Respuesta (200):**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "pokeapi_id": 25,
    "name": "pikachu",
    "height": 4,
    "weight": 60,
    "base_experience": 112,
    "image_url": "https://...",
    "types": ["electric"],
    "stats": { ... },
    "abilities": ["static", "lightning-rod"],
    "created_at": "2025-01-20T10:30:00.000Z",
    "updated_at": "2025-01-20T10:30:00.000Z"
  }
}
```

**Error (404):**
```json
{
  "success": false,
  "message": "Pokémon no encontrado"
}
```

---

### Crear Pokémon

```http
POST /api/items
Content-Type: application/json
```

**Body:**
```json
{
  "name": "pikachu"  // o "pokeapi_id": 25 (se requiere al menos uno)
}
```

**Respuesta (201):**
```json
{
  "success": true,
  "message": "Pokémon guardado exitosamente",
  "data": { ... }
}
```

**Error (409):** El Pokémon ya existe en la base de datos  
**Error (400):** Se requiere al menos 'name' o 'pokeapi_id'

---

### Actualizar Pokémon

```http
PUT /api/items/:id
Content-Type: application/json
```

**Body (todos los campos opcionales):**
```json
{
  "name": "pikachu-actualizado",
  "height": 5,
  "weight": 65,
  "types": ["electric", "normal"],
  "stats": { ... },
  "abilities": ["static", "lightning-rod"]
}
```

**Respuesta (200):**
```json
{
  "success": true,
  "message": "Pokémon actualizado exitosamente",
  "data": { ... }
}
```

---

### Eliminar Pokémon

```http
DELETE /api/items/:id
```

**Respuesta (200):**
```json
{
  "success": true,
  "message": "Pokémon eliminado exitosamente"
}
```

---

### Buscar Pokémon

```http
GET /api/search?q={query}&limit={limit}&offset={offset}
```

**Parámetros:**
- `q` (requerido): Término de búsqueda (mín. 2 caracteres)
- `limit` (opcional, default: 20): Cantidad de resultados
- `offset` (opcional, default: 0): Número de registros a saltar

**Respuesta (200):**
```json
{
  "success": true,
  "data": [ ... ],
  "pagination": { ... }
}
```

---

## Modelos de Datos

### Pokemon

```typescript
interface Pokemon {
  id: number;
  pokeapi_id: number;
  name: string;
  height: number;              // decímetros
  weight: number;              // hectogramos
  base_experience: number;
  image_url: string;
  types: string[];
  stats: {
    hp: number;
    attack: number;
    defense: number;
    "special-attack": number;
    "special-defense": number;
    speed: number;
  };
  abilities: string[];
  created_at: string;          // ISO 8601
  updated_at: string;          // ISO 8601
}
```

### Respuesta Estándar

```typescript
interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data?: T;
  pagination?: {
    total: number;
    limit: number;
    offset: number;
    hasMore: boolean;
    totalPages: number;
    currentPage: number;
  };
  error?: string;
}
```

---

## Códigos de Respuesta

| Código | Significado           | Descripción                          |
|--------|----------------------|--------------------------------------|
| 200    | OK                   | Solicitud exitosa                    |
| 201    | Created              | Recurso creado exitosamente          |
| 400    | Bad Request          | Parámetros inválidos o faltantes     |
| 404    | Not Found            | Recurso no encontrado                |
| 409    | Conflict             | Conflicto (ej: Pokémon ya existe)   |
| 500    | Internal Server Error| Error interno del servidor           |

---

## Ejemplos de Uso

```bash
# Listar Pokémon
curl http://localhost:3000/api/items?limit=10&offset=0

# Obtener por ID
curl http://localhost:3000/api/items/1

# Crear Pokémon
curl -X POST http://localhost:3000/api/items \
  -H "Content-Type: application/json" \
  -d '{"name": "pikachu"}'

# Actualizar
curl -X PUT http://localhost:3000/api/items/1 \
  -H "Content-Type: application/json" \
  -d '{"height": 5, "weight": 70}'

# Eliminar
curl -X DELETE http://localhost:3000/api/items/1

# Buscar
curl "http://localhost:3000/api/search?q=pika"
```

---

## Notas

- Al crear un Pokémon con `POST /api/items`, el backend consulta la PokéAPI para obtener la información completa
- Todos los endpoints validan parámetros usando JSON Schema
- La paginación usa `limit` y `offset` (default: limit=20, offset=0)
- La búsqueda es case-insensitive y parcial
