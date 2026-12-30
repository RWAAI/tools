// WalletConnect for Trust Wallet and MetaMask in phone browsers.
// Asks for the wallet address on BNB Smart Chain only. No signing or sending methods are requested.
import { Buffer } from 'buffer';
globalThis.Buffer ||= Buffer;
import { SignClient } from '@walletconnect/sign-client';

const reason = { code: 6000, message: 'User disconnected.' };
let client;
const getClient = projectId => client ??= SignClient.init({
  projectId, logger: 'silent', telemetryEnabled: false, customStoragePrefix: 'bstocks',
  metadata: { name: 'bStocks.gift', description: 'bStocks red packet', url: location.origin, icons: [new URL('icon.png', import.meta.url).href] },
}).catch(error => { client = null; throw error; });

// The small part of an EIP-1193 provider that the page uses.
function provider(sign, session) {
  const accounts = () => session.namespaces.eip155?.accounts.filter(a => a.startsWith('eip155:56:')).map(a => a.split(':')[2]) ?? [];
  return {
    request: async ({ method }) => {
      if (method !== 'eth_accounts' && method !== 'eth_requestAccounts') throw new Error('Not supported: ' + method);
      return accounts();
    },
    on(event, listener) {
      const mine = x => x.topic === session.topic;
      if (event === 'disconnect') for (const name of ['session_delete', 'session_expire']) sign.on(name, x => { if (mine(x)) listener(); });
      if (event === 'accountsChanged') sign.on('session_update', x => {
        if (mine(x)) { session = { ...session, namespaces: x.params.namespaces }; listener(accounts()); }
      });
    },
    disconnect: () => sign.disconnect({ topic: session.topic, reason }).catch(() => {}),
  };
}

// Starts a request. `uri` goes to the wallet; `approved` resolves once the person confirms there.
export async function start(projectId) {
  const sign = await getClient(projectId);
  // The page always starts disconnected, so end what an earlier visit left behind.
  for (const { topic } of sign.session.getAll()) sign.disconnect({ topic, reason }).catch(() => {});
  const { uri, approval } = await sign.connect({ optionalNamespaces: { eip155: {
    chains: ['eip155:56'], methods: ['eth_accounts', 'eth_requestAccounts'], events: ['accountsChanged', 'chainChanged'],
  } } });
  return { uri, approved: approval().then(session => provider(sign, session)) };
}

// iPhone cuts the connection while the wallet app is in front. Coming back, reconnect and pick up the answer.
export const resume = () => client?.then(sign => sign.core.relayer.restartTransport()).catch(() => {});
