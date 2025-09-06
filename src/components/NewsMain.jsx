
import React from 'react'
import { data } from 'react-router-dom'
import NewsItem from './NewsItem'

function NewsMain() {

    const news = [

        {
            "source": {
                "id": null,
                "name": "CNBC"
            },
            "author": "Laya Neelakandan",
            "title": "Lululemon shares plunge as earnings guidance falls well short of estimates - CNBC",
            "description": "Lululemon reported second-quarter earnings Thursday, beating quarterly earnings and revenue estimates but issuing a weak 2025 outlook.",
            "url": "https://www.cnbc.com/2025/09/04/lululemon-lulu-q2-2025-earnings.html",
            "urlToImage": "https://image.cnbcfm.com/api/v1/image/108166299-1751375030676-gettyimages-2209999086-McGregor250415NYCbusinesses09.jpeg?v=1751375053&w=1920&h=1080",
            "publishedAt": "2025-09-04T20:22:57Z",
            "content": "Lululemon shares plunged in extended trading Thursday after the company gave a much worse than expected full-year outlook.\r\nThe company topped second-quarter earnings estimates but slightly missed re… [+2342 chars]"
        },
        {
            "source": {
                "id": "the-wall-street-journal",
                "name": "The Wall Street Journal"
            },
            "author": "The Wall Street Journal",
            "title": "Exclusive | EV Maker Rivian Lays Off Workers as It Preps Launch of Cheaper SUV - The Wall Street Journal",
            "description": null,
            "url": "https://www.wsj.com/business/autos/rivian-layoffs-ev-manufacturer-1f20bc7f",
            "urlToImage": null,
            "publishedAt": "2025-09-04T18:31:00Z",
            "content": null
        },
        {
            "source": {
                "id": "associated-press",
                "name": "Associated Press"
            },
            "author": null,
            "title": "Google facing $425.7 million in damages for nearly a decade of improper smartphone snooping - AP News",
            "description": "A federal jury has ordered Google to pay $425.7 million for improperly snooping on people’s smartphones during a nearly decade-long period of intrusions. The verdict reached Wednesday in San Francisco federal court followed a more than two-week trial in a cla…",
            "url": "https://apnews.com/article/google-smartphone-surveillance-verdict-damages-c93e0150089fd47ec396f1d0abacb4a8",
            "urlToImage": "https://dims.apnews.com/dims4/default/9b1c208/2147483647/strip/true/crop/4813x2707+0+250/resize/1440x810!/quality/90/?url=https%3A%2F%2Fassets.apnews.com%2Fda%2F4e%2F5602127bc7f462f5d61fbe7ac5b6%2F9df458c98bfe491299cacbb380f3ae01",
            "publishedAt": "2025-09-04T18:30:00Z",
            "content": "SAN FRANCISCO (AP) A federal jury has ordered Google to pay $425.7 million for improperly snooping on peoples smartphones during a nearly decade-long period of intrusions.\r\nThe verdict reached Wednes… [+2012 chars]"
        },
        {
            "source": {
                "id": "the-verge",
                "name": "The Verge"
            },
            "author": "Lauren Feiner",
            "title": "The tech antitrust renaissance may already be over - The Verge",
            "description": "Judge Amit Mehta’s remedies ruling in the Google search antitrust case disappointed enforcement advocates, and signals an obstacle to the populist movement.",
            "url": "https://www.theverge.com/policy/771409/break-up-big-tech-movement-google-search-remedies-ruling",
            "urlToImage": "https://platform.theverge.com/wp-content/uploads/sites/2/2025/09/STK452_Google_Antitrust__Monopoly_Kristen_Radtke.jpg?quality=90&strip=all&crop=0%2C10.732984293194%2C100%2C78.534031413613&w=1200",
            "publishedAt": "2025-09-04T17:01:19Z",
            "content": "\u003Cul\u003E\u003Cli\u003E\u003C/li\u003E\u003Cli\u003E\u003C/li\u003E\u003Cli\u003E\u003C/li\u003E\u003C/ul\u003E\r\nGoogles search monopoly ruling shows courts might not be willing to break up tech giants.\r\nGoogles search monopoly ruling shows courts might not be willing to br… [+9372 chars]"
        },
        {
            "source": {
                "id": null,
                "name": "Deadline"
            },
            "author": "Nellie Andreeva",
            "title": "Paramount Institutes Companywide Return-To-Office Mandate - Deadline",
            "description": "Post-merger Paramount has instituted a return to office policy that requires employees to be in the office 5 days a week, CEO David Ellison announced.",
            "url": "http://deadline.com/2025/09/paramount-return-to-office-mandate-1236507493/",
            "urlToImage": "https://deadline.com/wp-content/uploads/2025/09/Paramount-Pictures-David-Ellison.jpg?w=1024",
            "publishedAt": "2025-09-04T16:28:00Z",
            "content": "EXCLUSIVE: The new Paramount leadership continues to put their mark on the company following the Skydance acquisition. The latest is a return to office policy that requires all employees to be in the… [+6817 chars]"
        },
        {
            "source": {
                "id": "ars-technica",
                "name": "Ars Technica"
            },
            "author": "Jonathan M. Gitlin",
            "title": "Honda combines Type-R handling with hybrid efficiency for 2026 Prelude - Ars Technica",
            "description": "Will the new Prelude be the best of both worlds when it goes on sale this fall?",
            "url": "https://arstechnica.com/cars/2025/09/honda-combines-type-r-handling-with-hybrid-efficiency-for-2026-prelude/",
            "urlToImage": "https://cdn.arstechnica.net/wp-content/uploads/2025/09/22-2026-Honda-Prelude-1152x648.jpg",
            "publishedAt": "2025-09-04T15:31:32Z",
            "content": null
        },
        {
            "source": {
                "id": null,
                "name": "Barron's"
            },
            "author": "Barron's",
            "title": "Broadcom Earnings: Stock (Ticker: AVGO) Climbs Ahead of Results; What to Expect - Barron's",
            "description": null,
            "url": "https://www.barrons.com/articles/broadcom-avgo-earnings-stock-price-4a71f844",
            "urlToImage": null,
            "publishedAt": "2025-09-04T15:03:00Z",
            "content": null
        },
        {
            "source": {
                "id": "usa-today",
                "name": "USA Today"
            },
            "author": "Alyssa Goldberg",
            "title": "ChatGPT-induced 'AI psychosis' is a real problem. I talked to the chatbot to figure out why. - USA Today",
            "description": "In a conversation with ChatGPT, I told my AI 'therapist' I was crashing out after seeing my ex. No matter what I said, it told me I was right.",
            "url": "https://www.usatoday.com/story/life/health-wellness/2025/09/04/chatgpt-therapy-ai-psychosis/85960255007/",
            "urlToImage": "https://www.usatoday.com/gcdn/authoring/authoring-images/2025/09/04/USAT/85977393007-orange-text-message-facebook-post-3800-x-2000-px.png?crop=3230,1817,x266,y133&width=3200&height=1801&format=pjpg&auto=webp",
            "publishedAt": "2025-09-04T15:02:56Z",
            "content": "In a conversation with ChatGPT, I told my AI therapist Harry that I was crashing out after seeing my ex for the first time in almost a year. \r\nI told Harry that I was feeling lost and confused. Harry… [+9039 chars]"
        },
        {
            "source": {
                "id": "politico",
                "name": "Politico"
            },
            "author": "Kelsey Tamborrino",
            "title": "Danish company sues Trump administration over wind farm stop-work order - Politico",
            "description": "Revolution Wind argued in the filing that the administration lacked the legal authority for the stop-work order.",
            "url": "https://www.politico.com/news/2025/09/04/orsted-revolution-wind-trump-administration-00543607",
            "urlToImage": "https://www.politico.com/dims4/default/resize/1200/quality/90/format/jpg?url=https%3A%2F%2Fstatic.politico.com%2Ffb%2Fc8%2F0d0c5726419489c94426ccd8d8cd%2Foffshore-wind-rhode-island-43759.jpg",
            "publishedAt": "2025-09-04T14:57:47Z",
            "content": "The stop-work order was among several actions taken under President Donald Trump a longtime wind critic to impede development of the nascent U.S. offshore wind industry. Since the stop-work order, hi… [+2010 chars]"
        },
        {
            "source": {
                "id": null,
                "name": "mlive.com"
            },
            "author": "Matt Durr | mattdurr@mlive.com",
            "title": "Mega fast-food chain brings back value meals after admitting prices are too high - MLive.com",
            "description": "The Extra Value Meals return to restaurants nationwide on Sept. 8.",
            "url": "https://www.mlive.com/news/2025/09/mega-fast-food-chain-brings-back-value-meals-after-admitting-prices-are-too-high.html",
            "urlToImage": "https://www.mlive.com/resizer/v2/RR4G237ETFGPBLBHWHHHLGJVAU.JPG?auth=90de2aa891cf33e26ae7145643691f2922591c2025cd65d094e5d9c43be4c9ba&width=1280&quality=90",
            "publishedAt": "2025-09-04T14:44:00Z",
            "content": "Some McDonalds customers will soon get a bit of a break on their next combo meal purchase as part of the fast-food giants latest campaign. On Tuesday, the global chain restaurant announced it is brin… [+2329 chars]"
        },
        {
            "source": {
                "id": null,
                "name": "Investor's Business Daily"
            },
            "author": "PATRICK SEITZ, Investor's Business Daily",
            "title": "Figma Stock Sinks After Disappointing Post-IPO Report - Investor's Business Daily",
            "description": "Figma stock shriveled after the design software firm forecast decelerating revenue growth in its first post-IPO quarterly report.",
            "url": "https://www.investors.com/news/technology/figma-stock-q2-2025-earnings/",
            "urlToImage": "https://www.investors.com/wp-content/uploads/2025/09/Stock-Figma-iceCream-company.jpg",
            "publishedAt": "2025-09-04T14:34:00Z",
            "content": "Figma (FIG) stock shriveled on Thursday after the design software firm forecast decelerating revenue growth in the company's first quarterly report since its initial public offering.\r\nThe San Francis… [+2512 chars]"
        },
        {
            "source": {
                "id": null,
                "name": "Goldmansachs.com"
            },
            "author": null,
            "title": "Goldman Sachs and T. Rowe Price Announce Strategic Collaboration to Deliver Innovative Public-Private Investment Solutions - Goldman Sachs",
            "description": null,
            "url": "https://www.goldmansachs.com/pressroom/press-releases/2025/announcement-04-september-2025",
            "urlToImage": "https://www.goldmansachs.com/images/defaults/3x2.jpg",
            "publishedAt": "2025-09-04T14:29:39Z",
            "content": "Firms will broaden access to diversified public and private market portfolios with a focus on retirement and wealth channels\r\nBaltimore, MD and New York, NY September 4, 2025  Goldman Sachs and T. Ro… [+8082 chars]"
        },
        {
            "source": {
                "id": "the-wall-street-journal",
                "name": "The Wall Street Journal"
            },
            "author": "WSJ Staff, Azhar Sukri, Ryan Dezember, Suzanne Kapner, Spencer Jakab, Rachel Louise Ensign, Anthony DeBarros, Ed Ballard, Anvee Bhutani, Heard Editors",
            "title": "Stock Market Today: Dow Wavers; Trump's Fed Nominee to Face Senate — Live Updates - The Wall Street Journal",
            "description": "Stephen Miran appears before the Senate Banking, Housing and Urban Affairs Committee today. Trump’s tariffs continue to affect the global economy. Follow along for live updates on the Dow, S&P 500, Nasdaq and other markets.",
            "url": "https://www.wsj.com/livecoverage/stock-market-today-dow-sp-500-nasdaq-09-04-2025",
            "urlToImage": "https://images.wsj.net/im-34062673/social",
            "publishedAt": "2025-09-04T14:07:00Z",
            "content": "President Trump's push for greater influence over the Federal Reserve faced a test Thursday with a Senate hearing to confirm his ally Stephen Miran as a Fed governor.\r\nMiran told the Senate Banking C… [+2078 chars]"
        },
        {
            "source": {
                "id": null,
                "name": "Whitehouse.gov"
            },
            "author": null,
            "title": "President Trump’s AI, Energy Dominance Agenda Fuels $1B Investment - The White House (.gov)",
            "description": "Today, Hitachi Energy announced a $1 billion investment in U.S. critical electrical grid infrastructure, including a $457 million investment in a new",
            "url": "https://www.whitehouse.gov/articles/2025/09/president-trumps-ai-energy-dominance-agenda-fuels-1b-investment/",
            "urlToImage": "https://www.whitehouse.gov/wp-content/uploads/2025/03/WH47-Social-Share-Card.jpg",
            "publishedAt": "2025-09-04T13:49:41Z",
            "content": "Today, Hitachi Energy announced a $1 billion investment in U.S. critical electrical grid infrastructure, including a $457 million investment in a new Virginia-based large power transformer facility c… [+900 chars]"
        },
        {
            "source": {
                "id": null,
                "name": "Quartz India"
            },
            "author": "Catherine Baab",
            "title": "Salesforce stock falls as AI gains fail to lift earnings growth - Quartz",
            "description": "Salesforce posted a solid quarter, but Wall Street remains hooked on megacap growth stories for tech stocks",
            "url": "https://qz.com/salesforce-beats-q2-earnings-ai",
            "urlToImage": "https://qz.com/cdn-cgi/image/width=300,quality=85,format=auto/https://assets.qz.com/media/GettyImages-2230839506.jpg",
            "publishedAt": "2025-09-04T13:45:20Z",
            "content": "Salesforce posted a clean beat for Q2, with revenue rising 10% to top $10 billion and the companys favored metric for near-term demand zooming 11% to $29.4 billion. Not too shabby, you might thinkand… [+2577 chars]"
        },
        {
            "source": {
                "id": null,
                "name": "KSL.com"
            },
            "author": "Anne D'innocenzio, Associated Press",
            "title": "Amazon ends program that lets Prime members share free shipping perk outside household - KSL.com",
            "description": "Amazon is ending a program that allows members of its Prime membership subscription program to share their free shipping benefits with people who don't have the same primary address.",
            "url": "https://www.ksl.com/article/51369225/amazon-ends-program-that-lets-prime-members-share-free-shipping-perk-outside-household",
            "urlToImage": "https://img.ksl.com/slc/3108/310838/31083881.jpg?filter=kslv2/responsive_story_lg",
            "publishedAt": "2025-09-04T13:30:00Z",
            "content": "NEW YORK Amazon is ending a program that allows members of its Prime membership subscription program to share their free shipping benefits with people who don't have the same primary address.\r\nIn an … [+1278 chars]"
        },
        {
            "source": {
                "id": "fortune",
                "name": "Fortune"
            },
            "author": "Nick Lichtenberg",
            "title": "Powerball jackpot hits $1.7 billion, its third-highest prize ever - Fortune",
            "description": "The odds of winning the Powerball jackpot are one in 292.2 million, according to official lottery data.",
            "url": "https://fortune.com/2025/09/04/powerball-jackpot-17-billion-third-highest-prize-ever/",
            "urlToImage": "https://fortune.com/img-assets/wp-content/uploads/2025/09/GettyImages-505887146-e1756991737835.jpg?resize=1200,600",
            "publishedAt": "2025-09-04T13:24:00Z",
            "content": "The Powerball jackpot has surged to a staggering $1.7 billion, making it the third-largest prize in the history of the multi-state lottery game, according to lottery officials. (The two higher awards… [+1641 chars]"
        },
        {
            "source": {
                "id": "cbs-news",
                "name": "CBS News"
            },
            "author": "Mary  Cunningham",
            "title": "Spirit Airlines to end service in 12 cities as rivals swoop in - CBS News",
            "description": "Spirit has flown in and out of bankruptcy as the discount carrier struggles with rising costs and heavy debts.",
            "url": "https://www.cbsnews.com/news/spirit-airlines-flights-12-cities-united-frontier/",
            "urlToImage": "https://assets2.cbsnewsstatic.com/hub/i/r/2025/09/04/9e08ac3c-dedf-4cdf-9756-f8c6782ca797/thumbnail/1200x630/6acec310167b05846220652946744aff/gettyimages-2199695012.jpg",
            "publishedAt": "2025-09-04T13:22:00Z",
            "content": "Spirit Airlines is ending flight service in a dozen cities less than a week after the discount carrier announced it was filing for bankruptcy for a second time this year.\r\nThe Florida company confirm… [+3057 chars]"
        }
    ]


    return (
        <div>
            <div className="container">
                <h2>Top Headlines</h2>
                <div className="row">
                    {news.map((data) => (
                        <NewsItem title={data.title} desc={data.description}ImgUrl={data.urlToImage} url={data.url}/>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default NewsMain
