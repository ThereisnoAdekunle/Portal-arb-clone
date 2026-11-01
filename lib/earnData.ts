export const earnOpportunities = [
  // --- ETHEREUM MAINNET ---
  {
    id: "eth-lido",
    type: "Staking",
    protocol: "Lido Finance",
    chain: "Ethereum",
    name: "Stake ETH",
    assets: ["ETH"],
    apy: "3.5%",
    tvl: "$14.2B",
    icons: ["/logos/ethereum-eth-logo.png"],
    description: "Stake your ETH and receive stETH to earn daily rewards while maintaining liquidity.",
    isHot: true
  },
  {
    id: "eth-aave-usdc",
    type: "Lending",
    protocol: "Aave V3",
    chain: "Ethereum",
    name: "Lend USDC",
    assets: ["USDC"],
    apy: "5.2%",
    tvl: "$840M",
    icons: ["/logos/usd-coin-usdc-logo.png"],
    description: "Supply USDC to the Aave money market and earn variable interest.",
    isHot: false
  },
  {
    id: "eth-uni-eth-usdc",
    type: "Liquidity Pool",
    protocol: "Uniswap V3",
    chain: "Ethereum",
    name: "ETH / USDC",
    assets: ["ETH", "USDC"],
    apy: "18.5%",
    tvl: "$45.6M",
    icons: ["/logos/ethereum-eth-logo.png", "/logos/usd-coin-usdc-logo.png"],
    description: "Provide liquidity to the most active pair on Ethereum and earn trading fees.",
    isHot: true
  },
  {
    id: "eth-pendle-steth",
    type: "Vault",
    protocol: "Pendle Finance",
    chain: "Ethereum",
    name: "PT-stETH",
    assets: ["stETH"],
    apy: "12.8%",
    tvl: "$120M",
    icons: ["/logos/lido-dao-ldo-logo.png", "/logos/pendle-pendle-logo.png"],
    description: "Buy principal tokens at a discount and earn fixed yield upon maturity.",
    isHot: true
  },

  // --- ARBITRUM ---
  {
    id: "arb-gmx",
    type: "Liquidity Pool",
    protocol: "GMX",
    chain: "Arbitrum",
    name: "GLP Vault",
    assets: ["ETH", "BTC", "USDC"],
    apy: "22.4%",
    tvl: "$540M",
    icons: ["/logos/gmx.png", "/logos/usd-coin-usdc-logo.png"],
    description: "Provide liquidity to the GMX basket and earn trading fees + esGMX rewards.",
    isHot: true
  },
  {
    id: "arb-radiant",
    type: "Lending",
    protocol: "Radiant Capital",
    chain: "Arbitrum",
    name: "Lend USDT",
    assets: ["USDT"],
    apy: "9.1%",
    tvl: "$85M",
    icons: ["/logos/tether-usdt-logo.png"],
    description: "Omnichain money market. Lend USDT and earn high yield on Arbitrum.",
    isHot: false
  },
  {
    id: "arb-camelot-arb-eth",
    type: "Liquidity Pool",
    protocol: "Camelot",
    chain: "Arbitrum",
    name: "ARB / ETH",
    assets: ["ARB", "ETH"],
    apy: "28.5%",
    tvl: "$15.4M",
    icons: ["/logos/arbitrum-arb-logo.png", "/logos/ethereum-eth-logo.png"],
    description: "High-yield LP on Arbitrum with boosted rewards for early liquidity providers.",
    isHot: true
  },

  // --- OPTIMISM ---
  {
    id: "op-velo-eth-usdc",
    type: "Liquidity Pool",
    protocol: "Velodrome",
    chain: "Optimism",
    name: "ETH / USDC",
    assets: ["ETH", "USDC"],
    apy: "16.2%",
    tvl: "$42M",
    icons: ["/logos/ethereum-eth-logo.png", "/logos/usd-coin-usdc-logo.png"],
    description: "The central trading and liquidity marketplace on Optimism.",
    isHot: true
  },
  {
    id: "op-aave-op",
    type: "Lending",
    protocol: "Aave V3",
    chain: "Optimism",
    name: "Lend OP",
    assets: ["OP"],
    apy: "4.8%",
    tvl: "$28M",
    icons: ["/logos/optimism-ethereum-op-logo.png"],
    description: "Supply OP tokens to the Optimism money market.",
    isHot: false
  },

  // --- BASE ---
  {
    id: "base-aero-eth-usdc",
    type: "Liquidity Pool",
    protocol: "Aerodrome",
    chain: "Base",
    name: "ETH / USDC",
    assets: ["ETH", "USDC"],
    apy: "35.1%",
    tvl: "$110M",
    icons: ["/logos/ethereum-eth-logo.png", "/logos/usd-coin-usdc-logo.png"],
    description: "The central liquidity hub on Base. High emissions for early LPs.",
    isHot: true
  },
  {
    id: "base-moonwell",
    type: "Lending",
    protocol: "Moonwell",
    chain: "Base",
    name: "Lend USDC",
    assets: ["USDC"],
    apy: "6.4%",
    tvl: "$35M",
    icons: ["/logos/usd-coin-usdc-logo.png"],
    description: "Open lending and borrowing protocol on Base.",
    isHot: false
  },

  // --- POLYGON ---
  {
    id: "poly-quick",
    type: "Liquidity Pool",
    protocol: "QuickSwap",
    chain: "Polygon",
    name: "MATIC / USDC",
    assets: ["MATIC", "USDC"],
    apy: "14.2%",
    tvl: "$18M",
    icons: ["/logos/polygon-matic-logo.png", "/logos/usd-coin-usdc-logo.png"],
    description: "The leading DEX on Polygon. Earn fees from MATIC pairs.",
    isHot: false
  },

  // --- BNB CHAIN ---
  {
    id: "bnb-pancake",
    type: "Liquidity Pool",
    protocol: "PancakeSwap",
    chain: "BNB Chain",
    name: "BNB / BUSD",
    assets: ["BNB", "BUSD"],
    apy: "11.5%",
    tvl: "$250M",
    icons: ["/logos/bnb-bnb-logo.png", "/logos/binance-usd-busd-logo.png"],
    description: "Farm CAKE and earn trading fees on the biggest DEX on BNB Chain.",
    isHot: false
  },

  // --- AVALANCHE ---
  {
    id: "avax-traderjoe",
    type: "Liquidity Pool",
    protocol: "Trader Joe",
    chain: "Avalanche",
    name: "AVAX / USDC",
    assets: ["AVAX", "USDC"],
    apy: "19.8%",
    tvl: "$45M",
    icons: ["/logos/avalanche-avax-logo.png", "/logos/usd-coin-usdc-logo.png"],
    description: "Earn Avalanche's native DEX fees and JOE emissions.",
    isHot: true
  },
  {
    id: "avax-benqi",
    type: "Lending",
    protocol: "Benqi",
    chain: "Avalanche",
    name: "Lend AVAX",
    assets: ["AVAX"],
    apy: "7.2%",
    tvl: "$60M",
    icons: ["/logos/avalanche-avax-logo.png"],
    description: "Algorithmic liquidity market on Avalanche.",
    isHot: false
  }
];