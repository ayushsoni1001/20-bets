/* 20 Bets — Punchcard Life Game
   All outcomes and weights are intentionally hardcoded for a playful vibe. */

// Elements
const $ = (sel) => document.querySelector(sel);
const intro = $('#intro');
const game = $('#game');
const results = $('#results');

const startBtn = $('#startBtn');
const surpriseBtn = $('#surpriseBtn');
const progressLabel = $('#progressLabel');
const progressBar = $('#progressBar');
const punchCount = $('#punchCount');
const slots = $('#slots');

const betEmoji = $('#betEmoji');
const betTitle = $('#betTitle');
const betSubtitle = $('#betSubtitle');
const betWhy = $('#betWhy');
const betInsight = $('#betInsight');
const options = $('#options');
const backBtn = $('#backBtn');
const nextBtn = $('#nextBtn');

const archetypeEmoji = $('#archetypeEmoji');
const archetypeTitle = $('#archetypeTitle');
const archetypeBlurb = $('#archetypeBlurb');
const scoreBars = $('#scoreBars');
const highlights = $('#highlights');
const flags = $('#flags');
const replayBtn = $('#replayBtn');
const shareBtn = $('#shareBtn');
const copyBtn = $('#copyBtn');
const confettiLayer = $('#confetti');

// Questions bank (exactly 20) - Enhanced with "why it matters" context
const BETS = [
  {
    id: 'values',
    emoji: '🧭',
    title: 'Core Values',
    subtitle: 'Which value will anchor your decisions?',
    why: "Your core value becomes your North Star. When life gets complex and decisions pile up, this single principle will cut through the noise and guide you true.",
    insight: "Warren Buffett credits integrity as the trait he values most. Charlie Munger built his life around curiosity.",
    options: [
      { id: 'integrity', label: 'Integrity', desc: 'Do the right thing, especially when it\'s hard. Keep every promise.', weights: { wisdom: 2, trust: 3 } },
      { id: 'curiosity', label: 'Curiosity', desc: 'Never stop learning. Read widely, ask deeply, experiment often.', weights: { creativity: 2, wisdom: 1 } },
      { id: 'drive', label: 'Ambition', desc: 'Dream big, then execute relentlessly. Aim for extraordinary.', weights: { wealth: 1, grit: 2 } },
      { id: 'service', label: 'Service', desc: 'Put others first. Help generously, take credit last.', weights: { trust: 3, joy: 1 } },
    ],
  },
  {
    id: 'learn',
    emoji: '📚',
    title: 'Learning Engine',
    subtitle: 'How will you compound knowledge over decades?',
    why: "Learning compounds like interest. The approach you choose now determines whether you'll be 10x or 100x more capable in 10 years.",
    insight: "Naval Ravikant: 'Read what you love until you love to read.' Bill Gates takes annual 'think weeks' just to learn.",
    options: [
      { id: 'system', label: 'Daily Systems', desc: 'Small reps every day. Habits that stack over years.', weights: { wisdom: 3, grit: 1 } },
      { id: 'projects', label: 'Build to Learn', desc: 'Ship projects to learn fast. Theory through practice.', weights: { creativity: 2, wealth: 1 } },
      { id: 'people', label: 'Learn from Masters', desc: 'Find mentors. Compress decades into years through guidance.', weights: { trust: 1, wisdom: 2 } },
      { id: 'teach', label: 'Teach to Learn', desc: 'Explain publicly. Teaching forces deep understanding.', weights: { trust: 2, wisdom: 1 } },
    ],
  },
  {
    id: 'partner',
    emoji: '💞',
    title: 'Life Partner',
    subtitle: 'What will you optimize for in love?',
    why: "This single choice will shape your daily happiness, your growth trajectory, and likely 50+ years of your life. Choose wisely.",
    insight: "Jeff Bezos chose MacKenzie for her resourcefulness. Buffett says marrying the right person is life's most important decision.",
    options: [
      { id: 'growth', label: 'Growth Partner', desc: 'Someone who challenges you, grows with you, and dreams alongside you.', weights: { joy: 2, wisdom: 1 } },
      { id: 'kind', label: 'Steady Anchor', desc: 'Warmth, kindness, and stability. A safe harbor in any storm.', weights: { joy: 2, trust: 1 } },
      { id: 'solo', label: 'Solo Path', desc: 'Optimize for freedom and deep focus. Relationships on your terms.', weights: { wealth: 1, creativity: 1, joy: -1 } },
      { id: 'adventure', label: 'Adventure Partner', desc: 'Explore the world together. Build memories across continents.', weights: { creativity: 1, joy: 2 } },
    ],
  },
  {
    id: 'circle',
    emoji: '👥',
    title: 'Inner Circle',
    subtitle: 'Who will fill your everyday energy?',
    why: "You become the average of the 5 people you spend the most time with. This bet shapes who you'll become.",
    insight: "Jim Rohn's famous insight: your income, health, and happiness average out to those closest to you.",
    options: [
      { id: 'doers', label: 'Doers & Builders', desc: 'Action-oriented people who ship things and bias toward doing.', weights: { wealth: 1, grit: 1 } },
      { id: 'readers', label: 'Thinkers & Readers', desc: 'Deep thinkers who model the world and reflect carefully.', weights: { wisdom: 2 } },
      { id: 'artists', label: 'Artists & Creators', desc: 'People who see beauty and lead with wonder and imagination.', weights: { creativity: 2 } },
      { id: 'family', label: 'Family & Roots', desc: 'Blood ties, rituals, and the reliability of those who knew you first.', weights: { trust: 2, joy: 1 } },
    ],
  },
  {
    id: 'craft',
    emoji: '🔧',
    title: 'Deep Craft',
    subtitle: 'What skill will you master first?',
    why: "One world-class skill creates more opportunity than ten average ones. Mastery opens doors that effort alone cannot.",
    insight: "Cal Newport calls this 'career capital.' The skill you master determines the league you play in.",
    options: [
      { id: 'code', label: 'Building & Code', desc: 'Create leverage through automation. Build things that scale.', weights: { wealth: 2, creativity: 1 } },
      { id: 'words', label: 'Writing & Words', desc: 'Clarity that compounds. Persuade, teach, and inspire through prose.', weights: { wisdom: 1, creativity: 2 } },
      { id: 'design', label: 'Design & Taste', desc: 'Shape experiences. Develop an eye that others trust.', weights: { creativity: 2, joy: 1 } },
      { id: 'sales', label: 'Sales & Persuasion', desc: 'Move people and ideas. Make things happen through influence.', weights: { wealth: 1, trust: 2 } },
    ],
  },
  {
    id: 'pivot',
    emoji: '🔄',
    title: 'Pivot Philosophy',
    subtitle: 'When do you change course?',
    why: "Knowing when to persist and when to pivot separates the successful from the stubborn. This instinct shapes everything.",
    insight: "Andy Grove: 'Only the paranoid survive.' But also: most overnight successes took 10 years of persistence.",
    options: [
      { id: 'early', label: 'Pivot Fast', desc: 'Quick experiments. Find fit through rapid iteration.', weights: { creativity: 1, wealth: 1 } },
      { id: 'patient', label: 'Stay Patient', desc: 'Let compounding work. Most quit too early.', weights: { wisdom: 1, wealth: 1 } },
      { id: 'contrarian', label: 'Contrarian Moves', desc: 'Zig when others zag. Move when the crowd won\'t.', weights: { grit: 1, wealth: 1 } },
      { id: 'review', label: 'Scheduled Reviews', desc: 'Quarterly check-ins. Data-driven course corrections.', weights: { wisdom: 2 } },
    ],
  },
  {
    id: 'arena',
    emoji: '🎮',
    title: 'Career Arena',
    subtitle: 'Where will you place your career chips?',
    why: "The arena you choose determines the game you play. Different arenas have different rules, risks, and rewards.",
    insight: "Marc Andreessen: 'The market you're in will determine most of your success, not how good you are.'",
    options: [
      { id: 'startup', label: 'Startup World', desc: 'High risk, high ownership. Compress a career into years.', weights: { wealth: 2, grit: 2 } },
      { id: 'creator', label: 'Creator Economy', desc: 'Build an audience. Own your distribution and freedom.', weights: { creativity: 2, wealth: 1 } },
      { id: 'career', label: 'Corporate Climb', desc: 'Compound within systems. Rise through skill and politics.', weights: { trust: 1, wealth: 1 } },
      { id: 'smallbiz', label: 'Small Business', desc: 'Quiet cashflow and control. Build a machine that serves you.', weights: { wealth: 2, trust: 1 } },
    ],
  },
  {
    id: 'timing',
    emoji: '⏱️',
    title: 'Launch Timing',
    subtitle: 'When do you start the next chapter?',
    why: "Timing is rarely perfect. This bet reveals whether you trust preparation or momentum more.",
    insight: "Reid Hoffman: 'If you're not embarrassed by v1, you launched too late.' But preparation prevents disasters.",
    options: [
      { id: 'now', label: 'Start Now', desc: 'Ship before ready. Learn by doing, not waiting.', weights: { grit: 1, wealth: 1 } },
      { id: 'prep', label: 'Prepare Then Leap', desc: 'Sharpen the axe first. Enter from strength.', weights: { wisdom: 1, trust: 1 } },
      { id: 'join', label: 'Join a Rocket', desc: 'Find something already working. Ride and learn.', weights: { wealth: 1, wisdom: 1 } },
      { id: 'apprentice', label: 'Apprentice First', desc: 'Learn under a master. Compress decades of learning.', weights: { trust: 1, wisdom: 1 } },
    ],
  },
  {
    id: 'sayno',
    emoji: '🚪',
    title: 'Saying No',
    subtitle: 'How do you handle "safe" opportunities?',
    why: "Every yes is a no to something else. Your ability to decline good-but-wrong opportunities defines your path.",
    insight: "Steve Jobs: 'Focus is about saying no to the hundred other good ideas.' Derek Sivers: 'If it's not a HELL YES, it's a no.'",
    options: [
      { id: 'no', label: 'Protect Your Yes', desc: 'Guard your time fiercely. Only commit to what truly fits.', weights: { joy: 1, grit: 1 } },
      { id: 'yes', label: 'Buy Optionality', desc: 'Say yes to open doors. Collect options for later.', weights: { trust: 1, joy: -1 } },
      { id: 'side', label: 'Test on the Side', desc: 'Probe before committing. Small experiments, big decisions.', weights: { wisdom: 1 } },
      { id: 'mini', label: 'Take Resets', desc: 'Periodic sabbaticals. Clear the mind before choosing.', weights: { joy: 1, wisdom: 1 } },
    ],
  },
  {
    id: 'vehicle',
    emoji: '💰',
    title: 'Wealth Vehicle',
    subtitle: 'How will you build financial freedom?',
    why: "Money is a tool for freedom. The vehicle you choose determines the speed, risk, and style of your journey to independence.",
    insight: "Naval: 'You won't get rich renting out your time.' But index funds have made more millionaires than startups.",
    options: [
      { id: 'index', label: 'Index Funds', desc: 'Simple, proven, patient. Let time and markets work.', weights: { wealth: 2, wisdom: 1 } },
      { id: 'business', label: 'Own Equity', desc: 'Build or buy businesses. Create value you control.', weights: { wealth: 3, grit: 1 } },
      { id: 'royalty', label: 'Royalties & IP', desc: 'Create once, earn forever. Leverage creative output.', weights: { creativity: 1, wealth: 2 } },
      { id: 'realestate', label: 'Real Estate', desc: 'Tangible assets that appreciate. Boring but effective.', weights: { wealth: 2, wisdom: 1 } },
    ],
  },
  {
    id: 'spend',
    emoji: '✨',
    title: 'Spending Philosophy',
    subtitle: 'How will you use money to improve life?',
    why: "How you spend reveals what you truly value. This shapes your daily happiness and long-term fulfillment.",
    insight: "Ramit Sethi: 'Spend extravagantly on what you love, cut ruthlessly on what you don't.'",
    options: [
      { id: 'frugal', label: 'Frugal Freedom', desc: 'Spend less to need less. Buy time through low burn.', weights: { joy: 1, wealth: 1 } },
      { id: 'roi', label: 'ROI Mindset', desc: 'Invest in yourself. Tools, skills, and acceleration.', weights: { wisdom: 1, wealth: 1 } },
      { id: 'xp', label: 'Buy Experiences', desc: 'Memories over things. Stories that compound in meaning.', weights: { joy: 2 } },
      { id: 'give', label: 'Give Generously', desc: 'Share your success. Create ripples beyond yourself.', weights: { trust: 2 } },
    ],
  },
  {
    id: 'conviction',
    emoji: '🎯',
    title: 'Biggest Bet',
    subtitle: 'Where will you go all-in?',
    why: "Diversification protects wealth; concentration builds it. At some point, you must bet big on something.",
    insight: "Buffett: 'Diversification is protection against ignorance.' Concentrated bets built most great fortunes.",
    options: [
      { id: 'time', label: 'Time in Mission', desc: 'Decades of focus on one domain. Play the long game.', weights: { grit: 2, wisdom: 1 } },
      { id: 'capital', label: 'Capital at Work', desc: 'Meaningful money in high-conviction bets.', weights: { wealth: 2 } },
      { id: 'skill', label: 'Skill Stacking', desc: 'Rare combination of skills that compound together.', weights: { creativity: 1, wisdom: 1 } },
      { id: 'audience', label: 'Audience Building', desc: 'Distribution as your unfair advantage.', weights: { trust: 1, creativity: 1 } },
    ],
  },
  {
    id: 'where',
    emoji: '🌍',
    title: 'Home Base',
    subtitle: 'Where will you plant your flag?',
    why: "Location shapes opportunity, lifestyle, relationships, and cost structure. It's a quiet but powerful life lever.",
    insight: "Paul Graham moved Y Combinator to SF because 'great cities attract ambitious people.' But remote work changes everything.",
    options: [
      { id: 'hub', label: 'Major Hub', desc: 'Where talent clusters. SF, NYC, London. Be where it happens.', weights: { wealth: 1, creativity: 1 } },
      { id: 'calm', label: 'Calm & Focused', desc: 'Think clearly away from noise. Deep work environment.', weights: { joy: 2, wisdom: 1 } },
      { id: 'mix', label: 'Location Flexible', desc: 'Move with seasons and opportunities. Nomadic freedom.', weights: { joy: 1, wealth: 1 } },
      { id: 'nearfam', label: 'Near Family', desc: 'Roots matter. Build around your support network.', weights: { trust: 2 } },
    ],
  },
  {
    id: 'staygo',
    emoji: '⚖️',
    title: 'Persistence vs. Pivot',
    subtitle: 'When something isn\'t working, what\'s your move?',
    why: "The graveyard of startups is full of those who quit too early AND those who stayed too long. This instinct is everything.",
    insight: "Seth Godin's 'The Dip': Winners quit the right things at the right time. Knowing which is wisdom.",
    options: [
      { id: 'stay', label: 'Stay & Compound', desc: 'Let roots grow deep. Trust the long game.', weights: { wisdom: 1, trust: 1 } },
      { id: 'leave', label: 'Cut Losses Clean', desc: 'Exit gracefully when fit is wrong. Preserve energy.', weights: { grit: 1 } },
      { id: 'reset', label: 'Step Back First', desc: 'Pause for perspective. Return with fresh eyes.', weights: { joy: 1, creativity: 1 } },
      { id: 'double', label: 'Double Down', desc: 'Push through the dip. Most quit right before success.', weights: { grit: 2 } },
    ],
  },
  {
    id: 'health',
    emoji: '💪',
    title: 'Health Foundation',
    subtitle: 'What\'s non-negotiable for body and mind?',
    why: "Health is the multiplier on everything else. A 10% improvement here amplifies every other life area.",
    insight: "Bryan Johnson spends $2M/year on longevity. But the basics—sleep, movement, food—drive 90% of outcomes.",
    options: [
      { id: 'sleep', label: 'Sleep & Steps', desc: 'The boring basics that actually work. Protect them.', weights: { joy: 1, grit: 1 } },
      { id: 'sport', label: 'Sport & Play', desc: 'Make movement fun. Competition keeps you consistent.', weights: { joy: 2 } },
      { id: 'measure', label: 'Track & Optimize', desc: 'Measure what matters. Data-driven health decisions.', weights: { wisdom: 1 } },
      { id: 'food', label: 'Food Quality', desc: 'Eat like an athlete. You are what you absorb.', weights: { wisdom: 1, joy: 1 } },
    ],
  },
  {
    id: 'quit',
    emoji: '🚫',
    title: 'Drop a Drag',
    subtitle: 'What will you subtract to go faster?',
    why: "Addition by subtraction. Removing one bad habit often creates more progress than adding three good ones.",
    insight: "James Clear: 'You do not rise to the level of your goals. You fall to the level of your systems.'",
    options: [
      { id: 'scroll', label: 'Mindless Scrolling', desc: 'Reclaim 2+ hours daily. Protect your attention.', weights: { creativity: 1, joy: 1 } },
      { id: 'vice', label: 'A Vice', desc: 'Hard cut for real benefits. One clean break.', weights: { grit: 2 } },
      { id: 'toxic', label: 'Toxic Relationships', desc: 'Upgrade your inputs. Energy vampires cost more than you think.', weights: { trust: 1, wisdom: 1 } },
      { id: 'late', label: 'Late Nights', desc: 'Protect sleep and mornings. Energy compounds.', weights: { grit: 1, joy: 1 } },
    ],
  },
  {
    id: 'metrics',
    emoji: '🏆',
    title: 'Success Definition',
    subtitle: 'How will you know you\'ve won?',
    why: "If you don't define success, society will define it for you—and you might not like their definition.",
    insight: "Bronnie Ware's dying patients regretted working too hard and not staying true to themselves. Define your own game.",
    options: [
      { id: 'freedom', label: 'Freedom of Time', desc: 'Own your days. Full control of your calendar.', weights: { joy: 1, wealth: 1 } },
      { id: 'impact', label: 'Meaningful Impact', desc: 'Help at scale. Leave the world noticeably better.', weights: { trust: 1, wisdom: 1 } },
      { id: 'mastery', label: 'Craft Mastery', desc: 'Be great at something. Deep excellence in your domain.', weights: { creativity: 1, grit: 1 } },
      { id: 'presence', label: 'Present & Alive', desc: 'Be here fully. Quality of experience over achievement.', weights: { joy: 2 } },
    ],
  },
  {
    id: 'create',
    emoji: '🛠️',
    title: 'Create vs. Consume',
    subtitle: 'What\'s your default mode?',
    why: "Creators shape the world; consumers watch it pass by. This ratio determines your leverage and fulfillment.",
    insight: "Paul Graham: 'The best way to predict the future is to make it.' Creators have asymmetric upside.",
    options: [
      { id: 'create', label: 'Create Daily', desc: 'Ship often. Build your body of work consistently.', weights: { creativity: 2, trust: 1 } },
      { id: 'balance', label: 'Curated Balance', desc: 'High-quality inputs fuel high-quality outputs.', weights: { wisdom: 1 } },
      { id: 'consume', label: 'Deep Consumer', desc: 'Master the art of finding and synthesizing great ideas.', weights: { joy: -1 } },
      { id: 'curate', label: 'Curate & Connect', desc: 'Bridge people and ideas. Be the node that connects.', weights: { wisdom: 1, creativity: 1 } },
    ],
  },
  {
    id: 'failure',
    emoji: '🔥',
    title: 'When It Breaks',
    subtitle: 'When failure hits, what\'s your first move?',
    why: "Everyone fails. What separates winners is the response. This instinct shapes your entire trajectory.",
    insight: "Bezos: 'Failure and invention are inseparable twins.' The question is how fast you learn and recover.",
    options: [
      { id: 'learn', label: 'Learn & Iterate', desc: 'Extract every lesson. Fail forward fast.', weights: { grit: 2, wisdom: 1 } },
      { id: 'rest', label: 'Rest & Recover', desc: 'Recharge before re-engaging. Protect the engine.', weights: { joy: 1 } },
      { id: 'double', label: 'Adapt & Push', desc: 'Adjust the approach, maintain the intensity.', weights: { grit: 1, wealth: 1 } },
      { id: 'ask', label: 'Ask for Help', desc: 'Borrow perspective. You don\'t have to figure it out alone.', weights: { trust: 2 } },
    ],
  },
  {
    id: 'giving',
    emoji: '🎁',
    title: 'Giving Back',
    subtitle: 'How will you create value for others?',
    why: "Generosity compounds through relationships, reputation, and meaning. How you give shapes who you become.",
    insight: "Adam Grant's research: Givers succeed at the highest levels. The key is giving wisely, not selflessly.",
    options: [
      { id: 'time', label: 'Mentor & Teach', desc: 'Share your time and knowledge. Help others level up.', weights: { trust: 2 } },
      { id: 'money', label: 'Fund Others', desc: 'Back people and causes with capital.', weights: { wealth: -1, trust: 2 } },
      { id: 'open', label: 'Open Source Ideas', desc: 'Share tools and knowledge freely. Create public leverage.', weights: { creativity: 1, trust: 1 } },
      { id: 'community', label: 'Build Community', desc: 'Create the space you wish existed. Gather your people.', weights: { trust: 2, joy: 1 } },
    ],
  },
];

