export type Repo = { name: string; url: string; role: string; desc: string; tags: string[] };

/** Open-source software, shown on the Repositories and CV pages. */
export const repos: Repo[] = [
  {
    name: "wl_stats_torch",
    url: "https://github.com/AndreasTersenov/wl_stats_torch",
    role: "Author / maintainer",
    desc: "GPU-accelerated PyTorch library for weak-lensing summary statistics (2D and HEALPix): power spectrum, peak counts, wavelet ℓ1-norm, Minkowski functionals.",
    tags: ["PyTorch", "CUDA", "weak lensing"],
  },
  {
    name: "nn_l1_sbi",
    url: "https://github.com/AndreasTersenov/nn_l1_sbi",
    role: "Author / maintainer",
    desc: "Companion code for the comparison of neural compression with wavelet ℓ1-norm summary statistics.",
    tags: ["SBI", "neural compression", "wavelets"],
  },
  {
    name: "bar_impact",
    url: "https://github.com/AndreasTersenov/bar_impact",
    role: "Author / maintainer",
    desc: "Tools to analyse the impact of baryons on cosmological weak-lensing contours, using several summary statistics and implicit-likelihood inference on HEALPix maps.",
    tags: ["SBI", "baryons", "HEALPix"],
  },
  {
    name: "weaklensing_uq",
    url: "https://github.com/hubert-leterme/weaklensing_uq",
    role: "Co-author / co-maintainer",
    desc: "The PnPMass mass-mapping algorithm, and distribution-free uncertainty quantification for inverse problems.",
    tags: ["uncertainty quantification", "plug-and-play"],
  },
  {
    name: "cosmostat",
    url: "https://github.com/CosmoStat/cosmostat",
    role: "Contributor / maintainer",
    desc: "Python / C++ package for cosmostatistics, developed at the CosmoStat lab (CEA Paris-Saclay).",
    tags: ["cosmostatistics", "C++"],
  },
  {
    name: "particle-reasoners",
    url: "https://github.com/AndreasTersenov/particle-reasoners",
    role: "Author / maintainer",
    desc: "Code behind the blog post “Sampling is sampling”: an audit of particle-filter methods for LLM test-time compute.",
    tags: ["LLMs", "sampling"],
  },
];
