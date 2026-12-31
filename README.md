# crypto-lab-zk-arena

[![Deploy to GitHub Pages](https://github.com/systemslibrarian/crypto-lab-zk-arena/actions/workflows/deploy.yml/badge.svg)](https://github.com/systemslibrarian/crypto-lab-zk-arena/actions/workflows/deploy.yml)
[![Live demo](https://img.shields.io/badge/live-demo-0a6f96)](https://systemslibrarian.github.io/crypto-lab-zk-arena/)
[![No deps](https://img.shields.io/badge/runtime%20deps-0-c68b1a)](./package.json)
[![Lighthouse: Performance 97](https://img.shields.io/badge/Lighthouse-Performance%2097-1e6f3a)](#audited)
[![Lighthouse: A11y 100](https://img.shields.io/badge/Lighthouse-A11y%20100-1e6f3a)](#audited)
[![Lighthouse: BP 100](https://img.shields.io/badge/Lighthouse-Best%20Practices%20100-1e6f3a)](#audited)
[![Lighthouse: SEO 100](https://img.shields.io/badge/Lighthouse-SEO%20100-1e6f3a)](#audited)

## Curve status · Dec 2026

Reviewed **31 December 2026**. These entries record policy and advisory status. They do not disclose an attack.

### OFFICIAL ACTION

- **U.S. joint statement · 30 December:** ODNI, ONCD, NSA, CISA and NIST list what to move to post-quantum cryptography first. **Mitigate immediately:** DSA, deprecated Diffie–Hellman groups (such as IKE groups 22, 23 and 24) and **pairing-based cryptography**. **Transition quickly:** prime-field elliptic curves other than **P-384 and P-521**, such as P-256 and Ed25519. The statement publishes no attack, cost, or security level, and does not mention RSA. [Joint statement](https://www.nist.gov/news-events/news/2026/12/usg-follow-joint-statement-post-quantum-cryptography)
- **NIST transition dates · 30 December:** These replace the dates in SP 800-131A and IR 8547. Elliptic curves smaller than 384 bits, including P-256 and Ed25519, are **deprecated now** and **disallowed after 2027**, except to verify signatures and recompute keys for information already protected. RSA, P-384 and P-521 are **deprecated after 2028**. NIST plans to disallow quantum-vulnerable public-key algorithms generally **after 2032**. The tables do not list X25519, secp256k1, pairings or hybrids by name. [NIST overview](https://csrc.nist.gov/projects/crypto-transitions) · [timelines](https://csrc.nist.gov/projects/crypto-transitions/timelines)
- **NSA · 2 December:** National Security Systems must accelerate their move to post-quantum cryptography. The advisory's inventory step flags elliptic curves other than **P-384 and P-521** for ECDH or ECDSA, and separately flags EdDSA and pairing-based cryptography. Those two exceptions apply to that inventory wording; they are not post-quantum protection. **RSA-3072 or P-384** are named as interim classical roots. [NSA press release][nsa] · [advisory, §§1–3][nsa-pdf]
- **Chrome · 3 December, clarified 11 December:** From **15 March 2027**, Chrome intends to reject chains to a **Chrome Root Store** root if **any CA key**, including an intermediate, uses **ECDSA P-256 (secp256r1)**. Affected sites will show a full-page certificate warning. Replacement chains must have no P-256 CA key; CNSA 1.0 compliance is preferred. **Leaf P-256 keys are encouraged to migrate but are not blocked by this rule. Locally trusted private PKIs are excluded.** Chrome recommends hybrid **X25519MLKEM768** and plans Merkle Tree Certificate support in early 2027. It identifies no specific finding behind this policy. [Chrome announcement][chrome] · [Root Program scope][chrome-scope]
- **Ethereum Foundation · 6 December:** “BN254 should now be treated as insecure, including against classical, non-quantum attackers.” The warning publishes no attack, cost, or security level. It states that Ethereum L1 and ordinary wallets are unaffected. [EF warning][ef]

### REPORTED

The **New York Times** reported on 7 December that an unnamed source described a weakness in a weaker form of elliptic-curve cryptography. The curve was not named. Neither AI lab has confirmed that detail. [Original report][nyt] · [NYT reporting republished by the Inquirer, 8 December][nyt-copy]

### NOT NAMED

**Anthropic and OpenAI's 5 December joint statement** says tests of unreleased models found weaknesses in some internet cryptography. It names no affected curve or algorithm. **secp256k1 and BLS12-381 are not named as affected curves in that statement or the EF warning.** The 30 December statement names neither, but its categories cover both: BLS12-381 is a pairing curve, and secp256k1 is a prime-field curve other than P-384 or P-521. “Not named” is not a security guarantee. [Joint statement][joint]

## What It Is

A head-to-head comparison of the two leading families of succinct zero-knowledge proof systems: zk-SNARKs and zk-STARKs. Both let a prover convince a verifier that a statement is true without revealing the secret behind it, and both verify far faster than re-running the computation — but they make opposite engineering tradeoffs. The lab opens with a plain-language primer that defines the four load-bearing terms (proof size, prover, verifier, trusted setup) before any comparison begins, then puts the two families side by side across the dimensions that actually drive a design decision (proof size, verifier and prover cost, trusted setup, post-quantum security, cryptographic assumptions, tooling maturity, and on-chain footprint). Two hands-on exhibits make the abstractions concrete: a runnable Schnorr sigma-protocol that shows what zero-knowledge and soundness actually feel like (with an honest-vs-forged toggle), and a real trusted-setup ceremony where keeping the "toxic waste" lets you forge an accepting proof of a false statement — the SNARK backdoor made experiential. An interactive recommender then weights the tradeoffs against your specific use case. The goal is not to crown a winner — neither is strictly better — but to make the tradeoff space legible, with a clear on-ramp for a newcomer and enough depth for a specialist.

## Exhibits

1. **Primer — "What even is a SNARK or a STARK?"** — plainly defines proof size, prover, verifier, and trusted setup, plus a numbered "start here" reading path so a newcomer never lands mid-page in the deep end.
2. **The Arena** — click any of eight comparison dimensions to see both families' values, who it favours, and why; full keyboard tablist navigation.
3. **Proof Sizes, To Scale** — both proofs drawn dot-for-dot at one shared byte scale, with an explicit ratio caption ("showing X KB of a Y KB proof… the SNARK is these N dots") so the size gap is unmistakable.
4. **Run a Zero-Knowledge Proof** — a live, in-browser Schnorr identification protocol (interactive and Fiat–Shamir modes) with an honest-vs-forged toggle that flips soundness on demand. Framed honestly: this teaches the *idea*, not SNARK succinctness, and the panel opens with a toy-parameter disclosure naming the composite group order and the ~19 bits of the secret it leaks.
5. **Break a Trusted Setup** — a real Pedersen-commitment ceremony; destroy the toxic waste τ and a false claim is rejected, keep it and the same commitment forges an accepted opening to a value it never held. Carries the same toy-parameter disclosure, since it runs in the same group.
6. **Pick Your Use Case** — a weighted recommender whose answers are shareable via the URL.
7. **Real Systems, Milestones, and What They Share** — Groth16, PLONK, Halo2, FRI-based STARKs, Plonky2, a short history, and common ground, with first-use glossary popovers for FRI, Merkle paths, pairings, IPA, and recursion.

## When to Use It

- **Comparing proof-system tradeoffs** — answer the recommender's questions to compare preferences. Its weights do not assess a concrete curve or establish security.
- **Teaching zero-knowledge tradeoffs** — show concretely why "which is better, SNARK or STARK?" has no universal answer.
- **Explaining post-quantum implications** — see why pairing-based SNARKs break under quantum attack while hash-based STARKs plausibly survive.
- **Understanding trusted setup** — clarify what a setup ceremony is, why it is a risk, and which systems avoid it.
- **Do NOT treat the figures as exact** — they are representative orders of magnitude; real numbers depend heavily on circuit, curve, field, and parameters.
- **Do NOT** use the recommender as a substitute for a real security review — it is a teaching demo, not production guidance.

## Live Demo

**[systemslibrarian.github.io/crypto-lab-zk-arena](https://systemslibrarian.github.io/crypto-lab-zk-arena/)**

The Arena lets you click any comparison dimension to see both systems' values side by side, which one it favours, and a one-line explanation. The Pick Your Use Case recommender asks about quantum security, trusted setup tolerance, proof-size sensitivity, computation scale, and ecosystem maturity, then renders a weighted SNARK-vs-STARK recommendation bar. Below that, cards cover real systems (Groth16, PLONK, Halo2, FRI-based STARKs, Plonky2) showing how the labels blur in practice, and a Common Ground section covers what both systems share — including the subtlety that a STARK is not always zero-knowledge.

## What Can Go Wrong

- **Treating classical security as settled** — the Ethereum Foundation's 6 December 2026 BN254 warning applies even without quantum computers. Review the concrete curve and current advisory; a SNARK or STARK label, a successful example, or the recommender's score does not supply that review. See the dated notice above.

- **Assuming a trusted setup is harmless** — if the setup ceremony's secret ("toxic waste") is not destroyed, an attacker can forge proofs; this is the central risk many SNARKs carry and STARKs avoid.
- **Deploying a pairing-based SNARK for long-lived security** — elliptic-curve and pairing assumptions fall to a sufficiently large quantum computer, which could then forge proofs. The exposure is to soundness, not secrecy: a system that must still reject false statements once such a machine exists needs another proof system. Proofs already published are not opened by it, because Groth16-style zero-knowledge does not rest on those assumptions: Groth, *On the Size of Pairing-based Non-interactive Arguments*, [ePrint 2016/260](https://eprint.iacr.org/2016/260), Theorem 2, proves **perfect** zero-knowledge, and only knowledge soundness is conditional there (statistical, against generic bilinear-group adversaries). So this is not a harvest-now-decrypt-later risk.
- **Posting large STARK proofs on-chain naively** — proof size drives calldata cost; STARKs are often wrapped in a small SNARK precisely to make on-chain verification cheap.
- **Confusing "transparent" with "zero-knowledge"** — STARK transparency refers to needing no trusted setup; zero-knowledge is a separate, optional property.
- **Treating SNARK or STARK as a complete assumption list** — the acronym does not select one commitment scheme. Groth16 uses pairings, Halo-style SNARKs use IPA commitments under discrete-log assumptions, and Plonky2 is a SNARK built with FRI. Likewise, many IOP-based systems use Fiat–Shamir to remove interaction, while CRS-based Groth16 is non-interactive by construction.
- **Reading one benchmark as universal** — prover and verifier times are highly circuit-dependent; a result on one workload may reverse on another.
- **Running a sigma protocol in a group whose order is not prime** — the two live exhibits do exactly that, deliberately and with the fact stated on the page. They use `g = 5` with exponents mod `p − 1` where `p` is the secp256k1 field prime, and `p − 1 = 2 · 3 · 7 · 13441 · q′` is composite. Pohlig–Hellman then recovers `x` modulo each small factor — about 19 bits — from the public key alone. Prime-order groups are a precondition of the security proof, not a stylistic preference.
- **Confusing a leaky public statement with a leaky proof transcript** — zero knowledge is defined relative to the public statement. The toy public key leaks about 19 bits of its witness, which makes the parameters unacceptable, but the Schnorr transcript can still be honest-verifier zero-knowledge because its simulator receives that same public key and reveals nothing beyond it. [RFC 8235 §2.2](https://www.rfc-editor.org/rfc/rfc8235.html#section-2.2) states the Schnorr honest-verifier property in exactly this “no more than one bit beyond the fact the statement is true” form.
- **Reading zero-knowledge as unconditional** — the simulator argument shown in the Schnorr panel establishes *honest-verifier* zero knowledge. A verifier who picks the challenge adaptively after seeing the commitment is outside what that argument covers.

## Real-World Usage

- **Zcash** — pioneered production zk-SNARKs for shielded transactions, including multi-party trusted setup ceremonies to reduce toxic-waste risk.
- **Ethereum L2 rollups** — both SNARK-based and STARK-based validity rollups compress many transactions into a single succinct proof verified on-chain.
- **STARK-based scaling** — FRI-based systems and recursive variants like Plonky2 target high-throughput proving for large computations.
- **PLONK and universal setups** — widely adopted because one universal setup can be reused across many circuits, easing the per-circuit ceremony burden of earlier SNARKs.
- **Post-quantum roadmaps** — STARKs are frequently cited as the zero-knowledge option most likely to remain secure in a post-quantum world.

## How to Run Locally

```bash
git clone https://github.com/systemslibrarian/crypto-lab-zk-arena
cd crypto-lab-zk-arena
npm install
npm run dev
```

## Further reading

<!-- BEGIN GENERATED FURTHER READING -->

The research papers and specifications behind this lab: where each construction comes from, the attacks and analyses that test it, and the standards it follows. Each note says what that source adds to this lab.

- **Schnorr.** C. P. Schnorr. Efficient signature generation by smart cards. Journal of Cryptology, 1991, pp. 161-174. [doi:10.1007/BF00196725](https://doi.org/10.1007/BF00196725). Teaching-group adaptations are separately scoped.
- **Groth16.** Jens Groth. On the Size of Pairing-Based Non-interactive Arguments. EUROCRYPT 2016, pp. 305–326. [doi:10.1007/978-3-662-49896-5_11](https://doi.org/10.1007/978-3-662-49896-5_11). Groth16 comparison.
- **STARK report.** Eli Ben-Sasson, Iddo Bentov, Yinon Horesh, Michael Riabzev. Scalable, transparent, and post-quantum secure computational integrity. Cryptology ePrint Archive, Report 2018/046, 2018. [Author-hosted report](https://starkware.co/wp-content/uploads/2022/05/STARK-paper.pdf). STARK comparison.
- **Fiat–Shamir.** Amos Fiat, Adi Shamir. How To Prove Yourself: Practical Solutions to Identification and Signature Problems. CRYPTO ’86, 1987. [doi:10.1007/3-540-47721-7_12](https://doi.org/10.1007/3-540-47721-7_12). Hash-derived challenges.
- **SHA-256.** NIST. Secure Hash Standard (SHS). FIPS 180-4, 2015. [doi:10.6028/NIST.FIPS.180-4](https://doi.org/10.6028/NIST.FIPS.180-4). Transcript hashing.
- **Pohlig–Hellman.** S. C. Pohlig, M. E. Hellman. An Improved Algorithm for Computing Logarithms over GF(p) and Its Cryptographic Significance. IEEE Trans. Inf. Theory, 1978. [doi:10.1109/TIT.1978.1055817](https://doi.org/10.1109/TIT.1978.1055817). Discrete logs are easy when p − 1 has only small prime factors; the lab runs this attack on its toy group.
- **Curve status notice.** Shared Crypto Lab notice, reviewed 31 December 2026. [Curve status · Dec 2026](https://github.com/systemslibrarian/crypto-lab/blob/main/docs/curve-status-2026-12.md). Shared dated notice and source links.
- **BN254 security warning.** Ethereum Foundation, 6 December 2026. [Ethereum Foundation, BN254 security warning](https://blog.ethereum.org/2026/12/06/bn254-security-warning). OFFICIAL ACTION; no attack, cost, or security level is published.

<!-- END GENERATED FURTHER READING -->

The page and this list share `src/reading.json`. Run `npm run reading:write` in the application directory after editing it; the build runs `npm run reading:check`. [The verification record](docs/doi-verification.json) records bibliographic metadata and editions. Existing cryptographic code and dated research claims are unchanged.

## Related demos

<!-- BEGIN GENERATED RELATED DEMOS -->

- [SNARK Arena](https://systemslibrarian.github.io/crypto-lab-snark-arena/)
- [STARK Tower](https://systemslibrarian.github.io/crypto-lab-stark-tower/)
- [Bulletproofs](https://systemslibrarian.github.io/crypto-lab-bulletproofs/)
- [ZK Proof Lab](https://systemslibrarian.github.io/crypto-lab-zk-proof-lab/)
- [Commit Gate](https://systemslibrarian.github.io/crypto-lab-commit-gate/)

<!-- END GENERATED RELATED DEMOS -->

## Tech

Vite + TypeScript, zero runtime dependencies. The comparison corpus and recommender weights live in `src/data.ts`; the arena and quiz UI are plain DOM in `src/ui.ts`. The two live-crypto exhibits are real, spec-accurate, and unit-tested: the Schnorr sigma-protocol in `src/schnorr.ts` and the trusted-setup Pedersen-commitment ceremony (with the toxic-waste equivocation) in `src/trustedsetup.ts`. Dark mode throughout.

```bash
npm install
npm run dev      # local dev server
npm run build    # type-check + production build to dist/
npm run preview  # serve the production build locally
```

Deployed automatically to GitHub Pages from `main` via `.github/workflows/deploy.yml`. Every push is gated on:
unit tests → `tsc && vite build` → bundle-size budget (20 KB JS gz / 8 KB CSS gz) → Playwright E2E + axe-core a11y on Chromium → deploy.

<a id="audited"></a>
## Audited

Run locally against the preview build:

| Tool | Result |
|---|---|
| **Lighthouse Performance** | **97** (median of 3, throttled, headless) |
| **Lighthouse Accessibility** | **100** |
| **Lighthouse Best Practices** | **100** |
| **Lighthouse SEO** | **100** |
| **axe-core** (Chromium, Firefox, WebKit) | 0 violations across 49 passes per engine |
| **Vitest** | 25 / 25 passing |
| **Playwright E2E** | 16 / 16 passing |

## Accessibility

- **`axe-core` clean** across Chromium, Firefox, and WebKit — 0 violations, 49 passes per engine on WCAG 2.1 A/AA + best-practice rules.
- WCAG-AA contrast verified by computed-style sampling in both themes (5.5:1 – 18.1:1 on critical text); high-visibility focus rings.
- Semantic landmarks (`<main>`, `<header role="banner">`, `<footer role="contentinfo">`) and a working skip link.
- The dimension explorer is a proper `tablist`/`tabpanel` with arrow-key / Home / End navigation.
- The recommender is a series of `radiogroup` fieldsets with arrow-key selection and `aria-checked` state.
- Honours `prefers-reduced-motion` and `prefers-color-scheme`. 44 px+ touch targets throughout.
- Print-friendly: `@media print` rules collapse the page into a clean black-on-white teaching handout (nav, buttons, and overlays hidden; outbound link URLs expanded inline).

---

*Part of the [Crypto Lab](https://crypto-lab.systemslibrarian.dev/) suite.*

*"So whether you eat or drink or whatever you do, do it all for the glory of God." — 1 Corinthians 10:31*

## Research scope review — November 2026

Jens Ernstberger et al., *zk-Bench: A Toolset for Comparative Evaluation and Performance Benchmarking of SNARKs* (2023), https://eprint.iacr.org/2023/1503: performance rankings depend on workload, backend, curve/field, security target and machine. Prover and verifier dimensions have no universal winner; circuit-size quiz choices give equal family weights. Percentages are heuristic preference weights, not speedups or probabilities. Source: https://eprint.iacr.org/2023/1503 (pp. 13–21).

[nsa]: https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/
[nsa-pdf]: https://media.defense.gov/2026/Dec/01/2004039413/-1/-1/0/CSA_Immediate_Actions_Push_Toward_PQC.PDF
[nsa-copy]: https://omb.report/downloads/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-national-security-systems-national-security-agency-central-security-service-press-relea/pdf
[chrome]: https://blog.google/security/keeping-https-connections-safe-in-chrome/
[chrome-scope]: https://groups.google.com/a/ccadb.org/g/public/c/E4M_IG6VT_o
[ef]: https://blog.ethereum.org/2026/12/06/bn254-security-warning
[nyt]: https://www.nytimes.com/2026/12/07/us/politics/nsa-encryption-ai.html
[nyt-copy]: https://www.inquirer.com/news/nation-world/ai-national-security-break-encryption-elliptic-curve-cryptography-anthropic-openai-china-20261208.html
[joint]: https://www.anthropic.com/news/joint-statement-cryptography