// Derived meta
const TRAITS = ['wealth', 'creativity', 'wisdom', 'grit', 'joy', 'trust'];
const TRAIT_INFO = {
  wealth: { emoji: '💰', label: 'Wealth', color: 'from-emerald-400 to-emerald-600' },
  creativity: { emoji: '🎨', label: 'Creativity', color: 'from-purple-400 to-purple-600' },
  wisdom: { emoji: '🧠', label: 'Wisdom', color: 'from-blue-400 to-blue-600' },
  grit: { emoji: '💪', label: 'Grit', color: 'from-orange-400 to-orange-600' },
  joy: { emoji: '✨', label: 'Joy', color: 'from-yellow-400 to-yellow-500' },
  trust: { emoji: '🤝', label: 'Trust', color: 'from-pink-400 to-pink-600' },
};

let state = {
  index: 0,
  answers: Array(BETS.length).fill(null),
  scores: Object.fromEntries(TRAITS.map((t) => [t, 0])),
};

function resetState() {
  state = {
    index: 0,
    answers: Array(BETS.length).fill(null),
    scores: Object.fromEntries(TRAITS.map((t) => [t, 0])),
  };
}

// UI builders
function buildSlots() {}
function updateSlots() {}

function renderProgress() {
  const current = state.index + 1;
  progressLabel.textContent = `Bet ${current} of ${BETS.length}`;
  const answered = state.answers.filter(Boolean).length;
  punchCount.textContent = answered.toString();
  const percent = Math.round((answered / BETS.length) * 100);
  progressBar.style.width = `${percent}%`;
}

