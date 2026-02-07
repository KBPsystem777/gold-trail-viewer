import { NextResponse } from "next/server";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(request: Request) {
  try {
    const { count = 3 } = await request.json();

    const prompt = `
Generate realistic gold transaction data for Bangko Sentral ng Pilipinas (BSP) gold procurement system.

Create ${count} transactions with the following structure:
- id: random uuid or the Batch ID value
- batchId: Unique Batch ID (format: AURO-2026-XXXX)
- weight: Weight in kg (range: 0.5kg - 5kg)
- status: randomly choose from [Settled, In Transit, Flagged]
- date: within last 30 days
- origin: Philippine mining locations (Benguet, Davao, Zambales, etc.)
- destination: BSP facilities (BSP Manila, BSP Cebu, etc.)

For each transaction, generate a "provenanceStages" array with 7 stages:
1. Mining (location, date, miner ID)
2. Assay (purity %, assayer name, lab location)
3. Refinement (final purity, refiner ID)
4. Weighing (certified weight, certifier)
5. Transport (route, security company, duration)
6. BSP Reception (receiving officer, facility)
7. Vault Storage (vault ID, storage date)

For each stage in "provenanceStages", include:
- id: random uuid
- type: [mining, assay, refinement, weighing, transport, reception, storage]
- icon: appropriate emoji
- title: clear stage name
- timestamp: (progressive dates in ISO format)
- location
- responsibleParty
- hashReference (realistic looking blockchain hash starting with 0x)
- description: (brief description 1-2 sentences)
- metadata: { key: value } relevant to the stage

Return ONLY a JSON object with a "transactions" array.
`;

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini", // Using a faster model for better response times, gpt-4 also works
      messages: [
        {
          role: "system",
          content:
            "You are a data generator for a gold provenance tracking system.",
        },
        {
          role: "user",
          content: prompt,
        },
      ],
      response_format: { type: "json_object" },
    });

    const content = completion.choices[0].message.content;
    if (!content) {
      throw new Error("Empty response from OpenAI");
    }

    return NextResponse.json(JSON.parse(content));
  } catch (error: any) {
    console.error("OpenAI Error:", error);
    return NextResponse.json(
      { error: "Failed to generate transactions", details: error.message },
      { status: 500 },
    );
  }
}
