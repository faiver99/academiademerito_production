/**
 * migrate-questions.js
 * Script único de migración: lee todos los Simulacro*.js y carga las preguntas
 * en la tabla `questions` de Supabase.
 *
 * USO:
 *   cd backend
 *   node migrate-questions.js
 *
 * REQUISITOS:
 *   - SUPABASE_URL y SUPABASE_SERVICE_ROLE_KEY en backend/.env
 *   - La tabla `questions` ya debe existir (ejecutar backend/supabase_schema.sql primero)
 *   - Las dependencias del backend instaladas (npm install)
 */

require('dotenv').config();
const { createClient } = require('@supabase/supabase-js');
const path = require('path');

const { SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY } = process.env;

if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) {
  console.error('ERROR: Faltan SUPABASE_URL o SUPABASE_SERVICE_ROLE_KEY en backend/.env');
  process.exit(1);
}

function decodeJwtPayload(token) {
  try {
    const parts = String(token).split('.');
    if (parts.length < 2) return null;
    const payload = Buffer.from(parts[1], 'base64url').toString('utf8');
    return JSON.parse(payload);
  } catch {
    return null;
  }
}

function printServiceRoleHintIfNeeded(errorMessage) {
  const msg = String(errorMessage || '').toLowerCase();
  const payload = decodeJwtPayload(SUPABASE_SERVICE_ROLE_KEY);
  const role = payload?.role;

  if (msg.includes('row-level security') || role === 'anon') {
    console.error('\nSUGERENCIA: SUPABASE_SERVICE_ROLE_KEY parece no ser una service_role válida.');
    if (role) {
      console.error(`Rol detectado en la clave actual: ${role}`);
    }
    console.error('Usa la clave service_role/secret desde Supabase > Project Settings > API (no anon, no publishable).\n');
  }
}

// --- Cargar los archivos JS usando un shim de window ---
// Los archivos usan `window.bankN = [...]`, esto los hace funcionar en Node.js
global.window = {};

const ROOT = path.join(__dirname, '..');
for (let i = 1; i <= 13; i++) {
  const filePath = path.join(ROOT, `Simulacro${i}.js`);
  try {
    require(filePath);
    console.log(`✓  Simulacro${i}.js cargado`);
  } catch (e) {
    console.warn(`⚠  Simulacro${i}.js no encontrado o con error: ${e.message}`);
  }
}

// --- Consolidar todas las preguntas ---
let allQuestions = [];
for (let i = 1; i <= 13; i++) {
  const bank = global.window[`bank${i}`];
  if (bank && Array.isArray(bank)) {
    allQuestions = allQuestions.concat(bank);
  }
}

if (allQuestions.length === 0) {
  console.error('\nERROR: No se encontró ninguna pregunta. Verifica que los archivos Simulacro*.js existen.');
  process.exit(1);
}

console.log(`\nTotal de preguntas a migrar: ${allQuestions.length}\n`);

// Filtrar preguntas sin enunciado (datos incompletos en el JS)
const validQuestions = allQuestions.filter(q => {
  const enunciado = q.enunciado || q.statement || q.pregunta || q.caso || null;
  if (!enunciado) {
    console.warn(`⚠  Pregunta omitida (sin enunciado): id=${q.id || '?'}, simulacro=${q.simulacro || '?'}`);
    return false;
  }
  return true;
});

if (validQuestions.length < allQuestions.length) {
  console.warn(`\n⚠  Se omitieron ${allQuestions.length - validQuestions.length} pregunta(s) sin enunciado.\n`);
}

// --- Supabase con service role (ignora RLS) ---
const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, {
  auth: { autoRefreshToken: false, persistSession: false }
});

const BATCH_SIZE = 100;

async function migrate() {
  // Limpiar tabla antes de reinsertar (idempotente)
  console.log('Limpiando tabla questions existente...');
  const { error: deleteError } = await supabase.from('questions').delete().neq('id', 0);
  if (deleteError) {
    console.error('Error al limpiar la tabla:', deleteError.message);
    printServiceRoleHintIfNeeded(deleteError.message);
    process.exit(1);
  }

  let inserted = 0;

  for (let i = 0; i < validQuestions.length; i += BATCH_SIZE) {
    const batch = validQuestions.slice(i, i + BATCH_SIZE).map(q => {
      const enunciado = q.enunciado || q.statement || q.pregunta || null;
      // Si no hay enunciado separado, el caso funciona como pregunta completa
      const casoFinal = enunciado ? (q.caso || q.context || q.contexto || null) : null;
      const enunciadoFinal = enunciado || q.caso || null;

      return {
        simulacro:          q.simulacro  || null,
        type:               q.type       || null,
        competencia:        q.competencia  || q.competency  || null,
        dimension:          q.dimension   || null,
        caso:               casoFinal,
        enunciado:          enunciadoFinal,
        opciones:           q.opciones    || q.options  || null,
        respuesta_correcta: q.RespuestaCorrecta || q.correctAnswer || null,
        justificacion:      q.justificacion || q.justification || null,
      };
    });

    const { error } = await supabase.from('questions').insert(batch);
    if (error) {
      console.error(`Error en batch ${i + 1}-${i + batch.length}:`, error.message);
      printServiceRoleHintIfNeeded(error.message);
      process.exit(1);
    }

    inserted += batch.length;
    process.stdout.write(`\r  Insertadas ${inserted}/${validQuestions.length}...`);
  }

  console.log(`\n\n✅ Migración completada. ${inserted} preguntas insertadas en Supabase.`);
  console.log('   Ya puedes eliminar los archivos Simulacro*.js del frontend si lo deseas.');
}

migrate().catch(err => {
  console.error('Error fatal:', err.message);
  process.exit(1);
});
