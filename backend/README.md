# Backend API - Pokémon

Backend desarrollado con Node.js, **Fastify**, TypeScript, **PostgreSQL Stored Procedures** y PostgreSQL para consumir la PokéAPI y persistir datos.

## Stack Tecnológico

- **Runtime**: Node.js
- **Framework**: Fastify (alta performance, validación integrada)
- **Lenguaje**: TypeScript
- **Acceso a Datos**: Stored Procedures/Functions de PostgreSQL (buena práctica profesional)
- **Base de Datos**: PostgreSQL
- **API Externa**: [PokéAPI](https://pokeapi.co/)
- **Testing**: Jest
- **Logging**: Winston

## ¿Por qué PokéAPI?

La elección de **PokéAPI** como API pública se fundamenta en los siguientes criterios técnicos:

1. **Sin autenticación**: No requiere API key ni registro, simplifica el desarrollo
2. **Bien documentada**: Documentación completa en https://pokeapi.co/docs/v2
3. **Datos estructurados en JSON**: Información rica y bien formateada
4. **Endpoints útiles**: Permite listar, buscar y obtener detalles
5. **Consumo gratuito**: Sin límites estrictos para desarrollo y producción
6. **Popular y estable**: Buena disponibilidad y tiempo de actividad
7. **Casos de uso apropiados**: Permite implementar consumo de API externa, transformación de datos y persistencia

**URL**: https://pokeapi.co/api/v2

## ¿Por qué Fastify?

Fastify fue elegido sobre Express por las siguientes razones:

1. **Rendimiento Superior**: Fastify es hasta 2x más rápido que Express gracias a su arquitectura optimizada
2. **Validación Integrada**: Validación automática de requests usando JSON Schema, sin necesidad de librerías adicionales (Joi, Zod)
3. **TypeScript First**: Mejor soporte nativo para TypeScript y tipado fuerte
4. **Logging**: Sistema de logging con Winston
5. **Plugin System**: Arquitectura basada en plugins que facilita la modularidad
6. **Moderno y Activo**: Framework activamente mantenido con mejoras constantes
7. **Schema Validation**: Validación automática de parámetros, query strings y body requests

## ¿Por qué PostgreSQL?

La elección de PostgreSQL sobre MySQL se fundamenta en:

1. **Soporte avanzado para Stored Procedures**: PostgreSQL ofrece PL/pgSQL, un lenguaje procedural completo que permite implementar lógica compleja directamente en la base de datos.

2. **Tipos de datos avanzados**: Soporte nativo para JSONB, arrays y tipos personalizados. En este proyecto se utiliza JSONB en las stored functions para agregar relaciones normalizadas en formato JSON, manteniendo la normalización en las tablas pero facilitando el consumo desde la API.

3. **Integridad referencial robusta**: Implementación completa de foreign keys con múltiples opciones de CASCADE para control fino de la integridad de datos.

4. **Diseño normalizado**: Esquema en 3NF con tablas separadas y relaciones apropiadas que eliminan redundancia.

5. **Relaciones muchos-a-muchos**: Implementación eficiente de relaciones complejas mediante tablas intermedias con índices optimizados.

6. **Índices avanzados**: Múltiples tipos de índices (B-tree, Hash, GiST, GIN) para optimizar diferentes tipos de consultas.

7. **Rendimiento y escalabilidad**: Optimizado para cargas de trabajo complejas y grandes volúmenes de datos.

8. **Open source**: Sin costos de licencia, con comunidad activa y documentación exhaustiva.

9. **Concurrencia**: Multi-Version Concurrency Control (MVCC) permite múltiples transacciones simultáneas sin bloqueos excesivos.

10. **Estándares SQL**: Sigue más de cerca los estándares SQL que MySQL, facilitando portabilidad y mantenimiento.

## ¿Por qué Stored Procedures/Functions?

Las Stored Procedures/Functions fueron elegidas para el acceso a datos siguiendo **buenas prácticas profesionales**:

1. **Encapsulación de Lógica**: Toda la lógica de acceso a datos está centralizada en la base de datos
2. **Sin SQL Crudo en Código**: El código de aplicación solo llama funciones, no ejecuta SQL directo
3. **Rendimiento Optimizado**: Las funciones se ejecutan en el servidor de BD, reduciendo tráfico de red
4. **Transacciones Nativas**: Las funciones manejan transacciones automáticamente
5. **Reutilización**: Las funciones pueden ser usadas desde múltiples aplicaciones
6. **Seguridad**: Control de acceso a nivel de base de datos
7. **Mantenibilidad**: Cambios en la lógica de datos no requieren cambios en el código de aplicación
8. **Buenas Prácticas**: Demuestra conocimiento avanzado de PostgreSQL y arquitectura de bases de datos

Estas características demuestran conocimiento de tecnologías modernas y enfoque en rendimiento, calidad de código y mejores prácticas.

## Requisitos Previos

- Node.js 18+ instalado
- PostgreSQL 12+ instalado y corriendo
- npm o yarn

## Instalación

1. **Instalar dependencias**:
```bash
cd backend
npm install
```

2. **Configurar variables de entorno**:
```bash
cp env.example .env
```

Editar el archivo `.env` con tus credenciales de PostgreSQL:
```env
PORT=3000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=pokemon_db
DB_USER=postgres
DB_PASSWORD=tu_password
POKEAPI_BASE_URL=https://pokeapi.co/api/v2
NODE_ENV=development
```

3. **Crear la base de datos**:
```sql
CREATE DATABASE pokemon_db;
```

4. **Ejecutar el script de inicialización** (crea tablas y stored procedures):
```bash
psql -U postgres -d pokemon_db -f ../database/init.sql
```

O desde psql:
```bash
psql -U postgres
\c pokemon_db
\i ../database/init.sql
```

## Ejecución

### Modo desarrollo (con hot-reload):
```bash
npm run dev
```

### Modo producción:
```bash
npm run build
npm start
```

El servidor estará disponible en `http://localhost:3000`

## Documentación de Endpoints

**Documentación completa disponible en**: [../docs/api.md](../docs/api.md)

**Nota**: Una vez que el servidor esté corriendo, puedes visitar `GET http://localhost:3000/api` para ver la documentación interactiva completa de todos los endpoints con ejemplos y respuestas.

## Endpoints de la API

Para documentación detallada con ejemplos completos de request/response, ver [../docs/api.md](../docs/api.md).

### Health Check

- **GET** `/health`
  - **Descripción**: Verifica que el servidor esté funcionando correctamente
  - **Parámetros**: Ninguno
  - **Ejemplo**: `GET http://localhost:3000/health`
  - **Respuesta exitosa (200)**:
    ```json
    {
      "status": "ok",
      "message": "Backend funcionando correctamente"
    }
    ```

### Items (Registros)

#### Listar todos los registros

- **GET** `/api/items`
  - **Descripción**: Lista todos los registros guardados con paginación
  - **Query Parameters**:
    - `limit` (opcional, default: 20, min: 1, max: 100): Número de registros por página
    - `offset` (opcional, default: 0, min: 0): Número de registros a saltar
  - **Ejemplo**: `GET http://localhost:3000/api/items?limit=10&offset=0`
  - **Respuesta exitosa (200)**:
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
          "stats": { "hp": 35, "attack": 55, ... },
          "abilities": ["static", "lightning-rod"],
          "created_at": "2024-01-20T...",
          "updated_at": "2024-01-20T..."
        }
      ],
      "pagination": {
        "total": 50,
        "limit": 10,
        "offset": 0,
        "hasMore": true,
        "totalPages": 5,
        "currentPage": 1
      }
    }
    ```

#### Obtener un registro por ID

- **GET** `/api/items/:id`
  - **Descripción**: Obtiene un registro específico por su ID en la base de datos
  - **Parámetros de ruta**:
    - `id` (requerido): ID numérico del registro
  - **Ejemplo**: `GET http://localhost:3000/api/items/1`
  - **Respuesta exitosa (200)**:
    ```json
    {
      "success": true,
      "data": {
        "id": 1,
        "pokeapi_id": 25,
        "name": "pikachu",
        ...
      }
    }
    ```
  - **Error (404)**: Si el registro no existe
    ```json
    {
      "success": false,
      "error": {
        "message": "Pokémon no encontrado"
      }
    }
    ```

