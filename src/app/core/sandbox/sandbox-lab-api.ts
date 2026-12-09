/**
 * API simulada do laboratório (Etapa 10).
 *
 * O sandbox não tem rede (CSP `connect-src 'none'`), e isso não muda. Para
 * que as aulas de fetch possam ser praticadas, esta função substitui o
 * `fetch` do documento (ou do Web Worker) por uma versão que responde, sem
 * sair do iframe, a pedidos feitos ao domínio reservado
 * `https://api.devmaster.example` (".example" é reservado pela RFC 2606 e
 * nunca corresponde a um servidor real). Qualquer outro endereço falha com
 * um TypeError, como uma falha de rede, e uma mensagem explica o motivo.
 *
 * As respostas são objetos `Response` de verdade, com status e cabeçalhos,
 * para que o aluno use exatamente o mesmo código que usaria com uma API real.
 *
 * Parâmetros aceitos em qualquer endereço da API:
 * - `atraso=ms`: tempo de resposta (padrão 300 ms, máximo 5000);
 * - `status=NNN`: força um status de erro (400 a 599);
 * - `falha=rede`: simula a falha de conexão (fetch é rejeitado).
 * O cancelamento com AbortController é respeitado.
 *
 * Esta função é serializada com `toString()` e executada dentro do sandbox:
 * não pode depender de nada fora dela nem usar recursos que o compilador
 * converta em funções auxiliares.
 */
