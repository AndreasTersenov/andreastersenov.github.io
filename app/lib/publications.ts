import type { Pub } from "../components/PublicationCard";

export type FullPub = Pub & { topic: "lensing" | "stats" | "ml" | "other"; selected?: boolean };

/** Every publication, newest first. The home page shows the ones marked `selected`. */
export const publications: FullPub[] = [
  {
    title: "Impact of source clustering on weak lensing higher-order statistics",
    authors: "S.-g. Hwang, N. Porqueres, A. Tersenov, J.-L. Starck",
    venue: "Submitted to Astronomy & Astrophysics",
    year: 2026, tags: ["higher-order statistics", "systematics"], topic: "stats",
    arxiv: "2611.40745",
  },
  {
    title: "The joint wavelet ℓ1-norm matches neural compression for tomographic weak-lensing inference",
    authors: "A. Tersenov, J.-L. Starck, M. Kilbinger",
    venue: "Submitted to Astronomy & Astrophysics",
    year: 2026, tags: ["wavelets", "neural compression"], topic: "stats",
    arxiv: "2611.38212", code: "https://github.com/AndreasTersenov/nn_l1_sbi", selected: true,
  },
  {
    title: "FAIR Universe Weak Lensing ML Uncertainty Challenge: Dataset and Cosmological Inference Competition",
    authors: "B. Dai, P.-W. Chang, …, A. Tersenov, et al.",
    venue: "arXiv preprint",
    year: 2026, tags: ["NeurIPS 2025 challenge", "uncertainty quantification"], topic: "ml",
    arxiv: "2611.10228",
  },
  {
    title: "Mitigating baryonic effects in weak lensing with higher-order statistics",
    authors: "A. Tersenov, S. Guerrini, J.-L. Starck, M. Kilbinger",
    venue: "Accepted in Astronomy & Astrophysics",
    year: 2026, tags: ["higher-order statistics", "baryons"], topic: "stats",
    arxiv: "2609.09131", code: "https://github.com/AndreasTersenov/bar_impact", selected: true,
  },
  {
    title: "UNIONS-3500 Weak Lensing: I. A Galaxy Shape Catalogue in the Northern Sky",
    authors: "F. Hervas-Peters, …, A. Tersenov, et al.",
    venue: "Submitted to Astronomy & Astrophysics",
    year: 2026, tags: ["UNIONS", "shape catalogue"], topic: "lensing",
    arxiv: "2605.13549",
  },
  {
    title: "A plug-and-play approach with fast uncertainty quantification for weak lensing mass mapping",
    authors: "H. Leterme, A. Tersenov, J. Fadili, J.-L. Starck",
    venue: "A&A 710, A292",
    year: 2026, tags: ["mass mapping", "uncertainty quantification"], topic: "ml",
    arxiv: "2603.22006", doi: "10.1051/0004-6361/202557652", code: "https://github.com/hubert-leterme/weaklensing_uq", selected: true,
  },
  {
    title: "Euclid preparation. LXXXV. Toward a DR1 application of higher-order weak lensing statistics",
    authors: "Euclid Collaboration: S. Vinciguerra, …, A. Tersenov, et al.",
    venue: "A&A 707, A235",
    year: 2026, tags: ["Euclid", "HOWLS"], topic: "stats",
    arxiv: "2510.04953", doi: "10.1051/0004-6361/202557573",
  },
  {
    title: "Impact of weak-lensing mass-mapping algorithms on cosmology inference",
    authors: "A. Tersenov, L. Baumont, J.-L. Starck, M. Kilbinger",
    venue: "A&A 698, A25",
    year: 2025, tags: ["mass mapping", "inference"], topic: "lensing",
    arxiv: "2501.06961", doi: "10.1051/0004-6361/202553707", selected: true,
  },
  {
    title: "Plug-and-play mass mapping with joint reconstruction across several redshift bins",
    authors: "H. Leterme, A. Tersenov, J.-L. Starck",
    venue: "In preparation",
    tags: ["mass mapping", "tomography"], topic: "ml",
  },
  {
    title:
      "Cosmic-ray air-shower simulations across the ankle: mixed Galactic composition with new physics above 50 TeV",
    authors: "S. Romanopoulos, A. Tersenov, V. Pavlidou",
    venue: "38th International Cosmic Ray Conference, p. 495",
    year: 2024, tags: ["UHECR", "proceedings"], topic: "other",
  },
];
