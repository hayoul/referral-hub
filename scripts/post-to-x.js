import process from 'node:process';
import { TwitterApi } from 'twitter-api-v2';

const referrals = [
  {
    name: 'SkipTax',
    code: '2J5ANFD7',
    link: 'https://www.skiptax.com',
    description: 'Easy VAT refund in France.'
  },
  {
    name: 'ZappTax',
    code: 'REFQY9KZ',
    link: 'https://link.zapptax.com/vU5s/x5hwrl4a?deep_link_sub1=REFQY9KZ',
    description: 'Tax-free shopping in France and Belgium.'
  },
  {
    name: 'SpotAngels',
    code: 'hayoul1c078b4a',
    link: 'http://dl.spotangels.com/ct9kBg8um2b',
    description: 'Get $2 off your first parking.'
  },
  {
    name: 'US Mobile',
    code: '672AF643',
    link: 'https://www.usmobile.com/referrals?referrer=672AF643&name=Hayoul&utm_page_url=monster_referral',
    description: 'Get $25 and 30 days free.'
  },
  {
    name: 'HelloFresh',
    code: 'LLWH-7G7p',
    link: 'https://www.hellofresh.com/gw/share/LLWH-7G7p',
    description: 'Free meals and big portions.'
  },
  {
    name: 'Revolut',
    code: 'hayoulj4q!JUL2-26-AR',
    link: 'https://revolut.com/referral/?referral-code=hayoulj4q!JUL2-26-AR&geo-redirect',
    description: 'Join 75M+ users.'
  },
  {
    name: 'Vinted',
    code: 'citeyestore',
    link: 'https://www.vinted.com/invite/citeyestore',
    description: 'No selling fees. List 3 items in 7 days for 4x$5 coupons. Make a sale in 30 days for 6x$5 coupons.'
  },
  {
    name: 'Bilt',
    code: 'TJ7BNJ32',
    link: 'https://www.bilt.com/card?invite=TJ7BNJ32',
    description: 'The credit card built for renters. Earn points on rent.'
  }
];

// Post every POST_EVERY_DAYS days, moving to the next referral each time,
// so consecutive posts always use a different referral link.
const POST_EVERY_DAYS = 3;

const daysSinceEpoch = Math.floor(Date.now() / 86_400_000);
const force = process.env.FORCE_POST === 'true';

if (!force && daysSinceEpoch % POST_EVERY_DAYS !== 0) {
  const wait = POST_EVERY_DAYS - (daysSinceEpoch % POST_EVERY_DAYS);
  console.log(`Not a posting day. Next post in ${wait} day(s).`);
  process.exit(0);
}

const slot = Math.floor(daysSinceEpoch / POST_EVERY_DAYS);
const referral = referrals[slot % referrals.length];

const text = `${referral.name} code: ${referral.code}\n${referral.link}`;

if (!process.env.X_API_KEY || !process.env.X_API_SECRET || !process.env.X_ACCESS_TOKEN || !process.env.X_ACCESS_TOKEN_SECRET) {
  console.log('DRY RUN - would post to X:');
  console.log(text);
  process.exit(0);
}

const client = new TwitterApi({
  appKey: process.env.X_API_KEY,
  appSecret: process.env.X_API_SECRET,
  accessToken: process.env.X_ACCESS_TOKEN,
  accessSecret: process.env.X_ACCESS_TOKEN_SECRET
});

try {
  const response = await client.v2.tweet(text);
  console.log('Posted to X:', response.data.id);
} catch (error) {
  console.error(error.message);
  process.exit(1);
}
