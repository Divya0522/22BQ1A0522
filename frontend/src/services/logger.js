const TOKEN = import.meta.env.VITE_EVALUATION_TOKEN;

export async function Log(stack, level, pkg, message) {
  const data = {
    stack: stack.toLowerCase(),
    level: level.toLowerCase(),
    package: pkg.toLowerCase(),
    message
  };

  try {
    const response = await fetch("/evaluation-service/logs", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${TOKEN}`
      },
      body: JSON.stringify(data)
    });
    console.log("Frontend log sent:", data);
    console.log("Response status:", response.status);
  } catch (err) {
    console.error("Frontend log failed:", err);
  }
}
