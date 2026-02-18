import { StreamingTextResponse } from 'ai';

export const runtime = 'edge';

export async function POST(req: Request) {
  const { messages } = await req.json();
  const lastMessage = messages[messages.length - 1].content.toLowerCase();

  const encoder = new TextEncoder();
  const stream = new ReadableStream({
    async start(controller) {
      const send = (text: string) => {
        controller.enqueue(encoder.encode(text));
      };

      send("Thinking... I can help with that. ");
      await new Promise(r => setTimeout(r, 800));

      if (lastMessage.includes('symptom') || lastMessage.includes('feel')) {
        send("I've pulled up the record tool for you. ");
        await new Promise(r => setTimeout(r, 400));
        send("[COMPONENT:SymptomLogger]");
        await new Promise(r => setTimeout(r, 1000));
        send(" Please log your symptoms so I can better assist.");
      } else if (lastMessage.includes('appoint') || lastMessage.includes('date')) {
        send("Let's get that scheduled. ");
        send("[COMPONENT:DatePicker]");
        await new Promise(r => setTimeout(r, 1000));
        send(" Select a date that works for you.");
      } else {
        send("I'm not sure which tool you need, but I'm here to chat! [COMPONENT:SymptomLogger]");
        await new Promise(r => setTimeout(r, 500));
        send(" Maybe checking symptoms would help?");
      }

      controller.close();
    },
  });

  return new StreamingTextResponse(stream);
}