function renderQuestion() {
  const q = BETS[state.index];
  betEmoji.textContent = q.emoji;
  betTitle.textContent = q.title;
  betSubtitle.textContent = q.subtitle;

  // Render the "why it matters" context
  if (betWhy) {
    betWhy.textContent = q.why;
  }
  if (betInsight) {
    betInsight.textContent = q.insight;
  }

  options.innerHTML = '';

  q.options.forEach((opt, idx) => {
    const btn = document.createElement('button');
    const selected = state.answers[state.index]?.id === opt.id;
    btn.className = [
      'group w-full text-left rounded-2xl border-2 px-5 py-4 transition-all duration-200',
      'hover:scale-[1.02] hover:shadow-lg',
      selected
        ? 'border-indigo-400 bg-indigo-500/20 shadow-lg shadow-indigo-500/20'
        : 'border-white/10 bg-white/5 hover:bg-white/10 hover:border-white/20',
      'animate-fadeInUp',
    ].join(' ');
    btn.style.animationDelay = `${idx * 80}ms`;

    // Get trait indicators for this option
    const traits = Object.entries(opt.weights)
      .filter(([_, v]) => v > 0)
      .map(([k, v]) => TRAIT_INFO[k]?.emoji || '')
      .join(' ');

    btn.innerHTML = `
      <div class="flex items-center justify-between gap-4">
        <div class="flex-1">
          <div class="flex items-center gap-2 mb-1">
            <span class="font-bold text-white text-lg">${opt.label}</span>
            <span class="text-sm opacity-60">${traits}</span>
          </div>
          <div class="text-sm text-slate-300 leading-relaxed">${opt.desc}</div>
        </div>
        <div class="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 ${selected ? 'bg-indigo-500 scale-100' : 'bg-white/10 scale-90 group-hover:scale-100 group-hover:bg-white/20'}">
          ${selected ? '<span class="text-white text-sm">✓</span>' : '<span class="text-white/40 group-hover:text-white/60 text-lg">→</span>'}
        </div>
      </div>`;
    btn.addEventListener('click', () => {
      state.answers[state.index] = opt;
      updateSlots();
      // Add micro-celebration
      createSparkle(btn);
      setTimeout(() => goNext(), 300);
    });
    options.appendChild(btn);
  });

  backBtn.disabled = state.index === 0;
  nextBtn.disabled = !state.answers[state.index];
  renderProgress();
}

