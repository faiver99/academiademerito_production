const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const cookieParser = require('cookie-parser');
const { createClient } = require('@supabase/supabase-js');

dotenv.config();

const {
  PORT = 3001,
  CORS_ORIGIN = '*',
  CORS_ALLOW_VERCEL_PREVIEWS = 'true',
  SUPABASE_URL,
  SUPABASE_ANON_KEY,
  SUPABASE_SERVICE_ROLE_KEY,
  COOKIE_SECURE = 'false',
  COOKIE_SAMESITE = 'lax',
  ACCESS_TOKEN_COOKIE_NAME = 'cgr_access_token',
  REFRESH_TOKEN_COOKIE_NAME = 'cgr_refresh_token'
} = process.env;

const normalizedSupabaseUrl = (SUPABASE_URL || '').trim();
const normalizedSupabaseAnonKey = (SUPABASE_ANON_KEY || '').trim();
const normalizedSupabaseServiceRoleKey = (SUPABASE_SERVICE_ROLE_KEY || '').trim();

if (!normalizedSupabaseUrl || !normalizedSupabaseAnonKey || !normalizedSupabaseServiceRoleKey) {
  throw new Error('Faltan variables de entorno de Supabase en backend/.env');
}

try {
  new URL(normalizedSupabaseUrl);
} catch {
  throw new Error('SUPABASE_URL no es una URL válida');
}

const anonClient = createClient(normalizedSupabaseUrl, normalizedSupabaseAnonKey, {
  auth: { autoRefreshToken: false, persistSession: false }
});

const serviceClient = createClient(normalizedSupabaseUrl, normalizedSupabaseServiceRoleKey, {
  auth: { autoRefreshToken: false, persistSession: false }
});

const app = express();

const isCookieSecure = COOKIE_SECURE === 'true';
const cookieSameSite = COOKIE_SAMESITE;
const allowAnyCorsOrigin = CORS_ORIGIN === '*';
const allowVercelPreviews = CORS_ALLOW_VERCEL_PREVIEWS === 'true';
const allowedOrigins = CORS_ORIGIN
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

function isAllowedOrigin(origin) {
  if (!origin) return true;
  if (allowAnyCorsOrigin) return true;
  if (allowedOrigins.includes(origin)) return true;
  if (allowVercelPreviews && /^https:\/\/[a-z0-9-]+\.vercel\.app$/i.test(origin)) {
    return true;
  }
  return false;
}

app.use(cors({
  origin(origin, callback) {
    if (isAllowedOrigin(origin)) {
      return callback(null, true);
    }
    return callback(new Error(`CORS bloqueado para origin: ${origin}`));
  },
  credentials: true
}));
app.use(cookieParser());
app.use(express.json({ limit: '2mb' }));

function setAuthCookies(res, session) {
  const baseOptions = {
    httpOnly: true,
    secure: isCookieSecure,
    sameSite: cookieSameSite,
    path: '/'
  };

  res.cookie(ACCESS_TOKEN_COOKIE_NAME, session.access_token, {
    ...baseOptions,
    maxAge: 60 * 60 * 1000
  });

  res.cookie(REFRESH_TOKEN_COOKIE_NAME, session.refresh_token, {
    ...baseOptions,
    maxAge: 30 * 24 * 60 * 60 * 1000
  });
}

function clearAuthCookies(res) {
  const baseOptions = {
    httpOnly: true,
    secure: isCookieSecure,
    sameSite: cookieSameSite,
    path: '/'
  };

  res.clearCookie(ACCESS_TOKEN_COOKIE_NAME, baseOptions);
  res.clearCookie(REFRESH_TOKEN_COOKIE_NAME, baseOptions);
}

function getCookieToken(req, name) {
  return req.cookies?.[name] || null;
}

function getBearerToken(req) {
  const auth = req.headers.authorization || '';
  if (!auth.startsWith('Bearer ')) return null;
  return auth.slice(7);
}

