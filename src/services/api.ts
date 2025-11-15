export async function fetchNewMovies() {
  const response = await fetch('http://your-backend-url/movies/new');
  if (!response.ok) throw new Error('Failed to fetch');
  return await response.json();
}
