<!--
=====================================================================
  HOW THIS FILE WORKS
=====================================================================
  This file holds all the content for jimmoffitt.github.io: every
  section, project, description, link and screenshot. index.html
  reads it each time the page loads, so to change the site you only
  edit this file and commit. No build step, no HTML.

  (Everything between these comment markers is ignored by the page,
  and GitHub hides it when it shows this file formatted.)

  ---------------------------------------------------------------
  THE BASIC SHAPE
  ---------------------------------------------------------------

    # Section name
    > One-line intro for the section
    color: gold

    ## Project title
    year: 2026
    era: Personal project
    tags: Python, Streamlit

    The description paragraph.

  - A line starting with "# " starts a SECTION.
  - A line starting with "## " starts a PROJECT inside that section.
  - Settings (key: value) go on the lines directly under a title.
  - Then a BLANK LINE, then the description.
  - A paragraph starting with "Note:" becomes the highlighted line
    under the description (used for the SocialFlood awards).

  ---------------------------------------------------------------
  SECTION SETTINGS
  ---------------------------------------------------------------
  > text        The section's intro sentence (one line).
  color:        aqua (or teal), blue, green, gold or coral. Colours the section dot,
                its cards, and its stream in the river picture.

  ---------------------------------------------------------------
  PROJECT SETTINGS (all optional except era and tags)
  ---------------------------------------------------------------
  year:         A single year (2014) or a range (2016–2022).
                Used for the year label and the Newest/Oldest sort.
                Leave it out and the project goes under "Undated".
  era:          The role / context line under the title,
                e.g. "Twitter / Gnip · customer tool".
  recent:       yes = "Recent work" badge, a highlighted border, and
                a shortcut in the "Lately" row at the top of the page.
  repo:         The project's GitHub URL. Adds a "Code" link, and
                projects with a repo are the ones shown in the
                "Code only" view.
  repo label:   Optional text for the repo link instead of "Code".
  pushed:       Date of the last push (2026-11-14). For recent
                projects pushed within the last 365 days, the year
                shows as a range (e.g. 2024–2026). The live site
                checks GitHub for the real date on each visit; this
                value is only the fallback.
  img:          Screenshot for the card thumbnail. Either a full URL
                or a path inside this repo, like images/every-effort.png.
                Screenshots in this repo live in images/, named with a
                short lowercase-hyphenated project name: the repo name
                when there is one (bluesky-snowbot.png, sonic-stats.png),
                otherwise a short description (flood-software.png).
                Use .png for screenshots, .gif for animations; add -2, -3
                for extra images. Thumbnails are 120px tall and show
                the top-left of the image unless img focus says otherwise.
  img focus:    Which part of the screenshot the thumbnail shows:
                top left (the default), top right, top, center, bottom,
                or a position like "50% 30%".
  (several)     Repeat img: to show several screenshots side by side;
                an img focus / img zoom line applies to the img: line
                just above it.
  img zoom:     Magnify the thumbnail toward the focus point, e.g. 2.5
                to show just the upper-right corner of a big screenshot.
                Leave it out for no zoom.
  more img:     An extra screenshot shown only when the card is opened
                (click a card, or its ?card= link), not on the page.
                Images there are shown whole and stacked, in file
                order; the card shows "+N more" on its thumbnails.
  img fit:      "whole" shows that image uncropped on its own full-width
                row below the others. Use it for wide strips, like a
                one-line post, that a 120px tile would cut off.
                If the image fails to load, the card simply hides it.
  tags:         Comma-separated labels shown as small pills.
  topics:       Comma-separated cross-cutting topics, e.g. Weather, Bluesky.
                Each distinct topic becomes a "Topic" filter button in
                the bar, so a topic can gather projects from different
                sections (professional and personal weather work, say).
                Spell a topic the same way every time.
  link:         Extra link, written as  Label | URL
                Repeat the line for more links, e.g.
                  link: Live demo | https://every-effort.streamlit.app
                  link: @zipwx.bsky.social | https://bsky.app/profile/zipwx.bsky.social

  ---------------------------------------------------------------
  TIPS
  ---------------------------------------------------------------
  - ORDER: projects appear in the order they're listed here, and the
    numbers (1, 2, 3...) follow automatically. To move a project, cut
    and paste its whole block. To move a section, move it with all
    its projects.
  - REMOVE a project: delete its block, from "## Title" down to the
    next "##" or "#". To hide one for a while, wrap the block in
    comment markers instead.
  - The page title ("Seventeen projects, three streams of work")
    counts projects and sections for you.
  - Keep each description to one paragraph; it reads best on a card.
  - Setting names aren't case-sensitive; spacing around ":" doesn't
    matter.
  - PREVIEW LOCALLY: browsers won't let index.html read this file
    when opened straight from disk. In this folder, run
        python3 -m http.server
    then open http://localhost:8000
=====================================================================
-->

# Personal apps
> What I've been building over the past year: dashboards and tools for my own life, shared when they're useful to others.
color: aqua

