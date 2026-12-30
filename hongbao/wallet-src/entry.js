import { Buffer } from 'buffer';
globalThis.Buffer ||= Buffer;
let instance;
export async function provider() {
  if (!instance) {
    const { getProvider } = await import('@binance/w3w-ethereum-provider');
    instance = getProvider({ chainId: 56, lng: 'zh-CN', showQrCodeModal: true });
  }
  return instance;
}