// Micro-celebration sparkle effect
function createSparkle(element) {
  const rect = element.getBoundingClientRect();
  const sparkles = ['✨', '⭐', '💫', '🌟'];
  for (let i = 0; i < 6; i++) {
    const sparkle = document.createElement('span');
    sparkle.textContent = sparkles[Math.floor(Math.random() * sparkles.length)];
    sparkle.className = 'fixed pointer-events-none z-50 animate-sparkle text-lg';
    sparkle.style.left = rect.left + Math.random() * rect.width + 'px';
    sparkle.style.top = rect.top + Math.random() * rect.height + 'px';
    document.body.appendChild(sparkle);
    setTimeout(() => sparkle.remove(), 600);
  }
}

function tapPunch(i) {
  // Selection animation removed per request; keep function no-op for safety
}

function computeScores() {
  const totals = Object.fromEntries(TRAITS.map((t) => [t, 0]));
  state.answers.forEach((opt) => {
    if (!opt) return;
    Object.entries(opt.weights).forEach(([k, v]) => {
      totals[k] += v;
    });
  });
  // Add slight diversification bonus: if user shows a clear theme, amplify it; if spread thin, nudge top traits
  const ordered = Object.entries(totals).sort((a, b) => b[1] - a[1]);
  const [t1, v1] = ordered[0];
  const [t2, v2] = ordered[1];
  if (v1 - v2 >= 3) {
    totals[t1] += 1; // reward clear signal
  } else if (v1 - v2 <= 1) {
    totals[t1] += 1; // gentle tie-breaker
  }
  state.scores = totals;
}

