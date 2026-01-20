# Arquitectura del Sistema - Pokémon App

## Tabla de Contenidos

1. [Visión General](#visión-general)
2. [Diagrama de Arquitectura](#diagrama-de-arquitectura)
3. [Componentes del Sistema](#componentes-del-sistema)
4. [Flujo de Datos](#flujo-de-datos)
5. [Stack Tecnológico](#stack-tecnológico)
6. [Patrones de Diseño](#patrones-de-diseño)
7. [Seguridad](#seguridad)
8. [Escalabilidad](#escalabilidad)

---

## Visión General

Esta aplicación es un sistema full-stack para gestionar información de Pokémon, integrado con la API pública de PokéAPI. La arquitectura sigue un patrón de **arquitectura de tres capas** (3-tier architecture) con separación clara de responsabilidades.

### Objetivos de Diseño

- **Modularidad:** Componentes desacoplados y reutilizables
- **Mantenibilidad:** Código limpio y bien documentado
- **Escalabilidad:** Preparado para crecer en funcionalidad y usuarios
- **Rendimiento:** Optimizado para respuestas rápidas
- **Testabilidad:** Diseñado para facilitar pruebas automatizadas

---

## Diagrama de Arquitectura

### Arquitectura de Alto Nivel

```
┌─────────────────────────────────────────────────────────────────────┐
│                          CAPA DE CLIENTE                            │
│                         (Frontend - React)                          │
├─────────────────────────────────────────────────────────────────────┤
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐             │
│  │   UI Layer   │  │  Components  │  │    Hooks     │             │
│  │   (Views)    │  │   (Reusable) │  │  (Custom)    │             │
│  └──────────────┘  └──────────────┘  └──────────────┘             │
│         │                  │                  │                     │
│         └──────────────────┴──────────────────┘                     │
│                          │                                          │
│                  ┌───────▼────────┐                                 │
│                  │  State Manager │                                 │
│                  │   (Context API) │                                 │
│                  └───────┬────────┘                                 │
│                          │                                          │
│                  ┌───────▼────────┐                                 │
│                  │  API Services  │                                 │
│                  │                │                                 │
│                  └───────┬────────┘                                 │
└──────────────────────────┼──────────────────────────────────────────┘
                           │
                           │ HTTP/REST (JSON)
                           │
┌──────────────────────────▼──────────────────────────────────────────┐
│                       CAPA DE APLICACIÓN                            │
│                      (Backend - Fastify)                            │
├─────────────────────────────────────────────────────────────────────┤
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐             │
│  │    Routes    │→ │ Controllers  │→ │   Services   │             │
│  │  (Endpoints) │  │  (Handlers)  │  │  (Business)  │             │
│  └──────────────┘  └──────────────┘  └──────┬───────┘             │
│         │                                    │                      │
│  ┌──────▼──────┐                    ┌────────▼────────┐            │
│  │ Middlewares │                    │  External APIs  │            │
│  │  (CORS,     │                    │   (PokéAPI)     │            │
│  │   Logger)   │                    └─────────────────┘            │
│  └─────────────┘                                                    │
│         │                                                           │
│  ┌──────▼───────────────────────────────────────┐                  │
│  │            Plugin System                     │                  │
│  │        (Error Handler, Validators)           │                  │
│  └──────────────────────────────────────────────┘                  │
└──────────────────────────┬──────────────────────────────────────────┘
                           │
                           │ SQL Queries (pg)
                           │
┌──────────────────────────▼──────────────────────────────────────────┐
│                        CAPA DE DATOS                                │
│                      (PostgreSQL 14+)                               │
├─────────────────────────────────────────────────────────────────────┤
│  ┌──────────────────────────────────────────────────────────┐      │
│  │                     Tablas Principales                   │      │
│  │  • pokemon (info básica)                                 │      │
│  │  • types (normalizada)                                   │      │
│  │  • abilities (normalizada)                               │      │
│  │  • stats (normalizada)                                   │      │
│  └──────────────────────────────────────────────────────────┘      │
│                                                                     │
│  ┌──────────────────────────────────────────────────────────┐      │
│  │                   Tablas de Relación                     │      │
│  │  • pokemon_types (M:M)                                   │      │
│  │  • pokemon_abilities (M:M)                               │      │
│  │  • pokemon_stats (M:M con valores)                       │      │
│  └──────────────────────────────────────────────────────────┘      │
│                                                                     │
│  ┌──────────────────────────────────────────────────────────┐      │
│  │            Stored Procedures & Functions                 │      │
│  │  • get_pokemon_list()                                    │      │
│  │  • get_pokemon_by_id()                                   │      │
│  │  • create_pokemon()                                      │      │
│  │  • update_pokemon()                                      │      │
│  │  • delete_pokemon()                                      │      │
│  │  • search_pokemon_by_name()                              │      │
│  └──────────────────────────────────────────────────────────┘      │
│                                                                     │
│  ┌──────────────────────────────────────────────────────────┐      │
│  │                  Índices & Constraints                   │      │
│  │  • Índices en columnas de búsqueda frecuente             │      │
│  │  • Foreign keys con CASCADE                              │      │
│  │  • Unique constraints                                    │      │
│  │  • Triggers (updated_at automático)                      │      │
│  └──────────────────────────────────────────────────────────┘      │
└─────────────────────────────────────────────────────────────────────┘
```

### Diagrama de Integración con Servicios Externos

```
┌──────────────────┐
│   Frontend       │
│   (React App)    │
└────────┬─────────┘
         │
         │ HTTP REST
         │
┌────────▼─────────┐         ┌──────────────────┐
│   Backend API    │────────>│   PokéAPI        │
│   (Fastify)      │ HTTP    │  (External API)  │
└────────┬─────────┘         └──────────────────┘
         │
         │ PostgreSQL
         │ Protocol
         │
┌────────▼─────────┐
│   PostgreSQL     │
│   (Database)     │
└──────────────────┘
```

---

## Componentes del Sistema

### 1. Frontend (Cliente)

**Tecnología:** React 18+ con TypeScript

**Responsabilidades:**
- Presentación de la interfaz de usuario
- Gestión del estado local de la aplicación
- Validación de formularios en el lado del cliente
- Comunicación con el backend mediante HTTP
- Renderizado condicional y optimizado

---

### 2. Backend (Servidor API)

**Tecnología:** Node.js + Fastify + TypeScript

**Responsabilidades:**
- Exposición de API RESTful
- Validación de requests (esquemas JSON Schema)
- Lógica de negocio
- Gestión de errores centralizada
- Integración con PokéAPI
- Acceso a base de datos

**Estructura de Carpetas:**
```
backend/
├── src/
│   ├── config/            # Configuración
│   │   ├── database.ts    # Pool de conexiones PostgreSQL
│   │   └── logger.ts      # Winston logger
│   ├── controllers/       # Controladores de rutas
│   │   └── pokemon.controller.ts
│   ├── services/          # Lógica de negocio
│   │   ├── pokemon.service.ts
│   │   └── pokeapi.service.ts
│   ├── models/            # Modelos de datos
│   │   └── pokemon.model.ts
│   ├── routes/            # Definición de rutas
│   │   └── pokemon.routes.ts
│   ├── middlewares/       # Middlewares personalizados
│   │   └── validation.ts
│   ├── plugins/           # Plugins de Fastify
│   │   └── errorHandler.ts
│   └── index.ts           # Punto de entrada
```

**Capas del Backend:**

1. **Capa de Rutas (Routes):**
   - Define los endpoints HTTP
   - Asocia URLs con controladores
   - Aplica validación mediante esquemas

2. **Capa de Controladores (Controllers):**
   - Maneja las requests HTTP
   - Valida parámetros de entrada
   - Llama a servicios
   - Formatea respuestas

3. **Capa de Servicios (Services):**
   - Contiene la lógica de negocio
   - Interactúa con la base de datos
   - Llama a APIs externas
   - Maneja transacciones

4. **Capa de Modelos (Models):**
   - Define estructuras de datos
   - Maneja consultas SQL
   - Mapea resultados de BD a objetos

**Plugins y Middlewares:**
- **CORS:** Permite requests desde el frontend
- **Logger:** Registra todas las requests y errores
- **Error Handler:** Manejo centralizado de errores
- **Validation:** Validación automática con JSON Schema

---

### 3. Base de Datos (PostgreSQL)

**Tecnología:** PostgreSQL 14+

**Responsabilidades:**
- Almacenamiento persistente de datos
- Integridad referencial
- Optimización de consultas
- Triggers y stored procedures

**Diseño de Base de Datos:**

#### Modelo de Datos Normalizado

```
┌─────────────────────┐
│      pokemon        │
├─────────────────────┤
│ id (PK)             │
│ pokeapi_id (UNIQUE) │
│ name                │
│ height              │
│ weight              │
│ base_experience     │
│ image_url           │
│ created_at          │
│ updated_at          │
└─────────────────────┘
         │
         │ 1:M
         │
    ┌────┴────┬────────────┬──────────────┐
    │         │            │              │
┌───▼──────┐ ┌▼──────────┐ ┌▼────────────┐│
│ pokemon_ │ │ pokemon_  │ │ pokemon_    ││
│  types   │ │ abilities │ │  stats      ││
├──────────┤ ├───────────┤ ├─────────────┤│
│ id (PK)  │ │ id (PK)   │ │ id (PK)     ││
│ poke..id │ │ poke..id  │ │ pokemon_id  ││
│ type_id  │ │ abil..id  │ │ stat_id     ││
│          │ │           │ │ base_value  ││
└────┬─────┘ └─────┬─────┘ └──────┬──────┘│
     │M:1         M│:1           M│:1      │
     │             │              │        │
┌────▼────┐  ┌─────▼──────┐ ┌────▼──────┐ │
│  types  │  │ abilities  │ │   stats   │ │
├─────────┤  ├────────────┤ ├───────────┤ │
│ id (PK) │  │ id (PK)    │ │ id (PK)   │ │
│ name    │  │ name       │ │ name      │ │
└─────────┘  └────────────┘ └───────────┘ │
```

**Ventajas de este Diseño:**
- **Normalización:** Elimina redundancia de datos
- **Flexibilidad:** Fácil añadir nuevos tipos/habilidades
- **Integridad:** Foreign keys garantizan consistencia
- **Rendimiento:** Índices optimizan búsquedas

**Stored Procedures Principales:**

| Función                     | Propósito                                    |
|----------------------------|----------------------------------------------|
| `get_pokemon_list()`       | Lista paginada con todas las relaciones      |
| `get_pokemon_by_id()`      | Obtiene Pokémon completo por ID              |
| `search_pokemon_by_name()` | Búsqueda case-insensitive por nombre         |
| `create_pokemon()`         | Inserta Pokémon con todas sus relaciones     |
| `update_pokemon()`         | Actualiza Pokémon y relaciones               |
| `delete_pokemon()`         | Elimina Pokémon (CASCADE en relaciones)      |
| `count_pokemon()`          | Cuenta total de registros                    |

---

## Flujo de Datos

### Flujo de Creación de Pokémon

```
1. Usuario → 2. Frontend → 3. Backend → 4. PokéAPI → 5. Backend → 6. BD → 7. Backend → 8. Frontend → 9. Usuario
   (Input)    (Validate)   (Receive)    (Fetch)     (Process)   (Save)   (Response)  (Update)    (Display)

Detalle:
1. Usuario ingresa nombre o ID de Pokémon en formulario
2. Frontend valida el input y envía POST /api/items
3. Backend recibe request y valida con JSON Schema
4. Backend consulta PokéAPI para obtener datos completos
5. Backend procesa la respuesta de PokéAPI
6. Backend ejecuta stored procedure create_pokemon() en PostgreSQL
7. Base de datos retorna el Pokémon creado
8. Backend formatea respuesta y la envía al frontend
9. Frontend actualiza la UI mostrando el nuevo Pokémon
```

### Flujo de Lectura (Lista con Paginación)

```
1. Usuario → 2. Frontend → 3. Backend → 4. BD → 5. Backend → 6. Frontend → 7. Usuario
   (Click)     (Request)    (Validate)   (Query)  (Format)    (Render)     (View)

Detalle:
1. Usuario hace clic en "Siguiente página"
2. Frontend calcula offset y envía GET /api/items?limit=20&offset=20
3. Backend valida parámetros de paginación
4. Backend ejecuta get_pokemon_list(20, 20) en PostgreSQL
5. PostgreSQL ejecuta JOIN con tablas relacionadas y retorna datos
6. Backend formatea respuesta con datos + metadata de paginación
7. Frontend renderiza la lista de Pokémon
```

### Flujo de Búsqueda

```
1. Usuario → 2. Frontend → 3. Backend → 4. BD → 5. Backend → 6. Frontend → 7. Usuario
   (Type)      (Debounce)   (Receive)    (Search)  (Format)    (Display)    (View)

Detalle:
1. Usuario escribe "pika" en el campo de búsqueda
2. Frontend espera 300ms (debounce) y envía GET /api/search?q=pika
3. Backend valida que 'q' tenga al menos 1 carácter
4. Backend ejecuta search_pokemon_by_name('pika', 20, 0)
5. PostgreSQL busca con LIKE '%pika%' (case-insensitive)
6. Backend retorna resultados + info de paginación
7. Frontend muestra resultados en tiempo real
```

---

## Stack Tecnológico

### Frontend

| Tecnología         | Versión | Propósito                          |
|--------------------|---------|------------------------------------|


### Backend

| Tecnología         | Versión | Propósito                          |
|--------------------|---------|------------------------------------|
| Node.js            | 20+     | Runtime JavaScript                 |
| Fastify            | 4+      | Framework web de alta performance  |
| TypeScript         | 5+      | Tipado estático                    |
| PostgreSQL         | 14+     | Base de datos relacional           |
| pg (node-postgres) | 8+      | Driver PostgreSQL                  |
| Axios              | 1.6+    | Cliente HTTP (para PokéAPI)        |
| Winston            | 3+      | Logger                             |
| dotenv             | 16+     | Gestión de variables de entorno    |
| Jest               | 29+     | Testing framework                  |
| ESLint             | 8+      | Linter                             |
| Prettier           | 3+      | Formateador de código              |

### Base de Datos

| Tecnología         | Versión | Propósito                          |
|--------------------|---------|------------------------------------|
| PostgreSQL         | 14+     | Sistema de gestión de BD           |
| SQL                | -       | Lenguaje de consultas              |
| PL/pgSQL           | -       | Lenguaje procedural                |

---

## Patrones de Diseño

### 1. Patrón MVC (Model-View-Controller)

Aunque Fastify no es estrictamente MVC, se implementa una variante:

- **Model:** Capa de acceso a datos (models/)
- **View:** Frontend React (separado)
- **Controller:** Controladores que manejan requests (controllers/)

### 2. Repository Pattern

Los modelos actúan como repositorios que encapsulan el acceso a datos:

```typescript
// pokemon.model.ts
class PokemonModel {
  async findAll(limit: number, offset: number) { ... }
  async findById(id: number) { ... }
  async create(data: PokemonData) { ... }
  async update(id: number, data: Partial<PokemonData>) { ... }
  async delete(id: number) { ... }
}
```

### 3. Service Layer Pattern

La lógica de negocio está separada en servicios:

```typescript
// pokemon.service.ts
class PokemonService {
  async fetchFromPokeAPI(identifier: string | number) { ... }
  async savePokemon(pokemonData: PokemonData) { ... }
  async validatePokemon(data: any) { ... }
}
```

### 4. Dependency Injection

Fastify usa decorators para registrar dependencias.

### 5. Error Handling Pattern

Manejo centralizado de errores mediante plugin personalizado.

### 6. Singleton Pattern

Pool de conexiones a base de datos (una sola instancia compartida).

---

## Seguridad

### Implementadas

1. **Validación de Input:**
   - Todos los endpoints usan JSON Schema
   - Previene inyección SQL mediante consultas parametrizadas

2. **CORS Configurado:**
   - Headers configurados apropiadamente

3. **Manejo de Errores Seguro:**
   - No expone stack traces en producción

4. **Variables de Entorno:**
   - Credenciales en archivo .env (no en repositorio)

---

## Escalabilidad

### Estrategias Implementadas

1. **Paginación**
2. **Índices en BD**
3. **Connection Pooling**
4. **Stored Procedures**

---

**Versión:** 1.0.0  
**Última actualización:** 2025-01-20  
**Autor:** William Limachi
