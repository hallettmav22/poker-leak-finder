# Goomba Grails Seller Toolkit

BMIS 235 Final Project, "Be a Curious Problem Solver," by Maverick Hallett.

**Live site:** https://poker-leak-finder.mhallett.workers.dev/

**Problem:** I sold over 1,200 items on Depop before college, peaking at about 76 items a month, but I have made zero sales during the school year since starting at Gonzaga. Sourcing, pricing and listing take too long to fit around school, and I don't know which items or platforms are worth my time.

## Tools
- **Should I Buy It?** (`buy.html`, analytics): a calculator to use in the store. It takes the tag price and expected sale price, subtracts eBay/Depop fees and shipping, and gives profit, return, profit per hour, a Buy/Maybe/Pass verdict and a max price to pay.
- **Listing Generator** (`listing.html`, automation): enter the item details once and it writes an eBay title (80 characters max), an eBay description and a Depop description with hashtags.
- **Profit Tracker** (`tracker.html`, analytics): log items bought and sold to see real profit after fees, profit per hour by category and platform, days to sell, and stale inventory.

Plain HTML/CSS/JS with no build step, hosted on Cloudflare. Data is saved in the browser's localStorage. Fees are US rates as of Dec 2026 (eBay 13.6% + $0.40; Depop 3.3% + $0.45) and can be edited on the calculator page.

## How it was made
I picked the problem from my own business and test the tools. Claude (AI) wrote the code.
