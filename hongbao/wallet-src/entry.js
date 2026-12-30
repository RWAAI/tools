import { Buffer } from 'buffer';
globalThis.Buffer ||= Buffer;
const instances = {};
export async function provider(lng = 'zh-CN') {
  if (!instances[lng]) {
    const { getProvider } = await import('@binance/w3w-ethereum-provider');
    instances[lng] = getProvider({ chainId: 56, lng, showQrCodeModal: true });
  }
  return instances[lng];
}
