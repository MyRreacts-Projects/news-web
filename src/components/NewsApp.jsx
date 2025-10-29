import React, { useEffect, useState } from "react";
import Card from "./card";
const NewsApp = ()=>{
    const [search,setSearch] = useState('india');
    const [newsData,setNewsData] = useState([])
    const Api_Key = '5093ecd4f6a349bfae2b39f7922e0f1d';
    const getData = async ()=>{
        const response = await fetch(`https://newsapi.org/v2/everything?q=${search}&apiKey=${Api_Key}`);
        const jsonData = await response.json();
        // console.log(jsonData.articles);
        setNewsData(jsonData.articles)

    }
    // handleInput function 
    const handleInput = (e)=>{
        setSearch(e.target.value);
        // console.log(e.target.value)
    }
    // userInput function 
    const userInput = (event)=>{
        setSearch(event.target.value)

    }
    // useeffect 
    useEffect(()=>{
        getData()
    },[])
    return(
       <div className="mainDiv">
        <nav className="nav">
            <div>
                <h1>Trendy News</h1>
            </div>
            <ul>
                <a >All News</a>
                <a >Trending</a>
            </ul>
            <div className="searchBar">
                <input type="text" placeholder="Search News" value={search}
                onChange={handleInput} />
                <button onClick={getData}>Search</button>
            </div>
        </nav>
        <div>
            <p className="head">Stay Update with TrendyNews</p>
        </div>
        <div className="catageoryBtn">
            <button onClick={userInput} value='sports'>Sports</button>
            <button onClick={userInput} value='politics'>Politics</button>
            <button onClick={userInput} value='entertainment'>Entertainment</button>
            <button onClick={userInput} value='health'>Health</button>
            <button onClick={userInput} value='fitness'>Fitness</button>

        </div>
        <div>
           {newsData? <Card data={newsData}/>:null}
        </div>
       </div>
    )
}
export default NewsApp;