/**
 * Host half of the EXV Theme Visual bundle.
 *
 * The bundle only declares one plugin row (theme-visual) through cordis.patch.yml;
 * the visual work is client-side, in client.js.
 *
 * 第59棒续（12-31 性能优化）：多一条只读静态路由 /dsh-exv-visual/vvplus-model ——
 * 把「动态主人物+」的模型本体（同目录 vvplus-model.json，由 _work/_visual-client.cjs 从
 * fish-assets.json 的 settings 写出：moc3 / 贴图 / physics / 动作，约 44 MB）按需给视觉包自己的客户端。
 * 资产不再内嵌进 client.js（以前 55.5 MB，每次加载都要下载 / 编译）；客户端只在开场动画播完、
 * 且模型选择为大肥鱼时才 fetch 这条路由。视觉包被移除时路由随插件一起卸载，本体不受影响。
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const MODEL_PATH = '/dsh-exv-visual/vvplus-model';
const MODEL_FILE = path.join(path.dirname(fileURLToPath(import.meta.url)), 'vvplus-model.json');

export const inject = ['webServer'];

export function apply(ctx) {
  /* 进程内缓存一份 44 MB 的 Buffer：只在真的有大肥鱼客户端来取时才读盘 */
  let cache = null;
  let pending = null;
  const loadModel = async () => {
    if (cache) return cache;
    if (!pending) pending = fs.readFile(MODEL_FILE).then((buf) => { cache = buf; return buf; }).finally(() => { pending = null; });
    return pending;
  };
  const handler = async (req, res) => {
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      res.writeHead(405, { allow: 'GET, HEAD' });
      res.end();
      return;
    }
    try {
      const buf = await loadModel();
      res.writeHead(200, {
        'content-type': 'application/json; charset=utf-8',
        'content-length': buf.length,
        'cache-control': 'no-store',
      });
      res.end(req.method === 'HEAD' ? undefined : buf);
    } catch (error) {
      res.writeHead(404, { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' });
      res.end(JSON.stringify({ ok: false, error: 'vvplus-model-missing' }));
    }
  };
  ctx.effect(() => {
    const dispose = ctx.webServer.register({ kind: 'exact', path: MODEL_PATH, handler });
    return () => {
      try { dispose(); } catch (error) { /* already removed */ }
    };
  });
}
