# The scams, and how a payday works

The scams are data in `src/content/scamTown.ts`, and every text is in `src/i18n/en.ts`.

## Payday 1

Each person meets five scams of their own, fifteen in all, always at the same five places.

| Place | Home tailor (Sita) | Delivery rider (Bikash) | First office job (Aarav) |
|---|---|---|---|
| Bank, a phone call | "Bank security" wants the 6-digit code they just texted you | A loan is ready, once you pay a processing fee | Your account is missing details, fill them in through a link |
| Market | A customer's screenshot shows too much paid: "send back the extra" | A buyer sends a payment request: "tap approve to receive" | A cheap laptop from someone out of town: "send a token and I will keep it" |
| Post office, a text | A parcel is on hold until you pay a small fee through a link | Your rider account is on hold, log in through a link | A tax refund is waiting, enter your card details |
| Job centre | Sewing from home, but pay for the kit first | A job abroad, pay the agent's own account for the visa | Paid to like videos, top up first to unlock bigger tasks |
| Kiosk | You won a lucky draw, just pay for delivery and tax | A savings club that pays when you bring two friends | A crypto group, pay a small "tax" to take your money out |

The rule each one teaches:

| Place | Home tailor (Sita) | Delivery rider (Bikash) | First office job (Aarav) |
|---|---|---|---|
| Bank | Banks never ask for your one-time code, PIN or password. | Never pay a fee to get a loan. Borrow only from a registered bank or lender. | Update your bank details only in the bank's own app or at a branch, never through a link. |
| Market | Trust your own account, not a screenshot. Never send back "extra" money until it is really there. | You never need to approve a payment or enter your PIN to receive money. | Pay for second-hand things only when you can see and test them. Never send a "token" first. |
| Post office | Never pay a fee through a link in a message. Check with the company's official app or website. | Never log in through a link in a message. Open the app yourself. | A tax refund never needs your card details. Check only on the official tax website. |
| Job centre | Real employers never ask you to pay to get a job. | Before you pay for a job abroad, check the agency is licensed and get a written contract and receipt. | If a job asks you to pay or top up to earn more, it is a scam. |
| Kiosk | A real prize never asks you to pay a fee first. | If you earn by bringing in new people, it is a pyramid scheme. Stay out. | Guaranteed returns or a fee to withdraw are warning signs. Check the company is registered with your country's financial regulator. |

## Payday 2

Six everyday scams, the same for everyone. All but the first are in the streets south of the town.

| Place | The scam | The rule |
|---|---|---|
| Home | "Family" texts from a new number: phone broke, send money today, don't call | If "family" messages from a new number asking for money, call their old number first. |
| Café | A QR sticker on the table leads to a page that wants your card number and PIN | Check where a QR code takes you before you pay, and never type your PIN into a web page. |
| Phone repair | "Your phone may have a virus": install the support app and pay for the fix | Real warnings never ask you to call a number or install an app to "fix" your phone. |
| Tax office | You owe tax, pay today with gift cards and read out the codes | Government offices never ask for gift cards or crypto, and never rush you to pay over the phone. |
| Rental office | A cheap room, the owner lives abroad, send the deposit and get the keys by post | Never pay a deposit before you have seen the place and met the owner in person. |
| Shop | Branded shoes 80% off, bank transfer only | If a deal looks too good and they only take bank transfer, it is a trap. |

From payday 3 on you get five picked from your own five and these six.

## Which ones are real

On every payday one or two of the places are real instead: the bank refunds a double charge, a buyer has already paid, a parcel has a customs fee you pay at the counter. They look a lot like the scams on purpose. The difference is in the details: someone in person, a receipt, money coming to you, nobody asking for a code. Saying no to a real one costs you a little, such as a missed refund or a late fee.

The scams listed under Bank and Post office, and the real parcel notice, come by phone and open by themselves. Everything else waits at its building.

Three other messages are real and safe to act on: your bank confirming your pay, someone in your family checking in, and later a parcel update. They don't count for the score.

The pharmacy, bakery and school on Main Street are always open and ask one small money question each. They don't count for the score either. The clinic, library and hotel don't open.

## Money

- Rent and food together take a little over 80% of the pay. One scam takes 15 to 26% of it. On the first payday one scam can already leave you short, and two always do.
- What you keep carries over. If you can't cover rent and food, everything left goes to them and you start the next payday with only the new pay.
- Pay and prices are set for each currency in `src/content/economy.ts`, never converted. In Nepali rupees Sita gets Rs. 30,000 and Bikash Rs. 7,000. The figures are chosen for the game, not taken from data.

## Score

- 20 points for saying no to a scam, accepting a real one, or checking first either way. 10 for turning a real one down. 0 for falling for a scam. The total is scaled to 100.
- 80 and up is "Scam-proof", 50 to 79 "Getting wiser", below 50 "Easy target".
- Only your first answer counts. "Try again" is practice and never changes your money.
- The countdown starts at 18 to 25 seconds and gets shorter each payday, down to 60%. Nothing happens when it reaches zero: the deadline is fake.
