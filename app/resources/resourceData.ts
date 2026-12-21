export interface ResourceCard {
  title: string;
  href: string;
  text: string;
}

export interface ResourceSection {
  heading: string;
  body: string | string[];
  bullets?: string[];
  link?: ResourceCard;
}

export interface ResourcePage {
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  eyebrow: string;
  intro: string;
  cards: ResourceCard[];
  sections: ResourceSection[];
  faqs?: { question: string; answer: string }[];
  faqHeading?: string;
  markdown?: string;
  dateModified?: string;
}

const hubCards: ResourceCard[] = [
  {
    title: "Junction Visit Guide",
    href: "/resources/junction-visit-guide",
    text: "Plan a clean stop around Dundas St W, Keele, High Park North, and The Junction.",
  },
  {
    title: "Menu Guide",
    href: "/resources/menu-guide",
    text: "Use a category-guided path for flower, pre-rolls, edibles, vapes, concentrates, and accessories.",
  },
  {
    title: "Weed & Flower Tier Guide",
    href: "/resources/weed-flower-guide",
    text: "Explore Exotic Weed, Premium Weed, AAA+ Weed, AA Weed and Budget Weed in one concise guide.",
  },
  {
    title: "Value Guide",
    href: "/resources/value-guide",
    text: "A simple way to shop affordable weed around The Junction without losing the plot.",
  },
  {
    title: "Native Smokes Prices",
    href: "/resources/native-smokes",
    text: "Brand and price notes for cigarettes, Backwoods, grabba, and nicotine pouches.",
  },
];

const menuCards: ResourceCard[] = [
  {
    title: "Flower Tiers",
    href: "/resources/weed-flower-guide",
    text: "Start here for Exotic Weed, Premium Weed, AAA+ Weed, AA Weed and Budget Weed.",
  },
  {
    title: "Pre-Roll Guide",
    href: "/resources/pre-roll-guide",
    text: "Keep singles, packs, and quick-trip pre-rolls in their own lane.",
  },
  {
    title: "Cigarette Menu",
    href: "/items/cigarettes",
    text: "Open the live cigarette category for the current brand list.",
  },
  {
    title: "How to Get Here",
    href: "/visit",
    text: "Use the reach guide for address, hours, transit, and parking in The Junction.",
  },
];

const flowerCards: ResourceCard[] = [
  {
    title: "Explore Gas Junction Cannabis Weed in The Junction",
    href: "/",
    text: "Start on the homepage for The Junction walk-in, then narrow into a flower collection.",
  },
  {
    title: "Exotic Weed",
    href: "/exotic-weed",
    text: "Explore the Gas Junction Cannabis Exotic Weed flower collection.",
  },
  {
    title: "Premium Weed",
    href: "/premium-weed",
    text: "Browse the dedicated Premium Weed flower collection.",
  },
  {
    title: "AAA+ Weed",
    href: "/aaa-weed",
    text: "Explore the Gas Junction Cannabis AAA+ Weed flower collection.",
  },
  {
    title: "AA Weed",
    href: "/aa-weed",
    text: "Browse the dedicated AA Weed flower collection.",
  },
  {
    title: "Budget Weed",
    href: "/budget-weed",
    text: "Explore the Gas Junction Cannabis Budget Weed flower collection.",
  },
];

const cigaretteCards: ResourceCard[] = [
  {
    title: "$25 Cartons",
    href: "/items/cigarettes",
    text: "Canadian Lights, Canadian Full, Putters, Canadian Goose, Canadian Classics, Nexus, Rolled Gold, and Time listings.",
  },
  {
    title: "Backwoods",
    href: "/items/cigarettes",
    text: "Backwoods Assorted Flavors are listed $20-$25, with New Backwoods Flavors listed at $25.",
  },
  {
    title: "Grabba",
    href: "/items/cigarettes",
    text: "Grabba is listed at $5, and Grabba Shaker RedRose / Red Herring is listed at $19.",
  },
  {
    title: "Nicotine Pouches",
    href: "/items/cigarettes",
    text: "Nicotine pouches listed with Velo, Pablo, and Killa at $20.",
  },
];

export const CONCENTRATES_GLOSSARY_TITLE = "Cannabis concentrates, decoded: a plain-language glossary";

export const CONCENTRATES_GLOSSARY_DESCRIPTION =
  "This glossary explains the words you're most likely to see in a Toronto store, focusing on how each type is made and what it looks like.";

export const CONCENTRATES_GLOSSARY_MARKDOWN = `Last checked: September 30, 2026
Concentrate menus use a lot of shorthand: rosin, sift, sauce, "Moroccan-style." Unless you already know the vocabulary, a list of names doesn't tell you much. This glossary explains the words you're most likely to see in a Toronto store, focusing on **how each type is made and what it looks like**. It's written for adults 19+ and doesn't rank one type above another.

When we checked our own online concentrates category at Gas Junction at the end of September 2026, it was mostly pressed hash. Menus change, so treat that as a snapshot, not a promise of what's in stock today. That's why the hash entries below go into more detail than the rest.

## First, two words that get mixed up

**Concentrate** is the everyday word. It means any product where the resin from the cannabis plant has been separated out and collected, whether by hand, water, heat, pressure or a solvent.

**Cannabis extract** is the legal category most concentrates fall into under the federal Cannabis Regulations. Vape cartridges and many other products belong to it too. When you see "extract" on a label, that's the regulatory term.

## The glossary, A to Z

**Afghan-style / Moroccan-style (hash)**
Traditional names for particular hash styles, usually describing texture, colour and how the hash was pressed. On a legal Canadian menu, treat them as **style names**. The name alone tells you nothing about how strong the product is, so read the label for that.

**Badder / budder**
Extract whipped while it's being made so it ends up soft, opaque and spreadable.

**Bubble hash (ice-water hash)**
Resin knocked off the plant using ice-cold water and agitation, then filtered through a series of fine mesh bags. The result is dried and often pressed. No chemical solvent is involved.

**Cold cure**
A finishing step for rosin: it's rested at low temperature so the texture changes. You'll sometimes see it printed next to the product name.

**Diamonds and sauce**
Crystal-like solids ("diamonds") sitting in a runnier, aromatic liquid ("sauce"). Both are separated during extraction.

**Distillate**
Extract refined until it's mostly a single compound, leaving a clear, thick oil. It's common inside vape cartridges and as an ingredient in other products.

**Dry sift**
Resin separated by shaking dried cannabis over fine screens, with no water or solvent. Pressed dry sift becomes a form of hash.

**Hash (pressed hash)**
One of the oldest concentrate formats: collected resin (sift, kief or ice-water hash) pressed into a block, slab or ball. Colour ranges from light blond to near-black depending on the method and how it was pressed.

**Kief**
The loose, powdery resin that collects at the bottom of a grinder or screen. Kief is the raw material many hash styles start from.

**Live resin**
Extract made from plant material that was frozen right after harvest instead of dried and cured first. "Live" refers to the fresh-frozen starting material, not the finished texture.

**Rosin**
Extract made by pressing cannabis, hash or sift between heated plates, with no chemical solvent. "Live rosin" is rosin pressed from ice-water hash made from fresh-frozen plants.

**Shatter**
A hard, glassy, translucent extract that snaps cleanly when it's cold, a bit like a thin pane of glass.

**Solventless**
An umbrella label for anything made without a chemical solvent: hash, dry sift, ice-water hash and rosin.

**Wax / crumble**
Extract with an opaque, waxy or crumbly texture, depending on moisture and how it was handled after extraction.

## What the texture name doesn't tell you

A texture word (badder, shatter, crumble) describes **consistency**. A process word (solventless, live, rosin) describes **how it was made**. Neither one tells you the THC content, freshness or anything about the effects. For that, read the product label: it lists THC and CBD amounts, the packaged-on date and the producer.

## Carrying concentrates in public: the 7.5 g figure

In Ontario, an adult may carry up to 30 grams of dried cannabis in public, or an equivalent amount of other formats. Under Schedule 3 of the Cannabis Act, 1 g of dried cannabis equals 0.25 g of concentrates, so the concentrate equivalent of the 30 g limit is **7.5 g**. If you're carrying more than one format, it all counts toward the same total.

Here's a worked example. Say you're carrying 3.75 g of hash. Multiply by four (because 0.25 g of concentrate counts as 1 g of dried cannabis) and it counts as 15 g of dried cannabis, which is half the limit. That leaves room for 15 g of dried flower and nothing else. Ontario's "Cannabis laws" page on ontario.ca lists the same equivalents for other formats, including edibles and beverages.

## Finding us

Gas Junction Cannabis is at 2813 Dundas St W, near Keele Street in the Junction. For directions, parking and getting here by TTC, see our [visit page](/visit).

If a word on our concentrates list isn't in this glossary, ask at the counter and we'll explain it. Bring government-issued photo ID; you need to be 19 or older.
`;

