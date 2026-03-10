import { useState } from "react";
import Pagination from "@mui/material/Pagination";

import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import SearchIcon from "@mui/icons-material/Search";
import CompareArrowsIcon from "@mui/icons-material/CompareArrows";
import StarBorderIcon from "@mui/icons-material/StarBorder";
import StarIcon from "@mui/icons-material/Star";
import topChart from "../../assets/market_img/charts/topchart.png";
import downChart from "../../assets/market_img/charts/downchart.png";

import ArrowDropUpIcon from "@mui/icons-material/ArrowDropUp";

import { motion } from "framer-motion";

import cryptoData from "../../DB/crypto-data.json";
import style from "../Market/market-style.module.css";

import elOne from "../../assets/market_img/fear_progress/Ellipse 196.png";
import elTwo from "../../assets/market_img/fear_progress/Ellipse 197.png";
import elThree from "../../assets/market_img/fear_progress/Ellipse 198.png";
import elFour from "../../assets/market_img/fear_progress/Ellipse 229.png";
import elFive from "../../assets/market_img/fear_progress/Ellipse 230.png";
import indicator from "../../assets/market_img/fear_progress/Indicator Dot.png";

import chart from "../../assets/market_img/Chart.png";
import { CryptoListItem } from "./CryptoListItem/CryptoListItem";
import { div } from "framer-motion/client";

