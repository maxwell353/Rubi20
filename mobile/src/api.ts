export async function accountPost<T>(account: number, path: string, payload: object): Promise<T> {
  const api = process.env.EXPO_PUBLIC_API_URL;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 12000);
  try {
    const options = { credentials: 'include' as const, signal: controller.signal };
    const session = await (await fetch(`${api}/api/session/`, options)).json();
    if (session.account?.id !== account) throw new Error('Sessão alterada. Entre novamente.');
    const response = await fetch(`${api}/api/${path}/`, {
      ...options, method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-CSRFToken': session.csrf },
      body: JSON.stringify({ ...payload, account }),
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || 'Não foi possível concluir a solicitação.');
    return result;
  } catch (error) {
    if (error instanceof Error && error.name === 'Error') throw error;
    throw new Error('Não foi possível acessar o servidor. Verifique a conexão e tente novamente.');
  } finally {
    clearTimeout(timer);
  }
}
