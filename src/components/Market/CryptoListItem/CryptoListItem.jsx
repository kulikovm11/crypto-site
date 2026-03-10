
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import ArrowDropUpIcon from '@mui/icons-material/ArrowDropUp';

import topChart from "../../../assets/market_img/charts/topchart.png"
import downChart from "../../../assets/market_img/charts/downchart.png"

import style from "../CryptoListItem/crypto-style.module.css";



const CryptoListItem = ({trendingCrypto, pnl, chart, small}) => {
  return (
     <div className={small ? style.small_list : style.big_list}> 
              {trendingCrypto.map((c) => {
                let Pnl = (((c.price - c.buyPrice) / c.buyPrice) * 100).toFixed(2)
                return (
                  <div key={c.icon} className={style.item}>
                      <div style={{display:'flex', alignItems:'center'}}>
                        <img src={c.icon} alt={c.name} style={{width:'24px', height:'24px'}}/>
                        <span style={{marginLeft:'10px', color:'E0E0E0'}}>{c.symbol}</span>
                    </div>

                    {pnl? <div style={{color:Pnl>0?'#388E3C':'#E53935', fontSize:'14px',display:'flex', alignItems:'center'}}>
                        {Pnl}% {Pnl>0? <ArrowDropUpIcon/>:<ArrowDropDownIcon/>}
                    </div>:null}

                    {chart? <div>
                      {Pnl>0?<img style={{width:'65px', height:'15px'}} src={topChart}/>:<img style={{width:'65px', height:'15px'}} src={downChart}/>}
                    </div>:null}

                     <div style={{color:'#E0E0E0', fontSize:'14px', width:'71px'}}>
                        ${c.price}
                    </div>

                    <div style={{color:c.change24h>0?'#388E3C':'#E53935'}}>
                        {c.change24h}
                    </div>
                  </div>
                )
              })}
            </div>
  );
};

export { CryptoListItem };
