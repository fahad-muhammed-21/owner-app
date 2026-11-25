import { API_ENDPOINTS } from '@/api/endpoints';
import { mockPayloads } from './data';

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

interface LoginBody {
  username?: string;
  email?: string;
  password?: string;
}

export async function getMockResponse(
  method: 'GET' | 'POST',
  path: string,
  payload?: unknown
): Promise<unknown> {
  await delay(240);

  if (method === 'POST' && path === API_ENDPOINTS.AUTH_LOGIN) {
    const body = (payload ?? {}) as LoginBody;
    const identity = (body.username ?? body.email ?? '').trim();
    if (!identity || !body.password || body.password.length < 4) {
      throw new Error('Invalid credentials. Enter username and password (min 4 chars in mock mode).');
    }
    return {
      accessToken: `mock-access-token-${Date.now()}`,
      refreshToken: `mock-refresh-token-${Date.now()}`,
      user: {
        id: 'owner-01',
        name: 'Chairman (Olive)',
        username: identity,
        email: identity.includes('@') ? identity : 'chairman@olivepublications.in',
        role: 'Owner / Chairman',
      },
    };
  }

  if (method === 'POST' && path === API_ENDPOINTS.AUTH_REFRESH) {
    return {
      accessToken: `mock-refreshed-access-${Date.now()}`,
      refreshToken: `mock-refresh-token-${Date.now()}`,
      user: {
        id: 'owner-01',
        name: 'Chairman (Olive)',
        username: 'chairman@olivepublications.in',
        role: 'Owner / Chairman',
      },
    };
  }

  if (method === 'POST' && path === API_ENDPOINTS.AUTH_LOGOUT) {
    return { success: true };
  }

  if (path === API_ENDPOINTS.DASHBOARD_SALE_OVERVIEW) {
    const params = (payload ?? {}) as Record<string, unknown>;
    const granularity = String(params.granularity ?? 'daily').toLowerCase();
    const overview = mockPayloads[API_ENDPOINTS.DASHBOARD_SALE_OVERVIEW] as Record<string, unknown>;
    return overview[granularity] ?? overview.daily;
  }

  if (path === API_ENDPOINTS.REPORT_CURRENT_STOCKS) {
    const params = (payload ?? {}) as Record<string, unknown>;
    const search = String(params.search ?? '').toLowerCase().trim();
    const sort = String(params.sort ?? 'value_desc');
    const page = Number(params.page ?? 1);
    const pageSize = Number(params.pageSize ?? 8);

    const stockMock = mockPayloads[API_ENDPOINTS.REPORT_CURRENT_STOCKS] as {
      items: Array<{
        id: string;
        name: string;
        sku: string;
        category: string;
        quantity: number;
        unitPrice: number;
        stockValue: number;
      }>;
    };

    let items = [...stockMock.items];
    if (search) {
      items = items.filter(
        (it) =>
          it.name.toLowerCase().includes(search) ||
          it.sku.toLowerCase().includes(search) ||
          it.category.toLowerCase().includes(search)
      );
    }

    if (sort === 'qty_asc') items.sort((a, b) => a.quantity - b.quantity);
    else if (sort === 'qty_desc') items.sort((a, b) => b.quantity - a.quantity);
    else if (sort === 'name_asc') items.sort((a, b) => a.name.localeCompare(b.name));
    else items.sort((a, b) => b.stockValue - a.stockValue);

    const start = (page - 1) * pageSize;
    return {
      totalCount: items.length,
      items: items.slice(start, start + pageSize),
    };
  }

  return mockPayloads[path] ?? { message: 'No mock configured for endpoint', path };
}