#### Crear un nuevo registro

- **POST** `/api/items`
  - **Descripción**: Guarda un nuevo registro obteniendo los datos desde PokéAPI
  - **Body** (JSON): Se requiere al menos uno de los siguientes campos:
    - `name` (string, opcional): Nombre del Pokémon
    - `pokeapi_id` (number, opcional): ID del Pokémon en PokéAPI
  - **Nota**: Si ambos campos están presentes, deben referirse al mismo Pokémon (se valida la consistencia)
  - **Ejemplos de body**:
    ```json
    { "name": "pikachu" }
    ```
    ```json
    { "pokeapi_id": 25 }
    ```
    ```json
    { "name": "charizard", "pokeapi_id": 6 }
    ```
  - **Ejemplo**: `POST http://localhost:3000/api/items`
  - **Respuesta exitosa (201)**:
    ```json
    {
      "success": true,
      "message": "Pokémon guardado exitosamente",
      "data": {
        "id": 1,
        "pokeapi_id": 25,
        "name": "pikachu",
        ...
      }
    }
    ```
  - **Error (400)**: Si no se proporciona ningún campo o los campos no coinciden
  - **Error (404)**: Si el Pokémon no existe en PokéAPI
  - **Error (409)**: Si el Pokémon ya está guardado en la base de datos