export function installSimulatedApi(scope: typeof globalThis): void {
  const HOST = 'api.devmaster.example';
  const DEFAULT_DELAY = 300;
  const MAX_DELAY = 5000;

  // Dados fictícios, usados apenas nos exercícios e exemplos.
  const cursos = [
    { id: 1, titulo: 'Fundamentos de HTML', nivel: 'basico', area: 'html', cargaHoraria: 20 },
    { id: 2, titulo: 'Fundamentos de CSS', nivel: 'basico', area: 'css', cargaHoraria: 24 },
    {
      id: 3,
      titulo: 'Lógica com JavaScript',
      nivel: 'basico',
      area: 'javascript',
      cargaHoraria: 30,
    },
    {
      id: 4,
      titulo: 'Formulários acessíveis',
      nivel: 'intermediario',
      area: 'html',
      cargaHoraria: 12,
    },
    { id: 5, titulo: 'Layouts com Grid', nivel: 'intermediario', area: 'css', cargaHoraria: 16 },
    {
      id: 6,
      titulo: 'Interfaces com o DOM',
      nivel: 'intermediario',
      area: 'javascript',
      cargaHoraria: 18,
    },
    {
      id: 7,
      titulo: 'Consumo de APIs',
      nivel: 'intermediario',
      area: 'javascript',
      cargaHoraria: 14,
    },
    { id: 8, titulo: 'Acessibilidade avançada', nivel: 'avancado', area: 'html', cargaHoraria: 20 },
  ];
  const usuarios = [
    { id: 1, nome: 'Ana Ribeiro', email: 'ana@exemplo.com', cidade: 'Recife' },
    { id: 2, nome: 'Bruno Lima', email: 'bruno@exemplo.com', cidade: 'Curitiba' },
    { id: 3, nome: 'Carla Mendes', email: 'carla@exemplo.com', cidade: 'Belém' },
  ];
  const tarefas = [
    { id: 1, titulo: 'Revisar a aula sobre promises', concluida: true },
    { id: 2, titulo: 'Praticar fetch no laboratório', concluida: false },
    { id: 3, titulo: 'Tratar o estado de erro da busca', concluida: false },
  ];

  const NativeResponse = scope.Response;
  const NativeHeaders = scope.Headers;

  const json = (status: number, body: unknown, extra?: Record<string, string>) => {
    const headers = new NativeHeaders({ 'Content-Type': 'application/json; charset=utf-8' });
    if (extra) for (const name of Object.keys(extra)) headers.set(name, extra[name]);
    return new NativeResponse(status === 204 ? null : JSON.stringify(body), { status, headers });
  };
  const error = (status: number, message: string) => json(status, { erro: message });

  const abortError = () => {
    try {
      return new DOMException('A requisição foi cancelada.', 'AbortError');
    } catch {
      const e = new Error('A requisição foi cancelada.');
      e.name = 'AbortError';
      return e;
    }
  };

  const route = (method: string, url: URL, body: string | null): Response => {
    const parts = url.pathname.split('/').filter((p) => p !== '');
    const [resource, id] = parts;
    const list = (items: readonly Record<string, unknown>[]) =>
      json(200, items, { 'X-Total-Count': String(items.length) });

    if (resource === 'json-invalido' && parts.length === 1) {
      const headers = new NativeHeaders({ 'Content-Type': 'application/json; charset=utf-8' });
      return new NativeResponse('{"cursos": [{"id": 1, "titulo": "Fundamentos', {
        status: 200,
        headers,
      });
    }
    const collections: Record<string, Record<string, unknown>[]> = { cursos, usuarios, tarefas };
    const items = collections[resource ?? ''];
    if (!items || parts.length > 2) return error(404, 'Recurso não encontrado.');

    if (id === undefined) {
      if (method === 'GET') {
        let result = items;
        const nivel = url.searchParams.get('nivel');
        const area = url.searchParams.get('area');
        const busca = (url.searchParams.get('busca') ?? '').trim().toLowerCase();
        if (nivel) result = result.filter((item) => item['nivel'] === nivel);
        if (area) result = result.filter((item) => item['area'] === area);
        if (busca) {
          result = result.filter((item) =>
            String(item['titulo'] ?? item['nome'] ?? '')
              .toLowerCase()
              .includes(busca),
          );
        }
        return list(result);
      }
      if (method === 'POST' && resource === 'tarefas') {
        let data: Record<string, unknown>;
        try {
          data = JSON.parse(body ?? '');
        } catch {
          return error(400, 'O corpo da requisição não é um JSON válido.');
        }
        const titulo = typeof data?.['titulo'] === 'string' ? data['titulo'].trim() : '';
        if (!titulo) return error(422, 'Informe o campo "titulo" com um texto não vazio.');
        const created = { id: tarefas.length + 1, titulo, concluida: false };
        tarefas.push(created);
        return json(201, created, { Location: `/tarefas/${created.id}` });
      }
      return error(405, `O método ${method} não é aceito em /${resource}.`);
    }

    const item = items.find((entry) => String(entry['id']) === id);
    if (!item) return error(404, `Não existe item com id ${id} em /${resource}.`);
    if (method === 'GET') return json(200, item);
    if (method === 'DELETE' && resource === 'tarefas') {
      tarefas.splice(tarefas.indexOf(item as (typeof tarefas)[number]), 1);
      return json(204, null);
    }
    return error(405, `O método ${method} não é aceito em /${resource}/${id}.`);
  };

  const simulatedFetch = (input: RequestInfo | URL, init?: RequestInit): Promise<Response> => {
    const request =
      typeof input === 'object' && input !== null && 'url' in input ? (input as Request) : null;
    const raw = request ? request.url : String(input);
    let url: URL;
    try {
      url = new URL(raw);
    } catch {
      return Promise.reject(
        new TypeError(
          `Endereço inválido: "${raw}". Use um endereço completo, como https://${HOST}/cursos.`,
        ),
      );
    }
    if (url.protocol !== 'https:' || url.hostname !== HOST) {
      console.warn(
        `[rede] O laboratório não acessa a internet. Para praticar, use a API simulada: https://${HOST}/cursos`,
      );
      return Promise.reject(new TypeError('Failed to fetch'));
    }
    const method = String(init?.method ?? request?.method ?? 'GET').toUpperCase();
    const body = typeof init?.body === 'string' ? init.body : null;
    const signal = init?.signal ?? request?.signal ?? null;
    const rawDelay = url.searchParams.get('atraso');
    const requested = rawDelay === null || rawDelay.trim() === '' ? NaN : Number(rawDelay);
    const delay = Number.isFinite(requested)
      ? Math.min(Math.max(requested, 0), MAX_DELAY)
      : DEFAULT_DELAY;
    const forced = Number(url.searchParams.get('status'));
    const networkFailure = url.searchParams.get('falha') === 'rede';

    return new Promise<Response>((resolve, reject) => {
      if (signal?.aborted) {
        reject(abortError());
        return;
      }
      const timer = setTimeout(() => {
        signal?.removeEventListener('abort', onAbort);
        if (networkFailure) {
          reject(new TypeError('Failed to fetch'));
          return;
        }
        if (Number.isInteger(forced) && forced >= 400 && forced <= 599) {
          resolve(error(forced, `Erro ${forced} simulado pelo parâmetro "status".`));
          return;
        }
        resolve(route(method, url, body));
      }, delay);
      const onAbort = () => {
        clearTimeout(timer);
        reject(abortError());
      };
      signal?.addEventListener('abort', onAbort, { once: true });
    });
  };

  Object.defineProperty(scope, 'fetch', {
    value: simulatedFetch,
    configurable: true,
    writable: true,
  });
}