export const GAS_WEED_TITLE = `Weed Gas, Decoded: What "Gas" Means in Weed Slang (and What It Can't Tell You)`;

export const GAS_WEED_DESCRIPTION =
  "Weed gas is a smell word: how people describe the nose on a jar of flower, nothing more official than that.";

export const GAS_WEED_MARKDOWN = `# Weed Gas, Decoded: What "Gas" Means in Weed Slang (and What It Can't Tell You)

Last checked: October 21, 2026

Somebody leans on the counter, cracks a grin and asks the oldest question in the Junction: "Got anything gas?" Fair question. It's also a funny one to ask at a shop with the word right there in its name. So let's settle it. **Weed gas** is a smell word. It's how people describe the nose on a jar of flower, nothing more official than that. This guide is for adults 19 and over, and it sticks to two things: what the slang actually describes, and what the legal label can and can't back up.

## What "gas" means in weed slang

Strip away the swagger and "gas" is a nose report. When someone calls a jar gas, they're telling you the smell hits hard and sharp, the kind of aroma that reminds people of a fuel pump, fresh tires or a just-opened can of paint thinner. It's pungent, not sweet. You notice it before the lid is all the way off.

That's the core of the **gas weed meaning**, but slang is loose by design. Some people use "gas" only for that sharp, petrol-style smell. Others stretch it to cover any bud with a big, room-filling aroma. Two customers can say the same word and mean slightly different jars.

Where did the word come from? Honest answer: we haven't found a documented origin we can cite, and we're not going to invent one. What we can tell you is how it gets used on a shop floor today. It's descriptive talk, the same way people call a coffee "smoky" or a cheese "funky."

## The neighbours: loud, dank and za

"Gas" rarely travels alone. Here's how the words around it usually land, in plain terms:

| Word | What people are usually describing | What it doesn't prove |
|---|---|---|
| Gas | A sharp, fuel-like, pungent nose | THC level, freshness, origin, grade |
| Loud | How big the smell is; volume, not flavour | That the smell is pleasant, or anything about strength |
| Dank | The old-school catch-all for heavy, sticky-smelling bud | Quality, age or how it was grown |
| Za | Short for "zaza," a hype word people drop when they're excited about a jar | Anything at all on the label |

Notice the pattern? Every one of these words describes the speaker's nose or mood. None of them is a measurement.

## Weed gas vs. the label: what the package can actually confirm

Here's where the slang runs out of road. Legal cannabis in Canada comes with a regulated label, and Health Canada's packaging and labelling guide spells out what has to be on it. For dried flower, that includes:

- **The class of cannabis** (for example, dried cannabis)
- **Total THC and total CBD**, in bold, on the main panel
- **The packaging date**, the day the product was packed (Health Canada allows the printed date to be within seven days of the actual packing date)
- **A lot number**, so a product can be traced or recalled
- **Recommended storage conditions**
- **The mandatory health warning and the standardized cannabis symbol** where the product contains THC above the threshold

Notice what isn't on that list: the word "gas." No regulated field says "gas," "loud" or "dank." Producers *may* add optional information such as a terpene profile or a strain name, in plain type no bigger than the required label text, or point you to it through a QR code. Health Canada says any optional information must not be false, misleading or deceptive. Even then, a terpene list is chemistry, not a promise about how a jar smells to you on a given day.

So when you hear weed gas at the counter, treat it as a tasting note from a person, then read the label for the facts.

## What "gas" doesn't mean

Let's clear the air, so to speak:

- **It isn't a strength rating.** Aroma and THC are different things. The label's total THC figure is the only THC number that counts, and the word "gas" doesn't stand in for it.
- **It isn't a grade.** There's no official Canadian category called "gas."
- **It isn't a freshness stamp.** The packaging date tells you when the flower was packed. A sharp smell doesn't.
- **It isn't a product name.** Some product names borrow the word. That's marketing, and it tells you nothing a label doesn't.

## How to use the word without getting lost

Slang is useful when it starts a conversation, not when it ends one. A quick routine for the Keele & Dundas walk-in:

1. **Describe the smell you like** in your own words: sharp, earthy, fruity, piney. "Gas" is fine as shorthand.
2. **Ask to see the label**, and check the class, total THC, total CBD and packaging date.
3. **Remember that two jars with the same nickname can smell different.** Your nose is the final judge, not the word.
4. **Bring government-issued photo ID** showing you're 19 or older.

## Gas Junction Cannabis: a sign with a sense of humour

Gas Junction Cannabis is the walk-in at 2813 Dundas St W, Toronto, near Keele St & Dundas St W. Come in, use whatever slang you like, and we'll point you to the label so you can read the facts for yourself. Weed gas is a great way to describe a smell. The packaging date and the THC and CBD lines are how you check the rest. Directions and walk-in notes are on our [visit page](/visit).`;

export const THC_DIAMONDS_TITLE = "THC Diamonds: The Crystal Concentrate Everyone Asks About, Explained";

export const THC_DIAMONDS_DESCRIPTION =
  "Gas Junction Cannabis explains what THC diamonds are, what the sauce is, and how a legal label handles them.";

