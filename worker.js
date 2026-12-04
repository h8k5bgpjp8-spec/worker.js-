export default {
  async fetch(request) {
    const corsHeaders = {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type"
    };

    if (request.method === "OPTIONS") {
      return new Response(null, { headers: corsHeaders });
    }

    const prizes = ["10 Coins", "50 Coins", "Try Again", "100 Coins", "Mystery Box", "25 Coins"];
    const won = prizes[Math.floor(Math.random() * prizes.length)];

    return new Response(
      JSON.stringify({
        ok: true,
        unlocked: true,
        spinAvailable: true,
        reward: won
      }),
      {
        headers: {
          "Content-Type": "application/json",
          ...corsHeaders
        }
      }
    );
  }
};
