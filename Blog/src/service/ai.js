export async function generateAIContent(content) {
  const token = localStorage.getItem("token");

  const res = await fetch("http://localhost:4000/api/ai/generate", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`, // ✅ REQUIRED
    },
    body: JSON.stringify({ content }),
  });

  const data = await res.json();
  console.log("AI RESPONSE:", data);
  return data;
}