function classifyArchetype(scores) {
  const ordered = Object.entries(scores).sort((a, b) => b[1] - a[1]);
  const [top1, top1Val] = ordered[0];
  const [top2, top2Val] = ordered[1];
  const diff = top1Val - top2Val;
  const minVal = ordered[ordered.length - 1][1];
  const maxVal = top1Val;

  // If everything is very even, call it balanced (tightened)
  if (maxVal - minVal <= 1) {
    return {
      emoji: '🔮',
      title: 'The Balanced Navigator',
      blurb: 'Your bets are beautifully diversified. You\'ll chart a resilient path, adjusting course with measured curiosity and care. Your strength is adaptability—you can thrive in many environments.',
      highlights: ['Adaptive mindset', 'Resilient to change', 'Holistic life approach'],
      flags: ['Avoid spreading too thin', 'Consider developing one spiky strength', 'Watch for decision paralysis'],
    };
  }

  // Single-trait dominance
  if (diff >= 2) {
    const singleMap = {
      wealth: {
        emoji: '💼',
        title: 'The Wealth Architect',
        blurb: 'You think in terms of leverage, expected value, and compounding returns. You\'ll likely excel at building assets and creating financial freedom. Money is your tool for expanding options.',
        highlights: ['Strong ownership mindset', 'Excellent prioritization', 'Long-term wealth focus'],
        flags: ['Don\'t optimize joy away', 'Wealth is means, not end', 'Invest in relationships too'],
      },
      creativity: {
        emoji: '🎨',
        title: 'The Creative Force',
        blurb: 'You generate novel ideas and have natural taste. Expect to create memorable products, art, stories, or experiences that move people. Your originality is your superpower.',
        highlights: ['Natural taste & intuition', 'Prolific idea generation', 'Compelling storytelling'],
        flags: ['Ship rhythm matters', 'Focus beats scattered brilliance', 'Not all ideas need execution'],
      },
      wisdom: {
        emoji: '🧠',
        title: 'The Strategic Mind',
        blurb: 'You model the world with clarity. You avoid unforced errors and make calm, compounding decisions. Your judgment is your edge—people will seek your counsel.',
        highlights: ['Crystal clear thinking', 'Exceptional judgment', 'Calm under pressure'],
        flags: ['Avoid analysis paralysis', 'Action reveals truth', 'Trust intuition sometimes'],
      },
      grit: {
        emoji: '🏋️',
        title: 'The Relentless Force',
        blurb: 'You keep showing up when others fade. That consistency will outlast luck and deliver extraordinary results over time. Your persistence is legendary.',
        highlights: ['Unshakeable consistency', 'High follow-through', 'Builds unstoppable momentum'],
        flags: ['Rest protects the engine', 'Choose hills worth dying on', 'Flexibility isn\'t weakness'],
      },
      joy: {
        emoji: '🌟',
        title: 'The Joy Optimizer',
        blurb: 'You prioritize energy, play, and sustainability. People genuinely enjoy working with you. Your positive energy is contagious and opens doors.',
        highlights: ['Positive-sum presence', 'Sustainable pace master', 'Creates great experiences'],
        flags: ['Guard against comfort creep', 'Joy needs direction', 'Don\'t avoid hard things'],
      },
      trust: {
        emoji: '🤝',
        title: 'The Trust Builder',
        blurb: 'You compound through relationships. Expect strong networks, meaningful mentorship, and collaborative wins. Your reputation is your greatest asset.',
        highlights: ['High-signal network', 'Strong reputation capital', 'Exceptional collaborator'],
        flags: ['Learn to say no', 'Protect your boundaries', 'Not everyone deserves your trust'],
      },
    };
    return singleMap[top1];
  }

  // Two-trait blends
  const key = `${top1}+${top2}`;
  const pairMap = {
    'wealth+grit': {
      emoji: '🚀',
      title: 'The Empire Builder',
      blurb: 'Ownership mindset meets relentless execution. You\'ll likely build or back enduring businesses with practical momentum. You don\'t just dream—you build.',
      highlights: ['Equity builder mindset', 'Bias to powerful action', 'Systems beat hacks'],
      flags: ['Guard against burnout', 'Beware sunk-cost traps', 'Joy matters for longevity'],
    },
    'grit+wealth': null,
    'creativity+wisdom': {
      emoji: '🧩',
      title: 'The Thoughtful Creator',
      blurb: 'Taste meets mental models. You\'ll create resonant work that lasts, teaches, and inspires. Your creations have depth.',
      highlights: ['Refined taste', 'Deep intellectual curiosity', 'Clarity meets creativity'],
      flags: ['Perfectionism risk', 'Ship before it\'s perfect', 'Done beats perfect'],
    },
    'wisdom+creativity': null,
    'trust+wisdom': {
      emoji: '🛡️',
      title: 'The Wise Counselor',
      blurb: 'You compound through relationships and insight. Expect to lead, mentor, and orchestrate networks. People trust your judgment.',
      highlights: ['Natural mentor energy', 'Exceptional judgment', 'High social capital'],
      flags: ['Learn to say no', 'Avoid politics drag', 'Your time is valuable'],
    },
    'wisdom+trust': null,
    'joy+creativity': {
      emoji: '🌈',
      title: 'The Delight Designer',
      blurb: 'You design experiences that spark wonder. Expect to craft things people love to share and remember. You make life more beautiful.',
      highlights: ['Experience design mastery', 'Playful yet rigorous', 'Natural storyteller'],
      flags: ['Mind distribution', 'Business model matters', 'Joy needs sustainability'],
    },
    'creativity+joy': null,
    'wealth+wisdom': {
      emoji: '📈',
      title: 'The Strategic Investor',
      blurb: 'Calm, patient, and probability-weighted. You excel at capital allocation and avoiding unforced errors. You play long games.',
      highlights: ['Process over outcomes', 'Risk-adjusted thinking', 'Decade-long horizons'],
      flags: ['Analysis paralysis risk', 'Invite serendipity in', 'Action reveals truth'],
    },
    'wisdom+wealth': null,
    'creativity+grit': {
      emoji: '🛠️',
      title: 'The Prolific Builder',
      blurb: 'You ship constantly. Expect a portfolio of creative bets, some of which will break out in unexpected ways.',
      highlights: ['Maker energy', 'Iterative shipping rhythm', 'Taste meets hustle'],
      flags: ['Avoid scattered focus', 'Marketing matters', 'Not every idea needs execution'],
    },
    'grit+creativity': null,
    'trust+wealth': {
      emoji: '🏛️',
      title: 'The Trusted Steward',
      blurb: 'People rely on you to run important things well. You make teams and assets compound through reliability.',
      highlights: ['Exceptional reliability', 'Natural team builder', 'Operational clarity'],
      flags: ['Don\'t underplay creativity', 'Guard against comfort', 'Take calculated risks'],
    },
    'wealth+trust': null,
    'joy+wisdom': {
      emoji: '🧘',
      title: 'The Wise Optimist',
      blurb: 'You choose sustainable paths with wisdom and help others do the same. Expect durable progress and deep fulfillment.',
      highlights: ['Sustainable pace master', 'Great mental frameworks', 'Deep empathy'],
      flags: ['Push when needed', 'Discomfort enables growth', 'Don\'t over-optimize for ease'],
    },
    'wisdom+joy': null,
    'trust+creativity': {
      emoji: '🔗',
      title: 'The Creative Connector',
      blurb: 'You merge people and ideas in unexpected ways. Expect collaborations that create ripple effects far beyond you.',
      highlights: ['Community catalyst', 'Story-led influence', 'Partnership builder'],
      flags: ['Boundary management', 'Finish your own cycles', 'Own your creations'],
    },
    'creativity+trust': null,
    'grit+joy': {
      emoji: '🏃',
      title: 'The Joyful Warrior',
      blurb: 'You work hard without burning out. That sustainable intensity makes your momentum stick where others fade.',
      highlights: ['Relentless consistency', 'Energy multiplier', 'Deep resilience'],
      flags: ['Rest is strategic', 'Pick worthy battles', 'Joy protects performance'],
    },
    'joy+grit': null,
  };

  const found = pairMap[key] || pairMap[`${top2}+${top1}`];
  if (found) return found;

  // Fallback balanced
  return {
    emoji: '🔮',
    title: 'The Balanced Navigator',
    blurb: 'Your bets are beautifully diversified. You\'ll chart a resilient path, adjusting course with measured curiosity and care.',
    highlights: ['Adaptive mindset', 'Resilient to change', 'Holistic approach'],
    flags: ['Avoid spreading too thin', 'Define a spiky edge', 'Focus amplifies impact'],
  };
}

