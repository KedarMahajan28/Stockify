import React, { useState, useEffect } from "react";
import moment from "moment";
import StockGraphs from "../StockGraphs";
import API from "../../utils/API";
import "./index.css";

function StockTabsDivs(props) {
    const [chartData, setChartData] = useState({ xValues: [], yValues: [] });
    const [todaysData, setTodaysData] = useState(null);
    const [longDate, setLongDate] = useState("");

    useEffect(() => {
        let mounted = true;
        API.getStockData(props.symbol).then((res) => {
            if (mounted && res.data) {
                setChartData({
                    xValues: res.data.xValues || [],
                    yValues: res.data.yValues || []
                });
                
                if (res.data.todaysData && Object.keys(res.data.todaysData).length > 0) {
                    setTodaysData(res.data.todaysData);
                    // Use the last date from xValues as today's date if available
                    if (res.data.xValues && res.data.xValues.length > 0) {
                        setLongDate(moment(res.data.xValues[res.data.xValues.length - 1]).format("dddd, MMMM DD, YYYY"));
                    } else {
                        setLongDate(moment().format("dddd, MMMM DD, YYYY"));
                    }
                }
            }
        }).catch(err => console.log(err));
        return () => { mounted = false; };
    }, [props.symbol]);

    return (
        <div id={props.symbol} className="col s12">
            <div className="row">
                <div className="col s12 m6">
                    <h5>{props.company} &#40;{props.symbol}&#41;</h5>
                </div>
                <div className="col s12 m6 action-buttons">
                    <button style={{float:"right", marginTop:"12px"}} className="waves-effect waves-light btn stock-btn red" onClick={() => props.onClick(props.id)}>
                        Delete Stock
                    </button>
                    <button style={{float:"right", marginTop:"12px", marginRight:"10px"}} className="waves-effect waves-light btn stock-btn blue" value={props.newStatus} id={props.id} onClick={props.onUpdate}>
                        Move to {props.newStatus}
                    </button>
                </div>
            </div>
            {chartData.xValues.length > 0 ? (
                <StockGraphs
                    xValues={chartData.xValues}
                    yValues={chartData.yValues}
                />
            ) : (
                <div className="center-align" style={{padding: '50px 0'}}>
                    <div className="preloader-wrapper small active">
                        <div className="spinner-layer spinner-blue-only">
                        <div className="circle-clipper left"><div className="circle"></div></div><div className="gap-patch"><div className="circle"></div></div><div className="circle-clipper right"><div className="circle"></div></div>
                        </div>
                    </div>
                    <p>Loading chart data...</p>
                </div>
            )}
            
            {!todaysData ? <h5 className="center-align"><strong>No stock data to report.</strong></h5> : 
            <ul className="center-align stock-data-list glass-card">
                <li><strong>Stock Data from: {longDate}</strong></li>
                <li><strong>Open:</strong> {todaysData["1. open"]}</li>
                <li><strong>High:</strong> {todaysData["2. high"]}</li>
                <li><strong>Low:</strong> {todaysData["3. low"]}</li>
                <li><strong>Close:</strong> {todaysData["4. close"]}</li>
            </ul>}
        </div>
    )
}

export default StockTabsDivs;