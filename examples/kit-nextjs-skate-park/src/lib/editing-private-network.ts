import { NextRequest } from 'next/server';

type EditingHandler = (req: NextRequest) => Promise<Response> | Response;

/**
 * Pages is an https site calling this http://localhost app.
 * Chrome only allows that when the response includes this header.
 */
export function allowLocalhostFromPages(handler: EditingHandler): EditingHandler {
  return async (req) => {
    const response = await handler(req);
    const headers = new Headers(response.headers);
    headers.set('Access-Control-Allow-Private-Network', 'true');

    return new Response(response.status === 204 ? null : response.body, {
      status: response.status,
      statusText: response.statusText,
      headers,
    });
  };
}