export const THC_DIAMONDS_MARKDOWN = `# THC Diamonds: The Crystal Concentrate Everyone Asks About, Explained

Last checked: October 25, 2026

They look like rock candy or tiny quartz shards sitting in a puddle of golden sauce. They show up on concentrate menus with a lot of hype attached. Gas Junction Cannabis, at 2813 Dundas St W near Keele St and Dundas St W, cuts through it without a sales script: what **THC diamonds** are, what the "sauce" is, and how a legal label handles them. Adults 19+.

## What are THC diamonds?

THC diamonds are crystalline cannabis extracts. In the plant, THC mostly exists in its acid form, THCA. Under the right conditions in a lab, that acid can form solid crystals. Those crystals are what people call diamonds.

So the name is slang for a shape. They aren't actual gemstones, and "diamond" isn't a grade.

## THCA vs THC: why the acid matters

Here's the label piece that trips people up. Raw cannabis contains THCA, which turns into THC when heated. That's why Canadian labels print **Total THC**: the figure accounts for the THCA in the product converting to THC.

Diamonds are mostly THCA in crystal form. On a legal label, you'll see that captured in the Total THC line, not in the word "diamond".

## Diamonds and sauce: the two-part look

Many diamond products come as a mix:

| Part | What it is |
|---|---|
| Diamonds | Solid THCA crystals |
| Sauce | A runny, aromatic liquid around the crystals |

The sauce is the leftover liquid portion from the same extraction, rich in aroma compounds. Some products sell diamonds on their own, some sell them in sauce, and some sell the sauce separately.

## How they're made (the idea, not a recipe)

Producers extract resin from cannabis, then let it rest under controlled conditions so the THCA separates and crystallises over time. The process uses solvents and lab equipment. We're explaining the concept so the menu word makes sense. Nobody should try extraction at home.

## Where diamonds sit legally

Health Canada's label guide places concentrates like shatter, wax, resin and rosin in the cannabis extract class. Crystalline extracts follow the same class rules. So a legal diamond product shows:

1. Class: cannabis extract
2. Net weight
3. Total THC and Total CBD
4. Ingredient list
5. Lot number and packaging date
6. Storage conditions
7. The yellow health warning box and the standardized cannabis symbol

Ontario counts concentrates at 0.25 g per 1 g dried toward the 30 g public possession limit. So 1 g of diamonds counts as 4 g of dried.

## Diamonds vs other concentrates

| Name | Texture | Legal class |
|---|---|---|
| Diamonds | Hard crystals | Extract |
| Shatter | Glassy sheet | Extract |
| Wax / budder | Soft, opaque | Extract |
| Rosin | Pressed, solventless | Extract |
| Distillate | Thick, clear oil | Extract |

Texture changes. The class doesn't.

## What the word "diamonds" doesn't tell you

Plain and brisk:

- Not a grade.
- Not an effect.
- Not a reason to skip the label.
- Not a promise that two jars match.

Confirm on the floor: read the Total THC and Total CBD lines, the net weight and the packaging date.

## Storage

Crystals and sauce both react to heat and light. Keep them in the original child-resistant package, sealed, cool and dark, and away from kids and pets.

## Quick answers

**Are diamonds the same as isolate?** Similar idea, purified compound in solid form, but "isolate" is usually used for CBD products. Different word, different product.

**Why is some sauce darker?** Handling and age can change colour. Check the packaging date.

**Can staff explain a diamond label?** Yes. Bring questions.

## A brisk diamond glossary

| Word | Meaning |
|---|---|
| Diamonds | THCA crystals |
| Sauce | Aromatic liquid fraction |
| HTFSE | Slang for the terpene-rich liquid portion |
| Crystalline | Solid crystal form |
| THCA | The acid form of THC in raw cannabis |

These are product-description words. None of them replaces the label.

## How to compare two diamond products

1. Confirm both say cannabis extract.
2. Compare net weight.
3. Compare Total THC and Total CBD in the same units.
4. Read the ingredient lists.
5. Check packaging dates.

That's it. Five lines, same order, every time. Confirm on the floor if anything on the label doesn't make sense.

## Come by the Junction

More explainers live in the [Gas Junction guides](/guides). Store details are on our [Junction weed dispensary](/weed-dispensary-junction) page, and the [visit page](/visit) has what you need before you walk over.

THC diamonds: THCA crystals, sometimes in sauce, labelled as an extract. Gas Junction Cannabis is for adults 19 and over. Staff ask for ID from anyone who looks under 25.`;

export const DEATH_VALLEY_TITLE = "Death Valley Strain, Explained: A Place Name With a Thin Paper Trail";

export const DEATH_VALLEY_DESCRIPTION =
  "The Death Valley strain sounds dramatic, but the name points at something pretty ordinary: a real place on a map.";

export const DEATH_VALLEY_MARKDOWN = `# Death Valley Strain, Explained: A Place Name With a Thin Paper Trail

Last checked: November 11, 2026

Strain names don't come with footnotes, so somebody has to write them. Here's ours. The **Death Valley strain** sounds dramatic, but the name points at something pretty ordinary: a real place on a map. No drama required. What *is* interesting is how thin the public paper trail is behind that name, and why people keep tacking "Diesel" onto the search. Gas Junction Cannabis runs on reference tables and plain answers, so here's the glossary-style version: what the name is, what the record can and can't show, the flavour words attached to one listed cut, and how to read the label instead of the hype. Adults 19+ only.

## What is the Death Valley strain?

The Death Valley strain is a strain name whose lineage isn't well documented. No major strain database documents the parents, and Leafly has no page for it. That already tells you something: this is a name that lives more on menus than in the big strain encyclopedias.

Listings that do use a nearby name usually call it **Death Valley OG**, not simply Death Valley. Whether a menu's "Death Valley" is the same cut as that "Death Valley OG" is an open question. The words on a board can't settle it.

When a public record is this thin, unofficial write-ups tend to fill the gap. Once those write-ups get copied a few times, a guess can start to look like a settled family tree. It isn't. If a listing hands you a parent pair with full confidence and no source you can check, treat it as unverified and move on to the package in front of you.

## Where does the name Death Valley come from?

The name matches a real place: the U.S. National Park Service places Death Valley along the California–Nevada border. That's the factual part.

What we couldn't find is a breeder's statement explaining *why* the strain got that name. So we'll stop at the fact and skip the backstory. If anyone tells you the "real" story, ask for a source.

## Death Valley weed: why do people search "Death Valley Diesel strain"?

People search "Death Valley Diesel strain" because "Diesel" is a common add-on word in strain naming, not because a separate strain by that name shows up in the public record. In strain names, "Diesel" usually points to a fuel-like aroma or a Diesel-family parent. For the full rundown on fuel-type aroma slang, see our guide to [what "gas" means in weed](/resources/what-does-gas-mean-weed).

Bottom line: "Death Valley Diesel" isn't a separate strain we could find documented. It looks like search shorthand for the same name.

## What does Death Valley weed smell like?

Death Valley weed is described, in SeedFinder's breeder description for Death Valley OG, with the flavour profile **Skunky**, **Lemon Pine**, and **Hashy**.

| Flavour word | What it usually means on a description |
|---|---|
| **Skunky** | Sharp, pungent, classic cannabis funk |
| **Lemon pine** | Citrus and fresh-cut tree notes together |
| **Hashy** | Earthy, resin-like, a little spicy |

Two reminders from the Keele & Dundas walk-in:

1. **A listing describes a listing.** The package on the board had its own grow and cure.
2. **These notes belong to one listed cut.** They describe the Death Valley OG entry those words were written for, not every package that carries a Death Valley name.

## How do you read a Death Valley label?

You read a Death Valley label by skipping the name and going straight to the required lines, since Health Canada's consumer label guide lists the **strain name as optional**. A producer can print it, but nothing makes them. What's required:

| Label line | Why it matters |
|---|---|
| **Product class** | Separates flower (dried cannabis) from extracts and the rest |
| **Total THC, Total CBD** | Front panel, every time |
| **Lot number + packaging date** | Lets you match the package to its batch |
| **Brand** | Names the company responsible |
| **Storage instructions** | Temperature, light or humidity guidance |

If the strain name is the one line on the package that isn't required, it's also the one line you should lean on least. At this Junction shop, that's the useful habit for any name with a thin paper trail: trust the required lines on the jar in your hand, not a family tree you found online.

## Looking for Death Valley on the menu?

Glossary entries aren't inventory. Gas Junction Cannabis doesn't use articles to promise a strain, since the board turns over. Walk in, scan the board, and ask.

## Quick answers

**Is Death Valley the same as Death Valley OG?** Some listings use "Death Valley OG." Whether a menu's "Death Valley" is the same cut is an open question the name itself can't settle.

**Is "Death Valley Diesel" a different strain?** We couldn't find it documented as one.

**Does the name tell me what's in the package?** No. The label does.

## Check the Death Valley strain on the label at Gas Junction Cannabis

Curious about this one or any other name on the board? Gas Junction Cannabis is at 2813 Dundas St W in Toronto, near Keele St & Dundas St W. Ask to see a label and we'll read it with you, no sales script. Directions are on our [visit page](/visit). Adults 19+ only. Bring government-issued photo ID.`;

