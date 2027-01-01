# January ads: three to make, in this order

Why: from Dec 23 to Jan 1 the booking ads cost about $2,056 for 319 taps, and 18 of those people booked. That is $6.44 a tap and $114 a booking. To reach $50 with the same page, a tap has to cost about $2.80; with the same ads, more than twice as many visitors would have to book. Both can move, and the ad is the half that has not been changed: all four ad sets run an ad with the same name.

(Dec 31 and Jan 1 were the worst days, $8.62 and about $14 a tap. Some of that is the holiday, so judge new ads against $5.88 to $6.77, the days before it.)

**The prices, in every ad:** Car $199, SUV $229, truck $239, 3-row or van $259. That is a Full Detail with the $50 already off, exactly as the booking page shows it. The offer ends Jan 30, 2027.

**Show only what a Full Detail includes:** full vacuum, seats wiped down, windows, hand wash, wheels and tires. Seat shampoo and carpet extraction belong to the Interior Detail or the Stain Removal add-on, so they do not go in these ads. (Script A1 in facebook-ads.md shows an extractor: do not run it for the Full Detail.)

---

## 1. Same car, same day (real job photos, no filming)

Made by the ad maker from one before and one after photo:

```
node marketing/ad-maker/make-ad.mjs before.jpg after.jpg out-folder
```

- **Where to find them:** 17 finished jobs already have matching before and after photos (front seats, back seats, trunk and, for most, the outside). Open the job in the Command Center.
- **Pick:** the same angle in both, the dirtier the better. An interior usually beats an exterior.
- **First:** the customer says yes by text, and the plate and house number are hidden.

**Primary text**
> Scottsdale, we detail your car in your driveway.
> $50 off your first detail. Full Detail: car $199, SUV $229, truck $239, 3-row or van $259.
> You don't pay until it's done.

**Headline:** $50 off your first detail
**Button:** Book Now

## 2. Logan to camera (film once, 15 minutes)

Stand by a car that is half done, in a real driveway. Phone upright, at eye level. One take, 15 to 20 seconds.

> "Your car's been sitting dirty for weeks because you don't have two hours to sit at a shop.
> So we come to you. Driveway, office, apartment lot.
> We vacuum it, wipe it down, do the windows, hand wash it, wheels and tires.
> It's fifty dollars off your first one, and you don't pay until it's done.
> Tap the link and pick a time."

**On screen, first 2 seconds:** `We come to your driveway`

**Primary text**
> You don't have to sit at a car wash. Pick a time and we come to you in Scottsdale.
> $50 off your first detail. You don't pay until it's done.

**Headline:** Your car, detailed in your driveway
**Button:** Book Now

## 3. One satisfying shot (film on the next job, 5 minutes)

No talking. One slow, close shot held for 3 seconds each: the vacuum clearing a line through crumbs, a floor mat half clean, foam sliding off a wheel. Then the finished car, then the end card.

**On screen, first 2 seconds:** `How long has yours looked like this?`
**On screen, at the finished car:** `We come to you. Pay when it's done.`

**Primary text**
> How long has yours looked like this?
> We come to you anywhere in Scottsdale. $50 off your first detail, and you don't pay until it's done.

**Headline:** $50 off your first detail
**Button:** Book Now

---

## How to tell which one wins

Look after each new ad has about 1,000 views or $50 of spend, not before.

| Number | Now | Good |
|---|---|---|
| People who tap the link, per 100 who see it | 1.0 to 1.2 | 2 or more |
| Cost of a tap | $5.88 to $6.77 | $4 or less at first, $2.80 to reach $50 |
| Cost of a booking | $114 | $50 |
