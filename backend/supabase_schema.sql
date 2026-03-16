-- Ejecuta este script en el SQL Editor de tu proyecto Supabase
-- (https://supabase.com → tu proyecto → SQL Editor)

CREATE TABLE IF NOT EXISTS questions (
  id                SERIAL PRIMARY KEY,
  simulacro         TEXT    NOT NULL,
  type              TEXT    NOT NULL,   -- 'basica' | 'especifica' | 'comportamental'
  competencia       TEXT,
  dimension         TEXT,
  caso              TEXT,               -- contexto/caso del enunciado (puede ser null)
  enunciado         TEXT    NOT NULL,
  opciones          JSONB   NOT NULL,   -- { "A": "...", "B": "...", "C": "...", "D": "..." }
  respuesta_correcta TEXT   NOT NULL,   -- "A" | "B" | "C" | "D"
  justificacion     TEXT,
  created_at        TIMESTAMPTZ DEFAULT NOW()
);

-- Índices para las búsquedas más comunes del frontend
CREATE INDEX IF NOT EXISTS idx_questions_simulacro ON questions (simulacro);
CREATE INDEX IF NOT EXISTS idx_questions_type      ON questions (type);

-- Row Level Security: solo usuarios autenticados pueden leer preguntas
ALTER TABLE questions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "authenticated users can read questions"
  ON questions FOR SELECT
  TO authenticated
  USING (true);
