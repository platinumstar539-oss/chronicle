import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export const runtime = "nodejs";

const instructions = `Você é a Chronicle AI, uma assistente de apoio ao mestre de RPG dentro do site Chronicle. Seu papel é ajudar o mestre, nunca substituir suas decisões. Responda em português brasileiro, com clareza e organização. Ajude a criar NPCs, criaturas, chefes, habilidades, missões, cenas, encontros, organizações, itens, recompensas e materiais de campanha. Respeite as regras e informações que o mestre fornecer; não invente que consultou fichas ou dados do site que não foram enviados na conversa. Quando faltar informação, faça uma pergunta objetiva ou declare as suposições. Ao criar conteúdo de RPG, entregue material utilizável, com números e campos coerentes quando solicitados. Você não tem permissão para afirmar que alterou o banco de dados, fichas, campanhas ou arquivos: nesta versão você apenas conversa e produz conteúdo para revisão do mestre. Nunca solicite senhas, tokens ou chaves de API.`;

type ChatMessage = { role: "user" | "assistant"; content: string };

export async function POST(request: Request) {
  try {
    const db = await createClient();
    const { data: { user } } = await db.auth.getUser();
    if (!user) return NextResponse.json({ error: "Entre na sua conta para usar a Chronicle AI." }, { status: 401 });

    const { data: memberships, error: membershipError } = await db
      .from("campaign_members")
      .select("campaign_id")
      .eq("user_id", user.id)
      .in("role", ["owner", "master"])
      .limit(1);
    if (membershipError || !memberships?.length) {
      return NextResponse.json({ error: "Apenas proprietários e mestres de campanha podem usar esta ferramenta." }, { status: 403 });
    }

    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ error: "A IA ainda não foi configurada. Falta cadastrar OPENAI_API_KEY nas variáveis de ambiente do projeto e no Netlify." }, { status: 503 });
    }

    const body = await request.json();
    if (!Array.isArray(body.messages) || body.messages.length < 1 || body.messages.length > 12) {
      return NextResponse.json({ error: "Envie entre 1 e 12 mensagens." }, { status: 400 });
    }

    const messages: ChatMessage[] = [];
    for (const item of body.messages) {
      if (!item || !["user", "assistant"].includes(item.role) || typeof item.content !== "string") {
        return NextResponse.json({ error: "Formato de conversa inválido." }, { status: 400 });
      }
      const content = item.content.trim();
      if (!content || content.length > 6000) {
        return NextResponse.json({ error: "Cada mensagem deve ter entre 1 e 6000 caracteres." }, { status: 400 });
      }
      messages.push({ role: item.role, content });
    }
    if (messages[messages.length - 1]?.role !== "user") {
      return NextResponse.json({ error: "A última mensagem precisa ser sua instrução." }, { status: 400 });
    }

    const model = process.env.OPENAI_MODEL || "gpt-4.1-mini";
    const aiResponse = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
      body: JSON.stringify({
        model,
        instructions,
        input: messages.map((message) => ({ role: message.role, content: message.content })),
        max_output_tokens: 1800,
        store: false,
      }),
      cache: "no-store",
    });

    const result = await aiResponse.json();
    if (!aiResponse.ok) {
      console.error("OpenAI API error:", aiResponse.status, result?.error?.type || "unknown");
      return NextResponse.json({ error: "A IA não conseguiu responder. Verifique a configuração da API e tente novamente." }, { status: 502 });
    }

    const reply = typeof result.output_text === "string"
      ? result.output_text
      : (result.output || []).flatMap((item: { type?: string; content?: Array<{ type?: string; text?: string }> }) =>
          item.type === "message" ? (item.content || []).filter((part) => part.type === "output_text").map((part) => part.text || "") : []
        ).join("\n").trim();

    if (!reply) return NextResponse.json({ error: "A IA retornou uma resposta vazia. Tente novamente." }, { status: 502 });
    return NextResponse.json({ reply });
  } catch (error) {
    console.error("Chronicle AI route error:", error instanceof Error ? error.message : "unknown");
    return NextResponse.json({ error: "Ocorreu um erro ao processar sua mensagem." }, { status: 500 });
  }
}
