export const dynamic = "force-dynamic";
export const maxDuration = 60;

/** Temporary: can this server reach the payment services? Removed with its branch. */
export async function GET() {
  const hosts = [
    "https://payment.zarinpal.com/pg/v4/payment/request.json",
    "https://sandbox.zarinpal.com/pg/v4/payment/request.json",
    "https://api.zarinpal.com/pg/v4/payment/request.json",
    "https://api.zibal.ir/v1/request",
    "https://gateway.zibal.ir/v1/request",
    "https://nextpay.org/nx/gateway/token",
    "https://pay.ir/pg/send",
    "https://www.skyroom.online/marketplace/events/2nf594",
  ];
  const results = await Promise.all(
    hosts.map(async (url) => {
      const started = Date.now();
      try {
        const answer = await fetch(url, {
          method: url.includes("skyroom") ? "GET" : "POST",
          headers: { "content-type": "application/json", accept: "application/json" },
          body: url.includes("skyroom") ? undefined : "{}",
          signal: AbortSignal.timeout(12000),
        });
        return { url, status: answer.status, ms: Date.now() - started, text: (await answer.text()).slice(0, 160) };
      } catch (error) {
        return { url, failed: String((error as Error).cause ?? error).slice(0, 120), ms: Date.now() - started };
      }
    }),
  );
  return Response.json({ region: process.env.VERCEL_REGION, results });
}
