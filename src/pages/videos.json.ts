// 次のビルドで YouTube から取れなかったときの控え
import { videos } from '../lib/videos';
export const GET = async () => Response.json(await videos());
