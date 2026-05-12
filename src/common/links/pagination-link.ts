import { Request } from 'express';

export function buildPaginationLinkHeader(
  req: Request,
  page: number,
  limit: number,
  total: number,
): string | null {
  const lastPage = Math.max(1, Math.ceil(total / limit));
  const links: string[] = [];
  const baseUrl = `${req.protocol}://${req.get('host')}${req.path}`;

  const createLink = (
    targetPage: number,
    rel: 'first' | 'prev' | 'next' | 'last',
  ) => {
    const url = new URL(baseUrl);

    Object.entries(req.query).forEach(([key, value]) => {
      if (Array.isArray(value)) {
        value.forEach((item) => url.searchParams.append(key, String(item)));
      } else if (value !== undefined) {
        url.searchParams.set(key, String(value));
      }
    });

    url.searchParams.set('page', String(targetPage));
    url.searchParams.set('limit', String(limit));

    links.push(`<${url.toString()}>; rel="${rel}"`);
  };

  if (page > 1) {
    createLink(1, 'first');
    createLink(page - 1, 'prev');
  }

  if (page < lastPage) {
    createLink(page + 1, 'next');
    createLink(lastPage, 'last');
  }

  return links.length ? links.join(', ') : null;
}