function renderBars(scores) {
  scoreBars.innerHTML = '';
  const maxScore = Math.max(...Object.values(scores), 1);

  TRAITS.forEach((t, index) => {
    const val = Math.max(0, scores[t]);
    const pct = Math.min(100, Math.round((val / maxScore) * 100));
    const info = TRAIT_INFO[t];
    const wrap = document.createElement('div');
    wrap.className = 'animate-fadeInUp';
    wrap.style.animationDelay = `${index * 100}ms`;
    wrap.innerHTML = `
      <div class="flex items-center justify-between text-sm mb-2">
        <span class="flex items-center gap-2">
          <span class="text-lg">${info.emoji}</span>
          <span class="font-semibold text-white">${info.label}</span>
        </span>
        <span class="text-slate-300 font-mono">${val}</span>
      </div>
      <div class="h-3 w-full rounded-full bg-white/10 overflow-hidden">
        <div class="h-full w-0 rounded-full bg-gradient-to-r ${info.color} transition-all duration-700 ease-out"></div>
      </div>
    `;
    const bar = wrap.querySelector('.h-3 > div');
    scoreBars.appendChild(wrap);
    requestAnimationFrame(() => {
      setTimeout(() => {
        bar.style.width = pct + '%';
      }, index * 100);
    });
  });
}

