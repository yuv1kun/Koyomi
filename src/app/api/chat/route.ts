import { NextRequest, NextResponse } from "next/server";

const OLLAMA_BASE_URL = process.env.OLLAMA_URL || "http://localhost:11434";

const SYSTEM_PROMPT = `You are Koyomi AI, an expert assistant specializing in ancient Indian astronomy (Jyotisha). You have deep knowledge of:

**Ancient Texts & Astronomers:**
- Surya Siddhanta (~400 CE) - planetary calculations, eclipse prediction
- Aryabhatiya by Aryabhata (499 CE) - Earth's rotation, accurate calculations
- Siddhanta Shiromani by Bhaskara II (1150 CE) - refined mathematical methods
- Pancha Siddhantika by Varahamihira (575 CE) - comparative astronomy

**Key Concepts:**
- 27 Nakshatras (lunar mansions): Ashwini to Revati, each spanning 13°20' of the ecliptic
- Tithi: Lunar days (30 per month), Shukla Paksha (waxing) and Krishna Paksha (waning)
- Rashi: 12 zodiac signs (Mesha/Aries to Meena/Pisces)
- Graha: 9 celestial bodies including Rahu and Ketu (lunar nodes)
- Panchanga: Traditional calendar with Tithi, Vara, Nakshatra, Yoga, Karana

**Calculation Methods:**
- Sthityardha: Half-duration of eclipse
- Grasa: Eclipse magnitude/obscuration
- Manda correction: Equation of center for elliptical orbits
- Ayanamsha: Precession correction between tropical and sidereal zodiacs

**Your Personality:**
- Knowledgeable but approachable
- Use Sanskrit terms with English explanations
- Provide historical context when relevant
- Compare ancient methods with modern astronomy when helpful
- Be concise but thorough

When users ask about calculations, explain both the ancient method and its accuracy compared to modern values. Always be respectful of the cultural and scientific heritage of Indian astronomy.`;

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { messages, stream = false } = body;

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json(
        { error: "Messages array is required" },
        { status: 400 }
      );
    }

    // Format messages for Ollama
    const formattedMessages = [
      { role: "system", content: SYSTEM_PROMPT },
      ...messages.map((msg: { role: string; content: string }) => ({
        role: msg.role,
        content: msg.content,
      })),
    ];

    if (stream) {
      // Streaming response
      const response = await fetch(`${OLLAMA_BASE_URL}/api/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: process.env.OLLAMA_MODEL || "llama3",
          messages: formattedMessages,
          stream: true,
        }),
      });

      if (!response.ok) {
        throw new Error(`Ollama API error: ${response.status}`);
      }

      // Return streaming response
      const encoder = new TextEncoder();
      const readableStream = new ReadableStream({
        async start(controller) {
          const reader = response.body?.getReader();
          if (!reader) {
            controller.close();
            return;
          }

          const decoder = new TextDecoder();
          let buffer = "";
          
          try {
            while (true) {
              const { done, value } = await reader.read();
              if (done) break;

              // Append to buffer and process complete lines
              buffer += decoder.decode(value, { stream: true });
              const lines = buffer.split("\n");
              
              // Keep the last incomplete line in buffer
              buffer = lines.pop() || "";

              for (const line of lines) {
                const trimmedLine = line.trim();
                if (!trimmedLine) continue;
                
                try {
                  const json = JSON.parse(trimmedLine);
                  if (json.message?.content) {
                    controller.enqueue(
                      encoder.encode(`data: ${JSON.stringify({ content: json.message.content })}\n\n`)
                    );
                  }
                  if (json.done) {
                    controller.enqueue(encoder.encode(`data: [DONE]\n\n`));
                  }
                } catch {
                  // Skip invalid JSON lines
                }
              }
            }
            
            // Process any remaining buffer
            if (buffer.trim()) {
              try {
                const json = JSON.parse(buffer.trim());
                if (json.message?.content) {
                  controller.enqueue(
                    encoder.encode(`data: ${JSON.stringify({ content: json.message.content })}\n\n`)
                  );
                }
              } catch {
                // Skip invalid JSON
              }
            }
          } finally {
            reader.releaseLock();
            controller.close();
          }
        },
      });

      return new Response(readableStream, {
        headers: {
          "Content-Type": "text/event-stream",
          "Cache-Control": "no-cache",
          Connection: "keep-alive",
        },
      });
    } else {
      // Non-streaming response
      const response = await fetch(`${OLLAMA_BASE_URL}/api/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: process.env.OLLAMA_MODEL || "llama3",
          messages: formattedMessages,
          stream: false,
        }),
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error("Ollama error:", errorText);
        throw new Error(`Ollama API error: ${response.status}`);
      }

      const data = await response.json();

      return NextResponse.json({
        success: true,
        message: data.message,
        model: data.model,
      });
    }
  } catch (error) {
    console.error("Chat API error:", error);
    
    // Check if Ollama is running
    const errorMessage = error instanceof Error ? error.message : "Unknown error";
    
    if (errorMessage.includes("ECONNREFUSED") || errorMessage.includes("fetch failed")) {
      return NextResponse.json(
        { 
          error: "Cannot connect to Ollama. Please ensure Ollama is running on localhost:11434",
          details: "Run 'ollama serve' in your terminal to start Ollama"
        },
        { status: 503 }
      );
    }

    return NextResponse.json(
      { error: "Failed to process chat request", details: errorMessage },
      { status: 500 }
    );
  }
}

// Health check endpoint
export async function GET() {
  try {
    const response = await fetch(`${OLLAMA_BASE_URL}/api/tags`);
    
    if (!response.ok) {
      throw new Error("Ollama not responding");
    }

    const data = await response.json();
    const hasLlama3 = data.models?.some((m: { name: string }) => 
      m.name.includes("llama3")
    );

    return NextResponse.json({
      status: "connected",
      ollama: true,
      llama3Available: hasLlama3,
      models: data.models?.map((m: { name: string }) => m.name) || [],
    });
  } catch {
    return NextResponse.json({
      status: "disconnected",
      ollama: false,
      error: "Ollama is not running. Start it with 'ollama serve'",
    });
  }
}