## SnowBot on Bluesky
year: 2026
era: Personal project · in progress
recent: yes
repo: https://github.com/jimmoffitt/bluesky-snowbot
pushed: 2026-11-14
img: images/bluesky-snowbot.png
img: images/bluesky-snowbot-2.png
img fit: whole
tags: Python, AT Protocol, SNOTEL, Bot
topics: Weather, Bluesky, Bot
link: @snowbot.bsky.social | https://bsky.app/profile/snowbot.bsky.social

Snow reports for 110 ski resorts: US, Canada, Europe, Japan, NZ. An experimental bot on a Raspberry Pi, so be patient! Links to trail maps!
A rebuild of SnowBot for Bluesky, now using raw weather-network data including SNOTEL.

Note: Try it: DM @snowbot.bsky.social a resort name (or "menu") and get back detailed snow and weather data, plus links to trail maps.

## Every Effort
year: 2026
era: Personal project · Streamlit app
recent: yes
repo: https://github.com/jimmoffitt/every-effort
pushed: 2026-12-02
img: images/every-effort.png
img: images/every-effort-2.png
img fit: whole
more img: images/every-effort-3.png
tags: Python, Streamlit, Strava API, Fitness goals, Dashboard
link: Live Streamlit app | https://every-effort.streamlit.app

A custom fitness tracker that combines goals from multiple sports into one measure of effort, built on my Strava activity data. In my case, I use it to track biking, skiing, and swimming. 

## Sonic Stats
year: 2026
era: Personal project · Streamlit app
recent: yes
repo: https://github.com/jimmoffitt/sonic-stats
pushed: 2026-11-16
img: images/sonic-stats.png
tags: Python, Streamlit, Spotify API, Dashboard
link: Live Streamlit app | https://sonic-stats.streamlit.app/

A personal Spotify listening-history dashboard built with Streamlit. It turns your Spotify Extended Streaming History export into the views that Spotify Wrapped leaves out: how your taste shifts year over year, which artists, albums, and decades dominate, when you actually listen, and deep-dives on any band or group of bands.

## Postcards photography bots
year: 2026
era: Personal project
recent: yes
repo: https://github.com/jimmoffitt/postcards
pushed: 2026-11-10
img: images/postcards.png
tags: Python, AT Protocol, Bluesky, Photography, Raspberry Pi, Bot
topics: Bluesky, Bot
link: @somepostcards | https://bsky.app/profile/somepostcards.bsky.social
link: @athome-postcards | https://bsky.app/profile/athome-postcards.bsky.social

Automated photo feeds on Bluesky, built on the Postcards project and running as two accounts: one for photos from beyond Colorado, one for photos at home.

## Leaving X
year: 2024
era: Personal project
recent: yes
repo: https://github.com/jimmoffitt/leaving-x
pushed: 2026-10-03
img: images/leaving-x.png
img focus: center
tags: Python, AT Protocol, Raspberry Pi, Bot
topics: Bluesky, Twitter, Bot
link: @snowman-ghost.bsky.social | https://bsky.app/profile/snowman-ghost.bsky.social

Moves a downloaded Twitter/X archive to Bluesky, photos, GIFs and videos included, backdating each post to its original Tweet time so the history reads in order. It also reposts "on this day" Tweets daily. This only works with a data archive and does not use any of the X/Twitter APIs. 



# Weather bots and flood warning
> Getting the right environmental data to people in time to act on it.
color: blue

## SocialFlood 
year: 2014
era: Twitter era · flood warning and partner support
repo: https://github.com/jimmoffitt/SocialFlood
img: https://raw.githubusercontent.com/jimmoffitt/SocialFlood/master/imgs/SocialFlood.png
tags: Twitter APIs, Early warning, Crowd-mapping, Disaster response
topics: Weather, Twitter

After the 2013 Colorado Flood, I explored how Twitter could strengthen flood early-warning systems, work I presented at COP23, NASA JPL, and hydrology conferences. I was also partner support for PetaJakarta.org, which mapped flooding in Jakarta from residents' Tweets: their technical supporter for integrating the Twitter APIs, and their internal advocate at Twitter, keeping communication flowing between legal, product, and trust and safety.

Note: The SocialFlood work earned the 2017 NHWC Innovation Award and the USGS Eugene M. Shoemaker Communications Award.

## ZipWx weather bot
year: 2026
era: Personal project
recent: yes
repo: https://github.com/jimmoffitt/bluesky-weather-bot
pushed: 2026-10-21
img: images/zipwx.png
tags: Python, Raspberry Pi, SQLite, AT Protocol, Bot
topics: Weather, Bluesky, Bot
link: @zipwx.bsky.social | https://bsky.app/profile/zipwx.bsky.social

A Python bot on a Raspberry Pi that answers weather lookups on Bluesky, with DM-based alarm rules stored in SQLite and a firehose/polling architecture.

Note: Try it: send @zipwx.bsky.social a zip code or town name, in a post or a DM, and get back current weather conditions. Add /forecast or /day for the forecast or the "on this day" history.

