const HDWalletProvider = require('@truffle/hdwallet-provider');

const mnemonic = "fee sea kidney coral garden glimpse lunar device whisper suspect concert suggest";

module.exports = {
  networks: {
    development: {
      provider: () =>
        new HDWalletProvider({
          mnemonic: {
            phrase: mnemonic,
          },
          providerOrUrl: "http://127.0.0.1:7545",
          numberOfAddresses: 10,
          shareNonce: true,
          derivationPath: `m/44'/60'/0'/0/`,
        }),
      network_id: 5777,       // Match Ganache workspace network ID
      gas: 6721975,           // Gas limit
      gasPrice: 20000000000,  // 20 Gwei
    },
  },

  mocha: {
    // timeout: 100000
  },

  compilers: {
    solc: {
      version: "0.8.20", // Match your contract version
    },
  },
};
