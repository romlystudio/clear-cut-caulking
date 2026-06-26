export async function POST(request) {
  const body = await request.json();

  // This endpoint is Vercel-ready. Later you can connect this to Resend, Gmail,
  // Sanity write tokens, or your own CRM. For now it confirms the form works.
  console.log("New Clear Cut Caulk quote request:", body);

  return Response.json({ ok: true, received: body });
}