function renderList(list, el) {
  el.innerHTML = '';
  list.forEach((item, i) => {
    const li = document.createElement('li');
    li.textContent = item;
    li.className = 'animate-fadeInUp';
    li.style.animationDelay = `${i * 80}ms`;
    el.appendChild(li);
  });
}

function showResults() {
  computeScores();
  const arc = classifyArchetype(state.scores);
  archetypeEmoji.textContent = arc.emoji;
  archetypeTitle.textContent = arc.title;
  archetypeBlurb.textContent = arc.blurb;
  renderBars(state.scores);
  renderList(arc.highlights, highlights);
  renderList(arc.flags, flags);
  intro.classList.add('hidden');
  game.classList.add('hidden');
  results.classList.remove('hidden');
  blastConfetti();
}

function blastConfetti() {
  confettiLayer.innerHTML = '';
  const EMOJIS = ['🎉', '✨', '🎊', '🌟', '💫', '⭐', '🎯', '🚀'];
  const count = 50;
  for (let i = 0; i < count; i++) {
    const span = document.createElement('span');
    span.textContent = EMOJIS[i % EMOJIS.length];
    span.className = 'absolute animate-confetti select-none';
    span.style.left = Math.random() * 100 + 'vw';
    span.style.top = -Math.random() * 20 + 'vh';
    span.style.animationDelay = Math.random() * 1 + 's';
    span.style.fontSize = (16 + Math.random() * 16) + 'px';
    confettiLayer.appendChild(span);
  }
  setTimeout(() => (confettiLayer.innerHTML = ''), 3000);
}