function isMissingRelation(error, relationName) {
  if (!error) return false;

  if (error.code === '42P01') {
    return true;
  }

  const text = `${error.message || ''} ${error.details || ''} ${error.hint || ''}`.toLowerCase();
  return text.includes(`relation \"${relationName}\"`) || text.includes(relationName);
}

function decodeJwtPayload(token) {
  try {
    const parts = String(token || '').split('.');
    if (parts.length < 2) return null;
    const payload = Buffer.from(parts[1], 'base64url').toString('utf8');
    return JSON.parse(payload);
  } catch {
    return null;
  }
}

function describeSupabaseKey(keyValue) {
  const key = String(keyValue || '').trim();
  if (!key) return { kind: 'missing', role: null };
  if (key.startsWith('sb_secret_')) return { kind: 'secret', role: 'service_role' };

  const payload = decodeJwtPayload(key);
  if (payload?.role) {
    return { kind: 'jwt', role: payload.role };
  }

  return { kind: 'unknown', role: null };
}

async function getTableCount(tableName) {
  const { count, error } = await serviceClient
    .from(tableName)
    .select('id', { count: 'exact', head: true });

  if (error) {
    if (isMissingRelation(error, tableName)) {
      return { exists: false, count: 0, error: null };
    }
    return { exists: true, count: 0, error: error.message };
  }

  return { exists: true, count: count || 0, error: null };
}

async function requireAuth(req, res, next) {
  try {
    const isOptionalSessionCheck = req.query?.optional === '1';
    let token = getBearerToken(req) || getCookieToken(req, ACCESS_TOKEN_COOKIE_NAME);
    let refreshToken = getCookieToken(req, REFRESH_TOKEN_COOKIE_NAME);

    if (!token && !refreshToken) {
      if (isOptionalSessionCheck) {
        req.user = null;
        req.accessToken = null;
        return next();
      }
      return res.status(401).json({ error: 'Token requerido' });
    }

    let userData = null;
    if (token) {
      const { data, error } = await anonClient.auth.getUser(token);
      if (!error && data.user) {
        userData = data;
      }
    }

    if (!userData && refreshToken) {
      const { data: refreshed, error: refreshError } = await anonClient.auth.refreshSession({
        refresh_token: refreshToken
      });

      if (!refreshError && refreshed.session) {
        token = refreshed.session.access_token;
        refreshToken = refreshed.session.refresh_token;
        setAuthCookies(res, refreshed.session);

        const { data: userAfterRefresh, error: userError } = await anonClient.auth.getUser(token);
        if (!userError && userAfterRefresh.user) {
          userData = userAfterRefresh;
        }
      }
    }

    if (!userData || !userData.user) {
      clearAuthCookies(res);
      if (isOptionalSessionCheck) {
        req.user = null;
        req.accessToken = null;
        return next();
      }
      return res.status(401).json({ error: 'Token inválido o expirado' });
    }

    req.user = userData.user;
    req.accessToken = token;
    next();
  } catch {
    return res.status(500).json({ error: 'Error de autenticación' });
  }
}

app.get('/api/health', (_req, res) => {
  res.json({ ok: true });
});

app.get('/api/debug/questions-count', async (_req, res) => {
  const questionsCount = await getTableCount('questions');
  const questionCount = await getTableCount('question');

  const projectHost = (() => {
    try {
      return new URL(normalizedSupabaseUrl).host;
    } catch {
      return null;
    }
  })();

  return res.json({
    ok: true,
    supabaseHost: projectHost,
    keys: {
      anon: describeSupabaseKey(normalizedSupabaseAnonKey),
      serviceRole: describeSupabaseKey(normalizedSupabaseServiceRoleKey)
    },
    tables: {
      questions: questionsCount,
      question: questionCount
    }
  });
});

