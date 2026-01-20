# Pokémon API - Backend y Base de Datos

Este repositorio contiene la implementación del **backend y base de datos** para gestión de información de Pokémon.

## Descripción

Backend desarrollado con Node.js, **Fastify**, TypeScript y **PostgreSQL Stored Procedures** que consume la **PokéAPI** y persiste los datos en una base de datos PostgreSQL.

## Justificación de Elecciones Técnicas

### API Pública: PokéAPI

**¿Por qué PokéAPI?**

La elección de [PokéAPI](https://pokeapi.co/) se basa en los siguientes criterios técnicos:

1. **Sin autenticación requerida**: No requiere API key ni registro previo, lo que simplifica el desarrollo y permite enfocarse en la arquitectura del backend sin complicaciones de autenticación.

2. **Bien documentada**: Documentación clara y completa disponible en https://pokeapi.co/docs/v2, con ejemplos de uso y descripción detallada de endpoints y respuestas.

3. **Datos estructurados en JSON**: Proporciona información rica y bien estructurada incluyendo:
   - Estadísticas de Pokémon (HP, Attack, Defense, etc.)
   - Tipos (Fire, Water, Grass, etc.)
   - Habilidades
   - Imágenes oficiales de alta calidad
   - Información de evolución

4. **Endpoints útiles**: Ofrece endpoints que permiten:
   - Listar Pokémon con paginación (`GET /pokemon?limit=20&offset=0`)
   - Obtener detalles específicos por ID o nombre (`GET /pokemon/{id}`)
   - Búsqueda y filtrado de datos

5. **Consumo gratuito**: API completamente gratuita sin límites estrictos para desarrollo y producción.

6. **Popular y estable**: API ampliamente utilizada por la comunidad con buena disponibilidad y tiempo de actividad confiable.

7. **Casos de uso apropiados**: Permite implementar:
   - Consumo de API externa desde el backend
   - Transformación y normalización de datos
   - Persistencia en base de datos relacional
   - Búsqueda y filtrado de información
   - Manejo de errores de API externa

**URL de la API**: https://pokeapi.co/api/v2

### Base de Datos: PostgreSQL + Stored Procedures

**¿Por qué PostgreSQL sobre MySQL?**

La elección de PostgreSQL se fundamenta en los siguientes criterios técnicos:

1. **Soporte avanzado para Stored Procedures/Functions**: PostgreSQL ofrece PL/pgSQL, un lenguaje procedural completo y potente que permite implementar lógica compleja directamente en la base de datos. MySQL también soporta stored procedures, pero PostgreSQL ofrece mayor flexibilidad y características avanzadas.

2. **Tipos de datos avanzados**: PostgreSQL soporta tipos de datos como JSONB, arrays nativos, y tipos personalizados que facilitan el manejo de datos complejos. En este proyecto se utiliza JSONB en las stored functions para agregar relaciones normalizadas (types, stats, abilities) en formato JSON, manteniendo la normalización en las tablas pero facilitando el consumo desde la API.

3. **Integridad referencial robusta**: PostgreSQL implementa foreign keys con múltiples opciones de CASCADE (CASCADE, SET NULL, SET DEFAULT, RESTRICT) permitiendo un control fino sobre la integridad de los datos.

4. **Diseño normalizado**: Esquema en 3NF con tablas separadas y relaciones apropiadas que eliminan redundancia y mantienen la integridad de los datos.

5. **Relaciones muchos-a-muchos**: Implementación correcta y eficiente de relaciones complejas mediante tablas intermedias con índices optimizados.

6. **Índices optimizados**: PostgreSQL ofrece múltiples tipos de índices (B-tree, Hash, GiST, GIN) permitiendo optimizar diferentes tipos de consultas. En este proyecto se utilizan índices B-tree para búsquedas por nombre y relaciones.

7. **Rendimiento y escalabilidad**: Base de datos relacional madura, confiable y optimizada para cargas de trabajo complejas. PostgreSQL maneja eficientemente grandes volúmenes de datos y consultas complejas.

8. **Open source y comunidad activa**: Sin costos de licencia, con una comunidad activa y documentación exhaustiva. PostgreSQL es ampliamente utilizado en producción por empresas de todos los tamaños.

9. **Concurrencia**: PostgreSQL utiliza Multi-Version Concurrency Control (MVCC) que permite múltiples transacciones simultáneas sin bloqueos excesivos, mejorando el rendimiento en aplicaciones con alta concurrencia.

10. **Estándares SQL**: PostgreSQL sigue más de cerca los estándares SQL que MySQL, lo que facilita la portabilidad y el mantenimiento del código.

**¿Por qué Stored Procedures/Functions?**
- **Encapsulación de Lógica**: Toda la lógica de acceso a datos centralizada en la BD
- **Sin SQL Crudo en Código**: El código solo llama funciones, no ejecuta SQL directo
- **Rendimiento Optimizado**: Ejecución en el servidor de BD, reduciendo tráfico de red
- **Transacciones Nativas**: Las funciones manejan transacciones automáticamente
- **Reutilización**: Funciones usables desde múltiples aplicaciones
- **Seguridad**: Control de acceso a nivel de base de datos
- **Buenas Prácticas**: Demuestra conocimiento avanzado de PostgreSQL

**Diseño implementado**:
- Tabla principal `pokemon` con información básica
- Tablas normalizadas: `types`, `abilities`, `stats`
- Tablas de relación: `pokemon_types`, `pokemon_abilities`, `pokemon_stats`
- **Stored Procedures/Functions** para todas las operaciones (sin SQL directo en código)

### Framework: Fastify

**¿Por qué Fastify?**
- **Rendimiento superior**: Hasta 2x más rápido que Express gracias a su arquitectura optimizada
- **Validación integrada**: Validación automática de requests usando JSON Schema, sin librerías adicionales
- **TypeScript First**: Mejor soporte nativo para TypeScript y tipado fuerte
- **Logging**: Sistema de logging con Winston
- **Plugin System**: Arquitectura basada en plugins que facilita la modularidad y mantenibilidad
- **Moderno y activo**: Framework activamente mantenido con mejoras constantes
- **Schema Validation**: Validación automática de parámetros, query strings y body requests

Esta elección demuestra conocimiento de tecnologías modernas y enfoque en rendimiento, calidad de código y mejores prácticas.

## Inicio Rápido

### Prerrequisitos
- Node.js 18+
- PostgreSQL 12+
- npm o yarn

### Instalación

1. **Clonar el repositorio** (si aplica)

2. **Configurar backend**:
```bash
cd backend
npm install
cp .env.example .env
# Editar .env con tus credenciales de PostgreSQL
```

3. **Crear y configurar base de datos**:
```bash
# Crear base de datos
createdb pokemon_db

# Ejecutar script de inicialización (crea tablas y stored procedures)
psql -U postgres -d pokemon_db -f database/init.sql
```

4. **Iniciar servidor**:
```bash
cd backend
npm run dev
```

El servidor estará disponible en `http://localhost:3000`

## Estructura del Repositorio

```
finanty-frontend-test/
│
├── backend/              # API Node.js + Fastify + TypeScript + Stored Procedures
│   ├── src/
│   │   ├── config/      # Configuración (DB, env)
│   │   ├── controllers/ # Lógica de negocio
│   │   ├── routes/      # Rutas de la API
│   │   ├── models/      # Modelos de datos
│   │   ├── services/    # Servicios (consumo API externa)
│   │   ├── middlewares/ # Middlewares personalizados
│   │   └── index.ts     # Punto de entrada
│   ├── tests/           # Tests del backend
│   ├── .env.example
│   ├── package.json
│   └── README.md
│
├── database/            # Scripts y documentación de BD
│   ├── init.sql         # Script de inicialización
│   └── schema.md        # Documentación del esquema
│
├── docs/                 # Documentación adicional
│   ├── api.md           # Documentación completa de endpoints
│   └── architecture.md  # Diagrama de arquitectura
│
└── README.md            # Este archivo
```

**Nota**: Una vez iniciado el servidor, visita `GET http://localhost:3000/api` para ver la documentación interactiva de todos los endpoints disponibles.
```

## Documentación

- **API Endpoints**: Ver [docs/api.md](./docs/api.md) para documentación completa y detallada de todos los endpoints
- **Arquitectura**: Ver [docs/architecture.md](./docs/architecture.md) para diagrama y descripción de la arquitectura del sistema
- **Backend**: Ver [backend/README.md](./backend/README.md) para documentación técnica del backend
- **Base de Datos**: Ver [database/schema.md](./database/schema.md) para el esquema detallado de la base de datos

### Endpoints Principales

- `GET /health` - Health check del servidor
- `GET /api/items` - Listar todos los registros guardados (con paginación)
- `GET /api/items/:id` - Obtener detalle de un registro específico
- `POST /api/items` - Guardar un nuevo registro desde PokéAPI
- `PUT /api/items/:id` - Actualizar un registro existente
- `DELETE /api/items/:id` - Eliminar un registro
- `GET /api/search?q=...` - Buscar registros por nombre

Para ver ejemplos de uso y detalles completos de cada endpoint, consulta [docs/api.md](./docs/api.md). También puedes visitar `GET http://localhost:3000/api` cuando el servidor esté corriendo para ver la documentación interactiva.

## Testing

```bash
cd backend
npm test
```

## Características Implementadas

- Backend con Node.js + Fastify + TypeScript
- **Stored Procedures/Functions**
- Consumo de API pública (PokéAPI)
- Persistencia en PostgreSQL con diseño normalizado
- Endpoints REST completos (GET, POST, PUT, DELETE)
- Paginación y búsqueda
- Manejo de errores robusto
- Validación automática con JSON Schema
- Variables de entorno
- CORS configurado
- Logging con Winston
- Tests con Jest
- Estructura de carpetas organizada
- Documentación completa
- **Lógica encapsulada en stored procedures**

## Próximos Pasos (Frontend)

El frontend debería:
- Consumir los endpoints del backend
- Mostrar listado de Pokémon con paginación
- Mostrar detalles de cada Pokémon
- Implementar búsqueda en tiempo real
- Manejar estados de carga y error
