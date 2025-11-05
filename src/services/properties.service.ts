export interface PropertiesQuery{
  query: String
  filters?: Array<String> | undefined
}
export const getProperties = async (query: PropertiesQuery) => {
  const response = await fetch(`http://${import.meta.env.VITE_BACKEND_SERVER}/api/search`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(query),
  });

  const data = await response.json();
  return data.items;
}

export const getProperty = async (property_id: number) => {
  const response = await fetch(`http://${import.meta.env.VITE_BACKEND_SERVER}/api/properties/${property_id}`);

  const data = await response.json();
  return data.property;
}