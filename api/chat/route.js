export async function POST(req) {
  try {
    const { message } = await req.json();

    return new Response(JSON.stringify({
      reply: "Tu as dit : " + message
    }), {
      status: 200,
      headers: { "Content-Type": "application/json" }
    });

  } catch (error) {
    return new Response(JSON.stringify({
      error: "eurreur veillez réesseyer"
    }), { status: 500 });
  }
}