#### Actualizar un registro

- **PUT** `/api/items/:id`
  - **Descripción**: Actualiza un registro existente
  - **Parámetros de ruta**:
    - `id` (requerido): ID numérico del registro a actualizar
  - **Body** (JSON): Campos opcionales a actualizar:
    - `name` (string, opcional)
    - `height` (number, opcional)
    - `weight` (number, opcional)
    - `base_experience` (number, opcional)
    - `image_url` (string, opcional)
    - `types` (array<string>, opcional)
    - `stats` (object, opcional)
    - `abilities` (array<string>, opcional)
  - **Ejemplo**: `PUT http://localhost:3000/api/items/1`
  - **Ejemplo de body**:
    ```json
    {
      "name": "nuevo-nombre",
      "height": 10
    }
    ```
  - **Respuesta exitosa (200)**:
    ```json
    {
      "success": true,
      "message": "Pokémon actualizado exitosamente",
      "data": {
        "id": 1,
        ...
      }
    }
    ```
  - **Error (400)**: Si el body está vacío o los datos son inválidos
  - **Error (404)**: Si el registro no existe

#### Eliminar un registro

- **DELETE** `/api/items/:id`
  - **Descripción**: Elimina un registro de la base de datos
  - **Parámetros de ruta**:
    - `id` (requerido): ID numérico del registro a eliminar
  - **Ejemplo**: `DELETE http://localhost:3000/api/items/1`
  - **Respuesta exitosa (200)**:
    ```json
    {
      "success": true,
      "message": "Pokémon eliminado exitosamente"
    }
    ```
  - **Error (404)**: Si el registro no existe

### Búsqueda

#### Buscar registros por nombre

- **GET** `/api/search`
  - **Descripción**: Busca registros por nombre (búsqueda case-insensitive, parcial)
  - **Query Parameters**:
    - `q` (requerido, min: 2 caracteres): Término de búsqueda
    - `limit` (opcional, default: 20, min: 1, max: 100): Número de resultados por página
    - `offset` (opcional, default: 0, min: 0): Número de resultados a saltar
  - **Ejemplo**: `GET http://localhost:3000/api/search?q=pika&limit=10&offset=0`
  - **Respuesta exitosa (200)**:
    ```json
    {
      "success": true,
      "data": [
        {
          "id": 1,
          "name": "pikachu",
          ...
        }
      ],
      "pagination": {
        "total": 1,
        "limit": 10,
        "offset": 0,
        "hasMore": false,
        "totalPages": 1,
        "currentPage": 1
      }
    }
    ```
  - **Error (400)**: Si no se proporciona el parámetro `q` o tiene menos de 2 caracteres

### Documentación Interactiva

Para ver la documentación completa e interactiva de todos los endpoints, visita:
```
GET http://localhost:3000/api
```

Este endpoint devuelve información detallada sobre todos los endpoints disponibles, incluyendo parámetros, ejemplos de request/response y códigos de error.