app.post('/api/auth/register', async (req, res) => {
  try {
    const { email, password } = req.body || {};

    if (!email || !password) {
      return res.status(400).json({ error: 'Email y contraseña son obligatorios' });
    }

    if (String(password).length < 6) {
      return res.status(400).json({ error: 'La contraseña debe tener al menos 6 caracteres' });
    }

    const { error: createError } = await serviceClient.auth.admin.createUser({
      email,
      password,
      email_confirm: true
    });

    if (createError) {
      const { data: signUpData, error: signUpError } = await anonClient.auth.signUp({
        email,
        password
      });

      if (signUpError) {
        return res.status(400).json({ error: signUpError.message || createError.message });
      }

      if (!signUpData.session) {
        return res.json({
          user: signUpData.user || null,
          needsEmailConfirmation: true
        });
      }

      setAuthCookies(res, signUpData.session);
      return res.json({
        user: signUpData.user,
        accessToken: signUpData.session.access_token
      });
    }

    const { data: signInData, error: signInError } = await anonClient.auth.signInWithPassword({
      email,
      password
    });

    if (signInError || !signInData.session) {
      return res.status(400).json({ error: signInError?.message || 'No fue posible iniciar sesión' });
    }

    setAuthCookies(res, signInData.session);
    return res.json({
      user: signInData.user,
      accessToken: signInData.session.access_token
    });
  } catch {
    return res.status(500).json({ error: 'Error registrando usuario' });
  }
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body || {};

    if (!email || !password) {
      return res.status(400).json({ error: 'Email y contraseña son obligatorios' });
    }

    const { data, error } = await anonClient.auth.signInWithPassword({ email, password });

    if (error || !data.session) {
      return res.status(401).json({ error: error?.message || 'Credenciales inválidas' });
    }

    setAuthCookies(res, data.session);
    return res.json({
      user: data.user,
      accessToken: data.session.access_token
    });
  } catch {
    return res.status(500).json({ error: 'Error en login' });
  }
});

app.get('/api/auth/session', requireAuth, async (req, res) => {
  return res.json({ user: req.user || null });
});

app.post('/api/auth/logout', async (_req, res) => {
  clearAuthCookies(res);
  return res.json({ ok: true });
});

app.get('/api/attempts', requireAuth, async (req, res) => {
  const { data, error } = await serviceClient
    .from('attempts')
    .select('id, created_at, simulacro, score_text, status_text, time_used')
    .eq('user_id', req.user.id)
    .order('created_at', { ascending: false });

  if (error) {
    if (isMissingRelation(error, 'attempts')) {
      return res.json({ attempts: [], historyDisabled: true });
    }
    return res.status(400).json({ error: error.message });
  }

  return res.json({ attempts: data || [] });
});

app.post('/api/attempts', requireAuth, async (req, res) => {
  const { simulacro, score, statusText, time } = req.body || {};

  if (!simulacro || !score || !statusText || !time) {
    return res.status(400).json({ error: 'Datos incompletos del intento' });
  }

  const { data, error } = await serviceClient
    .from('attempts')
    .insert({
      user_id: req.user.id,
      simulacro,
      score_text: score,
      status_text: statusText,
      time_used: time
    })
    .select('id, created_at, simulacro, score_text, status_text, time_used')
    .single();

  if (error) {
    if (isMissingRelation(error, 'attempts')) {
      return res.json({ attempt: null, historyDisabled: true });
    }
    return res.status(400).json({ error: error.message });
  }

  return res.json({ attempt: data });
});

app.delete('/api/attempts', requireAuth, async (req, res) => {
  const { error } = await serviceClient
    .from('attempts')
    .delete()
    .eq('user_id', req.user.id);

  if (error) {
    if (isMissingRelation(error, 'attempts')) {
      return res.json({ ok: true, historyDisabled: true });
    }
    return res.status(400).json({ error: error.message });
  }

  return res.json({ ok: true });
});

