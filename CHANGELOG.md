# Change log (feedback -> prototype change)

| Date | Version | Feedback (who, what) | Change in the prototype |
|---|---|---|---|
| 12 Nov 2026 | v1 | | First version: photo, SHA-256 hash, hash on Sepolia, location claim as zero-knowledge proof (1 km). Saved as release v1. |
| 6 Dec 2026 | v2 (design) | Thijs (OpenCharities): the app should get a different design. | Look adapted to the OpenCharities website: purple as main colour, cream background, pill-shaped buttons with dark offset shadow, white cards with thick dark border and coloured shadow, font DM Sans. Applies to the NGO app (index.html) and the donor page (donor.html). No change to any function (photo, hash, Sepolia, ZKP). App name "Proof" and own logo kept, no OpenCharities logo. |
| 6 Dec 2026 | v2 (loading screen) | Team (Lori): after taking the photo it felt as if the photo could still be changed. | New loading screen after the shutter: the photo shrinks into a card and a lock closes over it ("Photo locked"), then each real step is ticked off (fingerprint/hash, writing to blockchain, saving on this phone) until "Proof saved". It only shows progress; hashing, blockchain and storage are unchanged. If a step fails, the loading screen closes and the existing error message appears. |
