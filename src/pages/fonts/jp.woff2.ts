import { jpFont } from '../../lib/jpfont';

export const GET = async () => new Response(new Uint8Array(await jpFont()), { headers: { 'Content-Type': 'font/woff2' } });
