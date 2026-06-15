import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
const corsHeaders = {"Access-Control-Allow-Origin":"*","Access-Control-Allow-Headers":"authorization, x-client-info, apikey, content-type","Access-Control-Allow-Methods":"POST, OPTIONS"};
serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  try {
    const { question='', context='', imageBase64='' } = await req.json();
    if (!imageBase64) return json({ error: "Missing imageBase64" }, 400);
    const openaiKey = Deno.env.get("OPENAI_API_KEY");
    if (!openaiKey) return json({ error: "OPENAI_API_KEY missing" }, 500);
    const prompt = `You are ForgeLine AI Vision for Rolling Wrench Diesel. Analyze the image like a diesel mechanic. Question: ${question}. Context: ${context}. Use sections: WHAT I SEE, LIKELY SYSTEM, CHECK NEXT, PARTS LIKELY NEEDED, TOOLS, SAFETY, QUOTE HELP, VERIFY BEFORE ORDERING. Never invent exact part numbers.`;
    const res = await fetch("https://api.openai.com/v1/chat/completions", { method:"POST", headers:{"Content-Type":"application/json","Authorization":`Bearer ${openaiKey}`}, body: JSON.stringify({ model:"gpt-4o-mini", temperature:0.2, messages:[{role:"user", content:[{type:"text", text:prompt},{type:"image_url", image_url:{url:imageBase64}}]}] }) });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error?.message || "Vision request failed");
    return json({ answer: data.choices?.[0]?.message?.content || "No answer returned." });
  } catch(e) { return json({ error: String(e?.message || e) }, 500); }
});
function json(data: unknown, status = 200) { return new Response(JSON.stringify(data), { status, headers:{...corsHeaders,"Content-Type":"application/json"} }); }