export const REEFER_TITLE = "Reefer Meaning: Three Words in One, and Only One Is About Weed";

export const REEFER_DESCRIPTION =
  "Same spelling, three completely different things: a refrigerated trailer, a heavy jacket, and an old slang word for weed.";

export const REEFER_MARKDOWN = `# Reefer Meaning: Three Words in One, and Only One Is About Weed

Last checked: 2026-12-02

Say "reefer" to a trucker and they think of a refrigerated trailer. Say it to a sailor and they might think of a heavy double-breasted jacket. Say it to almost anyone else and they think of an old slang word for weed. Same spelling, three completely different things. So what's the actual **reefer meaning** when people are talking about weed, and why did that word stick? Gas Junction Cannabis has the straight answer, no sales script: the definition, the two origin theories, and how the word sounds today. Adults 19+ only.

## What does reefer mean?

Reefer is an old slang word for cannabis, or for a joint. Merriam-Webster lists the cannabis sense as "marijuana," and adds that it can also mean a joint. Etymonline gives the joint meaning first.

So when someone uses the word, context tells you which:

- "Some reefer" usually means cannabis in general.
- "A reefer" usually means one joint.

Either way, the reefer meaning is slang. You won't see it on a label.

## The three reefers, side by side

Here's where it gets fun. The dictionary treats "reefer" as three separate words that happen to share a spelling.

| Reefer | What it is | Where it comes from | First known use (Merriam-Webster) |
|---|---|---|---|
| The jacket | A close-fitting, usually double-breasted coat of thick cloth | Tied to "reef," the sailing verb for rolling up part of a sail | 1800 (as "one that reefs") |
| The fridge | A refrigerator, or a refrigerated truck, trailer, rail car or ship | Short for "refrigerator" | 1911 |
| The weed word | Cannabis, or a joint | Probably from Mexican Spanish (see below) | 1933 |

So if you hear "the reefer's running" at a loading dock, nobody's talking about cannabis. They mean the cooling unit on a trailer.

## Why is weed called reefer?

Weed is called reefer probably because of a Mexican Spanish slang word, though one dictionary also floats a sailing theory. Here are the two ideas, side by side:

**Theory 1: a Spanish slang word.**
Merriam-Webster says the cannabis "reefer" is "probably" a modification of Mexican Spanish "grifa." Etymonline gives "grifo" and says "perhaps." Either way, the idea is a borrowed word reshaped by English speakers.

**Theory 2: a rolled-up sail.**
Etymonline also offers a second possibility: that the word comes from "reef," the sailing verb for rolling up part of a sail, because a rolled joint resembles a rolled sail. It marks this as "perhaps" too.

Neither dictionary calls it settled. We like the sail image, but we'll stick to what the sources say: likely Spanish, possibly sailing, not proven.

On dates, the sources differ a little. Etymonline puts the joint meaning in the 1920s. Merriam-Webster's first known use of the cannabis sense is 1933.

## Is reefer slang still used, or is it just old-school?

Reefer slang is still understood, but it reads as old-school. Our read is that it often comes with a wink when someone says it now (the dictionaries don't say either way). It sounds like a word from another era, because it is.

A few places you'll still run into it:

- **Older writing.** Dictionaries date the weed sense to the 1920s and 1930s.
- **Film titles.** It's even in the title of a 1930s film.
- **Jokes and period pieces.**

One place you won't see it: on a label. Labels say cannabis.

## How reefer sits next to newer slang

Slang ages. Reefer is the grandparent of the group. Newer words like "gas" describe aroma rather than the plant itself, and they come with their own confusion. Our explainer on [what gas means](/resources/what-does-gas-mean-weed) covers that one.

A quick timeline of tone, no rankings:

- **Reefer:** old-school, often ironic now.
- **Weed:** everyday and current.
- **Cannabis:** the precise, label-ready word.

## Reefer meaning, slang edition: quick answers

- **What does reefer mean?** Cannabis, or a joint, in old slang.
- **Why is weed called reefer?** Probably from Mexican Spanish "grifa/grifo." Possibly from rolled sails.
- **Is a reefer truck about weed?** No. That's a refrigerated trailer.
- **Do people still say it?** Yes. It reads as old-school.

## Ask the Keele & Dundas walk-in

That's the reefer meaning, all three versions, with the guesswork labelled as guesswork. Got another old word you want decoded? Ask us at Gas Junction Cannabis, 2813 Dundas St W in Toronto, near Keele St and Dundas St W. Confirm anything on the floor. Adults 19+ only.

Bring government-issued photo ID.
`;

export const TREES_TITLE = "Trees Meaning Weed: Why the Slang Went Botanical";

export const TREES_DESCRIPTION =
  "\"trees\" is slang for cannabis flower, and a slang source traces it to how the plant looks like a small branching tree.";

