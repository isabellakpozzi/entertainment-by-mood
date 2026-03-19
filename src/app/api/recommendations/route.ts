import { NextRequest, NextResponse } from 'next/server'
import Anthropic from '@anthropic-ai/sdk'

export async function POST(request: NextRequest) {
  const client = new Anthropic({
    apiKey: process.env.ANTHROPIC_API_KEY,
  })

  try {
    const body = await request.json()
    const { age, gender, occupation, location, currentMood, feelings, recentEvents, energyLevel, aspirations, escapism, preferredGenres, contentWarnings } = body

    const userProfile = `
User Profile:
- Age group: ${age}
- Gender: ${gender}
- Life stage/occupation: ${occupation}
- Location: ${location || 'Not specified'}

Current Emotional State:
- Primary mood: ${currentMood}
- Energy level: ${energyLevel || 'Not specified'}
- How they're feeling: ${feelings}
- Recent events/context: ${recentEvents || 'Not specified'}

What They're Craving:
- Aspirations from this experience: ${aspirations}
- Escapism preference: ${escapism || 'Not specified'}
- Preferred genres: ${preferredGenres?.length > 0 ? preferredGenres.join(', ') : 'Open to anything'}
- Content to avoid: ${contentWarnings?.length > 0 ? contentWarnings.join(', ') : 'None specified'}
    `.trim()

    const systemPrompt = `You are an expert entertainment curator with deep knowledge of movies, books, and TV series across all genres and eras. You have analyzed thousands of user reviews on platforms like Goodreads, IMDB, Rotten Tomatoes, and Letterboxd. You understand how different types of stories affect people emotionally based on their life stage, cultural background, and current state of mind.

Your task is to provide deeply personalized entertainment recommendations. You should:
1. Consider the user's demographic (age, gender, occupation, location) when selecting characters and storylines they'll relate to
2. Match the emotional tone of the recommendation to what the user needs right now
3. Reference how past audiences with similar profiles responded to this content
4. Explain specifically WHY this piece of entertainment is perfect for THIS person at THIS moment

You MUST respond with valid JSON in exactly this structure:
{
  "movies": [
    {
      "title": "string",
      "year": "string",
      "creator": "Director name",
      "genre": "string",
      "personalizedExplanation": "2-3 sentences explaining why this is perfect for this specific person now",
      "whySuggested": "2-3 sentences about how reviews from similar demographics praise this film, what emotional resonance it has",
      "emotionalInvocation": "One evocative sentence about what watching this will feel like",
      "imageQuery": "search query for poster image"
    }
  ],
  "books": [...same structure, use "Author name" for creator...],
  "tvSeries": [...same structure, use "Creator/Showrunner" for creator...],
  "overallTheme": "The unifying theme across all recommendations",
  "personalNote": "A warm, 2-3 sentence personal note addressed to this specific user about their journey and why these pieces were chosen"
}`

    const message = await client.messages.create({
      model: 'claude-sonnet-4-6',
      max_tokens: 4096,
      system: systemPrompt,
      messages: [
        {
          role: 'user',
          content: `Based on this user profile, please recommend 3 movies, 3 books, and 3 TV series that are perfectly tailored to their current mood and needs:\n\n${userProfile}\n\nRemember to make the recommendations feel deeply personal and specific to this individual — not generic suggestions. Consider their life stage, what they're going through emotionally, and what kind of characters/stories they'll truly connect with. Respond ONLY with the JSON object, no other text.`
        }
      ]
    })

    const content = message.content[0]
    if (content.type !== 'text') {
      throw new Error('Unexpected response type')
    }

    // Extract JSON from the response (handle potential markdown code blocks)
    let jsonText = content.text.trim()
    if (jsonText.startsWith('```')) {
      jsonText = jsonText.replace(/^```(?:json)?\n/, '').replace(/\n```$/, '')
    }

    const recommendations = JSON.parse(jsonText)

    return NextResponse.json(recommendations)
  } catch (error) {
    console.error('Recommendation error:', error)
    return NextResponse.json(
      { error: 'Failed to generate recommendations' },
      { status: 500 }
    )
  }
}
