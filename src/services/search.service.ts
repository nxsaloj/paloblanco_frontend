export const getHistory = async (query: String) => {
  const response = await fetch(`http://${import.meta.env.VITE_BACKEND_SERVER}/api/search/history`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ query }),
  });
  const data = await response.json();
  return data.items;
}