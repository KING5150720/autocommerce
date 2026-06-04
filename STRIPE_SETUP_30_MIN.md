#  Stripe Setup - Get Paid in 30 Minutes

## ⚡ FASTEST WAY TO CONNECT PAYMENTS

**Time Required**: 30 minutes
**Cost**: FREE (2.9% + 30¢ per transaction)
**Payout**: Next business day (or instant for 1% fee)

---

##  STEP 1: Create Stripe Account (5 min)

### Go to Stripe
```
URL: https://stripe.com
Click: "Sign Up" (top right)
```

### Fill In Details
```
Email: Your business email
Password: Create strong password
Country: Your country
Business Type: Individual/Sole Proprietor (fastest)
```

### Business Information
```
Business Name: AutoCommerce Network (or your name)
Website: Your platform URL (or put "In development")
Description: "Online marketplace for electronics and consumer goods"
```

### Personal Information
```
Full Name: Your legal name
Date of Birth: Your DOB
SSN/EIN: Your tax ID (required for US)
Address: Your business address
```

**✅ Account Created!**

---

##  STEP 2: Get API Keys (3 min)

### Navigate to API Keys
```
1. Log into Stripe Dashboard
2. Click: Developers (left sidebar)
3. Click: API Keys
```

### Copy Keys
```
Publishable Key: pk_test_51ABC... (starts with pk_test_)
Secret Key: sk_test_51XYZ... (starts with sk_test_)

⚠️ NEVER share your Secret Key publicly!
```

### Add to Environment
```bash
# Create .env.local file in project root
# Add these lines:

STRIPE_SECRET_KEY=sk_test_YOUR_ACTUAL_KEY_HERE
STRIPE_PUBLISHABLE_KEY=pk_test_YOUR_ACTUAL_KEY_HERE
NEXT_PUBLIC_STRIPE_KEY=pk_test_YOUR_ACTUAL_KEY_HERE
```

**✅ Keys Configured!**

---

##  STEP 3: Activate Payments (10 min)

### Complete Account Setup
```
1. Dashboard → Settings → Business Settings
2. Fill in all required fields:
   - Business address
   - Phone number
   - Industry category
   - Product description
```

### Add Bank Account for Payouts
```
1. Dashboard → Settings → Payouts
2. Click: "Add Bank Account"
3. Enter:
   - Bank name
   - Account number
   - Routing number
   - Account holder name
4. Verify (Stripe makes 2 small deposits, takes 1-2 days)
```

**For Instant Verification**: Some banks support instant verification via Plaid

### Switch to Live Mode (When Ready)
```
1. Dashboard → Toggle "Test Mode" OFF (top right)
2. Get LIVE keys:
   - Publishable Key: pk_live_...
   - Secret Key: sk_live_...
3. Update .env.local with LIVE keys
4. Redeploy to production
```

**⚠️ IMPORTANT**: Start in TEST mode, switch to LIVE after testing

---

##  STEP 4: Test Payment (5 min)

### Use Test Card
```
In test mode, use these card numbers:

Success: 4242 4242 4242 4242
Decline: 4000 0000 0000 0002
Auth Required: 4000 0027 6000 3184

Expiry: Any future date (12/34)
CVV: Any 3 digits (123)
ZIP: Any 5 digits (12345)
```

### Test Flow
```
1. Go to your platform
2. Add product to cart
3. Go to checkout
4. Enter test card: 4242 4242 4242 4242
5. Complete payment
6. Check Stripe Dashboard → Payments
7. Should see successful payment!
```

**✅ Payments Working!**

---

##  STEP 5: Deploy to Production (7 min)

### Deploy to Vercel
```bash
# 1. Push code to GitHub
git add .
git commit -m "Add Stripe integration"
git push origin main

# 2. Go to Vercel
vercel.com → Import Project → Select GitHub repo

# 3. Add Environment Variables
Settings → Environment Variables → Add:
- STRIPE_SECRET_KEY (live key)
- STRIPE_PUBLISHABLE_KEY (live key)
- NEXT_PUBLIC_STRIPE_KEY (live key)
- DATABASE_URL (your production DB)

# 4. Deploy
Click: Deploy
Wait: 2-3 minutes
Done: Get production URL
```

### Test Live Payment
```
1. Go to production URL
2. Make small test purchase ($1)
3. Use REAL card (your own)
4. Check Stripe Dashboard
5. Verify payment appears
6. Request refund (to get money back)
```

**✅ PRODUCTION LIVE!**

---

## 💰 PAYOUT SCHEDULE

### Standard Payouts (FREE)
```
- Timing: Next business day
- Minimum: $0 (no minimum)
- Fee: FREE
- Example: Monday sales → Tuesday in bank
```

