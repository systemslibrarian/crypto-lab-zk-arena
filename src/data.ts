// data.ts — comparison corpus for zk-SNARK vs zk-STARK.
// Figures are representative orders of magnitude for typical modern systems
// (e.g. Groth16 / PLONK-family SNARKs vs FRI-based STARKs). Exact numbers vary
// by circuit, curve, field, and parameter choice.

export type Winner = 'snark' | 'stark' | 'tie';

export interface Dimension {
	id: string;
	label: string;
	snark: string; // SNARK value
	stark: string; // STARK value
	winner: Winner; // who is generally favoured on this axis
	detail: string; // one-line explanation
}

export const DIMENSIONS: Dimension[] = [
	{
		id: 'proof-size',
		label: 'Proof size',
		snark: '~200 B \u2013 1.5 KB',
		stark: '~40 \u2013 200 KB',
		winner: 'snark',
		detail: 'SNARKs produce tiny, near-constant-size proofs. STARK proofs are far larger and grow polylogarithmically with the computation.',
	},
	{
		id: 'verify-time',
		label: 'Verifier time',
		snark: 'near-constant; can be slower per proof',
		stark: 'polylogarithmic; often fast',
		winner: 'tie',
		detail: 'Highly circuit-dependent. SNARK verification is near-constant (a few pairings) but some benchmarks find it slower per proof than STARK verification, which is polylogarithmic. Neither universally wins.',
	},
	{
		id: 'prove-time',
		label: 'Prover time / scalability',
		snark: 'backend and workload dependent',
		stark: 'parallelism and scaling depend on backend',
		winner: 'tie',
		detail: 'No universal performance winner. Compare the same workload, implementation/backend, curve or field, security target and machine. Include witness generation, serialization, memory and failures; separate indexing from ceremony costs. zk-Bench (ePrint 2023/1503) measures particular stacks, not a family-wide ordering.',
	},
	{
		id: 'trusted-setup',
		label: 'Trusted setup',
		snark: 'common, but not universal',
		stark: 'none (transparent)',
		winner: 'stark',
		detail: 'Many deployed pairing-based SNARKs need a structured setup ceremony, but transparent or IPA-based SNARKs do not. Transparency is defining for STARKs: there is no secret setup trapdoor.',
	},
	{
		id: 'pq-security',
		label: 'Post-quantum security',
		snark: 'usually NOT pq-secure',
		stark: 'plausibly pq-secure',
		winner: 'stark',
		detail: 'Quantum computers exist today. The risk to pairing- and discrete-log-based SNARKs requires a much larger, fault-tolerant machine. Transparent FRI-based systems replace those algebraic commitments with hash-based ones and are plausibly post-quantum, subject to the hash, security model and parameters.',
	},
	{
		id: 'assumptions',
		label: 'Cryptographic assumptions',
		snark: 'varies: pairings, IPA, FRI, and more',
		stark: 'FRI + hash-based commitments',
		winner: 'tie',
		detail: 'The acronym does not determine the assumption set. Groth16 uses pairings, Halo-style SNARKs use discrete-log-based IPA commitments, and Plonky2 is a SNARK using FRI. Compare the concrete protocol, hash, field, model and parameters. OFFICIAL ACTION: the December 2026 BN254 warning concerns classical attackers too; see the dated notice.',
	},
	{
		id: 'maturity',
		label: 'Tooling & ecosystem',
		snark: 'very mature, widely deployed',
		stark: 'newer, growing fast',
		winner: 'snark',
		detail: 'SNARKs have years of production use (Zcash, many rollups) and rich tooling; STARK tooling is younger but expanding.',
	},
	{
		id: 'onchain-cost',
		label: 'On-chain footprint',
		snark: 'cheap to store/verify',
		stark: 'larger calldata cost',
		winner: 'snark',
		detail: 'Small SNARK proofs are cheap to post and verify on-chain; large STARK proofs cost more in calldata unless wrapped.',
	},
];

export interface ZkSystem {
	name: string;
	type: 'SNARK' | 'STARK';
	setup: string;
	pq: 'no' | 'plausible';
	note: string;
}

export const SYSTEMS: ZkSystem[] = [
	{ name: 'Groth16', type: 'SNARK', setup: 'per-circuit trusted setup', pq: 'no', note: 'Compact proofs (~128\u2013192 B for common curves), pairing-based verification; timings depend on workload, backend, security target and machine. Setup must be redone per circuit.' },
	{ name: 'PLONK', type: 'SNARK', setup: 'universal trusted setup', pq: 'no', note: 'One universal setup reusable across circuits; slightly larger proofs than Groth16.' },
	{ name: 'Halo2', type: 'SNARK', setup: 'no trusted setup (IPA)', pq: 'no', note: 'Recursive-friendly SNARK avoiding a trusted setup. The Halo line it builds on rests on the discrete-log assumption over cycles of elliptic curves rather than on pairings — Bowe, Grigg and Hopwood, ePrint 2019/1021, “Recursive Proof Composition without a Trusted Setup”.' },
	{ name: 'FRI-based STARK', type: 'STARK', setup: 'transparent (none)', pq: 'plausible', note: 'Hash-based proofs via FRI; transparent and plausibly post-quantum, at the cost of larger proofs.' },
	// Plonky2's own README calls it "a SNARK implementation based on techniques
	// from PLONK and FRI": PLONK-style arithmetization, FRI as the polynomial
	// commitment scheme. "STARK-style" is common shorthand for the FRI half, but
	// the family label is SNARK. It is transparent and plausibly post-quantum
	// because FRI is hash-based, not because it is a STARK.
	{ name: 'Plonky2', type: 'SNARK', setup: 'transparent (none)', pq: 'plausible', note: 'TurboPLONK arithmetization with PLONK’s polynomial testing replaced by FRI — a SNARK that still needs no trusted setup. Its own specification attributes the prover gain to encoding the witness in a 64-bit field, and reports about 300 ms for a recursive proof on a commodity laptop: a stated figure under stated conditions, not a general speed ranking.' },
];

