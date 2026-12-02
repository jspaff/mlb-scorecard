---
name: MLB Scorecard
description: A live MLB scorebook kept under Fenway's Green Monster.
colors:
  monster-green: "#54796d"
  scorebook-board: "#3b4336"
  board-rule: "#545e4d"
  scorekeeper-cream: "#f3ecdb"
  frame-cream: "#fdf8ee"
  faded-cream: "#c3c8bb"
  pennant-gold: "#d9a91a"
  brick-red: "#e0604a"
  brick-red-text: "#f59a87"
  brick-shadow: "#5c4038"
  brick-ink: "#141a15"
  scoreboard-lamp-green: "#3fae56"
  scoreboard-panel: "#33422e"
  weathered-sage: "#7d8577"
typography:
  display:
    fontFamily: "Oswald, sans-serif"
    fontSize: "44px"
    fontWeight: 600
    lineHeight: 1.05
  headline:
    fontFamily: "Oswald, sans-serif"
    fontSize: "20px"
    fontWeight: 500
    lineHeight: 1.3
  stat:
    fontFamily: "Oswald, sans-serif"
    fontSize: "44px"
    fontWeight: 600
    lineHeight: 1.45
    fontFeature: "tnum"
  title:
    fontFamily: "Oswald, sans-serif"
    fontSize: "16px"
    fontWeight: 500
    lineHeight: 1.3
  body:
    fontFamily: "Overpass, sans-serif"
    fontSize: "13px"
    fontWeight: 600
    lineHeight: 1.5
  data:
    fontFamily: "Overpass, sans-serif"
    fontSize: "12px"
    fontWeight: 700
    fontFeature: "tnum"
  label:
    fontFamily: "Overpass, sans-serif"
    fontSize: "10px"
    fontWeight: 700
    letterSpacing: "0.08em"
  notation:
    fontFamily: "Special Elite, monospace"
    fontSize: "14px"
    fontWeight: 400
rounded:
  none: "0px"
  slot: "2px"
  dot: "50%"
spacing:
  hairline: "4px"
  tight: "10px"
  gutter: "18px"
  section: "22px"
components:
  sheet:
    backgroundColor: "{colors.scorebook-board}"
    textColor: "{colors.scorekeeper-cream}"
    rounded: "{rounded.none}"
    padding: "18px"
  nameplate:
    backgroundColor: "#4a5143"
    textColor: "{colors.scorekeeper-cream}"
    typography: "{typography.data}"
    rounded: "{rounded.none}"
    padding: "2px 7px"
  nameplate-hover:
    backgroundColor: "{colors.pennant-gold}"
    textColor: "{colors.scorebook-board}"
  stat-slot:
    backgroundColor: "rgba(0, 0, 0, 0.22)"
    textColor: "{colors.scorekeeper-cream}"
    typography: "{typography.stat}"
    rounded: "{rounded.slot}"
  stat-slot-elite:
    textColor: "{colors.pennant-gold}"
  award-plate:
    textColor: "{colors.pennant-gold}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "4px 7px 3px"
  award-count:
    backgroundColor: "{colors.pennant-gold}"
    textColor: "{colors.scorebook-board}"
    padding: "1px 5px 0"
  tab:
    textColor: "{colors.faded-cream}"
    typography: "{typography.label}"
    padding: "9px 10px 8px"
  tab-active:
    textColor: "{colors.scorekeeper-cream}"
  segmented-toggle:
    backgroundColor: "{colors.scorebook-board}"
    textColor: "{colors.faded-cream}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "7px 12px"
  segmented-toggle-active:
    backgroundColor: "rgba(217, 169, 26, 0.15)"
    textColor: "{colors.scorekeeper-cream}"
  field-select:
    backgroundColor: "{colors.scorebook-board}"
    textColor: "{colors.scorekeeper-cream}"
    typography: "{typography.title}"
    rounded: "{rounded.none}"
    padding: "7px 26px 7px 10px"
  status-plate:
    backgroundColor: "{colors.scorebook-board}"
    textColor: "{colors.scorekeeper-cream}"
    rounded: "{rounded.none}"
    padding: "16px 18px"
---

# Design System: MLB Scorecard

## Overview

**Creative North Star: "The Fenway Scorebook"**

A fan's paper scorebook, kept under the Green Monster. Every surface is either the Monster-green wall (the frame around everything), the dark board pages laid on it (sheets), or the cream ink a scorekeeper writes with. The game is told in scorebook notation: diamonds per plate appearance, play codes like 6-3 and F8, and fielder sequences. The rest of the app, from leaderboards to profiles and game logs, is kept with the same pencil.

The mood is precise, spare and scorekeeper-like. The old-ballpark character lives in the type, the notation and a few physical scoreboard parts, not in ornament. Numbers carry the page; captions, legends and helper text are left out because these readers know baseball. Color is rationed: cream for everything that is simply true, gold for the scoreboard's trim and for what is excellent, and brick red only for outs and runs against.

Components split by role. Data and identity get physical scoreboard parts: recessed number slots, pegged nameplates and award plates. Controls and navigation stay quiet: thin rules, soft labels and square segments that recede until touched.

**Key Characteristics:**
- Monster-green frame, dark board sheets, cream ink. Three layers, always in that order.
- Square corners everywhere except the 2px recessed slot and round data dots.
- Condensed Oswald for names and numbers; small-caps Overpass for every label.
- Gold does two jobs: trim in the scheme (kickers, active and focus rules), and earned in the data (elite rank, quality start, award).
- Zeros left blank in tables, so the cells that carry ink are the ones that happened.

## Colors

A three-layer palette of wall, board and ink, with two spare signal colors.

### Primary
- **Monster Green**: the frame. It's the page background behind every sheet and the PWA theme color, matching Fenway's Green Monster. It is binding and never changes. Contrast is solved by what sits on it.

### Secondary
- **Pennant Gold**: the scheme's accent and its one positive signal. As trim it paints kickers, the active tab and segment rules, the rule under the pitcher on the mound, focus rings and the jersey number. In the data it marks award plates, a skill score of 90 or more (or a Defense-tab stat in the top 10% of qualified players), a made 5-star catch, quality starts, a walk-off or grand slam, RBI dots and hits on the spray chart.

