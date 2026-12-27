If your website is down, first open it on mobile data with Wi-Fi switched off. If it loads there, the problem is your own internet connection. If it doesn't, read the error message, because it usually tells you whether to call your domain company, your hosting company or your developer.

Don't start changing settings yet. Take a screenshot of the error and note the time. Support teams will ask for both.

## What does the error message mean?

The words on the screen point to the part that broke. Match yours to this table before you call anyone.

| What you see | Likely cause | Who to contact |
| --- | --- | --- |
| "Server not found" or `DNS_PROBE_FINISHED_NXDOMAIN` | Domain expired, or its nameservers are wrong | Domain company |
| A page of ads, or "this domain is for sale" | Domain expired | Domain company, today |
| "Account suspended" | Unpaid hosting bill, or the host found a problem | Hosting company |
| 500, 502, 503 or 504 | Server or code fault | Hosting company, then developer |
| "Your connection is not private" | SSL certificate expired | Hosting company |
| Red warning page, or strange pages in another language | The site may be hacked | Developer and hosting company |

## If the domain has expired

Renew it the same day. Rules and fees for a late .com renewal differ between companies, so call the one you bought it from.

If you miss that window, a .com enters a 30-day redemption period, when you can still get it back through the same company, often for a higher fee. After that it is held for five more days and then [anyone can register it](https://www.icann.org/resources/pages/domain-name-renewal-expiration-faqs-2018-12-07-en).

Registrars have to send reminders about a month and a week before the date. If you never saw them, they probably went to an old email address or to the person who built the site. Fix that contact email as soon as the domain is back.

### Is a .com.np domain different?

Yes. The registry says [.com.np domains do not expire](https://register.com.np/domain-reverification), so there is no yearly renewal. It does ask owners to verify their details from time to time. If your .com.np site has stopped, log in at register.com.np and look for a "Reverification State" on the domain, then check that the nameservers match your hosting. Amar Tech's [.com.np domain guide](https://amartech.rijanbhattarai.com.np/guides/com-np-domain-registration) explains the rules.

## If the hosting is the problem

Log in to your hosting account and look for an unpaid bill first. It is the quickest thing to rule out.

If the bill is paid, open a support ticket with your domain name, the screenshot and the time it started. Ask two questions: is the server running, and is my account suspended? Then ask your developer what changed recently. A site that broke an hour after an update was probably broken by the update, and restoring yesterday's backup is faster than hunting for the fault.

## If the website is hacked

Change the hosting, admin and email passwords from a computer you trust. Tell your hosting company, and don't delete anything until you have a copy, because the files can show how the attacker got in.

Then open the [Security issues report](https://support.google.com/webmasters/answer/9044101) in Google Search Console. It lists what Google found. Restore a clean backup or remove the bad files, fix every issue on every page, and only then select "Request Review". Google says a review can take from a few days to a few weeks. Sending the request before the site is clean can make the next one slower.

## Will I lose my Google ranking?

A short outage is unlikely to do lasting harm. Google slows its crawling when a server returns errors and keeps pages it already knows for a while, but [it eventually drops them](https://developers.google.com/search/docs/crawling-indexing/http-network-errors) if the errors continue.

For planned work of a day or two, ask your developer to return a 503 status with a short message. That tells Google the closure is temporary. Don't put a "noindex" tag on the site or block it.

## How to stop it happening again

Most of this takes one afternoon:

- Keep the domain and hosting in your own name, with an email address you read.
- Turn on auto-renew, and add the renewal date to your phone a month early.
- Ask who makes backups, and ask them to restore one as a test.
- Set up a free uptime monitor that emails you when the site stops.
- Store every login in one safe place. My [website handover checklist](/blog/website-handover-checklist) lists what you should have.

## Frequently asked questions

### How do I know if my website is down for everyone?

Open it on a phone with Wi-Fi off, then ask someone in another place to try. If it fails on both networks, it is down for everyone. If only your office can't open it, restart the router or call your internet provider.

### Why does my website say account suspended?

The hosting company has switched the account off. An unpaid bill is one reason, and a hacked site or too much server use are others. Only the hosting company can tell you which, so contact them first.

### Can I get my expired domain back?

Usually, if you act quickly. A .com can be recovered through your registrar during the 30-day redemption period. After that and a further five days, anyone can register it.

### How long does it take to fix a website that is down?

It depends on the cause. A paid bill or a restored backup can bring a site back the same day. DNS changes can take longer to reach everyone, and a hacked site needs proper cleaning first.

If you can't work out which part has failed, [send me the address and a screenshot](/contact) and I'll tell you who needs to fix it.
