# Candidates — One Line, Real Pain: Deploying on a Friday

## 1. Rollback at 5pm
I deployed at 4:58 on Friday for the thrill, and by 5:02 I was rolling back with the confidence of a man who just ruined his own weekend.

## 2. CI green / prod red
CI was all green, prod was all red, and I spent Friday night on-call explaining why "it works on my machine" is not a deployment strategy.

## 3. "Just a tiny hotfix"
"Just a tiny hotfix," I said at 4:47pm, like a man who has never met a tiny hotfix that didn't take three hours and his whole weekend with it.

## 4. Weekend on-call
We ship on Fridays so weekend on-call gets to discover every bug at 2 a.m., personally, with a coffee and a rollback button.

## 5. Feature flags
Feature flags are just cowardice with a dashboard — I flipped mine on Friday at 5pm and spent the weekend turning cowardice back off, one flag at a time.

## Pick

**Candidate 2** is the pick for v1: it is the most specific and instantly readable — green CI vs red prod is a picture everyone in tech gets in one second, and "it works on my machine" is the classic Friday-deploy epitaph. It has a setup (all green), a turn (all red), and a punchline cost (Friday night on-call).

Why the others lost:
- Candidate 1 is funny but wordy; the rollback-at-5:02 beat needs trimming to land in one breath.
- Candidate 3 has a great quoted opener but runs long and the punchline ("three hours and his whole weekend") needs tightening.
- Candidate 4 is true but generic — it could be about any team, any Friday, without a specific image.
- Candidate 5 is clever about feature flags, but flag-cowardice is niche; readers who don't live in flag dashboards miss the joke.

## Revision notes

- v1: Candidate 2 verbatim-ish, tested at 138 characters, single line, UTF-8 OK.
- v2: Cut both "all"s and tightened to 129 characters ("learning that..."), tested OK.
- v3: Added 4:59pm specificity and merged in the rollback beat, 117 characters, tested OK.
- v4 (final): Reordered so the punchline lands on the classic quote at the end — "for a bug that 'worked on my machine'" — 131 characters, single line, UTF-8 OK. Chosen over v3 because the ending hits harder even though it is slightly longer.