const MarketPage = () => {
  const trendingCrypto = cryptoData.filter((c) =>
    ["BTC", "ETH", "LINK"].includes(c.symbol)
  );

  const formatNumber = (num) => {
    if (num >= 1_000_000_000) return (num / 1_000_000_000).toFixed(2) + "B";
    if (num >= 1_000_000) return (num / 1_000_000).toFixed(2) + "M";
    if (num >= 1_000) return (num / 1_000).toFixed(2) + "K";
    return num;
  };

  const [page, setPage] = useState(1);       // текущая страница
  const itemsPerPage = 10;                    // сколько элементов на странице

  const indexOfLastItem = page * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = cryptoData.slice(indexOfFirstItem, indexOfLastItem);

  return (
    <div className={style.market_wrap}>
      <div className={style.top_part}>
        <motion.div
          className={style.fear}
          initial={{ opacity: 0, x: -150 }}
          animate={{ opacity: 1, x: 0, transition: { duration: 0.4 } }}
        >
          <p className={style.fear_title}>
            Fear <span style={{ color: "#EA8C00" }}>&</span> Greed
          </p>
          <div className={style.fear_percent}>
            <ArrowDropDownIcon sx={{ color: "#70BF73" }} /> 1.37%
          </div>
          <span className={style.fear_count}>72</span>
          <span className={style.fear_greed}>Greed</span>
          <span className={style.fear_index}>Index</span>

          <img
            src={elOne}
            alt="green"
            style={{ top: "135px", left: "247px" }}
          />
          <img
            src={elTwo}
            alt="yellow"
            style={{ top: "110px", left: "140px" }}
          />
          <img
            src={elThree}
            alt="orange"
            style={{ top: "130px", left: "65px" }}
          />
          <img
            src={elFour}
            alt="dGreen"
            style={{ top: "232px", left: "262px" }}
          />
          <img src={elFive} alt="red" style={{ top: "230px", left: "64px" }} />
          <img
            src={indicator}
            alt="indicator"
            style={{ top: "155px", left: "260px" }}
          />

          <div className={style.fear_begin}>
            <span style={{ fontSize: "14px", fontWeight: "400" }}>
              <span style={{ color: "#EA3943" }}>0</span> - Extreme Fear
            </span>
            <span style={{ fontSize: "14px", fontWeight: "400" }}>
              <span style={{ color: "#EA8C00" }}>25</span> - Fear
            </span>
            <span style={{ fontSize: "14px", fontWeight: "400" }}>
              <span style={{ color: "#F3D42F" }}>50</span> - Neutral
            </span>
          </div>

          <div className={style.fear_end}>
            <span style={{ fontSize: "14px", fontWeight: "400" }}>
              <span style={{ color: "#93D900" }}>75</span> - Greed
            </span>
            <span style={{ fontSize: "14px", fontWeight: "400" }}>
              <span style={{ color: "#16C784" }}>100</span> - Extreme greed
            </span>
          </div>
        </motion.div>

        <div className={style.other_info}>
          <motion.div
            className={style.cap}
            initial={{ opacity: 0, y: -150 }}
            animate={{ opacity: 1, y: 0, transition: { duration: 0.6 } }}
          >
            <p className={style.cap_title}>Market Cap</p>
            <div className={style.cap_info}>
              <span>$3.66T</span>
              <div className={style.cap_percent}>
                <ArrowDropDownIcon sx={{ color: "#70BF73" }} /> 1.37%
              </div>
            </div>
            <img src={chart} alt="chart" />
          </motion.div>

          <motion.div
            className={style.trending}
            initial={{ opacity: 0, y: -150 }}
            animate={{ opacity: 1, y: 0, transition: { duration: 0.8 } }}
          >
            <p className={style.trending_title}>Trending</p>

            <CryptoListItem trendingCrypto={trendingCrypto} small />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 150 }}
            animate={{ opacity: 1, x: 0, transition: { duration: 1 } }}
            className={style.gainer}
          >
            <p className={style.gainer_title}>Top Gainer</p>

            <CryptoListItem trendingCrypto={trendingCrypto} pnl chart />
          </motion.div>
        </div>
      </div>

      <div className={style.crypto_part}>
        <div className={style.crypto_filter}>
          <div className={style.filter_options}>
            <span>All</span>
            <span>Favorites</span>
            <span>Spot</span>
            <span>New Listing</span>
            <span>Features</span>
          </div>

          <div className={style.search_wrapper}>
            <SearchIcon className={style.search_icon} />
            <input
              className={style.coin_search}
              type="text"
              placeholder="Search a coin"
            />
          </div>
        </div>

        <div className={style.crypto_sort}>
          <div style={{position:'absolute', top:'0px', left:'50px'}}>
            Market
            <CompareArrowsIcon
              sx={{ transform: "rotate(90deg)", width: "16px", height: "16px" }}
            />
          </div>
          <div style={{position:'absolute', top:'0px', left:'315px'}}>
            Price
            <CompareArrowsIcon
              sx={{ transform: "rotate(90deg)", width: "16px", height: "16px" }}
            />
          </div>
          <div style={{position:'absolute', top:'0px', left:'500px'}}>
            Change
            <CompareArrowsIcon
              sx={{ transform: "rotate(90deg)", width: "16px", height: "16px" }}
            />
          </div>
          <div style={{position:'absolute', top:'0px', left:'695px'}}>
            Markets
            <CompareArrowsIcon
              sx={{ transform: "rotate(90deg)", width: "16px", height: "16px" }}
            />
          </div>
          <div style={{position:'absolute', top:'0px', left:'865px'}}>
            24h Volume
            <CompareArrowsIcon
              sx={{ transform: "rotate(90deg)", width: "16px", height: "16px" }}
            />
          </div>
          <div style={{position:'absolute', top:'0px', left:'1085px'}}>
            Action
          </div>
        </div>

        <div className={style.crypto_list}>
          {currentItems.map((coin) => {

            const Pnl = (((coin.price - coin.buyPrice) / coin.buyPrice) * 100).toFixed(2);

            return (
              <div key={coin.id} className={style.crypo_item}>
                <div
                  style={{
                    width: "175px",
                    height: "42px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <StarBorderIcon />
                  <img
                    src={coin.icon}
                    alt={coin.name}
                    style={{ width: "24px", height: "24px" }}
                  />
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      width: "100px",
                    }}
                  >
                    <span style={{ color: "#FFFFFF", fontWeight: "500" }}>
                      {coin.symbol}
                    </span>
                    <span style={{ color: "#BDBDBD" }}>{coin.name}</span>
                  </div>
                </div>

                <div
                  style={{ color: "#E0E0E0", fontSize: "14px", width: "71px" }}
                >
                  ${coin.price}
                </div>

                <div
                  style={{
                    color: Pnl > 0 ? "#388E3C" : "#E53935",
                    fontSize: "14px",
                    display: "flex",
                    alignItems: "center",
                  }}
                >
                  {Pnl}% {Pnl > 0 ? <ArrowDropUpIcon /> : <ArrowDropDownIcon />}
                </div>

                <div>
                  {Pnl > 0 ? (
                    <img
                      style={{ width: "65px", height: "15px" }}
                      src={topChart}
                    />
                  ) : (
                    <img
                      style={{ width: "65px", height: "15px" }}
                      src={downChart}
                    />
                  )}
                </div>

                <div style={{ color: "#E0E0E0", fontSize: "14px" }}>
                   {formatNumber(coin.volume24h)}
                </div>
                <button className={style.crypto_item_trade_btn}>Trade</button>
              </div>
            );
          })}
        </div>

        <Pagination
          count={Math.ceil(cryptoData.length / itemsPerPage)}
          page={page}
          onChange={(event, value) => setPage(value)}
          variant="outlined"
          shape="rounded"
          sx={{
            mt: "10px",
            "& .MuiPaginationItem-root": {
              color: "#9ca3af",
            },
            "& .MuiPaginationItem-page.Mui-selected": {
              color: "#141414",
              backgroundColor: "#FFDA6A",
            },
          }}
        />
      </div>
    </div>
  );
};

export { MarketPage };
