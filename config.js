// Supabase connection for the GNW Planner.
// Both values are designed to be public: every request still needs the cohort code,
// and the database only allows the checked functions set up by gnw-setup.sql.
// Paste the Project URL and the "anon public" (or "publishable") key from
// Supabase > Project Settings > API.
window.GNW = {
  url: "",
  key: ""
};