// --- use-case recommender --------------------------------------------------
export interface UseCase {
	id: string;
	prompt: string;
	options: { label: string; weight: { snark: number; stark: number } }[];
}

export const QUESTIONS: UseCase[] = [
	{
		id: 'pq',
		prompt: 'Do your requirements include post-quantum protection?',
		options: [
			{ label: 'Yes \u2014 include quantum resistance', weight: { snark: 0, stark: 3 } },
			{ label: 'No \u2014 it is not one of my requirements', weight: { snark: 2, stark: 0 } },
		],
	},
	{
		id: 'setup',
		prompt: 'Can you tolerate a trusted setup ceremony?',
		options: [
			{ label: 'No \u2014 must be transparent', weight: { snark: 0, stark: 3 } },
			{ label: 'Yes \u2014 a one-time ceremony is acceptable', weight: { snark: 2, stark: 0 } },
		],
	},
	{
		id: 'size',
		prompt: 'How important is the smallest possible proof size?',
		options: [
			{ label: 'Critical \u2014 tiny on-chain proofs', weight: { snark: 3, stark: 0 } },
			{ label: 'Not critical \u2014 larger proofs are fine', weight: { snark: 0, stark: 2 } },
		],
	},
	{
		id: 'scale',
		prompt: 'Are you proving very large computations?',
		options: [
			{ label: 'Yes \u2014 huge circuits, need scalable proving', weight: { snark: 1, stark: 1 } },
			{ label: 'No \u2014 modest circuit sizes', weight: { snark: 1, stark: 1 } },
		],
	},
	{
		id: 'maturity',
		prompt: 'Do you need a mature, battle-tested ecosystem today?',
		options: [
			{ label: 'Yes \u2014 production tooling now', weight: { snark: 2, stark: 0 } },
			{ label: 'No \u2014 comfortable with newer tools', weight: { snark: 0, stark: 1 } },
		],
	},
];

export interface Milestone {
	year: number;
	title: string;
	family: 'SNARK' | 'STARK' | 'Both';
	note: string;
}

export const MILESTONES: Milestone[] = [
	{
		year: 1992,
		family: 'Both',
		title: 'PCP Theorem',
		note: 'Probabilistically checkable proofs: any NP statement can be verified by spot-checking a tiny piece of a proof — the theoretical seed of every modern succinct proof system.',
	},
	{
		year: 2013,
		family: 'SNARK',
		title: 'Pinocchio',
		note: 'First end-to-end SNARK toolchain (Parno et al.). The moment SNARKs crossed from "theoretical" to "could run on a real computer".',
	},
	{
		year: 2016,
		family: 'SNARK',
		title: 'Groth16',
		note: 'Smallest known practical SNARK proof (~128 B) and pairing-based constant-time verification. Still the gold standard for proof size.',
	},
	{
		year: 2016,
		family: 'SNARK',
		title: 'Zcash launches',
		note: 'First major production SNARK deployment (mainnet 28 October 2016), with the famous Sprout multi-party setup ceremony to dilute toxic-waste risk.',
	},
	{
		year: 2018,
		family: 'STARK',
		title: 'STARK paper',
		note: 'Ben-Sasson, Bentov, Horesh & Riabzev introduce transparent, post-quantum-plausible proofs via FRI — no trusted setup, hash functions only.',
	},
	{
		year: 2019,
		family: 'SNARK',
		title: 'PLONK',
		note: 'Universal & updatable trusted setup: one ceremony reusable across many circuits, lifting a major operational burden of earlier SNARKs.',
	},
	{
		year: 2019,
		family: 'SNARK',
		title: 'Halo',
		note: 'First recursive composition without a trusted setup (Bowe, Grigg, Hopwood). Opened the door to incrementally-verifiable computation.',
	},
	{
		year: 2022,
		family: 'SNARK',
		title: 'Plonky2',
		note: 'Polygon Zero’s recursive SNARK built from PLONK arithmetization over FRI — transparent like a STARK, but a SNARK by construction. Millisecond verification of complex statements; a high-water mark for prover throughput.',
	},
];

export interface SharedTrait {
	title: string;
	body: string;
}

export const SHARED: SharedTrait[] = [
	{
		title: 'The zk-variants are zero-knowledge',
		body: 'For the zk-SNARKs and zk-STARKs compared here, a verifier learns nothing about the secret witness beyond what follows from the public statement. A bare STARK need not include this optional property.',
	},
	{
		title: 'Both are succinct',
		body: 'Verification is far cheaper than re-running the computation; that is what the "S" in each name promises.',
	},
	{
		title: 'Both are non-interactive',
		body: 'The prover sends a single proof; no live back-and-forth is needed. Many IOP-based systems obtain this with Fiat\u2013Shamir, while CRS-based systems such as Groth16 are non-interactive by construction.',
	},
	{
		title: 'STARK is not always zero-knowledge',
		body: 'The "ST" stands for Scalable Transparent; zero-knowledge is an optional add-on, though commonly included.',
	},
];
