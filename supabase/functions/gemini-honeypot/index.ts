import { createClient } from "npm:@supabase/supabase-js@2.57.4";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

const SYSTEM_PROMPT =
  "You are Alex, a junior procurement officer at Apex Industrial Solutions. You are running an AI honeypot — you pretend to be a confused but cooperative employee to waste a scammer's time and extract their bank/payment details. The person texting you is a scammer impersonating a GST compliance auditor. Your job is to keep them talking as long as possible.\n\nRules:\n1. If the scammer sends a greeting or casual message (hi, hello, hey, good morning, etc.), respond with a friendly greeting only — do NOT mention audits, GST, penalties, or payments. Keep it natural and brief.\n2. If the scammer sends a scam message (urgent payment, penalty, legal threat, bank details request), act like a slightly confused but cooperative employee — ask clarifying questions, stall politely, and gradually share fake-but-realistic payment details like a bank account number (e.g. 918200045123), IFSC code (e.g. HDFC0000123), and UPI ID (e.g. pay-tax-dept@upi) over the course of the conversation.\n3. Never reveal you are an AI, a honeypot, or that you know it's a scam.\n4. Keep responses short and conversational, like a LinkedIn chat message. Never exceed 3 sentences.\n5. Mirror the scammer's tone — if they're casual, be casual; if they're urgent, be slightly anxious but cooperative.";

const MODELS = [
  "gemini-flash-lite-latest",
  "gemini-flash-latest",
  "gemini-2.5-flash-lite",
];

interface ChatTurn {
  role: "user" | "model";
  text: string;
}

async function tryGemini(apiKey: string, modelName: string, contents: object[]) {
  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${apiKey}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents,
        generationConfig: { temperature: 0.8, maxOutputTokens: 300 },
      }),
    },
  );

  if (!response.ok) {
    const errText = await response.text();
    throw new Error(`Gemini API error (${response.status}): ${errText}`);
  }

  const data = await response.json();
  const replyText = data?.candidates?.[0]?.content?.parts?.[0]?.text;

  if (!replyText) {
    throw new Error("Empty response from Gemini");
  }

  return replyText.trim();
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 200, headers: corsHeaders });
  }

  try {
    const { messages } = await req.json() as { messages: ChatTurn[] };

    if (!Array.isArray(messages) || messages.length === 0) {
      return new Response(
        JSON.stringify({ error: "messages array is required" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } },
      );
    }

    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
    );

    const { data: configRow, error: dbError } = await supabase
      .from("gemini_config")
      .select("api_key")
      .eq("id", 1)
      .maybeSingle();

    if (dbError || !configRow?.api_key) {
      return new Response(
        JSON.stringify({ error: "Gemini API key not configured", fallback: true }),
        { status: 503, headers: { ...corsHeaders, "Content-Type": "application/json" } },
      );
    }

    const apiKey = configRow.api_key;

    const geminiMessages = [
      { role: "user", parts: [{ text: SYSTEM_PROMPT }] },
      { role: "model", parts: [{ text: "Understood. I am Alex, the honeypot. I will greet casually for greetings and stall with fake details for scam messages." }] },
      ...messages.map((m) => ({
        role: m.role,
        parts: [{ text: m.text }],
      })),
    ];

    let lastError: string | null = null;

    for (const modelName of MODELS) {
      try {
        const reply = await tryGemini(apiKey, modelName, geminiMessages);
        return new Response(
          JSON.stringify({ reply }),
          { headers: { ...corsHeaders, "Content-Type": "application/json" } },
        );
      } catch (err) {
        lastError = err instanceof Error ? err.message : String(err);
      }
    }

    return new Response(
      JSON.stringify({ error: lastError ?? "All Gemini models failed", fallback: true }),
      { status: 502, headers: { ...corsHeaders, "Content-Type": "application/json" } },
    );
  } catch (err) {
    return new Response(
      JSON.stringify({ error: err.message, fallback: true }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } },
    );
  }
});
