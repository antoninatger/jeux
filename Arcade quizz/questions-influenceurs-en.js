// Influencers — Fake News, influencers and critical thinking
// Source: slides of "formation-fake-news-influenceurs"
// 20 questions

var QUESTIONS_INFLUENCEURS = [

  {
    cat: "💅 Who influencers are",
    q: "An influencer is:",
    options: [
      "Someone paid by a brand to promote its products online",
      "Someone who influences their audience's opinions or purchases on social media",
      "An account above a certain follower threshold, often set at 100,000",
      "A TV or sports celebrity who posts regularly on social media"
    ],
    answer: 1,
    expl: "The definition says nothing about follower count, money or sincerity. It describes a position: someone speaks, many listen, and what is said has effects."
  },
  {
    cat: "💅 Who influencers are",
    q: "Are influencers a good thing?",
    options: [
      "Yes: they make information accessible to young people that traditional media no longer reach",
      "No: most of them live off disguised advertising and mislead their audience",
      "It depends: ZEvent raised over 10 million euros for charities, a trading influencer was fined 150,000 euros",
      "Neither good nor bad: they are entertainers, and you don't judge entertainment on its morals or its effects"
    ],
    answer: 2,
    expl: "Both examples are true and coexist. ZEvent 2024 passed 10 million euros in donations; France's consumer watchdog fined a trading influencer for misleading commercial practice. It is a job, not a moral category."
  },
  {
    cat: "💅 Who influencers are",
    q: "Why do we like influencers?",
    options: [
      "Because they are better informed than the media, which depend on their shareholders",
      "Because they give us emotions, a sense of closeness, and make us dream",
      "Because their content is free, short and available at any time",
      "Because they dare to say out loud what journalists dare not say"
    ],
    answer: 1,
    expl: "Three drivers, none of which has anything to do with the quality of the information: emotion, closeness, aspiration. That is what makes vigilance hard."
  },

  {
    cat: "🤝 Why we believe them",
    q: "A parasocial relationship is:",
    options: [
      "A friendship formed online between two strangers who have never met",
      "A one-way bond: you know the life of someone who knows nothing about you",
      "The partnership between an influencer and a brand, governed by a collaboration contract",
      "A community of followers who end up knowing and talking to each other"
    ],
    answer: 1,
    expl: "The brain treats these daily signals like those of a friendship, because it never had to tell a real presence from a broadcast one. Hence the trust granted on topics where the person knows no more than you."
  },
  {
    cat: "🤝 Why we believe them",
    q: "Asch's experiment (1951) shows that:",
    options: [
      "Our memory of an event gets distorted when we are questioned under pressure or stress",
      "Many people give a wrong answer to a simple question because the group gave it first",
      "People obey an authority figure, even when ordered to act against their own conscience",
      "Children reproduce the violent behaviour of adults they have watched before"
    ],
    answer: 1,
    expl: "The question was simple and the right answer obvious. Group pressure, not difficulty, produces the error. We are all influenceable, and knowing it is the first step."
  },
  {
    cat: "🤝 Why we believe them",
    q: "Storytelling works because:",
    options: [
      "A personal story holds attention far better than a figure or a proof",
      "A lived story is easier to check than an abstract statistic",
      "It is regulated by the law on commercial influence, so it is more trustworthy than advertising",
      "It is always based on real facts, simply staged to make them more vivid"
    ],
    answer: 0,
    expl: "\"From nothing to everything\" is remembered and passed on, where an accurate figure is forgotten. The useful question is not \"is this a good story?\" but \"what does it prove?\"."
  },

  {
    cat: "🧠 Our biases",
    q: "A sports champion promotes a product unrelated to their field, and it works. Which mechanism?",
    options: [ "Confirmation bias", "Popularity bias, or halo effect", "Authority bias: they are a recognised champion", "Emotional bias"],
    answer: 1,
    expl: "Someone we like influences us on everything else. It is not their competence that convinces, it is the sympathy they inspire."
  },
  {
    cat: "🧠 Our biases",
    q: "Confirmation bias, applied to influencers:",
    options: [
      "If you like an influencer, you will find it hard to doubt what they sell you",
      "You only follow influencers who share your age, your tastes and your interests",
      "You change your mind as soon as an influencer shows figures that contradict yours",
      "You believe the most-followed influencers more, whatever the topic"
    ],
    answer: 0,
    expl: "The brain favours what confirms what it already thinks, including its fondness for someone. Doubting an influencer you like means doubting your own judgement."
  },
  {
    cat: "🧠 Our biases",
    q: "Commitment bias explains that:",
    options: [
      "The longer you follow an account, the more of its content the algorithm shows you",
      "Once you have committed to a belief, going back is very hard",
      "Content that triggers many reactions gets spread more widely by the platforms",
      "We value what we paid a lot for more than what we got for free"
    ],
    answer: 1,
    expl: "Having publicly defended someone, bought what they recommended, convinced a friend: each act raises the cost of turning back. Hence communities defending an influencer harder after a damaging revelation."
  },
  {
    cat: "🧠 Our biases",
    q: "A woman is scammed out of hundreds of thousands of euros by an AI-generated fake Brad Pitt. How to explain it?",
    options: [
      "A lack of digital literacy: she did not know a video could be AI-generated",
      "An unusual naivety, not found in most people",
      "Nobody is immune: these scams target levers everyone has",
      "The victim's social isolation, which left her alone facing the scammers"
    ],
    answer: 2,
    expl: "And this is the most counter-intuitive point: whoever is convinced they cannot be fooled is a prime target, precisely because they are not paying attention."
  },
  {
    cat: "🧠 Our biases",
    q: "A racket and a ball cost 12 euros together. The racket costs 10 euros more than the ball. How much is the ball?",
    options: ["2 euros", "1 euro", "1.50 euros", "11 euros"],
    answer: 1,
    expl: "The instinctive answer is 2, and it is wrong: the racket would cost 12 and the total 14. With 1, the racket is 11, which is indeed 10 more, and the total works out. The brain answers fast without checking, exactly as it does with fake news."
  },
  {
    cat: "🧠 Our biases",
    q: "The intuitive system, compared with the analytical one:",
    options: [
      "Is slower than the analytical one, but much more reliable on simple questions",
      "Is fast, cheap in energy, and can make mistakes",
      "Only kicks in under stress or immediate danger",
      "Is the one we use for important decisions, the analytical one for the rest"
    ],
    answer: 1,
    expl: "The analytical system is slow, energy-hungry and rational. On social media we run almost entirely on the intuitive one, and that is where errors settle."
  },

  {
    cat: "💰 When it goes wrong",
    q: "A pyramid scheme works because:",
    options: [
      "The product sold has real value, but its price is heavily inflated by middlemen",
      "Early joiners are paid with later joiners' money, not by any real activity",
      "The gains come from risky financial investments that pay off big when they work",
      "Participants only recruit qualified professionals"
    ],
    answer: 1,
    expl: "There is no real activity behind it. The scheme holds as long as new entrants arrive, and collapses when the flow stops. The last in lose everything."
  },
  {
    cat: "💰 When it goes wrong",
    q: "\"Treats over 15 skin problems\", \"Before / After 5 minutes\". What reflex?",
    options: [
      "Check that the account has lots of followers and a verified badge",
      "Read the comments to see whether others got results",
      "Remember that what looks too good to be true usually is",
      "Ask another influencer in the same field whether they recommend the product"
    ],
    answer: 2,
    expl: "The rule applies to advertising as to information. A simple promise to a complex problem is almost always a scam."
  },
  {
    cat: "💰 When it goes wrong",
    q: "Why is the line between sincere advice and advertising blurred?",
    options: [
      "Because the law requires no disclosure when the product was given for free",
      "Because promo codes and affiliate links slip into ordinary content",
      "Because contracts often forbid influencers from saying they are paid",
      "Because many influencers do not realise they are being paid by brands"
    ],
    answer: 1,
    expl: "The legal disclosure often exists, but it is brief and arrives after trust is established. The brain has already filed the message under friendly advice."
  },
  {
    cat: "💰 When it goes wrong",
    q: "In a tightly knit group around an influencer:",
    options: [
      "Criticism becomes hard to voice, and the group can radicalise without noticing",
      "Members keep an eye on each other, which limits the influencer's excesses",
      "Information circulates better than elsewhere, since everyone shares what they find",
      "Disagreement is easier to voice, since members know each other well"
    ],
    answer: 0,
    expl: "This is groupthink. The tighter the group, the higher the social cost of disagreeing, and the less critical thinking is voiced."
  },
  {
    cat: "💰 When it goes wrong",
    q: "Why do public clashes and disagreements go viral?",
    options: [
      "Because they are quicker to watch than a regular explainer video",
      "Because they get reactions, and the algorithm spreads what gets reactions",
      "Because creators pay the platforms to promote them",
      "Because the audience explicitly asks for them in comments and polls"
    ],
    answer: 1,
    expl: "The algorithm does not judge content, it measures reaction. Divisive topics produce the most, hence polarisation."
  },

  {
    cat: "🔍 Staying alert",
    q: "A \"reputational\" interest is:",
    options: [
      "A paid partnership with a brand that the influencer has not disclosed",
      "Holding one's character, not backtracking, staying who the community expects",
      "Defending a cause one sincerely believes in, whatever the cost",
      "Trying to gain followers by posting what works best"
    ],
    answer: 1,
    expl: "Often stronger than the financial interest, and far more discreet: it leaves no accounting trace and nothing to declare."
  },
  {
    cat: "🔍 Staying alert",
    q: "A happy photo posted by a creator shows:",
    options: [
      "A chosen instant, never everything around it",
      "A staging, entirely fake from start to finish",
      "Their real life, simply embellished by filters",
      "Whatever the partner brand approved before posting"
    ],
    answer: 0,
    expl: "Nothing is faked, and yet the image lies through what it leaves out. That is framing, applied to an entire life."
  },
  {
    cat: "🔍 Staying alert",
    q: "Two aerobatic teams, two different flags, and yet the same possible image. What does this show?",
    options: [
      "That images like this are almost always retouched before being published",
      "That the point of view changes how an image reads, without faking anything",
      "That on-screen colours are unreliable from one device to another",
      "That from a distance, many countries' flags look alike"
    ],
    answer: 1,
    expl: "No retouching, no lie: only a choice of viewpoint. The question before an image is not only \"is it authentic?\" but \"what am I not being shown?\"."
  }
];