### Instant Payouts (1% Fee)
```
- Timing: Within 30 minutes
- Minimum: $10
- Fee: 1% of payout amount
- Example: $1,000 payout → $10 fee → $990 in bank instantly
```

### Payout Settings
```
Dashboard → Settings → Payouts

Schedule: Daily (recommended for cash flow)
Minimum: $10 (or $0 for daily)
Destination: Your linked bank account
```

---

## 📊 STRIPE FEES

### Standard Rates (US)
```
Online Cards: 2.9% + 30¢ per transaction
Example: $100 sale → $3.20 fee → $96.80 to you
```

### International Cards
```
+1% for international cards
+1% for currency conversion
```

### Volume Discounts (When You Scale)
```
$80K+/month → Contact Stripe for custom rates
Typically: 2.5% + 25¢ or better
```

---

## 🚨 IMPORTANT: Compliance

### Required for Activation
- ✅ Valid email
- ✅ Phone number
- ✅ Business address
- ✅ Bank account
- ✅ Tax ID (SSN or EIN for US)
- ✅ Government ID (sometimes required)

### Prohibited Items (Don't Sell)
- ❌ Illegal products
- ❌ Counterfeit goods
- ❌ Weapons (without special approval)
-  Regulated substances
- ❌ Adult content (restricted)

### Your Business (Marketplace)
```
✅ Electronics - Allowed
✅ Fashion - Allowed
✅ Home Goods - Allowed
✅ Beauty Products - Allowed
✅ Sports Equipment - Allowed
```

---

## 🔧 TROUBLESHOOTING

### "Account Not Activated"
```
Solution: Complete all business settings
Dashboard → Settings → Complete all fields
```

### "Payment Failed"
```
Solution: Check test mode vs live mode
Make sure you're using correct keys for mode
```

### "Payout Delayed"
```
Solution: New accounts have 7-day hold
After 7 days of successful payments, automatic
```

### "API Key Invalid"
```
Solution: Copy keys exactly (no spaces)
Restart development server after changing .env
```

---

## 📱 STRIPE MOBILE APP

### Download
```
iOS: App Store → "Stripe Dashboard"
Android: Play Store → "Stripe Dashboard"
```

### Features
- ✅ Real-time payment notifications
- ✅ View daily revenue
- ✅ Issue refunds
- ✅ Contact support
- ✅ Payout status

**Get instant notification when you make first sale!**

---

##  NEXT STEPS AFTER STRIPE

### 1. Test Complete Flow (30 min)
```
- Create test product
- Add to cart
- Checkout with test card
- Verify in Stripe Dashboard
- Issue refund
```

### 2. Add Real Products (2 hours)
```
- List 50+ products
- Set prices
- Enable checkout
- Test each category
```

### 3. Recruit Vendors (4 hours)
```
- Message 50 potential vendors
- Get 5-10 committed
- Collect product info
- List their products
```

### 4. Launch & Promote (Ongoing)
```
- Post in Facebook groups
- Share on social media
- Run ads (if budget)
- Track conversions
```

### 5. First Payout (Day 3-5)
```
- Accumulate sales
- Request payout in Stripe
- Money in bank (1-2 days)
- PAY YOUR BILLS! 
```

---

## 💡 PRO TIPS

### Maximize Approval Chances
```
✅ Use real business information
✅ Have professional-looking website
✅ Clear product descriptions
✅ Contact information visible
✅ Terms of service & privacy policy
```

### Avoid Holds/Delays
```
✅ Ship products promptly
✅ Provide tracking numbers
✅ Respond to disputes quickly
✅ Keep refund rate under 1%
✅ Don't suddenly spike in volume
```

### Optimize for Conversions
```
✅ Show trust badges (SSL, secure checkout)
✅ Multiple payment options (cards, Apple Pay, Google Pay)
✅ Clear return policy
✅ Customer support contact
✅ Fast checkout (minimal steps)
```

---

## 🎉 YOU'RE READY!

### Checklist:
- [ ] Stripe account created
- [ ] API keys in .env.local
- [ ] Test payment successful
- [ ] Bank account linked
- [ ] Deployed to production
- [ ] Live payment tested
- [ ] Mobile app installed

### Time to First Dollar: 30 minutes (setup) + 1-3 days (first sale)

### Time to First Payout: 3-5 days (depending on sales velocity)

---

**GO DO THIS NOW. EVERY MINUTE DELAY IS MONEY LOST.**

**Stripe Dashboard**: https://dashboard.stripe.com
**Stripe Support**: https://stripe.com/support (24/7 chat)

**Come back and report when you've made your first sale!** 💰