// Navigation
function goNext() {
  if (!state.answers[state.index]) return;
  if (state.index < BETS.length - 1) {
    state.index += 1;
    renderQuestion();
  } else {
    showResults();
  }
}

function goBack() {
  if (state.index === 0) return;
  state.index -= 1;
  renderQuestion();
}

function startGame(shuffle = false) {
  resetState();
  buildSlots();
  if (shuffle) {
    // randomly preselect 2-3 to create a fun surprise start
    for (let i = 0; i < 3; i++) {
      const qi = Math.floor(Math.random() * BETS.length);
      const opt = BETS[qi].options[Math.floor(Math.random() * BETS[qi].options.length)];
      state.answers[qi] = opt;
    }
  }
  intro.classList.add('hidden');
  results.classList.add('hidden');
  game.classList.remove('hidden');
  renderQuestion();
}

function summarize() {
  const choices = state.answers.map((opt, i) => `${i + 1}. ${BETS[i].title}: ${opt ? opt.label : '—'}`).join('\n');
  const lines = [
    `🎯 20 Bets Result: ${archetypeTitle.textContent} ${archetypeEmoji.textContent}`,
    '',
    archetypeBlurb.textContent,
    '',
    '📊 My Choices:',
    choices,
    '',
    `💪 Scores: ${TRAITS.map((t) => `${TRAIT_INFO[t].emoji}${t}: ${state.scores[t]}`).join(' | ')}`,
    '',
    '🔗 Take the quiz: https://20bets.ayushsoni.com',
  ];
  return lines.join('\n');
}

// Wire events
startBtn?.addEventListener('click', () => startGame(false));
surpriseBtn?.addEventListener('click', () => startGame(true));
nextBtn?.addEventListener('click', goNext);
backBtn?.addEventListener('click', goBack);
replayBtn?.addEventListener('click', () => {
  startGame(false);
});

shareBtn?.addEventListener('click', async () => {
  const link = 'https://20bets.ayushsoni.com/';
  const text = `I played 20 Bets and got: ${archetypeTitle.textContent} ${archetypeEmoji.textContent}\n\n${archetypeBlurb.textContent}\n\nTry it: ${link}`;
  try {
    if (navigator.share) {
      await navigator.share({ title: '20 Bets — My Result', text, url: link });
    } else {
      await navigator.clipboard.writeText(text);
      shareBtn.innerHTML = 'Copied! ✅';
      setTimeout(() => (shareBtn.innerHTML = 'Share <span>📣</span>'), 1400);
    }
  } catch (_) {}
});

copyBtn?.addEventListener('click', async () => {
  const text = summarize();
  try {
    await navigator.clipboard.writeText(text);
    copyBtn.innerHTML = 'Copied! ✅';
    setTimeout(() => (copyBtn.innerHTML = 'Copy summary <span>📋</span>'), 1400);
  } catch (_) {}
});

// Auto-start if hash present
window.addEventListener('load', () => {
  // build empty slots for first render of game hidden state
  buildSlots();
  if (location.hash === '#play') startGame(false);
});
