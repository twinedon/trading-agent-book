import warnings; warnings.filterwarnings('ignore')
import pandas as pd, json
from backtesting import Backtest, Strategy
from backtesting.lib import crossover
from backtesting.test import SMA, GOOG
import backtesting; print(backtesting.__version__, GOOG.index[0], GOOG.index[-1], len(GOOG))
class S(Strategy):
    a=10; b=30
    def init(s): s.x=s.I(SMA,s.data.Close,s.a); s.y=s.I(SMA,s.data.Close,s.b)
    def next(s):
        if crossover(s.x,s.y): s.buy()
        elif crossover(s.y,s.x): s.position.close()
k=int(len(GOOG)*.75); A,B=GOOG[:k],GOOG[k:]
R=[]
for a in range(5,55,5):
    for b in range(10,130,10):
        if a<b:
            f=lambda d,c:Backtest(d,S,cash=1e6,commission=c,finalize_trades=True).run(a=a,b=b)
            i,o,o2=f(A,0),f(B,0),f(B,.002)
            R.append((i['Return [%]'],i['Sharpe Ratio'],a,b,o['Return [%]'],o['Sharpe Ratio'],o2['Return [%]'],i['# Trades'],o['# Trades']))
R.sort(reverse=True); print(len(R),A.index[0].date(),A.index[-1].date(),B.index[0].date(),B.index[-1].date())
for r in R[:6]: print([round(x,2) for x in r])
print('BH',A.Close.iloc[-1]/A.Close.iloc[0]*100-100,B.Close.iloc[-1]/B.Close.iloc[0]*100-100)
rk=sorted(R,key=lambda r:-r[4]); print('rank of winner out of sample',[r[2:4] for r in rk].index(R[0][2:4])+1)
