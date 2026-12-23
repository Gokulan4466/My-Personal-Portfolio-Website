import type { VercelRequest, VercelResponse } from '@vercel/node';
import { handleContactSubmission } from '../server/contactHandler.js';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({
      ok: false,
      error: 'Method not allowed. Use POST.',
    });
  }

  const result = await handleContactSubmission(req.body, process.env);
  return res.status(result.status).json(result.body);
}
