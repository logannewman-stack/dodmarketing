# January ads: four to make, in this order

Why: from Dec 23 to Jan 1 the booking ads cost about $2,056 for 319 taps, and 18 of those people booked. That is $6.44 a tap and $114 a booking. To reach $50 with the same page, a tap has to cost about $2.80; with the same ads, more than twice as many visitors would have to book. Both can move, and the ad is the half that has not been changed: all four ad sets run an ad with the same name.

(Dec 31 and Jan 1 were the worst days, $8.62 and about $14 a tap. Some of that is the holiday, so judge new ads against $5.88 to $6.77, the days before it.)

## What the four ads running now have done (Dec 20 to Jan 1)

They all have the same name, so go by the ad set. Bookings are counted from our own booking records, not Meta's guess.

| Ad set | Spent | Taps | A tap costs | Booked | A booking costs |
|---|---|---|---|---|---|
| R1 | $508 | 92 | $5.52 | 6 | **$85** |
| R4 | $784 | 108 | $7.26 | 6 | $131 |
| R2 | $412 | 66 | $6.24 | 3 | $137 |
| R3 | $675 | 96 | $7.03 | 3 | **$225** |

- **R1's video is the one to copy.** It costs the least to show, to get a tap from and to get a booking from. Open it first and make the new ones start the way it starts.
- **R3 is the weakest** on bookings. With 3 to 6 bookings each this can still be luck, so it is a reason to look, not proof.
- **R2 gets twice the taps per view (2.0%) but is the dearest to show.** Its first seconds work: 67 of 100 people watch 3 seconds, against about 40 for the others. Use its opening on another ad.
- **People have not seen these too often** (1.05 times each), so the ads are not worn out. They are just ordinary: about 1 in 100 taps.
- **Say the SUV price out loud.** The ads say $199, but an SUV is $229 and a truck $239, and most people who pick a size have one of those. Of 20 people with a car who reached checkout, 8 booked. Of 24 with an SUV, 5 did. The last six people who stopped at checkout (Dec 30) all had an SUV or a truck. It's not proof yet, but it is the first thing to fix in the next ad.
- **Everyone who booked did it within 8 minutes of the tap, most within 3.** Nobody came back a day later. So about 450 people looked at the price and left for good, which is why there is a fourth ad below.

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

## 4. For the people who looked and left (no filming)

Shown only to people who opened the booking page in the last 30 days and did not book. They know the price already, so this is the cheapest booking there is. Use the picture from ad 1, or the best after photo on its own.

In Ads Manager: Audiences, Custom audience, Website, people who visited `/start`, 30 days. Leave out everyone with a Purchase in the last 180 days.

It is a small group today (about 470 visits since Dec 20), so it can only use a few dollars a day.

**Primary text**
> Still need your car detailed?
> Your $50 off is good through January 30. Pick a time and we come to you.
> You don't pay until it's done.

**Headline:** $50 off ends January 30
**Button:** Book Now

(Do not write "we saw you looked at us". Meta turns those down, and it puts people off.)

---

## How to tell which one wins

Look after each new ad has about 1,000 views or $50 of spend, not before.

| Number | Now | Good |
|---|---|---|
| People who tap the link, per 100 who see it | 1.0 to 1.2 | 2 or more |
| Cost of a tap | $5.88 to $6.77 | $4 or less at first, $2.80 to reach $50 |
| Cost of a booking | $114 | $50 |

## Every Monday, 10 minutes

1. **Name each ad by its video** ("Logan driveway", "Vacuum line"), not by the offer. Then the numbers say which video works.
2. **Read two numbers per ad:** cost of a tap, cost of a booking (Command Center, Ads).
3. **An ad past $150 with no booking is the one to replace.** That is three times the $50 you are aiming for.
4. **Put one new video next to the best one.** One at a time, or you can't tell what worked.
5. **Answer every comment under the ads the same day.** "Sign me up" was written under one on Dec 30 and nobody has answered it yet.
6. **Before a storm or a holiday, expect a slow few days.** Dec 30 to Jan 1 had no bookings. Don't judge an ad on those days.
