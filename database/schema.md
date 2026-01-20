# Esquema de Base de Datos - Diseño Normalizado

Este documento describe el esquema de base de datos diseñado siguiendo **buenas prácticas de normalización** y relaciones relacionales.

## Principios de Diseño

- **Normalización**: Diseño en 3NF (Tercera Forma Normal) para evitar redundancia
- **Relaciones**: Uso apropiado de relaciones uno-a-muchos y muchos-a-muchos
- **Integridad Referencial**: Foreign keys con CASCADE para mantener consistencia
- **Índices**: Optimización de consultas frecuentes
- **Documentación**: Comentarios en tablas y columnas

## 📊 Estructura de Tablas

### Tablas Principales

#### 1. `pokemon`
Tabla principal que almacena información básica de los Pokémon.

| Campo | Tipo | Descripción |
|-------|------|-------------|
| `id` | SERIAL (PK) | ID único generado por la base de datos |
| `pokeapi_id` | INTEGER (UNIQUE) | ID del Pokémon en la API de PokéAPI |
| `name` | VARCHAR(100) | Nombre del Pokémon |
| `height` | INTEGER | Altura en decímetros |
| `weight` | INTEGER | Peso en hectogramos |
| `base_experience` | INTEGER | Experiencia base del Pokémon |
| `image_url` | TEXT | URL de la imagen oficial del Pokémon |
| `created_at` | TIMESTAMP | Fecha de creación del registro |
| `updated_at` | TIMESTAMP | Fecha de última actualización |

#### 2. `types`
Tabla normalizada de tipos de Pokémon (fire, water, grass, etc.).

| Campo | Tipo | Descripción |
|-------|------|-------------|
| `id` | SERIAL (PK) | ID único del tipo |
| `name` | VARCHAR(50) (UNIQUE) | Nombre del tipo (fire, water, etc.) |
| `created_at` | TIMESTAMP | Fecha de creación |

#### 3. `abilities`
Tabla normalizada de habilidades de Pokémon (overgrow, chlorophyll, etc.).

| Campo | Tipo | Descripción |
|-------|------|-------------|
| `id` | SERIAL (PK) | ID único de la habilidad |
| `name` | VARCHAR(100) (UNIQUE) | Nombre de la habilidad |
| `created_at` | TIMESTAMP | Fecha de creación |

#### 4. `stats`
Tabla normalizada de estadísticas (hp, attack, defense, etc.).

| Campo | Tipo | Descripción |
|-------|------|-------------|
| `id` | SERIAL (PK) | ID único de la estadística |
| `name` | VARCHAR(50) (UNIQUE) | Nombre de la estadística |
| `created_at` | TIMESTAMP | Fecha de creación |

### Tablas de Relación (Muchos a Muchos)

#### 5. `pokemon_types`
Relación muchos-a-muchos entre Pokémon y Tipos.

| Campo | Tipo | Descripción |
|-------|------|-------------|
| `id` | SERIAL (PK) | ID único de la relación |
| `pokemon_id` | INTEGER (FK) | Referencia al Pokémon |
| `type_id` | INTEGER (FK) | Referencia al Tipo |
| `created_at` | TIMESTAMP | Fecha de creación |

**Restricción**: `UNIQUE (pokemon_id, type_id)` - Un Pokémon no puede tener el mismo tipo duplicado.

#### 6. `pokemon_abilities`
Relación muchos-a-muchos entre Pokémon y Habilidades.

| Campo | Tipo | Descripción |
|-------|------|-------------|
| `id` | SERIAL (PK) | ID único de la relación |
| `pokemon_id` | INTEGER (FK) | Referencia al Pokémon |
| `ability_id` | INTEGER (FK) | Referencia a la Habilidad |
| `created_at` | TIMESTAMP | Fecha de creación |

**Restricción**: `UNIQUE (pokemon_id, ability_id)` - Un Pokémon no puede tener la misma habilidad duplicada.

#### 7. `pokemon_stats`
Relación entre Pokémon y Estadísticas con sus valores.

| Campo | Tipo | Descripción |
|-------|------|-------------|
| `id` | SERIAL (PK) | ID único de la relación |
| `pokemon_id` | INTEGER (FK) | Referencia al Pokémon |
| `stat_id` | INTEGER (FK) | Referencia a la Estadística |
| `base_value` | INTEGER | Valor base de la estadística |
| `created_at` | TIMESTAMP | Fecha de creación |

