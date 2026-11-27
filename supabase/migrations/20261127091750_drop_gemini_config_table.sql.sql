-- Drop the gemini_config table now that the Gemini honeypot edge function
-- and its live-AI chat feature have been removed. The table held a single
-- row used only by the removed edge function; it is empty and unused.
DROP TABLE IF EXISTS gemini_config;
