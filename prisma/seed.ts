import { PrismaClient, Role, PostingType, Channel, PostStatus, CreatorTier, ConnStatus, PayType } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding database…");

  // ─── Users ────────────────────────────────────────────────────────────────

  const creatorUsers = await Promise.all([
    prisma.user.upsert({
      where: { email: "maya.chen@example.com" },
      update: {},
      create: { email: "maya.chen@example.com", name: "Maya Chen", role: Role.CREATOR, avatarUrl: "https://i.pravatar.cc/150?u=maya" },
    }),
    prisma.user.upsert({
      where: { email: "jake.morales@example.com" },
      update: {},
      create: { email: "jake.morales@example.com", name: "Jake Morales", role: Role.CREATOR, avatarUrl: "https://i.pravatar.cc/150?u=jake" },
    }),
    prisma.user.upsert({
      where: { email: "priya.sharma@example.com" },
      update: {},
      create: { email: "priya.sharma@example.com", name: "Priya Sharma", role: Role.CREATOR, avatarUrl: "https://i.pravatar.cc/150?u=priya" },
    }),
    prisma.user.upsert({
      where: { email: "luca.ferrari@example.com" },
      update: {},
      create: { email: "luca.ferrari@example.com", name: "Luca Ferrari", role: Role.CREATOR, avatarUrl: "https://i.pravatar.cc/150?u=luca" },
    }),
    prisma.user.upsert({
      where: { email: "amara.osei@example.com" },
      update: {},
      create: { email: "amara.osei@example.com", name: "Amara Osei", role: Role.CREATOR, avatarUrl: "https://i.pravatar.cc/150?u=amara" },
    }),
    prisma.user.upsert({
      where: { email: "ryan.park@example.com" },
      update: {},
      create: { email: "ryan.park@example.com", name: "Ryan Park", role: Role.CREATOR, avatarUrl: "https://i.pravatar.cc/150?u=ryan" },
    }),
    prisma.user.upsert({
      where: { email: "sofia.novak@example.com" },
      update: {},
      create: { email: "sofia.novak@example.com", name: "Sofia Novak", role: Role.CREATOR, avatarUrl: "https://i.pravatar.cc/150?u=sofia" },
    }),
    prisma.user.upsert({
      where: { email: "dante.washington@example.com" },
      update: {},
      create: { email: "dante.washington@example.com", name: "Dante Washington", role: Role.CREATOR, avatarUrl: "https://i.pravatar.cc/150?u=dante" },
    }),
  ]);

  const brandUsers = await Promise.all([
    prisma.user.upsert({
      where: { email: "partnerships@clearwave.io" },
      update: {},
      create: { email: "partnerships@clearwave.io", name: "Clearwave SaaS", role: Role.BRAND, avatarUrl: "https://i.pravatar.cc/150?u=clearwave" },
    }),
    prisma.user.upsert({
      where: { email: "collab@vitaroot.co" },
      update: {},
      create: { email: "collab@vitaroot.co", name: "Vitaroot Health", role: Role.BRAND, avatarUrl: "https://i.pravatar.cc/150?u=vitaroot" },
    }),
    prisma.user.upsert({
      where: { email: "media@novalinx.com" },
      update: {},
      create: { email: "media@novalinx.com", name: "Novalinx Electronics", role: Role.BRAND, avatarUrl: "https://i.pravatar.cc/150?u=novalinx" },
    }),
    prisma.user.upsert({
      where: { email: "growth@pebblefinance.app" },
      update: {},
      create: { email: "growth@pebblefinance.app", name: "Pebble Finance", role: Role.BRAND, avatarUrl: "https://i.pravatar.cc/150?u=pebble" },
    }),
  ]);

  // ─── Creator Profiles ─────────────────────────────────────────────────────

  const creatorProfiles = await Promise.all([
    prisma.creatorProfile.upsert({
      where: { userId: creatorUsers[0].id },
      update: {},
      create: {
        userId: creatorUsers[0].id,
        handle: "@mayachenfit",
        bio: "Fitness & wellness creator helping 50k+ followers build sustainable habits.",
        niche: ["fitness", "wellness", "nutrition"],
        tier: CreatorTier.MICRO,
        channels: ["INFLUENCER"],
        followerCount: 52000,
        engagementRate: 0.048,
        audienceGeo: ["US", "CA", "AU"],
        avgViews: 18000,
        rateCardCents: 75000,
        portfolioUrls: ["https://instagram.com/mayachenfit", "https://tiktok.com/@mayachenfit"],
      },
    }),
    prisma.creatorProfile.upsert({
      where: { userId: creatorUsers[1].id },
      update: {},
      create: {
        userId: creatorUsers[1].id,
        handle: "@jakemoralestech",
        bio: "Tech reviews & productivity hacks. 8k subscribers and growing fast.",
        niche: ["technology", "productivity", "software"],
        tier: CreatorTier.NANO,
        channels: ["INFLUENCER", "PODCAST"],
        followerCount: 8200,
        engagementRate: 0.071,
        audienceGeo: ["US", "GB", "IN"],
        avgViews: 4500,
        rateCardCents: 20000,
        portfolioUrls: ["https://youtube.com/@jakemoralestech"],
      },
    }),
    prisma.creatorProfile.upsert({
      where: { userId: creatorUsers[2].id },
      update: {},
      create: {
        userId: creatorUsers[2].id,
        handle: "@priyabeautyjourney",
        bio: "South Asian beauty & skincare for real skin. Authentic reviews only.",
        niche: ["beauty", "skincare", "lifestyle"],
        tier: CreatorTier.MICRO,
        channels: ["INFLUENCER"],
        followerCount: 41000,
        engagementRate: 0.062,
        audienceGeo: ["US", "IN", "GB"],
        avgViews: 22000,
        rateCardCents: 60000,
        portfolioUrls: ["https://instagram.com/priyabeautyjourney", "https://tiktok.com/@priyabeauty"],
      },
    }),
    prisma.creatorProfile.upsert({
      where: { userId: creatorUsers[3].id },
      update: {},
      create: {
        userId: creatorUsers[3].id,
        handle: "@lucaferrarifinds",
        bio: "Gadgets, audio gear, and home office setups. Rising creator with 90k subscribers.",
        niche: ["technology", "gadgets", "home-office"],
        tier: CreatorTier.RISING,
        channels: ["INFLUENCER", "NEWSLETTER"],
        followerCount: 91000,
        engagementRate: 0.039,
        audienceGeo: ["IT", "DE", "US"],
        avgViews: 45000,
        rateCardCents: 150000,
        portfolioUrls: ["https://youtube.com/@lucaferrarifinds", "https://lucafinds.substack.com"],
      },
    }),
    prisma.creatorProfile.upsert({
      where: { userId: creatorUsers[4].id },
      update: {},
      create: {
        userId: creatorUsers[4].id,
        handle: "@amaraosei_money",
        bio: "Personal finance made simple for millennials & Gen Z. 12k followers.",
        niche: ["personal-finance", "investing", "budgeting"],
        tier: CreatorTier.NANO,
        channels: ["INFLUENCER", "NEWSLETTER"],
        followerCount: 12400,
        engagementRate: 0.083,
        audienceGeo: ["US", "GH", "NG"],
        avgViews: 7000,
        rateCardCents: 30000,
        portfolioUrls: ["https://twitter.com/amaraosei_money"],
      },
    }),
    prisma.creatorProfile.upsert({
      where: { userId: creatorUsers[5].id },
      update: {},
      create: {
        userId: creatorUsers[5].id,
        handle: "@ryanparkpodcast",
        bio: "Host of 'Founders Forward' podcast — 180k downloads/month, top 1% on Spotify.",
        niche: ["entrepreneurship", "startups", "business"],
        tier: CreatorTier.RISING,
        channels: ["PODCAST"],
        followerCount: 180000,
        engagementRate: 0.031,
        audienceGeo: ["US", "KR", "SG"],
        avgViews: 60000,
        rateCardCents: 250000,
        portfolioUrls: ["https://foundersforward.fm"],
      },
    }),
    prisma.creatorProfile.upsert({
      where: { userId: creatorUsers[6].id },
      update: {},
      create: {
        userId: creatorUsers[6].id,
        handle: "@sofiaeatclean",
        bio: "Plant-based recipes and mindful eating. 6k followers, hyper-engaged community.",
        niche: ["food", "plant-based", "wellness"],
        tier: CreatorTier.NANO,
        channels: ["INFLUENCER"],
        followerCount: 6100,
        engagementRate: 0.091,
        audienceGeo: ["CZ", "DE", "US"],
        avgViews: 3200,
        rateCardCents: 15000,
        portfolioUrls: ["https://instagram.com/sofiaeatclean"],
      },
    }),
    prisma.creatorProfile.upsert({
      where: { userId: creatorUsers[7].id },
      update: {},
      create: {
        userId: creatorUsers[7].id,
        handle: "@dantewrites",
        bio: "Fintech & crypto newsletter. 22k subscribers, 48% open rate.",
        niche: ["fintech", "crypto", "web3"],
        tier: CreatorTier.MICRO,
        channels: ["NEWSLETTER"],
        followerCount: 22000,
        engagementRate: 0.055,
        audienceGeo: ["US", "GB", "SG"],
        avgViews: 10500,
        rateCardCents: 90000,
        portfolioUrls: ["https://dantewrites.beehiiv.com"],
      },
    }),
  ]);

  // ─── Brand Profiles ───────────────────────────────────────────────────────

  const brandProfiles = await Promise.all([
    prisma.brandProfile.upsert({
      where: { userId: brandUsers[0].id },
      update: {},
      create: {
        userId: brandUsers[0].id,
        companyName: "Clearwave",
        website: "https://clearwave.io",
        industry: "SaaS",
        description: "AI-powered project management for remote teams. Trusted by 5,000+ companies.",
        targetAudience: ["remote-workers", "entrepreneurs", "SMBs", "productivity-enthusiasts"],
        preferredChannels: ["INFLUENCER", "PODCAST", "NEWSLETTER"],
        budgetMinCents: 50000,
        budgetMaxCents: 500000,
        logoUrl: "https://clearwave.io/logo.png",
      },
    }),
    prisma.brandProfile.upsert({
      where: { userId: brandUsers[1].id },
      update: {},
      create: {
        userId: brandUsers[1].id,
        companyName: "Vitaroot",
        website: "https://vitaroot.co",
        industry: "Health & Wellness",
        description: "Organic supplements and superfoods rooted in Ayurvedic tradition.",
        targetAudience: ["health-conscious", "fitness", "wellness", "plant-based"],
        preferredChannels: ["INFLUENCER"],
        budgetMinCents: 30000,
        budgetMaxCents: 300000,
        logoUrl: "https://vitaroot.co/logo.png",
      },
    }),
    prisma.brandProfile.upsert({
      where: { userId: brandUsers[2].id },
      update: {},
      create: {
        userId: brandUsers[2].id,
        companyName: "Novalinx",
        website: "https://novalinx.com",
        industry: "Consumer Electronics",
        description: "Premium wireless audio and smart home devices built for creators.",
        targetAudience: ["tech-enthusiasts", "audiophiles", "creators", "gamers"],
        preferredChannels: ["INFLUENCER", "BILLBOARD"],
        budgetMinCents: 100000,
        budgetMaxCents: 1000000,
        logoUrl: "https://novalinx.com/logo.png",
      },
    }),
    prisma.brandProfile.upsert({
      where: { userId: brandUsers[3].id },
      update: {},
      create: {
        userId: brandUsers[3].id,
        companyName: "Pebble Finance",
        website: "https://pebblefinance.app",
        industry: "Fintech",
        description: "Automated micro-investing app helping everyday people build wealth.",
        targetAudience: ["millennials", "gen-z", "first-time-investors", "personal-finance"],
        preferredChannels: ["INFLUENCER", "NEWSLETTER", "PODCAST"],
        budgetMinCents: 40000,
        budgetMaxCents: 400000,
        logoUrl: "https://pebblefinance.app/logo.png",
      },
    }),
  ]);

  // ─── Postings ─────────────────────────────────────────────────────────────

  const now = new Date();
  const inDays = (d: number) => new Date(now.getTime() + d * 86400000);

  // 12 Flash postings
  const flashPostings = await Promise.all([
    // 6 influencer flash
    prisma.posting.create({ data: { userId: brandUsers[0].id, title: "Clearwave App Story Mention", description: "15-second Instagram story featuring Clearwave's dashboard with swipe-up link.", type: PostingType.FLASH, channel: Channel.INFLUENCER, status: PostStatus.ACTIVE, budgetCents: 25000, requirements: ["10k+ followers", "tech or business niche", "US audience"], targetNiches: ["productivity", "technology", "business"], deliverables: ["1 Instagram Story", "swipe-up link", "screenshot of insights"], expiresAt: inDays(7) } }),
    prisma.posting.create({ data: { userId: brandUsers[1].id, title: "Vitaroot Morning Routine Reel", description: "60-second Reel showing Vitaroot supplements in a morning routine.", type: PostingType.FLASH, channel: Channel.INFLUENCER, status: PostStatus.ACTIVE, budgetCents: 40000, requirements: ["5k+ followers", "wellness or fitness niche"], targetNiches: ["wellness", "fitness", "nutrition", "food"], deliverables: ["1 Instagram Reel", "product tag", "promo code in caption"], expiresAt: inDays(5) } }),
    prisma.posting.create({ data: { userId: brandUsers[2].id, title: "Novalinx Earbuds Unboxing Short", description: "YouTube Short or TikTok unboxing of our new Novalinx AirX Pro earbuds.", type: PostingType.FLASH, channel: Channel.INFLUENCER, status: PostStatus.ACTIVE, budgetCents: 60000, requirements: ["20k+ followers", "tech gadget niche"], targetNiches: ["technology", "gadgets", "audio"], deliverables: ["1 TikTok or YouTube Short", "honest review segment"], expiresAt: inDays(10) } }),
    prisma.posting.create({ data: { userId: brandUsers[3].id, title: "Pebble Finance Quick Explainer Post", description: "Feed post explaining how Pebble auto-invests spare change.", type: PostingType.FLASH, channel: Channel.INFLUENCER, status: PostStatus.ACTIVE, budgetCents: 30000, requirements: ["5k+ followers", "finance or lifestyle niche", "18–35 audience"], targetNiches: ["personal-finance", "investing", "lifestyle"], deliverables: ["1 carousel or static post", "referral link in bio"], expiresAt: inDays(6) } }),
    prisma.posting.create({ data: { userId: brandUsers[0].id, title: "Clearwave TikTok Productivity Hack", description: "Show how Clearwave solves 'meeting overload' — casual, relatable, fast.", type: PostingType.FLASH, channel: Channel.INFLUENCER, status: PostStatus.ACTIVE, budgetCents: 35000, requirements: ["8k+ TikTok followers", "productivity or work niche"], targetNiches: ["productivity", "startups", "remote-work"], deliverables: ["1 TikTok (30–60 sec)", "caption with link"], expiresAt: inDays(4) } }),
    prisma.posting.create({ data: { userId: brandUsers[1].id, title: "Vitaroot Plant-Based Smoothie Post", description: "Recipe post featuring Vitaroot protein powder in a smoothie bowl.", type: PostingType.FLASH, channel: Channel.INFLUENCER, status: PostStatus.ACTIVE, budgetCents: 20000, requirements: ["3k+ followers", "food or wellness niche"], targetNiches: ["food", "plant-based", "wellness", "fitness"], deliverables: ["1 feed photo post", "recipe caption with product tag"], expiresAt: inDays(8) } }),
    // 2 billboard flash
    prisma.posting.create({ data: { userId: brandUsers[2].id, title: "Novalinx NYC Times Square Digital Billboard", description: "Static 10-second ad slot on Times Square digital board — need creator cameo photo approved.", type: PostingType.FLASH, channel: Channel.BILLBOARD, status: PostStatus.ACTIVE, budgetCents: 500000, requirements: ["recognizable face", "tech or lifestyle brand fit"], targetNiches: ["technology", "lifestyle"], deliverables: ["approved hi-res photo", "signed release form"], expiresAt: inDays(14) } }),
    prisma.posting.create({ data: { userId: brandUsers[3].id, title: "Pebble Finance Chicago Transit Ad", description: "CTA train card ad featuring user testimonial — need real customer story.", type: PostingType.FLASH, channel: Channel.BILLBOARD, status: PostStatus.ACTIVE, budgetCents: 200000, requirements: ["verified Pebble user", "compelling savings story", "Chicago area preferred"], targetNiches: ["personal-finance", "investing"], deliverables: ["written testimonial", "headshot photo"], expiresAt: inDays(21) } }),
    // 2 podcast flash
    prisma.posting.create({ data: { userId: brandUsers[0].id, title: "Clearwave Mid-Roll Podcast Ad", description: "60-second conversational mid-roll ad read on entrepreneurship or productivity podcast.", type: PostingType.FLASH, channel: Channel.PODCAST, status: PostStatus.ACTIVE, budgetCents: 80000, requirements: ["5k+ monthly downloads", "entrepreneurship/productivity niche", "English language"], targetNiches: ["entrepreneurship", "productivity", "business", "startups"], deliverables: ["60-sec ad read", "show notes link", "episode analytics"], expiresAt: inDays(12) } }),
    prisma.posting.create({ data: { userId: brandUsers[3].id, title: "Pebble Finance Pre-Roll Podcast Spot", description: "30-second pre-roll on personal finance or millennial lifestyle podcast.", type: PostingType.FLASH, channel: Channel.PODCAST, status: PostStatus.ACTIVE, budgetCents: 50000, requirements: ["3k+ monthly downloads", "finance or lifestyle audience", "18–40 demographics"], targetNiches: ["personal-finance", "lifestyle", "millennials"], deliverables: ["30-sec ad read", "unique promo code", "listener click report"], expiresAt: inDays(9) } }),
    // 2 newsletter flash
    prisma.posting.create({ data: { userId: brandUsers[0].id, title: "Clearwave Newsletter Sponsored Slot", description: "Single sponsored mention in a productivity or business newsletter.", type: PostingType.FLASH, channel: Channel.NEWSLETTER, status: PostStatus.ACTIVE, budgetCents: 45000, requirements: ["2k+ subscribers", "20%+ open rate", "productivity or B2B niche"], targetNiches: ["productivity", "business", "SaaS"], deliverables: ["150-word blurb with CTA link", "open/click report"], expiresAt: inDays(7) } }),
    prisma.posting.create({ data: { userId: brandUsers[3].id, title: "Pebble Finance Fintech Newsletter Feature", description: "Dedicated feature section in fintech or personal finance newsletter.", type: PostingType.FLASH, channel: Channel.NEWSLETTER, status: PostStatus.ACTIVE, budgetCents: 70000, requirements: ["5k+ subscribers", "30%+ open rate", "finance niche"], targetNiches: ["fintech", "personal-finance", "crypto", "investing"], deliverables: ["300-word feature", "banner graphic slot", "click analytics"], expiresAt: inDays(10) } }),
  ]);

  // 6 Campaign postings
  const campaignPostings = await Promise.all([
    prisma.posting.create({ data: { userId: brandUsers[0].id, title: "Clearwave Q3 Creator Program", description: "3-month ambassador program for SaaS/productivity creators. Monthly deliverables, affiliate commission, early feature access.", type: PostingType.CAMPAIGN, channel: Channel.INFLUENCER, status: PostStatus.ACTIVE, budgetCents: 300000, requirements: ["15k+ followers", "tech or productivity niche", "90-day availability"], targetNiches: ["productivity", "technology", "business", "startups"], deliverables: ["4 posts/month", "1 Story/week", "monthly performance report"], deadline: inDays(90) } }),
    prisma.posting.create({ data: { userId: brandUsers[1].id, title: "Vitaroot Summer Wellness Campaign", description: "6-week summer wellness campaign across Instagram and TikTok for our new immunity line.", type: PostingType.CAMPAIGN, channel: Channel.INFLUENCER, status: PostStatus.ACTIVE, budgetCents: 200000, requirements: ["10k+ followers", "wellness/fitness niche", "authentic product user"], targetNiches: ["wellness", "fitness", "nutrition", "plant-based"], deliverables: ["2 Reels", "4 Stories", "1 unboxing video", "product reviews"], deadline: inDays(45) } }),
    prisma.posting.create({ data: { userId: brandUsers[2].id, title: "Novalinx Launch Campaign — AirX Pro", description: "Major product launch campaign for our flagship earbuds. Seeking 5–8 creators across tech, gaming, music niches.", type: PostingType.CAMPAIGN, channel: Channel.INFLUENCER, status: PostStatus.ACTIVE, budgetCents: 800000, requirements: ["30k+ followers", "tech/gaming/music niche", "video production capability"], targetNiches: ["technology", "gaming", "music", "gadgets"], deliverables: ["1 launch video (5+ min)", "2 Shorts", "3 social posts", "affiliate link setup"], deadline: inDays(30) } }),
    prisma.posting.create({ data: { userId: brandUsers[3].id, title: "Pebble Finance New Year Campaign", description: "January financial wellness campaign. Help our audience start the year right with smart money habits.", type: PostingType.CAMPAIGN, channel: Channel.INFLUENCER, status: PostStatus.DRAFT, budgetCents: 250000, requirements: ["8k+ followers", "finance/lifestyle niche", "authentic savings story preferred"], targetNiches: ["personal-finance", "lifestyle", "millennials", "gen-z"], deliverables: ["2 feed posts", "1 Reel or TikTok", "1 story series", "referral tracking"], deadline: inDays(60) } }),
    prisma.posting.create({ data: { userId: brandUsers[0].id, title: "Clearwave Podcast Network Partnership", description: "Ongoing 6-month podcast sponsorship series targeting founders and remote teams.", type: PostingType.CAMPAIGN, channel: Channel.PODCAST, status: PostStatus.ACTIVE, budgetCents: 600000, requirements: ["10k+ monthly downloads", "entrepreneurship or B2B niche", "bi-weekly episodes"], targetNiches: ["entrepreneurship", "startups", "productivity", "remote-work"], deliverables: ["1 ad read per episode", "show notes link", "quarterly analytics review"], deadline: inDays(180) } }),
    prisma.posting.create({ data: { userId: brandUsers[1].id, title: "Vitaroot Newsletter Wellness Series", description: "4-week educational newsletter series co-created with Vitaroot nutritionists.", type: PostingType.CAMPAIGN, channel: Channel.NEWSLETTER, status: PostStatus.ACTIVE, budgetCents: 120000, requirements: ["3k+ subscribers", "25%+ open rate", "health/wellness audience"], targetNiches: ["wellness", "nutrition", "food", "lifestyle"], deliverables: ["4 newsletter editions", "product spotlight section", "open/click analytics"], deadline: inDays(28) } }),
  ]);

  // 6 UGC Brief postings
  const ugcPostings = await Promise.all([
    prisma.posting.create({ data: { userId: brandUsers[0].id, title: "Clearwave Dashboard Walkthrough UGC", description: "We need authentic screen-recorded walkthroughs of Clearwave for our website and ads. No follower count required.", type: PostingType.UGC_BRIEF, channel: Channel.INFLUENCER, status: PostStatus.ACTIVE, budgetCents: 15000, requirements: ["genuine Clearwave user or willing to trial", "screen recording capability", "clear audio"], targetNiches: ["technology", "productivity", "SaaS"], deliverables: ["90-sec screen-recorded walkthrough", "raw + edited versions", "full rights transfer"] } }),
    prisma.posting.create({ data: { userId: brandUsers[1].id, title: "Vitaroot Supplement Unboxing UGC", description: "Authentic unboxing and first-impression videos for paid social ads. We want real reactions.", type: PostingType.UGC_BRIEF, channel: Channel.INFLUENCER, status: PostStatus.ACTIVE, budgetCents: 12000, requirements: ["smartphone with good camera", "natural lighting setup", "genuine enthusiasm for wellness"], targetNiches: ["wellness", "health", "beauty", "lifestyle"], deliverables: ["60-sec unboxing video", "3 static product photos", "full usage rights"] } }),
    prisma.posting.create({ data: { userId: brandUsers[2].id, title: "Novalinx Lifestyle Product Photos", description: "Need 10 lifestyle photos of AirX Pro earbuds in everyday settings (coffee shop, gym, desk, commute).", type: PostingType.UGC_BRIEF, channel: Channel.INFLUENCER, status: PostStatus.ACTIVE, budgetCents: 20000, requirements: ["DSLR or iPhone 14+ quality", "natural lighting preferred", "diverse settings"], targetNiches: ["technology", "lifestyle", "photography"], deliverables: ["10 hi-res photos", "3 edited hero shots", "RAW files", "full rights transfer"] } }),
    prisma.posting.create({ data: { userId: brandUsers[3].id, title: "Pebble Finance Success Story Video", description: "Real Pebble users sharing how the app helped them save. Authentic testimonials for ads.", type: PostingType.UGC_BRIEF, channel: Channel.INFLUENCER, status: PostStatus.ACTIVE, budgetCents: 18000, requirements: ["verified Pebble Finance user", "genuine savings milestone", "comfortable on camera"], targetNiches: ["personal-finance", "lifestyle", "investing"], deliverables: ["90-sec testimonial video", "headshot photo", "written quote", "full rights transfer"] } }),
    prisma.posting.create({ data: { userId: brandUsers[1].id, title: "Vitaroot Recipe Content UGC", description: "30 recipe photos/videos using Vitaroot protein powder for our recipe blog and social channels.", type: PostingType.UGC_BRIEF, channel: Channel.INFLUENCER, status: PostStatus.ACTIVE, budgetCents: 25000, requirements: ["cooking or food photography skills", "recipe development experience", "good taste testing judgment"], targetNiches: ["food", "cooking", "plant-based", "wellness"], deliverables: ["5 recipe videos (60-sec each)", "25 recipe photos", "written recipes", "full rights"] } }),
    prisma.posting.create({ data: { userId: brandUsers[2].id, title: "Novalinx Gaming Setup UGC", description: "Gaming desk/setup showcase photos and videos featuring Novalinx headset. Target gaming community ads.", type: PostingType.UGC_BRIEF, channel: Channel.INFLUENCER, status: PostStatus.ACTIVE, budgetCents: 16000, requirements: ["gaming setup owner", "HD video/photo capable", "gaming niche knowledge"], targetNiches: ["gaming", "technology", "gadgets"], deliverables: ["1 setup tour video (2 min)", "5 setup photos", "product close-ups", "full rights"] } }),
  ]);

  // ─── Match Scores ─────────────────────────────────────────────────────────

  const matchFactors = {
    high: ["niche_alignment", "audience_demographics", "engagement_quality", "channel_fit", "budget_compatibility"],
    medium: ["niche_alignment", "audience_demographics", "budget_compatibility"],
    low: ["channel_fit", "budget_compatibility"],
  };

  const matchMatrix = [
    // Maya (fitness/wellness MICRO) × brands
    { ci: 0, bi: 0, score: 0.42, factors: matchFactors.low },      // vs Clearwave — weak fit
    { ci: 0, bi: 1, score: 0.91, factors: matchFactors.high },     // vs Vitaroot — strong fit
    { ci: 0, bi: 2, score: 0.38, factors: matchFactors.low },      // vs Novalinx — weak
    { ci: 0, bi: 3, score: 0.55, factors: matchFactors.medium },   // vs Pebble — moderate
    // Jake (tech/productivity NANO) × brands
    { ci: 1, bi: 0, score: 0.88, factors: matchFactors.high },     // vs Clearwave — strong
    { ci: 1, bi: 1, score: 0.31, factors: matchFactors.low },      // vs Vitaroot — weak
    { ci: 1, bi: 2, score: 0.79, factors: matchFactors.high },     // vs Novalinx — strong
    { ci: 1, bi: 3, score: 0.61, factors: matchFactors.medium },   // vs Pebble — moderate
    // Priya (beauty/skincare MICRO) × brands
    { ci: 2, bi: 0, score: 0.33, factors: matchFactors.low },      // vs Clearwave — weak
    { ci: 2, bi: 1, score: 0.84, factors: matchFactors.high },     // vs Vitaroot — strong
    { ci: 2, bi: 2, score: 0.52, factors: matchFactors.medium },   // vs Novalinx — moderate
    { ci: 2, bi: 3, score: 0.46, factors: matchFactors.medium },   // vs Pebble — moderate
    // Luca (tech/gadgets RISING) × brands
    { ci: 3, bi: 0, score: 0.76, factors: matchFactors.high },     // vs Clearwave — strong
    { ci: 3, bi: 1, score: 0.29, factors: matchFactors.low },      // vs Vitaroot — weak
    { ci: 3, bi: 2, score: 0.95, factors: matchFactors.high },     // vs Novalinx — very strong
    { ci: 3, bi: 3, score: 0.58, factors: matchFactors.medium },   // vs Pebble — moderate
    // Amara (finance NANO) × brands
    { ci: 4, bi: 0, score: 0.67, factors: matchFactors.medium },   // vs Clearwave — moderate
    { ci: 4, bi: 1, score: 0.37, factors: matchFactors.low },      // vs Vitaroot — weak
    { ci: 4, bi: 2, score: 0.28, factors: matchFactors.low },      // vs Novalinx — weak
    { ci: 4, bi: 3, score: 0.93, factors: matchFactors.high },     // vs Pebble — very strong
    // Ryan (entrepreneurship RISING podcast) × brands
    { ci: 5, bi: 0, score: 0.89, factors: matchFactors.high },     // vs Clearwave — very strong
    { ci: 5, bi: 1, score: 0.41, factors: matchFactors.low },      // vs Vitaroot — weak
    { ci: 5, bi: 2, score: 0.54, factors: matchFactors.medium },   // vs Novalinx — moderate
    { ci: 5, bi: 3, score: 0.77, factors: matchFactors.high },     // vs Pebble — strong
    // Sofia (food/plant-based NANO) × brands
    { ci: 6, bi: 0, score: 0.25, factors: matchFactors.low },      // vs Clearwave — weak
    { ci: 6, bi: 1, score: 0.87, factors: matchFactors.high },     // vs Vitaroot — strong
    { ci: 6, bi: 2, score: 0.21, factors: matchFactors.low },      // vs Novalinx — very weak
    { ci: 6, bi: 3, score: 0.39, factors: matchFactors.low },      // vs Pebble — weak
    // Dante (fintech newsletter MICRO) × brands
    { ci: 7, bi: 0, score: 0.71, factors: matchFactors.medium },   // vs Clearwave — moderate-strong
    { ci: 7, bi: 1, score: 0.22, factors: matchFactors.low },      // vs Vitaroot — weak
    { ci: 7, bi: 2, score: 0.44, factors: matchFactors.low },      // vs Novalinx — weak-moderate
    { ci: 7, bi: 3, score: 0.96, factors: matchFactors.high },     // vs Pebble — very strong
  ];

  await Promise.all(
    matchMatrix.map(({ ci, bi, score, factors }) =>
      prisma.matchScore.upsert({
        where: {
          creatorProfileId_brandProfileId: {
            creatorProfileId: creatorProfiles[ci].id,
            brandProfileId: brandProfiles[bi].id,
          },
        },
        update: { score, factors },
        create: {
          creatorProfileId: creatorProfiles[ci].id,
          brandProfileId: brandProfiles[bi].id,
          score,
          factors,
        },
      })
    )
  );

  console.log(`✓ Seeded ${creatorUsers.length} creator users`);
  console.log(`✓ Seeded ${brandUsers.length} brand users`);
  console.log(`✓ Seeded ${creatorProfiles.length} creator profiles`);
  console.log(`✓ Seeded ${brandProfiles.length} brand profiles`);
  console.log(`✓ Seeded ${flashPostings.length} flash postings`);
  console.log(`✓ Seeded ${campaignPostings.length} campaign postings`);
  console.log(`✓ Seeded ${ugcPostings.length} UGC postings`);
  console.log(`✓ Seeded ${matchMatrix.length} match scores`);
  console.log("Database seeded successfully.");
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); });
