// t title, n short name, g one line, d time, q question and answer, s when it is done, x text, a art, l free source, p prompt to paste, o what Outsample adds
export const CH = [
{ t: 'Know the odds first', n: "The odds", g: "97% of the people who kept at it lost money.", d: "1 evening", q: ["Out of 100 people who kept day trading for over 300 days in that study, about how many made money?", "About 3. Only 0.5% earned more than the starting salary of a bank teller."], a: 'raven-ink',
  x: ['Researchers followed everyone who began day trading Brazilian index futures between 2013 and 2015. Of the people who kept going for more than 300 days, 97% lost money.', 'AI does not change that by itself. In December 2026 a Wall Street Journal reporter let four Claude agents trade $1,000 of real money, pushed them to take risks, and <a href="https://www.entrepreneur.com/business-news/a-reporter-gave-ai-agents-1000-to-trade-stocks-they-lost-a-third-of-it" target="_blank" rel="noopener">lost about a third</a>.', 'So build something you can test honestly, run on fake money and switch off without regret.'],
  l: ['Read the study', 'https://papers.ssrn.com/sol3/papers.cfm?abstract_id=3423101'],
  p: `Interview me before we build a trading bot. Ask one question at a time: how much money I could lose without it hurting, how long I will test on paper, how many hours a week I have, and what result would make me stop.

Then write PLAN.md, one page, in my own words. End it with a line that starts "I stop if". Push back if my numbers are unrealistic.`,
  s: 'PLAN.md has a number at which you stop.' },
{ t: 'Set up the workshop', n: "Workshop", g: "Python, a coding agent and a file of rules.", d: "1 evening", q: ["Where does your API key live?", "In an environment variable, or in a .env file that git ignores. Never in the code, a prompt or a chat."], a: 'p-armour',
  x: ['You need Python and a coding agent. The prompts here are written for Claude Code, which needs a paid Claude plan or an API account. They are plain English, so you can try them in other agents too.', 'The first file you make is a rules file. The agent reads it at the start of every session, so it is where you say that real money is off limits.'],
  l: ['Claude Code quickstart', 'https://code.claude.com/docs/en/quickstart'],
  p: `Set up a Python project called trading-agent with a virtual environment, git, a .gitignore that excludes .env and data files, and empty folders data, strategies, logs.

Write CLAUDE.md with these rules: paper trading only, never use live keys or live endpoints. Never print, log or commit keys, read them from environment variables. Include fees and slippage in every backtest. Never invent prices or results. If something fails, say so.

Then read the rules back to me in five short lines.`,
  s: 'The agent repeats your rules without being asked twice.' },
{ t: 'Get prices you can trust', n: "Prices", g: "Clean daily prices before any clever ideas.", d: "1 evening", q: ["A stock splits two for one and your prices are not adjusted. What does the bot see?", "A 50% crash in one day that never happened. It may well trade on it."], a: 'p-candles',
  x: ['Bad data makes great backtests. Missing days, unadjusted splits and companies that quietly vanished all push results up.', 'Start with a few big funds and daily prices. yfinance is free and needs no key. It is unofficial, so it is fine for learning and wrong for live orders. For crypto use ccxt.'],
  l: ['yfinance on GitHub', 'https://github.com/ranaroussi/yfinance'],
  p: `Write data.py. Download daily prices for SPY, QQQ, TLT, GLD and EFA from 2010 to today with yfinance, adjusted for splits and dividends, and save one parquet file.

Then check the data and print a report: missing trading days, duplicate dates, zero or negative prices, daily moves over 15%, and the first and last date for each ticker. Explain every warning in one sentence. Do not fill gaps silently.`,
  s: 'Every warning in the report has an explanation.' },
{ t: 'Write one boring rule', n: "One rule", g: "Simple enough to check by eye.", d: "1 evening", q: ["The rule looks at today's close and buys at today's close. What is wrong?", "You only know the close once the market has closed. Decide on yesterday's close and trade at the next open."], a: 'p-ring',
  x: ['Resist the clever idea. You need a rule so simple that you notice when the code is wrong.', 'Ours: own the fund while its price is above its 200-day average, hold cash when it is not. It will not make you rich. It is a ruler, and everything smarter has to beat it.'],
  l: ['Machine Learning for Trading, notebooks', 'https://github.com/stefan-jansen/machine-learning-for-trading'],
  p: `Write strategies/trend.py. Rule: hold SPY when yesterday's close is above the 200-day average of closes up to yesterday, otherwise hold cash. No other conditions.

Return a table with date, close, average and position. Then show me the ten most recent days on which the position changed, so I can check them by hand on a chart. Add a test that fails if any position uses the same day's close.`,
  s: 'You checked three position changes by eye.' },
{ t: 'Test it with real costs', n: "Costs", g: "Your rule against simply holding, fees included.", d: "1 evening", q: ["One round trip costs 0.3% and you make 100 a year with the whole account. Every trade breaks even. What do costs take?", "About 26% of the account. 0.997 multiplied by itself 100 times leaves 74%."], a: 'coin',
  x: ['A backtest without costs is a daydream. You pay the fee and the spread, and you never get the exact price on the chart.', 'Always put three things side by side: your rule, simply holding, and cash. If the rule loses to holding, you want to know tonight.'],
  l: ['backtesting.py user guide', 'https://kernc.github.io/backtesting.py/doc/examples/Quick%20Start%20User%20Guide.html'],
  p: `Write backtest.py for strategies/trend.py. Signals use data up to yesterday's close, orders fill at today's open. Charge 0.1% per order plus 0.05% slippage.

Print one table with three rows: my rule, buy and hold, cash. Columns: total return, yearly return, worst drop from a peak, number of trades, share of days in the market. Then run it again with costs at 2x and 3x and tell me when the rule stops being worth it.`,
  s: 'You can say in one sentence if the rule beats holding.' },
{ t: 'Meet the trap', n: "The trap", g: "+525% on old prices, +6% on new ones.", d: "1 evening", q: ["You test 20 useless rules. Each has a 5% chance to look good by luck. How likely is at least one lucky winner?", "64%. That is 1 minus 0.95 to the power of 20."], chart: 1,
  x: ['We took one moving average rule on Google shares and tried 95 versions of it. The best one made 525% between 2004 and early 2011.', 'On the next two years the same settings made 6%, before fees. Just holding the shares made 31%, and 35 of the other versions did better than the winner. Try enough versions and one always looks like genius.'],
  l: ['The paper that proves it', 'https://scholarworks.wmich.edu/math_pubs/40/'],
  p: `Protect this project from overfitting. Lock the most recent 25% of my data in a separate file and make backtest.py refuse to read it unless I pass --open-locked.

Create logs/trials.csv and append every run automatically: date, strategy, settings, return, worst drop, and how many versions I have tried so far. Print that count under every result, in plain words, such as "this is your 37th attempt".`,
  s: 'The locked file cannot be opened by accident.', o: ['Backtest lie detector', 'type in your result and see how often luck would match it'] },
{ t: 'Walk it forward', n: "Walk forward", g: "Test it the way life runs, forwards only.", d: "1 evening", q: ["The total is positive, but four of ten windows lost money. What do you check first?", "Whether one window made all the profit. Take the best one out and add up again."], a: 'p-tail',
  x: ['Real life only runs in one direction. A walk-forward test copies that: choose settings on two years, trade the next six months, move on, repeat.', 'Look at every window, not the average. One lucky year can hide five bad ones.'],
  l: ['QuantStats, free risk reports', 'https://github.com/ranaroussi/quantstats'],
  p: `Add a walk-forward test to backtest.py. Fit the average length (100 to 250 days, step 25) on 24 months, trade the next 6 months with it, then roll forward to the end of the unlocked data.

Show every window as a row: settings chosen, return, holding return, worst drop. Count the windows that lost money and the windows that lost to holding. Tell me honestly if the chosen settings jump around, because that means they fit noise.`,
  s: 'You know how many windows lost money.' },
{ t: 'Decide how much', n: "Bet size", g: "Same rule, other size, very different ending.", d: "1 evening", q: ["You lose 50%. What gain brings you back to even?", "100%. That is why size matters more than the signal."], a: 'p-head',
  x: ['The same rule can grow an account or empty it. Bet size decides which.', 'Before you pick a number, run the rule through a couple of thousand possible futures. Pick a size at which being cut in half is rare, then go lower. Real markets are rougher than any simulation.'],
  l: ['MIT course on maths in finance, free videos', 'https://ocw.mit.edu/courses/18-s096-topics-in-mathematics-with-applications-in-finance-fall-2013/'],
  p: `Write sizing.py. Take the list of trades from my walk-forward test. Shuffle them with replacement into 2,000 possible futures of 200 trades each.

Do that while risking 0.25%, 0.5%, 1%, 2% and 5% of the account per trade. For each size show the middle result, the unlucky 5%, and how often the account gets cut in half at any point. Recommend the largest size where that happens in fewer than 1 in 100 futures, then halve it.`,
  s: 'One number for risk per trade is in PLAN.md.', o: ['Blow-up simulator', 'the same test in your browser, no code'] },
{ t: 'Put the limits in code', n: "Limits", g: "A guard the AI can't talk its way past.", d: "1 evening", q: ["The bot crashes and restarts at noon. What must the guard still remember?", "Today's loss and the losing streak. Otherwise every restart hands it a fresh set of limits."], a: 'p-lock',
  x: ['A limit in a prompt is a wish. The model can misread it, forget it or talk itself around it.', 'A limit in code just says no. Write a small guard that every order has to pass, and keep it in a file the agent is not allowed to edit. Let it block buys only. A guard that blocks selling locks you into a falling position.'],
  l: ['How freqtrade protects a bot', 'https://github.com/freqtrade/freqtrade'],
  p: `Write guard.py. Every order must call allow() first and record() after a trade closes. Selling to cash is always allowed. Refuse a new buy when: risk is above my limit in PLAN.md, today's loss is over 3%, two losing trades in a row closed within the last 5 trading days, the newest price is out of date, or a file named STOP exists.

Save its state to disk so a restart does not reset the limits. Write a test for each refusal and one that proves a sell still goes through. Add to CLAUDE.md that you may not edit guard.py unless I say so in that same message.`,
  s: 'A file named STOP blocks every buy, and a sell still goes through.', o: ['Ready-made guard.py', 'the tested version, to copy'] },
{ t: 'Give the AI a real job', n: "AI job", g: "Let it read. Don't let it guess prices.", d: "1 evening", q: ["Your agent called the 2020 crash perfectly in a backtest. Why is that no proof?", "The model was trained on text written after 2020. It remembers the crash, it did not predict it."], a: 'p-eye',
  x: ['Asking a language model where the price goes next is asking it to guess. Reading is what it is good at: filings, news, earnings calls.', 'Let it turn text into a note your rule can use. And never judge it on old news. It may already know how the story ended, so only days it has not seen count.'],
  l: ['TradingAgents, a full open example', 'https://github.com/TauricResearch/TradingAgents'],
  p: `Write agent.py. Input: today's headlines and filings for my tickers from a source you suggest and I approve. First tell me which model will read them, what it costs per month, and offer a free option. For each item return JSON: ticker, what happened, good or bad or unclear, how sure from 0 to 1, and the exact sentence it is based on. No quote, no note.

The agent never places orders. It may only do one thing: veto a new buy from trend.py when it finds clearly bad news. If the news or the model is unavailable, log it and skip the new buy. Log every note with a timestamp. From today on, keep score: rule alone against rule with the agent.`,
  s: 'Every note in the log quotes its source.' },
{ t: 'Let it trade paper money', n: "Paper money", g: "The bot runs for real. The money doesn't.", d: "1 evening", q: ["Name two things paper trading hides from you.", "Your own order moving the price, and waiting in line for a fill. Both cost money live."], a: 'hand-ink',
  x: ['Now it runs for real, with money that is not. Alpaca gives anyone a paper account with just an email address. If you prefer crypto, freqtrade has a dry-run mode.', 'Paper fills are kinder than real ones. What you are testing is whether the bot wakes up, behaves and survives a restart.'],
  l: ['Alpaca paper trading', 'https://docs.alpaca.markets/us/docs/paper-trading'],
  p: `Write paper.py for an Alpaca paper account. Read the keys from environment variables and stop at once if the endpoint is not the paper one. Once a day after the open: update data, get the position from trend.py, ask agent.py for a veto, pass guard.py, then place the order. Use Alpaca's market clock and calendar for open hours and holidays, not my computer's time. Ask which system I'm on before you set up the daily run.

Make it safe to restart: check open orders first and never send the same order twice. Send me a short daily message with what it did and why. If a day is skipped, tell me that too.`,
  s: 'It ran for five days and you touched nothing.' },
{ t: 'Wait, then decide', n: "Decide", g: "60 days of hands off, then a verdict.", d: "60 days", q: ["Paper made 4%, the backtest says 9% for the same dates. What now?", "Explain the gap before anything else: fills, costs, missed days. If you can't, the backtest is wrong."], a: 'raven-ink',
  x: ['Leave it alone for 60 days. This is the hardest part.', 'Then compare paper with the backtest and read the line in PLAN.md that starts with "I stop if". Most bots should end here. That is a good result: you learned how all of it works without touching your savings.'],
  l: ['The big list of quant tools', 'https://github.com/wilsonfreitas/awesome-quant'],
  p: `It has been 60 days. Act as a hostile reviewer who wants this bot switched off. Compare the paper results with the backtest for the same dates: return, worst drop, number of trades, average fill price. Explain every gap.

Open the locked data once and run the final rule on it. Then read PLAN.md and answer: did we hit "I stop if", did the agent's vetoes help or hurt, and what would you still not trust? Finish with one word: stop, or continue on paper.`,
  s: 'You made the decision with numbers, not with a mood.' }
];
