export async function api(path: string, options?: RequestInit) {
  const res = await fetch(import.meta.env.VITE_API_URL + path, {
    headers: {
      "Content-Type": "application/json",
    },
    ...options,
  })

  if (!res.ok) throw new Error("API Error")

  return res.json()
}
