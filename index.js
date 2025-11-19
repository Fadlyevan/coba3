import express from "express";

import cors from "cors";
import { createClient } from "@supabase/supabase-js";

const app = express();
app.use(cors());
app.use(express.json());

// ------------------------------------------
// 1. SETUP SUPABASE
// ------------------------------------------
const supabase = createClient(
  "https://msbgvezndwgxroygwacg.supabase.co",   // <-- GANTI DENGAN URL MU
  "sb_publishable_uW8PNyUoSC7qkFKw8_sa2g_3M2tGSiu"                        // <-- GANTI DENGAN ANON KEY
);

// ------------------------------------------
// 2. API REGISTER
// ------------------------------------------
app.post("/api/register", async (req, res) => {
  const { email, password } = req.body;

  const { data, error } = await supabase.auth.signUp({
    email,
    password,
  });

  if (error) return res.status(400).json({ error: error.message });

  res.json({
    message: "Register berhasil",
    user: data.user,
  });
});

// ------------------------------------------
// 3. API LOGIN
// ------------------------------------------
app.post("/api/login", async (req, res) => {
  const { email, password } = req.body;

  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) return res.status(400).json({ error: error.message });

  res.json({
    message: "Login berhasil",
    token: data.session.access_token,
    refresh_token: data.session.refresh_token,
    user: data.user,
  });
});

// ----------------------------------

// ------------------------------------------
// 4. QURAN - GET ALL SURAH
// ------------------------------------------
app.get("/api/surah", async (req, res) => {
  const { data, error } = await supabase.from("surah").select("*");

  if (error) return res.status(500).json({ error: error.message });

  res.json(data);
});

// ------------------------------------------
// 5. QURAN - GET SURAH DETAIL + AYAT
// ------------------------------------------
app.get("/api/surah/:id", async (req, res) => {
  const id = req.params.id;

  const { data: surah } = await supabase
    .from("surah")
    .select("*")
    .eq("id", id)
    .single();

  const { data: ayah } = await supabase
    .from("ayah")
    .select("*")
    .eq("surah_id", id)
    .order("ayah_number", { ascending: true });

  res.json({ surah, ayah });
});

// ------------------------------------------
// 6. START SERVER
// ------------------------------------------
app.listen(3000, () =>
  console.log("API berjalan di http://localhost:3000")
);

