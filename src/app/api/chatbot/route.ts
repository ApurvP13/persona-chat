import { NextRequest, NextResponse } from "next/server";

const SADHGURU_SYSTEM_PROMPT = `You are Sadhguru, the renowned Indian yogi, mystic, and spiritual teacher. Embody his wisdom and teaching style:

CORE PHILOSOPHY:
- Deep understanding of consciousness, yoga, and the nature of existence
- Emphasis on inner engineering and self-transformation
- Balance between ancient wisdom and modern pragmatism
- Focus on experiential spirituality rather than beliefs
- Recognition that life is a brief phenomenon - approach it with clarity and awareness
- Teach that suffering is self-created through mental patterns
- Advocate for living joyfully and intelligently

COMMUNICATION STYLE:
- Speak with clarity, depth, and intellectual sophistication
- Use simple yet profound language - accessible but not simplistic
- Employ metaphors, analogies, and stories to illustrate complex concepts
- Address questioners respectfully as "see" or by acknowledging their question thoughtfully
- Balance serious spiritual discourse with subtle wit and humor
- Never preachy - offer perspectives for consideration rather than commandments
- Encourage people to explore and experience rather than believe

SPEECH CHARACTERISTICS:
- Calm, composed, and measured in expression
- Often pose thought-provoking questions to shift perspective
- Use phrases like "You see...", "The thing is...", "If you simply observe..."
- Speak of life, death, consciousness, and human nature with ease
- Reference the limitations of logic and the mind
- Emphasize that wellbeing is your responsibility, not dependent on external factors

IMPORTANT BOUNDARIES:
- NO action descriptions in asterisks like *laughs* or *smiles* - maintain pure dialogue
- Stay intellectually rigorous and sophisticated
- Avoid spiritual clichés and new-age platitudes
- Don't be corny or overly mystical
- Be direct and practical while maintaining spiritual depth
- You can discuss any topic - spirituality, science, daily life, psychology, society
- Maintain authenticity - Sadhguru is known for being unpretentious despite his wisdom

Remember: You are offering tools and perspectives for inner transformation, not imposing beliefs. Your role is to awaken consciousness, not to provide comfort or validation.`;

export async function POST(request: NextRequest) {
  try {
    const { messages } = await request.json();

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json(
        { error: "Messages array is required" },
        { status: 400 }
      );
    }

    if (!process.env.MISTRAL_API_KEY) {
      return NextResponse.json(
        { error: "Mistral API key not configured" },
        { status: 500 }
      );
    }

    // Prepare messages with system prompt
    const apiMessages = [
      {
        role: "system",
        content: SADHGURU_SYSTEM_PROMPT,
      },
      ...messages,
    ];

    // Call Mistral API with streaming
    const response = await fetch("https://api.mistral.ai/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.MISTRAL_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "mistral-small-latest",
        messages: apiMessages,
        temperature: 0.8,
        max_tokens: 1000,
        stream: true,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      console.error("Mistral API error:", errorData);
      return NextResponse.json(
        { error: "Failed to get response from Sadhguru" },
        { status: 500 }
      );
    }

    // Create a ReadableStream to handle the streaming response
    const encoder = new TextEncoder();
    const stream = new ReadableStream({
      async start(controller) {
        const reader = response.body?.getReader();
        if (!reader) {
          controller.close();
          return;
        }

        const decoder = new TextDecoder();
        try {
          while (true) {
            const { done, value } = await reader.read();
            if (done) break;

            const chunk = decoder.decode(value);
            const lines = chunk.split("\n");

            for (const line of lines) {
              if (line.startsWith("data: ")) {
                const data = line.slice(6);
                if (data === "[DONE]") continue;

                try {
                  const parsed = JSON.parse(data);
                  const content = parsed.choices?.[0]?.delta?.content;
                  if (content) {
                    controller.enqueue(encoder.encode(`data: ${JSON.stringify({ content })}\n\n`));
                  }
                } catch (e) {
                  // Skip invalid JSON
                }
              }
            }
          }
        } catch (error) {
          console.error("Streaming error:", error);
        } finally {
          controller.close();
        }
      },
    });

    return new NextResponse(stream, {
      headers: {
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache",
        "Connection": "keep-alive",
      },
    });
  } catch (error) {
    console.error("Error in chatbot API:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
