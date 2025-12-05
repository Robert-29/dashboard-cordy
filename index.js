// index.js
import express from "express";
import { createClient } from "@supabase/supabase-js";
import path from "path";
import { fileURLToPath } from "url";

// === CREDENCIALES DE SUPABASE ===
const SUPABASE_URL = "https://crxkboukrypfoddgrgjt.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNyeGtib3VrcnlwZm9kZGdyZ2p0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQ4NjI1NDYsImV4cCI6MjA4MDQzODU0Nn0.9ktkPLpGa4xMTWewFajEVR-ZQZtJdjSRbtSeEsP8arQ";

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// __dirname en ESModules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Servidor Express
const app = express();
app.use(express.json());

// Servir archivos estáticos desde la carpeta 'public'
app.use(express.static(path.join(__dirname, 'public')));

// Ruta explícita para la raíz
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// ===== ENDPOINT: USERS =====
app.get("/api/users", async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("users")
      .select("*")
      .order("id", { ascending: true });

    if (error) {
      console.error("Error users:", error);
      return res.status(500).json({
        error: "Error obteniendo usuarios",
        details: error.message
      });
    }

    console.log(`✅ users: ${data.length} registros`);
    res.json(data);
  } catch (err) {
    console.error("Error inesperado en users:", err);
    res.status(500).json({ error: err.message });
  }
});

// ===== ENDPOINT: ROLES =====
app.get("/api/roles", async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("roles")
      .select("*")
      .order("id", { ascending: true });

    if (error) {
      console.error("Error roles:", error);
      return res.status(500).json({
        error: "Error obteniendo roles",
        details: error.message
      });
    }

    console.log(`✅ roles: ${data.length} registros`);
    res.json(data);
  } catch (err) {
    console.error("Error inesperado en roles:", err);
    res.status(500).json({ error: err.message });
  }
});

// ===== ENDPOINT: USER_ROLES =====
app.get("/api/user-roles", async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("user_roles")
      .select("*")
      .order("user_id", { ascending: true });

    if (error) {
      console.error("Error user_roles:", error);
      return res.status(500).json({
        error: "Error obteniendo user_roles",
        details: error.message
      });
    }

    console.log(`✅ user_roles: ${data.length} registros`);
    res.json(data);
  } catch (err) {
    console.error("Error inesperado en user_roles:", err);
    res.status(500).json({ error: err.message });
  }
});

// ===== ENDPOINT: METRICAS_JUEGO =====
app.get("/api/metricas-juego", async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("metricas_juego")
      .select("*")
      .order("id", { ascending: true });

    if (error) {
      console.error("Error metricas_juego:", error);
      return res.status(500).json({
        error: "Error obteniendo métricas de juego",
        details: error.message,
        hint: error.hint,
        code: error.code
      });
    }

    console.log(`✅ metricas_juego: ${data.length} registros`);
    res.json(data);
  } catch (err) {
    console.error("Error inesperado en metricas_juego:", err);
    res.status(500).json({ error: err.message });
  }
});

// ===== ENDPOINT: METRICAS_MONETIZACION =====
app.get("/api/metricas-monetizacion", async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("metricas_monetizacion")
      .select("*")
      .order("id", { ascending: true });

    if (error) {
      console.error("Error metricas_monetizacion:", error);
      return res.status(500).json({
        error: "Error obteniendo métricas de monetización",
        details: error.message
      });
    }

    console.log(`✅ metricas_monetizacion: ${data.length} registros`);
    res.json(data);
  } catch (err) {
    console.error("Error inesperado en metricas_monetizacion:", err);
    res.status(500).json({ error: err.message });
  }
});

// Puerto
const PORT = process.env.PORT || 3000;

// Solo escuchar si no estamos en Vercel (o en desarrollo local explícito)
if (process.env.NODE_ENV !== 'production' && !process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
  });
}

// Exportar para Vercel
export default app;
