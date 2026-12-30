`../wish/wallet.js` is Binance's official wallet connection SDK, bundled from `entry.js`:

    npm i --ignore-scripts @binance/w3w-ethereum-provider@1.1.13 buffer@6 esbuild
    npx esbuild entry.js --bundle --minify --format=esm --target=es2020 --define:process.env.NODE_ENV='"production"' --define:global=globalThis --legal-comments=eof --outfile=wallet.js

`../wish/trust.js` connects Trust Wallet and MetaMask through WalletConnect, bundled from `trust.js`:

    npm i --ignore-scripts --save-exact @walletconnect/sign-client@2.21.8 buffer@6 esbuild
    npx esbuild trust.js --bundle --minify --format=esm --target=es2020 --define:process.env.NODE_ENV='"production"' --define:global=globalThis --legal-comments=eof --outfile=out.js

Stay on 2.21.8, the last version under Apache-2.0; from 2.21.9 the licence limits commercial use.
It is off until `WC_PROJECT` in `../wish/index.html` holds a Project ID from dashboard.reown.com.
The page's domain has to be on that project's allowlist. Only the address is requested, no signing.
