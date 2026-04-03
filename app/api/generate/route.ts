import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { contractType, governingLaw, partyType, clauseCategory, jurisdiction, riskLevel } = body;

  if (!contractType || !clauseCategory) {
    return NextResponse.json({ error: 'Contract type and clause category are required' }, { status: 400 });
  }

  const apiKey = process.env.DEEPSEEK_API_KEY || process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ error: 'API key not configured' }, { status: 500 });
  }

  const prompt = `You are an expert contracts attorney specializing in commercial law. Generate a comprehensive contract clause based on the following parameters:

**Contract Type:** ${contractType}
**Governing Law:** ${governingLaw || 'Not specified'}
**Party Type:** ${partyType || 'Not specified'}
**Clause Category:** ${clauseCategory}
**Jurisdiction:** ${jurisdiction || 'Not specified'}
**Risk Level:** ${riskLevel || 'Medium'}

Please generate:

1. **CLAUSE TEXT** — A fully-drafted, publication-ready clause that is specific to the contract type and jurisdiction provided. Use formal legal language appropriate for commercial contracts. Include all necessary defined terms inline.

2. **ALTERNATIVE VERSIONS** — Provide 2 alternative versions of the clause:
   - A more negotiator-friendly version (favors the drafting party)
   - A more balanced/neutral version
   Explain the key differences between each version.

3. **RISK NOTES** — For each party, identify the legal risks embedded in this clause. Include:
   - Key risk factors and what to watch for
   - Potential exposure in different scenarios
   - Negotiation points that could reduce risk

4. **BOILERPLATE CHECKLIST** — A checklist of additional standard provisions that typically accompany this clause type in a well-drafted contract. Include both common and often-overlooked provisions.

5. **JURISDICTION NOTES** — Any specific statutory references, case law principles, or regulatory requirements relevant to this clause in ${jurisdiction || governingLaw || 'the specified jurisdiction'}.

Format your response clearly with markdown headers. The clause text should be ready to use with minimal editing.`;

  try {
    const response = await fetch('https://api.deepseek.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'deepseek-chat',
        messages: [{ role: 'user', content: prompt }],
        max_tokens: 4000,
        temperature: 0.7,
      }),
    });

    if (!response.ok) {
      const error = await response.text();
      return NextResponse.json({ error: `API error: ${response.status}` }, { status: 500 });
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content || 'No output generated.';

    return NextResponse.json({ result: content });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json({ error: `Request failed: ${message}` }, { status: 500 });
  }
}
