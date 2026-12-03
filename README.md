# The Router's Alibi

Entry for the make.fun bounty **"The Router's Alibi"** — a single comedic
line, no more than 140 characters, spoken in the voice of a WiFi router
explaining why it dropped the connection at exactly the wrong moment.

## The line

> Your interview froze the second they said 'tell us about yourself' — I panicked harder than you did.

## How it runs

`main.ts` (Node 22) writes the line to `/output/entry.txt` and prints it.
It fails loudly if the line ever falls outside the 1–140 character gate.
