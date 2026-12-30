`../wish/wallet.js` is Binance's official wallet connection SDK, bundled from `entry.js`:

    npm i --ignore-scripts @binance/w3w-ethereum-provider@1.1.13 buffer@6 esbuild
    npx esbuild entry.js --bundle --minify --format=esm --target=es2020 --define:process.env.NODE_ENV='"production"' --define:global=globalThis --legal-comments=eof --outfile=wallet.js