### Tertiary
- **Brick Red**: the out and the run against. It fills strikeout diamonds, out ticks and a runner-out tag (lettered in **Brick Ink**, a near-black, since the board's own ink is only 2.9:1 on it). Its text-only tint, **Brick Red Text**, is lighter for small type on the board, where the fill color is too dark to read (runs allowed, strikes).

### Neutral
- **Scorebook Board**: sheets, modals, plates and inputs; the dark page the scorebook is written on.
- **Board Rule**: hairlines, table rules, input borders and slot edges.
- **Scorekeeper Cream**: primary text and ink on the board.
- **Frame Cream** (`#fdf8ee`): the same ink a shade brighter, for text sitting straight on the Monster green (the tab labels, the profile's back link), where Scorekeeper Cream is only 4.1:1. It clears 4.5:1.
- **Faded Cream**: secondary text on the board (labels, column heads, inactive controls, PA counts). It is never used on the frame, where it fails contrast.
- **Weathered Sage**: muted data fills, such as a non-quality start on the Starts chart.
- **Scoreboard Panel** and **Scoreboard Lamp Green**: the live game's scoreboard panel and its lit count lamps. Lamp green is only ever a lamp on that board; a game being live is marked in gold.

### Named Rules
**The Monster Stays Rule.** The frame is Monster Green and never darkens or shifts. Text on the frame is Frame Cream, the brighter cream. Small or secondary text belongs on a board plate, not directly on the wall.

**The Two Golds Rule.** Gold has two jobs, and they don't mix. As trim it is simply part of the scheme, like the paint on a scoreboard: kickers, the active tab and segment rules, focus rings, the jersey number, the wash on the user's own team's boxes. In the data it is earned: a number, dot, lamp or mark turns gold only for excellence or a positive event (top 10% of that season's qualified pool, a quality start, an award, a hit, an RBI, a made 5-star catch). Trim never reaches into the data: a value is never gold just to lead the eye, so a "lead stat" stays cream.

**The Half-Game Rule.** Games back are written in halves everywhere, as the Monster hangs them: "4½", "½", "11", never "4.5" or "11.0"; a wild-card team ahead of the line is "+3". The standings tables mark the leader with a dash; the Team tab's Monster board leaves the leader's plate empty.

**The Separator Rule.** Words and figures are set apart by the job they do, never by a middle dot. A pipe splits the parts of an identity or a heading (Seattle Mariners | CF, Home Run | Rafael Flores Jr., 7.0 IP 0 ER 8 K | QS); a comma runs a stat line (1-4, 1 RBI); a plain or wide space sits between a date and opponent, a team and inning, or a time and the weather; a title is reworded rather than split (Mets Pitching). The middle dot belongs to scorebook notation alone, inside the diamond and the double-play codes (6·3, 6·4·3).

**The Month Rule.** A month is written one way everywhere (a heading's dateline, which spells it out, aside): three letters (May, Jun, Sep), a merged pair with a slash (Mar/Apr, Sep/Oct), capitals where the label is painted (MAR/APR 2026).

**The Blank Zero Rule.** In short stat lines that are mostly zeros (a game log, a single game's line, a team's per-player stats), a zero count is left blank, never written as 0, so the cells that carry ink are the ones that happened. Season leaderboards like the Players list, where zeros are rare, write them. The other exceptions are pairs read aloud ("0-4" H-AB, an inning pitched), a linescore or big-number summary, where a blank would read as missing, and a zero that is the achievement (a starter's 0 ER or 0 BB on the Highlights tab).

### Written Forms
One spelling per thing, everywhere. A new screen takes these, never a second form.

| Thing | Written | Never |
|---|---|---|
| Strikeouts | K | SO |
| Half-inning | ▲ 7th, ▼ 7th, Mid 7th; in a still or tile, ▲8 | Top 7th, Bottom 7th, Bot, T7/B7 |
| A live game's state | its inning, as above | "Live", a lamp |
| A finished game | Final; F/10 for extra innings | Game over, FINAL/10 |
| Dates | Sep 20 in rows, tiles, kickers and pickers; Sun, Sep 20 where the day matters (an upcoming game); Sep 20, 2019 for a debut. A date that heads a page or popup is a dateline: Sunday, September 20, with the year when it isn't this year (Friday, September 20, 2019). Always in English, from the app's own names, whatever the phone's locale | 20 Sep, a locale's "Sept", a full month outside a dateline |
| Times | 7:05 PM, in the reader's time zone; a game not yet started says First pitch 7:05 PM (the picker already has the date) | 19:05, First pitch: Sep 20, 7:05 PM |
| Months | per the Month Rule (Mar/Apr, May, Sep/Oct) | March/April, Mar–Apr |
| Games back | per the Half-Game Rule (4½, ½, +3) | 4.5, 11.0 |
| Records and scores | 62-100, 3-2 (a hyphen) | 62–100, 62 - 100 |
| A batter's game | 1-4, HR, 2 RBI (H-AB first, then what happened) | 1 for 4 |
| Innings pitched | 6.1 | 6⅓ |
| Teams | the three-letter code in boxes, strips, the schedule and the line score; the nickname as a card or row's name | city names alone |
| Separators | per the Separator Rule | a middle dot outside notation |

## Typography

**Display Font:** Oswald (with sans-serif)
**Label/Data/Body Font:** Overpass (with sans-serif)
**Notation Font:** Special Elite (with monospace)

**Character:** Oswald is the condensed scoreboard numeral and the player's name on their plate. Overpass is the stenciled label and the box-score figure. Special Elite is the scorekeeper's typewritten notation inside each diamond. Overpass also carries the rare running text (a play written out, a recap headline, an injury note) in sentence case, so the app has three faces and every sentence reads in the same voice as the board around it.

### Hierarchy
- **Display** (Oswald 600, 44px on wide sheets, 24px on narrow, 1.05): player names on the profile.
- **Oswald ramp:** every Oswald size is one of six steps -- **14** (small names, controls), **16** (names in rows, vitals), **20** (card titles, secondary numbers), **24** (big values in tiles, ranks, totals on a phone), **30** (a phone's headline numbers, totals on a wide sheet), **44** (a wide sheet's names, scores and record). Cards that scale with their container (`cqw`/`clamp`) are the only exception.
- **Stat** (Oswald 600, 44px / 30px narrow, tabular figures): numbers in recessed slots on the Defense tab and the Overview's skill scores.
- **Headline** (Oswald 500, 20px / 16px narrow): team and position line under a name. The position is a step softer than the team.
- **Title** (Oswald 500, 16px): vitals values, select values, card summaries.
- **Data** (Overpass 600–700, tabular figures) on three sizes: **12px** for table cells, game-log rows, splits and pitch lines; **11px** for secondary data under or beside it (the stat under a skill score, a rank's value, chart axis ends, card meta); **13px** for data that stands alone (a score box's runs, the batting-order slot). The one exception is a table squeezed under 340px, which drops to 11px to fit.
- **Section title** (Overpass 800, 11.5px, 0.12em, uppercase, Scorekeeper Cream, under a 2px rule of cream at 35%): every section heading on a sheet or in a popup, one step above the subheads beneath it. Never gold: the page's gold is left to kickers, active rules and the data that earns it.
- **Label** (Overpass 800, uppercase, 0.05–0.12em tracking) on three sizes only: **9px** for tight column heads, tags, tile dates and card kickers; **10px** for painted labels, vitals, subheads, award plates and text links; **11px** for positions and in-sheet controls, which drop to 700 since they read as text and controls rather than paint. No label sits between or below these steps.
- **Body** (Overpass 600, sentence case, 0.01em, 1.45–1.5): **13px** for a play or description standing alone (the half-inning view, the Final summary, the at-bat popup); **12px** inside a table or list (injury notes, the Defense tab's plays); **11px** for the small fragments around them (a date or venue line, a recap headline in a score box). Fragments such as "vs Jonah Tong" are 12px.
- **Status** (Overpass 600, 12px, 0.01em, sentence case; 13px on a plate on the frame): loading, empty and error messages, everywhere. The label face at a lighter weight, so an empty board reads as part of the board.
- **Team abbreviation** (Overpass 800, uppercase, 0.08em): every three-letter team code (PHI, NYM) is the stenciled label face, never Oswald: 12px in the score boxes, the game strip and the score strip; at display size in the schedule's day cells (24px, 17px on a doubleheader day; 16px / 12px on a phone), like letters painted on a schedule board. The game strip names teams by abbreviation, not nickname.
- **Notation** (Special Elite, 10–18px inside a diamond): play codes K, HR, 6-3, F8. Used in the diamond glyph, and wherever a play is named by its scorebook notation outside one (the Defense tab's double-play ledger, a double play's clip popup).

### Named Rules
**The Tabular Figures Rule.** Every column of numbers uses tabular figures, so ranks, averages and scores line up digit for digit.

**The Painted Label Rule.** Labels sit above what they name, in small uppercase Overpass with wide tracking, like paint on a scoreboard. A value is never prefixed inline with its abbreviation ("Ht / Wt …") when a labelled pair fits.

## Layout

The page is a Monster-green frame with an 18px gutter. A sticky tab header holds the tab bar and that tab's controls row; its live height is published as `--tab-header-h`, and anything that sticks below it (sidebars, table heads, the recent-games column) offsets by that value. Content sits in sheets, and each sheet is a container that responds to its own width (container queries), not the viewport's.

Breakpoints are content-driven:
- **Below 520px (phone):** single column. Stat boards become 2×4, recent-game cards become a swipeable row (each card capped near its content width), and tables abbreviate opponents and tighten cells so they fit without sideways scrolling down to 320px.
- **Around 700px:** wide variants switch on, such as the larger name and numerals, the extra hit columns, and labels inline instead of stacked.
- **Around 900px:** recent-game cards line up five across.
- **Around 1150px:** they stand in a sticky column beside the season log, sized to a five-PA card rather than six, so most cards don't trail empty room.

Tables size their identity columns (date, opponent, result) to content, and give stat columns a fixed compact width on wide sheets, so stats read as one block rather than spreading across the sheet. The Players list and Team Stats share this: names and team at their own widths, every stat column the same compact width.

### Named Rules
**The Fixed Slot Rule.** Any control whose content changes, such as a filter select, a stat column or a swipe card, gets a fixed slot sized for its longest real value. Changing a filter must never shift the row around it.

**The Shared Edge Rule.** Two sections side by side are a pair, and a pair shares its top and bottom edge. Pair sections whose natural heights are close; then the shorter one fills by spreading its own tiles or cells, and a board whose rows mean something (standings) keeps its condensed height and sets the pair's, its partner sized to end on its last row. Never leave one column running short beside another.

## Elevation & Depth

The system is flat paper on a wall with a few physical exceptions. Sheets lift off the frame with an inset top line and a soft drop. Pegged parts (nameplates, the player photo print) cast short, tight shadows as if hung. Number slots are pressed in, with an inset shadow. Nothing floats, glows decoratively, or blurs; the live frame's slow glow is the one exception, and it means something.

### Shadow Vocabulary
- **Sheet** (`box-shadow: 0 2px 0 rgba(0,0,0,0.25) inset, 0 4px 14px rgba(0,0,0,0.35)`): a board page laid on the wall.
- **Hung plate** (`box-shadow: 0 2px 3px rgba(0,0,0,0.35)`, rising to `0 3px 4px rgba(0,0,0,0.45)` on hover): nameplates.
- **Print** (`box-shadow: 0 6px 14px rgba(0,0,0,0.45)`): the player headshot, pinned with a 3px cream border.
- **Recessed slot** (`box-shadow: inset 0 2px 3px rgba(0,0,0,0.5), inset 0 -1px 1px rgba(255,255,255,0.05)` on `rgba(0,0,0,0.22)`): stat slots, live-scoreboard cells, card number slots.
- **Header lip** (`box-shadow: 0 6px 8px -6px rgba(11,15,12,0.35)`): the sticky tab header's edge over scrolling content.

### Named Rules
**The Pressed, Not Raised Rule.** Numbers sit in slots pressed into the board; names hang on plates in front of it. Data is never raised on a card.

## Shapes

Square by default (0px): sheets, plates, selects, toggles, buttons, award plates, cards and the photo print. The only rounding is the 2px corner of a recessed slot and the top corners of chart bars (3px, data ends only), plus full circles for data dots. Nameplates carry two tiny peg dots in their top corners, as if hung on a rail.

## Components

### Nameplates (signature)
Clickable names (players and teams) hang like scoreboard plates.
- **Shape:** square, 1px Board Rule border, two 2px peg dots at the top corners.
- **Default:** a solid plate (`--plate`, the faint cream wash over the board made opaque, so nothing drawn or tinted behind it shows through), cream Overpass 700 uppercase at 10.5–11px, padding 2px 7px, hung-plate shadow.
- **Hover / Focus:** fills Pennant Gold with Scorebook Board text, and the shadow deepens. Long names ellipsize inside the plate.
- **Use:** only for things you can click into. Identity that isn't a link (a profile's own team and position) is plain type.
- **Touch:** on a touch screen a table cell holding one nameplate is also its target, so the 19px plate gets a finger-sized row. Other small controls (a recap ▶, Watch, a recap chip) reach past their drawn edge on touch screens; nothing tappable is drawn under 24px tall there.

### Skill Scores (signature)
The Overview board: a player's season as percentile scores, one per skill, so his strengths read at a glance.
- **Score:** a bold Oswald number, 1–100, his percentile in that skill's stat. No suffix, no rank. Gold from 90 up.
- **Under it:** the skill's name painted above, the stat behind it written small below ("Barrel 14.0%").
- **Groups:** hitters get Hitting (Bat, Chase, Contact, Damage) and Tools (Speed, Range, Glove, Arm); pitchers Pitching (Runs, Damage, Traffic, Command) and Stuff (Velo, Reach, Chase, Whiff). Four to a row; the two groups stack on a phone and sit side by side on a wide sheet. Headings are bare: no pool size, no "PA short" note; softer type says he's short of the pool.
- **Scores grade, tags describe.** A stat with a better direction is a score. A tendency that good hitters show in every direction (how much he swings, where he hits it) is a tag: one plain word in Oswald 500, cream, never gold and never a number. Each player's tags are their own section, Approach, under his first group: a hitter's Decisions, Batted Ball and Lineup (how he's used, by starts against each hand: "Everyday", "vs LHP", "vs RHP", "Part-Time", "Bench"; its plate is his starts, not his results), a pitcher's Mix (his fastball over the pitch that goes with it, a smaller second line, or "Fastballs" / "Six-Pitch Mix"; his put-away pitch always carries a small K plate, added on the second line when the headline doesn't name it), Slot (his arm angle) and Role (how he's used: "Starter", "Opener", "Swingman", "Closer", "Setup", "Long Relief", "Middle Relief"; its plate is his starts, saves, holds and length); each word is a button with a dotted underline, and its plate (a cream plate like the chart tooltips, opening upward) lists his rates beside the pool's medians.
- **Short of the pool:** still scored, placed among the pool, but in Faded Cream and never gold.
- **Not ranked:** a tile that doesn't apply, or a pool he isn't in, keeps its name and shows a dash. Every tile and tag slot is always drawn (a DH's Range, Glove and Arm, a tag before Statcast), so a board never has holes.
- **Totals:** a few plain counts (G, HR, SB; GS, IP, K) at the scores' own size, never ranked or gold. The board is four sections in two columns, scores over Approach and the other scores over Totals (Hitting / Approach, Tools / Totals; Pitching / Approach, Stuff / Totals), stacked in that order on a phone.

### Pitch Arsenal
A pitcher's Arsenal tab answers how he gets hitters out, in four sections on the same scores as the Overview (percentiles against every pitch of the same type, gold from 90). Section heads carry no notes (no "inches of break", no pitch counts): the scores and labels carry it.
- **Fastball velo:** a Skill Score tile for each fastball type he throws 10%+ of the time (4-seam, sinker, cutter), each ranked against its own type.
- **Movement:** induced rise against horizontal break in inches, in the catcher's view and true to his hand (a righty's arm-side pitches break toward "3B SIDE"). Dots are sized by usage and labeled with the pitch's short code in Overpass, never Special Elite. On a wide sheet the chart grows into the left column's spare height, so the two columns end together.
- **Pitches:** one row per pitch, its name down the middle, usage bars running outward (vs LHB to the left, vs RHB to the right) with the share at the bar's end, and that side's run-value score beside the name. A bar turns gold where its score is 90+. No raw run value is shown.
- **With two strikes:** its own vs LHB / vs RHB toggle (the only toggle on the tab). Each row is the setup pitch as a boxed short code, an arrow, the pitch, its share of his two-strike pitches and its put-away score. Then a short full-count block, the usual finisher and the biggest riser as "before → full", the riser's full-count share underlined in gold trim. Shares are plain numbers, never bars.

### Journey
A player's path through the game on one profile tab: what he's signed to, his clubs and his climb, then the line of his seasons. No stats anywhere on it: the moves and the money are the story.
- **The Deal:** first, the contract he's on (or, until he moves on, the one that ran out with the season just played, its kicker ending "Complete"): years and total big ("15 yr | $765M"), AAV and the last season in recessed slots, then a strip of its seasons, the played ones filled cream. Without a contract on file it says where he stands: club control ("Year 3 of 6" over six seasons split pre-arb / arbitration), free agent since a date, in the minors, or retired. A contract opens its terms.
- **Clubs:** a recessed tile per organization with the club's cap as a faint watermark, the abbreviation and its years ('15–'22, '25– while he's there); a repeat club carries a count ("5×"), and one he only had a minor-league deal with is dashed and faded.
- **The Climb:** one strip, the levels in the order he reached them, each a shade of the board lighter as it rises (the majors in ink), a segment's width the square root of his games there so a ten-day stop still shows; the debut is a solid gold line, not a dot. No key: the segments carry their own level labels (a hover title on ones too narrow for one).
- **The Timeline:** the line runs thin and soft through the minors and thick ink from the debut, a station per season; beside it a track carries his contract phase (Minors dotted, Pre-arb, Arb, Free agent or Extension heavier), its name written up the track where it starts. Each season is its year in Oswald, his clubs and that year's levels, and his pay as a bar and figure -- a season with no known pay has no bar, never an estimate. Moves are cream ticket stubs between seasons (kicker with the date, the move in Oswald, a line of terms, one number on a dashed tear-off); the smaller churn is chips under its season. The rest of a deal is one dashed row. From 900px the line turns on its side: a column a season, the stubs hung over the date they happened (a second tier where two would collide), the line, his clubs, pay as standing bars and the phase along the bottom. A trade's stub opens its ticket (who went each way, nameplates to their profiles); a contract's opens its terms (AAV, total, deferred, a year-by-year grid with his age).

### Stat Slots (signature)
Numbers in recessed scoreboard slots, under a painted label: the Defense tab's board.
- **Shape:** 2px corners, recessed slot shadow, centered Oswald numerals.
- **Elite:** the number turns Pennant Gold when the player ranks in the top 10% of the season's qualified pool.
- **Rank:** a small Faded Cream rank in the bottom-right corner ("T12/134"), shrinking to 8px on phones so the number keeps its full slot. Playing-time counts (G, PA, GS) are never ranked.

### Catch Lamps
The Defense tab's catch board: one row per Statcast star rating (5 down to 1), every catch chance a lamp in that row, like the live scoreboard's count lamps. A catcher's boards use the same lamps: steals against him by base (lit for a runner he threw out) and his ABS challenges, those with two strikes apart from the rest (lit for an overturned call). Their rows are labelled in painted Overpass instead of stars, and none of their lamps light gold.
- **Lamps:** 11px circles. A catch is lit cream; a miss is a dark recessed socket. Made catches come first, then misses, so the lit run reads as the count.
- **Gold:** only a made 5-star catch lights gold, the catch counterpart of a top-10% stat. Other rows stay cream.
- **Row:** the stars and the made/chances count sit in fixed columns, so every row's lamps start in line. Routine (0-star) chances get a count line, not lamps.
- **Drill-in:** a row opens its catches (made first, hardest first), and each opens its clip in a popup.

### Double-Play Ledger
An infielder's double plays on the Defense tab, kept the way a scorebook would.
- **Rows:** one per notation and role (6·4·3 Started, 4·6·3 Turned), the notation in Special Elite with its fielders joined by dots, as the diamond writes them, the count in a fixed column, most frequent first. A role line above totals Started / Turned / Finished.
- **Drill-in:** a row opens its plays (date, opponent, batter), each opening its clip.
- **Highlights** follow it: MLB's own defensive clips of the player, newest first, the latest six until asked for all. Every fielder has them (an outfielder's follow his catch board), and on a wide sheet they stand in a column beside the plays instead of under them, the board above the plays and the two lists' headings level.

### Award Plates
- **Shape:** square, 1px Pennant Gold border, gold uppercase label.
- **Count:** a repeat award gets a solid gold cell with the count ("9×") before the label.
- **Order:** by standing: MVP, Cy Young, Rookie of the Year, Reliever of the Year, All-Star, Silver Slugger, Gold Glove. The seasons won appear on hover.

### Diamond Glyph (signature)
The scorebook cell: a 40-unit diamond per plate appearance, drawn in SVG.
- **Paths:** the bases the batter reached are drawn in gold; unreached paths are faint cream.
- **Fills:** a run scored fills the diamond gold; a strikeout fills it brick red, with the K mirrored for a called third strike.
- **Code:** the play code is typed in Special Elite at the center, in brick red for an out.
- **Marks:** a runner put out on the bases gets the whole leg he was out on in brick, a touch lighter than the gold (1.8 to the gold's 2.4), starting where the gold's square end stops so the last bag he reached stays all gold and the two colors never share a corner; steals, caught stealing and pickoffs get small gold-framed tags beside the leg. RBIs are gold dots in the corner, one per run.
- **Runner tags:** each other runner's move, as small hung plates stacked off the diamond's right point from halfway down, so they never cover the play code or grow the row (under the diamond in the phone's half-inning view): the base he left, a drawn arrow centered on the figures, and the base he reached ("1 → 3", "2 → H", "1 → X"), 9px Overpass, every plate one fixed width so a stack lines up. An advance is cream on Board Rule, a run board ink on gold, an out Brick Ink on solid Brick Red. Never cream on gold or brick: neither clears contrast at that size.
- **Pitching-change plate:** the entering pitcher's nameplate across the top of the cell, 9px, spanning the cell's full width, so a wide sheet's wider innings give the name room.
- **Substitutions:** a substitute's entry is a cream rule down the left of the inning he comes in, with his position (Faded Cream) and name written up it, bottom to top, on the rule's right, inside his own column (the column to its left carries the previous plate appearance's runner tags). Two who enter together stand side by side. His name and position also stack under the starter's in the Player and Pos columns.
- **As a control:** a diamond with pitch detail is a button (focusable, named by its batter and play) that opens the at-bat.

### Scorecard
The live game's screen. Wider screens keep the full card; a phone gets its own presentation rather than a squeezed grid.
- **Team toggle:** one team's card at a time, chosen by a segmented toggle in the card's header beside Roster. A small triangle marks the side batting now (up for the top of an inning, down for the bottom), and a live game opens on the batting team. The live inning's column head carries the same triangle and a gold rule.
- **Phone, half-inning view:** below 700px the card is told one half-inning at a time, read top to bottom like a column of the scorebook. Each plate appearance is its diamond beside the batting-order slot (gold trim), the batter's nameplate and his position, in fixed columns so they line up, with the play written out underneath. The batter up now lists his pitches one line each (result, pitch code, speed; the count is on the board), and one batter waits "On deck" beside an empty diamond. A stepper moves through the half-innings and the toggle picks the team; a live game stops at the half-inning being played, and picking the batting team always lands on it. Stepped away from it, a gold-framed "Back to live" control sits under the stepper. The live batter's row names the pitcher ("vs Jefry Yan"). A finished game's last page is "Final", and it opens there. Turning the phone sideways shows the full card.
- **Final summary:** the Play of the Game (its ▶ is the Highlights tab's recessed square) and the Players of the Game, each with a team abbreviation and his line. Win probability picks them and is never shown. On a phone it's the Final page; between a phone and the sidebar it heads the card, the two side by side; with the sidebar it fills it under the board once the game is over. During a game the sidebar keeps the live at-bat. The game summary popup (a game opened from a calendar, Standings or a bracket) shows the same summary under its line score, a name there opening the full profile.
- **Line score:** in extra innings the innings scroll under R/H/E, which stays pinned at the panel's right edge, so a narrow popup never hides the final score.
- **Pitching box:** under each card, the staff that faced it. The starter gets a line of plain totals (IP, PC, H, R, BB, K, then Game Score set apart); once he's out, "Final line" sits under his name. Relievers appear by name only, in the order they entered: beside the starter on a wide card, three deep and then a new column, and in a row under him on a phone. Whoever is on the mound gets the gold active rule, under the starter's name or a reliever's plate; no "now" label. Its title carries a Pitch Log button at the right, in the Roster button's style.
- **Pitch Log:** the Pitching box's popup, the whole staff's game pitch by pitch. Each pitcher is a row (chevron, name in Oswald, hand, his line spaced with no commas, the innings he pitched) that expands to his log; the one on the mound has the gold active rule. A log is a column per time through the order, headed "1st Time Through" with its pitch count and main fastball's average, over a plain pitch-mix bar (shades of the board by usage, the numbers on hover). Innings are gold rules with their pitch counts. Each at-bat is one line -- slot in gold, surname, pitches, result -- and the results stand in a fixed column as the scorecard's own diamonds, showing only what the batter did. A pitch is a square, solid box in its zone marker's hue (a ring for a called strike, a two-strike foul or a hit-by-pitch), its type over its speed; these are marks, not recessed slots, so they take no corner. A hairline splits the at-bat where it reached two strikes. No color key: the at-bat tracker's colors carry it.
- **Bottom bar:** the Monster board. Between a phone and the sidebar's width, the live at-bat joins it as a second card at the far side (the zone without the plate, then the batter and his pitches), so the bar has no empty margins.
- **Pitch tables:** pitches by their short codes (FF, SL, CH) everywhere, the full name on hover; the count is the one the pitch was thrown in. A ball is green (its text tint, #93c4a2, is as bright as the strike's), a strike brick, a hit gold, an out soft cream, a foul plain cream (a foul hasn't earned gold); a hit-by-pitch is green like a ball, upright like every other result. In the zone plot a ring is always the lesser half of a pair: a called strike against a swinging one, a hit-by-pitch against a ball, and a two-strike foul (which leaves the count alone) against a foul that was a strike. A foul tip, and a two-strike foul bunt, is a swinging strike.
- **At-bat events:** what happened between pitches sits under the pitch list as square tags: a status (a mound visit, a pitching change) in the label recipe, uppercase; an ABS challenge as a sentence ("Pitch 4: Schwarber challenged | Call overturned.") behind its ABS plate. The feed's game-state advisories ("Status Change - Warmup") are never shown.
- **Roster popup:** the lineup, the bench, and the pitchers: who has pitched, then everyone else, fewest games started first, so the rotation sinks to the bottom.
- **Game summary popup:** the game's state in the venue row's corner, written as everywhere else: Final or F/10, a live game's inning in gold (▲ 6th), a postponement or delay by name, and nothing for a game not yet started (the date line has the time). No dot, no "Live".
- **Player quick look, Last 10 Games:** opened from a game, the first row is that game, by its date under the wash; opened from anywhere else, it's simply his last ten from the log. Zero counts are blank (the Blank Zero Rule), and a quiet batting game's notes are empty, not a dash.

### Tabs
- **Style:** Overpass 800 uppercase labels at 11px, the same as the label recipe's frame size, full cream on the frame (the tab bar) and Faded Cream inside a sheet (profile tabs). The active tab has a 2px Pennant Gold underline. Tab rows scroll sideways on a phone rather than wrapping. The main tab bar stays one scrolling row on a phone, with its edge fade, by choice: no bottom bar, no shortened labels.

### Segmented Toggle
- **Style:** square segments on a Scorebook Board backing with Board Rule dividers. The active segment gets a gold wash and a 2px gold underline.
- **One build, two sizes:** Overpass 800 uppercase at 0.08em. On the frame (a tab's controls row) 11px with 9px by 12px padding; inside a sheet (the Scorecard's team toggle, League Ranks, the Arsenal's vs LHB / vs RHB) 10px with 8px by 12px.

### Links
- **The way to the full page** (View Full Profile, View Full Scorecard, at the foot of a popup): a full-width recessed board plate, the link recipe at 11px in cream with its arrow in gold, its border turning gold on hover. There is no solid-gold button.
- **Text links** (All 31, All 12 highlights, Scorecard →): Overpass 800 uppercase, 10px, 0.08em, cream, turning gold on hover; an arrow after the label is gold. A date that opens a game is the one underlined link.
- **Watch:** a cream label with its ▶ in gold ("Watch ▶", a recap chip's "Recap ▶"), gold on hover; icon-only, it is the recessed ▶ square. Link text is never gold at rest, so gold keeps meaning trim or an earned mark.
- **State:** on a screen the toggle doesn't describe (a player profile), no segment is lit.

### Selects and Inputs
- **On the frame (controls row):** boxed. Scorebook Board fill, 2px Board Rule border, Oswald 500 uppercase, small cream triangle, gold focus outline.
- **Inside a sheet (filters):** a written-in field. No box, a 1px rule underneath, sentence-case Oswald, a thin chevron, and a gold rule on focus. A filter still at its default recedes to Faded Cream.

### Cards and Sheets
- **Sheets:** square, Scorebook Board, 2px cream border, 18px padding, sheet shadow.
- **Recent-game cards:** square, darker board wash, 1px rule. The header row carries date, opponent, result and stat line, and the body is diamonds or a row of number slots. The whole card links to the game.
- **Status plates:** loading, empty and error messages sit on a small board plate when on the frame, and as plain Faded Cream text inside a sheet. Every one is set in the Status role (Overpass 600, sentence case), never italic and never a monospace.

### Playoff Bracket
The Standings tab's Playoffs view, drawn like a printed bracket.
- **Layout:** the World Series on top, then each league as three columns (Wild Card, Division, LCS) joined by Board Rule hairlines. Higher seeds sit on the bottom, as the home team does within a series: the top seed's Division Series is always the lower one, and the seeding holds through every round. Each line runs into the row the winner takes next: a Wild Card lines up with the away row of its Division Series (the bye team is the home row beneath), and each Division Series steps into its own LCS row. The LCS card follows bracket position, so after an upset its home team can sit on top, but lines never cross. Leagues sit side by side on wide sheets and stack on a phone, where team names become abbreviations.
- **Series:** a square card on a darker board wash, two team rows set away over home, so the team with home field (the higher seed, or the better record in the World Series) sits on the bottom with a cap, the name, and series wins in a recessed slot. The whole card opens that series' games. The names aren't nameplates, because the card is what you tap.
- **Outcome:** a team that's out fades to Faded Cream. Only the World Series winner turns gold, with an award plate beneath ("2026 World Series Champions"). A series not yet set shows TBD rows.
- **Older formats:** before 2022 the series are listed by round instead.

### Team Overview
The Team tab's Overview reads like the front page of a team's media guide: bold, one number per idea, nothing to decode.
- **Head:** a gold kicker for the season ("2026 Final"), the cap and the nickname in Oswald, and the record as big as the name ("93-68", the percentage small under it) at the right. The record is the way to the games-over-.500 chart: a small gold chevron after the percentage says so, and the record turns gold on hover. Under the name, plates instead of a sentence: a division title (gold, "AL East Champions", or "Clinched AL East" while it runs) or a berth ("Wild Card", cream-ruled), a pennant ("AL Pennant") or a title (gold, "2009 World Series Champions"), the series being played in October, and the streak while the season runs. An October exit gets no plate. On a narrow phone the name scales down to clear the record.
- **Next game:** a card that opens the scorecard: a gold kicker ("Next Game", "Opening Day" once the season is over), vs/@ with the opponent's cap and nickname in Oswald, and the day and first pitch on the right. A game under way takes the live frame (see Live), its kicker the inning (▲ 6th) and its right side the score alone, with the score and inning, kept current while the Overview is open.
- **Division:** a small scoreboard in the Monster's style, with no rank column (the order says it). The nickname on a team plate, as in Standings (no logos; Arizona is "D-backs"), then W, L and GB each on its own recessed plate. Games back hang as the Monster's do: "4½", whole numbers bare, the leader's plate empty. A small cream-ruled tag marks a division title (Div), a wild card (WC) or a berth (In). No row is marked (the head already names the team); this team's plate opens its games-over-.500 chart; any other plate opens that team's Overview. No L10.
- **Leaders:** Top Hitters by OPS (regulars only) and Top Pitchers, starters by ERA (a start every ten team games), three tiles each in rank order. A tile is the print, the rank in gold with the position ("1 DH", "2 SP"), the stat big and the surname under it, and the whole tile opens the full profile. No stat line: the one number is the point. A phone stands the tiles up (print over the words) three across; beside the division they lie down, print beside the words, sized to end on the board's last row.
- **Last 5 / Up Next:** five tiles across. Last 5 runs newest first; Up Next runs soonest first. A tile is the date, vs/@ and the opponent's cap, then W or L and the score (or first pitch). A win's W is gold and its score cream; a loss is soft cream throughout. The highlight stills (a big night, a best win) write a result the same way. A tile opens the scorecard; a finished game with MLB's recap gets a play strip at its foot. The head of Last 5 carries the record over those games.
- **League Ranks:** six team stats (Runs, HR, OPS; ERA, K, WHIP), each a cell with the rank big ("2nd", gold in the top three), the stat small under it. A segmented toggle in the head, hung over its rule so the head stays the height of its neighbors', ranks among the team's own league (the default) or all of MLB.
- **Layout:** a phone stacks it in reading order: head, next game, Last 5 / Up Next, division, leaders, ranks, highlights. From 700px it's rows of pairs under the Shared Edge Rule: the head with the next game (stacked until 900px), the leaders with the division, the form with the ranks, then the highlights across both. Out of season, when the form is one row of tiles, the ranks go one row of six to stand as tall.
- **Season Highlights:** every kind of clip in date order -- the biggest plays by win probability added for the team, starters' outings, big nights and the best wins -- by month, March riding with April and October with September. Month chips (no counts) sit above. No footer: a card is the still, a kicker that leads with the date ("APR 7 GO-AHEAD 3 RUNS") and ends with that game's other video as a small ruled chip ("Recap ▶", or "Full game ▶" on a best win, whose own clip is the recap), and the title; the rest of the card plays the clip. On a wide sheet it's one swipe row of equal cards, the chip's right edge on the still's, with a gold month name standing up where each month starts. On a phone it's one month at a time as a list, the chip under the title with its foot on the still's foot, and a pager steps to the next month; a season over opens on its first month, one under way on its latest.

### Schedule
The Team tab's season as month calendars of square day cells: a home game on gold, an away game on Board Rule, each lettered with the opponent (two stacked for a doubleheader). While the season still has games to play, a day whose games are all final steps back to 45% (full again on hover or focus), so what's still to come leads; a finished season keeps its full color.

### Team Stats
Every player's line for the team, hitters then pitchers, in the Players list's table: nameplates, sortable heads (gold when sorted), and a "Team" totals row under a cream rule. Zero counts are blank. Stat columns keep a fixed compact width, so on a wide sheet they read as one block beside the names; on a phone the name column stays put while the stats scroll sideways.

### Roster and Depth Chart
- **Rows:** jersey number in gold trim, the nameplate, then B/T, season age and position in fixed right-aligned slots under painted heads. Pitchers split into Rotation (in order) and Bullpen (closer first, "CL"). Subgroup titles (Rotation, Catchers) start in line with the names, not the numbers.
- **Depth chart:** the roster's first view, standing in for the 26-man. Everyone on it gets a photo, a small pinned print (2px cream border, the profile photo's 4:5), or nobody does.
  - **Field:** the starters on a chalk-drawn field (faint fence, foul lines, infield cut and bases on the board), each a print over his position in gold trim and his nameplate. Any other spot he backs up follows his position in Faded Cream ("LF CF"), so his own spot still leads. DH stands off the field by home. The field keeps one square shape, capped at 560px.
  - **Bench:** players who start nowhere, as photo cards labelled with every spot they cover in scoring order ("1B 2B 3B SS").
  - **Platoon:** a hitter whose Lineup tag is a platoon carries it under his nameplate, on the field or the bench, as a small cream-ruled tag ("VS LHP") like the division board's: a word, never gold. Nobody else gets one, so the field stays clean.
  - **Staff:** the rotation in order as "SP" (no numbers), then the bullpen with the closer first ("CL"), the rest "RP", all as photo cards. Once roles are read, a label changes where his use says otherwise: a starter who's been a swingman or opener ("SW", "OP"), a reliever who's more than middle relief ("SU" setup, "LR" long relief, "SW" swingman). Every pitcher's arm follows his label in Faded Cream ("SP LH", "SU RH"), like the extra spots a position player covers.
  - On a wide sheet the field sits left and bench, rotation and bullpen run down the right.

### Highlights
The day on one sheet, built to be watched: the scores, then a handful of videos, then the day's homers and best starts.
- **Scores:** a small box a game, the teams stacked with their runs in a fixed column, lettered like the Monster's board (Overpass abbreviations, no logos beside them: at that size the detailed and colorful ones smudge), with a final's winner marked by his cap as a faint full-color watermark behind the box (as on the Scorecard's game strip), moved into the gap between the clubs and the runs on a phone, the state beside them and MLB's recap on a ▶ (a recessed square, gold triangle). Two across a phone, five on a wide sheet, where the recap's headline joins the box. A box opens the scorecard; your team's gets the gold wash.
- **Sections** carry baseball names, not labels: Clutch Plays, Out of the Park, On the Mound, Web Gems.
- **Video rows:** Clutch Plays (the day's biggest swings in win probability, at most two of them homers, the biggest non-homer second so a phone shows it unswiped) and Web Gems (defense). Four to a row on a wide sheet; on a phone a row swipes sideways, the next card peeking in. Out of the Park and On the Mound sit between them, side by side on a wide sheet.
- **Video card:** a framed still over a gold kicker saying why it's there (Go-ahead, Big hit, Big out, Walk-off; a defensive play's position), the title, the game. The kicker keeps its line when empty so a row's titles align.
- **The still:** the player's photo as a pinned print (cream border all round, the print's shadow) beside the play's diamond as the scorecard draws it, RBI dots in the Game Log's proportion to the diamond, under a line of his team's cap and abbreviation and the inning in cream Oswald, sized to the card, legible at a glance, the half-inning as the scorecard's own triangle (▲8, ▼5) rather than T/B; the ▶ in the score boxes' recessed square in the corner. Every card draws its own still, never MLB's photo, so a play only Savant has a clip of looks like any other. No grid rules, no fades, no pitch data.
- **Out of the Park:** the homers, the biggest swing first, six until asked for all: the cap, the nameplate, his season count ("No. 17"), and under it only its tag when it has one, then distance and a Watch link. A walk-off or grand slam is gold; go-ahead and game-tying are tagged from the 7th on. No pitcher, inning, runs or exit velocity: the tag is the story, the clip has the rest.
- **On the Mound:** the best starts by Game Score as box-score lines (IP, H, ER, BB, K, GSc), the cap and nameplate over "vs ATH Watch" when MLB has a reel; a phone shortens the name ("S. McClanahan"). Zero hits and strikeouts stay blank, but zero earned runs and walks are written: they're the point of the line.

### Your Team
The user's team is a cap in a fixed slot at the end of the tab row (a stitched ball when none is picked). Its boxes get the gold wash (`--wash`, gold at 15%): its score box, its game-strip game and its rows in the bracket's series cards, the wash shared with the chosen segment, hovers and today: trim marking the user's own focus, never a gold value. A row of nameplates (Standings, the Team tab's division board) isn't marked at all: a solid plate on a tinted row reads as a hole in it, and the team's name is easy enough to find.

### Live
One treatment wherever a game is shown while it's being played (the Scorecard's game strip, a Highlights score box, the Team tab's next-game card): a 1px Pennant Gold frame that glows slowly (a soft gold halo, 2.4s, still under reduced motion) and the inning in gold as the scorecard marks it (▲ 6th, ▼ 6th, Mid 6th). No lamp, no word "Live", and the inning said once. It is the one glow in the app. Inside a live game, the live inning's triangle and gold rule, the batter-up dot and the gold run on the board carry it.

### Charts
Single-series and quiet: Board Rule gridlines, Faded Cream axis labels (Overpass 800, never under 9px on screen; values on the line 10px), thin marks with 3px data-end corners, gold for the meaningful category (a quality start), and Weathered Sage or Faded Cream for the rest. Axis titles are labelled, a bar scale that doesn't start at zero has both ends labelled, and readouts appear on hover or tap. There are no legends where the page already explains the color.

## Do's and Don'ts

### Do:
- **Do** keep the Monster Green frame (#54796d) exactly. Fix contrast by changing what sits on it.
- **Do** put numbers in recessed slots and clickable names on pegged nameplates.
- **Do** leave zero counts blank in logs and tables.
- **Do** use Pennant Gold as trim (kickers, active and focus rules) and, within the data, only for top-10% stats, made 5-star catches, quality starts, awards, RBIs and hits.
- **Do** use tabular figures for every column of numbers.
- **Do** size changeable controls to fixed slots so filters never shift the layout.
- **Do** keep the spray chart's own palette (gold singles and homers, blue doubles, purple triples, a small legend): it is the one deliberate place where hue, not gold, encodes a category, and it stays.
- **Do** draw spray charts in the API's own coordinate space (home 125.42, 198.27; 2.495 ft per unit) so fences and batted balls agree, with a generic fence drawn as one circular arc from pole to pole (330 down the lines, 400 to center).
- **Do** run a split bar so longer is better: a pitcher's opponent-OPS scale runs high to low.
- **Do** give sections that sit side by side a shared top and bottom edge (the Shared Edge Rule).

### Don't:
- **Don't** round corners on plates, cards, buttons or selects. Only slots (2px), bar ends (3px) and dots are rounded.
- **Don't** use Faded Cream for text on the green frame. It fails contrast there.
- **Don't** add helper captions, legends or tutorial text. These users know baseball.
- **Don't** make a value gold that hasn't earned it, such as a "lead stat"; trim stays out of the data.
- **Don't** use nameplates for identity that isn't a link, such as a profile's own team and position.
- **Don't** let a zero-based scale waste half a bar. Start the axis near the data and label both ends.