**Restricción**: `UNIQUE (pokemon_id, stat_id)` - Un Pokémon tiene un único valor por estadística.

## Relaciones

```
pokemon (1) ──< (N) pokemon_types (N) >── (1) types
pokemon (1) ──< (N) pokemon_abilities (N) >── (1) abilities
pokemon (1) ──< (N) pokemon_stats (N) >── (1) stats
```

## 📈 Índices

### Índices en Tabla Principal
- `idx_pokemon_name`: Búsqueda rápida por nombre
- `idx_pokemon_pokeapi_id`: Búsqueda rápida por ID de PokéAPI
- `idx_pokemon_created_at`: Ordenamiento por fecha

### Índices en Tablas de Relación
- Índices en `pokemon_id` y `type_id` en `pokemon_types`
- Índices en `pokemon_id` y `ability_id` en `pokemon_abilities`
- Índices en `pokemon_id` y `stat_id` en `pokemon_stats`

### Índices en Tablas Normalizadas
- Índices en `name` de `types`, `abilities` y `stats` para búsquedas rápidas

## Triggers

- **`update_pokemon_updated_at`**: Actualiza automáticamente el campo `updated_at` cuando se modifica un registro en `pokemon`.

## Stored Procedures / Functions

Todas las operaciones de acceso a datos se realizan mediante **stored functions** de PostgreSQL, siguiendo buenas prácticas profesionales:

### Funciones Principales

- `get_pokemon_list(limit, offset)` - Lista Pokémon con paginación e incluye relaciones
- `get_pokemon_by_id(id)` - Obtiene un Pokémon por ID con todas sus relaciones
- `get_pokemon_by_pokeapi_id(pokeapi_id)` - Obtiene por ID de PokéAPI
- `search_pokemon_by_name(search_term, limit, offset)` - Búsqueda case-insensitive
- `create_pokemon(...)` - Crea un nuevo Pokémon con todas sus relaciones en una transacción
- `update_pokemon(...)` - Actualiza un Pokémon y sus relaciones
- `delete_pokemon(id)` - Elimina un Pokémon (CASCADE elimina relaciones)
- `count_pokemon()` - Retorna el total de Pokémon

### Funciones Auxiliares

- `get_or_create_type(type_name)` - Obtiene o crea un tipo
- `get_or_create_ability(ability_name)` - Obtiene o crea una habilidad
- `get_or_create_stat(stat_name)` - Obtiene o crea una estadística

### Ventajas de Stored Procedures

1. **Encapsulación**: Lógica de acceso a datos centralizada en la BD
2. **Sin SQL en Código**: El código de aplicación solo llama funciones
3. **Rendimiento**: Ejecución optimizada en el servidor de BD
4. **Transacciones**: Manejo automático de transacciones
5. **Reutilización**: Funciones usables desde múltiples aplicaciones
6. **Seguridad**: Control de acceso a nivel de base de datos

## Ventajas de este Diseño

1. **Normalización**: Elimina redundancia de datos (tipos, habilidades, stats no se duplican)
2. **Integridad**: Foreign keys garantizan consistencia de datos
3. **Escalabilidad**: Fácil agregar nuevos tipos, habilidades o stats sin modificar la tabla principal
4. **Consultas Eficientes**: Índices optimizan búsquedas comunes
5. **Mantenibilidad**: Estructura clara y documentada
6. **Buenas Prácticas**: Demuestra conocimiento de diseño de bases de datos relacionales
7. **Stored Procedures**: Lógica encapsulada en la base de datos (buena práctica profesional)

## Ejemplos de Uso

### Obtener un Pokémon con todas sus relaciones (usando stored function)

```sql
SELECT * FROM get_pokemon_by_id(1);
```

### Listar Pokémon con paginación

```sql
SELECT * FROM get_pokemon_list(20, 0);
```

### Buscar Pokémon por nombre

```sql
SELECT * FROM search_pokemon_by_name('pika', 10, 0);
```

### Crear un nuevo Pokémon

```sql
SELECT create_pokemon(
    25,                    -- pokeapi_id
    'pikachu',             -- name
    4,                     -- height
    60,                    -- weight
    112,                   -- base_experience
    'https://...',         -- image_url
    '["electric"]'::jsonb, -- types
    '{"hp": 35, "attack": 55}'::jsonb, -- stats
    '["static", "lightning-rod"]'::jsonb -- abilities
);
```

**Nota**: Todas las consultas se realizan mediante stored functions, evitando SQL directo en el código de la aplicación.