app.get('/api/attempts/:attemptId/answers', requireAuth, async (req, res) => {
  const attemptId = Number(req.params.attemptId);
  if (!Number.isFinite(attemptId)) {
    return res.status(400).json({ error: 'attemptId inválido' });
  }

  const { data: attempt, error: attemptError } = await serviceClient
    .from('attempts')
    .select('id')
    .eq('id', attemptId)
    .eq('user_id', req.user.id)
    .single();

  if (attemptError || !attempt) {
    if (isMissingRelation(attemptError, 'attempts')) {
      return res.json({ answers: [], historyDisabled: true });
    }
    return res.status(404).json({ error: 'Intento no encontrado' });
  }

  const { data, error } = await serviceClient
    .from('attempt_answers')
    .select('question_index, question_type, competency, dimension, question_source, question_text, selected_option_key, selected_option_text, correct_option_key, correct_option_text, is_correct')
    .eq('attempt_id', attemptId)
    .eq('user_id', req.user.id)
    .order('question_index', { ascending: true });

  if (error) {
    if (isMissingRelation(error, 'attempt_answers')) {
      return res.json({ answers: [], historyDisabled: true });
    }
    return res.status(400).json({ error: error.message });
  }

  return res.json({ answers: data || [] });
});

app.post('/api/attempts/:attemptId/answers', requireAuth, async (req, res) => {
  const attemptId = Number(req.params.attemptId);
  const { answers } = req.body || {};

  if (!Number.isFinite(attemptId)) {
    return res.status(400).json({ error: 'attemptId inválido' });
  }

  if (!Array.isArray(answers) || answers.length === 0) {
    return res.status(400).json({ error: 'answers debe ser un arreglo no vacío' });
  }

  const { data: attempt, error: attemptError } = await serviceClient
    .from('attempts')
    .select('id')
    .eq('id', attemptId)
    .eq('user_id', req.user.id)
    .single();

  if (attemptError || !attempt) {
    if (isMissingRelation(attemptError, 'attempts')) {
      return res.json({ ok: true, inserted: 0, historyDisabled: true });
    }
    return res.status(404).json({ error: 'Intento no encontrado' });
  }

  const rows = answers.map((item) => ({
    attempt_id: attemptId,
    user_id: req.user.id,
    question_index: item.question_index,
    question_type: item.question_type || null,
    competency: item.competency || null,
    dimension: item.dimension || null,
    question_source: item.question_source || null,
    question_text: item.question_text || null,
    selected_option_key: item.selected_option_key || null,
    selected_option_text: item.selected_option_text || null,
    correct_option_key: item.correct_option_key || null,
    correct_option_text: item.correct_option_text || null,
    is_correct: !!item.is_correct
  }));

  const { error } = await serviceClient
    .from('attempt_answers')
    .insert(rows);

  if (error) {
    if (isMissingRelation(error, 'attempt_answers')) {
      return res.json({ ok: true, inserted: 0, historyDisabled: true });
    }
    return res.status(400).json({ error: error.message });
  }

  return res.json({ ok: true, inserted: rows.length });
});

app.get('/api/questions', requireAuth, async (req, res) => {
  let sourceTable = 'questions';

  let { data, error } = await serviceClient
    .from('questions')
    .select('simulacro, type, competencia, dimension, caso, enunciado, opciones, respuesta_correcta, justificacion')
    .order('simulacro')
    .order('id');

  if (error && isMissingRelation(error, 'questions')) {
    sourceTable = 'question';
    const fallback = await serviceClient
      .from('question')
      .select('simulacro, type, competencia, dimension, caso, enunciado, opciones, respuesta_correcta, justificacion')
      .order('simulacro')
      .order('id');

    data = fallback.data;
    error = fallback.error;
  }

  if (error) {
    return res.status(400).json({ error: error.message });
  }

  // Devuelve los campos con los mismos nombres que usa el frontend
  const questions = (data || []).map(q => ({
    simulacro:         q.simulacro,
    type:              q.type,
    competencia:       q.competencia,
    dimension:         q.dimension,
    caso:              q.caso,
    enunciado:         q.enunciado,
    opciones:          q.opciones,
    RespuestaCorrecta: q.respuesta_correcta,
    justificacion:     q.justificacion,
  }));

  return res.json({ questions, sourceTable });
});

app.listen(PORT, () => {
  console.log(`Backend activo en http://localhost:${PORT}`);
});
