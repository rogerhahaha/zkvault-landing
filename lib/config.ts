const NETWORK = (process.env.NEXT_PUBLIC_NETWORK || 'testnet') as 'testnet' | 'mainnet';

export const config = {
  network: NETWORK,
  isTestnet: NETWORK === 'testnet',
  // Hard-coded testnet values (mainnet values to be filled in Q4 2026):
  rpc: NETWORK === 'testnet'
    ? 'https://api.explorer.provable.com/v1/testnet'
    : 'https://api.explorer.provable.com/v1/mainnet',
  vaultProgram: NETWORK === 'testnet' ? 'zkvault_personal_v2_1.aleo' : 'TBD_MAINNET_PROGRAM',
  vaultAddress: NETWORK === 'testnet'
    ? 'aleo10qdsj7zserwkkpytx50l3xhdrnjretr00nj5urydmn90755suq8qh7glqm'
    : 'TBD_MAINNET_ADDRESS',
  deployTx: NETWORK === 'testnet'
    ? 'at1hsqrg07g2k4drnkns3lz8j0uzytsaf65v8gdtvumwdxngplygcqsptkz8q'
    : 'TBD',
  githubRepo: 'https://github.com/rogerhahaha/zkvault_personal_v2_1',
  explorerBase: NETWORK === 'testnet'
    ? 'https://explorer.provable.com/transaction/'
    : 'https://explorer.provable.com/transaction/',  // mainnet uses same explorer
  metrics: {
    testnet: { totalTx: 43, functions: 31, criticalTests: 3, openFindings: 0 },
    mainnet: { totalTx: 0, functions: 31, criticalTests: 3, openFindings: 0 },
  }[NETWORK],
};

export function truncateAddress(address: string, startChars = 12, endChars = 6): string {
  if (address.length <= startChars + endChars) return address;
  return `${address.slice(0, startChars)}...${address.slice(-endChars)}`;
}
