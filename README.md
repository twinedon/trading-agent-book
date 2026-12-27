# Build an AI Trading Agent

A free roadmap in 12 stages. Every stage has one source, one prompt to paste into a coding agent, one question and a finish line. It ends with a bot on paper money. `book.html` is the same text as a book you can flip through.

It is a plain page: open `public/` with any static host. Stages live in `public/chapters.js`, repos, guides and files in `public/data.js`, calculators in `public/tools.js`, names and links in `public/config.js`.

The chart in stage 6 is a real test. Rule: buy when the short average of Google shares crosses above the long one, sell when it crosses back. 95 pairs of lengths, sample data and engine from backtesting.py 0.6.6, no fees. First 75% of the days for choosing, last 25% for checking. Run `python chapter6.py` to repeat it.

For learning only. Nothing here is advice to buy or sell.

## The way in

New visitors paste the link to the post and follow, or press "I already follow". Both steps run in the browser and nothing is checked with X. After posting, put the post address into `postUrl` in `public/config.js`, so that "Open the post" leads straight to it.
