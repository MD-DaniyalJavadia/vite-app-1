import React from 'react'
import { Link, Route } from 'react-router-dom'
function NewsItem({title,desc,ImgUrl,url}) {    
    return (
             <div className="col-3 ms-5">
                    <div className="card mt-3" style={{ width: '18rem' }}>
                        <img src={ImgUrl} className="card-img-top" alt="" />
                        <div className="card-body">
                            <h5 className="card-title">{title}</h5>
                            <p className="card-text">{desc}</p>
                            <a href={url} className="btn btn-primary">Read More</a>
                        </div>
                    </div>
                </div>
    )
}

export default NewsItem
