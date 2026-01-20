-- Base de datos para almacenar información de Pokémon
-- Diseño normalizado siguiendo buenas prácticas de bases de datos relacionales

-- Crear base de datos (ejecutar manualmente si no existe)
-- CREATE DATABASE pokemon_db;

-- ============================================
-- TABLAS PRINCIPALES
-- ============================================

-- Tabla principal de Pokémon
CREATE TABLE IF NOT EXISTS pokemon (
    id SERIAL PRIMARY KEY,
    pokeapi_id INTEGER UNIQUE NOT NULL,
    name VARCHAR(100) NOT NULL,
    height INTEGER,
    weight INTEGER,
    base_experience INTEGER,
    image_url TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT unique_pokeapi_id UNIQUE (pokeapi_id)
);

-- Tabla de tipos de Pokémon (normalizada)
CREATE TABLE IF NOT EXISTS types (
    id SERIAL PRIMARY KEY,
    name VARCHAR(50) UNIQUE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de habilidades de Pokémon (normalizada)
CREATE TABLE IF NOT EXISTS abilities (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) UNIQUE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de estadísticas (normalizada)
CREATE TABLE IF NOT EXISTS stats (
    id SERIAL PRIMARY KEY,
    name VARCHAR(50) UNIQUE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================
-- TABLAS DE RELACIÓN (Muchos a Muchos)
-- ============================================

-- Relación Pokémon - Tipos (un Pokémon puede tener múltiples tipos)
CREATE TABLE IF NOT EXISTS pokemon_types (
    id SERIAL PRIMARY KEY,
    pokemon_id INTEGER NOT NULL,
    type_id INTEGER NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_pokemon_types_pokemon FOREIGN KEY (pokemon_id) REFERENCES pokemon(id) ON DELETE CASCADE,
    CONSTRAINT fk_pokemon_types_type FOREIGN KEY (type_id) REFERENCES types(id) ON DELETE CASCADE,
    CONSTRAINT unique_pokemon_type UNIQUE (pokemon_id, type_id)
);

-- Relación Pokémon - Habilidades (un Pokémon puede tener múltiples habilidades)
CREATE TABLE IF NOT EXISTS pokemon_abilities (
    id SERIAL PRIMARY KEY,
    pokemon_id INTEGER NOT NULL,
    ability_id INTEGER NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_pokemon_abilities_pokemon FOREIGN KEY (pokemon_id) REFERENCES pokemon(id) ON DELETE CASCADE,
    CONSTRAINT fk_pokemon_abilities_ability FOREIGN KEY (ability_id) REFERENCES abilities(id) ON DELETE CASCADE,
    CONSTRAINT unique_pokemon_ability UNIQUE (pokemon_id, ability_id)
);

-- Tabla de estadísticas de Pokémon (relación con valores)
CREATE TABLE IF NOT EXISTS pokemon_stats (
    id SERIAL PRIMARY KEY,
    pokemon_id INTEGER NOT NULL,
    stat_id INTEGER NOT NULL,
    base_value INTEGER NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_pokemon_stats_pokemon FOREIGN KEY (pokemon_id) REFERENCES pokemon(id) ON DELETE CASCADE,
    CONSTRAINT fk_pokemon_stats_stat FOREIGN KEY (stat_id) REFERENCES stats(id) ON DELETE CASCADE,
    CONSTRAINT unique_pokemon_stat UNIQUE (pokemon_id, stat_id)
);

-- ============================================
-- ÍNDICES PARA MEJORAR RENDIMIENTO
-- ============================================

-- Índices en tabla pokemon
CREATE INDEX IF NOT EXISTS idx_pokemon_name ON pokemon(name);
CREATE INDEX IF NOT EXISTS idx_pokemon_pokeapi_id ON pokemon(pokeapi_id);
CREATE INDEX IF NOT EXISTS idx_pokemon_created_at ON pokemon(created_at);

-- Índices en tablas de relación
CREATE INDEX IF NOT EXISTS idx_pokemon_types_pokemon_id ON pokemon_types(pokemon_id);
CREATE INDEX IF NOT EXISTS idx_pokemon_types_type_id ON pokemon_types(type_id);
CREATE INDEX IF NOT EXISTS idx_pokemon_abilities_pokemon_id ON pokemon_abilities(pokemon_id);
CREATE INDEX IF NOT EXISTS idx_pokemon_abilities_ability_id ON pokemon_abilities(ability_id);
CREATE INDEX IF NOT EXISTS idx_pokemon_stats_pokemon_id ON pokemon_stats(pokemon_id);
CREATE INDEX IF NOT EXISTS idx_pokemon_stats_stat_id ON pokemon_stats(stat_id);

-- Índices en tablas normalizadas
CREATE INDEX IF NOT EXISTS idx_types_name ON types(name);
CREATE INDEX IF NOT EXISTS idx_abilities_name ON abilities(name);
CREATE INDEX IF NOT EXISTS idx_stats_name ON stats(name);

-- ============================================
-- FUNCIONES Y TRIGGERS
-- ============================================

-- Función para actualizar updated_at automáticamente
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Trigger para actualizar updated_at en pokemon
CREATE TRIGGER update_pokemon_updated_at 
    BEFORE UPDATE ON pokemon
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- ============================================
-- STORED PROCEDURES / FUNCTIONS
-- ============================================
-- Buenas prácticas: Lógica de acceso a datos encapsulada en la base de datos
-- Evita SQL directo en el código de la aplicación

-- Función auxiliar: Obtener o crear un tipo
CREATE OR REPLACE FUNCTION get_or_create_type(type_name VARCHAR)
RETURNS INTEGER AS $$
DECLARE
    type_id INTEGER;
BEGIN
    SELECT id INTO type_id FROM types WHERE name = type_name;
    
    IF type_id IS NULL THEN
        INSERT INTO types (name) VALUES (type_name) RETURNING id INTO type_id;
    END IF;
    
    RETURN type_id;
END;
$$ LANGUAGE plpgsql;

-- Función auxiliar: Obtener o crear una habilidad
CREATE OR REPLACE FUNCTION get_or_create_ability(ability_name VARCHAR)
RETURNS INTEGER AS $$
DECLARE
    ability_id INTEGER;
BEGIN
    SELECT id INTO ability_id FROM abilities WHERE name = ability_name;
    
    IF ability_id IS NULL THEN
        INSERT INTO abilities (name) VALUES (ability_name) RETURNING id INTO ability_id;
    END IF;
    
    RETURN ability_id;
END;
$$ LANGUAGE plpgsql;

-- Función auxiliar: Obtener o crear una estadística
CREATE OR REPLACE FUNCTION get_or_create_stat(stat_name VARCHAR)
RETURNS INTEGER AS $$
DECLARE
    stat_id INTEGER;
BEGIN
    SELECT id INTO stat_id FROM stats WHERE name = stat_name;
    
    IF stat_id IS NULL THEN
        INSERT INTO stats (name) VALUES (stat_name) RETURNING id INTO stat_id;
    END IF;
    
    RETURN stat_id;
END;
$$ LANGUAGE plpgsql;

-- Función: Obtener todos los Pokémon con paginación (incluyendo relaciones)
CREATE OR REPLACE FUNCTION get_pokemon_list(
    p_limit INTEGER DEFAULT 20,
    p_offset INTEGER DEFAULT 0
)
RETURNS TABLE (
    id INTEGER,
    pokeapi_id INTEGER,
    name VARCHAR,
    height INTEGER,
    weight INTEGER,
    base_experience INTEGER,
    image_url TEXT,
    created_at TIMESTAMP,
    updated_at TIMESTAMP,
    types JSONB,
    stats JSONB,
    abilities JSONB
) AS $$
BEGIN
    RETURN QUERY
    SELECT 
        p.id,
        p.pokeapi_id,
        p.name,
        p.height,
        p.weight,
        p.base_experience,
        p.image_url,
        p.created_at,
        p.updated_at,
        COALESCE(
            (SELECT jsonb_agg(t.name) FROM pokemon_types pt 
             JOIN types t ON pt.type_id = t.id 
             WHERE pt.pokemon_id = p.id),
            '[]'::jsonb
        ) as types,
        COALESCE(
            (SELECT jsonb_object_agg(s.name, ps.base_value) 
             FROM pokemon_stats ps 
             JOIN stats s ON ps.stat_id = s.id 
             WHERE ps.pokemon_id = p.id),
            '{}'::jsonb
        ) as stats,
        COALESCE(
            (SELECT jsonb_agg(a.name) FROM pokemon_abilities pa 
             JOIN abilities a ON pa.ability_id = a.id 
             WHERE pa.pokemon_id = p.id),
            '[]'::jsonb
        ) as abilities
    FROM pokemon p
    ORDER BY p.id DESC
    LIMIT p_limit OFFSET p_offset;
END;
$$ LANGUAGE plpgsql;

-- Función: Obtener un Pokémon por ID (con relaciones)
CREATE OR REPLACE FUNCTION get_pokemon_by_id(p_id INTEGER)
RETURNS TABLE (
    id INTEGER,
    pokeapi_id INTEGER,
    name VARCHAR,
    height INTEGER,
    weight INTEGER,
    base_experience INTEGER,
    image_url TEXT,
    created_at TIMESTAMP,
    updated_at TIMESTAMP,
    types JSONB,
    stats JSONB,
    abilities JSONB
) AS $$
BEGIN
    RETURN QUERY
    SELECT 
        p.id,
        p.pokeapi_id,
        p.name,
        p.height,
        p.weight,
        p.base_experience,
        p.image_url,
        p.created_at,
        p.updated_at,
        COALESCE(
            (SELECT jsonb_agg(t.name) FROM pokemon_types pt 
             JOIN types t ON pt.type_id = t.id 
             WHERE pt.pokemon_id = p.id),
            '[]'::jsonb
        ) as types,
        COALESCE(
            (SELECT jsonb_object_agg(s.name, ps.base_value) 
             FROM pokemon_stats ps 
             JOIN stats s ON ps.stat_id = s.id 
             WHERE ps.pokemon_id = p.id),
            '{}'::jsonb
        ) as stats,
        COALESCE(
            (SELECT jsonb_agg(a.name) FROM pokemon_abilities pa 
             JOIN abilities a ON pa.ability_id = a.id 
             WHERE pa.pokemon_id = p.id),
            '[]'::jsonb
        ) as abilities
    FROM pokemon p
    WHERE p.id = p_id;
END;
$$ LANGUAGE plpgsql;

-- Función: Obtener un Pokémon por pokeapi_id (con relaciones)
CREATE OR REPLACE FUNCTION get_pokemon_by_pokeapi_id(p_pokeapi_id INTEGER)
RETURNS TABLE (
    id INTEGER,
    pokeapi_id INTEGER,
    name VARCHAR,
    height INTEGER,
    weight INTEGER,
    base_experience INTEGER,
    image_url TEXT,
    created_at TIMESTAMP,
    updated_at TIMESTAMP,
    types JSONB,
    stats JSONB,
    abilities JSONB
) AS $$
BEGIN
    RETURN QUERY
    SELECT 
        p.id,
        p.pokeapi_id,
        p.name,
        p.height,
        p.weight,
        p.base_experience,
        p.image_url,
        p.created_at,
        p.updated_at,
        COALESCE(
            (SELECT jsonb_agg(t.name) FROM pokemon_types pt 
             JOIN types t ON pt.type_id = t.id 
             WHERE pt.pokemon_id = p.id),
            '[]'::jsonb
        ) as types,
        COALESCE(
            (SELECT jsonb_object_agg(s.name, ps.base_value) 
             FROM pokemon_stats ps 
             JOIN stats s ON ps.stat_id = s.id 
             WHERE ps.pokemon_id = p.id),
            '{}'::jsonb
        ) as stats,
        COALESCE(
            (SELECT jsonb_agg(a.name) FROM pokemon_abilities pa 
             JOIN abilities a ON pa.ability_id = a.id 
             WHERE pa.pokemon_id = p.id),
            '[]'::jsonb
        ) as abilities
    FROM pokemon p
    WHERE p.pokeapi_id = p_pokeapi_id;
END;
$$ LANGUAGE plpgsql;

-- Función: Buscar Pokémon por nombre (case-insensitive)
CREATE OR REPLACE FUNCTION search_pokemon_by_name(
    p_search_term VARCHAR,
    p_limit INTEGER DEFAULT 20,
    p_offset INTEGER DEFAULT 0
)
RETURNS TABLE (
    id INTEGER,
    pokeapi_id INTEGER,
    name VARCHAR,
    height INTEGER,
    weight INTEGER,
    base_experience INTEGER,
    image_url TEXT,
    created_at TIMESTAMP,
    updated_at TIMESTAMP,
    types JSONB,
    stats JSONB,
    abilities JSONB
) AS $$
BEGIN
    RETURN QUERY
    SELECT 
        p.id,
        p.pokeapi_id,
        p.name,
        p.height,
        p.weight,
        p.base_experience,
        p.image_url,
        p.created_at,
        p.updated_at,
        COALESCE(
            (SELECT jsonb_agg(t.name) FROM pokemon_types pt 
             JOIN types t ON pt.type_id = t.id 
             WHERE pt.pokemon_id = p.id),
            '[]'::jsonb
        ) as types,
        COALESCE(
            (SELECT jsonb_object_agg(s.name, ps.base_value) 
             FROM pokemon_stats ps 
             JOIN stats s ON ps.stat_id = s.id 
             WHERE ps.pokemon_id = p.id),
            '{}'::jsonb
        ) as stats,
        COALESCE(
            (SELECT jsonb_agg(a.name) FROM pokemon_abilities pa 
             JOIN abilities a ON pa.ability_id = a.id 
             WHERE pa.pokemon_id = p.id),
            '[]'::jsonb
        ) as abilities
    FROM pokemon p
    WHERE LOWER(p.name) LIKE LOWER('%' || p_search_term || '%')
    ORDER BY p.name ASC
    LIMIT p_limit OFFSET p_offset;
END;
$$ LANGUAGE plpgsql;

-- Función: Crear un nuevo Pokémon (con transacción)
CREATE OR REPLACE FUNCTION create_pokemon(
    p_pokeapi_id INTEGER,
    p_name VARCHAR,
    p_height INTEGER DEFAULT NULL,
    p_weight INTEGER DEFAULT NULL,
    p_base_experience INTEGER DEFAULT NULL,
    p_image_url TEXT DEFAULT NULL,
    p_types JSONB DEFAULT '[]'::jsonb,
    p_stats JSONB DEFAULT '{}'::jsonb,
    p_abilities JSONB DEFAULT '[]'::jsonb
)
RETURNS INTEGER AS $$
DECLARE
    v_pokemon_id INTEGER;
    v_type_id INTEGER;
    v_ability_id INTEGER;
    v_stat_id INTEGER;
    v_type_name VARCHAR;
    v_ability_name VARCHAR;
    v_stat_name VARCHAR;
    v_stat_value INTEGER;
BEGIN
    -- Insertar el Pokémon principal
    INSERT INTO pokemon (pokeapi_id, name, height, weight, base_experience, image_url)
    VALUES (p_pokeapi_id, p_name, p_height, p_weight, p_base_experience, p_image_url)
    RETURNING id INTO v_pokemon_id;
    
    -- Insertar tipos
    FOR v_type_name IN SELECT jsonb_array_elements_text(p_types)
    LOOP
        v_type_id := get_or_create_type(v_type_name);
        INSERT INTO pokemon_types (pokemon_id, type_id)
        VALUES (v_pokemon_id, v_type_id)
        ON CONFLICT (pokemon_id, type_id) DO NOTHING;
    END LOOP;
    
    -- Insertar habilidades
    FOR v_ability_name IN SELECT jsonb_array_elements_text(p_abilities)
    LOOP
        v_ability_id := get_or_create_ability(v_ability_name);
        INSERT INTO pokemon_abilities (pokemon_id, ability_id)
        VALUES (v_pokemon_id, v_ability_id)
        ON CONFLICT (pokemon_id, ability_id) DO NOTHING;
    END LOOP;
    
    -- Insertar estadísticas
    FOR v_stat_name, v_stat_value IN SELECT * FROM jsonb_each(p_stats)
    LOOP
        v_stat_id := get_or_create_stat(v_stat_name);
        INSERT INTO pokemon_stats (pokemon_id, stat_id, base_value)
        VALUES (v_pokemon_id, v_stat_id, (v_stat_value::text)::INTEGER)
        ON CONFLICT (pokemon_id, stat_id) DO UPDATE SET base_value = (v_stat_value::text)::INTEGER;
    END LOOP;
    
    RETURN v_pokemon_id;
END;
$$ LANGUAGE plpgsql;

-- Función: Actualizar un Pokémon
CREATE OR REPLACE FUNCTION update_pokemon(
    p_id INTEGER,
    p_name VARCHAR DEFAULT NULL,
    p_height INTEGER DEFAULT NULL,
    p_weight INTEGER DEFAULT NULL,
    p_base_experience INTEGER DEFAULT NULL,
    p_image_url TEXT DEFAULT NULL,
    p_types JSONB DEFAULT NULL,
    p_stats JSONB DEFAULT NULL,
    p_abilities JSONB DEFAULT NULL
)
RETURNS BOOLEAN AS $$
DECLARE
    v_type_id INTEGER;
    v_ability_id INTEGER;
    v_stat_id INTEGER;
    v_type_name VARCHAR;
    v_ability_name VARCHAR;
    v_stat_name VARCHAR;
    v_stat_value INTEGER;
BEGIN
    -- Actualizar campos básicos
    UPDATE pokemon
    SET 
        name = COALESCE(p_name, name),
        height = COALESCE(p_height, height),
        weight = COALESCE(p_weight, weight),
        base_experience = COALESCE(p_base_experience, base_experience),
        image_url = COALESCE(p_image_url, image_url)
    WHERE id = p_id;
    
    -- Actualizar tipos si se proporcionan
    IF p_types IS NOT NULL THEN
        DELETE FROM pokemon_types WHERE pokemon_id = p_id;
        FOR v_type_name IN SELECT jsonb_array_elements_text(p_types)
        LOOP
            v_type_id := get_or_create_type(v_type_name);
            INSERT INTO pokemon_types (pokemon_id, type_id)
            VALUES (p_id, v_type_id);
        END LOOP;
    END IF;
    
    -- Actualizar habilidades si se proporcionan
    IF p_abilities IS NOT NULL THEN
        DELETE FROM pokemon_abilities WHERE pokemon_id = p_id;
        FOR v_ability_name IN SELECT jsonb_array_elements_text(p_abilities)
        LOOP
            v_ability_id := get_or_create_ability(v_ability_name);
            INSERT INTO pokemon_abilities (pokemon_id, ability_id)
            VALUES (p_id, v_ability_id);
        END LOOP;
    END IF;
    
    -- Actualizar estadísticas si se proporcionan
    IF p_stats IS NOT NULL THEN
        DELETE FROM pokemon_stats WHERE pokemon_id = p_id;
        FOR v_stat_name, v_stat_value IN SELECT * FROM jsonb_each(p_stats)
        LOOP
            v_stat_id := get_or_create_stat(v_stat_name);
            INSERT INTO pokemon_stats (pokemon_id, stat_id, base_value)
            VALUES (p_id, v_stat_id, (v_stat_value::text)::INTEGER);
        END LOOP;
    END IF;
    
    RETURN FOUND;
END;
$$ LANGUAGE plpgsql;

-- Función: Eliminar un Pokémon (CASCADE eliminará relaciones automáticamente)
CREATE OR REPLACE FUNCTION delete_pokemon(p_id INTEGER)
RETURNS BOOLEAN AS $$
BEGIN
    DELETE FROM pokemon WHERE id = p_id;
    RETURN FOUND;
END;
$$ LANGUAGE plpgsql;

-- Función: Contar total de Pokémon
CREATE OR REPLACE FUNCTION count_pokemon()
RETURNS INTEGER AS $$
DECLARE
    v_count INTEGER;
BEGIN
    SELECT COUNT(*) INTO v_count FROM pokemon;
    RETURN v_count;
END;
$$ LANGUAGE plpgsql;

-- Función: Contar resultados de búsqueda por nombre
CREATE OR REPLACE FUNCTION count_pokemon_by_search(p_search_term VARCHAR)
RETURNS INTEGER AS $$
DECLARE
    v_count INTEGER;
BEGIN
    IF p_search_term IS NULL OR p_search_term = '' THEN
        RETURN 0;
    END IF;
    
    SELECT COUNT(*) INTO v_count 
    FROM pokemon p
    WHERE LOWER(p.name) LIKE '%' || LOWER(p_search_term) || '%';
    
    RETURN v_count;
END;
$$ LANGUAGE plpgsql;

-- ============================================
-- COMENTARIOS Y DOCUMENTACIÓN
-- ============================================

COMMENT ON TABLE pokemon IS 'Tabla principal que almacena información básica de Pokémon obtenida de PokéAPI';
COMMENT ON TABLE types IS 'Tabla normalizada de tipos de Pokémon (fire, water, grass, etc.)';
COMMENT ON TABLE abilities IS 'Tabla normalizada de habilidades de Pokémon (overgrow, chlorophyll, etc.)';
COMMENT ON TABLE stats IS 'Tabla normalizada de estadísticas (hp, attack, defense, etc.)';
COMMENT ON TABLE pokemon_types IS 'Tabla de relación muchos-a-muchos entre Pokémon y Tipos';
COMMENT ON TABLE pokemon_abilities IS 'Tabla de relación muchos-a-muchos entre Pokémon y Habilidades';
COMMENT ON TABLE pokemon_stats IS 'Tabla de relación entre Pokémon y Estadísticas con sus valores';

COMMENT ON COLUMN pokemon.pokeapi_id IS 'ID del Pokémon en la API de PokéAPI (único)';
COMMENT ON COLUMN pokemon_types.pokemon_id IS 'Referencia al Pokémon';
COMMENT ON COLUMN pokemon_types.type_id IS 'Referencia al Tipo';
COMMENT ON COLUMN pokemon_stats.base_value IS 'Valor base de la estadística para este Pokémon';

COMMENT ON FUNCTION get_pokemon_list IS 'Obtiene todos los Pokémon con paginación incluyendo relaciones';
COMMENT ON FUNCTION get_pokemon_by_id IS 'Obtiene un Pokémon por ID incluyendo relaciones';
COMMENT ON FUNCTION get_pokemon_by_pokeapi_id IS 'Obtiene un Pokémon por pokeapi_id incluyendo relaciones';
COMMENT ON FUNCTION search_pokemon_by_name IS 'Busca Pokémon por nombre (case-insensitive)';
COMMENT ON FUNCTION create_pokemon IS 'Crea un nuevo Pokémon con todas sus relaciones en una transacción';
COMMENT ON FUNCTION update_pokemon IS 'Actualiza un Pokémon y sus relaciones';
COMMENT ON FUNCTION delete_pokemon IS 'Elimina un Pokémon (CASCADE elimina relaciones)';
COMMENT ON FUNCTION count_pokemon IS 'Retorna el total de Pokémon en la base de datos';
COMMENT ON FUNCTION count_pokemon_by_search IS 'Retorna el total de Pokémon que coinciden con un término de búsqueda';