export const TREES_MARKDOWN = `# Trees Meaning Weed: Why the Slang Went Botanical

Last checked: 2026-12-09

Somebody says they've got "trees" and nobody's planting a maple. Here's the trees meaning weed people use: "trees" is slang for cannabis flower, and a slang source traces it to how the plant looks like a small branching tree. That's the whole nickname. It's visual, it's a bit old-internet to our ear, and it still shows up. Gas Junction Cannabis breaks down where it lands next to the other words at the Keele and Dundas crossroads. For adults 19+.

## What does "trees" mean?

"Trees" means cannabis flower, or cannabis in general. A dictionary entry lists "tree" as slang for marijuana and notes it's often used in the plural: "trees."

So when someone asks what does trees mean in a weed context, the short answer is: flower. Not a product category, not a grade, not a type. Just a nickname.

## Why do people call weed trees, and is it the same as flower?

People call weed trees because the cannabis plant looks like a small branching tree, and yes, in everyday use "trees" means the same thing as flower. One slang glossary spells out the resemblance as the reason for the name.

That's the key: it's a picture word. Some slang comes from history, some from sound, some from culture. "Trees" comes from looking at the plant.

### Trees, flower or bud?

Three words, one basic thing:

| Word | Tone | What it points at |
|---|---|---|
| Flower | Standard, the word on a menu | Dried cannabis flower |
| Bud | Everyday | The same, often a single piece |
| Trees | Casual slang | The same, said with a wink |

On a shelf or a menu, you'll see "flower." In conversation, any of the three can show up. None of them tells you anything about quality.

## Tree or trees: does the plural matter?

Not much. The dictionary entry for the slang sense notes it's often used in the plural, so "trees" is the form you'll hear most. "Tree" on its own works too, it just sounds a little less common. Either way, it's the same nickname.

### Does it mean the weed was grown outdoors, or that it's from a big plant?

No. "Trees" isn't a clue about where or how the plant grew, and it isn't about size. The slang source points to the look of the plant, that small branching-tree shape, and that's the whole story. Flower grown indoors or outdoors gets called "trees" all the same.

## Where does "trees" come from?

On timing, the same slang glossary puts "trees" among the newer US slang names, coming into use early in the 21st century. That makes it younger than a lot of weed slang.

If you want a word with a much longer paper trail, our page on [what "reefer" means](/resources/what-does-reefer-mean) goes the other direction: older, with real history behind it.

## Is "trees" still used?

Yes, though to our ear it reads a little old-internet now. You'll still see "trees" in captions and conversation, mostly as a playful swap for "weed" or "flower." It doesn't carry a strong vibe either way. It's just a nickname that stuck.

## Trees slang next to "gas"

Here's where people mix up their slang. "Trees" is a word for the flower itself. "Gas" is a word about how flower smells, a fuel-like aroma. Different jobs. One names the thing, the other describes it. Our breakdown of [what "gas" means in weed](/resources/what-does-gas-mean-weed) covers that one.

A quick way to keep the trees slang straight:

- **"Trees"** = the flower. A noun.
- **"Gas"** = a smell. A description.
- **"Flower"** = the standard word for the thing itself.

## How "trees" shows up in a sentence

The word works as a plain noun. A few examples of the trees slang in action:

- "Got any trees?" means "Got any flower?"
- "Grinding up some trees" means breaking up flower.
- "Trees" on its own, in a caption, usually just means weed.

Notice what it never does: it never names a type, a grow method or a grade. It's the same swap every time. Where "flower" would fit, "trees" fits.

### Is "trees" a strain or a product type?

No. "Trees" isn't a strain name and it isn't a category you'd shop by. It's slang for the flower itself. On a menu, you'll see "flower," and every product's details sit on its own label. If someone hands you a list and says "these are my trees," they're just using a nickname for the whole lot.

### Words that name the thing vs words that describe it

A lot of slang confusion clears up once you sort words into two piles:

| Pile | Examples | What they do |
|---|---|---|
| Names | Trees, reefer, flower, bud | Name the stuff itself |
| Descriptions | Gas | Describe how it smells |

"Trees" sits firmly in the first pile. That's why it can swap in for "weed" in almost any sentence. A description word like "gas" can't do that; it needs something to describe.

## What "trees" doesn't tell you

"Trees" is a nickname, nothing more. It doesn't tell you:

- What kind of flower it is.
- How it was grown.
- Anything about quality or strength.

For real information, read the package label. That's where the details actually live, not in the slang.

## Trees meaning weed: quick answers

- **What does trees mean?** Cannabis flower, or cannabis in general.
- **Why do people call weed trees?** The plant looks like a small branching tree.
- **Is trees slang still around?** Yes, mostly as a casual, playful word.
- **Trees vs flower?** Same thing; "flower" is the standard word.

## Junction talk at Keele and Dundas

That's the trees meaning weed in a nutshell: a picture word for flower, young by slang standards, still in rotation. Use it, decode it, or stick with "flower" at the counter. Either way, the Keele and Dundas walk-in speaks all three. Gas Junction Cannabis is at 2813 Dundas St W, Toronto, near Keele St and Dundas St W. Adults 19+ only.

Bring government-issued photo ID.
`;

export const REGGIE_TITLE = "Reggie Weed Meaning: The Slang Word Nobody Wants Attached to Their Bud";

export const REGGIE_DESCRIPTION =
  '"Reggie," short for "regular," is slang for ordinary, lower-grade flower.';

export const REGGIE_MARKDOWN = `# Reggie Weed Meaning: The Slang Word Nobody Wants Attached to Their Bud

Last checked: 2026-12-16

Somebody opens a bag, takes one look, and says it flat: "That's reggie." No one in the room needs a translation. The tone says it all. So here's the reggie weed meaning for anyone who missed the memo: "reggie," short for "regular," is slang for ordinary, lower-grade flower. It sits at the opposite end of the slang scale from words like "dank." It's casual, it's often teasing, and it's an opinion, not a measurement. Gas Junction Cannabis breaks the word down below, no sales script. Adults 19+ only.

## What does "reggie" mean?

"Reggie" means ordinary, everyday flower that nobody's bragging about. When someone calls bud reggie, they're saying it looks, smells or feels unremarkable to them.

Wiktionary's entry puts it simply: slang for regular marijuana, as opposed to good-quality marijuana. You'll also see it spelled "reggy." Same word, same meaning.

Quick reference:

| Word | What people mean by it |
|---|---|
| Reggie | Ordinary, unremarkable flower |
| Reggy | Alternate spelling of reggie |
| Mids | Middle of the road, between ordinary and top shelf |
| Top shelf | The words people use when they're impressed |

## What is reggie weed, and where did the word come from?

Reggie weed is flower someone considers plain or lower-grade, and the word comes from "regular," clipped down and given a friendly "-ie" ending.

That's the documented part. Wiktionary lists it as a clipping of "regular" plus "-ie," the same way English turns "barbecue" into "barbie" or "breakfast" into "brekkie." Beyond that, there's no fuller origin story we could confirm in a dictionary, so we'll leave the legends to someone else.

What we can say is how the word works:

- **It's casual.** You won't see it on a label.
- **It's often teasing.** Friends use it to rib each other about a pick.
- **It's relative.** One person's reggie is another person's "it's fine."
- **It's about first impressions.** Look, smell, feel. That's what people are reacting to.

## Where reggie sits on the slang scale

Slang for flower quality works like a ladder, and reggie sits on the bottom rung. Here's the ladder, rung by rung:

- **Reggie.** Ordinary, unremarkable, nothing to talk about.
- **Mids.** Middle of the pack. Not bad, not memorable.
- **Top shelf.** What people call flower they're impressed by.

And at the top end, you'll hear words like "dank," "gas" and "loud." Wiktionary actually lists those as the opposites of reggie. We've already unpacked one of them: our explainer on [what "gas" means](/resources/what-does-gas-mean-weed) covers where that word came from.

One thing to keep straight. Every rung on this ladder is an opinion. These are words about how flower comes across, not a lab result or a grading system.

## Reggie vs dank, what's the difference, and how do you tell?

The difference between reggie vs dank is the speaker's opinion: "reggie" means they find the flower ordinary, "dank" means they find it impressive, and you tell them apart by looking, smelling and feeling the flower yourself instead of trusting the slang.

| | Reggie | Dank |
|---|---|---|
| What the speaker means | Unremarkable | Impressive |
| Tone | Dismissive, teasing | Excited, approving |
| What it's based on | Look, smell, feel | Look, smell, feel |
| Is it a measurement? | No | No |

So how do you tell for yourself? Skip the slang and use your senses:

1. **Look.** Is the bud intact, with a visible frosty coat of trichomes, or crumbly and dull?
2. **Smell.** Is there a clear aroma when you open it, or barely anything?
3. **Feel.** Does it break apart with a little give, or crumble to dust?
4. **Read the label.** Labels carry the facts slang never will.

Our [weed flower guide](/resources/weed-flower-guide) walks through looking at flower without the jargon.

## What does reggie mean in a sentence?

Here's what "reggie" sounds like in the wild, so you can spot it:

- "Nah, that's reggie." (Translation: not impressed.)
- "It's a bit reggie, but it's fine." (Translation: ordinary, no complaints.)
- "Don't call it reggie, it's mids at least." (Translation: a friendly argument.)

Notice it's almost never said with a straight face. Reggie is a word for ribbing, not a review.

## How reggie is different from other words we've covered

Plenty of slang words for cannabis are just names for the plant. "Reefer," for example, is an old name for cannabis itself, which we covered in [what "reefer" means](/resources/what-does-reefer-mean). "Reggie" is different. It's not a name for weed. It's a judgment about it. That's the key thing to remember.

## Quick answers on the reggie weed meaning

- **Reggie weed meaning in one line?** Slang for ordinary, lower-grade flower.
- **Where does "reggie" come from?** A clipping of "regular."
- **Is reggie an official grade?** No. It's an opinion.
- **What is reggie weed's opposite?** Wiktionary lists "dank," "gas" and "loud" as its opposites.

## Talk it over at Keele and Dundas

Now you've got the reggie weed meaning, the slang scale and a better way to judge flower than any single word. Want to talk it through in person? Gas Junction Cannabis is at 2813 Dundas St W, near Keele St and Dundas St W. Come by and we'll keep it straight with you. Adults 19+ only.

Bring government-issued photo ID.
`;