## Testing

Ejecutar tests:
```bash
npm test
```

Ejecutar tests en modo watch:
```bash
npm run test:watch
```

**Nota**: Los tests usan el método `inject()` de Fastify, que es más eficiente que hacer requests HTTP reales.

## Base de Datos con Stored Procedures

### Funciones Disponibles

Todas las operaciones de acceso a datos se realizan mediante stored functions:

- `get_pokemon_list(limit, offset)` - Lista Pokémon con paginación
- `get_pokemon_by_id(id)` - Obtiene un Pokémon por ID
- `get_pokemon_by_pokeapi_id(pokeapi_id)` - Obtiene por ID de PokéAPI
- `search_pokemon_by_name(search_term, limit, offset)` - Búsqueda por nombre
- `create_pokemon(...)` - Crea un nuevo Pokémon con transacción
- `update_pokemon(...)` - Actualiza un Pokémon
- `delete_pokemon(id)` - Elimina un Pokémon
- `count_pokemon()` - Cuenta total de Pokémon

### Diseño Normalizado

La base de datos sigue **buenas prácticas de normalización** (3NF) con:

- **Tabla principal**: `pokemon` - Información básica del Pokémon
- **Tablas normalizadas**: `types`, `abilities`, `stats` - Evitan redundancia
- **Tablas de relación**: `pokemon_types`, `pokemon_abilities`, `pokemon_stats` - Relaciones muchos-a-muchos
- **Integridad referencial**: Foreign keys con CASCADE
- **Índices optimizados**: Para búsquedas eficientes
- **Stored Procedures**: Lógica encapsulada en la base de datos

**Ventajas del diseño normalizado**:
- Elimina redundancia de datos
- Facilita mantenimiento y actualizaciones
- Permite consultas eficientes con JOINs
- Demuestra conocimiento de diseño de bases de datos relacionales
- **Lógica centralizada en la BD** (stored procedures)

Ver `../database/schema.md` para documentación detallada del esquema.

## Estructura del Proyecto

```
backend/
├── src/
│   ├── config/            # Configuración (DB pool, logger)
│   ├── controllers/       # Lógica de negocio
│   ├── routes/            # Rutas de la API
│   ├── models/            # Modelos de datos (llaman stored functions)
│   ├── services/          # Servicios (consumo API externa)
│   ├── plugins/           # Plugins de Fastify
│   └── index.ts           # Punto de entrada
├── tests/                 # Tests del backend
├── env.example            # Ejemplo de variables de entorno
├── package.json
├── tsconfig.json
└── README.md
```

## Características Implementadas

- Consumo de API pública (PokéAPI) desde el backend
- Persistencia de datos en PostgreSQL
- **Stored Procedures/Functions** (sin SQL crudo en código - buena práctica)
- Endpoints REST completos (GET, POST, PUT, DELETE)
- Paginación en listados
- Búsqueda por nombre
- Manejo robusto de errores
- **Validación automática con JSON Schema** (ventaja de Fastify)
- Variables de entorno para configuración
- CORS configurado
- **Logging con Winston**
- Tests con Jest
- **Arquitectura basada en plugins** (ventaja de Fastify)
- **Diseño de BD normalizado** (3NF)
- **Lógica encapsulada en stored procedures** (buena práctica profesional)

## Notas

- La API consume datos de PokéAPI y los transforma antes de guardarlos
- Los datos se almacenan en tablas normalizadas (no JSONB)
- Se valida que no se dupliquen Pokémon por `pokeapi_id`
- El endpoint de búsqueda es case-insensitive
- **Todas las consultas se realizan mediante stored functions** - no hay SQL directo en el código
- Las funciones manejan transacciones automáticamente

## Solución de Problemas

**Error de conexión a PostgreSQL**:
- Verificar que PostgreSQL esté corriendo
- Revisar credenciales en `.env`
- Verificar que la base de datos `pokemon_db` exista

**Error al ejecutar stored functions**:
- Verificar que el script `init.sql` se haya ejecutado completamente
- Verificar que las funciones existan: `\df` en psql

**Error al consumir PokéAPI**:
- Verificar conexión a internet
- La API es pública y no requiere autenticación
