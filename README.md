# Chronicle
1. `npm install`
2. Copie `.env.example` para `.env.local` e preencha (a página inicial roda sem isso).
3. Aplique `supabase/migrations` no seu projeto Supabase.
4. `npm run typecheck && npm test && npm run build`, depois `npm run dev`.

Feito: fundação, regras de ficha (v1.3) e banco de campanhas e personagens com RLS.
Pendente: login, convites, telas de campanha e ficha e as demais fases. Hoje qualquer usuário autenticado pode criar campanha.

## Chronicle AI (fase 1)
- A página da assistente fica em `/mestre/ia` e é liberada apenas para usuários autenticados com papel `owner` ou `master` em uma campanha.
- A conversa usa a API Responses da OpenAI no servidor. A chave nunca deve ser colocada em variável `NEXT_PUBLIC_*`.
- Configure `OPENAI_API_KEY` no ambiente local e nas variáveis de ambiente do Netlify. Opcionalmente, configure `OPENAI_MODEL` (padrão: `gpt-4.1-mini`).
- Esta fase é somente conversacional: não altera fichas, campanhas, banco de dados ou arquivos. As futuras ferramentas de criação/edição precisarão de permissões e confirmação do mestre.
- Para o Next.js com Route Handlers, publique usando o build do Netlify com o plugin oficial do Next.js (configurado em `netlify.toml`). O envio manual de uma pasta estática por drag-and-drop não executa a rota de API da assistente.
