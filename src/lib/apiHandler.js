export function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json",
    },
  });
}

export function withErrorHandler(routeHandler) {
  return async function (request, ...args) {
    try {
      return await routeHandler(request, ...args);
    } catch (error) {
      console.error("[API ERROR]", error);
      const message = error instanceof Error ? error.message : "Internal Server Error";
      return json({ error: message }, 500);
    }
  };
}