## Twitter SnowBot (@SnowBotDev)
year: 2017
era: Twitter era
repo: https://github.com/twitterdev/SnowBotDev
img: images/twitter-snowbot-2.png
img: images/twitter-snowbot.png
img focus: 50% 80%
more img: images/twitter-snowbot-3.png
tags: Twitter APIs, Bot
topics: Weather, Twitter, Bot

A Direct Message webhook-driven bot on Twitter built to demonstrate the (then new) Direct Message and Account Activity APIs. This bot provided users a menu-driven UI for selecting snow report data provided by SnoCountry.

## Real-time flood-warning software
year: 1999–2012
era: OneRain · Software engineer
img: images/flood-software.png
img focus: top right
img zoom: 2.5
tags: Real-time data, Hydrology, Early warning
topics: Weather
link: DIADvisor Base Station | https://onerain.com/product/diadvisor-base-station/

Joined a start-up focused on installing and monitoring flood warning systems. Developed real-time software, became lead developer for flagship Windows project, then helped build out web version, focusing on APIs, data exchange, and data storage.

# Moving and shaping data
> Getting high-volume, real-time data where it needs to go, and the small tools that turn it into something people can use.
color: green

## Enterprise partner engineering
year: 2012–2023
era: Joined Gnip as its first developer advocate and left Twitter as its first Staff Partner Engineer
tags: Twitter APIs, Gnip, Enterprise integration, Developer advocacy, Project management, Documentation, Prototyping, Customer relations
topics: Twitter

Technical lead for strategic enterprise customers consuming Twitter data at scale, including Salesforce, Google, Apple and Netflix, and support for engineering and product teams at Microsoft, Sprout Social and Sprinklr.

## Developer advocacy at Tinybird
year: 2023–2024
era: Tinybird · Senior Developer Advocate
repo: https://github.com/tinybirdco/zero-to-tinybird
repo label: Zero to Tinybird
tags: Real-time analytics, SQL, Workshops
link: Anomaly detection | https://github.com/tinybirdco/use-case-real-time-anomaly-detection
link: Materialized views workshop | https://github.com/tinybirdco/materialized-views-workshop
link: MongoDB CDC workshop | https://github.com/tinybirdco/mongodb-cdc-workshop
link: Weather data API | https://github.com/tinybirdco/weather-data-api

Taught developers to build real-time analytics through workshops (Zero to Tinybird, materialized views, MongoDB change data capture) and example projects such as real-time anomaly detection and a weather data API.

## search-tweets-python
year: 2016–2022
era: Twitter · open-source maintainer
repo: https://github.com/xdevplatform/search-tweets-python
tags: Python, Twitter API v2, Open source
topics: Twitter

A Python client for Twitter's search and count endpoints that grew out of Twitter's data science team. I adopted it and developed the Twitter API v2 version, and it became my most active open-source project at Twitter.

## Live golf leaderboard bot
year: 2019
era: Twitter · Hack Week project, built with John Demos
repo: https://github.com/xdevplatform/live-leaderboard
img: images/live-leaderboard.png
link: Tutorial | https://dev.to/twitterdev/building-a-live-leaderboard-on-twitter-49g9
link: Twitter blog post | https://blog.x.com/en_us/topics/insights/2020/building-a-real-time-golf-leaderboard
tags: Python, Flask, Twitter APIs, PostgreSQL, Heroku, Hack Week, Bot
topics: Twitter, Bot

A Twitter chatbot built for the Twitter Data Partner Cup, a shotgun-scramble golf tournament in Los Angeles in fall 2019 celebrating Twitter's data partners and their customers. Instead of waiting for scorecards at the end, teams sent each hole's score by Direct Message to @HackerScorer, which ranked all 18 teams in real time and Tweeted a live leaderboard and #BirdieAlerts (80 of them). It worked flawlessly, and it remains my favorite demo project ever.

## API request-data analysis
year: 2019
era: Twitter / Gnip · internal tool
tags: Log analysis, Usage analytics
topics: Twitter

Mined API request logs to show who was actually requesting Twitter data. The analysis became foundational to many rounds of contract renewals.

## Customer tools
year: 2013–2017
era: Twitter / Gnip · customer tools
repo: https://github.com/jimmoffitt/rules-migrator
repo label: Rules migrator
link: JSON-to-CSV converter | https://github.com/jimmoffitt/json2csv
link: Geo-query tools | https://github.com/jimmoffitt/bounding-boxes
tags: Ruby, Python, JSON, CSV, Geospatial, Migration, Twitter APIs
topics: Twitter

Small tools built for what customers kept asking for. Rules migrator translated firehose filtering logic to a new version of the Twitter API: many customers had hundreds of thousands of filters, and it generated translated rules plus lists of categorized exceptions. A JSON-to-CSV converter flattened nested Tweet JSON for spreadsheets and analysis tools (so many customers asked), and was a fun exercise in object-oriented design. Geo-query tools helped customers build location-based queries for filtering Twitter data by place.