export const RESOURCE_PAGES: ResourcePage[] = [
  {
    slug: "",
    title: "Gas Junction Cannabis Resources",
    seoTitle: "Gas Junction Cannabis Resources | The Junction Menu and Visit Guides",
    description:
      "Gas Junction Cannabis resource pages for The Junction shoppers, with local visit planning, menu guidance, flower tier pricing, value shopping, pre-roll tips, and Native smokes prices.",
    eyebrow: "The Junction Resource Hub",
    intro:
      "A useful stop before the stop. These Gas Junction Cannabis resources keep The Junction, Dundas St W, Keele, High Park North, Junction Triangle, Bloor West Village, Runnymede, and Annette Street shoppers pointed at the right product category.",
    cards: [
      ...hubCards,
      {
        title: CONCENTRATES_GLOSSARY_TITLE,
        href: "/resources/cannabis-concentrates-glossary",
        text: CONCENTRATES_GLOSSARY_DESCRIPTION,
      },
    ],
    sections: [
      {
        heading: "Built Around The Junction Shopper",
        body:
          "Gas Junction Cannabis sits at 2813 Dundas St W, so the resource section is organized around how local shoppers actually move: check the homepage or how-to-get-here page, pick the category, compare the right shelf, then head in with fewer tabs open.",
        bullets: [
          "Use the homepage or /visit for store address, hours, and how to get here.",
          "Use /resources/menu-guide when you are choosing between categories.",
          "Use /resources/native-smokes when cigarettes, Backwoods, grabba, or pouches are part of the same stop.",
        ],
      },
      {
        heading: "Hours And Local Intent",
        body:
          "The listed store hours are 24 hours daily. That makes the resource hub useful for Junction-area visit planning at any time of day.",
      },
    ],
  },
  {
    slug: "junction-visit-guide",
    title: "The Junction Weed Dispensary Visit Guide",
    seoTitle: "The Junction Weed Dispensary Visit Guide | Gas Junction Cannabis",
    description:
      "A local visit guide for Gas Junction Cannabis at 2813 Dundas St W in The Junction, with nearby Toronto areas, menu shortcuts, hours, and shopping paths.",
    eyebrow: "Visit Guide",
    intro:
      "Use this page when the search starts local: weed dispensary in The Junction, cannabis near Keele & Dundas, or a late stop near High Park North, Junction Triangle, Runnymede, Annette, or Bloor West Village.",
    cards: [
      {
        title: "Weed Dispensary in The Junction",
        href: "/weed-dispensary-junction",
        text: "Neighbourhood weed-dispensary owner for the Keele & Dundas walk-in.",
      },
      {
        title: "How to Get Here",
        href: "/visit",
        text: "Transit, parking, and landmark notes for 2813 Dundas St W.",
      },
      {
        title: "Menu Guide",
        href: "/resources/menu-guide",
        text: "Choose flower, pre-rolls, edibles, vapes, concentrates, accessories, or cigarettes first.",
      },
      {
        title: "Value Guide",
        href: "/resources/value-guide",
        text: "Fast help for budget weed, cheap weed, and affordable flower comparisons.",
      },
      {
        title: "Cannabis Dispensary and Weed Dispensary Guide",
        href: "/resources/cannabis-dispensary-vs-weed-dispensary",
        text: "Learn how common dispensary and near-me wording can describe related local searches.",
      },
    ],
    sections: [
      {
        heading: "Address Anchor",
        body: [
          "Gas Junction Cannabis is listed at 2813 Dundas St W, Toronto, ON M6P 1Y6. Keep that address as the anchor, then use the menu categories to decide whether this trip is about flower, pre-rolls, edibles, THC vapes, concentrates, accessories, or cigarettes.",
          "That listed counter is the [weed dispensary in the Junction](/weed-dispensary-junction).",
        ],
      },
      {
        heading: "Neighborhood Shopping Notes",
        body: [
          "The Junction page should catch shoppers who describe the area in different ways. This guide naturally helps shoppers around Dundas St W, Keele, High Park North, Junction Triangle, Bloor West Village, Runnymede, and Annette Street without turning the page into a keyword wall.",
          "When a walk-in is not the plan, [cannabis delivery in the Junction](/cannabis-delivery-junction) is the neighbourhood delivery page for this shop.",
        ],
        bullets: [
          "The Junction and Dundas St W for the core local search.",
          "Keele and High Park North for nearby direction-based searches.",
          "Junction Triangle, Runnymede, Bloor West Village, and Annette Street for nearby shopping trips.",
        ],
      },
      {
        heading: "Best First Click",
        body: [
          "If you are not sure what to buy yet, do not start deep inside an item page. Start with the menu guide, then choose the shelf. If the visit is mostly about current store details, use the homepage or how-to-get-here page first.",
          "Adults 19+ who want nicotine devices can start with the [vape shop in the Junction](/vape-shop-the-junction). Nicotine is addictive.",
        ],
      },
    ],
  },
  {
    slug: "menu-guide",
    title: "Gas Junction Cannabis Menu Guide",
    seoTitle: "Gas Junction Cannabis Menu Guide | Flower, Vapes, Edibles, Pre-Rolls",
    description:
      "A category-guided menu guide for Gas Junction Cannabis shoppers comparing flower tiers, pre-rolls, edibles, THC vapes, concentrates, accessories, and cigarettes.",
    eyebrow: "Menu Guide",
    intro:
      "The cleanest way to shop the Gas Junction Cannabis menu is to choose the section first. Flower shoppers need tier logic. Pre-roll shoppers need format logic. Cigarette shoppers need brand and price notes. Treat each category like its own shelf.",
    cards: menuCards,
    sections: [
      {
        heading: "Pick The Shelf, Then Compare",
        body:
          "Start with the category that matches the trip. Flower should be compared by tier and bundle math. Pre-rolls should be compared by format. Edibles, vapes, concentrates, and accessories should be checked by product note and current listing.",
        bullets: [
          "Flower: compare Exotic, Premium, AAA+, AA, and Budget.",
          "Pre-rolls: compare singles, packs, infused options, and posted notes.",
          "Cigarettes: compare brand, full/light/menthol style, and posted price.",
        ],
      },
      {
        heading: "Use The Local Page For The Store Details",
        body:
          "The menu guide is for deciding what to shop. The homepage and how-to-get-here page cover address, hours, and local visit planning.",
      },
    ],
  },
  {
    slug: "cannabis-dispensary-vs-weed-dispensary",
    title: "What Does “Dispensary Near Me” Mean in a Cannabis Search?",
    seoTitle: "Weed vs Cannabis Dispensary | Gas Junction Cannabis Toronto",
    description:
      "Learn the difference between cannabis dispensary, weed dispensary and cannabis store terminology, plus how near-me searches relate in Toronto.",
    eyebrow: "Gas Junction Cannabis · Toronto",
    intro:
      "People looking for a nearby cannabis business do not all use the same words. One person may search “cannabis dispensary near me,” another may type “weed dispensary near me,” and someone else may shorten the search to “dispensary near me.” The phrases are different, but the local goal is often very similar: identify a nearby business and then confirm accurate store information.",
    cards: [],
    sections: [
      {
        heading: "Why “Dispensary Near Me” Matters",
        body: [
          "The phrase “near me” signals that location matters. The searcher is not only learning about cannabis terminology; they are trying to identify a nearby place.",
          "Longer versions such as “cannabis dispensary near me” and “weed dispensary near me” make the cannabis context explicit. The shorter “dispensary near me” removes the modifier but keeps strong local intent.",
        ],
      },
      {
        heading: "Local Context for Toronto",
        body:
          "Gas Junction Cannabis serves adults 19+ in Toronto. The terminology in this guide helps explain common local searches without changing the practical store information visitors need.",
        link: {
          title: "For store information and details about visiting Gas Junction Cannabis, see the homepage and how-to-get-here page.",
          href: "/visit",
          text: "Gas Junction Cannabis Toronto weed dispensary information",
        },
      },
    ],
    faqHeading: "Frequently Asked Questions",
    faqs: [
      {
        question: "Is a weed dispensary different from a cannabis dispensary?",
        answer: "Usually the main difference is wording. Cannabis is the more formal term, while weed is common conversational language.",
      },
      {
        question: "Does “dispensary near me” include cannabis dispensaries?",
        answer: "In a cannabis-related search context, people commonly use the shorter phrase to look for a nearby cannabis dispensary.",
      },
      {
        question: "Is “cannabis store near me” related?",
        answer: "Yes. Cannabis store is another common way to describe a nearby cannabis retail business.",
      },
      {
        question: "Do closely related search phrases need separate pages?",
        answer: "No. One useful guide can explain related wording clearly, while the homepage and how-to-get-here page provide practical store and visit information.",
      },
    ],
  },
  {
    slug: "weed-flower-guide",
    title: "Gas Junction Weed & Flower Tier Guide",
    seoTitle: "Weed & Flower Tier Guide Toronto | Gas Junction Cannabis",
    description:
      "Explore Gas Junction Cannabis flower collections including Exotic Weed, Premium Weed, AAA+ Weed, AA Weed and Budget Weed, with links to each dedicated tier.",
    eyebrow: "Gas Junction Cannabis · Weed & Flower",
    intro:
      "Gas Junction Cannabis brings together five Weed flower collections for shoppers who want to compare different parts of the selection: Exotic Weed, Premium Weed, AAA+ Weed, AA Weed and Budget Weed. Explore the collections that interest you, or begin on the homepage before narrowing your browsing.",
    cards: flowerCards,
    sections: [
      {
        heading: "Explore Five Weed Flower Collections",
        body:
          "The five collections give shoppers different parts of the Gas Junction Cannabis flower selection to explore. Start with one that interests you or compare several before narrowing your browsing.",
        bullets: [
          "Explore Exotic Weed, Premium Weed and AAA+ Weed.",
          "Browse AA Weed and Budget Weed.",
          "Explore the Gas Junction Cannabis homepage for a broader starting point.",
        ],
      },
      {
        heading: "Weed, Cannabis and Flower at Gas Junction Cannabis",
        body:
          "Weed, cannabis, bud and flower are common terms shoppers use while browsing dispensary selections. Gas Junction Cannabis uses those terms naturally while keeping the five flower collections easy to distinguish.",
      },
      {
        heading: "Compare the Collections That Interest You",
        body:
          "You can move between Exotic Weed, Premium Weed, AAA+ Weed, AA Weed and Budget Weed and explore the information presented within each collection before deciding where to continue.",
      },
    ],
  },
  {
    slug: "value-guide",
    title: "Gas Junction Value Weed Guide",
    seoTitle: "Gas Junction Value Weed Guide | Cheap Weed Near The Junction",
    description:
      "A value shopping guide for Gas Junction Cannabis near The Junction, covering Budget, AA, AAA+, 6g deals, and affordable weed menu sections.",
    eyebrow: "Value Guide",
    intro:
      "Value shopping does not have to mean scrolling the whole store. At Gas Junction Cannabis, start with Budget, AA, and AAA+ if the search is cheap weed, budget weed, or affordable flower near The Junction.",
    cards: [
      {
        title: "Budget Flower",
        href: "/budget-weed",
        text: "$3/g for the lowest posted flower lane.",
      },
      {
        title: "AA Flower",
        href: "/aa-weed",
        text: "$4/g for a simple value shelf.",
      },
      {
        title: "AAA+ Flower",
        href: "/aaa-weed",
        text: "$10/g, 3g for $20, or 6g for $30 where listed.",
      },
      {
        title: "Flower Tier Guide",
        href: "/resources/weed-flower-guide",
        text: "Use this if the 3g and 6g math matters.",
      },
    ],
    sections: [
      {
        heading: "Start Low, Then Move Up",
        body:
          "If the goal is value, start at Budget and AA. If you want a step up while still watching spend, check AAA+ and its 6g-for-$30 tier deal before jumping into Premium or Exotic.",
      },
      {
        heading: "Value Depends On The Trip",
        body:
          "A quick pre-roll stop, a flower restock, and a mixed menu visit do not need the same path. Use the category pages first so the value comparison stays clean.",
      },
    ],
  },
  {
    slug: "pre-roll-guide",
    title: "Gas Junction Pre-Roll and Quick Trip Guide",
    seoTitle: "Gas Junction Pre-Roll Guide | The Junction Cannabis Menu Tips",
    description:
      "A quick-trip guide for Gas Junction Cannabis pre-roll shoppers, with category shortcuts for pre-rolls, flower, edibles, vapes, and concentrates.",
    eyebrow: "Quick Trip",
    intro:
      "Pre-roll shoppers usually want a faster path than flower shoppers. Use this guide when the goal is ready-to-smoke options, a quick stop near The Junction, or a small add-on beside another category.",
    cards: [
      {
        title: "Pre-Rolls",
        href: "/items/prerolls",
        text: "Open the current pre-roll category.",
      },
      {
        title: "Flower Tiers",
        href: "/resources/weed-flower-guide",
        text: "Switch here if the visit turns into loose flower instead.",
      },
      {
        title: "Menu Guide",
        href: "/resources/menu-guide",
        text: "Use this if the stop includes edibles, vapes, concentrates, or accessories.",
      },
    ],
    sections: [
      {
        heading: "Keep Pre-Rolls Separate From Flower",
        body:
          "Pre-rolls are not the same decision as loose flower. Compare the format, pack size, posted notes, and current price in the pre-roll category instead of dragging flower-tier logic into every choice.",
      },
      {
        heading: "Good For Mixed Stops",
        body:
          "If someone is coming from Dundas St W, Keele, or High Park North for a mixed stop, pre-rolls can be handled as a clean second lane after flower, edibles, THC vapes, or concentrates.",
      },
    ],
  },
  {
    slug: "native-smokes",
    title: "Gas Junction Native Smokes Price Guide",
    seoTitle: "Gas Junction Native Smokes Prices | Cigarettes, Backwoods, Grabba",
    description:
      "Gas Junction Cannabis Native smokes resource with cigarette brands and listed prices for Canadian, Putters, Canadian Goose, Nexus, Time, Backwoods, grabba, and pouches.",
    eyebrow: "Native Smokes",
    intro:
      "This page gives cigarette shoppers a real starting point instead of a vague category guide. Gas Junction Cannabis listings include $25 cigarette options, Backwoods, grabba, grabba shaker, nicotine pouches, and 10 x Premium Mix Cigarettes.",
    cards: cigaretteCards,
    sections: [
      {
        heading: "$25 Cigarette Brand List",
        body:
          "The cigarette menu lists Canadian Lights, Canadian Full, Putters, Canadian Goose Full, Canadian Goose Lights, Canadian Classics Original, Canadian Classics Silver, Rolled Gold Lights, Nexus Full, Nexus Lights, and Time Full at $25.",
        bullets: [
          "Canadian Lights - $25",
          "Canadian Full - $25",
          "Putters - $25",
          "Canadian Goose Full - $25",
          "Canadian Goose Lights - $25",
          "Canadian Classics Original - $25",
          "Canadian Classics Silver - $25",
          "Rolled Gold Lights - $25",
          "Nexus Full - $25",
          "Nexus Lights - $25",
          "Time Full - $25",
        ],
      },
      {
        heading: "Backwoods, Grabba, And Pouches",
        body:
          "The menu also lists Nicotine Pouches with Velo, Pablo, and Killa at $20; Grabba at $5; Grabba Shaker RedRose / Red Herring at $19; Backwoods Assorted Flavors listed $20-$25; New Backwoods Flavors at $25; and 10 x Premium Mix Cigarettes at $3.",
      },
      {
        heading: "Confirm Before The Trip",
        body:
          "Cigarette inventory and flavor mix can move fast. Use the cigarette category for the latest public path, then confirm in store when one exact brand, full/light style, or flavor matters.",
      },
    ],
  },
  {
    slug: "native-smokes/native-cigarettes-guide",
    title: "Gas Junction Native Cigarettes Brand Guide",
    seoTitle: "Gas Junction Native Cigarettes Guide | $25 Brand List",
    description:
      "A detailed Native cigarettes brand guide for Gas Junction Cannabis, including $25 cigarette listings and add-on smoke category prices.",
    eyebrow: "Native Cigarettes",
    intro:
      "If the trip includes cigarettes, start with the brand list and price point first. The Gas Junction Cannabis cigarette category gives the clearest path for Canadian, Putters, Canadian Goose, Canadian Classics, Nexus, Rolled Gold, Time, Backwoods, grabba, and pouches.",
    cards: [
      {
        title: "Cigarette Category",
        href: "/items/cigarettes",
        text: "Open the current cigarette category.",
      },
      {
        title: "Native Smokes Overview",
        href: "/resources/native-smokes",
        text: "Return to the shorter price guide.",
      },
      {
        title: "Visit Guide",
        href: "/resources/junction-visit-guide",
        text: "Plan the local Junction stop.",
      },
    ],
    sections: [
      {
        heading: "Brand Names To Check",
        body:
          "The $25 cigarette shelf includes Canadian Lights, Canadian Full, Putters, Canadian Goose Full, Canadian Goose Lights, Canadian Classics Original, Canadian Classics Silver, Rolled Gold Lights, Nexus Full, Nexus Lights, and Time Full.",
      },
      {
        heading: "Add-On Smoke Items",
        body:
          "Gas Junction also lists Nicotine Pouches with Velo, Pablo, and Killa at $20, Grabba at $5, Grabba Shaker RedRose / Red Herring at $19, Backwoods Assorted Flavors at $20-$25, New Backwoods Flavors at $25, and 10 x Premium Mix Cigarettes at $3.",
      },
      {
        heading: "Keep Cannabis And Cigarettes Organized",
        body:
          "If the same visit includes flower, pre-rolls, edibles, vapes, or concentrates, handle cigarettes as a separate lane. It makes the menu easier and keeps the page useful for both cannabis shoppers and Native smokes shoppers.",
      },
    ],
  },
  {
    slug: "resource-centre-launch",
    title: "Gas Junction Resource Guide Refresh",
    seoTitle: "Gas Junction Resource Guide Refresh | Local Menu Guides",
    description:
      "Gas Junction Cannabis resource guide refresh with local Junction visit planning, menu guide pages, flower tier pricing, value shopping, and Native smokes prices.",
    eyebrow: "Resource Update",
    intro:
      "The resource centre has been rebuilt around real shopping trips: local visit planning, category-guided menu browsing, flower tier math, value shopping, quick pre-roll trips, and cigarette price notes.",
    cards: hubCards,
    sections: [
      {
        heading: "What Changed",
        body:
          "The resources are now specific to Gas Junction Cannabis and The Junction instead of reading like a copied store template. They support the homepage visit hub, menu categories, flower tiers, and cigarette category without replacing any of those pages.",
      },
      {
        heading: "What Stayed Protected",
        body:
          "The important SEO paths stay intact: /, /visit, /resources, /resources/menu-guide, /resources/weed-flower-guide, /resources/value-guide, /resources/pre-roll-guide, /resources/native-smokes, and /resources/native-smokes/native-cigarettes-guide.",
      },
    ],
  },
  {
    slug: "cannabis-concentrates-glossary",
    title: CONCENTRATES_GLOSSARY_TITLE,
    seoTitle: CONCENTRATES_GLOSSARY_TITLE,
    description: CONCENTRATES_GLOSSARY_DESCRIPTION,
    eyebrow: "",
    intro: CONCENTRATES_GLOSSARY_DESCRIPTION,
    cards: [],
    sections: [],
    markdown: CONCENTRATES_GLOSSARY_MARKDOWN,
    dateModified: "2026-09-30",
  },
  {
    slug: "what-does-gas-mean-weed",
    title: GAS_WEED_TITLE,
    seoTitle: GAS_WEED_TITLE,
    description: GAS_WEED_DESCRIPTION,
    eyebrow: "",
    intro: GAS_WEED_DESCRIPTION,
    cards: [],
    sections: [],
    markdown: GAS_WEED_MARKDOWN,
    dateModified: "2026-10-29",
  },
  {
    slug: "what-are-thc-diamonds",
    title: THC_DIAMONDS_TITLE,
    seoTitle: THC_DIAMONDS_TITLE,
    description: THC_DIAMONDS_DESCRIPTION,
    eyebrow: "",
    intro: THC_DIAMONDS_DESCRIPTION,
    cards: [],
    sections: [],
    markdown: THC_DIAMONDS_MARKDOWN,
    dateModified: "2026-11-12",
  },
  {
    slug: "death-valley-strain",
    title: DEATH_VALLEY_TITLE,
    seoTitle: DEATH_VALLEY_TITLE,
    description: DEATH_VALLEY_DESCRIPTION,
    eyebrow: "",
    intro: DEATH_VALLEY_DESCRIPTION,
    cards: [],
    sections: [],
    markdown: DEATH_VALLEY_MARKDOWN,
    dateModified: "2026-11-19",
  },
  {
    slug: "what-does-reefer-mean",
    title: REEFER_TITLE,
    seoTitle: REEFER_TITLE,
    description: REEFER_DESCRIPTION,
    eyebrow: "",
    intro: REEFER_DESCRIPTION,
    cards: [],
    sections: [],
    markdown: REEFER_MARKDOWN,
    dateModified: "2026-12-07",
  },
  {
    slug: "what-does-trees-mean-weed",
    title: TREES_TITLE,
    seoTitle: TREES_TITLE,
    description: TREES_DESCRIPTION,
    eyebrow: "",
    intro: TREES_DESCRIPTION,
    cards: [],
    sections: [],
    markdown: TREES_MARKDOWN,
    dateModified: "2026-12-14",
  },
  {
    slug: "what-does-reggie-mean-weed",
    title: REGGIE_TITLE,
    seoTitle: REGGIE_TITLE,
    description: REGGIE_DESCRIPTION,
    eyebrow: "",
    intro: REGGIE_DESCRIPTION,
    cards: [],
    sections: [],
    markdown: REGGIE_MARKDOWN,
    dateModified: "2026-12-21",
  },
];

export const RESOURCE_HOME = RESOURCE_PAGES[0];

export function getResourcePage(slug: string) {
  const cleanSlug = slug.replace(/^\/+|\/+$/g, "");
  return RESOURCE_PAGES.find((page) => page.slug === cleanSlug);
}
