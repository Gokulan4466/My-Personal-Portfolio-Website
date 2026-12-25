import {
  handleContactSubmission,
  isContactDeliveryConfigured,
} from '../server/contactHandler.js';

interface VercelRequest {
  method?: string;
  body?: unknown;
}

interface VercelResponse {
  setHeader(name: string, value: string): void;
  status(code: number): {
    json(body: unknown): unknown;
  };
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method === 'GET') {
    return res.status(200).json({
      ok: true,
      configured: isContactDeliveryConfigured(process.env),
    });
  }

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'GET, POST');
    return res.status(405).json({
      ok: false,
      error: 'Method not allowed. Use GET or POST.',
    });
  }

  const result = await handleContactSubmission(req.body, process.env);
  return res.status(result.status).json(result.body);
}
