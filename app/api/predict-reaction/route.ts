import { generateText } from 'ai'
import { createGroq } from '@ai-sdk/groq'

const groq = createGroq({
  apiKey: process.env.GROQ_API_KEY,
})

export async function POST(req: Request) {
  try {
    const { reactants } = await req.json()

    if (!reactants || reactants.trim().length === 0) {
      return Response.json({ error: 'Please enter reactants' }, { status: 400 })
    }

    const { text } = await generateText({
      model: groq('llama-3.3-70b-versatile'),
      messages: [
        {
          role: 'system',
          content: `You are an expert chemist. Given chemical reactants, predict the complete reaction.

You MUST respond with ONLY a valid JSON object (no markdown, no code blocks, no explanation outside JSON) in this exact format:
{
  "balancedEquation": "The fully balanced chemical equation with proper coefficients (e.g., 2H2 + O2 → 2H2O)",
  "reactionType": "One of: acid-base, redox, precipitation, organic-addition, combustion, synthesis, decomposition, single-displacement, double-displacement, neutralization, other",
  "products": ["Array", "of", "product", "formulas"],
  "conditions": "Required conditions like temperature, pressure, catalysts, or 'Standard conditions' if none needed",
  "explanation": "Brief explanation of what happens in this reaction",
  "mechanism": [
    {"step": 1, "description": "First step description", "species": "Key species involved"},
    {"step": 2, "description": "Second step description", "species": "Key species involved"}
  ]
}

Be accurate and use proper chemical notation. Always balance the equation correctly.`,
        },
        {
          role: 'user',
          content: `Predict the complete chemical reaction for: ${reactants}`,
        },
      ],
    })

    // Parse the JSON response
    let parsed
    try {
      // Clean the response - remove any markdown code blocks if present
      let cleanedText = text.trim()
      if (cleanedText.startsWith('```json')) {
        cleanedText = cleanedText.slice(7)
      } else if (cleanedText.startsWith('```')) {
        cleanedText = cleanedText.slice(3)
      }
      if (cleanedText.endsWith('```')) {
        cleanedText = cleanedText.slice(0, -3)
      }
      cleanedText = cleanedText.trim()
      
      parsed = JSON.parse(cleanedText)
    } catch {
      console.error('Failed to parse AI response:', text)
      return Response.json({ 
        error: 'Failed to parse reaction prediction. Please try again.' 
      }, { status: 500 })
    }

    return Response.json({ 
      reaction: {
        balancedEquation: parsed.balancedEquation || 'Unable to predict',
        reactionType: parsed.reactionType || 'other',
        reactants: reactants.split(/[+→\->]/).map((r: string) => r.trim()).filter(Boolean),
        products: parsed.products || [],
        conditions: parsed.conditions || 'Standard conditions',
        explanation: parsed.explanation || '',
      },
      mechanism: parsed.mechanism || [],
    })
  } catch (error) {
    console.error('Prediction error:', error)
    return Response.json({ 
      error: 'Failed to predict reaction. Please try again.' 
    }, { status: 500 })
  }
}
