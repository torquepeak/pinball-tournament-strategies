const machines = [
  {
    id: "tna",
    name: "Total Nuclear Annihilation",
    manufacturer: "Spooky Pinball",
    year: 2017,
    pinside: "https://pinside.com/pinball/machine/total-nuclear-annihilation",
    playfieldImage: "https://imgproxy.pinside.com/oYdhCdpJWn17oxTTfM2QlKUHIn9qMhjqhORfZqC1xAk/rs:fit:1024/fn:pinside_archive_2483_e74262ee73a1/enc/6Rxn65KsMSOBq5_SczKOCe67lr7Cj84zmVLAunS6wtY48xh1kmK_Qkz3yLoXBcC2Cp7iEU5zM1ILwzyQDbACw7N53z_sVeouWXAmbg7HUOTxP-wkDdU0Jy22YItGGKXH.jpg",
    backglass: "images/backglass/tna.webp",
    easterEgg: "Hands-free skill shot spots a lane and fills the reactor grid instantly.",
    ballOne: {
      skillShot: "Pick a CORE lane before plunging (don't flip after plunging) for the Hands-Free Skill Shot—100K, completes the reactor grid, and spots a lane ball save. Or full plunge and flip into the right lock lane (100K + lock).",
      multiball: "Shoot the right in-line lock lane to lock 2 balls (you can steal other players' locks), then hit the front lock target to start 3-ball MB.",
      modes: "Fill the center 9-light keypad grid, then shoot the left scoop to start Reactor 1.",
      multipliers: "Multiball multiplies all playfield scoring by the number of balls in play (2x, 3x, or 4x). Complete CORE lanes for Bonus X."
    },
    strategy: "Easiest mode: Reactor 1.\n1. Fill the center keypad grid (4 hits, or instant via Hands-Free skill shot), then shoot the left scoop to start it.\n2. Shoot either orbit into the upper reactor area until the display reaches 100% (critical).\n3. Hit the single flashing white target (a Destroy target or the pop bumper) to blow it up—do this during multiball for 2x–4x points.\n\nMultiball: backhand the right lock lane to lock 2 and start 3-ball MB. The 3 lock drops are 1x, 2x, and 3x jackpots (cascading back every 5 seconds), and the scoop behind them is a 5x Super Jackpot.\nAdd-a-ball: shoot the lock scoop behind the drop targets during multiball.\nSafety: don't shoot the center keypad targets in single-ball play (high center-drain risk)."
  },
  {
    id: "godzilla-premium",
    name: "Godzilla Premium",
    manufacturer: "Stern",
    year: 2021,
    pinside: "https://pinside.com/pinball/machine/godzilla-premium",
    playfieldImage: "https://imgproxy.pinside.com/xhZPuSMTOEKMWMmvMXtvpwzjtIjabB1P0ijwTTUFhwo/rs:fit:1024/fn:pinside_archive_2986_ed7f6ae1d904/enc/68GBcCIi4wS_bT8FM4HebGgPf2Hg97UnuXBRRerLuLJxhRfT1J6lO5Vc-rSw1x4hJzZxLc2yEbrQ_3txWOCCh33j8EQbqTTJntoHuAjxnJukTm2DAZuhZLTY3gCcAbV2.jpg",
    backglass: "images/backglass/godzilla-premium.webp",
    easterEgg: "Premium requires 3 physical locks in the building for Godzilla MB (Pro starts on 1 hit at 0%).",
    ballOne: {
      skillShot: "Full plunge into the left spinner lane behind the upper flipper (5M+ and 8 sec ball save), or soft plunge to the right-side switch for easy control.",
      multiball: "Ramps and building shots wear the building to 0%, then lock 3 balls in the building to start 3-ball MB.",
      modes: "Shoot either ramp twice to light a battle, then shoot the scoop from the left flipper to start it.",
      multipliers: "Collect the Rodan ally for 2x scoring for 60 seconds (use the right flipper to cycle allies). During Godzilla MB, repeating a jackpot shot boosts it up to 5x."
    },
    strategy: "Easiest mode: Gigan.\n1. Shoot either ramp twice, then shoot the scoop from the left flipper and pick Gigan.\n2. Make 8 ramp shots (left or right) within 60 seconds—alternating ramps doubles value.\n3. Those same ramps damage the building toward Godzilla MB.\n\nOrder: always start a Kaiju battle before Godzilla MB (battles can't start during multiball).\nGodzilla MB: 6 jackpots light the super at the building.\nAdd-a-ball: in Godzilla MB (Premium), hit the 3 Mechagodzilla shield targets, then shoot the right spinner."
  },
  {
    id: "getaway",
    name: "The Getaway: High Speed II",
    manufacturer: "Williams",
    year: 1992,
    pinside: "https://pinside.com/pinball/machine/the-getaway-high-speed-ii",
    playfieldImage: "https://www.ipdb.org/images/1160/image-2.jpg",
    backglass: "images/backglass/getaway.webp",
    easterEgg: "No traditional plunge skill shot—the launch feeds the upper flipper and counts as an RPM.",
    ballOne: {
      skillShot: "No traditional plunge skill shot—the launch feeds the upper flipper and counts as an RPM. Shoot the right orbit right away.",
      multiball: "Complete green, yellow, and red stoplight targets (the ramp and tunnel spot them before your first MB), then lock 3 at the upper back ramp via the left orbit or upper loop. Or finish 5th gear and shoot the ramp for Redline Mania.",
      modes: "Shoot orbits and upper loops to fill RPMs (1, 2, 3, 4, 5) and move the shifter as soon as it prompts you—extra shots don't count until you shift.",
      multipliers: "Shifting gears raises bonus X (2nd gear holds bonus). No playfield multiplier."
    },
    strategy: "Easiest mode: Gear 1–5 → Redline Mania.\n1. Repeat the right orbit from the lower-left flipper. Once per gear, shoot the left ramp into the left inlane, then the right orbit for a double RPM.\n2. Pull the shifter immediately every time a gear fills.\n3. Finish 5th gear and shoot the left ramp to start 3-ball Redline Mania.\n\nRedline Mania: jackpot starts lit at the back ramp (take it first), then 2 left-ramp shots light the 100M Super Jackpot."
  },
  {
    id: "sonic",
    name: "Sonic the Hedgehog",
    manufacturer: "JJP",
    year: 2023,
    pinside: "https://pinside.com/pinball/machine/sonic-the-hedgehog",
    playfieldImage: "https://www.kineticist.com/content/images/2023/10/Sonic-Playfield.jpg",
    backglass: "images/backglass/sonic.webp",
    easterEgg: "First Chaos Emerald is free at the lockup. Green Hill Zone is the easiest mode.",
    ballOne: {
      skillShot: "On ball 1, shoot the center or left ramp to the upper playfield and hit Eggman within 20 seconds (5M+ hurry-up and 2x boss battles on ball 1). On later balls, pick an award before plunging and hit any white shot (pink for super).",
      multiball: "Clear the inline drop targets near the right ramp and shoot the lockup—only 1 lock starts your first multiball.",
      modes: "Pick your zone in the plunger lane with the flippers and action button, then hit lit checkpoints to reach the Goal Ring.",
      multipliers: "During multiball, shoot the left Bash Dash standup to hold a ball for a 10-second jackpot multiplier (2x + 1x per Chaos Emerald)."
    },
    strategy: "Easiest mode: Green Hill Zone.\n1. Pick Green Hill in the plunger lane before plunging.\n2. Make 6 checkpoint shots (easiest 1x path: left/right ramp → center ramp → right ramp → left ramp → center ramp → center ramp).\n3. Hit the center ramp (2x) or lab jump ramp (3x) for the Goal Ring to start the Eggman boss fight.\n\nChaos Emerald MB: 1 lock for the first MB. Grab Chaos Emeralds first—each permanently boosts your Bash Dash jackpot multiplier."
  },
  {
    id: "starwars-foe",
    name: "Star Wars: Fall of the Empire",
    manufacturer: "Stern",
    year: 2025,
    pinside: "https://pinside.com/pinball/machine/star-wars-fall-of-the-empire",
    playfieldImage: "https://www.sternpinball.com/wp-content/uploads/2025/01/Star-Wars-Fall-of-the-Empire-Playfield.jpg",
    backglass: "images/backglass/starwars-foe.webp",
    easterEgg: "Center ramp (Han) is the easiest shot on every model. Premium has a moving ramp and Jedi Save.",
    ballOne: {
      skillShot: "Every shot is lit off the plunge, and hitting one within a few switches is a super (6M). Aim for the Droids target to spot a Hoth lock.",
      multiball: "Use the ball save to hit the Droids \"light lock\" target, then lock 3 at the Luke scoop for Battle of Hoth. Or shoot the Death Star ramp once and lock 3 behind it.",
      modes: "Spell FORCE to light the main shots, then hit one to start that rebel's mission.",
      multipliers: "Finish missions and combos before a multiball—those character shots then pay 2x or 3x jackpots."
    },
    strategy: "Easiest mode: a green Rebel Mission.\n1. Spell FORCE, then hit a main shot with a green character to start it (green has the most shots lit).\n2. Shoot blue arrows to advance (fast-flashing blue arrows score 2x).\n3. White arrows build the value.\n\nMissions get harder: each one needs an extra FORCE target, so mix in multiballs.\nAdd-a-ball: in any multiball, get 10 Sarlacc Pit spins, then press the action button."
  },
  {
    id: "mata-hari",
    name: "Mata Hari",
    manufacturer: "Bally",
    year: 1978,
    pinside: "https://pinside.com/pinball/machine/mata-hari",
    playfieldImage: "https://www.ipdb.org/images/1547/image-3.jpg",
    backglass: "images/backglass/mata-hari.webp",
    easterEgg: "Pure bonus-building game. No modes or multiball. Don't tilt—almost all score is end-of-ball bonus.",
    ballOne: {
      skillShot: "Soft plunge into the top saucer (advances bonus X).",
      multiball: "None.",
      modes: "None. It's a pure bonus-building game.",
      multipliers: "Shoot the top saucer 4 times to reach 5x bonus (max bonus is 145K)."
    },
    strategy: "No modes — main loop is building 5x bonus (up to 145K):\n1. Lob the top saucer 4 times to hit 5x bonus. (The 2nd and 3rd saucer collects also light the outlanes for 50K each.)\n2. Build base bonus to 29K through the A-B orbits and inlanes.\n3. Repeat on every ball.\n\nDrop targets: ignore them unless 6–7 are already down. Clearing all 8 pays 50K, and a second clear pays 50K plus a Special."
  },
  {
    id: "black-knight",
    name: "Black Knight",
    manufacturer: "Williams",
    year: 1980,
    pinside: "https://pinside.com/pinball/machine/black-knight",
    playfieldImage: "https://imgproxy.pinside.com/1F-BEnbZjwTiWr_dBI95TUqPjb5MZyG2QBvnWBJzoOc/rs:fit:1024/fn:pinside_archive_51_cebd6760ba92/enc/7D30NuTnwNpYW0CtvDJwOzIOjtNSPRU8GYL1HKLAJ18HCMWH9EmXDfPKzFL0Z0ZX6Nq5x5DE8PPrD6PjYG5gq6ELDVOp-tk-Wi6bYAR50rqolqF7vHg4DuqMosU6MG0K.jpg",
    backglass: "images/backglass/black-knight.webp",
    easterEgg: "First solid-state game with a multi-level playfield and the first with Magna-Save. Plunge hard and hold both upper flippers for an easy lock path into multiball.",
    ballOne: {
      skillShot: "Full plunge while holding both upper flippers upright for a controlled shot into the upper lock path (starts toward multiball).",
      multiball: "Lock 3 balls (via the upper playfield lock path or drop targets) to start 3-ball multiball. Scoring is multiplied by the number of balls in play (2x or 3x).",
      modes: "None in the modern sense. Main goals are completing drop target banks (left blue / right orange) on both levels and starting multiball.",
      multipliers: "During multiball all scoring is multiplied by the number of balls on the playfield (2x or 3x). Magna-Save can be re-enabled by completing tasks."
    },
    strategy: "Easiest path: Start and keep multiball running.\n1. Full plunge and hold both upper flippers for a controlled shot into the lock path.\n2. Once multiball starts, focus on the upper playfield drop targets first, then trap and control balls downstairs.\n3. Complete drop banks (blue left / orange right) to build score and re-enable Magna-Save.\n\nSafety: Avoid loose forehands near the close posts. Use Magna-Save on the right outlane when available.\nNote: This is the original 1980 Williams Black Knight (not Black Knight 2000 or Sword of Rage)."
  },
  {
    id: "foo-fighters",
    name: "Foo Fighters",
    manufacturer: "Stern",
    year: 2023,
    pinside: "https://pinside.com/pinball/machine/foo-fighters-pro",
    playfieldImage: "",
    backglass: "images/backglass/foo-fighters.webp",
    easterEgg: "Hold the left flipper up when the Overdrive left outlane post rises on Premium/LE so the ball bounces back into play (Pro auto-returns it).",
    ballOne: {
      skillShot: "Short plunge into the 3 drop targets (250K + flashing Van Mod + 5s ball save), or soft plunge into the Rock-O-Meter lane beside the shooter lane to advance Playfield X.",
      multiball: "Hit both Overlord flank targets, lock a ball in the Overlord, then hit the UFO captive ball 3x for All My Life (Overlord) MB. Right ramp builds Area 51 MB.",
      modes: "Shoot any lit white arrow to light the left ramp, then shoot the left ramp to pick a City Van Mode (New York or Los Angeles are safest early).",
      multipliers: "Shoot the lit right orbit into the Rock-O-Meter lane 3x for 2x Playfield (again for 3x). Alley-pass inlane Ray Gun targets for 2x/4x next shot (stacks with Playfield X)."
    },
    strategy: "Easiest mode: New York (or Los Angeles once modded).\n1. Shoot any lit white arrow, then shoot the left ramp and choose New York.\n2. Rip the center spinner and lit shots to build progress—spinner spins alone advance the mode.\n3. Finish at the center Overlord before the timer expires (fast finish adds 1% of mode total per second left; finishing on first visit avoids halving the final shot).\n\nVan Mods: Knock down all 3 drop targets BEFORE hitting the MOD-ulator paddle behind them (Engine = +time, Speakers = +shot value, Bomb = spots shots); hitting the paddle with drops up only gives Bonus X. Spend Balls 1–2 building Engine/Speakers + UFO action button charges, then crush a modded mode (LA/NOLA).\nMultiballs: Stack a City Mode with Overlord MB (All My Life: flank targets -> lock -> 3 UFO hits) or Area 51 MB (can run alongside Overlord MB).\nMultipliers: Lit right orbit -> Rock-O-Meter 3x = 2x/3x Playfield (30s in comp); stack with inlane Ray Gun targets (2x/4x next shot).\nAdd-a-ball: Radio Mystery can award an add-a-ball during multiball; Combotron MB adds a ball at 5x/6x/7x Super Jackpot; Area 51 MB adds a ball after clearing all 6 Area 51 jackpots before the Spider-Bot; Overlord MB adds a ball on Super Jackpots in The Pretender; FooBot MB adds a ball by shooting the Overlord after each band member jackpot.\nModel differences: Pro starts Area 51 MB with 5 right ramps and auto-returns Overdrive left outlane saves; Premium/LE add the Area 51 upper playfield (4th flipper) and a physical rising Overdrive post (hold left flipper up to save).\nCompetition Install: Disables lockdown-bar Action Button in attract mode only—in-game UFO Action Button (collects highest lit shot; save for Overlord mode finisher) stays active. Comp Install also sets 40s mode timer, 30s Playfield X, Overlord Medium (no flank-spotting), multiplayer lock reset, and fixed Mystery order."
  },
  {
    id: "black-knight-sword-of-rage-pro",
    name: "Black Knight: Sword of Rage (Pro)",
    manufacturer: "Stern",
    year: 2019,
    pinside: "https://pinside.com/pinball/machine/black-knight-sword-of-rage-pro",
    playfieldImage: "https://sternpinball.com/wp-content/uploads/2019/03/BlackKnight-Pro-Playfield-01a.jpg",
    backglass: "images/backglass/black-knight-sword-of-rage-pro.webp",
    easterEgg: "Pressing Magna-Save doesn't just save the right outlane—it cashes out all active Super Modes as a Super Jackpot (up to 3x during KNIGHT Multiball).",
    ballOne: {
      skillShot: "Soft plunge into the lit top W-A-R lane (750K+); hold left flipper without changing lanes for 3x value, or hold left flipper and hit a center shot (flail, center target, or shield) for a 1.5M+ Super Skill Shot.",
      multiball: "Hit the Light Lock target beside the shield, then shoot the shield saucer to lock a ball; repeat 3x for Triple Knights Challenge (3-ball MB). Complete K-N-I-G-H-T and shoot the left spinner for KNIGHT Multiball.",
      modes: "Hit any of the 3 center shots (flail, center target, or shield) to light the center ramp, shoot the ramp to raise the shield, then shoot the saucer behind it to start a Monster Battle.",
      multipliers: "Fill the Sword of Rage meter (right drops/switches) and hit the lit center POWER target during a Battle for 2x scoring and easier shots. KNIGHT Multiball multiplies all scoring by balls in play (up to 3x); W-A-R lanes add Bonus X."
    },
    strategy: "Easiest mode: Molten Fire (Magma Beast).\n1. Hit any of the 3 center shots (1 hit for Battle 1), shoot the center ramp to raise the shield, and shoot the saucer behind it to pick Molten Fire.\n2. All 7 major shots are lit—shoot lit shots (favor safer backhands, orbits, and ramps) for 8 total hits (earns a KNIGHT letter at 3 hits).\n3. Hit the lit center POWER target once the Sword meter is full for 2x scoring and to keep uncompleted shots permanently lit so you can loop your safest shot to finish fast.\n\nMultiballs: Lock 2 balls for Triple Knights Challenge first (Light Lock target -> shield saucer), start a Battle, then collect the 3rd lock during the Battle and hit POWER for a 2x stack. In Triple Knights, hit left spinner, ramp, and shield saucer -> ramp hurry-up -> all jackpots -> ramp Super Jackpot (3x + KNIGHT letter). Complete K-N-I-G-H-T (from Battles, WAR hurry-ups, and Triple Knights Supers) and shoot the left spinner in single-ball play for KNIGHT Multiball (ends any running timed mode); 2nd K-N-I-G-H-T starts King's Ransom (60s unlimited ball save); winning all 5 Battles opens Black Castle -> 6-ball Rage Multiball.\nMultipliers: POWER gives 2x scoring during the active Battle; KNIGHT Multiball multiplies all scoring by active balls (up to 3x, including Magna-Save Super Jackpot cashouts); W-A-R lanes build Bonus X and light center WAR hurry-ups.\nAdd-a-ball: Triple Knights Challenge lights Add-a-Ball at the left spinner lane after enough left spinner spins (shoot again to collect). KNIGHT Multiball, King's Ransom (uses a 60s unlimited ball saver instead), and Rage Multiball have no add-a-ball.\nModel differences: Pro is a fast 2-flipper single-level layout with no upper playfield, no upper flipper, no Catapult Multiball, and no Last Chance (Triple Knights Add-a-Ball is on the left spinner instead of the Premium/LE left drop target).\nCompetition Install: Does NOT disable the lockdown-bar Action Button—Magna-Save stays active. Competition Install de-randomizes features and sets KNIGHT Spellout to Extra Hard, Sword of Rage to Hard, and Slingshot power to 24 (on Prem/LE it also disables Last Chance and requires a mode before Catapult locks)."
  },
  {
    id: "jurassic-park-pro",
    name: "Jurassic Park (Pro)",
    manufacturer: "Stern",
    year: 2019,
    pinside: "https://pinside.com/pinball/machine/jurassic-park-stern",
    playfieldImage: "https://www.pinballnews.com/site/wp-content/uploads/games/jurassic-park/21-pro-playfield.jpg",
    backglass: "https://img.opdb.org/e7197795-c83e-4278-8b7a-9b20480d0a3d-small.jpg",
    easterEgg: "Soft plunge to the right flipper and shoot the pops standup target for the 20M Secret Skill Shot (+12s ball save + Amber boost), or hit the upper loop right before the side ramp on the combo skill shot for the 8x MXV Skill Shot.",
    ballOne: {
      skillShot: "Soft plunge to the right flipper and shoot the pops standup for the 20M Secret Skill Shot (+12s ball save + Amber boost), or full plunge for the left ramp -> right ramp -> side ramp -> right orbit combo (2M -> 2x/4x/6x, +3s ball save each).",
      multiball: "Hit the truck captive ball to spell T-REX and shoot the left ramp for Feed T-Rex (2-ball MB); shoot the Raptor Pen dead-end to capture & drop fence to 0% for Raptor Tri-Ball; spell C-H-A-O-S in order and hit the pops standup for 3-ball Chaos Multiball.",
      modes: "Shoot 1 white MAP arrow (3 after Paddock 1), then shoot the left ramp to start a Paddock Rescue mode (hit the truck to switch left/right paths); capture 1 dino to light the Control Room shot for a selectable Control Room mode.",
      multipliers: "Hit flashing blue targets to light Supply Drop, collect Supply Drop to light the 2x Scoring standup (45s of 2x playfield), and build Amber Bonus + Rescue Streaks for big Paddock and Fossil payouts."
    },
    strategy: "Easiest mode: Level 1 Paddock — Brachiosaurus (Right Path, Very Low aggression; Gallimimus on Left Path is also Level 1 with 2x Bounties).\n1. Shoot 1 white MAP arrow to light Advance Paddock (hit the truck captive ball if needed to point the path right), then shoot the left ramp to start the Paddock.\n2. Shoot 1 lit orange/red Rescue shot to rescue staff and light Set Trap (no Helipad required on Level 1).\n3. Hit either lit Set Trap target behind the truck, then shoot either of the 2 adjacent flashing yellow/green Capture shots to capture the dino (2.5M bounty + lights Control Room).\n\nMultiballs: Stack a Paddock mode (plus a Control Room mode like Virus Attack once lit) with Feed T-Rex (spell T-REX at truck -> left ramp hurry-up -> 2-ball MB; shoot CHAOS jackpots left-to-right for +1x each -> left ramp Super), Raptor Tri-Ball (hit Raptor Pen dead-end to capture & drop fence to 0% -> 3-ball MB; Phase 3 adds 3 balls up to 6-ball), or Chaos Multiball (spell C-H-A-O-S in order -> pops standup; switch sides at the truck, cash Supers at the amber target). Capturing Spinosaurus qualifies King of the Island (3-ball switch MB at left ramp).\nMultipliers: Shoot flashing blue targets -> Supply Drop -> lit 2x Scoring standup for 45s of 2x playfield (save it right before a multiball stack). Rescue Streaks, Amber Bonus, and DNA Combos multiply mode and bonus payouts.\nAdd-a-ball: Feed T-Rex, Raptor Tri-Ball, and King of the Island award Add-a-Ball on your first Supply Drop during multiball (flashing blue targets -> Supply Drop). Chaos Multiball does NOT use Supply Drop for add-a-ball—instead hit the pop bumpers (10 pops for 1st add-a-ball, +10 each subsequent).\nModel differences: Pro has a static T-Rex head (uses the left inlane up-post to hold the ball instead of the Premium/LE ball-eating/throwing animatronic T-Rex), a static Raptor Pen with 3 entrance standups + a rear standup behind a one-way gate (no motorized gate/lock), and no spinning helicopter—making the Pro faster with cleaner ball flow.\nCompetition Install: Does NOT disable the lockdown-bar Action Button—Smart Missile award selection stays active when the left inlane up-post traps the ball (cycle with action button, then hit the pops standup; Invalid Frenzy is removed as a Smart Missile option). Competition Install also disables Escape at game start, removes Feed T-Rex as a fixed first T-Rex mode (and won't auto-start on the captive ball hit), and makes Super Supply Drop Amber awards deterministic."
  },
  {
    id: "joker-poker",
    name: "Joker Poker",
    manufacturer: "Gottlieb",
    year: 1978,
    pinside: "https://pinside.com/pinball/machine/joker-poker",
    playfieldImage: "",
    backglass: "https://img.opdb.org/28d50d51-90a8-487e-aeaa-750006c5ca22-small.jpg",
    easterEgg: "Gottlieb built both Solid State (9,280 units) and Electro-Mechanical (820 units) versions in 1978—and even the solid-state System 1 version still uses mechanical chimes instead of a sound board.",
    ballOne: {
      skillShot: "No formal skill shot; soft-to-medium plunge for the top A or C rollover lane (B is also earned via either bottom inlane) and watch the feed off the pop bumpers.",
      multiball: "None — single-ball classic solid-state drop-target game.",
      modes: "No modern modes; the goal is completing poker-hand drop target banks (single 10, 2 Jacks, 3 Queens, 4 Kings, 4 Aces + Joker) to light bonus and unlock 5,000-point drop targets.",
      multipliers: "Complete the ball's goal rank to light 5x Bonus (3-ball IFPA settings: Ball 1 = 10, Ball 2 = Queens, Ball 3 = Aces + Joker). Base bonus is 1K/2K/3K/4K/5K per completed bank (15K base, 75K max at 5x)."
    },
    strategy: "Easiest mode/path: Light 5x Bonus first, then farm 5,000-point Queens (and Aces).\n1. Ball 1: Knock down the single 10 drop target on the left right away to light 5x Bonus (Ball 2 goal is the 3 Queens; Ball 3 goal is the 4 Aces + Joker).\n2. Shoot the 3-bank Queens in the middle—once you complete a bank once on a ball (SS version), it resets and every subsequent drop target in that bank scores 5,000 points instead of 500.\n3. Repeat the Queens bank for safe, high-value scoring, and work the 5-bank Aces + Joker (use the upper-right flipper for the tough far-left Ace; thread between Jacks and Queens for the right Aces) to build toward the 75K max bonus (15K base x 5x).\n\nMultiballs: None (single-ball game).\nMultipliers: Completing each bank adds its base bonus (10 = 1K, Jacks = 2K, Queens = 3K, Kings = 4K, Aces + Joker = 5K; max 15K base). Partial banks pay zero bonus. Finishing the current ball's goal bank (Ball 1: 10, Ball 2: Queens, Ball 3: Aces + Joker on 3-ball) multiplies total end-of-ball bonus by 5x (up to 75K)—never tilt with 5x lit.\nAdd-a-ball: None (no multiball).\nModel differences: Standard tournament version is the 1978 Gottlieb System 1 Solid State (SS), where Q/K/A banks reset on completion (10 and Jacks share a reset coil and only reset when both are down) and completed banks jump to 5,000 per drop. The rare 1978 EM version (820 made) has NO 5x bonus (only 2x from A-B-C lanes, max 30K bonus), drop targets do NOT reset when completed, and targets stay at 500/1,000 points.\nCompetition Install: Not applicable (1978 Gottlieb System 1, no Stern action button). Tournament games run 3-ball with tight tilts; avoid wild shots at the right-hand Jack and bottom King targets, which frequently rebound straight to the right outlane."
  },
  {
    id: "attack-from-mars-remake",
    name: "Attack From Mars (Remake)",
    manufacturer: "Chicago Gaming",
    year: 2017,
    pinside: "https://pinside.com/pinball/machine/attack-from-mars-remake-special",
    playfieldImage: "",
    backglass: "https://img.opdb.org/9d8bc746-ca40-41b0-a8cd-80f9f109f0e8-small.jpg",
    easterEgg: "Chicago Gaming's 2017 remake plays the original Bally rules; the launch is a button, not a plunger—hold the left flipper while pressing it to send the ball around to the flippers for a Super Skill Shot.",
    ballOne: {
      skillShot: "Press launch; hold the left flipper while launching for the Super Skill Shot, then hit the center 3-bank (lowers the force field) or any ramp/loop (spots progress toward Total Annihilation).",
      multiball: "Shoot the center ramp repeatedly to light locks, then lock balls to start Multiball; shoot both ramps and both loops 3x each to start 4-ball Total Annihilation.",
      modes: "Knock down the center 3-bank (force field) to start an Attack Wave and damage the saucer; spell M-A-R-T-I-A-N and shoot the scoop for Martian Attack.",
      multipliers: "No playfield X; completing inlane/outlane lights lights Stroke of Luck (mystery) at the scoop. Destroyed saucers escalate: 200M, then +200M each."
    },
    strategy: "Easiest mode: Attack Waves (saucers).\n1. Lower the force field via the Super Skill Shot or the center 3-bank to start an Attack Wave.\n2. Hit the targets behind it until the saucer's life bar empties, then shoot the exposed center hole to destroy it (200M, +200M per saucer).\n3. Always start the Attack Wave BEFORE starting any multiball—saucers can't be started during multiball, but a running wave continues and saucers beat jackpots.\n\nTotal Annihilation: both ramps + both loops 3x each starts 4-ball MB with unlimited jackpots and a center-ramp Super; a safe alternative if the center shots feel risky. Completing a shot's 3 hits starts a center hurry-up (100M, stacked up to 1B) that is cashed free when Annihilation starts.\nMultiball: center-ramp locks start standard Multiball (ramps = jackpots, all jackpots light the Super). Martian Attack (spell MARTIAN -> scoop, hit all 4 martians) starts 2-ball Martian Attack MB, the only stackable multiball.\nAdd-a-ball: none of the multiballs has an add-a-ball in IFPA settings. Martian Bombs (launch button during Martian Attack) can kill the last martian to start Martian Attack MB as a save.\nModel differences: The Remake (Classic/Special/LE) keeps the original rules and layout; differences are cosmetic/hardware.\nCompetition Install: Not a Stern—no Stern action button. The launch button still fires Martian Bombs during Martian Attack."
  },
  {
    id: "beatles-gold",
    name: "The Beatles (Gold)",
    manufacturer: "Stern",
    year: 2018,
    pinside: "https://pinside.com/pinball/machine/stern-the-beatles",
    playfieldImage: "",
    backglass: "https://img.opdb.org/d71148a2-23cf-4460-bf04-2e00a14b3e63-small.jpg",
    easterEgg: "On ball 3 (or after playing the other four songs), pick All My Loving in the shooter lane for an untimed 2-ball song where everything scores double.",
    ballOne: {
      skillShot: "Medium plunge to the upper-right flipper and flip into the Top loop (25K, helps song progress); gentle plunge over the Star rollover = 10K.",
      multiball: "All My Loving: complete F-A-B and F-O-U-R, pick All My Loving, then catch the upper magnet (ball 3+). Every song at level 2 -> upper magnet starts A Hard Day's Night -> 3-ball Beatlemania MB.",
      modes: "Pick a song with the flippers in the shooter lane; a song starts when the upper magnet catches the ball via the Top loop. Later songs: complete F-A-B and F-O-U-R, then the magnet.",
      multipliers: "Completing drop banks raises Bonus X (F-A-B first each ball), which carries between balls. All My Loving scores double."
    },
    strategy: "Easiest mode: Drive My Car (Loop Mania).\n1. Pick Drive My Car in the shooter lane (default on ball 1) and plunge.\n2. Shoot the Top loop so the upper magnet catches the ball and starts the song.\n3. Make 4 more Top loop trips to reach level 5 (levels carry over if time runs out).\n4. Knock down F-A-B targets and shoot the target behind them for the Mode Super Jackpot (cashes the song's points).\n\nSongs: I Should Have Known Better (drops), Ticket to Ride (spinners), It Won't Be Long (pops). After a song, complete F-A-B + F-O-U-R and hit the magnet to start the next.\nMultiballs: All My Loving 2-ball (double scoring; jackpots at the magnet via Top loop); all songs at level 2 opens 3-ball Beatlemania MB; all at level 5 opens 4-ball Taxman.\nAdd-a-ball: In All My Loving or Beatlemania MB, hit both Light Mystery targets, then the Mystery target below F-A-B to add a ball. Other songs have none.\nModel differences: Gold, Platinum and Diamond share the same playfield and rules.\nCompetition Install: No lockdown-bar action button is used; Mystery add-a-ball is shot-based."
  },
  {
    id: "cactus-canyon-remake-special",
    name: "Cactus Canyon (Remake Special)",
    manufacturer: "Chicago Gaming",
    year: 2021,
    pinside: "https://pinside.com/pinball/machine/cgc-cactus-canyon-standard",
    playfieldImage: "",
    backglass: "https://img.opdb.org/df4a8ab9-d1b4-4a7e-a0fa-e930ddc56d49-small.jpg",
    easterEgg: "Rank (Stranger to Marshal) multiplies Quick Draw and High Noon values, so climb to Marshal before cashing your big High Noon showdowns.",
    ballOne: {
      skillShot: "Lasso Skill Shot off the plunge: pick a safe award such as Rank Up or Light Bounty.",
      multiball: "Light lock at the Gold Mine, then lock 3 balls there for Gold Mine MB; win Quick Draw against all 4 Bad Guys for Showdown MB; complete all 5 major shots for Stampede MB.",
      modes: "Light Quick Draw, roll a lit inlane to start the duel, then shoot the raised drop to win it and light a Bounty; collect Bounties at the Bart Brothers scoop.",
      multipliers: "No playfield X; rank raises Quick Draw/High Noon values, Bonus X builds at the back-left lanes, and Motherlode multiplier grows with full jackpot sweeps in Gold Mine MB."
    },
    strategy: "Easiest mode: Quick Draw duels + Bounties.\n1. Off the plunge take Rank Up or Light Bounty from the Lasso.\n2. Work the Bart scoop from the left flipper and the Gold Mine from the right—the two lowest-risk shots.\n3. Roll a lit inlane to start Quick Draw, shoot the raised drop to win, and collect each Bounty at the Bart scoop to rank up.\n\nRank: reach Marshal before High Noon; rank multiplies Quick Draw and High Noon.\nMultiballs: Gold Mine MB (lock 3 at the Mine; sweep 5 jackpots to grow the Motherlode, collect it at the Mine). Showdown MB (win all 4 Quick Draws). Stack Showdown on Gold Mine MB by starting it while the last Quick Draw is running. Stampede MB after all 5 major shots.\nAdd-a-ball: Showdown MB adds a ball each time all 4 drop targets are completed (unlimited on standard settings). Gold Mine MB and Stampede MB have no add-a-ball.\nHigh Noon: light all 5 Sheriff's Badge segments (Motherlode, Showdown, 10 Combos, Stampede, Barts), then shoot the Gold Mine.\nModel differences: All CGC remake editions (Special/SE+/LE) share the same playfield and rules.\nCompetition Install: Not a Stern—no Stern action button."
  },
  {
    id: "deadpool-pro",
    name: "Deadpool (Pro)",
    manufacturer: "Stern",
    year: 2018,
    pinside: "https://pinside.com/pinball/machine/deadpool-pro",
    playfieldImage: "",
    backglass: "https://img.opdb.org/4cb6b567-180c-4caf-83ab-159255de6061-small.jpg",
    easterEgg: "Rebound off the SNIKT target into the right ramp to earn timed Playfield X—and it also counts as whatever is lit on the right ramp, like a Ninja lock.",
    ballOne: {
      skillShot: "Plunge to the lit upper rollover, or hold the left flipper, plunge, and shoot the right ramp for the Super Skill Shot.",
      multiball: "Lock a ball behind the Lil' Deadpool drops to start Lil' Deadpool MB; lock 3 in the right ramp for Ninja MB; rip the left spinner to light Disco MB.",
      modes: "The scoop is lit at the start of each ball: shoot it to start a Battle (Sabertooth, Juggernaut, Mystique). Right orbit lights Chimichangas; collect them to light Quest modes at the scoop.",
      multipliers: "Team-Ups boost Battles: Colossus (U-turn) gives 2x scoring, Wolverine double damage, Dazzler more time. SNIKT-to-right-ramp gives timed Playfield X."
    },
    strategy: "Easiest mode: Sabertooth Battle stacked with Lil' Deadpool MB.\n1. Before the Battle, shoot the left orbit/U-turn/spinner to earn Team-Ups (re-hit that shot during the Battle to activate it).\n2. Shoot the lit scoop and pick Sabertooth; shoot orbits, spinners and bumpers to damage him.\n3. Lock a ball behind the Lil' Deadpool drops and start Lil' Deadpool MB during the Battle—pop bumpers help kill Sabertooth.\n4. After the kill, shoot the scoop for the Final Shot value.\n\nBattles: Juggernaut is the most valuable but riskiest (side targets), so stack a multiball into it. Mystique: center spinner, then ramps.\nMultiballs: Ninja MB (3 locks at right ramp; all shots jackpots, Super at right ramp) stacks with Battles and Quests. Disco MB from the left spinner.\nAdd-a-ball: during any multiball, complete the DEADPOOL targets to light Mystery at the scoop, then shoot the scoop—Mystery typically awards an add-a-ball (once per ball).\nModel differences: Pro has the scoop and a fixed Battle flow; Premium/LE add more toys but the same core Battles.\nCompetition Install: check whether the action button (Boom/Team-Up actions) is active on the tournament machine."
  },
  {
    id: "dnd-tyrants-eye-le",
    name: "Dungeons & Dragons: The Tyrant's Eye (LE)",
    manufacturer: "Stern",
    year: 2025,
    pinside: "https://pinside.com/pinball/machine/dungeons-and-dragons-the-tyrants-eye-le",
    playfieldImage: "",
    backglass: "https://img.opdb.org/25ae7f7b-8c42-408d-96e5-e7d22201105c-small.jpg",
    easterEgg: "Hitting the captive ball twice in quick succession scores a natural 20 that advances almost everything, and spots battle shots while a battle is running.",
    ballOne: {
      skillShot: "Choose a class (right flipper) and location (left flipper) at the start; Paladin makes Dragon MB easier. Plunge and aim for the center spinner or left orbit.",
      multiball: "Spell D-R-A-G-O-N on the 3-bank, then shoot the right orbit or bridge ramp to start 6-ball Dragon MB; left orbit lowers the ramp, shoot it into the Gelatinous Cube to lock for Gelatinous Cube MB.",
      modes: "After arriving in town, hit any yellow shot to choose a location mode; orange targets/center spinner start Dungeon Crawls when no mode runs.",
      multipliers: "Hit the secret door target, then the hidden temple lane behind the upper flipper for 2x scoring; the action button raises the center shield."
    },
    strategy: "Easiest mode: a level 1 location mode (e.g. Zombie Sailors at Westgate or Retrieve a Potion at Arabel).\n1. Pick Paladin at the start for easier Dragon MB progress.\n2. Hit 3 blue shots (or arrive in town), then hit a yellow shot and choose a level 1 mode.\n3. Shoot the red battle shots to damage enemies; heal at green shots; finish at a cyan shot.\n4. Double-hit the captive ball for natural 20s to spot shots.\n\nProgress: completing town modes opens town dungeons (single-ball mini-wizards). Dungeon Crawls give 20s ball save per level.\nMultiballs: Dragon MB—hit the 3-bank to lower Rath and damage him; jackpots 1x-3x, Super at upper loop; beating Rath starts victory laps. Gelatinous Cube MB—lock hurry-up value, teal jackpots, Super at upper loop.\nAdd-a-ball: Tavern Brawl (after Dragon MB, Cube MB and a dungeon crawl; started at center spinner) lights add-a-ball at the shortcut mini-loop after hitting the 3-bank. Dragon MB and Gelatinous Cube MB have no add-a-ball.\nModel differences: LE/Premium have the multi-axis Rath with staged ball capture and a pop-up dungeon scoop; Pro has the up/down Rath.\nCompetition Install: Gelatinous Cube locks need two ramp shots; check whether the action button (shield, ranged attacks) is enabled."
  },
  {
    id: "eight-ball-deluxe-1984",
    name: "Eight Ball Deluxe (1984 Edition)",
    manufacturer: "Bally",
    year: 1984,
    pinside: "https://pinside.com/pinball/machine/eight-ball-classic",
    playfieldImage: "",
    backglass: "https://img.opdb.org/f1161bc0-d829-439d-b71f-6a908c2b593d-small.jpg",
    easterEgg: "Bonus carries over from ball to ball, so pool balls sunk on ball 1 are effectively worth triple by the end of a 3-ball game.",
    ballOne: {
      skillShot: "No formal skill shot; the plunge drops into the A or B top lane, giving one of them free each ball.",
      multiball: "None—single-ball bonus game.",
      modes: "No modes; knock down the seven right drop targets (pool balls), then the 8-ball drop to complete the rack.",
      multipliers: "Inline drop targets on the left raise Bonus X up to 5x; each pool ball adds 7,000 to bonus, and a completed rack locks in 56,000."
    },
    strategy: "Easiest path: clear the rack every ball.\n1. Shoot the 7-bank on the right from the lower-left flipper at an upward angle (soft/angled hits drop Bally targets better).\n2. When all seven are down, knock down the 8-ball drop in the top right to complete the rack—a lit 8-ball beats everything else.\n3. Then shoot the saucer behind the 8-ball to collect bonus, or the left inline drops for Bonus X.\n\nA-B-C-D lanes: completing them spots pool balls (1 or 2 depending on settings), a safer way to clear the bank.\nLeft lane: the far-left lane climbs from 10K to 70K and is a safe repeat shot; alternate if the drops are nasty.\nMultiballs: none.\nAdd-a-ball: none (no multiball).\nMultipliers: Bonus X from the inline drops multiplies the carried bonus; don't chase it before clearing banks early.\nModel differences: The 1984 edition plays the same rules as the 1981 Eight Ball Deluxe.\nCompetition Install: Not applicable (1984 Bally, no action button)."
  },
  {
    id: "elton-john-pe",
    name: "Elton John (PE)",
    manufacturer: "Jersey Jack Pinball",
    year: 2023,
    pinside: "https://pinside.com/pinball/machine/elton-john-pe",
    playfieldImage: "",
    backglass: "https://img.opdb.org/35e10eea-7faa-41ee-9bfd-cda18d4cd0db-small.jpg",
    easterEgg: "Rocket Man MB can be started after one fuel tank, but you may hold off until five tanks are filled for a bigger multiball, and it stacks with Crocodile Rock MB for 2x scoring.",
    ballOne: {
      skillShot: "Time the plunge for the cycling award (advance croc MB or rocket fuel are good picks); soft plunge to the upper flipper, then a flashing shot for the Super Skill Shot.",
      multiball: "Hit the Tiny Dancer target to light locks, then lock 2 at the crocodile VUK for Crocodile Rock MB; fill a fuel tank and shoot the rocket VUK for Rocket Man MB.",
      modes: "Pick a song at the start; shoot flashing note shots, then collect wardrobe items at the backstage shot. Center drop targets collect albums; the 5th album enables encore modes.",
      multipliers: "Wardrobe item 1 doubles song scoring for 30s, item 2 gives 2x progress; Croc + Rocket Man MB together give 2x jackpots."
    },
    strategy: "Easiest mode: the song mode.\n1. Choose the skill shot award (advance croc) and plunge.\n2. Shoot the flashing note shots to finish each song level.\n3. After each level, shoot the backstage shot (right ramp, then early upper-flipper flip) to collect the wardrobe item.\n4. After the 3rd item, song victory laps score 3M+ on lit shots for the rest of the song.\n\nAlbums: complete the center drops; album 4 gives 15s ball save, album 5 enables encore modes (start during multiball).\nMultiballs: Crocodile Rock MB (2 locks first time, then 3). Rocket Man MB at the rocket VUK—stack with Croc MB for 2x. Signature Stage MB: spell ELTON JOHN, lock 3 at the piano ramp.\nAdd-a-ball: during any multiball, after the ball save expires, add-a-ball lights at the left standup; super jackpots relight it.\nModel differences: PE/CE share rules; differences are cosmetic.\nCompetition Install: Jersey Jack, no Stern action button; add-a-ball is at the left standup."
  },
  {
    id: "foo-fighters-pro",
    name: "Foo Fighters (Pro)",
    manufacturer: "Stern",
    year: 2023,
    pinside: "https://pinside.com/pinball/machine/foo-fighters-pro",
    playfieldImage: "",
    backglass: "https://img.opdb.org/bc8f4662-5be2-4d79-b020-21c9b5cacd1a-small.jpg",
    easterEgg: "On the Pro, the left outlane Overdrive save auto-returns the ball, while Premium/LE use a rising post you must time with the left flipper.",
    ballOne: {
      skillShot: "Short plunge into the 3 drop targets (250K + flashing Van Mod + 5s ball save), or soft plunge into the Rock-O-Meter lane to advance Playfield X.",
      multiball: "Hit the Overlord flank targets, lock a ball in the Overlord, then hit the UFO captive ball to start All My Life (Overlord) MB; 5 right ramps start Area 51 MB.",
      modes: "Shoot any lit white arrow, then shoot the left ramp to pick a City Van Mode (New York spinner or Los Angeles are safest early).",
      multipliers: "Right orbit into the Rock-O-Meter lane 3x for 2x Playfield (again for 3x). Inlane Ray Gun targets give 2x/4x on the next shot."
    },
    strategy: "Easiest mode: New York (spinner).\n1. Shoot any lit white arrow, then shoot the left ramp and choose New York.\n2. Rip the center spinner and lit shots to build progress.\n3. Finish at the center Overlord before the timer expires.\n\nVan Mods: knock down the drops BEFORE hitting the paddle behind them (Engine = +time, Speakers = +shot value, Bomb = spots shots).\nMultiballs: start a City Mode, then stack Overlord MB or Area 51 MB (5 right ramps on Pro).\nMultipliers: Rock-O-Meter 2x/3x Playfield stacks with Ray Gun 2x/4x next shot.\nAdd-a-ball: Combotron MB adds a ball at the Super Jackpots; Area 51 MB adds a ball after clearing all 6 Area 51 jackpots; Overlord MB (The Pretender) adds a ball on Super Jackpots.\nModel differences: Pro has no Area 51 upper playfield or upper flipper and auto-returns Overdrive left outlane saves; Premium/LE add the Area 51 upper playfield and rising Overdrive post.\nCompetition Install: UFO action button stays active; it sets shorter mode timers and fixed Mystery order."
  },
  {
    id: "godzilla-pro",
    name: "Godzilla (Pro)",
    manufacturer: "Stern",
    year: 2021,
    pinside: "https://pinside.com/pinball/machine/godzilla-pro",
    playfieldImage: "",
    backglass: "https://img.opdb.org/af8b1df3-0f35-49ec-942a-64a6d1f91953-small.jpg",
    easterEgg: "Spin the center spinner to charge the Heat Ray, then hold the action button to collect everything lit on the playfield.",
    ballOne: {
      skillShot: "Plunge into the lane behind the upper flipper or the upper loop for points and ball save time; vary skill shots to raise their multiplier.",
      multiball: "On the Pro, wear the building down to 0% and shoot it once to start 3-ball Godzilla MB; lit tanks -> scoop for Tank Attack MB; captive ball/bridge -> right ramp for Bridge Attack MB.",
      modes: "Shoot either ramp twice to light a Kaiju Battle, then shoot the scoop (aim at the Z in GODZILLA from the left flipper) and pick a battle.",
      multipliers: "Allies can award 2x scoring; destruction jackpots and power-ups grow as you progress."
    },
    strategy: "Easiest mode: Gigan Kaiju Battle.\n1. Shoot either ramp twice, then shoot the scoop and pick Gigan.\n2. Make the lit ramp shots within the timer—alternating ramps doubles value.\n3. Those ramp shots also damage the building toward Godzilla MB.\n\nOrder: start a Kaiju Battle before Godzilla MB, since battles can't start during multiball; change cities at the scoop (London for bigger destruction jackpots).\nGodzilla MB: flashing shots are jackpots, building is the Super Jackpot after enough jackpots.\nOther MBs: Mechagodzilla MB (right spinner, shield targets, right spinner), Tank Attack MB, Bridge Attack MB.\nAdd-a-ball: in Godzilla MB, hit the 3 Mechagodzilla shield targets, then shoot the right spinner (generous grace period).\nModel differences: Pro starts Godzilla MB with one building shot once it's at 0% (Premium/LE need 3 physical locks), has no Super Train loops mode, and slower Mechagodzilla progress.\nCompetition Install: check whether the action button (Heat Ray) is enabled."
  },
  {
    id: "iron-maiden-pro",
    name: "Iron Maiden: Legacy of the Beast (Pro)",
    manufacturer: "Stern",
    year: 2018,
    pinside: "https://pinside.com/pinball/machine/iron-maiden-legacy-of-the-beast",
    playfieldImage: "",
    backglass: "https://img.opdb.org/cf430f9a-7330-4192-9aae-87c5ab522984-small.jpg",
    easterEgg: "Sweeping the drop targets in one shot awards the lit drop award plus the next one—on ball 1 that can light Trooper locks in a single hit.",
    ballOne: {
      skillShot: "Plunge to the skill shot target/lanes; skill shot hits can add ball save time.",
      multiball: "Complete the drop targets until the orbits light green, then send 3 balls into either orbit for Trooper MB; spell MUMMY at the captive ball, lock at the jump ramp target, spell MUMMY again for 2-ball Mummy MB.",
      modes: "White shots spell E-D-D-I-E, then shoot the bullseye behind the center jump ramp to start an Eddie mode (often Flight of Icarus first).",
      multipliers: "Power features raise jackpot values; mode jackpots increase through the color progression."
    },
    strategy: "Easiest mode: Flight of Icarus.\n1. Hit white shots to spell EDDIE.\n2. Shoot the center jump ramp/bullseye to start the mode.\n3. Shoot the lit ramps for jackpots; after 20M you can keep hitting ramps until the mode ends.\n4. When the mode completes, hit the bullseye within 10 seconds for the Soul Shard.\n\nStacking: start a non-multiball Eddie mode, then start Trooper MB or Mummy MB during it.\nMultiballs: Trooper MB is the more lucrative one (drop targets, then 3 orbit locks). Mummy MB is 2-ball.\nAdd-a-ball: Mummy MB and the Eddie multiballs (Aces High, Rime of the Ancient Mariner) light add-a-ball shots (yellow inserts); Trooper MB has no standard add-a-ball.\nModel differences: Pro starts modes at the bullseye behind the jump ramp and uses a virtual Mummy lock at the jump ramp target; Premium/LE start modes under the jump ramp and physically lock Mummy balls on the left ramp.\nCompetition Install: ball save is often reduced; the left outlane skill shot may be disabled."
  },
  {
    id: "jaws-pro",
    name: "JAWS (Pro)",
    manufacturer: "Stern",
    year: 2024,
    pinside: "https://pinside.com/pinball/machine/jaws-pro",
    playfieldImage: "",
    backglass: "https://img.opdb.org/80c09af9-aa5d-426d-8111-b5ab93e09cfb-small.jpg",
    easterEgg: "Quickshot is the signature combo: light it at the mini-flipper lane, shoot the harpoon lane, then quickly hit the moving Shark Fin.",
    ballOne: {
      skillShot: "Light plunge into the pop bumpers for the Level 1 skill shot (5M + ball save); secret: clean plunge to the flippers, then the center captive ball.",
      multiball: "Hit the chum bucket captive ball to advance the chum line, raise the fin via the harpoon lane, then shoot the fin to attach a barrel and start Jaws MB; right ramp starts Bounty Hunt MB when lit.",
      modes: "Hit the shark cage captive ball to light Shark Encounters at the main shots, then shoot a lit encounter shot (center ramp = Scars).",
      multipliers: "Machete (left 3-bank, armed at an inlane) multiplies the next shot; extra shark cage hits can give the next encounter 2x scoring."
    },
    strategy: "Easiest mode: Scars Shark Encounter (center ramp).\n1. Hit the shark cage captive ball to light encounters; extra hits bank a 2x encounter boost.\n2. Shoot the center ramp to start Scars.\n3. Shoot the lit shots, then collect the encounter jackpot—save a machete for it.\n4. Completing Scars permanently adds +1x to the machete.\n\nQuickshots: go for them early to earn Gear (shark cage fin ball save, binoculars, barrel hook).\nMultiballs: use the first Jaws MB as a utility and stack Night Swim or Beach Panic with it. Bounty Hunts: start with Mako, whose perk makes later bounties faster.\nAdd-a-ball: Jaws MB 1 adds a ball at 3 chum-bucket hits; Jaws MB 2 at 8 chum hits.\nModel differences: Pro lacks the Premium/LE Lookout Tower and some upper shots; core rules are the same.\nCompetition Install: check action button (life ring) availability."
  },
  {
    id: "james-bond-007-pro",
    name: "James Bond 007 (Pro)",
    manufacturer: "Stern",
    year: 2022,
    pinside: "https://pinside.com/pinball/machine/james-bond-007-pro",
    playfieldImage: "",
    backglass: "https://img.opdb.org/696f28f7-443e-4bab-97a6-69d2ec333005-small.jpg",
    easterEgg: "Smart missiles (action button) collect the most valuable lit shot, so in multiball one press can score both a jackpot and a mode award.",
    ballOne: {
      skillShot: "Hold the left flipper and plunge, then shoot a lit purple shot for a Super Skill Shot—the side ramp starts the first henchman mode, the left eject lights Jetpack MB.",
      multiball: "Shoot the left eject, then the left ramp for Jetpack MB; complete the Bird 1 drop targets and lock 3 at the center loop for Bird 1 MB.",
      modes: "Shoot the right ramp to start a villain mode; shoot the side ramp (upper flipper) to start a henchman mode.",
      multipliers: "Shoot the upper loop when flashing to collect Bond Women, then press the action button for a timed playfield multiplier up to 7x."
    },
    strategy: "Easiest mode: a villain mode from the right ramp (e.g. Dr. No).\n1. Super skill shot to the left eject to light Jetpack MB.\n2. Shoot the right ramp to start a villain mode and follow the lit arrows.\n3. Start Jetpack MB (left ramp) while the mode runs so mode shots and jackpots stack.\n\nMultiballs: Jetpack MB—shoot the center loop quickly to lock in the jackpot value, then lit jackpots; 5 jackpots light the left ramp double jackpot, then Super + add-a-ball. Bird 1 MB—make shots from the left flipper; right after it starts, hit the upper loop or side ramp 3x for the MB extension.\nBond Women: collect at the upper loop and activate with the action button before multiballs.\nAdd-a-ball: Jetpack MB lights add-a-ball with its Super Jackpot shot; Bird 1 MB has a one-time extension instead.\nModel differences: Pro has no moving jetpack; on Premium/LE the jetpack moves over the dragon tank for the Super.\nCompetition Install: smart missiles and Bond Women need the action button—check it is enabled."
  },
  {
    id: "john-wick-pro",
    name: "John Wick (Pro)",
    manufacturer: "Stern",
    year: 2024,
    pinside: "https://pinside.com/pinball/machine/john-wick-pro",
    playfieldImage: "",
    backglass: "https://img.opdb.org/7e88a55a-05ce-4877-b4a7-77fe2dba2700-small.jpg",
    easterEgg: "Enemies standing in front of shots act as +1x shot multipliers (up to 4x with 3 enemies), so herd them onto the shots you plan to hit.",
    ballOne: {
      skillShot: "Clean plunge into the Weapons Crate VUK for the Baba Yaga skill shot (1.5M + auto-start a job).",
      multiball: "Bash the car to qualify, then shoot the lit left orbit for Car MB; bash the captive ball to spell WINSTON and lock 3 at the center ramp for Deconsecrated MB.",
      modes: "Charge the Weapons Crate to 3 blue lights, touch a faction shot to choose the job, then shoot the crate VUK to start it; cash jobs at the left eject.",
      multipliers: "Enemies give +1x per enemy on a shot; spell YAGA and press the action button for Lights Out (2x scoring 30s); BABA raises Bonus X."
    },
    strategy: "Easiest mode: a Job (Security Detail or Heist) stacked with multiball.\n1. Spawn enemies with the Red Circle bumper and standups.\n2. Charge the Weapons Crate, pick the job with its faction shot, and start it at the crate.\n3. Shoot job shots with enemies in front for multiplied values; jobs add +3s per shot.\n4. Cash the job at the left eject for 20% of the job total plus a perk.\n\nMultiballs: stack Deconsecrated MB (captive ball WINSTON -> center ramp locks) or Car MB with a running job. Excommunicado MB from the Red Circle.\nBattles: 10 enemies defeated in single-ball play lights adversary battles at the left eject.\nAdd-a-ball: cash the Tarasov job for an add-a-ball perk; after Task a Crew is cashed, on your last ball in a multiball, hold (don't tap) the action button to add a ball (once per ball).\nModel differences: Pro uses virtual locks, a bash-only car and a standup crate; Premium/LE add physical locks and a motorized car.\nCompetition Install: Lights Out 2x needs the action button—check it is enabled."
  },
  {
    id: "king-kong-pro",
    name: "King Kong: Myth of Terror Island (Pro)",
    manufacturer: "Stern",
    year: 2025,
    pinside: "https://pinside.com/pinball/machine/king-kong-myth-of-terror-island-pro",
    playfieldImage: "",
    backglass: "https://img.opdb.org/305c30e1-33d5-4e2d-9c8a-7de3f8210022-small.jpg",
    easterEgg: "Top players stack Pterodactyl Attack with King Kong MB, then Save Ann from Giant Spider with Giant Spider MB.",
    ballOne: {
      skillShot: "Plunge into the Pit targets for the skill shot, or into the River Lane near the mini-flipper for the Super Skill Shot.",
      multiball: "Complete drop target sets to light locks at the center ramp, lock 3, then shoot the right orbit to start King Kong MB (Pro); Pit shots start the Spider Pit MBs.",
      modes: "Qualify Scenes such as Pterodactyl Attack (shoot the lit drop, then Kong Cave for the Cave Award) and Save Ann (lit shots build Gong value).",
      multipliers: "Left ramp gives 2x jackpot in Kong MB; completing green arrows lights a timer that doubles all jackpots."
    },
    strategy: "Easiest mode: Pterodactyl Attack.\n1. Qualify the Scene, then start Pterodactyl Attack.\n2. Shoot the lit drop to light Kong Cave.\n3. Shoot Kong Cave to collect the Cave Award.\n\nStacking: qualify Kong MB, start Pterodactyl Attack, then start Kong MB; later qualify and start Save Ann, then Giant Spider MB.\nMultiballs: King Kong MB—complete drops to light jackpots (center spinner first, then right orbit); left ramp 2x jackpot, side ramp Super. Spider Pit MBs start after Pit shots; pick the lit Pit target, Giant Spider is best.\nAdd-a-ball: King Kong MB adds a ball (once per MB) by shooting the Gong twice; during any Spider Pit MB, light Island Mystery (river shots) and collect it at the Kong Cave VUK for an add-a-ball.\nModel differences: On the Pro the 3rd lock does not start Kong MB—shoot the right orbit to start it; Premium/LE start it on the 3rd lock.\nCompetition Install: The T-Rex fight uses action-button mashing to add balls, so check the action button is enabled; Kong and Pit add-a-balls are shot-based."
  },
  {
    id: "led-zeppelin-pro",
    name: "Led Zeppelin (Pro)",
    manufacturer: "Stern",
    year: 2020,
    pinside: "https://pinside.com/pinball/machine/stern-led-zeppelin-pro",
    playfieldImage: "",
    backglass: "https://img.opdb.org/71ff43a2-3d28-47fb-b9c3-8028ab7414f2-small.jpg",
    easterEgg: "A song plays the whole time and is itself the mode timer—when the song ends, the next mode starts automatically.",
    ballOne: {
      skillShot: "Plunge into the blinking L-E-D target for points and a few seconds of ball save; pick your song with the flippers before plunging.",
      multiball: "Shoot the left eject and pick a Tour, then collect Tour locks for Tour MB; shoot the ROCK bank to light locks and the left ramp to lock for Zeppelin MB.",
      modes: "Songs are modes: shoot the lit shots (they move with the song) to earn Record Sales and Gold Records; loop the center ramp during guitar solos.",
      multipliers: "Clear all four banks (Ball Save, LED, ZEP, ROCK), then hit the Icarus standup to start Icarus X playfield multiplier; combos into a bank raise its multiplier."
    },
    strategy: "Easiest mode: any song mode (pick the one you like).\n1. Pick a song in the shooter lane and plunge to the lit L-E-D target.\n2. Shoot the lit shots as they move through the song to earn Record Sales.\n3. During guitar solos, loop the center ramp for mode points.\n\nMultiballs: always make progress toward a Tour; Tour MB and Zeppelin MB are the Pro multiballs. Start multiball while a song runs.\nMultipliers: build the four bank multipliers evenly, then hit Icarus for Icarus X; play multiballs under Icarus X.\nAdd-a-ball: during any multiball, hit the Icarus standup 3 times, or press the action button when it is lit red.\nModel differences: Pro has two main multiballs; Premium/LE add Electric Magic MB with a pop-up spinner.\nCompetition Install: action-button add-a-ball needs the button enabled—use the Icarus standup if it is disabled.\nSafety: outlanes are deadly; avoid sending the ball above the slings."
  },
  {
    id: "pokemon-pro",
    name: "Pokémon (Pro)",
    manufacturer: "Stern",
    year: 2026,
    pinside: "https://pinside.com/pinball/machine/pokemon-pro",
    playfieldImage: "",
    backglass: "https://img.opdb.org/fd10f07d-ffdf-4a45-a8e1-32546e3e4b52-small.jpg",
    easterEgg: "The Pokédex triple captive ball is the hub: it scans caught Pokémon, finishes story modes and cashes combos.",
    ballOne: {
      skillShot: "Full plunge into the flashing top lane (+2x bonus multiplier), or hold the left flipper and shoot the center lane to complete BATTLE and lower the Meowth balloon.",
      multiball: "Spell B-A-T-T-L-E on the center banks to lower the Meowth balloon, bash it 3x, then shoot the lane beneath it for Team Rocket MB; Pikachu story mode is a 2-ball MB from the right ramp.",
      modes: "Hit a starter's home shot 3x to start its story mode (right ramp = Pikachu), then finish at the captive ball; catch Pokémon via bumpers -> captive ball scan -> purple shots -> left ramp.",
      multipliers: "Completing a story mode gives a 2x shot multiplier; berry targets light 20s of 2x Playfield; top lanes build Bonus X."
    },
    strategy: "Easiest mode: Pikachu vs. Raichu story mode (2-ball MB).\n1. Hit the center BATTLE targets early and hit the right ramp 3x to prepare Pikachu.\n2. Shoot the right ramp to start the mode.\n3. Collect 3 captive-ball Super Jackpots to finish it and earn a shot multiplier.\n\nCatch first: catching Pokémon multiplies the next story mode; winning Rival Battles (Town Scoop) multiplies Team Rocket jackpots.\nMultiballs: Team Rocket MB—6 jackpots light the Super, which opens unlimited Supers for ~15-20s. Stack Bulbasaur or Squirtle story modes with it.\nMultipliers: put 2x shot multipliers on the left ramp and right-orbit spinner; layer berry 2x Playfield over big windows.\nAdd-a-ball: in Team Rocket MB, re-spell BATTLE and press the action button while it blinks green. Pikachu MB has none.\nModel differences: rules are the same across Pro/Premium/LE; Premium/LE add toys.\nCompetition Install: the Team Rocket add-a-ball needs the action button—check it is enabled."
  },
  {
    id: "rush-pro",
    name: "Rush (Pro)",
    manufacturer: "Stern",
    year: 2022,
    pinside: "https://pinside.com/pinball/machine/stern-rush-pro",
    playfieldImage: "",
    backglass: "https://img.opdb.org/d5240fe1-bed4-4775-bcdd-6a17a0ba8532-small.jpg",
    easterEgg: "Tap the center button to change which way the ramp diverts, like The Shadow.",
    ballOne: {
      skillShot: "Soft plunge and shoot any red arrow (side scoop is worth most); combo inner loop into side ramp/scoop for double.",
      multiball: "Shoot the Time Machine repeatedly for Time Machine MB; hit the Whitewater ramp standups to light locks, lock at the side scoop for Far Cry MB; collect instruments at the drops for Freewill MB.",
      modes: "Shoot blinking records to qualify a mode, then shoot the Time Machine to start it; the mode is the color you've collected most.",
      multipliers: "Completing modes assigns shot multipliers (rainbow records); rip the spinner to light Bonus X, collected at the upper loop."
    },
    strategy: "Easiest mode: Working Man (orange) or Big Money (pink).\n1. Shoot blinking records to qualify a mode; shoot RUSH standups to change record colors.\n2. Shoot extra blinking records before starting to add 10% per record.\n3. Shoot the Time Machine to start the mode, then shoot the lit shots (faster flashing = more).\n\nStacking: start a mode, then a multiball, and use multiball to progress toward other multiballs.\nMultiballs: Time Machine MB (three variants, changed at the dead-end lane), Far Cry MB, Freewill MB, and stackable Headlong Flight MB from pop bumpers.\nAdd-a-ball: inlanes light Mystery at the bottom scoop, which can add a ball during MB; Freewill MB adds a ball at the standup behind the drops; if the center button glows green, hold it for add-a-ball.\nModel differences: Pro/Premium/LE share the core rules.\nCompetition Install: center button features (ramp divert, add-a-ball) need the button enabled."
  },
  {
    id: "sonic-special",
    name: "Sonic the Hedgehog (Special)",
    manufacturer: "Jersey Jack Pinball",
    year: 2026,
    pinside: "https://pinside.com/pinball/machine/sonic-the-hedgehog-special",
    playfieldImage: "",
    backglass: "https://img.opdb.org/c544ab65-c864-4e3f-96e9-877cb8111d3f-c36bbdc5-small.jpg",
    easterEgg: "On ball 1, Eggman confronts Sonic: reach the upper playfield and hit Eggman within 20 seconds for a hurry-up and stronger boss battles.",
    ballOne: {
      skillShot: "Press a flipper before plunging to switch the skill shot award to Pink (super), then plunge; on ball 1 take the center or left ramp to the upper playfield and hit Eggman.",
      multiball: "Spell H-E-R-O to complete a hero team, then hit the left BASH standup for Sonic Heroes MB; hit the inline drop-target lockup to start Chaos Emerald MB (6-ball on later runs).",
      modes: "Pick a zone with the Spin-Dash button, hit the roving checkpoint shots to light the Goal Ring, then center ramp to the battle deck and hit the Eggmobile.",
      multipliers: "During multiball, hit the left BASH standup to hold a ball and slam the captive lock to multiply the live jackpot; rings from the inlanes add to bonus."
    },
    strategy: "Easiest mode: Green Hill Zone.\n1. Pick Green Hill with the Spin-Dash button before plunging.\n2. Hit the lit checkpoint shots as they rove around the playfield.\n3. When the Goal Ring is lit, shoot the center ramp to the battle deck and hit the Eggmobile to win the boss fight.\n\nSide modes: Chao Garden (left orbit loops), Badnik Attack (right standups), Tails hurry-up via spinner then left inlane.\nMultiballs: Sonic Heroes MB once a H-E-R-O team is complete (action button can hold it to collect more teams). Chaos Emerald MB from the inline drop-target lockup; collect emeralds there during it, and all 7 emeralds qualify Super Sonic.\nAdd-a-ball: Sonic Heroes MB lights add-a-ball at the lockup after the starting ball save expires; in the Boss Rush, completing all 6 Badnik targets lights add-a-ball at the lockup (once per Boss Rush).\nModel differences: Special, Arcade and CE editions share the same rules and playfield.\nCompetition Install: Jersey Jack, no Stern action button; the Spin-Dash button picks zones and the action button can delay Sonic Heroes MB."
  },
  {
    id: "starwars-foe-pro",
    name: "Star Wars: Fall of the Empire (Pro)",
    manufacturer: "Stern",
    year: 2025,
    pinside: "https://pinside.com/pinball/machine/star-wars-fall-of-the-empire-pro",
    playfieldImage: "",
    backglass: "https://img.opdb.org/68defeaf-e2bd-48c1-893e-e9f9853dd5b1-small.jpg",
    easterEgg: "Spelling J-E-D-I through the orbit shots lights a ball save, similar to JAWS.",
    ballOne: {
      skillShot: "Every shot is lit off the plunge; hitting one quickly is a super. Aim for the Droids target to spot a Hoth lock.",
      multiball: "Hit the Droids light-lock target, then lock 3 at the Luke scoop for Battle of Hoth; repeated Death Star ramp shots start the first Falcon feature, which is multiball.",
      modes: "Spell F-O-R-C-E at the standups to light the main shots, then hit one to start that rebel's mission.",
      multipliers: "Pop hits light 2x shots; completing a mode multiplies future modes, so repeat the same mode."
    },
    strategy: "Easiest path: get a multiball ready, then stack a mode.\n1. Hit the Droids target, then lock balls for Battle of Hoth MB.\n2. Spell FORCE and start a mission mode before or during the multiball—modes, features and events stack.\n3. Repeat the same mode to build its multiplier.\n\nMultiballs: Battle of Hoth; Falcon features from repeated ramp shots (first is multiball); Death Star locks.\nEvents: shoot the Sarlacc Pit and choose a Jabba event with the action button (the Rancor is best).\nAdd-a-ball: shoot the Sarlacc Pit when add-a-ball is lit during multiball.\nModel differences: Pro has a fixed center ramp and no Jedi Save; Premium/LE add a moving ramp and Jedi Save.\nCompetition Install: Jabba event selection uses the action button—check it is enabled."
  },
  {
    id: "stranger-things-pro",
    name: "Stranger Things (Pro)",
    manufacturer: "Stern",
    year: 2019,
    pinside: "https://pinside.com/pinball/machine/stern-stranger-things-pro",
    playfieldImage: "",
    backglass: "https://img.opdb.org/dd165916-0430-4bf1-8efe-278aa8ece1f3-small.jpg",
    easterEgg: "Locks are on the left ramp like White Water and can be backhanded; locking during multiball briefly holds a ball and starts 2x scoring.",
    ballOne: {
      skillShot: "Plunge to the flashing drop target (500K), or to the far left saucer for the Super Skill Shot (1M).",
      multiball: "Light locks and lock balls at the left ramp to start multiball.",
      modes: "Shoot a shot 3 times to start its mode; after every shot has been shot 3 times, Total Isolation starts.",
      multipliers: "Right inner loop 10x lights 2x scoring; inlanes alternate between Bonus X and Mystery; combo shots score 2x."
    },
    strategy: "Easiest mode: any single-shot mode.\n1. Pick one safe shot and hit it 3 times to start its mode.\n2. Follow the lit mode shots to complete it.\n3. Repeat with other shots; after all shots reach 3 hits, Total Isolation starts (shoot shots, collect Super at center, repeat).\n\nUpside Down: starts after a set number of switch hits (fixed in competition). Hit the drops right away; skip it once the hurry-up drops below 3M.\nMultiballs: left ramp locks start multiball; combo shots score double.\nMultipliers: right inner loop 10x for 2x scoring; build Bonus X via inlanes.\nAdd-a-ball: during multiball, shoot the left inner orbit when add-a-ball is lit.\nModel differences: Pro/Premium/LE share core rules; Premium/LE add the Demogorgon and other toys.\nCompetition Install: Add-a-ball is shot-based (left inner orbit), so no action button is needed."
  },
  {
    id: "vulcan",
    name: "Vulcan",
    manufacturer: "Gottlieb",
    year: 1977,
    pinside: "https://pinside.com/pinball/machine/vulcan",
    playfieldImage: "",
    backglass: "https://img.opdb.org/8a617271-3d24-441e-950a-3756c35d031a-small.jpg",
    easterEgg: "Vulcan is a 1977 Gottlieb electro-mechanical game with score reels—bonus starts at 19K and grows with drop target hits.",
    ballOne: {
      skillShot: "Plunge to any top lane, but don't let the ball fall down the left orbit.",
      multiball: "None—single-ball EM game.",
      modes: "No modes; collect numbers 1-5, complete the white drop targets and the center green drops to build bonus and saucer value.",
      multipliers: "Each collected number lights a white drop for 3 bonus advances; completing all five white drops doubles bonus."
    },
    strategy: "Easiest path: build and double the bonus.\n1. Shoot the left orbit up top to collect numbers 1-4 (number 5 is a standup) until you have at least three.\n2. Complete the white upper drop targets—lit ones advance bonus 3x, and completing all five doubles bonus.\n3. Complete the center green drop bank to raise the upper-right saucer to 5,000.\n4. Then shoot the left orbit repeatedly: lit red star rollovers score on the way up and the bumpers may feed the saucer.\n\nMultiballs: none.\nAdd-a-ball: none (no multiball).\nSafety: drop target rebounds and balls off the center wedge can go out the right outlane or center drain; favor the right flipper.\nModel differences: none.\nCompetition Install: Not applicable (1977 Gottlieb EM, no action button)."
  },
  {
    id: "alien-poker",
    name: "Alien Poker",
    manufacturer: "Williams",
    year: 1980,
    pinside: "https://pinside.com/pinball/machine/alien-poker",
    playfieldImage: "https://pinballnirvana.com/forums/media/alien-poker-williams-1980-playfield.8982/full",
    backglass: "https://img.opdb.org/a2d60fdd-cd96-4048-9648-e36576a5ee56-small.jpg",
    easterEgg: "Center drop targets hit out of order pop back up, so the Royal Flush only stays down when you hit 10-J-Q-K-A from right to left.",
    ballOne: {
      skillShot: "Plunge hard so the ball goes around to the King lanes up top.",
      multiball: "None—single-ball game.",
      modes: "No modes; complete King lane sets to raise the Royal Flush multiplier, then clear the center drops in order.",
      multipliers: "Each completed set of King lanes adds 1x to the Royal Flush, up to 4x. Lit Joker standups raise Bonus X up to 5x."
    },
    strategy: "Easiest path: build the Royal Flush multiplier, then cash ordered flushes.\n1. Keep sending the ball up top until you complete the King lanes three times, putting the Royal Flush multiplier at 4x. The left return lane can spot a King.\n2. Then shoot the center drop targets in order from right to left: 10, J, Q, K, A. In-order targets stay down; out-of-order ones pop back up.\n3. A flush hit fully in order is worth 100K times the multiplier (400K at 4x). Repeat.\n\nBonus: side saucers add 3K and King lanes 1K to base bonus (max 78K). Shoot a Joker standup only when it is lit to raise Bonus X, up to 5x (390K max bonus). Don't tilt—you lose bonus and Royal Flush multiplier progress.\nMultiballs: none.\nAdd-a-ball: none (no multiball).\nModel differences: none.\nCompetition Install: Not applicable (1980 Williams, no action button). Most drains come from drop-target rebounds, so pick the safest of the three lower flippers for each target."
  },
  {
    id: "buck-rogers",
    name: "Buck Rogers",
    manufacturer: "Gottlieb",
    year: 1980,
    pinside: "https://pinside.com/pinball/machine/buck-rogers",
    playfieldImage: "",
    backglass: "https://img.opdb.org/2d1358eb-584f-43bb-b444-3f864e53cbeb-small.jpg",
    easterEgg: "The upper-right saucer collects your bonus during the ball once base bonus is maxed, then resets base bonus—but your bonus multiplier stays for the rest of the ball.",
    ballOne: {
      skillShot: "Plunge to whichever of the C and U top lanes the left orbit does not usually drop into; B and K can come from the return lanes.",
      multiball: "None—single-ball game.",
      modes: "No modes; hit the top captive ball to Return to Base, then complete the yellow left drops to raise Bonus X.",
      multipliers: "After Return to Base, each completed pair of yellow drop targets raises Bonus X by one, up to 5x. Base bonus maxes at 20K."
    },
    strategy: "Easiest path: light and raise Bonus X, then collect bonus.\n1. Hit the top center captive ball hard, slightly off center, until Return to Base lights the yellow drop targets.\n2. Complete pairs of the yellow drops on the left to raise Bonus X toward 5x.\n3. Build base bonus to 20K so the upper-right saucer lights Collect Bonus, but wait until Bonus X is at least 4x.\n4. Collect at the saucer, then go back up the left side and collect again—Bonus X stays for the rest of the ball.\n\nIgnore the right red drops and the B-U-C-K special lanes. Use the center post if it is installed.\nMultiballs: none.\nAdd-a-ball: none (no multiball).\nModel differences: none.\nCompetition Install: Not applicable (1980 Gottlieb, no action button). Captive-ball rebounds and the left drop targets can drain straight down the middle."
  },
  {
    id: "deadpool-premium",
    name: "Deadpool (Premium)",
    manufacturer: "Stern",
    year: 2018,
    pinside: "https://pinside.com/pinball/machine/deadpool-premium",
    playfieldImage: "https://site-assets.plasmic.app/ee36b2681883bec78a31969a0fddad34.webp",
    backglass: "https://img.opdb.org/57868149-ca9e-4008-b630-62b0ac9c698e-small.jpg",
    easterEgg: "Premium replaces the Pro's DEADPOOL standup targets with two 4-bank drop targets, and adds a motorized disco ball plus an actuated ramp on the left orbit.",
    ballOne: {
      skillShot: "Plunge to the lit upper rollover, or hold the left flipper, plunge, and shoot the right ramp for the Super Skill Shot.",
      multiball: "Lock a ball behind the Lil' Deadpool drops to start Lil' Deadpool MB; lock 3 in the right ramp for Ninja MB; rip the left spinner to light Disco MB.",
      modes: "Shoot the scoop when it is lit to start a Battle (Sabertooth, Juggernaut, Mystique). Right orbit lights Chimichangas; collect them to light Quest modes.",
      multipliers: "Team-Ups boost Battles: Colossus gives 2x scoring, Wolverine double damage, Dazzler more time. SNIKT-to-right-ramp gives timed Playfield X."
    },
    strategy: "Easiest mode: Sabertooth Battle stacked with Lil' Deadpool MB.\n1. Before the Battle, earn Team-Ups, then re-hit that shot during the Battle to activate them.\n2. Shoot the lit scoop and pick Sabertooth; shoot orbits, spinners and bumpers to damage him.\n3. Hold the Lil' Deadpool lock, start the Battle, then release Lil' Deadpool MB so the multiball ball save covers the Battle.\n4. After the kill, shoot the scoop for the Final Shot.\n\nBattles: Juggernaut is the most valuable but riskiest, so stack a multiball into it. Only Lil' Deadpool MB and Ninja MB stack with Battles or Quests.\nMultiballs: Ninja MB (3 right-ramp locks) and Disco MB from the left spinner.\nAdd-a-ball: during any multiball, complete the DEADPOOL targets to light Mystery, then collect it—Mystery typically awards an add-a-ball (once per ball).\nModel differences: Premium/LE use DEADPOOL drop-target banks instead of the Pro standups, and add the disco ball, Wolverine/Dazzler figures and an actuated left-orbit ramp. Core Battles and multiballs match the Pro.\nCompetition Install: check whether the action button (Boom bombs/Team-Up actions) is active on the tournament machine."
  },
  {
    id: "dune",
    name: "Dune",
    manufacturer: "Barrels of Fun",
    year: 2025,
    pinside: "https://pinside.com/pinball/machine/dune",
    playfieldImage: "https://shop.kollectfun.com/wp-content/uploads/2025/04/Dune-PF-down.png",
    backglass: "https://img.opdb.org/3c480c9f-630a-46c3-9f7d-915dda6a0469-small.jpg",
    easterEgg: "The game cycles between day and night: Harvester Battles are the day mode, and Prophecy modes only run at night.",
    ballOne: {
      skillShot: "Pick a skill shot with the right flipper before plunging: scoop, rear scoop, or left spinner. Not flipping before the shot doubles it.",
      multiball: "Hit the Thumper bumper to activate locks, lock 2 at the orbits, then shoot the Worm for Desert Power MB; hit the drop target, then the Sand Trap, for 2-ball Fedaykin MB.",
      modes: "Day: Harvester Battle. Night: shoot the scoop to start the flashing Prophecy mode (Train, Survive, Ride, Rescue, Fight, Awaken).",
      multipliers: "Thumper items deployed with the action button give 2x/3x/4x playfield. Water and spice build resources and jackpots."
    },
    strategy: "Easiest mode: a night Prophecy mode, starting with Train or Fight.\n1. At night, use the orbits to change the flashing mode if you want, then shoot the scoop to start it.\n2. Follow the lit shots. At the midpoint you can cash out, or continue and risk it for a 5x hurry-up plus a perk.\n3. Spice collected during the day raises the Prophecy jackpot.\n\nDay: Harvester Battle—kill red soldiers and yellow thopters, then destroy the Harvester; a lit blue shot uses a Lasgun for heavy damage.\nMultiballs: Desert Power MB (Thumper bumper, orbit locks, Worm start). Build jackpots in the desert power pit before starting. Fedaykin MB is 2-ball from the Sand Trap.\nAdd-a-ball: Fedaykin MB adds a ball by shooting the Sand Trap to lock, then shooting it again while green (up to 3 added). The Ride prophecy perk lets a Thumper add a ball once per Desert Power MB.\nModel differences: one edition.\nCompetition Install: Not a Stern. Thumpers use the action button, so check it works."
  },
  {
    id: "evil-dead",
    name: "Evil Dead",
    manufacturer: "Spooky Pinball",
    year: 2024,
    pinside: "https://pinside.com/pinball/machine/evil-dead",
    playfieldImage: "",
    backglass: "https://img.opdb.org/b33afc1a-d73a-442f-8b80-5753abc85482-small.jpg",
    easterEgg: "Evil Dead is a widebody with a fruit-cellar lower playfield; the action button drops the cellar door so you can go down there.",
    ballOne: {
      skillShot: "Plunge to the roving lit GROOVY target (1M + 500K and a GROOVY letter). Hold the left flipper for a soft plunge, then hit the flashing shot within 5 seconds for the Super Skill Shot.",
      multiball: "Drop the cabin targets and lock at the Cabin VUK for Cabin MB; pop the Deadites for Double Deadite MB; load shotgun shells and go to the cellar for Boomstick MB.",
      modes: "Shoot lit white ramps to qualify a story mode, pick it with the Necronomicon captive ball, and start it at the scoop under the right ramp.",
      multipliers: "Spell GROOVY in order for +20% scoring for the rest of the ball. Blood Flood targets in the pops give a playfield multiplier. The Dagger gives a shot multiplier."
    },
    strategy: "Easiest mode: a Movie 1 story mode such as Evil Awakens or Hacked to Bits.\n1. Take the skill shot, then shoot a lit white ramp to qualify a mode.\n2. Start it at the scoop under the right ramp and follow the lit shots into the frenzy phase.\n3. Spell GROOVY and clear the Blood Flood targets before scoring the big shots.\n\nMultiballs: Cabin MB is the easiest lock multiball; cabin drops and locks carry between balls. Double Deadite MB stacks with modes. Boomstick MB is high value but the cellar drains on its own.\nAdd-a-ball: Boomstick MB can add balls in its second phase. No standard add-a-ball is listed for Cabin MB or Double Deadite MB.\nModel differences: one Collector's Edition only.\nCompetition Install: Not a Stern. The action button opens the cellar and changes the queued mode. Tournament Mode disables the Hail to the King global multiplier by default. This is a center-drain game—avoid cold bashes on the pop-up Deadites and the Hand."
  },
  {
    id: "fallout-premium",
    name: "Fallout (Premium)",
    manufacturer: "Stern",
    year: 2026,
    pinside: "https://pinside.com/pinball/machine/fallout-premium",
    playfieldImage: "https://site-assets.plasmic.app/612e78057e910d422f3f4e46b1802d00.webp",
    backglass: "https://img.opdb.org/cb3f04a8-b9dc-41f7-8635-faff0bb5e112-54a364e9-small.jpg",
    easterEgg: "Pick The Ghoul for tournament play: quest timers never drop from radiation, and the ball save lasts longer.",
    ballOne: {
      skillShot: "Plunge the flashing inlane to briefly lower the cap spinner for a cap stash.",
      multiball: "Hit the Deathclaw in its lit positions to start Deathclaw MB; spell VAULT and play a vault to reach Vault MB; load the Fat Man and clear 3 enemies for Wasteland MB.",
      modes: "Shoot the left orbit or right ramp to add HP and light quests at the scoop. The radio tower lights radio modes.",
      multipliers: "Charge power armor at the targets above the pop bumper, then hold the action button when it flashes red for 2x scoring."
    },
    strategy: "Easiest mode: a Quest, stacked with Deathclaw MB.\n1. Choose The Ghoul at the start for competition.\n2. During ball save, clear the left orbit, U-turn and right ramp to light the stimpak and add HP.\n3. Hit the Deathclaw to qualify Deathclaw MB, start a Quest at the scoop, then start Deathclaw MB so they stack.\n\nMultiballs: Deathclaw MB (three versions), Vault MB, and Wasteland MB. Power armor 2x is strong in Deathclaw MB 2.\nAdd-a-ball: any Deathclaw MB adds a ball by hitting all 4 radroach targets. Vault MB adds a ball after 5 Deathclaw hits. Wasteland MB adds a ball on its first 2 super jackpots (Fat Man).\nModel differences: Premium/LE add the lower vault playfield, magna-flip and Fat Man launcher. On Premium, vaults are Vault Experiments on the lower playfield and Wasteland enemies are upper-playfield targets; the Pro uses Find the Lunchbox and the right standups instead.\nCompetition Install: power armor 2x and VATS use the action button—check it is enabled."
  },
  {
    id: "flash-gordon",
    name: "Flash Gordon",
    manufacturer: "Bally",
    year: 1980,
    pinside: "https://pinside.com/pinball/machine/flash-gordon",
    playfieldImage: "",
    backglass: "https://img.opdb.org/ff3d81d2-7519-463a-9ec4-da892a950f1f-small.jpg",
    easterEgg: "Knocking down the single drop target above the upper flipper opens the plunger lane, and sending the ball back up that lane collects your bonus.",
    ballOne: {
      skillShot: "Soft plunge so you can shoot the upper drop targets from the upper flipper.",
      multiball: "None—single-ball game.",
      modes: "No modern modes; build bonus multipliers from the drop banks, and light timed 2x/3x playfield scoring at the center saucer.",
      multipliers: "Right inline drops give 2x and 3x, upper drops 4x, lower-left drops 5x. Lit upper targets enable 2x playfield; lower targets enable 3x playfield."
    },
    strategy: "Easiest path: raise Bonus X, then collect bonus.\n1. From the left flipper, shoot the right inline drops for 2x and 3x.\n2. Complete the upper drop bank for 4x, then the lower-left drop bank for 5x.\n3. Completing the lower-left bank lights the spinners; use them to feed the upper playfield.\n4. When bonus is high, knock down the drop above the upper flipper and shoot the plunger lane to collect bonus.\n\nPlayfield X: finishing the lit upper targets lights 2x playfield, and the lower targets light 3x, started at the center saucer. During it, shoot lit spinners or collect bonus.\nMultiballs: none.\nAdd-a-ball: none (no multiball).\nModel differences: Pinball Map lists the 1980 Bally game; OPDB also lists a 1981 version.\nCompetition Install: Not applicable (1980 Bally, no action button). The playfield is split in two, so nudge rebounds quickly."
  },
  {
    id: "foo-fighters-premium",
    name: "Foo Fighters (Premium)",
    manufacturer: "Stern",
    year: 2023,
    pinside: "https://pinside.com/pinball/machine/foo-fighters-premium",
    playfieldImage: "https://site-assets.plasmic.app/1344a366de8b4b285504b82e2e11e9c6.webp",
    backglass: "https://img.opdb.org/7f351600-3de4-45d5-8729-6857bb0d420d-small.jpg",
    easterEgg: "Premium/LE add the Area 51 upper playfield and a rising Overdrive post, while the Pro auto-returns Overdrive left outlane saves.",
    ballOne: {
      skillShot: "Short plunge into the 3 drop targets (250K + flashing Van Mod + 5s ball save), or soft plunge into the Rock-O-Meter lane to advance Playfield X.",
      multiball: "Hit the Overlord flank targets, lock a ball in the Overlord, then hit the UFO captive ball to start Overlord MB; qualify Area 51 MB and play the Area 51 upper playfield.",
      modes: "Shoot any lit white arrow, then shoot the left ramp to pick a City Van Mode (New York spinner or Los Angeles are safest early).",
      multipliers: "Right orbit into the Rock-O-Meter lane 3x for 2x Playfield (again for 3x). Inlane Ray Gun targets give 2x/4x on the next shot."
    },
    strategy: "Easiest mode: New York (spinner).\n1. Shoot any lit white arrow, then shoot the left ramp and choose New York.\n2. Rip the center spinner and lit shots to build progress.\n3. Finish at the center Overlord before the timer expires.\n\nVan Mods: knock down the drops BEFORE hitting the paddle behind them (Engine = +time, Speakers = +shot value, Bomb = spots shots).\nMultiballs: start a City Mode, then stack Overlord MB or Area 51 MB. On Premium, Area 51 is its own upper playfield, so use those shots for Area 51 jackpots.\nMultipliers: Rock-O-Meter 2x/3x Playfield stacks with Ray Gun 2x/4x next shot.\nAdd-a-ball: Combotron MB adds a ball at the Super Jackpots; Area 51 MB adds a ball after clearing all 6 Area 51 jackpots; Overlord MB (The Pretender) adds a ball on Super Jackpots.\nModel differences: Premium/LE add the Area 51 upper playfield, upper flipper and a rising Overdrive post you must time with the left flipper. Core City Modes and multiball rules match the Pro.\nCompetition Install: UFO action button stays active; it sets shorter mode timers and fixed Mystery order."
  },
  {
    id: "genesis",
    name: "Genesis",
    manufacturer: "Gottlieb",
    year: 1986,
    pinside: "https://pinside.com/pinball/machine/genesis",
    playfieldImage: "",
    backglass: "https://img.opdb.org/e9a36377-a085-4b02-afb5-5caddb0bb31c-small.jpg",
    easterEgg: "Complete all four body parts, then hit the center vari-target (the lifeforce generator) hard to bring the robot to life—and you keep the playfield multiplier for the next cycle.",
    ballOne: {
      skillShot: "Full plunge toward the top lanes; BODY letters come from the top lanes once they are unlit.",
      multiball: "After completing a new body part, shoot the flashing left or right ramp to lock, then plunge the next ball to start multiball.",
      modes: "No modes; collect the four body parts: BRAIN on the orbits, ARMS on the left ramp, BODY on the top lanes, LEGS on the right ramp.",
      multipliers: "Each new body part in the current robot cycle adds 1x playfield, up to 16x. Multiball doubles that playfield multiplier."
    },
    strategy: "Easiest path: finish body parts with the ramps, then lock for multiball.\n1. Early on, shoot the left and right ramps for ARMS and LEGS—the easiest shots, and either one can lead straight into a lock.\n2. Each new part awards 50K and raises the playfield multiplier. Duplicates only score 50K.\n3. After a new part, watch which ramp is flashing, lock there, and plunge to start multiball.\n4. In multiball, keep sending balls to the bumpers and vari-target; the doubled multiplier makes those small scores add up. Multiball is also the safer time to clear the center drops, which advance all body parts when completed left to right.\n\nOnce all four parts are done, hit the vari-target hard to complete the robot, collect the max bonus and start a new cycle without losing the multiplier.\nAdd-a-ball: none.\nModel differences: none.\nCompetition Install: Not applicable (1986 Gottlieb, no action button)."
  },
  {
    id: "indianapolis-500",
    name: "Indianapolis 500",
    manufacturer: "Bally",
    year: 1995,
    pinside: "https://pinside.com/pinball/machine/indianapolis-500",
    playfieldImage: "",
    backglass: "https://img.opdb.org/e528a229-ec0b-4237-b860-36a409f0ee66-small.jpg",
    easterEgg: "The skill shot is available again after every lock: the left ramp scores it, and the right ramp can instantly start Go for the Pole.",
    ballOne: {
      skillShot: "The plunge always returns to the right inlane. Shoot the left ramp for the skill shot, or bounce to the left flipper and shoot the right ramp to start Go for the Pole.",
      multiball: "Shoot the left orbit to light locks at the Turbo shot by the upper flipper; lock 2 to start 3-ball multiball. Complete the PIT lanes, then the right ramp, for Pit Stop MB.",
      modes: "Shoot the left orbit to light the right orbit saucer, then land in that saucer to start the flashing Speedway mode. Left ramp changes which mode is flashing.",
      multipliers: "The 3x Playfield Speedway mode triples everything for 30 seconds. Completing the PIT lanes raises Bonus X up to 8x."
    },
    strategy: "Easiest mode: Go for the Pole, if you can make the right ramp right off the plunge.\n1. On the plunge, get to the left flipper and shoot the right ramp to start and spot the first shot.\n2. Follow the lit shots to finish the mode.\n\nOther modes: left orbit lights the right orbit saucer. Use the left ramp to line up 3x Playfield with a multiball or Victory Lap. Victory Lap is collected at the center saucer.\nMultiballs: regular multiball—left orbit, two Turbo locks, then jackpots alternate ramps. Pit Stop MB—complete PIT lanes, shoot the right ramp, then hit the right ramp again fast so more jackpot shots stay lit.\nAdd-a-ball: in regular multiball, when exactly two balls are left, relock both at the Turbo to bring a third ball back. Relocking 3 scores a Super Jackpot and adds a fourth ball. Pit Stop MB has no add-a-ball.\nModel differences: none.\nCompetition Install: Not a Stern SPIKE game. Watch for an autoplunge after a lock; IFPA play is a manual plunge."
  },
  {
    id: "jaws-premium",
    name: "JAWS (Premium)",
    manufacturer: "Stern",
    year: 2024,
    pinside: "https://pinside.com/pinball/machine/jaws-premium",
    playfieldImage: "https://site-assets.plasmic.app/4a7c31480ea5ff6c4983661a2cb86217.webp",
    backglass: "https://img.opdb.org/edc643ac-37bf-4c0b-be7a-52e0915bb5a1-small.jpg",
    easterEgg: "Premium/LE add the Orca upper playfield, a Lookout Tower ramp, an extra flipper and a motorized shark that the Pro does not have.",
    ballOne: {
      skillShot: "Light plunge into the pop bumpers for the Level 1 skill shot (5M + ball save); secret: clean plunge to the flippers, then the center captive ball.",
      multiball: "Hit the chum bucket captive ball to advance the chum line, raise the fin via the harpoon lane, then shoot the fin to attach a barrel and start Jaws MB; right ramp starts Bounty Hunt MB when lit.",
      modes: "Hit the shark cage captive ball to light Shark Encounters at the main shots, then shoot a lit encounter shot (center ramp = Scars).",
      multipliers: "Machete (left 3-bank, armed at an inlane) multiplies the next shot; extra shark cage hits can give the next encounter 2x scoring."
    },
    strategy: "Easiest mode: Scars Shark Encounter (center ramp).\n1. Hit the shark cage captive ball to light encounters; extra hits bank a 2x encounter boost.\n2. Shoot the center ramp to start Scars.\n3. Shoot the lit shots, then collect the encounter jackpot—save a machete for it.\n4. Completing Scars permanently adds +1x to the machete.\n\nQuickshots: go for them early to earn Gear. On Premium, the Lookout Tower and Orca upper playfield add shots, but the encounter plan is the same.\nMultiballs: use the first Jaws MB as a utility and stack Night Swim or Beach Panic with it. Bounty Hunts: start with Mako.\nAdd-a-ball: Jaws MB 1 adds a ball at 3 chum-bucket hits; Jaws MB 2 at 8 chum hits.\nModel differences: Premium adds the Orca upper playfield, Lookout Tower ramp, extra flipper, motorized shark and drop targets. Core encounter and multiball rules match the Pro.\nCompetition Install: check action button (life ring) availability."
  },
  {
    id: "labyrinth",
    name: "Jim Henson's Labyrinth",
    manufacturer: "Barrels of Fun",
    year: 2023,
    pinside: "https://pinside.com/pinball/machine/barrels-of-fun-labyrinth",
    playfieldImage: "",
    backglass: "https://img.opdb.org/89b8fb68-8658-4138-9d2a-b72f3fc472df-small.jpg",
    easterEgg: "In The Four Guards, the guards tell you the opposite of the truth—the correct door color is the opposite of what they say, just like in the movie.",
    ballOne: {
      skillShot: "Medium plunge to the upper flipper, then shoot the center ramp or the change-mode target for a skill shot.",
      multiball: "Complete the green targets to light Brick Keeper locks: first at the left orbit, then the center ramp, then start multiball at the right orbit.",
      modes: "Spell LABYRINTH on the white-arrow shots, then start the flashing mode at either side of the U-turn.",
      multipliers: "Collecting an Orb and then hitting a shot puts a shot multiplier there; up to 3 Orbs can stack on one shot."
    },
    strategy: "Easiest mode: The Cleaners.\n1. Spell LABYRINTH. Use the change-mode target to pick The Cleaners if you want.\n2. Start it at either side of the U-turn.\n3. Rip the left-orbit spinner to build the hurry-up, then shoot the right orbit to collect. Three collects finish it.\n\nFriends: yellow, orange and blue shots advance Hoggle, Ludo and Sir Didymus and their rewards.\nMultiballs: Brick Keeper MB is the main lock multiball. Friend MB starts after collecting jackpots for the three friends; hold a flipper to delay it and build friend levels.\nAdd-a-ball: Fireys mode adds a ball each time you hit the trapped captive ball and pop a Firey head, up to 5. Sir Didymus level 2 reward lights Helping Hands add-a-ball once per multiball at the helping hands scoop.\nModel differences: one edition.\nCompetition Install: Not a Stern. Brick Keeper MB can be lit on ball 3 if it hasn't started, depending on settings."
  },
  {
    id: "jurassic-park-premium",
    name: "Jurassic Park (Premium)",
    manufacturer: "Stern",
    year: 2019,
    pinside: "https://pinside.com/pinball/machine/jurassic-park-premium",
    playfieldImage: "https://site-assets.plasmic.app/9164650fdcdba55dd0f97813c3c30885.webp",
    backglass: "https://img.opdb.org/076433ba-52f0-47cf-9dda-f78bbeb752aa-small.jpg",
    easterEgg: "Premium/LE have an animatronic T-Rex that can eat and throw the ball, a motorized Raptor Pen lock, and a spinning helicopter the Pro does not have.",
    ballOne: {
      skillShot: "Soft plunge to the right flipper and shoot the pops standup for the 20M Secret Skill Shot (+12s ball save + Amber boost), or full plunge for the left ramp -> right ramp -> side ramp -> right orbit combo.",
      multiball: "Hit the truck captive ball to spell T-REX and shoot the left ramp for Feed T-Rex (2-ball MB); shoot the Raptor Pen to capture and drop the fence for Raptor Tri-Ball; spell C-H-A-O-S and hit the pops standup for Chaos Multiball.",
      modes: "Shoot 1 white MAP arrow (3 after Paddock 1), then shoot the left ramp to start a Paddock Rescue mode; capture 1 dino to light the Control Room shot for a Control Room mode.",
      multipliers: "Hit flashing blue targets to light Supply Drop, collect Supply Drop to light the 2x Scoring standup (45s of 2x playfield)."
    },
    strategy: "Easiest mode: Level 1 Paddock — Brachiosaurus (Right Path, Very Low aggression; Gallimimus on Left Path is also Level 1).\n1. Shoot 1 white MAP arrow to light Advance Paddock (hit the truck if needed to point the path right), then shoot the left ramp to start the Paddock.\n2. Shoot 1 lit Rescue shot to rescue staff and light Set Trap.\n3. Hit either lit Set Trap target behind the truck, then shoot either flashing Capture shot to capture the dino.\n\nMultiballs: stack a Paddock (and a Control Room mode once lit) with Feed T-Rex, Raptor Tri-Ball or Chaos Multiball. Capturing Spinosaurus qualifies King of the Island.\nMultipliers: flashing blue targets -> Supply Drop -> 2x Scoring standup for 45s of 2x playfield, saved for a multiball stack.\nAdd-a-ball: Feed T-Rex, Raptor Tri-Ball and King of the Island award add-a-ball on your first Supply Drop during multiball. Chaos Multiball adds a ball from pop bumper hits (10 pops for the first, +10 each later one).\nModel differences: Premium/LE add the ball-eating T-Rex, motorized Raptor Pen lock and spinning helicopter. Core Paddock and multiball rules match the Pro.\nCompetition Install: Does NOT disable the action button—Smart Missile selection stays active. It disables Escape at game start and makes Super Supply Drop Amber awards deterministic."
  },
  {
    id: "king-kong-premium",
    name: "King Kong: Myth of Terror Island (Premium)",
    manufacturer: "Stern",
    year: 2025,
    pinside: "https://pinside.com/pinball/machine/king-kong-myth-of-terror-island-premium",
    playfieldImage: "https://site-assets.plasmic.app/2894b09147fb6be7a69b378bf1e99b5e.webp",
    backglass: "https://img.opdb.org/359b002f-0eac-4999-b582-67238bbeb9e5-small.jpg",
    easterEgg: "Premium/LE start King Kong MB on the 3rd lock and add a moving Kong, a bashable gong and an elevated train lock.",
    ballOne: {
      skillShot: "Plunge into the Pit targets for the skill shot, or into the River Lane near the mini-flipper for the Super Skill Shot.",
      multiball: "Complete drop target sets to light locks at the center ramp; on Premium the 3rd lock starts King Kong MB. Pit shots start the Spider Pit MBs.",
      modes: "Qualify Scenes such as Pterodactyl Attack (shoot the lit drop, then Kong Cave for the Cave Award) and Save Ann (lit shots build Gong value).",
      multipliers: "Left ramp gives 2x jackpot in Kong MB; completing green arrows lights a timer that doubles all jackpots."
    },
    strategy: "Easiest mode: Pterodactyl Attack.\n1. Qualify the Scene, then start Pterodactyl Attack.\n2. Shoot the lit drop to light Kong Cave.\n3. Shoot Kong Cave to collect the Cave Award.\n\nStacking: qualify Kong MB, start Pterodactyl Attack, then start Kong MB; later qualify and start Save Ann, then Giant Spider MB.\nMultiballs: King Kong MB—complete drops to light jackpots (center spinner first, then right orbit); left ramp 2x jackpot, side ramp Super. Spider Pit MBs start after Pit shots; pick the lit Pit target, Giant Spider is best.\nAdd-a-ball: King Kong MB adds a ball (once per MB) by shooting the Gong twice; during any Spider Pit MB, light Island Mystery (river shots) and collect it at the Kong Cave VUK for an add-a-ball.\nModel differences: Premium/LE start Kong MB on the 3rd lock; the Pro must shoot the right orbit after 3 locks. Premium/LE add the moving Kong, bash gong and elevated train lock.\nCompetition Install: The T-Rex fight uses action-button mashing to add balls, so check the action button is enabled; Kong and Pit add-a-balls are shot-based."
  },
  {
    id: "metallica-remastered-premium",
    name: "Metallica Remastered (Premium)",
    manufacturer: "Stern",
    year: 2024,
    pinside: "https://pinside.com/pinball/machine/metallica-remastered",
    playfieldImage: "https://site-assets.plasmic.app/a72326b9470fb11054134108a8bd1523.webp",
    backglass: "https://img.opdb.org/c938188f-e622-45a3-b558-0d6b03e6e6e8-small.jpg",
    easterEgg: "On Remastered, completing the four pick targets in single-ball play starts 72 Seasons, a countdown to collect 72 switch hits before the ball drains.",
    ballOne: {
      skillShot: "Plunge to the lit lane, or shoot a ramp right after the plunge for the skill shot.",
      multiball: "Four multiballs: Electric Chair, Grave Marker, Snake and Coffin. Each is qualified by its own shots, then started at that feature.",
      modes: "Crank It Up and Lady Justice are the main modes. On Remastered, pick targets in single-ball play start 72 Seasons.",
      multipliers: "During any multiball, complete the four pick standups to light the Snake for 20 seconds of 2x playfield."
    },
    strategy: "Easiest multiball: Grave Marker or Electric Chair, whichever you can qualify with the safer shots on that machine.\n1. Qualify the multiball, then start it.\n2. Collect jackpots, then the super jackpot.\n3. During the multiball, complete the four pick targets to light the Snake, then shoot it for 20 seconds of 2x and, the first time each multiball, an add-a-ball.\n\nRemastered: band members now come from starting a multiball or collecting its super jackpots. Lighting all four band members qualifies Blackened, a mini-wizard started at the scoop.\nMultiballs: Electric Chair, Grave Marker, Snake and Coffin. Coffin can stack with the others.\nAdd-a-ball: first Snake lock during each multiball adds a ball. And Justice for All MB exists only if the topper is installed; its first three super jackpots each add a ball.\nModel differences: Premium has the Snake ball hold. Remastered changes pick targets, band members and Blackened versus the 2013 Metallica.\nCompetition Install: check whether the action button is enabled; self-destruct uses and Resurrection depend on it or on lit outlanes. Stay off the left inlane/outlane area—it drains easily."
  },
  {
    id: "nitro-ground-shaker",
    name: "Nitro Ground Shaker",
    manufacturer: "Bally",
    year: 1978,
    pinside: "https://pinside.com/pinball/machine/nitro-ground-shaker",
    playfieldImage: "https://pinballnirvana.com/forums/media/nitro-ground-shaker-bally-1980-playfield.9019/full",
    backglass: "https://img.opdb.org/732eb04b-562d-411f-a320-ac686efe086f-small.jpg",
    easterEgg: "The top center saucer cycles its awards on 10-point hits, so you can light a collect-bonus arrow and double bonus on the same visit.",
    ballOne: {
      skillShot: "Plunge toward the top so the ball can reach the right spinner and the upper playfield.",
      multiball: "None—single-ball game.",
      modes: "No modes; send the ball up top through the right spinner to the upper-left saucer and the top center saucer.",
      multipliers: "The top center saucer lights collect-bonus arrows and can activate double bonus. Letters bonus carries between balls."
    },
    strategy: "Easiest path: build the left saucer value, light collect bonus, then collect it.\n1. From the left flipper, shoot up top through the right spinner toward the upper-left saucer.\n2. Drop into the top center saucer to light the left or right collect-bonus arrow, and double bonus when the green light is on.\n3. Shoot the left saucer whenever you can to build its value, even before collect is lit.\n4. Once an arrow is lit, collect at the upper-left saucer. Cradle the kickout on the right flipper and repeat.\n\nLetters: completing all six letters awards a separate end-of-ball letters bonus (20K, then 30K) that carries between balls.\nMultiballs: none.\nAdd-a-ball: none (no multiball).\nModel differences: Pinball Map lists 1978; Silverball and OPDB list 1980. Same Bally game.\nCompetition Install: Not applicable (Bally solid-state, no action button). The left saucer return is the key feed—control it or it drains."
  },
  {
    id: "paragon",
    name: "Paragon",
    manufacturer: "Bally",
    year: 1979,
    pinside: "https://pinside.com/pinball/machine/paragon",
    playfieldImage: "https://pinballnirvana.com/forums/media/paragon-bally-1979-playfield.9021/full",
    backglass: "https://img.opdb.org/4730d2c7-6bbe-4273-ae8f-2fc4f4149eba-small.jpg",
    easterEgg: "Super bonus locks in for the rest of the game at 20K, 30K and 40K, so a strong early ball keeps paying on later balls.",
    ballOne: {
      skillShot: "Plunge toward the top lanes and the upper playfield.",
      multiball: "None—single-ball game.",
      modes: "No modes; advance bonus and Bonus X, mainly with the Valley of Demons inline drops.",
      multipliers: "In the Valley of Demons, 3 drops give 2x, 4 drops give 3x, and the back saucer gives 5x."
    },
    strategy: "Easiest path: use the Valley of Demons to raise bonus and Bonus X.\n1. Shoot the Valley of Demons inline drops—the safest bonus advances.\n2. Keep going for 3 drops (2x), 4 drops (3x), then the back saucer (5x).\n3. Build toward the super bonus thresholds of 20K, 30K and 40K so the bonus stays locked for the rest of the game.\n4. The Golden Cliffs saucer grows toward 20K and carries over; shoot it when the feed is safe.\n\nAvoid the center Advance Bonus standup—it drains. Don't chase special lanes.\nMultiballs: none.\nAdd-a-ball: none (no multiball).\nModel differences: none.\nCompetition Install: Not applicable (1979 Bally, no action button)."
  },
  {
    id: "pokemon-premium",
    name: "Pokémon (Premium)",
    manufacturer: "Stern",
    year: 2026,
    pinside: "https://pinside.com/pinball/machine/pokemon-premium",
    playfieldImage: "https://site-assets.plasmic.app/6eb38c76b81751860ec348461f6dc608.webp",
    backglass: "https://img.opdb.org/54d0e2d4-7cbf-49e5-b378-6a573ce82f28-small.jpg",
    easterEgg: "Premium/LE add toys such as a motorized Poké Ball, a magnet and extra locks, but the rules match the Pro.",
    ballOne: {
      skillShot: "Full plunge into the flashing top lane (+2x bonus multiplier), or hold the left flipper and shoot the center lane to complete BATTLE and lower the Meowth balloon.",
      multiball: "Spell B-A-T-T-L-E on the center banks to lower the Meowth balloon, bash it 3x, then shoot the lane beneath it for Team Rocket MB; Pikachu story mode is a 2-ball MB from the right ramp.",
      modes: "Hit a starter's home shot 3x to start its story mode (right ramp = Pikachu), then finish at the captive ball; catch Pokémon via bumpers -> captive ball scan -> purple shots -> left ramp.",
      multipliers: "Completing a story mode gives a 2x shot multiplier; berry targets light 20s of 2x Playfield; top lanes build Bonus X."
    },
    strategy: "Easiest mode: Pikachu vs. Raichu story mode (2-ball MB).\n1. Hit the center BATTLE targets early and hit the right ramp 3x to prepare Pikachu.\n2. Shoot the right ramp to start the mode.\n3. Collect 3 captive-ball Super Jackpots to finish it and earn a shot multiplier.\n\nCatch first: catching Pokémon multiplies the next story mode; winning Rival Battles (Town Scoop) multiplies Team Rocket jackpots.\nMultiballs: Team Rocket MB—6 jackpots light the Super, which opens unlimited Supers for ~15-20s. Stack Bulbasaur or Squirtle story modes with it.\nMultipliers: put 2x shot multipliers on the left ramp and right-orbit spinner; layer berry 2x Playfield over big windows.\nAdd-a-ball: in Team Rocket MB, re-spell BATTLE and press the action button while it blinks green. Pikachu MB has none.\nModel differences: rules are the same across Pro/Premium/LE; Premium/LE add toys.\nCompetition Install: the Team Rocket add-a-ball needs the action button—check it is enabled."
  },
  {
    id: "pulp-fiction-se",
    name: "Pulp Fiction (SE)",
    manufacturer: "Chicago Gaming",
    year: 2023,
    pinside: "https://pinside.com/pinball/machine/cgc-pulp-fiction-se",
    playfieldImage: "",
    backglass: "https://img.opdb.org/d40730f3-f028-4513-86ce-138bb13844d6-small.jpg",
    easterEgg: "Roll Scene collects compound: collecting in the last 10 seconds also re-awards every previous scene collect.",
    ballOne: {
      skillShot: "Full plunge into the top saucer. Holding the left flipper while plunging lights all five Payoff shots for the Super Skill Shot.",
      multiball: "Knock down the center 3-bank to open the Pawn Shop scoop, then lock 3 there for Pawn Shop Panic MB. Completing the left inline drops and locking 3 behind the briefcase starts Briefcase Boogie MB.",
      modes: "Hit the right drop target to qualify Roll Scene, then shoot the saucer to start a 40-second movie scene.",
      multipliers: "Hit both Big Kahuna standups by the pops, then the Bullseye Magnet target, for 2x all scoring for the rest of the ball, up to 6x. Single-ball only."
    },
    strategy: "Easiest mode: Roll Scene, after building Big Kahuna.\n1. Backhand the right drop target to qualify a scene and light outlane saves.\n2. In single-ball play, hit both Big Kahuna standups, then the Bullseye Magnet, for 2x.\n3. Shoot the saucer to start the scene. Slings and pops cycle the scene; Gold Watch scores at the magnet target.\n4. Collect at the saucer in the final 10 seconds.\n\nMultiballs: Pawn Shop Panic is the beginner multiball—center 3-bank, lock 3 in the scoop, then farm drop and scoop payoffs. Briefcase Boogie and Cast Chaos are harder.\nAdd-a-ball: none documented for the main multiballs.\nModel differences: SE and LE rules are identical.\nCompetition Install: No action button. Misses on the magnet target rebound toward the drain."
  },
  {
    id: "robo-war",
    name: "Robo-War",
    manufacturer: "Gottlieb",
    year: 1988,
    pinside: "https://pinside.com/pinball/machine/robo-war",
    playfieldImage: "",
    backglass: "https://img.opdb.org/a1f90404-3b31-4968-907b-15cb8506a843-small.jpg",
    easterEgg: "Multiball never gets harder: you are always only two shots away—the ramp to lock, then under the ramp to start it.",
    ballOne: {
      skillShot: "Plunge toward the ROBO rollovers up top.",
      multiball: "Shoot the ramp to lock a ball, then shoot under the ramp to start multiball.",
      modes: "No modern modes; multiball is the scoring engine, and drop targets during multiball earn Multi-Bonus.",
      multipliers: "Hit the lit Adv X target to raise Bonus X (resets each ball). Drop value in multiball is multiplied by Bonus X."
    },
    strategy: "Easiest path: start multiball and shoot the drops.\n1. Shoot the ramp to lock.\n2. Shoot under the ramp to start multiball.\n3. During multiball, shoot the drop targets for Multi-Bonus, which is multiplied by Bonus X and added at the end of the game.\n4. Repeat—multiball stays two shots away.\n\nSpinner: the right inlane lights the spinner for 10K per spin for a limited time. Rip it whenever it is lit.\nBonus: ROBOWAR letters are worth 10K bonus each, from the target banks, ROBO rollovers and BETA drops.\nAdd-a-ball: none.\nModel differences: none.\nCompetition Install: Not applicable (1988 Gottlieb, no action button)."
  },
  {
    id: "sonic-arcade",
    name: "Sonic the Hedgehog (Arcade)",
    manufacturer: "Jersey Jack",
    year: 2026,
    pinside: "https://pinside.com/pinball/machine/sonic-the-hedgehog-arcade",
    playfieldImage: "",
    backglass: "https://img.opdb.org/6426ea4b-a4b7-474b-b1f5-2ab5c7aae436-small.jpg",
    easterEgg: "On ball 1, Eggman confronts Sonic: reach the upper playfield and hit Eggman within 20 seconds for a hurry-up and stronger boss battles.",
    ballOne: {
      skillShot: "Press a flipper before plunging to switch the skill shot award to Pink (super), then plunge; on ball 1 take the center or left ramp to the upper playfield and hit Eggman.",
      multiball: "Spell H-E-R-O to complete a hero team, then hit the left BASH standup for Sonic Heroes MB; hit the inline drop-target lockup to start Chaos Emerald MB (6-ball on later runs).",
      modes: "Pick a zone with the Spin-Dash button, hit the roving checkpoint shots to light the Goal Ring, then center ramp to the battle deck and hit the Eggmobile.",
      multipliers: "During multiball, hit the left BASH standup to hold a ball and slam the captive lock to multiply the live jackpot; rings from the inlanes add to bonus."
    },
    strategy: "Easiest mode: Green Hill Zone.\n1. Pick Green Hill with the Spin-Dash button before plunging.\n2. Hit the lit checkpoint shots as they rove around the playfield.\n3. When the Goal Ring is lit, shoot the center ramp to the battle deck and hit the Eggmobile to win the boss fight.\n\nSide modes: Chao Garden (left orbit loops), Badnik Attack (right standups), Tails hurry-up via spinner then left inlane.\nMultiballs: Sonic Heroes MB once a H-E-R-O team is complete. Chaos Emerald MB from the inline drop-target lockup; collect emeralds there during it, and all 7 emeralds qualify Super Sonic.\nAdd-a-ball: Sonic Heroes MB lights add-a-ball at the lockup after the starting ball save expires; in the Boss Rush, completing all 6 Badnik targets lights add-a-ball at the lockup (once per Boss Rush).\nModel differences: Special, Arcade and CE editions share the same rules and playfield.\nCompetition Install: Jersey Jack, no Stern action button; the Spin-Dash button picks zones and the action button can delay Sonic Heroes MB."
  },
  {
    id: "tales-from-the-crypt",
    name: "Tales from the Crypt",
    manufacturer: "Data East",
    year: 1993,
    pinside: "https://pinside.com/pinball/machine/tales-from-the-crypt",
    playfieldImage: "https://pinballnirvana.com/forums/media/tales-from-the-crypt-data-east-1993-pf.9286/full",
    backglass: "https://img.opdb.org/6230c388-b6fb-4246-b515-59fb581a5282-small.jpg",
    easterEgg: "The launch button is a door handle with the Cryptkeeper's head; pressing it also locks or unlocks which Creature Feature is selected.",
    ballOne: {
      skillShot: "Plunge with the door-handle launcher and aim for a skill-shot lane or the upper playfield.",
      multiball: "Hit the tombstone to spell CRYPT, which lowers it, then shoot the Crypt to start Crypt MB. Electric Chair and Skull Cracking are multiball Creature Features.",
      modes: "Shoot the center scoop (electric chair) when lit to start the flashing Creature Feature. A lit spinner relights the scoop and changes the selection; the launch button locks it.",
      multipliers: "No standing playfield multiplier; stack Creature Features, which keep running when multiball starts, and build jackpots."
    },
    strategy: "Easiest mode: Thunder Storm.\n1. When the scoop is lit, use the spinner to select Thunder Storm, and press the launch button to lock the selection if you want.\n2. Shoot the scoop to start it.\n3. Hit either ramp for 20 seconds. The first ramp is 1M, and each later ramp is worth 3M more, up to 15M.\n\nOther easy features: Frightmare (spinners; the right spinner loops into the left) and Super Guillotine (drop targets).\nMultiballs: Crypt MB—jackpot on the left ramp, double jackpot on the right ramp. Skull Cracking adds balls by hitting the captive ball. Electric Chair is a 6-ball multiball.\nAdd-a-ball: in Crypt MB, hit the captive ball until you collect a double jackpot. After a double jackpot, tombstone CRYPT letters each add a ball the first time through, up to six balls. Skull Cracking adds balls with the captive ball.\nModel differences: none.\nCompetition Install: Not a Stern. Death saves exist but are banned in IFPA play. Plunge manually."
  },
  {
    id: "totem",
    name: "Totem",
    manufacturer: "Gottlieb",
    year: 1979,
    pinside: "https://pinside.com/pinball/machine/totem",
    playfieldImage: "",
    backglass: "https://img.opdb.org/02be54d5-0ad7-482d-ab88-210a63b77b36-small.jpg",
    easterEgg: "The flippers are offset, with the right flipper higher than the left, and collecting bonus at the right saucer resets base bonus but keeps the multiplier for the rest of the ball.",
    ballOne: {
      skillShot: "Plunge toward the top lanes.",
      multiball: "None—single-ball game.",
      modes: "No modes; send the ball up top from both flippers, build bonus, and raise Bonus X.",
      multipliers: "Bonus X goes up to 5x: complete the B or C drops with the matching top lane, complete all six drops, or hit the top-left vari-target all the way back."
    },
    strategy: "Easiest path: go up top, then collect bonus.\n1. Shoot up top from both flippers.\n2. Shoot a drop target only if you need one more to advance Bonus X. From the right flipper, prefer the top-left vari-target.\n3. Once base bonus is maxed at 20K and Bonus X is at least 3x, shoot the right saucer to collect bonus.\n4. At 5x, collecting bonus is the top priority. After a collect, rebuild base bonus; Bonus X stays for the ball.\n\nBonus resets between balls. On a 3-ball game, the A and D top lanes are connected.\nMultiballs: none.\nAdd-a-ball: none (no multiball).\nModel differences: none.\nCompetition Install: Not applicable (1979 Gottlieb, no action button). Avoid risky drop-target rebounds."
  },
  {
    id: "transformers-pro",
    name: "Transformers: More Than Meets the Eye (Pro)",
    manufacturer: "Stern",
    year: 2026,
    pinside: "https://pinside.com/pinball/machine/transformers-more-than-meets-the-eye-pro",
    playfieldImage: "https://site-assets.plasmic.app/25e96f6cf9927622dcca604ff26459f2.webp",
    backglass: "https://img.opdb.org/b0149505-b5dc-439e-9c4d-6280a1dd7ace-small.jpg",
    easterEgg: "Only two missions are needed to light the mini-wizard One Shall Fall, a 4-ball fight against Megatron at the right ramp.",
    ballOne: {
      skillShot: "Plunge to a lit skill-shot lane or the spinner to collect Energon.",
      multiball: "Hit Optimus to light the lock, then lock at the VUK; 3 locks start Transformers MB. Dinobot Island is a 2-ball multiball from the left orbit.",
      modes: "Use the flippers to select a mission, then shoot the Megatron scoop to start it: Prime Target, Solar Needle, Autobot Run, Microbots or Golden Lagoon.",
      multipliers: "Spell BUMBLEBEE at the captive ball to start playfield X. During multiball, the held add-a-ball plus the captive ball starts 20 seconds of 2x."
    },
    strategy: "Easiest mode: Prime Target.\n1. Select Prime Target with the flippers, then shoot the Megatron scoop.\n2. Shoot the left and right ramps. Comboing the ramps scores 2x. Six ramp shots light the final blow.\n3. Hit the Megatron scoop for the final blow to complete the mission.\n\nStacking: play Prime Target while qualifying Transformers MB, then play Solar Needle during the multiball. Dinobot missions start at the left orbit and run alongside other modes.\nMultiballs: Transformers MB—alternate Optimus and the VUK for 3 locks. Hit a shot twice to light its jackpot; several lit jackpots multiply the next one. Three jackpots light the side-ramp super.\nAdd-a-ball: shoot the space bridge during any multiball except Combiner MB. While the ball is held, hit the captive ball for 20 seconds of 2x. Dinobot Island adds a ball at the orange arrows, starting at the left ramp and center spinner. Combiner MB's super jackpot can add a ball based on completed Combiners.\nModel differences: Pro is the edition listed here.\nCompetition Install: cassette combos and some features use the action button—check it is enabled."
  },
  {
    id: "volley",
    name: "Volley",
    manufacturer: "Gottlieb",
    year: 1976,
    pinside: "https://pinside.com/pinball/machine/volley",
    playfieldImage: "",
    backglass: "https://img.opdb.org/7e1dd688-05d7-46cd-8665-c1e794eea46b-small.jpg",
    easterEgg: "Target hits register slowly, so hitting two targets at once often scores only one—pick them off one at a time.",
    ballOne: {
      skillShot: "Try to light one of the three colored top lanes on the plunge, preferably a side lane (blue or green).",
      multiball: "None—single-ball game.",
      modes: "No modes; light all three colored top lanes, then shoot the drop targets.",
      multipliers: "Each colored lane lights the matching targets and bumper. Lit targets score 5000; unlit targets score 500."
    },
    strategy: "Easiest path: light the lanes, then clear the targets one at a time.\n1. Keep sending the ball up top until all three colored lanes are lit.\n2. Then shoot the drop targets. Start with the yellow targets and pick them off one by one, then greens and blues.\n3. Targets do not reset until all three banks are complete. Near the end, finish the banks so you get 15 fresh targets.\n\nAvoid the outside edges of the end yellow targets, which can send the ball into the side lanes behind the blue and green banks. Nudge carefully when the ball comes down those sides.\nMultiballs: none.\nAdd-a-ball: none (no multiball).\nModel differences: none.\nCompetition Install: Not applicable (1976 Gottlieb EM, no action button)."
  },
  {
    id: "black-jack",
    name: "Black Jack",
    manufacturer: "Bally",
    year: 1977,
    pinside: "https://pinside.com/pinball/machine/black-jack",
    playfieldImage: "",
    backglass: "https://img.opdb.org/17b5267e-86b8-4ce2-b26b-aa402c8243e8-small.jpg",
    easterEgg: "Like the card game, the saucer only pays off while your hand beats the dealer's—red targets change your hand, yellow targets change the dealer's.",
    ballOne: {
      skillShot: "If the saucer is lit (Player Wins), plunge so the ball rebounds off the left rubber into the lane above the saucer and drops in. Otherwise plunge for a suit lane you still need.",
      multiball: "None—single-ball game.",
      modes: "No modes; change the hands until yours beats the dealer's, then shoot the right-side saucer.",
      multipliers: "The first three saucer wins raise Bonus X to 2x, 3x, then 5x. Base bonus maxes at 29K."
    },
    strategy: "Easiest path: get a winning hand, then shoot the saucer.\n1. If your hand loses, hit a red (player) or yellow (dealer) target, or a top suit lane, to change the hands.\n2. When Player Wins is lit, get the ball to the left flipper and shoot the right-side saucer.\n3. The first three saucer wins raise Bonus X to 2x, 3x and 5x. Later wins score 50K each for the rest of the ball.\n\nSpinner: completing all four suit lanes lights the spinner; shoot it when you don't have a winning hand. Finishing the suits also lights the outlanes for 50K.\nBonus: saucer and suit shots build base bonus on their own, so don't chase it.\nMultiballs: none.\nAdd-a-ball: none (no multiball).\nModel differences: this is the 1977 Bally solid-state game, not the 1976 EM.\nCompetition Install: Not applicable (1977 Bally, no action button). Saucer rim-outs are common, so stay patient."
  },
  {
    id: "black-rose",
    name: "Black Rose",
    manufacturer: "Bally",
    year: 1992,
    pinside: "https://pinside.com/pinball/machine/black-rose",
    playfieldImage: "",
    backglass: "https://img.opdb.org/0e1e0f72-7ed8-4fed-b52f-822c93d70f95-small.jpg",
    easterEgg: "If you flip rapidly while Polly the parrot hands out a mystery award, you 'kill the parrot' for 2M on top of the award.",
    ballOne: {
      skillShot: "Plunge to the yellow target bank for the skill shot, then trap up and move the ball to the left flipper.",
      multiball: "Complete L-O-C-K on the inlanes and outlanes to light lock, then shoot Pirate's Cove to start 2-ball multiball.",
      modes: "The Broadside hole up the middle gives awards; collecting all seven lights a 15M jackpot. The Cannon fires from Davy Jones' Locker under the side ramp.",
      multipliers: "Completing L-O-C-K again after lock is lit adds a bonus multiplier."
    },
    strategy: "Easiest path: loop the Whirlpool ramp.\n1. From the left flipper, shoot the Whirlpool ramp in the top right, above the bumpers.\n2. Keep looping it. The value climbs to 1M from the fifth shot on, as long as you don't pause too long.\n3. Each Whirlpool shot feeds the left inlane, so change lanes to spell L-O-C-K.\n\nMultiball: when lock is lit, shoot Pirate's Cove. It is 2-ball with no ball save. Trap one ball and loop the Whirlpool or side ramp for 1M plus a SINK SHIP letter.\nShips: spelling SINK SHIP opens the Cannon to sink a ship for 20M, plus 10M for each ship already sunk. Shoot under the side ramp into the Cannon.\nAdd-a-ball: none.\nModel differences: none.\nCompetition Install: Not a Stern. Tournament setups are often hard, so value control over risky Broadside shots."
  },
  {
    id: "bon-jovi",
    name: "Bon Jovi",
    manufacturer: "Barrels of Fun",
    year: 2026,
    pinside: "https://pinside.com/pinball/machine/bof-bon-jovi",
    playfieldImage: "",
    backglass: "https://img.opdb.org/1a5c4ff9-0782-4629-ab2f-d25f42fbb13c-15ddb71f-small.jpg",
    easterEgg: "A Crowd Surf mini-flipper in the left outlane can shoot a draining ball up a small jump ramp and back into play.",
    ballOne: {
      skillShot: "Plunge and pick the song or skill-shot option shown at the start; the outlane Crowd Surf flipper starts qualified.",
      multiball: "Shoot orbits during a song mode to qualify Steel Horse locks, lock 3 at the orbits for Steel Horse MB. After 2 songs, or on ball 3, the next song mode can be Livin' on a Prayer MB.",
      modes: "Pick a song from the Side A list at the start. Complete enough objectives to light the gold record, then choose Rock On or Move On at the left scoop.",
      multipliers: "Reaching a record level (Gold, Platinum, Diamond) lights the captive ball for +1 Bonus X, up to 5x."
    },
    strategy: "Easiest mode: a Side A song such as Runaway (combos) or It's My Life.\n1. Pick the song at the start and follow its lit shots.\n2. When the gold record lights, collect at the left scoop. Rock On keeps the song going to level up the record; Move On cashes a perk.\n3. Leveling records lights the captive ball to raise Bonus X.\n\nMultiballs: Steel Horse MB—orbit shots during song modes qualify locks; lock 3. Livin' on a Prayer MB becomes available after 2 songs or on ball 3. Wanted Dead or Alive is a Side B multiball song.\nProgress: complete 5 songs to reach one of 3 Encore mini-wizard modes, then the Legendary wizard mode.\nAdd-a-ball: none documented for Steel Horse MB.\nModel differences: one edition only.\nCompetition Install: Not a Stern. Relight the Crowd Surf outlane flipper with spins on the captive-ball spinner."
  },
  {
    id: "cactus-canyon-lyman-upgrade",
    name: "Cactus Canyon (Lyman Upgrade)",
    manufacturer: "Chicago Gaming",
    year: 2025,
    pinside: "https://pinside.com/pinball/machine/cgc-cactus-canyon-standard",
    playfieldImage: "",
    backglass: "https://img.opdb.org/df4a8ab9-d1b4-4a7e-a0fa-e930ddc56d49-small.jpg",
    easterEgg: "The Lyman Sheats Complete Upgrade adds a saloon with rotating doors in front of the Bart scoop, plus a spinner on the right orbit.",
    ballOne: {
      skillShot: "Lasso skill shot off the plunge. The upgrade adds a hurry-up as the first option in the cup's rotation.",
      multiball: "Light lock at the Gold Mine and lock 3 for Gold Mine MB; win Quick Draws for Showdown MB; complete all 5 major shots for Stampede MB.",
      modes: "Roll a lit inlane to start Quick Draw, shoot the raised drop to win, and collect Bounties at the Bart scoop. Gunfights are now also lit by completing a Shot Mode.",
      multipliers: "No playfield X; rank raises Quick Draw and High Noon values, and Gunfight value builds with completed Shot Modes and defeated Barts."
    },
    strategy: "Easiest mode: Quick Draw duels and Bounties, then cash a Gunfight.\n1. Off the plunge take Rank Up or Light Bounty from the Lasso.\n2. Roll a lit inlane to start Quick Draw, shoot the raised drop to win, and collect each Bounty at the Bart scoop.\n3. Completing a Shot Mode or defeating a Bart lights a Gunfight at an inlane. The inlane side can be toggled, so start it when you're ready.\n\nSaloon: the doors stay down during Bart fights, so Bart shots are riskier. Rip the new right-orbit spinner; spinner counts qualify Saloon Fight.\nMultiballs: Gold Mine MB, Showdown MB and Stampede MB, same starts as the remake. Showdown is reworked: complete drop sets and jackpot shots to light a Super at Bart, then victory laps.\nAdd-a-ball: the upgrade removes the endless Showdown add-a-ball. Gold Mine MB and Stampede MB have no add-a-ball.\nModel differences: vs the Remake Special, the upgrade adds the saloon mech, right-orbit spinner, Bella Bart, rank modes (Deputy Gunfight ball save, Marshal mini-wizard), Saloon Fight and Beer Mug modes, and a bigger High Noon.\nCompetition Install: Not a Stern—no Stern action button."
  },
  {
    id: "diner",
    name: "Diner",
    manufacturer: "Williams",
    year: 1990,
    pinside: "https://pinside.com/pinball/machine/diner",
    playfieldImage: "",
    backglass: "https://img.opdb.org/928e44ef-b6c3-409d-9a2a-990d9f16dc95-small.jpg",
    easterEgg: "The Dine-Time jackpot is 1M times the hour on the backglass clock, up to 12M.",
    ballOne: {
      skillShot: "Time the plunge to hit the lit 150K skill shot on the back of the playfield.",
      multiball: "Spell DINER on the ramps to raise the left-ramp lock, lock 1 under the left ramp, then shoot the spinner or right sinkhole to start 2-ball multiball.",
      modes: "No timed modes; serve customers by completing both drop banks, or by spotting food from the EAT rollovers.",
      multipliers: "Repeated left ramps or completed top rollovers raise the Dine-Time jackpot multiplier."
    },
    strategy: "Easiest path: repeat multiball.\n1. Shoot the right ramp to spell DINER.\n2. Shoot under the left ramp to lock, then shoot the spinner or right sinkhole to start multiball.\n3. Avoid the extra right ramp after DINER—that is Stir the Cup, which resets the DINER letters.\n4. After multiball, if DINER is still lit, the locks light again right away.\n\nMultiball jackpot: Beat the Rush—during multiball, relock one ball in the spinner and the second in the right sinkhole to light both ramps for 500K. On some tournament ROMs the ramps alternate instead.\nDine-Time: serve all 5 customers, then shoot the spinner into the upper-left saucer. Pick off the dangerous drops during multiball.\nAdd-a-ball: none.\nModel differences: a Soren tournament ROM resets DINER after multiball, so the repeat-multiball line is harder there.\nCompetition Install: Not a Stern. Tournament settings often give less starting DINER progress."
  },
  {
    id: "evel-knievel",
    name: "Evel Knievel",
    manufacturer: "Bally",
    year: 1977,
    pinside: "https://pinside.com/pinball/machine/evel-knievel",
    playfieldImage: "",
    backglass: "https://img.opdb.org/a5119f54-3a55-4e03-b7f8-6cd3c83adc30-small.jpg",
    easterEgg: "A ball through a return lane moves the lit spinner to the side facing that flipper, setting up your next shot.",
    ballOne: {
      skillShot: "Drop the ball in the top saucer for a letter in S-U-P-E-R.",
      multiball: "None—single-ball game.",
      modes: "No modes; complete the left drop targets to light a spinner and double bonus, then shoot the lit spinner.",
      multipliers: "Completing the left drops lights double bonus (30K max instead of 15K)."
    },
    strategy: "Easiest path: light a spinner, then shoot it all day.\n1. Complete the five left drop targets. This scores 5K and lights double bonus and one spinner.\n2. Then shoot up top through the lit spinner from the matching flipper.\n3. If a spinner is already lit at the start, skip the drops and shoot the spinner from the start.\n\nBonus: drops, stand-ups, top lanes and return lanes all advance bonus, so it usually maxes on its own.\nIgnore the C-L-E stand-ups; the rebounds are risky.\nMultiballs: none.\nAdd-a-ball: none (no multiball).\nModel differences: some copies light a spinner from the start.\nCompetition Install: Not applicable (1977 Bally, no action button)."
  },
  {
    id: "f-14-tomcat",
    name: "F-14 Tomcat",
    manufacturer: "Williams",
    year: 1987,
    pinside: "https://pinside.com/pinball/machine/f-14-tomcat",
    playfieldImage: "",
    backglass: "https://img.opdb.org/7920a28c-9637-4c31-b7a5-35986f6e61c9-small.jpg",
    easterEgg: "On the first multiball you plunge straight into the second lock for free.",
    ballOne: {
      skillShot: "Plunge toward the upper targets.",
      multiball: "Hit the TOMCAT targets to light locks, shoot the right orbit to lock, and after 3 locks shoot the right orbit again to start multiball.",
      modes: "No modern modes; locks and jackpots are the main scoring.",
      multipliers: "Lit upper inner loops raise bonus. The lit 1-6 target lights the right spinner."
    },
    strategy: "Easiest path: spell TOMCAT and start multiball.\n1. Hit the TOMCAT targets, using the upper targets when you can, to light locks.\n2. Shoot the right orbit to lock.\n3. After 3 locks, shoot the right orbit for RELEASE to start multiball.\n4. In multiball, keep shooting the right orbit for jackpots. The 3rd jackpot is the Fighter Jackpot.\n\nLater multiballs need TOMCAT spelled more times. The right orbit also spots a TOMCAT letter.\nKickback: hit the lit center RESCUE target to relight the left kickback.\nAdd-a-ball: none.\nModel differences: none.\nCompetition Install: Not a Stern. Avoid the left orbit if its kickback can throw the ball over the flipper."
  },
  {
    id: "fallout-pro",
    name: "Fallout (Pro)",
    manufacturer: "Stern",
    year: 2026,
    pinside: "https://pinside.com/pinball/machine/fallout-pro",
    playfieldImage: "",
    backglass: "https://img.opdb.org/125914d4-93a2-4dcd-a974-6599c268e9ef-3eecaf0d-small.jpg",
    easterEgg: "Pick The Ghoul for tournament play: quest timers never drop from radiation, and the ball save lasts longer.",
    ballOne: {
      skillShot: "Plunge the flashing inlane to briefly lower the cap spinner for a cap stash.",
      multiball: "Hit the Deathclaw in its lit positions to start Deathclaw MB; spell VAULT and play a vault for Vault MB; clear enemies for Wasteland MB.",
      modes: "Shoot the left orbit or right ramp to add HP and light quests at the scoop.",
      multipliers: "Charge power armor, then hold the action button when it flashes red for 2x scoring."
    },
    strategy: "Easiest mode: a Quest, stacked with Deathclaw MB.\n1. Choose The Ghoul at the start for competition.\n2. During ball save, clear the left orbit, U-turn and right ramp to add HP and light quests.\n3. Qualify Deathclaw MB, start a Quest at the scoop, then start Deathclaw MB so they stack.\n\nMultiballs: Deathclaw MB, Vault MB and Wasteland MB.\nAdd-a-ball: Deathclaw MB adds a ball by hitting all 4 radroach targets. Vault MB adds a ball after 5 Deathclaw hits. Wasteland MB adds a ball on its first 2 super jackpots.\nModel differences: the Pro has no lower vault playfield, magna-flip or Fat Man launcher. Vaults use Find the Lunchbox, and Wasteland enemies are the right standups instead of Premium upper-playfield targets. Core quest and Deathclaw rules match the Premium.\nCompetition Install: power armor 2x and VATS use the action button—check it is enabled."
  },
  {
    id: "family-guy",
    name: "Family Guy",
    manufacturer: "Stern",
    year: 2006,
    pinside: "https://pinside.com/pinball/machine/family-guy",
    playfieldImage: "",
    backglass: "https://img.opdb.org/c5002a94-7fec-46b1-8048-9b8548fdcdb9-small.jpg",
    easterEgg: "A weak game can get a 'Pity Lard' on ball 3: if the beer can flashes for Lard MB at the start of the ball, one hit starts it.",
    ballOne: {
      skillShot: "Soft plunge into the lit LARD drop target. Super skill shot: plunge and flip with the upper flipper into the Evil Monkey lane.",
      multiball: "Complete the FART drops 3 times for Fart MB; hit the beer can when Lard MB is flashing for Lard MB; spell PINBALL at the captive ball and play Stewie Pinball to reach Stewie MB.",
      modes: "Shoot the spinner to light modes at the TV scoop: Good Ol' Boys, Super Griffins, Chicken Fight, Sexy Party, Ipecac.",
      multipliers: "Beer can award Happy Hour gives 2x playfield for 20 seconds."
    },
    strategy: "Easiest mode: Good Ol' Boys.\n1. Shoot the spinner to light modes at the TV scoop.\n2. Shoot the scoop and play Good Ol' Boys: the lit shots score 500K or more.\n3. Stack a multiball into the mode.\n\nMultiballs: Fart MB (FART drops 3 times; rip the spinner for jackpots). Lard MB (beer can). Stewie MB is hard on tournament machines because the captive ball only registers one hit.\nAdd-a-ball: in all multiballs, the PIRATE target adds a ball; shoot Meg to light it. In Stewie MB, spelling PINBALL adds a ball.\nModel differences: one edition.\nCompetition Install: Stern SAM game. Check whether any action-button feature is enabled on the tournament machine."
  },
  {
    id: "fire",
    name: "Fire!",
    manufacturer: "Williams",
    year: 1987,
    pinside: "https://pinside.com/pinball/machine/fire",
    playfieldImage: "",
    backglass: "https://img.opdb.org/14892d3c-93bc-4a17-97fa-279441fab8ef-small.jpg",
    easterEgg: "The center post, the Fire Plug, pops up after a successful skill shot, and on ball 3 it stays up for about 30 seconds.",
    ballOne: {
      skillShot: "Plunge just far enough to hit the 100K rollover in the plunger lane.",
      multiball: "Put out a fire on the left or right standup bank, lock via the orbits or the center ramp, and after 2 locks shoot the center ramp to start 3-ball multiball.",
      modes: "No modes; put out the lit fire on a standup bank as fast as possible.",
      multipliers: "The faster you put out a fire, the higher the multiplier on the last target, from 2x up to 10x."
    },
    strategy: "Easiest path: put out fires quickly, then start multiball.\n1. After the plunge, find the standup bank with all three targets lit.\n2. Put it out fast to keep the fire multiplier high. Orbit shots spot a lit fire target, and a lit inlane spots a whole bank.\n3. Shoot the orbits often; lit orbits are on fire and score more.\n\nMultiball: qualify by putting out the left or right bank, lock through the orbits or center ramp, then shoot the center ramp to break the window and start multiball. During multiball, put out all fires for 1M.\nAdd-a-ball: none documented.\nModel differences: none for the standard game.\nCompetition Install: Not a Stern."
  },
  {
    id: "flicker",
    name: "Flicker",
    manufacturer: "Bally",
    year: 1974,
    pinside: "https://pinside.com/pinball/machine/flicker",
    playfieldImage: "",
    backglass: "https://img.opdb.org/15c8dbed-c917-479a-9919-92b40d2b08de-small.jpg",
    easterEgg: "Flicker is the 2-player version of Bally's Boomerang, with different artwork.",
    ballOne: {
      skillShot: "Shoot the top hole for 3,000.",
      multiball: "None—single-ball game.",
      modes: "No modes; spinner, or captive balls to build bonus.",
      multipliers: "Completing A-B-C-D activates double bonus (30K instead of 15K)."
    },
    strategy: "Easiest path: spinner all day, if the spinner feeds safely.\n1. Shoot the spinner and watch where the ball drops out.\n2. If it usually returns safely, keep shooting the spinner.\n3. If not, shoot the two captive balls to build bonus, then complete A-B-C-D for double bonus.\n\nAvoid the arcs just inside the captive-ball lanes and the center shot right of the spinner.\nMultiballs: none.\nAdd-a-ball: none (no multiball).\nModel differences: Pinball Map lists 1974; some databases list 1975.\nCompetition Install: Not applicable (Bally EM, no action button)."
  },
  {
    id: "future-spa",
    name: "Future Spa",
    manufacturer: "Bally",
    year: 1979,
    pinside: "https://pinside.com/pinball/machine/future-spa",
    playfieldImage: "",
    backglass: "https://img.opdb.org/dbee8734-a653-49d5-babd-8956da270873-small.jpg",
    easterEgg: "Completing all nine FUTURE SPA letters lights an 18K super bonus that carries over to later balls.",
    ballOne: {
      skillShot: "Plunge through a lit center top lane to flip the left gate so the maybe-lane becomes a return lane.",
      multiball: "None—single-ball game.",
      modes: "No modes; shoot the mid-left inline drops to raise Bonus X, then go up top.",
      multipliers: "The inline drops raise Bonus X up to 6x."
    },
    strategy: "Easiest path: raise Bonus X on the inline drops, then go up top.\n1. Cradle the ball, then shoot the mid-left inline drop targets until Bonus X reaches 6x.\n2. Then shoot up top through the spinner for FUTURE letters.\n3. Don't shoot the center SPA standup; SPA letters also come from the drops and the kickback.\n\nLetters: completing all 9 FUTURE SPA letters lights the 18K super bonus, which carries over. A second set raises it to 36K.\nLeft side: most drains go left. A lit center top lane makes the gate turn one left lane into a return lane.\nMultiballs: none.\nAdd-a-ball: none (no multiball).\nModel differences: none.\nCompetition Install: Not applicable (1979 Bally, no action button)."
  },
  {
    id: "genie",
    name: "Genie",
    manufacturer: "Gottlieb",
    year: 1979,
    pinside: "https://pinside.com/pinball/machine/genie",
    playfieldImage: "",
    backglass: "https://img.opdb.org/c7d29dd1-8057-4a7b-a2d8-1c0a8c48e52b-small.jpg",
    easterEgg: "Genie's collect-bonus saucer turns on by itself once base bonus reaches 20,000.",
    ballOne: {
      skillShot: "Plunge for the A lane; the ball sometimes bounces toward the upper-left mini-playfield.",
      multiball: "None—single-ball game.",
      modes: "No modes; shoot a lit drop in the 4-bank above the right flipper to raise Bonus X, otherwise go up top.",
      multipliers: "The lit 4-bank raises Bonus X. The bank cycles on switches, so go up top when it isn't lit."
    },
    strategy: "Easiest path: raise Bonus X, then collect bonus.\n1. When the 4-bank above the right flipper is lit, shoot any drop there to raise Bonus X.\n2. When it isn't lit, go up top through the center spinner or the left side.\n3. The upper-left saucer collects bonus once base bonus is 20K. Wait until Bonus X is 4x or 5x.\n\nUpper left: on the mini-playfield, try to finish a red or white drop set for 10K.\nIgnore the stand-up targets.\nMultiballs: none.\nAdd-a-ball: none (no multiball).\nModel differences: none.\nCompetition Install: Not applicable (1979 Gottlieb, no action button). Weak flippers make this game slow; watch center drains from the spinner."
  },
  {
    id: "gilligans-island",
    name: "Gilligan's Island",
    manufacturer: "Bally",
    year: 1991,
    pinside: "https://pinside.com/pinball/machine/gilligans-island",
    playfieldImage: "",
    backglass: "https://img.opdb.org/336de8d9-8972-4eba-8c06-6d70f283c8c5-small.jpg",
    easterEgg: "There is no real skill shot; the top hole cycles Light Kickback, Jungle Run and Spot Ingredient awards.",
    ballOne: {
      skillShot: "If the plunge drops into the top hole, take the roving award: Light Kickback, Jungle Run or Spot Ingredient.",
      multiball: "Multiball only comes as a rare random LAGOON award at the shells saucer after spelling LAGOON.",
      modes: "Collect the 7 ingredients, shoot the VUK to brew the lava seltzer, then shoot the jungle-run ramp five times to deliver it to Kona.",
      multipliers: "Strong shots to the loop under the jungle-run ramp raise Bonus X."
    },
    strategy: "Easiest mode: Jungle Run, on the way to the 50M Kona shot.\n1. Drop into the top hole when Jungle Run 500K or 1M is lit.\n2. Shoot the lowered ramp to start Jungle Run, then keep hitting the ramp within 7 seconds.\n3. The main goal is the 7 ingredients. Use the top hole to spot hard ingredients.\n4. With all 7, shoot the VUK, then hit the ramp five times within 45 seconds. The last shot scores 50M, and more 50M shots are possible until time runs out.\n\nKickback: light it at the top hole.\nMultiball: only a rare LAGOON mystery award; treat it as a helper, not a plan.\nAdd-a-ball: none.\nModel differences: none.\nCompetition Install: Not a Stern."
  },
  {
    id: "gorgar",
    name: "Gorgar",
    manufacturer: "Williams",
    year: 1979,
    pinside: "https://pinside.com/pinball/machine/gorgar",
    playfieldImage: "",
    backglass: "https://img.opdb.org/45e3f54d-cc17-4e5f-a2ce-c5f38b9aceba-small.jpg",
    easterEgg: "Gorgar was the first talking pinball machine.",
    ballOne: {
      skillShot: "Plunge toward the top lanes.",
      multiball: "None—single-ball game.",
      modes: "No modes; complete drop banks to raise the snake pit value, then shoot the upper-left snake pit.",
      multipliers: "A-B-C top lanes raise Bonus X to 2x, then 3x."
    },
    strategy: "Easiest path: build the snake pit, then shoot it.\n1. Shoot the center drops from either flipper and the top-left drops from the right flipper to raise the snake pit toward 50K.\n2. Shoot up top through the spinner for A-B-C to raise Bonus X.\n3. When the snake pit is worth 50K, shoot the upper-left alcove.\n\nSpinner: it lights when bonus reaches 10K and turns off at 20K, so use that window.\nShatzing: skilled players can shatz the bottom lanes to build bonus and light the 50K pit.\nMultiballs: none.\nAdd-a-ball: none (no multiball).\nModel differences: none.\nCompetition Install: Not applicable (1979 Williams, no action button)."
  },
  {
    id: "guns-n-roses-le",
    name: "Guns N' Roses (LE)",
    manufacturer: "Jersey Jack Pinball",
    year: 2020,
    pinside: "https://pinside.com/pinball/machine/jjp-guns-n-roses-le",
    playfieldImage: "",
    backglass: "https://img.opdb.org/e10c9093-1f78-4a34-a4a2-9a826ab1f561-small.jpg",
    easterEgg: "Locking all 6 balls starts the selected song automatically, so stop locking once the song is ready if you want to choose when it starts.",
    ballOne: {
      skillShot: "Plunge for a skill shot; skill shots also spell NOISE toward Make Some Noise MB.",
      multiball: "Booster multiballs: spell NOISE for Make Some Noise, hit the upper Lights target for Throw the Lights, hit the Pyro target for Ignite the Flames, or complete A-M-P for Turn it Up.",
      modes: "Collect all seven band members, then shoot the center scoop to start a song.",
      multipliers: "Song Level multiplies song scoring; it rises by starting the song the game offers, collecting patches and scoring booster super jackpots."
    },
    strategy: "Easiest mode: collect band members with a booster multiball, then start a song.\n1. Collect band members from their shots: Axl top lanes, Slash record, Duff left ramp/VUK, and so on.\n2. After a band member is collected, lock at the LE lock shot.\n3. Start a booster multiball to collect members and locks faster.\n4. With all seven members, shoot the center scoop to start the song. Take the song the game gives you for +15 Song Level.\n\nSongs: finish stages, then shoot the scoop to advance. Keep the Rock-It Meter up; cradling drains it.\nAdd-a-ball: during a song in multiball, shooting the scoop when a stage is complete adds a ball and moves to the next stage. A successful Power Chord (relocking balls) also adds a ball.\nModel differences: on the LE, locks are at the lock shot and Duff is the VUK; the Pro locks by shooting the left ramp twice. LE/CE have the upper-playfield Lights target.\nCompetition Install: Jersey Jack, no Stern action button. The action button can change the song or cash a song jackpot."
  },
  {
    id: "harlem-globetrotters-on-tour",
    name: "Harlem Globetrotters On Tour",
    manufacturer: "Bally",
    year: 1978,
    pinside: "https://pinside.com/pinball/machine/harlem-globetrotters-on-tour",
    playfieldImage: "",
    backglass: "https://img.opdb.org/6d886496-f132-44c5-94d3-43b76b3a1d05-small.jpg",
    easterEgg: "Harlem is named after the Dutch city of Haarlem, and the Globetrotters have played in more than 120 countries.",
    ballOne: {
      skillShot: "Make the top saucer for a letter in G-L-O-B-E.",
      multiball: "None—single-ball game.",
      modes: "No modes; finish the right inline drops, then shoot the spinner.",
      multipliers: "The right inline drops raise Bonus X to 2x, 3x, then 5x and raise the spinner to 2K per spin."
    },
    strategy: "Easiest path: finish the inline drops, then spinner all day.\n1. Hit the right standup to open the right gate, as a safety.\n2. Complete the four right inline drops. They raise Bonus X to 5x and the spinner to 2K per spin.\n3. Then shoot the spinner from the left flipper all day.\n\nIf the drops stay down, the saucer behind them is worth 25K.\nMultiballs: none.\nAdd-a-ball: none (no multiball).\nModel differences: Pinball Map lists 1978; Pinside lists 1979.\nCompetition Install: Not applicable (Bally solid-state, no action button). Inline-drop rebounds can drain."
  },
  {
    id: "hot-wheels",
    name: "Hot Wheels",
    manufacturer: "American Pinball",
    year: 2020,
    pinside: "https://pinside.com/pinball/machine/hot-wheels-american-pinball",
    playfieldImage: "",
    backglass: "https://img.opdb.org/d99b6198-62b9-4548-852f-527d28a7c152-small.jpg",
    easterEgg: "Hold the left flipper before plunging to rev the tach; release near 10 to multiply the skill shot, but going past the max blows the engine.",
    ballOne: {
      skillShot: "Soft plunge through the 1-2-3 skill-shot lane without dropping into the pops, then shoot the lit left orbit for the super skill shot.",
      multiball: "Left orbit starts the race toward Victory Lap MB; alternate inner left loop and right orbit for Loop Crash MB; hit the Track Builder drop or left saucer 4 times for Track Builder MB.",
      modes: "Complete the BATTLE targets to qualify a Battle, then shoot the right saucer (or the left saucer for the first two Battles) to start it.",
      multipliers: "Boost scoring from the Turbo kicker. Battle fuel bonus rewards finishing a Battle with time left."
    },
    strategy: "Easiest mode: Gorilla Battle.\n1. Complete the BATTLE targets to qualify a Battle. Use the spinners to cycle to Gorilla.\n2. Start it at the left or right saucer.\n3. Wave 1: hit each of the three front car standups once. Wave 2: hit the left ramp and right ramp, then shoot a saucer to finish.\n\nMultiballs: Victory Lap MB (4-ball after finishing the race), Loop Crash MB, Track Builder Unlimited MB (2-ball), Car Chaos MB (40 cars). Stack a multiball with a Battle.\nAdd-a-ball: Track Builder MB adds a third ball if you hit the right saucer within 15 seconds of the start. Car targets help qualify add-a-balls during multiball.\nModel differences: one edition.\nCompetition Install: Not a Stern."
  },
  {
    id: "lectronamo",
    name: "Lectronamo",
    manufacturer: "Stern Electronics",
    year: 1978,
    pinside: "https://pinside.com/pinball/machine/lectronamo",
    playfieldImage: "",
    backglass: "https://img.opdb.org/daa954a1-254c-4abc-b07d-7a2f65bfe979-small.jpg",
    easterEgg: "Hitting the left standup once makes the top saucer and the lane above the collect chute worth 5K and three bonus advances each.",
    ballOne: {
      skillShot: "Nudge the plunge into the top saucer.",
      multiball: "None—single-ball game.",
      modes: "No modes; build bonus, raise Bonus X, then collect bonus in the left chute.",
      multipliers: "Completing the right drop 3-bank raises Bonus X up to 5x."
    },
    strategy: "Easiest path: build bonus, raise the multiplier, then collect.\n1. Hit the left standup once to light the top saucer and the lane above the collect chute.\n2. Complete the right drop 3-bank to raise Bonus X, up to 5x.\n3. Go up top through the right spinner and the left drops to build base bonus.\n4. When the left collect chute is worth 7K or more and Bonus X is at least 3x, collect there. The multiplier stays for the ball.\n\nMultiballs: none.\nAdd-a-ball: none (no multiball).\nModel differences: none.\nCompetition Install: Not applicable (1978 Stern, no action button)."
  },
  {
    id: "mandalorian-pro",
    name: "The Mandalorian (Pro)",
    manufacturer: "Stern",
    year: 2021,
    pinside: "https://pinside.com/pinball/machine/stern-the-mandalorian-pro",
    playfieldImage: "",
    backglass: "https://img.opdb.org/b2a3df2d-bd75-4bed-a7ea-aef9fe7e7d69-small.jpg",
    easterEgg: "With all three playfield multipliers running, the Flamethrower makes a lit shot worth 12x for one shot.",
    ballOne: {
      skillShot: "Plunge to a lit skill-shot lane.",
      multiball: "Hit the center Razor Crest target enough times to start the flashing Razor Crest multiball: Ice Spider, Jetpack or Pirates.",
      modes: "Shoot both ramps to light a Mission at the scoop. Left ramp lights Encounters.",
      multipliers: "Both Boba Fett targets, completing Scope, and completing Hunter each add +1x playfield, up to 6x together."
    },
    strategy: "Easiest mode: Find the Asset.\n1. Shoot both ramps to light a Mission, then shoot the scoop.\n2. Hit one of the three flashing yellow shots, then the right ramp hurry-up.\n3. Hit two orbit or left-ramp shots, then the left scoop to finish.\n\nStacking: start a Mission, then start a Razor Crest multiball.\nMultipliers: get Scope and Hunter going before multiball; Boba Fett +1x can start during multiball.\nMultiballs: Ice Spider, Jetpack and Pirates, chosen with the BOBA and FETT targets.\nAdd-a-ball: Jetpack MB adds a ball by hitting all six mini-playfield targets. The Amban Rifle equipment adds a ball to any multiball with the action button once the starting ball save ends.\nModel differences: the Pro Encounter mini-playfield has one flipper; Premium/LE have a tilting two-flipper mini-playfield.\nCompetition Install: the Amban Rifle add-a-ball uses the action button—check it is enabled."
  },
  {
    id: "meteor",
    name: "Meteor",
    manufacturer: "Stern Electronics",
    year: 1979,
    pinside: "https://pinside.com/pinball/machine/meteor",
    playfieldImage: "",
    backglass: "https://img.opdb.org/85e34523-4af2-4323-be3f-4578b13c0c13-small.jpg",
    easterEgg: "Each Meteor letter knocked down raises the spinner value, up to 2,000 per spin with five letters down.",
    ballOne: {
      skillShot: "Plunge toward the top.",
      multiball: "None—single-ball game.",
      modes: "No modes; knock down Meteor letters, then shoot the spinner.",
      multipliers: "Each completed METEOR set raises Bonus X by one, up to 7x."
    },
    strategy: "Easiest path: knock down five Meteor letters, then spinner all day.\n1. Knock down M, R, and all but one of E-T-E-O.\n2. From the left flipper, shoot the spinner.\n3. When METEOR is completed and the targets reset, knock them down again, then go back to the spinner.\n\nGet the ball to the left flipper for the spinner. Lit return lanes spot a Meteor letter.\nMultiballs: none.\nAdd-a-ball: none (no multiball).\nModel differences: none.\nCompetition Install: Not applicable (1979 Stern, no action button)."
  },
  {
    id: "ninja-eclipse-first-edition",
    name: "Ninja Eclipse (First Edition)",
    manufacturer: "Turner Pinball",
    year: 2024,
    pinside: "https://pinside.com/pinball/machine/tp-ninja-eclipse",
    playfieldImage: "",
    backglass: "https://img.opdb.org/3257f5f6-4284-4590-8deb-714d36ffbc8a-small.jpg",
    easterEgg: "At the start of each battle the hidden Jonin target flashes; hitting it doubles battle scoring.",
    ballOne: {
      skillShot: "Plunge into the lit shadow lane, or short plunge and hit the Jonin target for the Jonin skill shot.",
      multiball: "Hit the standups around the center Backflip ramp to light locks, lock 3 on the right Iga ramp for Ninja Storm MB. Collecting all 12 spinner bells qualifies Spirit MB.",
      modes: "Hit the castle drop target, then the castle; a magnet holds the ball while you pick a battle.",
      multipliers: "Loop the sword ramp 3, 5 or 7 times in a row for 1.5x, 2x or 3x playfield for 30 seconds."
    },
    strategy: "Easiest mode: a lower-numbered battle such as Akkorokamui (lit ramps).\n1. Hit the castle drop target, then shoot the ball into the castle.\n2. Pick the battle when the magnet holds the ball.\n3. Hit the lit shots, then shoot the castle for the Obake super jackpot. Battles carry over between balls.\n\nBefore the super, loop the sword ramp to build Fury Frenzy, then collect it at the newton ball.\nMultiballs: Ninja Storm MB is the main one. Spirit MB is a helper after all 12 bells.\nAdd-a-ball: in Ninja Storm MB, the first Mystery collected adds a ball. Hitting the Firestorm targets enough to light the newton ball, then hitting it, adds a ball once per multiball. Spirit MB has no listed add-a-ball.\nModel differences: First Edition and Arcade Edition play the same game.\nCompetition Install: Not a Stern. Extra balls are disabled in tournament settings."
  },
  {
    id: "no-fear-dangerous-sports",
    name: "No Fear: Dangerous Sports",
    manufacturer: "Williams",
    year: 1995,
    pinside: "https://pinside.com/pinball/machine/no-fear-dangerous-sports",
    playfieldImage: "",
    backglass: "https://img.opdb.org/e9313dc2-1adc-47b8-863d-6675dafce5d1-small.jpg",
    easterEgg: "Payback Time can be started at any time, even during multiball or a wizard mode, and makes every shot worth 25M for 20 seconds.",
    ballOne: {
      skillShot: "Use the flippers to pick a skill-shot award, then plunge. Start Challenge starts the flashing minor mode.",
      multiball: "Shoot the drop target in the Skydive lane to light locks, lock 3 at the Skydive or Skull to start multiball.",
      modes: "When nothing is running, shoot the Skull to start the flashing Challenge. Slingshots change which one flashes.",
      multipliers: "No standing playfield X; Payback Time scores 25M per shot for 20 seconds."
    },
    strategy: "Easiest mode: Asphalt Challenge.\n1. Use the slings to flash Asphalt, then shoot the Skull.\n2. Shoot the Skull or the Track loop beside it. The shots score 50M, 75M, then 100M, and the third ends the mode.\n\nPayback Time: 3 shots each to the left and right ramps start it. Save it for multiball.\nMultiball: jackpot at the Skull, double jackpot at the Skydive, super jackpot at the Jump ramp, then repeat. Multiball pauses a minor mode.\nLater: after all 5 minor modes come No Limits and Fear Fest multiballs, then Meet Your Maker.\nAdd-a-ball: none.\nModel differences: none.\nCompetition Install: Not a Stern."
  },
  {
    id: "pinball-magic",
    name: "Pinball Magic",
    manufacturer: "Capcom",
    year: 1995,
    pinside: "https://pinside.com/pinball/machine/pinball-magic",
    playfieldImage: "",
    backglass: "https://img.opdb.org/56176d10-b4d0-4aa6-a926-97a4c57a605c-small.jpg",
    easterEgg: "On ball 1, a strong plunge to the left loop can complete the first trick without a single flip.",
    ballOne: {
      skillShot: "On ball 1, plunge hard to the left loop for the first trick instead of the hat. Otherwise the hat skill shot alternates by ball.",
      multiball: "Complete the left morph-chamber targets or the right MAGIC drops to light the lock at the left ramp; lock balls in the trunk, then shoot the right sinkhole, or plunge into the hat, to start Mini Mayhem or Magic Mayhem.",
      modes: "Complete the current trick by making the shot the magician asks for, or collect Advance Trick at the captive ball.",
      multipliers: "Completing the MAGIC targets raises Bonus X."
    },
    strategy: "Easiest path: Magic Mayhem, unless you can do the tricks reliably.\n1. Complete the left morph-chamber targets to light the lock and the kickback.\n2. Lock balls in the trunk at the left ramp.\n3. With 2 locks, shoot the right sinkhole or plunge into the hat for 3-ball Magic Mayhem.\n4. Shoot the right loop to light the jackpot at the left ramp, then repeat. The right loop builds the jackpot up to 90M.\n\nTricks: six tricks per set, then a seventh. Silence the Critics is the hard one.\nKickback: relight it with the left targets.\nAdd-a-ball: none.\nModel differences: none.\nCompetition Install: Not a Stern. Magic Mayhem has no ball save."
  },
  {
    id: "solar-ride",
    name: "Solar Ride",
    manufacturer: "Gottlieb",
    year: 1979,
    pinside: "https://pinside.com/pinball/machine/solar-ride",
    playfieldImage: "",
    backglass: "https://img.opdb.org/2d54adca-04be-4d97-a06c-70a862ce7bda-small.jpg",
    easterEgg: "Bonus X must be collected in order, from 2x at the top-left lane across to 5x at the top-right lane.",
    ballOne: {
      skillShot: "Make the top-left lane for the 2x bonus multiplier.",
      multiball: "None—single-ball game.",
      modes: "No modes; go up the right side through the top-right gate, and collect bonus when it is high.",
      multipliers: "Top lanes raise Bonus X in order up to 5x. The right return lane also advances Bonus X."
    },
    strategy: "Easiest path: go up the right side, then collect bonus at a high multiplier.\n1. From the left flipper, shoot up the right side toward the top-right gate. The gate gives at least 5 bonus advances and a fresh plunge.\n2. Use the plunge to take the next Bonus X lane in order.\n3. From the right flipper, shoot the upper-left collect saucer when it is worth 50K or more and Bonus X is at least 3x or 4x.\n\nThe collect resets base bonus but keeps Bonus X for the ball.\nMultiballs: none.\nAdd-a-ball: none (no multiball).\nModel differences: this is the 1979 Gottlieb solid-state game.\nCompetition Install: Not applicable (1979 Gottlieb, no action button)."
  },
  {
    id: "super-straight",
    name: "Super Straight",
    manufacturer: "Sonic",
    year: 1977,
    pinside: "https://pinside.com/pinball/machine/super-straight",
    playfieldImage: "",
    backglass: "https://img.opdb.org/9f8642ad-3cf9-404f-a0f5-71aeeafa50da-small.jpg",
    easterEgg: "Maxing bonus at 100K lights the center spinner for 1,000 per spin.",
    ballOne: {
      skillShot: "Plunge toward the top.",
      multiball: "None—single-ball game.",
      modes: "No modes; go up top, light collect bonus, then collect it.",
      multipliers: "Both Ace targets light a return lane for double bonus, but the saucer collect is not doubled."
    },
    strategy: "Easiest path: build bonus up top, then collect it.\n1. From the left flipper, shoot the upper-right gate to go back up top.\n2. From the right flipper, hit the Jack stand-ups to light collect bonus.\n3. When bonus is 70K or more and collect is lit, shoot the left collect saucer from the right flipper.\n4. At 100K the spinner lights; shoot it from the left flipper if it spins well, and collect bonus from the right.\n\nAfter a collect, rebuild bonus.\nMultiballs: none.\nAdd-a-ball: none (no multiball).\nModel differences: none.\nCompetition Install: Not applicable (1977 Sonic EM, no action button)."
  },
  {
    id: "terminator-2",
    name: "Terminator 2: Judgment Day",
    manufacturer: "Williams",
    year: 1991,
    pinside: "https://pinside.com/pinball/machine/terminator-2-judgment-day",
    playfieldImage: "",
    backglass: "https://img.opdb.org/8ad0a1f9-0d78-46a1-bd22-d048aa1e4ef2-small.jpg",
    easterEgg: "T2 has no spring plunger: a gun-shaped launcher fires the ball when you pull the trigger.",
    ballOne: {
      skillShot: "Time the launch to hit the moving white target, usually the 3rd from the bottom.",
      multiball: "Hit the drop target under the skull to light the cannon, hit the saucer behind it, then hit the flashing target from the cannon to start multiball.",
      modes: "Shoot the lit ramps to advance security levels; finishing them starts Payback Time.",
      multipliers: "Payback Time lights ramps and orbits for 5M for 20 seconds."
    },
    strategy: "Easiest mode: Payback Time, if multiball control is hard.\n1. Shoot both ramps to advance the security lights.\n2. Then alternate the ramps until the last security level.\n3. During Payback Time, keep hitting ramps, or the right orbit for chase-loop value, for 20 seconds.\n\nMultiball: the main scoring path. Relock balls at the left eject, left orbit saucer and skull saucer, then hit the flashing cannon target for the jackpot. After a jackpot, hit the skull drop, the saucer, and the moving cannon target for a 50M super jackpot.\nAdd-a-ball: none.\nModel differences: none.\nCompetition Install: Not a Stern. IFPA play uses a manual plunge, so launch with the trigger yourself when the ball is served."
  },
  {
    id: "walking-dead-pro",
    name: "The Walking Dead (Pro)",
    manufacturer: "Stern",
    year: 2014,
    pinside: "https://pinside.com/pinball/machine/walking-dead",
    playfieldImage: "",
    backglass: "https://img.opdb.org/a717dcbc-2d04-4a7f-ab7a-b80fe89f9ad1-small.jpg",
    easterEgg: "A firm hip check can register a Well Walker hit, which the IFPA rules allow as long as it isn't a bangback or death save.",
    ballOne: {
      skillShot: "Plunge to a lit skill-shot lane.",
      multiball: "Bash the Prison to spell PRISON, clear the prison walkers, then hit the Prison for Prison MB. Bash the Well Walker to start 2-ball Well Walker MB. Collect all 3 supplies, then clear the left drops for Blood Bath.",
      modes: "Clear the left drops to light modes at the five major shots: Barn, Riot, CDC, Tunnel and Arena.",
      multipliers: "Walker kills light a next-shot X at the inlanes. The loop left of the Prison can start 2x playfield for 30 seconds."
    },
    strategy: "Easiest mode: Barn or Riot, stacked with a multiball.\n1. Clear the left drops to light modes.\n2. Start Barn or Riot, which are mostly one repeated shot.\n3. CDC is the best single-ball mode: loop the left ramp, shoot the other shots, then the left ramp again.\n\nMultiballs: Prison MB and Well Walker MB cannot run together. Start modes during multiball. Blood Bath stacks with either one.\nAdd-a-ball: Prison MB and Well Walker MB have none. Blood Bath adds a ball the first two times you clear the drop bank.\nModel differences: the Pro has no action-button bombs; Premium/LE add bombs from Blood Bath and a pop-up zombie on the left ramp.\nCompetition Install: check whether the action button matters on this Pro; the Pro has no bomb feature."
  },
  {
    id: "wrestlemania",
    name: "WrestleMania",
    manufacturer: "Stern",
    year: 2015,
    pinside: "https://pinside.com/pinball/machine/wrestlemania",
    playfieldImage: "",
    backglass: "https://img.opdb.org/7a984079-ad30-4c43-adff-f6688cc13ad9-small.jpg",
    easterEgg: "The ball goes up a ramp into an upper wrestling ring, where the flipper buttons work slingshot-style 'Slammer' kickers in the ropes.",
    ballOne: {
      skillShot: "Plunge when the 3rd LED on the launch ramp is lit for a bonus multiplier and a start into the ring.",
      multiball: "During a match, complete any 4 purple shots for Referee Knockout MB. Hit the 2 green Tag Team standups, the FUEL shot and a ramp for Tag Team MB.",
      modes: "Complete the WWE drops to start a match, then shoot a ramp to enter the ring and pin opponents.",
      multipliers: "Completing the 5 rollover lanes advances Bonus X."
    },
    strategy: "Easiest mode: a wrestling match.\n1. Complete the three WWE drops to light a match.\n2. Shoot either ramp to enter the ring.\n3. Hit targets in the ring, then shoot the kickout hole to pin. A pin right after your wrestler's signature move scores more.\n4. After a pin, hit all three WWE drops to light the next match.\n\nBonus: complete the 5 rollover lanes for Bonus X. Bonus is valuable on this game.\nMultiballs: Referee Knockout MB during a match; Tag Team MB.\nAdd-a-ball: Tag Team MB lights add-a-ball at the FUEL shot after enough jackpots. Referee MB has no listed add-a-ball.\nModel differences: Pinball Map lists this as Wrestlemania with no edition; the card follows the Pro rules. The LE adds an upper flipper, a left saucer and a spinning disc in the ring.\nCompetition Install: Stern SPIKE game with no key action-button feature; check the machine if one is used."
  },
  {
    id: "yukon-yeti-legendary",
    name: "Yukon Yeti (Legendary Edition)",
    manufacturer: "Turner Pinball",
    year: 2026,
    pinside: "https://pinside.com/pinball/machine/yukon-yeti",
    playfieldImage: "",
    backglass: "https://img.opdb.org/35bba58d-729f-48f8-b2f8-77042f6806cf-759fb6c6-small.jpg",
    easterEgg: "Secondary finesse flipper buttons on the cabinet sides make tap passes easier, but they run on a timer and need to recharge.",
    ballOne: {
      skillShot: "Short plunge for the 2x or 3x skill shot, then hit any blue flashing arrow.",
      multiball: "Hit both standups beside the stair-step Mountain ramp, lock at the Mountain, and lock 3 for Avalanche MB. Collect enough Gold to qualify Get Ready for Yeti MB.",
      modes: "Shoot the left orbit to qualify a mode, then shoot the Dawson saucer under the left wave ramp and pick the mode.",
      multipliers: "The Trading Post sells 5x playfield, which stacks with 2x playfield. The third YUKON YETI completion starts 2x playfield."
    },
    strategy: "Easiest mode: Get to the Chopper or White Horse Rapids, stacked with Avalanche MB.\n1. Shoot the left orbit to qualify a mode.\n2. Shoot the Dawson saucer and pick Get to the Chopper or White Horse Rapids.\n3. Get to the Chopper: hit orange shots and pops to build the boat, then shoot the VUK. White Horse Rapids: hit flashing blue shots to build the mode multiplier.\n4. Start Avalanche MB during the mode.\n\nMultiballs: Avalanche MB locks at the Mountain; 3-ball serves balls to the upper flipper, while 4- and 5-ball dumps them onto the lower playfield. Get Ready for Yeti MB can stack with Avalanche MB.\nAdd-a-ball: Avalanche MB adds a ball at the captive ball.\nModel differences: Legendary Edition is the only edition.\nCompetition Install: Not a Stern."
  },
  {
    id: "300",
    name: "300",
    manufacturer: "Gottlieb",
    year: 1975,
    pinside: "https://pinside.com/pinball/machine/gottlieb-300",
    playfieldImage: "",
    backglass: "https://img.opdb.org/f8ed5fac-e55a-4b76-b62f-2fc6d8927870-small.jpg",
    easterEgg: "Bonus is shown as a count of balls in a backglass window, 1K per ball up to 10K.",
    ballOne: {
      skillShot: "Plunge for the left of the two top lanes; the ball drops onto the right pop, so nudge the bounce into the upper right bonus saucer.",
      multiball: "None—single-ball game.",
      modes: "No modes; build bonus, then collect it in the left (red) saucer.",
      multipliers: "Ball 5 always gives double bonus."
    },
    strategy: "Easiest path: build bonus, then collect it in the left saucer.\n1. From the right flipper, shoot the two upper-left saucers all day. The left saucer collects bonus; the right adds 1K-3K to it.\n2. From the left flipper, shoot the center spinner. Every five spins advances bonus 1K.\n3. At 10K bonus, collecting it is the priority. Bonus can't go past 10K.\n\nGate: nudge the ball into the upper-left lane to open the gate at the right outlane.\nBall control: don't hold the right flipper up to cradle, because the ball can roll out the right gap.\nMultiballs: none.\nAdd-a-ball: none (no multiball).\nModel differences: none.\nCompetition Install: Not applicable (1975 Gottlieb EM)."
  },
  {
    id: "4-square",
    name: "4 Square",
    manufacturer: "Gottlieb",
    year: 1971,
    pinside: "https://pinside.com/pinball/machine/4-square",
    playfieldImage: "",
    backglass: "https://img.opdb.org/da1d1b61-a966-49a6-8e01-b399b96e030d-small.jpg",
    easterEgg: "Completing a fourth set of 1-2-3-4 turns the green targets into a special, which scores nothing in tournament play.",
    ballOne: {
      skillShot: "Plunge for a number you still need to finish a 1-2-3-4 set.",
      multiball: "None—single-ball game.",
      modes: "No modes; finish sets of 1-2-3-4 from any of the numbers' five spots.",
      multipliers: "Each completed set raises one group of lanes or targets from 50 to 200."
    },
    strategy: "Easiest path: finish exactly three sets of 1-2-3-4, then avoid finishing a fourth.\n1. Hit any 1, 2, 3 or 4 on the playfield (top lanes, side lanes, targets) to finish sets.\n2. Each set raises a group: top lanes, then yellow targets, then green targets.\n3. After three sets, shoot anything that won't finish a fourth set, and keep scoring numbers.\n\nFeeds: read the bounce when the ball leaves the side lanes off the post and nudge it back in play.\nMultiballs: none.\nAdd-a-ball: none (no multiball).\nModel differences: none.\nCompetition Install: Not applicable (1971 Gottlieb EM)."
  },
  {
    id: "abra-ca-dabra",
    name: "Abra Ca Dabra",
    manufacturer: "Gottlieb",
    year: 1975,
    pinside: "https://pinside.com/pinball/machine/abra-ca-dabra",
    playfieldImage: "",
    backglass: "https://img.opdb.org/218a908f-f8c9-486f-a70a-3a2d228b5084-small.jpg",
    easterEgg: "Finishing 1-2-3-4 instantly scores the current bonus value and raises it to the next level, up to 5K.",
    ballOne: {
      skillShot: "Plunge for a number you don't have yet. Avoid the 4 on ball one, since a soft plunge can get it later.",
      multiball: "None—single-ball game.",
      modes: "No modes; finish 1-2-3-4 sets and knock down all ten drop targets.",
      multipliers: "Lit targets score the bonus value (1K-5K); unlit targets score 500."
    },
    strategy: "Easiest path: finish number sets and clear the drop targets over and over.\n1. Complete sets of 1-2-3-4 through the lanes and targets.\n2. Knock down all ten drop targets, then hit the center stand-up to reset them and raise the bonus value.\n3. Hit lit targets, which score the bonus value.\n4. Repeat.\n\nLanes: with strong flippers you can shoot up the outer 1 and 4 lanes.\nMultiballs: none.\nAdd-a-ball: none (no multiball).\nModel differences: none.\nCompetition Install: Not applicable (1975 Gottlieb EM)."
  },
  {
    id: "addams-family",
    name: "The Addams Family",
    manufacturer: "Bally",
    year: 1992,
    pinside: "https://pinside.com/pinball/machine/addams-family",
    playfieldImage: "",
    backglass: "https://img.opdb.org/85401531-c087-4f7d-9484-4e867418560a-small.jpg",
    easterEgg: "If you trap balls during multiball, holding for about 10 seconds turns the magnets off until the next switch is hit.",
    ballOne: {
      skillShot: "Plunge into the saucer at the top of the launch lane. If it goes just long, the ball lands on the right flipper for a catch.",
      multiball: "Spell GREED at the blue bookcase to open locks, lock balls, then shoot the chair scoop or the vault to start multiball.",
      modes: "Shoot the lit chair scoop to collect the flashing mansion room. Either ramp relights the chair.",
      multipliers: "Collect Thing at the saucer for 5M, 10M, 15M and up. The side ramp grows by 1M per shot, up to 10M."
    },
    strategy: "Easiest path: bear ramp and electric chair on repeat.\n1. From the right flipper, shoot the bear ramp and catch the ball on the right.\n2. Post-pass to the left flipper and backhand the electric chair, which is the safer chair shot.\n3. Catch the chair exit and shoot the bear ramp again, or post-pass to the right to repeat.\n\nMansion: collect rooms at the lit chair for mode points while you loop.\nMultiballs: lock at the bookcase (GREED), then start at the chair or vault. The second multiball locks at the vault. Jackpots: shoot left of the staircase, then the vault with the upper right flipper. Double jackpot at the vault. Relight the super jackpot at the bookcase. If you drain before a jackpot, restart at the Thing ramp within 20 seconds.\nAdd-a-ball: none documented for multiball.\nModel differences: none.\nCompetition Install: Not applicable (1992 Bally)."
  },
  {
    id: "aerosmith-pro",
    name: "Aerosmith (Pro)",
    manufacturer: "Stern",
    year: 2017,
    pinside: "https://pinside.com/pinball/machine/aerosmith-pro",
    playfieldImage: "",
    backglass: "https://img.opdb.org/7b75fd25-db4a-4ac4-be7f-b12bd234a27d-small.jpg",
    easterEgg: "Pressing the action button to cancel Toybox MB can start a 6-ball multiball with 2x jackpots.",
    ballOne: {
      skillShot: "Hold the left flipper and short plunge so the ball falls to the right flipper, then shoot the lit shot for the Super Skill Shot (1M and 2 smart missiles).",
      multiball: "Toybox MB: shoot the toybox, then the lock saucer. Elevator MB: shoot orbits to light elevator locks, and lock three.",
      modes: "Choose a song before the plunge, then complete its lit shots to win the song and start a 60-second super feature.",
      multipliers: "Bonus X rises up to 10X from the inlanes; flippers toggle the lit inlane. AEROSMITH targets qualify shot multipliers."
    },
    strategy: "Easiest mode: Rats in the Cellar or Back in the Saddle.\n1. Pick the song before the plunge.\n2. Shoot its lit shots. Rats needs 8 shots; Back in the Saddle needs 8.\n3. After any lit shot, shoot the left scoop to Crank It Up and boost mode scoring.\n4. Use the action button to spot a shot. Finish the song to start the super feature.\n\nMultiballs: Toybox MB, where relocking at the toybox gives 2X (3X with two balls). Elevator MB alternates lit jackpots and the elevator shot.\nAdd-a-ball: none documented for multiball.\nModel differences: Pro has no upper playfield or toys found on Premium/LE.\nCompetition Install: Stern; the action button spots a song shot."
  },
  {
    id: "barracora",
    name: "Barracora",
    manufacturer: "Williams",
    year: 1981,
    pinside: "https://pinside.com/pinball/machine/barracora",
    playfieldImage: "",
    backglass: "https://img.opdb.org/497daf72-e3b2-493d-95b7-a705c1d411d6-small.jpg",
    easterEgg: "Some Barracoras run a tournament ROM that multiplies scoring during multiball (2X for 2 balls, 3X for 3).",
    ballOne: {
      skillShot: "Plunge to a top lane you need.",
      multiball: "Complete the right 5-bank (A-C-O-R-A) in order, then shoot the right orbit to lock a ball in the top left saucer.",
      modes: "No modes; complete the letter drop banks in order.",
      multipliers: "Each bank raises the orange Bonus X. Completing both banks raises the green Bonus X, which carries for the game. Max is 25X."
    },
    strategy: "Easiest path: letters in order, then lock, then multipliers.\n1. Complete the right drop bank A-C-O-R-A in order.\n2. Shoot the right orbit to lock a ball in the top left saucer.\n3. Complete the left B-A-RR bank in order. That lights multiball start at the lower left saucer.\n4. Keep repeating letter shots to raise both multipliers, and go up top through the spinner for bonus.\n\nLock as save: if the top saucer holds a ball and you drain in single-ball play, that ball is kicked out and play continues.\nMultiballs: start at the lower left saucer after the left bank.\nAdd-a-ball: none in multiball.\nModel differences: a tournament ROM may multiply multiball scoring.\nCompetition Install: Not applicable (1981 Williams)."
  },
  {
    id: "baywatch",
    name: "Baywatch",
    manufacturer: "Sega",
    year: 1995,
    pinside: "https://pinside.com/pinball/machine/baywatch",
    playfieldImage: "",
    backglass: "https://img.opdb.org/a6aa69d5-313c-4757-bcde-747c14fcfeb8-small.jpg",
    easterEgg: "Making the top-lane skill shot on all three balls awards a 50M bonus, for 110M total.",
    ballOne: {
      skillShot: "Select top lane for the skill shot (10M on ball 1) and squid pops worth 2M per bumper.",
      multiball: "Complete the 3 center drop targets to light a lock at the left ramp. Lock 3 balls to start multiball.",
      modes: "Each Guard shot starts its mode on the third hit. Completing all 5 Guard shots 3 times each qualifies Earthquake.",
      multipliers: "Completing the S-P-F top lanes adds +1 Bonus X, up to 10X."
    },
    strategy: "Easiest mode: Diver Trapped.\n1. Hit a Guard shot 3 times to start its mode. Each first hit to a Guard shot scores a letter; each second hit scores a character.\n2. Diver Trapped: shoot the right hole, ski-pass to the left flipper, and repeat.\n3. CPR: one shot to each of the 3 ramps. Tidal Wave: 3 side ramps from the upper left flipper.\n4. Let Copter Rescue and Shark Cove time out; their shots are drain risks.\n\nGuard Millions: finish G-U-A-R-D. Tourist Season: collect all characters for a 2-ball multiball, then shoot the right ramp on repeat.\nMultiballs: the main multiball jackpots all 5 Guard shots. Earthquake is a 5-ball multiball with saves, started at the center VUK; spam the left ramp.\nAdd-a-ball: none; the left ramp restarts multiball if no jackpot was scored.\nModel differences: none.\nCompetition Install: Not applicable (1995 Sega)."
  },
  {
    id: "big-brave",
    name: "Big Brave",
    manufacturer: "Gottlieb",
    year: 1974,
    pinside: "https://pinside.com/pinball/machine/big-brave",
    playfieldImage: "",
    backglass: "https://img.opdb.org/b0338b43-d12c-4d4e-944b-b106dcebac81-small.jpg",
    easterEgg: "Big Brave is the 2-player version of Big Indian.",
    ballOne: {
      skillShot: "Plunge up top toward the lanes.",
      multiball: "None—single-ball game.",
      modes: "No modes; go up top for bonus and lanes.",
      multipliers: "Completing all three top lanes lights double bonus."
    },
    strategy: "Easiest path: up top all day.\n1. From the right flipper, shoot the top left drop targets.\n2. From the left flipper, send the ball over the three star rollovers at the top.\n3. Complete the top lanes for double bonus.\n4. Once bonus is maxed and doubled, shoot the vari-target only if you're accurate.\n\nRisk: avoid the round stand-ups, and watch for center drains.\nMultiballs: none.\nAdd-a-ball: none (no multiball).\nModel differences: none.\nCompetition Install: Not applicable (1974 Gottlieb EM)."
  },
  {
    id: "blackout",
    name: "Blackout",
    manufacturer: "Williams",
    year: 1980,
    pinside: "https://pinside.com/pinball/machine/blackout",
    playfieldImage: "",
    backglass: "https://img.opdb.org/7b614fdb-f92a-4106-ac78-9c35d8c43151-small.jpg",
    easterEgg: "Finishing all three drop banks lights the Blackout saucer and scores 30K, but the lit spinners are worth more.",
    ballOne: {
      skillShot: "Make a lit top lane to work on Bonus X.",
      multiball: "None—single-ball game.",
      modes: "No modes; work the drop banks, then spinners.",
      multipliers: "Completing all 3 top lanes advances Bonus X, up to 5X. Bonus X carries between balls unless maxed."
    },
    strategy: "Easiest path: green drops, then lit spinners, then up top.\n1. Complete the 5 green drop targets on the left. Each bank raises the left orbit value (5K, 10K, 15K, 20K).\n2. Complete the 3 yellow drops at the top right twice to light the right spinners at 3K per spin.\n3. Rip the top right spinner, which also feeds the top lanes for Bonus X.\n4. Otherwise go up top all day.\n\nAvoid: the center red drops are dangerous, and the leftmost yellow drop is hard to hit.\nMultiballs: none.\nAdd-a-ball: none (no multiball).\nModel differences: none.\nCompetition Install: Not applicable (1980 Williams)."
  },
  {
    id: "blue-chip",
    name: "Blue Chip",
    manufacturer: "Williams",
    year: 1976,
    pinside: "https://pinside.com/pinball/machine/blue-chip",
    playfieldImage: "",
    backglass: "https://img.opdb.org/2c0db157-8e10-401b-84d1-5899248124a3-small.jpg",
    easterEgg: "Collected numbers and lit features carry over between balls, so set up early.",
    ballOne: {
      skillShot: "Plunge to the top saucer.",
      multiball: "None—single-ball game.",
      modes: "No modes; collect numbers to light the saucer and double bonus.",
      multipliers: "Collecting 1 & 4 and 3 & 6 lights the two mid-lanes for double bonus."
    },
    strategy: "Easiest path: set up the saucer and double bonus, then saucer all day.\n1. Shoot through the spinners to collect 1, 2 and 3. This lights the right saucer for 50K.\n2. Collect the 4 and 6 targets to light both mid-lanes for double bonus.\n3. Then shoot the right saucer all day.\n\nAvoid: don't shoot the 5, 7 or 8 targets. The 5 is dangerous, and 7 and 8 work toward a special.\nMultiballs: none.\nAdd-a-ball: none (no multiball).\nModel differences: none.\nCompetition Install: Not applicable (1976 Williams)."
  },
  {
    id: "bobby-orr",
    name: "Bobby Orr's Power Play",
    manufacturer: "Bally",
    year: 1977,
    pinside: "https://pinside.com/pinball/machine/bobby-orrs-power-play",
    playfieldImage: "",
    backglass: "https://img.opdb.org/d3491110-3988-462d-b328-7b014058e540-small.jpg",
    easterEgg: "The return lanes, not playfield rollovers, lower the center post, so a center drain can settle safely on the post.",
    ballOne: {
      skillShot: "Send the ball over the top star rollover to raise the center post, then drop it into the top saucer (3K rising to 15K).",
      multiball: "None—single-ball game.",
      modes: "No modes; drop targets all day.",
      multipliers: "Completing either drop bank raises Bonus X (2X, 3X, 5X)."
    },
    strategy: "Easiest path: drop targets all day.\n1. Shoot the drop target banks from the bottom flippers. Rebounds often land in the top saucer.\n2. Completing a bank raises Bonus X up to 5X.\n3. Raise the center post with the top star rollover or the center stand-up, then micro-flip to set up drop shots.\n\nUpper flippers: be careful, since their shots drain more often.\nMultiballs: none.\nAdd-a-ball: none (no multiball).\nModel differences: none.\nCompetition Install: Not applicable (1977 Bally)."
  },
  {
    id: "congo",
    name: "Congo",
    manufacturer: "Williams",
    year: 1995,
    pinside: "https://pinside.com/pinball/machine/congo",
    playfieldImage: "",
    backglass: "https://img.opdb.org/ed4791c8-ca69-4855-8370-532553f3ad57-small.jpg",
    easterEgg: "Shooting the Super Score lane with the upper left flipper on the feed doubles the remaining Amy Reflex hurry-up.",
    ballOne: {
      skillShot: "Plunge into the left stand-ups when all three are lit (10M), or the left outlane (25M).",
      multiball: "Collect 5 diamonds from lit shots to light the lock. Lock 3 balls at the left orbit or the shot under the volcano to start multiball.",
      modes: "Spell G-R-A-Y at the u-turn to start Gray Attack, a lower-playfield punching game.",
      multipliers: "Completing the A-M-Y top lanes raises Bonus X, up to 5X, and starts the Amy Reflex hurry-up."
    },
    strategy: "Easiest path: diamonds toward multiball, plus Gray Attack.\n1. Shoot shots lit for diamonds to collect them.\n2. At 5 diamonds the lock lights. Lock at the left orbit or from the upper flipper under the volcano, and lock 3 to start multiball.\n3. Gray Attack: spell GRAY at the u-turn, then use the flipper buttons to punch letters and spell CONGO (10M per letter).\n4. Spell MAP with the left ramp and collect the award at the right saucer.\n\nMultiballs: jackpots at the left and right ramps. A super jackpot lights at the Super Score lane after a jackpot. Every 100th diamond starts Super Multiball.\nAdd-a-ball: none documented.\nModel differences: none.\nCompetition Install: Not applicable (1995 Williams)."
  },
  {
    id: "corvette",
    name: "Corvette",
    manufacturer: "Bally",
    year: 1994,
    pinside: "https://pinside.com/pinball/machine/corvette",
    playfieldImage: "",
    backglass: "https://img.opdb.org/e940ec5e-1e0f-4803-87e8-cd399277231d-small.jpg",
    easterEgg: "The final Bally code has a Challenge Exploit worth 255M plus the challenge value, but it relies on not flipping.",
    ballOne: {
      skillShot: "Plunge to the flashing top lane; the flippers move the flasher (5M, +5M each later skill shot).",
      multiball: "Shoot the left orbit to light locks at the Engine ramp (left ramp). Lock 3 balls to start LT-5 Multiball.",
      modes: "Hit a flashing blue shot for a car part, then shoot the Pit to start a Corvette Challenge.",
      multipliers: "Route 66 awards every second right ramp. Awards 6 and 11 raise Bonus X."
    },
    strategy: "Easiest path: Corvette Challenges for cars, then LT-5 Multiball.\n1. Hit the flashing blue shot to collect a car part. The Pit lights green.\n2. Shoot the Pit to start the challenge. Hit major shots or mash the flippers to speed up your car.\n3. Collect cars until multiball.\n\nMultiballs: LT-5 Multiball jackpots at the upper loop (50M) and side ramp (30M); make both to requalify. If you drain to one ball with no jackpot, restart at the Engine ramp within 10 seconds. The first lock needs only 1 left orbit; later locks are harder. Route 66 awards 1, 5 and 10 start a 2-ball multiball. Collect 9 cars for the Puzzle Challenge wizard mode.\nAdd-a-ball: none documented.\nModel differences: none.\nCompetition Install: Not applicable (1994 Bally)."
  },
  {
    id: "creature",
    name: "Creature from the Black Lagoon",
    manufacturer: "Bally",
    year: 1992,
    pinside: "https://pinside.com/pinball/machine/creature-from-the-black-lagoon",
    playfieldImage: "",
    backglass: "https://img.opdb.org/fcb22318-9302-491f-a11c-06d5af797bb3-small.jpg",
    easterEgg: "Move Yer Car can be worth up to 80M if you hit every center shot as the value climbs.",
    ballOne: {
      skillShot: "Drop the ball into the flashing PAID lane for Bonus X and an L toward multiball.",
      multiball: "Spell FILM: F from Kiss shots, I from menu targets or the center hole, L from PAID lanes, M from the right slide. Shoot M again to start multiball.",
      modes: "Center shot 5 times starts Move Yer Car, a center-shot hurry-up.",
      multipliers: "The PAID lanes raise Bonus X."
    },
    strategy: "Easiest mode: Move Yer Car.\n1. Shoot the center shot 5 times to start it.\n2. The center shot counts down from 8M. Shoot it.\n3. Then shoot it again for 2x, 3x and 4x the collected value within 15 seconds.\n4. Make 8 more center shots to start it again.\n\nMultiballs: in multiball, shoot F, I or M to find the creature, then shoot the hole twice. If you drain a ball, restart at the snack bar hole.\nAdd-a-ball: none documented.\nModel differences: none.\nCompetition Install: Not applicable (1992 Bally)."
  },
  {
    id: "demolition-man",
    name: "Demolition Man",
    manufacturer: "Williams",
    year: 1994,
    pinside: "https://pinside.com/pinball/machine/demolition-man",
    playfieldImage: "",
    backglass: "https://img.opdb.org/e7f27c59-5cb2-4931-b254-91a45479d659-small.jpg",
    easterEgg: "Using only the trigger handles instead of the flipper buttons doubles combo values for the whole game.",
    ballOne: {
      skillShot: "Plunge for the lit top lane or the center.",
      multiball: "The right inlane lights quick freeze; then shoot the left ramp to lock. Stand-ups relight locks. Start multiball by shooting the left orbit into the scoop.",
      modes: "No separate mode priority; combos and multiball drive scoring.",
      multipliers: "Completing the top 3 lanes adds to Bonus X."
    },
    strategy: "Easiest path: freeze locks, then multiball.\n1. Roll the right inlane for quick freeze, then shoot the left ramp to lock a ball.\n2. Hit stand-ups to relight locks, then repeat the inlane and left ramp.\n3. Start multiball at the scoop via the left orbit, or with the middle shot just right of the left ramp.\n\nCombos: use the trigger handles to double combo values. Each combo adds 1M to bonus, and every 10 combos lights the computer award.\nMultiballs: during multiball, the thumb buttons on the handles score a secret jackpot. If the Cryo-claw is enabled, go for lock freeze.\nAdd-a-ball: none documented.\nModel differences: none.\nCompetition Install: Not applicable (1994 Williams)."
  },
  {
    id: "dipsy-doodle",
    name: "Dipsy Doodle",
    manufacturer: "Williams",
    year: 1970,
    pinside: "https://pinside.com/pinball/machine/dipsy-doodle",
    playfieldImage: "",
    backglass: "https://img.opdb.org/75c73215-d393-4610-84e5-fc846c343fee-small.jpg",
    easterEgg: "Dipsy Doodle is the 4-player version of Doodle Bug, with lower values.",
    ballOne: {
      skillShot: "Make the top saucer with the 5000 value lit. The top slings cycle the value.",
      multiball: "None—single-ball game.",
      modes: "No modes; go up top until the center post is up, then shoot the 1-4 targets in order.",
      multipliers: "No bonus multiplier; lighting both bumper colors lights the center bumper for 1000."
    },
    strategy: "Easiest path: raise the post, then shoot 1-4 in order.\n1. Go up top until a side lane raises the center post.\n2. Settle the ball between a flipper tip and the post using drop catches, not by holding the flipper up.\n3. Micro-flip, then shoot the lit #1-#4 stand-ups in order.\n4. Then go back up top.\n\nCaution: the rubber by #1 lowers the post. Don't flip too hard when micro-flipping.\nMultiballs: none.\nAdd-a-ball: none (no multiball).\nModel differences: none.\nCompetition Install: Not applicable (1970 Williams EM)."
  },
  {
    id: "eight-ball",
    name: "Eight Ball",
    manufacturer: "Bally",
    year: 1977,
    pinside: "https://pinside.com/pinball/machine/eight-ball",
    playfieldImage: "",
    backglass: "https://img.opdb.org/424915f0-10bf-48fd-93a5-989749248bf7-small.jpg",
    easterEgg: "Using the left kickback turns off the spinner light, so hit the 8-ball pad again to relight it.",
    ballOne: {
      skillShot: "Shoot early to the 8-ball pad to light the left kickback and the spinner.",
      multiball: "None—single-ball game.",
      modes: "No modes; spinner and candy cane.",
      multipliers: "Hits 3-5 on the star rollover in the candy cane raise Bonus X (2X, 3X, 5X)."
    },
    strategy: "Easiest path: light the spinner, then spinner and candy cane.\n1. From the left flipper early, shoot the candy cane to hit the 8-ball pad. This lights the kickback and the spinner.\n2. From the right flipper, rip the spinner all day.\n3. From the left flipper, shoot the candy cane. Its star rollover raises Bonus X.\n4. Hit the 5 or 6 target when you have the other balls from 1-7. The 8-ball can't be collected until 1-7 are done.\n\nBonus: 3K per pool ball collected.\nMultiballs: none.\nAdd-a-ball: none (no multiball).\nModel differences: this is the 1977 Eight Ball, not Eight Ball Deluxe.\nCompetition Install: Not applicable (1977 Bally)."
  },
  {
    id: "embryon",
    name: "Embryon",
    manufacturer: "Bally",
    year: 1981,
    pinside: "https://pinside.com/pinball/machine/embryon",
    playfieldImage: "",
    backglass: "https://img.opdb.org/94c03c47-e869-4ee5-80fa-89a964445dc2-small.jpg",
    easterEgg: "The captive ball spots EMBRYON letters that set up multiball.",
    ballOne: {
      skillShot: "Plunge up top toward the saucer.",
      multiball: "Slam the captive ball to spot target lights, then hit it to spot EMBRYON letters. Lock at the top right saucer, then hit the drop in front of the captive ball and the captive ball to start multiball.",
      modes: "No modes; go up top, through the left spinner and to the top right saucer.",
      multipliers: "Shooting the left spinner completes the L and R top lanes to raise Bonus X."
    },
    strategy: "Easiest path: up top, then set up multiball.\n1. Go up top through the left spinner to the top right saucer.\n2. When the ball leaves the saucer, shoot through the gate to the upper left.\n3. Work the captive ball and drops toward multiball.\n\nMultiballs: lock at the top right saucer, then drop target and captive ball to start.\nAdd-a-ball: none documented.\nOutlane: light both A and B inlanes to enable the right outlane flipper.\nModel differences: none.\nCompetition Install: Not applicable (1981 Bally)."
  },
  {
    id: "firepower",
    name: "Firepower",
    manufacturer: "Williams",
    year: 1980,
    pinside: "https://pinside.com/pinball/machine/firepower",
    playfieldImage: "",
    backglass: "https://img.opdb.org/01d68b36-8d23-4d63-9a36-9531c0f16243-small.jpg",
    easterEgg: "A tilt resets lock and multiplier progress.",
    ballOne: {
      skillShot: "Plunge any unlit lane for 1,000 and a bonus advance.",
      multiball: "Complete the 1-6 stand-ups twice to light all three lock saucers. Lock all three balls to start multiball.",
      modes: "No modes; light the spinner, then rip it.",
      multipliers: "Completing the F-I-R-E top lanes raises Bonus X, up to 5X."
    },
    strategy: "Easiest path: light the spinner, then rip it.\n1. Shoot the 6 center stand-ups (1-6) until the left spinner is lit.\n2. Go up top through the spinner from the right flipper.\n3. Complete 1-6 again to light all locks, then lock 3 balls for multiball.\n\nMultiballs: play as in single-ball play, completing FIRE lanes and POWER targets and ripping the spinner.\nAdd-a-ball: none documented.\nKickback: in competition mode, all six targets are needed to relight it.\nModel differences: some copies have drop targets instead of stand-ups; the rules are the same.\nCompetition Install: Not applicable (1980 Williams)."
  },
  {
    id: "fish-tales",
    name: "Fish Tales",
    manufacturer: "Williams",
    year: 1992,
    pinside: "https://pinside.com/pinball/machine/fish-tales",
    playfieldImage: "",
    backglass: "https://img.opdb.org/a7c8a8a1-2f47-4be7-9457-08ecc1c2b734-small.jpg",
    easterEgg: "After 3 jackpots, the captive ball lights for unlimited 100M super jackpots for the rest of multiball.",
    ballOne: {
      skillShot: "Plunge for a lit top lane.",
      multiball: "Shoot the Caster's Club VUK on the right to lock balls. Lock 3 to start multiball.",
      modes: "Make 6 shots to the lit center ramp to start Monster Fish, then collect at the upper saucer via the left orbit.",
      multipliers: "Completing the L-I-E top lanes raises Bonus X, up to 7X."
    },
    strategy: "Easiest mode: Monster Fish.\n1. Shoot the lit center ramp 6 times to start Monster Fish.\n2. It starts at 20M and drops to 5M over 15 seconds.\n3. Shoot the left orbit to the upper saucer to collect it.\n\nMultiballs: lock a ball during multiball, then shoot the spinner to the Fish Finder saucer for a jackpot. Locking a second ball lights double jackpot.\nAdd-a-ball: none documented.\nModel differences: none.\nCompetition Install: Not applicable (1992 Williams)."
  },
  {
    id: "flintstones",
    name: "The Flintstones",
    manufacturer: "Williams",
    year: 1994,
    pinside: "https://pinside.com/pinball/machine/flintstones",
    playfieldImage: "",
    backglass: "https://img.opdb.org/6baf3f9c-34d8-4f0f-9dff-3b30aebe459a-small.jpg",
    easterEgg: "Starting Dino Frenzy before finishing CONCRETE makes the multiball 4 balls.",
    ballOne: {
      skillShot: "Plunge to the flashing DIG lane; the flippers move it (5M and a CONCRETE letter).",
      multiball: "Spell CONCRETE, then start multiball at the upper loop or right orbit. Each BED or ROCK drop bank gives 2 letters.",
      modes: "Collect 1-2-3 from the lit ramps to start the flashing mode. Pops change which mode is lit.",
      multipliers: "Completing the DIG lanes adds +2 Bonus X, up to 10X."
    },
    strategy: "Easiest mode: Dino Frenzy, stacked with multiball.\n1. Collect CONCRETE letters, but don't finish CONCRETE yet.\n2. Make 1-2-3 on the lit ramps and pick Dino Frenzy, a 2-ball frenzy.\n3. Then finish CONCRETE and start multiball for a 4-ball multiball.\n4. Hit the 3 Dino targets, which score the Dino value (starts at 10M).\n\nOther modes: Fred's Choice (upper loop, right orbit, center lane). Avoid Eat at Joe's hurry-ups.\nMultiballs: jackpot at the center lane; super jackpot at the upper-flipper dead-end lane. Three strikes in a row start Bowl-a-Rama, a 2-ball multiball.\nAdd-a-ball: none; restart multiball at the upper loop or right orbit within 20 seconds if no jackpot.\nModel differences: none.\nCompetition Install: Not applicable (1994 Williams)."
  },
  {
    id: "big-hurt",
    name: "Frank Thomas' Big Hurt",
    manufacturer: "Gottlieb",
    year: 1995,
    pinside: "https://pinside.com/pinball/machine/big-hurt",
    playfieldImage: "",
    backglass: "https://img.opdb.org/63c11ed9-b6ac-4bac-b219-825a00acb9d5-small.jpg",
    easterEgg: "Trading in exactly 16 trading cards doubles your entire score.",
    ballOne: {
      skillShot: "Plunge up the middle of the center ramp toward the glove.",
      multiball: "Regular multiball can be chosen at Players Choice (right gap) when lit, or come as a bullpen award. The 7th Inning Stretch is a 4-ball multiball.",
      modes: "Rounds (modes) start at the right hole when lit.",
      multipliers: "Super jackpot is 100M per completed inning, up to 900M."
    },
    strategy: "Easiest path: raise the jackpot, play innings, then multiball.\n1. Shoot the flashing right orbit in single-ball play to raise the regular jackpot by 10M.\n2. Shoot the left gap to complete innings and raise the super jackpot.\n3. At Players Choice, always pick the right-side award to keep advancing toward more multiballs.\n4. Start regular multiball: home run for jackpot, orbit, home run for double, orbit, home run for super.\n\nCards: trade 10-12 cards the first time; later, aim for exactly 16 to double your score.\nAdd-a-ball: in regular multiball, the 3rd and 4th balls are plunged in after the first two home runs.\nModel differences: none.\nCompetition Install: Not applicable (1995 Gottlieb)."
  },
  {
    id: "fun-land",
    name: "Fun Land",
    manufacturer: "Gottlieb",
    year: 1968,
    pinside: "https://pinside.com/pinball/machine/fun-land",
    playfieldImage: "",
    backglass: "https://img.opdb.org/8adec91b-45f8-4b2a-b370-44e0f37f2f9c-small.jpg",
    easterEgg: "A tilt ends the whole game on Fun Land.",
    ballOne: {
      skillShot: "Plunge up top toward the spinners.",
      multiball: "None—single-ball game.",
      modes: "No modes; shoot the spinners.",
      multipliers: "None."
    },
    strategy: "Easiest path: shoot the spinners and hope for 500.\n1. Shoot either spinner.\n2. The spinner scores 5, 50 or 500 depending on where it stops, not per spin.\n3. Keep shooting spinners; one stop on 500 beats a lot of other scoring.\n\nValues: bumpers and slings score 1 or 10, and lanes and targets score 50.\nLuck: results depend heavily on spinner stops.\nMultiballs: none.\nAdd-a-ball: none (no multiball).\nModel differences: none.\nCompetition Install: Not applicable (1968 Gottlieb EM)."
  },
  {
    id: "funhouse",
    name: "Funhouse",
    manufacturer: "Williams",
    year: 1990,
    pinside: "https://pinside.com/pinball/machine/funhouse",
    playfieldImage: "",
    backglass: "https://img.opdb.org/6ff7016e-5d1c-4615-b9c8-2aa6d7979b0d-small.jpg",
    easterEgg: "Collecting all 6 Mirror awards qualifies the Mirror scoop for Super Frenzy.",
    ballOne: {
      skillShot: "Soft plunge to the right flipper to raise the bumper value, then shoot the Mirror scoop. Or plunge behind Rudy's head into the hidden saucer for 250K.",
      multiball: "Advance the clock to 11:30 to qualify the lock. Lock 2 balls in the Hidden Hallway (center lane left of Rudy), then shoot Rudy's mouth to start multiball.",
      modes: "Shoot the lit Mirror scoop for awards such as quick multiball.",
      multipliers: "No playfield multiplier; Frenzy scoring is added to end-of-ball bonus."
    },
    strategy: "Easiest path: two multiballs, stacked with frenzy.\n1. Advance the clock to 11:30 with pops, targets and major shots.\n2. Lock 2 balls in the Hidden Hallway, then shoot Rudy's mouth for multiball.\n3. During multiball, shoot the trap door from the upper left flipper (2M, +1M each, max 10M). The left ramp reopens it.\n4. Play Mirror features and collect all 6 awards for Super Frenzy.\n\nMultiballs: quick multiball is 2 balls, with each Rudy mouth shot worth 1M.\nAdd-a-ball: none; restart a 2-ball multiball at the Hidden Hallway within 12 seconds if no trap door was made.\nModel differences: none.\nCompetition Install: Not applicable (1990 Williams)."
  },
  {
    id: "ghostbusters-pro",
    name: "Ghostbusters (Pro)",
    manufacturer: "Stern",
    year: 2016,
    pinside: "https://pinside.com/pinball/machine/ghostbusters",
    playfieldImage: "",
    backglass: "https://img.opdb.org/745a5bd8-48ce-4693-9674-aff84a63478b-small.jpg",
    easterEgg: "Making the skill shot awards 10% of your total score.",
    ballOne: {
      skillShot: "Select the right loop skill shot and the K in PKE for playfield X, then shoot the right loop before any other major shot.",
      multiball: "Collect 10/30/50 ghosts or hit the left captive ball stack to light the lock at the left ramp. Lock 3 to start Storage Facility MB.",
      modes: "Follow the Apartment ladder of scenes; finishing a scene with the right loop starts the next one.",
      multipliers: "Shoot the left captive balls when lit for playfield multipliers, then hit the stand-ups beside the left ramp (2X and 3X, stacking to 6X)."
    },
    strategy: "Easiest mode: Okay Who Brought the Dog.\n1. Shoot the left ramp, left loop and right loop to finish it.\n2. The right loop at the end starts the next scene.\n3. Spook Central: left ramp to lock the hurry-up, then 4 lit shots.\n4. Work through Gozer and Stay Puft.\n\nMultiballs: Storage Facility MB jackpots at lit ghost shots. When all ghosts are collected, the left ramp scores super jackpot, up to 3 times.\nAdd-a-ball: none documented.\nModel differences: Pro lacks the Premium/LE Slimer and subway toys.\nCompetition Install: Stern; use competition settings."
  },
  {
    id: "golden-arrow",
    name: "Golden Arrow",
    manufacturer: "Gottlieb",
    year: 1977,
    pinside: "https://pinside.com/pinball/machine/golden-arrow",
    playfieldImage: "",
    backglass: "https://img.opdb.org/168dbd72-2935-4857-a0a4-5f2f02d87fa6-small.jpg",
    easterEgg: "A number scores 10K when both the number and the arrow on it are lit.",
    ballOne: {
      skillShot: "Plunge up top toward the lanes.",
      multiball: "None—single-ball game.",
      modes: "No modes; shoot lit numbers.",
      multipliers: "None."
    },
    strategy: "Easiest path: lit numbers, ideally with the arrow.\n1. Shoot lit numbers and lanes. Lit numbers score 5000 the first time, then 500.\n2. If the lit arrow sits on a lit number you can reach, shoot it for 10K.\n3. Once all numbers are collected, go up top for bumpers and the 5K green stand-ups.\n\nRisk: drains everywhere, so watch rebounds and nudge.\nMultiballs: none.\nAdd-a-ball: none (no multiball).\nModel differences: none.\nCompetition Install: Not applicable (1977 Gottlieb EM)."
  },
  {
    id: "guardians-pro",
    name: "Guardians of the Galaxy (Pro)",
    manufacturer: "Stern",
    year: 2017,
    pinside: "https://pinside.com/pinball/machine/stern-guardians-of-the-galaxy",
    playfieldImage: "",
    backglass: "https://img.opdb.org/444f71ee-62ff-4fdd-8f6f-801ec8bb0d30-small.jpg",
    easterEgg: "Half of the points from a finished mode go to bonus and carry over.",
    ballOne: {
      skillShot: "Plunge for the lit lane, then shoot yellow mode shots.",
      multiball: "Groot MB: hit Groot to open his mouth, lock at the same shot, and lock 3. Orb MB: hit the drop target, then the stand-up behind it, 3 times.",
      modes: "Start the selected mode at the right scoop. Modes are represented by colors.",
      multipliers: "Completing the 5 orange rollovers flashes the green X lights for double value shots."
    },
    strategy: "Easiest mode: Sibling Rivalry.\n1. Choose Sibling Rivalry before the plunge, or start it at the right scoop.\n2. Shoot 10 ramps to complete it.\n3. Then shoot the right ramp to collect all the mode points again.\n4. Start the next mode at the scoop. Quill's Quest is a 2-ball mode, and Knowhere needs 8 ramps or orbits.\n\nMultiballs: completed mode shots during Groot MB score 5X. Completing 4 modes lights Cherry Bomb MB at the right scoop.\nAdd-a-ball: during Groot MB or Orb MB, the mystery award at the scoop can give an add-a-ball.\nModel differences: Pro lacks the Groot toy found on Premium/LE.\nCompetition Install: Stern; use competition settings."
  },
  {
    id: "guns-n-roses-de",
    name: "Guns 'N Roses (Data East)",
    manufacturer: "Data East",
    year: 1994,
    pinside: "https://pinside.com/pinball/machine/guns-n-roses",
    playfieldImage: "",
    backglass: "https://img.opdb.org/6fc9a843-4965-462d-a4e6-8f1c86c9e8dd-small.jpg",
    easterEgg: "If you haven't played multiball by ball 3, it is lit for you at the start of ball 3.",
    ballOne: {
      skillShot: "Choose Super Pops (2M per hit for the ball) if the pops are sensitive, or Add Member to progress toward multiball.",
      multiball: "Add all 6 band members by shooting the right saucer to start 6-ball multiball.",
      modes: "Shoot the Guitar saucer to start the lit mode. Pops change the mode; the gun trigger locks it in.",
      multipliers: "The Double insert in front of the upper flipper doubles some modes at the inner loop."
    },
    strategy: "Easiest mode: Lite Coma.\n1. Shoot the Guitar saucer to start the lit mode. Catch the ball on the upper flipper.\n2. Lite Coma lights the right saucer to start Coma MB, a 2-ball multiball.\n3. Shoot the right saucer within about 20 seconds for 10M plus pop value, and get an add-a-ball.\n4. If Double is lit, shoot the inner loop.\n\nMultiballs: in 6-ball MB, shoot both ramps, then the right saucer for 100M and an add-a-ball. Repeat, then the super jackpot lights at the inner loop (250M). Axl MB and Dizzy MB are mode multiballs.\nAdd-a-ball: right saucer after both ramps in main MB; Coma MB awards one on its jackpot.\nModel differences: this is the 1994 Data East game, not the JJP Guns N' Roses.\nCompetition Install: Not applicable (1994 Data East)."
  },
  {
    id: "hook",
    name: "Hook",
    manufacturer: "Data East",
    year: 1992,
    pinside: "https://pinside.com/pinball/machine/hook",
    playfieldImage: "",
    backglass: "https://img.opdb.org/845144ce-47a2-458f-85c3-72007c36bfaa-small.jpg",
    easterEgg: "Locking a ball ejects a new ball to the shooter lane for a skill shot; missing it starts a 2-ball multiball.",
    ballOne: {
      skillShot: "Plunge precisely into the indicated numbered hole (1M times ball number). It also spots a stand-up toward the lock.",
      multiball: "Hit the 9 stand-ups to light the lock. Lock at the lane right of the left ramp, then make skill shots to add balls.",
      modes: "Shoot the skull to qualify a mode, then start it at the scoop on the middle right. Bumpers rotate the mode.",
      multipliers: "The Max X mode raises Bonus X to 10X."
    },
    strategy: "Easiest path: left ramp on Data East code, or modes on Chad Code.\n1. On Data East 4.08 code, spam the left ramp. Combos raise its value from 250K.\n2. On Chad Code 5.01, play modes from the scoop, plus Shoot Clocks (3 right ramps) and Home Run (3 right orbits).\n3. Qualify and start multiball.\n\nMultiballs: jackpots alternate between ramps, starting with the left. Base jackpot is 5M on DE code and 10M on Chad Code.\nAdd-a-ball: lock a ball during multiball, then hit either ramp within 12 seconds to add the 3rd ball. If you drain before a jackpot, restart at the lock within 12 seconds.\nModel differences: rules differ between the official and fan firmware.\nCompetition Install: Not applicable (1992 Data East)."
  },
  {
    id: "iron-man-vault",
    name: "Iron Man (Vault Edition)",
    manufacturer: "Stern",
    year: 2014,
    pinside: "https://pinside.com/pinball/machine/iron-man-ve",
    playfieldImage: "",
    backglass: "https://img.opdb.org/2c2f3f12-bc87-41b4-821a-81a8d68ca835-small.jpg",
    easterEgg: "The Vault Edition reuses the 2010 Iron Man rules with new art.",
    ballOne: {
      skillShot: "Plunge for the lit lane.",
      multiball: "Shoot the Whiplash shot (left of the right ramp) 5 times to start Whiplash MB. Repeated War Machine shots start War Machine MB.",
      modes: "5 ramp shots start the Bogey mode. Raise Monger with spinner shots, then shoot Monger.",
      multipliers: "No main multiplier noted."
    },
    strategy: "Easiest path: Whiplash MB, stacked.\n1. Shoot the Whiplash shot 5 times, which may be easier from the left flipper.\n2. Start Whiplash MB.\n3. Stack it with War Machine MB or the Bogey ramp mode.\n\nOther: Do or Die is a 50M hurry-up; shoot the middle spinner, then again.\nOrbit: bump the right side as the ball comes around the left orbit to keep it off the right sling.\nMultiballs: Whiplash MB and War Machine MB.\nAdd-a-ball: none documented.\nModel differences: Vault Edition plays like the 2010 Iron Man.\nCompetition Install: Stern; use competition settings."
  },
  {
    id: "jacks-to-open",
    name: "Jacks to Open",
    manufacturer: "Gottlieb",
    year: 1984,
    pinside: "https://pinside.com/pinball/machine/jacks-to-open",
    playfieldImage: "",
    backglass: "https://img.opdb.org/491d851a-c2cb-4326-967c-6ef4f70e047a-small.jpg",
    easterEgg: "Jacks to Open is a solid-state remake of Jacks Open, with scores ten times higher.",
    ballOne: {
      skillShot: "Plunge for an outer top lane to light a star bumper for 10K.",
      multiball: "None—single-ball game.",
      modes: "No modes; finish poker hands on the drop targets.",
      multipliers: "A royal flush earns double bonus."
    },
    strategy: "Easiest path: finish poker hands quickly.\n1. Shoot drop targets to finish two Jacks, then three Queens.\n2. Then make a full house of three Queens and two Kings.\n3. Then make the royal flush of all five hearts.\n4. Repeat, finishing each hand in as few shots as possible.\n\nBonus: 10K per card earned.\nMultiballs: none.\nAdd-a-ball: none (no multiball).\nModel differences: none.\nCompetition Install: Not applicable (1984 Gottlieb)."
  },
  {
    id: "johnny-mnemonic",
    name: "Johnny Mnemonic",
    manufacturer: "Williams",
    year: 1995,
    pinside: "https://pinside.com/pinball/machine/johnny-mnemonic",
    playfieldImage: "",
    backglass: "https://img.opdb.org/a61135d5-45c0-46ba-9be0-1a4ad2832429-small.jpg",
    easterEgg: "Spinner millions awards 10M per spin in end-of-ball bonus, so don't tilt.",
    ballOne: {
      skillShot: "Hit the lit top lane (25M times skill shots made).",
      multiball: "Cyberspace MB: shoot the spinner or right orbit for the first lock, then relight the lock at Crazy Bob's.",
      modes: "The center VUK starts modes. The saucer (Crazy Bob's) relights the mode shot.",
      multipliers: "Riot and NAS Cure modes help raise Bonus X through lanes."
    },
    strategy: "Easiest mode: Riot (Access Code 2).\n1. Shoot the center VUK to start the mode and pick Riot.\n2. Riot is a bumper mode: spinners and the right orbit feed the bumpers, at 5M each.\n3. Make 4 shots to complete it. Lanes completed during it raise Bonus X.\n4. Completing a mode lights Crazy Bob's for 100M times items obtained.\n\nModes: NAS Cure (4 VUK shots) is the second-best mode.\nMultiballs: quick MB lights both ramps for 50M.\nAdd-a-ball: none documented.\nModel differences: none.\nCompetition Install: Not applicable (1995 Williams)."
  },
  {
    id: "jokerz",
    name: "Jokerz!",
    manufacturer: "Williams",
    year: 1988,
    pinside: "https://pinside.com/pinball/machine/jokerz",
    playfieldImage: "",
    backglass: "https://img.opdb.org/b49e7873-cd3a-42b6-b4f2-99eb6e63e136-small.jpg",
    easterEgg: "Hitting both ramps within 20 seconds on the last ball doubles your score, but it's high risk.",
    ballOne: {
      skillShot: "Plunge into a lit upper lane (100K, +100K next time).",
      multiball: "Hit the center ramp target to raise the ramp, then shoot it to lock. 2 locks start multiball.",
      modes: "No modes; drop banks and multiball.",
      multipliers: "Spelling B-E-T in the lower lanes raises Bonus X by 1X, up to 7X."
    },
    strategy: "Easiest path: drop banks and the one-way gate, then multiball.\n1. Shoot the one-way gate between the upper left drops and the bumpers to spot royal flush cards (10K).\n2. Complete drop banks. Completing all three starts a 12-15 second hurry-up.\n3. Raise the center ramp and lock 2 balls for multiball.\n\nMultiballs: 4 ramps during multiball score a jackpot. There is no ball save at the start.\nAdd-a-ball: none; the one-way gate during multiball starts 20 seconds of 2X playfield, which doesn't double jackpots.\nModel differences: none.\nCompetition Install: Not applicable (1988 Williams)."
  },
  {
    id: "jungle-queen",
    name: "Jungle Queen",
    manufacturer: "Gottlieb",
    year: 1977,
    pinside: "https://pinside.com/pinball/machine/jungle-queen",
    playfieldImage: "",
    backglass: "https://img.opdb.org/bf88fcf1-56a4-427b-be2e-ee208a353721-small.jpg",
    easterEgg: "Bonus is automatically doubled on the last ball.",
    ballOne: {
      skillShot: "Plunge for the B lane. A and C can also be scored at the inlanes.",
      multiball: "None—single-ball game.",
      modes: "No modes; finish drop banks, then lit lanes or saucers.",
      multipliers: "Completing A-B-C doubles bonus."
    },
    strategy: "Easiest path: drop banks, then lit 5K lanes and saucers.\n1. Complete all 5 drop targets on each side to build bonus and light that side's upper lane for 5K.\n2. Then shoot the saucer just above the lit lane for 5K. A miss may still roll down the lit lane.\n3. Complete A-B-C to double bonus.\n\nFlippers: use the small upper flippers for control, but shoot mainly from the lower flippers.\nMultiballs: none.\nAdd-a-ball: none (no multiball).\nModel differences: none.\nCompetition Install: Not applicable (1977 Gottlieb EM)."
  },
  {
    id: "knockout",
    name: "Knockout",
    manufacturer: "Bally",
    year: 1974,
    pinside: "https://pinside.com/pinball/machine/knockout",
    playfieldImage: "",
    backglass: "https://img.opdb.org/c9f80f84-902f-49e6-a8fc-ff04112669ab-small.jpg",
    easterEgg: "The center saucer scores 30, then 300, then 3000 per shot for the rest of the ball.",
    ballOne: {
      skillShot: "Plunge up top through a spinner.",
      multiball: "None—single-ball game.",
      modes: "No modes; go up top through either spinner.",
      multipliers: "Double bonus is one of the center awards, cycling on switch hits."
    },
    strategy: "Easiest path: up top through the spinners.\n1. Shoot up top through either spinner.\n2. Keep going up top until double bonus lights.\n3. Ignore the two bottom stand-ups and don't shoot the center saucer directly; it's risky.\n\nFeeds: learn how the spinner returns and the saucer kickout behave, and dead bounce or catch as needed.\nMultiballs: none.\nAdd-a-ball: none (no multiball).\nModel differences: none.\nCompetition Install: Not applicable (1974 Bally EM)."
  },
  {
    id: "lethal-weapon-3",
    name: "Lethal Weapon 3",
    manufacturer: "Data East",
    year: 1992,
    pinside: "https://pinside.com/pinball/machine/lethal-weapon-3",
    playfieldImage: "",
    backglass: "https://img.opdb.org/a013c048-7dc5-4367-a469-e61141c36a2b-small.jpg",
    easterEgg: "The plunger is a gun: pull its trigger to shoot at targets on the display.",
    ballOne: {
      skillShot: "Pull the gun trigger when the moving target is in the sights on the display.",
      multiball: "Shoot either drop bank to light the red, yellow and blue lights, then shoot the VUK (upper center lane) to start multiball.",
      modes: "Hit a lit saucer to start a stunt video; pull the trigger on cue.",
      multipliers: "Shooting the left orbit subway lights a rollover; completing all three rollovers raises Bonus X."
    },
    strategy: "Easiest path: drop banks, then multiball.\n1. Shoot either drop bank to light the multiball lights.\n2. Shoot the VUK to start multiball.\n3. Collect the jackpot at the left ramp. Two balls on the ramp close together score double jackpot.\n\nMultiballs: the second multiball starts from the other drop bank. The lit saucer lights double jackpot; the subway can give quadruple. Any saucer relights the jackpot.\nAdd-a-ball: none documented.\nModes: cut the correct wire in Red/Blue Wire for Unlimited Millions.\nModel differences: none.\nCompetition Install: Not applicable (1992 Data East)."
  },
  {
    id: "lucky-ace",
    name: "Lucky Ace",
    manufacturer: "Williams",
    year: 1974,
    pinside: "https://pinside.com/pinball/machine/lucky-ace",
    playfieldImage: "",
    backglass: "https://img.opdb.org/bb5aa542-cb05-43b6-aef3-7c4e59c52d24-small.jpg",
    easterEgg: "This was an add-a-ball version, where the right return lane could add balls to play.",
    ballOne: {
      skillShot: "Plunge up top.",
      multiball: "None—single-ball game.",
      modes: "No modes; card stand-ups and the center rollover disks.",
      multipliers: "Completing the 1-9 center disks once lights double bonus, twice lights triple bonus."
    },
    strategy: "Easiest path: card stand-ups and the center disks.\n1. From the right flippers (top and bottom), shoot the A-K-Q-J-10 stand-ups.\n2. Shooting crosswise at the cards from the upper flipper rolls the 1-9 center disks.\n3. Complete 1-9 for double, then triple bonus.\n4. From the left flippers, shoot the lane next to the upper flipper.\n\nBonus: base bonus maxes at 10,000.\nMultiballs: none.\nAdd-a-ball: none (tournament settings disable extra balls).\nModel differences: none.\nCompetition Install: Not applicable (1974 Williams EM)."
  },
  {
    id: "mad-world",
    name: "Mad World",
    manufacturer: "Bally",
    year: 1964,
    pinside: "https://pinside.com/pinball/machine/mad-world",
    playfieldImage: "",
    backglass: "https://img.opdb.org/587e11c1-9216-475d-ad16-9a0c6ddb7472-small.jpg",
    easterEgg: "Mad World (1964) has one of the earliest optional multiballs, using a Free Ball Alley.",
    ballOne: {
      skillShot: "Plunge up top toward the A-B-C-D rollovers.",
      multiball: "A lit designated rollover opens the Free Ball Gate, and the ball locks in the right-side alley. A new ball is served. Hit 2 of the 3 yellow inserts to advance the locked ball; at the end it goes to the shooter lane, and you can plunge it for 2-ball play.",
      modes: "No modes.",
      multipliers: "None."
    },
    strategy: "Easiest path: bumpers and the free ball alley.\n1. Go up top and roll lit lanes to open the Free Ball Gate.\n2. Send the ball into the alley to lock it.\n3. Hit 2 of the 3 yellow inserts (two mushroom bumpers and a rollover) to advance the locked ball each step.\n4. When it is freed to the shooter lane, plunge it while the other ball is in play for 2-ball play, or save it.\n\nScoring: the score maxes at 1,999, and freeing the alley ball scores 100.\nMultiballs: optional 2-ball play.\nAdd-a-ball: none.\nModel differences: none.\nCompetition Install: Not applicable (1964 Bally EM). A tilt ends that player's game."
  },
  {
    id: "mars-trek",
    name: "Mars Trek",
    manufacturer: "Sonic",
    year: 1977,
    pinside: "https://pinside.com/pinball/machine/mars-trek",
    playfieldImage: "",
    backglass: "https://img.opdb.org/d937c9e3-0f91-4d95-b7b6-5b28a0d1e52b-small.jpg",
    easterEgg: "Collecting bonus at the saucer doesn't award a doubler you've earned, so it can be better not to collect.",
    ballOne: {
      skillShot: "Try for the top saucer for a bonus advance.",
      multiball: "None—single-ball game.",
      modes: "No modes; go up top for bonus, then collect at the right saucer.",
      multipliers: "The center target activates double bonus for the letter it lights."
    },
    strategy: "Easiest path: up top for bonus, then collect.\n1. Go up top to maximize bonus.\n2. Collect bonus in the saucer on the right, then repeat.\n3. Hit the center target for double bonus only if you need the letter it lights.\n\nFlippers: mostly ignore the upper right flipper unless you need a save.\nMultiballs: none.\nAdd-a-ball: none (no multiball).\nModel differences: none.\nCompetition Install: Not applicable (1977 Sonic)."
  },
  {
    id: "metallica-pro",
    name: "Metallica (Pro)",
    manufacturer: "Stern",
    year: 2013,
    pinside: "https://pinside.com/pinball/machine/metallica",
    playfieldImage: "",
    backglass: "https://img.opdb.org/73b05a42-9dbe-460d-a710-7a01085b4911-small.jpg",
    easterEgg: "Collecting 7 super jackpots lights super jackpots at every orbit, ramp and Sparky for all later Electric Chair multiballs.",
    ballOne: {
      skillShot: "Plunge to the flashing top lane. For the super skill shot, hold the left flipper and shoot a major shot.",
      multiball: "Electric Chair MB: shoot Sparky up the center until the 3 arrows flash, then start MB. Grave Marker MB: knock down 3 drops, then shoot the end-of-lane target.",
      modes: "Collect 12 each of Electric Chairs, Grave Markers, Snakes and Coffins, then shoot the scoop to start a Crank It Up mode.",
      multipliers: "During any multiball, hit all 4 Pick targets to light the Snake for 2X playfield. Completing FUEL lights 2X at the dead-end lane."
    },
    strategy: "Easiest path: Electric Chair MB, with add-a-ball.\n1. Shoot Sparky up the center until multiball is lit (about 10 shots), then start it.\n2. Hit the 4 Pick targets to qualify the Snake.\n3. Shoot the Snake for an add-a-ball, 2X playfield for 20 seconds and a ball save.\n4. Jackpots are both orbits and Sparky. Fill the power meter, then shoot Sparky for super jackpot.\n\nAfter MB: play Grave Marker MB, Snake MB or Casket MB, or qualify Crank It Up. Fade To Black and For Whom The Bell Tolls are strong modes.\nMultiballs: Snake MB, Casket MB and Grave Marker MB can stack.\nAdd-a-ball: Pick targets, then the Snake, in any multiball.\nModel differences: Pro has a captive ball at the Coffin; Premium/LE use the hammer.\nCompetition Install: Stern; use competition settings."
  },
  {
    id: "monopoly",
    name: "Monopoly",
    manufacturer: "Stern",
    year: 2001,
    pinside: "https://pinside.com/pinball/machine/monopoly",
    playfieldImage: "",
    backglass: "https://img.opdb.org/6ec7642d-e068-4289-8dba-df1808e84847-small.jpg",
    easterEgg: "Every player starts the game with 1,500 points, Monopoly's starting money.",
    ballOne: {
      skillShot: "Short plunge to the water works saucer or the top right saucer.",
      multiball: "Monopoly MB: lock 2 balls via the center ramp, then shoot the right ramp to start.",
      modes: "Most modes aren't worth chasing; keep working multiball and board movement.",
      multipliers: "No main playfield multiplier."
    },
    strategy: "Easiest path: move around the board and play Monopoly MB.\n1. Shoot the right ramp to light the Dice Lane, then roll the dice to move on the board.\n2. Ramps also advance the board. The Railroad ramp (left) is repeatable.\n3. Lock 2 balls at the center ramp, then shoot the right ramp for Monopoly MB.\n\nMultiballs: in Monopoly MB, the side ramp is a 1M jackpot and Electric Company is 2M. The Railroad ramp relights jackpots. Railroad MB needs 5 lit left ramps. Cash Grab opens the center ramp for 15 seconds.\nAdd-a-ball: none documented.\nWizard: collect all properties, then shoot the Dice Lane for Land Grab.\nModel differences: none.\nCompetition Install: Not applicable (2001 Stern Whitestar)."
  },
  {
    id: "mustang-pro",
    name: "Mustang (Pro)",
    manufacturer: "Stern",
    year: 2014,
    pinside: "https://pinside.com/pinball/machine/mustang-2014",
    playfieldImage: "",
    backglass: "https://img.opdb.org/435b9dc9-a504-4555-b3d8-b032c9070bb0-small.jpg",
    easterEgg: "Each gear multiball can be played only once per game, so later ones must be qualified at a different gear.",
    ballOne: {
      skillShot: "Hold the left flipper on the plunge. The GEARS drops rotate a light; hit A when lit for 2 gear advances.",
      multiball: "Shoot the GEARS drop bank to advance gears. Gears 3-6 qualify multiball at the scoop.",
      modes: "Modes are chosen before the plunge; they are generally less valuable than multiball.",
      multipliers: "Hit the 3 purple N2O stand-ups, then the end of the left dead-end lane, for 2X playfield for 20 seconds."
    },
    strategy: "Easiest path: Gears MB, with N2O doubled.\n1. Shoot the GEARS drops to reach gear 3 or higher.\n2. Hit the N2O targets to light 2X playfield.\n3. Shoot the scoop to start Gears MB, then collect N2O for 2X.\n4. Complete the RPM targets, then hit that bank on a timer for 2M per target, doubled during N2O.\n\nMultiballs: super jackpot is the sum of gears up to your current gear, collected as a hurry-up at the captive ball. Burnout MB: hit the captive ball 4 times, then the scoop.\nAdd-a-ball: none documented.\nModel differences: Pro lacks Premium/LE toys.\nCompetition Install: Stern; use competition settings."
  },
  {
    id: "mystic",
    name: "Mystic",
    manufacturer: "Bally",
    year: 1980,
    pinside: "https://pinside.com/pinball/machine/mystic",
    playfieldImage: "",
    backglass: "https://img.opdb.org/804cf729-caa5-489e-91ba-023b729fdb6f-small.jpg",
    easterEgg: "Tic-tac-toe lines award 9,000 bonus and are held for the whole game.",
    ballOne: {
      skillShot: "Plunge to the top saucer, which lights the spinner and spots a star.",
      multiball: "None—single-ball game.",
      modes: "No modes; drop targets and the captive ball.",
      multipliers: "The captive ball raises Bonus X (2X, 3X, 4X) once base bonus is significant."
    },
    strategy: "Easiest path: drops for bonus, then captive ball for Bonus X.\n1. Get a ball in the saucer to light the spinners.\n2. Shoot the 3 drop banks to fill the tic-tac-toe board and build bonus. Focus on the side banks.\n3. Rip the spinners when lit.\n4. Backhand the captive ball from the right flipper for Bonus X once bonus is big.\n\nStars: collect all 4 lit stars for 10K.\nMultiballs: none.\nAdd-a-ball: none (no multiball).\nModel differences: none.\nCompetition Install: Not applicable (1980 Bally)."
  },
  {
    id: "panthera",
    name: "Panthera",
    manufacturer: "Gottlieb",
    year: 1980,
    pinside: "https://pinside.com/pinball/machine/panthera",
    playfieldImage: "",
    backglass: "https://img.opdb.org/38628306-ff8a-4dee-9b61-868660bcd9e3-4c3e6977-small.jpg",
    easterEgg: "Lit drop targets score 5K; unlit ones score only 500.",
    ballOne: {
      skillShot: "Plunge up top toward the colored lanes.",
      multiball: "None—single-ball game.",
      modes: "No modes; light colors, then drop targets.",
      multipliers: "Knock down all three lit drops of one color to raise Bonus X, up to 5X."
    },
    strategy: "Easiest path: light colors up top, then drop targets.\n1. Go up top via the left spinner and the right star rollover until all four colors are lit.\n2. Then shoot the lit drop targets all day to raise Bonus X.\n3. Once the left saucer is lit to collect bonus, collect it at 3X or more.\n\nBonus: base bonus goes up to 29K, and resets when collected, but the multiplier is kept.\nMultiballs: none.\nAdd-a-ball: none (no multiball).\nModel differences: none.\nCompetition Install: Not applicable (1980 Gottlieb)."
  },
  {
    id: "road-show",
    name: "Red & Ted's Road Show",
    manufacturer: "Williams",
    year: 1994,
    pinside: "https://pinside.com/pinball/machine/road-show-red-and-teds",
    playfieldImage: "",
    backglass: "https://img.opdb.org/53ed2c34-ff10-4df8-b534-159a5461384f-small.jpg",
    easterEgg: "If Bob's souvenir briefly shows \"uranium $3/chunk\", mash the flippers to start Construction Mania, worth 3M per shot.",
    ballOne: {
      skillShot: "Short plunge to the skill shot sign, or full plunge to hit Ted's head.",
      multiball: "4 shots to Ted's head light the lock at the left spinner. After 2 locks, shoot Ted to start multiball.",
      modes: "Shoot the scoop from the right flipper to start a mode.",
      multipliers: "No main playfield multiplier."
    },
    strategy: "Easiest mode: Miami.\n1. Shoot the scoop to start a mode.\n2. In Miami, shoot the spinner over and over during the 20-second mode. Stand-ups raise the value.\n3. Shoot opposite ramps to add miles toward the next city.\n\nMultiballs: jackpots alternate Ted, then Red. After Ted, the ball kicks to the upper left flipper; hit Red early. Trap the other multiball balls on the right and shoot Ted from the left.\nAdd-a-ball: none documented.\nModel differences: none.\nCompetition Install: Not applicable (1994 Williams)."
  },
  {
    id: "rollergames",
    name: "Rollergames",
    manufacturer: "Williams",
    year: 1990,
    pinside: "https://pinside.com/pinball/machine/rollergames",
    playfieldImage: "",
    backglass: "https://img.opdb.org/547d7de7-573b-4715-924f-b07e1d33d490-small.jpg",
    easterEgg: "Sudden death mode happens at random; you can't trigger it.",
    ballOne: {
      skillShot: "Plunge up top.",
      multiball: "Complete the 3 green drops in the right center, then shoot the pit to set up the upper flipper shot to the top ramp/loop for the lock. Lock balls to start 3-ball multiball.",
      modes: "No modes to prioritize.",
      multipliers: "No main playfield multiplier."
    },
    strategy: "Easiest path: drops, then multiball.\n1. Complete the 3 green drop targets.\n2. Shoot the pit.\n3. From the upper flipper, shoot the top ramp/loop to lock.\n4. Repeat locks to start multiball, then shoot the top ramp/loop from the upper flipper for jackpots.\n\nHole: the magnet grabs the ball; then shoot the upper loop for 1.5M.\nAdd-a-ball: none documented.\nModel differences: none.\nCompetition Install: Not applicable (1990 Williams)."
  },
  {
    id: "scuba",
    name: "Scuba",
    manufacturer: "Gottlieb",
    year: 1970,
    pinside: "https://pinside.com/pinball/machine/scuba",
    playfieldImage: "",
    backglass: "https://img.opdb.org/33f1bb91-17c9-44a8-bf85-daacf172d96c-small.jpg",
    easterEgg: "Completing the five hidden stand-ups raises lane values from 50 to 300, and the values hold between balls.",
    ballOne: {
      skillShot: "Plunge up top toward the bumpers.",
      multiball: "None—single-ball game.",
      modes: "No modes; hit the five stand-ups below the top lanes.",
      multipliers: "None."
    },
    strategy: "Easiest path: up top, aiming at the hidden stand-ups.\n1. Shoot up top between the bumpers.\n2. Nudge so the ball hits the five stand-ups below the top lanes. Hit the two open targets on their edges so the ball zigzags.\n3. Once lanes are worth 300, keep going up top to collect them.\n\nTiming: finish the stand-ups as early in the game as possible.\nMultiballs: none.\nAdd-a-ball: none (no multiball).\nModel differences: none.\nCompetition Install: Not applicable (1970 Gottlieb EM)."
  },
  {
    id: "shrek",
    name: "Shrek",
    manufacturer: "Stern",
    year: 2008,
    pinside: "https://pinside.com/pinball/machine/shrek",
    playfieldImage: "",
    backglass: "https://img.opdb.org/0cc9f9a0-9f2e-478b-864a-1ecf22878ff4-small.jpg",
    easterEgg: "Shrek reuses the Family Guy playfield layout with new art and software.",
    ballOne: {
      skillShot: "Soft plunge to hit the lowest lit Baby drop target.",
      multiball: "Baby MB: complete the Baby drop bank 3 times. Donkey MB: spell PINBALL with the scoop, play Donkey Pinball on the mini-playfield, then hit the mini-playfield shots.",
      modes: "Hit the Gingy spinner enough times to light the scoop, then shoot the scoop to start the flashing Swamp mode.",
      multipliers: "Pops advance bumper values; Un-Happy Hour doubles scoring for 20 seconds."
    },
    strategy: "Easiest mode: Dinner Theater.\n1. Spin the Gingy spinner to light SWAMP at the scoop.\n2. Shoot the scoop to start the flashing Swamp mode. Bumpers change which mode is lit.\n3. Dinner Theater: hit each of the 6 characters once within 30 seconds.\n4. Complete Swamp modes and Prince Charming modes toward the Swamp wizard mode.\n\nMultiballs: Dragon MB is a 2-ball Prince Charming mode with 6 jackpots, then a super jackpot at the Castle Guard lane.\nAdd-a-ball: in Donkey MB, lit captive balls spell PINBALL to add a ball. Add-a-ball can also come from mystery.\nModel differences: none.\nCompetition Install: Stern SAM; use competition settings."
  },
  {
    id: "space-shuttle",
    name: "Space Shuttle",
    manufacturer: "Williams",
    year: 1984,
    pinside: "https://pinside.com/pinball/machine/space-shuttle",
    playfieldImage: "",
    backglass: "https://img.opdb.org/085eaaab-c2ca-4adc-a43c-3ac8fdd2b320-small.jpg",
    easterEgg: "The shuttle ramp raises the center post for a short time.",
    ballOne: {
      skillShot: "Plunge up top.",
      multiball: "Lock balls in the side saucers, knock down the drops in front of the shuttle ramp, then shoot the shuttle ramp to start multiball.",
      modes: "No modes; spinner and drop targets.",
      multipliers: "Completing the U-S-A top lanes raises Bonus X."
    },
    strategy: "Easiest path: spinner all day, with drops along the way.\n1. From the left flipper, rip the spinner.\n2. Complete the drop bank left of the spinner as often as possible. Each completion raises the spinner value by 1K, up to 7K, and opens the outlane gate.\n3. Lock balls in the side saucers for multiball.\n\nMultiballs: the jackpot cycles, so shoot it when it is near 40K.\nAdd-a-ball: none documented.\nModel differences: none.\nCompetition Install: Not applicable (1984 Williams)."
  },
  {
    id: "spider-man",
    name: "Spider-Man",
    manufacturer: "Stern",
    year: 2007,
    pinside: "https://pinside.com/pinball/machine/spiderman",
    playfieldImage: "",
    backglass: "https://img.opdb.org/20e2a5e5-d2d2-42a2-8b92-37699e5a2842-small.jpg",
    easterEgg: "The 2016 Vault Edition changed the theme but kept the same rules and playfield.",
    ballOne: {
      skillShot: "Plunge for the lit lane.",
      multiball: "Octopus MB needs only two shots: the left drop targets, then the octopus shot on the right.",
      modes: "Complete white lights around the playfield to begin a mode.",
      multipliers: "No main playfield multiplier."
    },
    strategy: "Easiest path: Octopus MB.\n1. Hit the left drop targets.\n2. Shoot the octopus shot on the right to start Octopus MB.\n3. Complete white lights to start modes between multiballs.\n\nMultiballs: Black Suit MB uses the target right of the spinner, then the spinner starts it. If two balls are trapped on the left flipper, backhand the goblin shot on the right; it's a safe shot.\nAdd-a-ball: none documented.\nModel differences: none.\nCompetition Install: Stern; use competition settings."
  },
  {
    id: "spirit-of-76",
    name: "The Spirit of 76",
    manufacturer: "Gottlieb",
    year: 1975,
    pinside: "https://pinside.com/pinball/machine/spirit-of-76",
    playfieldImage: "",
    backglass: "https://img.opdb.org/39cada95-9f37-482f-8003-310a1c50c4ac-small.jpg",
    easterEgg: "Completing all 8 drop targets twice lights the center saucer for 4X bonus.",
    ballOne: {
      skillShot: "Make the C lane, which lights the center star rollover for bonus advances.",
      multiball: "None—single-ball game.",
      modes: "No modes; letters, then drop targets.",
      multipliers: "Completing the drops lights the center saucer for double bonus."
    },
    strategy: "Easiest path: letters, drops, then double bonus.\n1. Go up top until you have all five letters (A-E).\n2. Complete the drop targets.\n3. With both done, shoot the center saucer for double bonus when lit. The light cycles.\n4. Then go up top all day.\n\nNudging: nudge rebounds off the drops to keep the ball alive.\nMultiballs: none.\nAdd-a-ball: none (no multiball).\nModel differences: none.\nCompetition Install: Not applicable (1975 Gottlieb EM)."
  },
  {
    id: "surf-champ",
    name: "Surf Champ",
    manufacturer: "Gottlieb",
    year: 1976,
    pinside: "https://pinside.com/pinball/machine/surf-champ",
    playfieldImage: "",
    backglass: "https://img.opdb.org/20dbd289-4c53-4f41-8efb-2b7ed80e3aa2-small.jpg",
    easterEgg: "Completing the star rollovers resets the drop targets and lights the spinner.",
    ballOne: {
      skillShot: "The left orbit is fine if its feed is good; otherwise plunge for the lit top lane.",
      multiball: "None—single-ball game.",
      modes: "No modes; build the saucer value, then collect it.",
      multipliers: "No bonus multiplier."
    },
    strategy: "Easiest path: build saucer value, then saucer all day.\n1. Bias right: shoot over the 5 star rollovers toward the drop targets to raise the saucer value.\n2. Once the value is high, bias left: shoot the upper right saucer from the left flipper.\n3. From the right flipper, shoot the left lane to the top.\n\nBonus: drop targets add bonus.\nMultiballs: none.\nAdd-a-ball: none (no multiball).\nModel differences: none.\nCompetition Install: Not applicable (1976 Gottlieb EM)."
  },
  {
    id: "target-pool",
    name: "Target Pool",
    manufacturer: "Gottlieb",
    year: 1969,
    pinside: "https://pinside.com/pinball/machine/target-pool",
    playfieldImage: "",
    backglass: "https://img.opdb.org/df4da97c-5e03-44dd-94c2-4378ed073441-small.jpg",
    easterEgg: "Collecting all 15 numbers turns the 100-point inlanes into a special worth nothing.",
    ballOne: {
      skillShot: "Ball 1: plunge for the 6 lane. Ball 2: the 8 lane. Ball 3: the 7 lane.",
      multiball: "None—single-ball game.",
      modes: "No modes; collect number targets.",
      multipliers: "None."
    },
    strategy: "Easiest path: up top, collecting 14 of 15 numbers.\n1. Go up top to collect number targets.\n2. Collect 14 of the 15 numbers, leaving the 5 or 11 uncollected, since they are hardest.\n3. Don't collect all 15, or the inlanes stop scoring 100.\n4. If a left or right arrow stand-up is lit, bank up top off it for 300.\n\nAvoid: the center 7 arrow targets are dangerous.\nMultiballs: none.\nAdd-a-ball: none (no multiball).\nModel differences: none.\nCompetition Install: Not applicable (1969 Gottlieb EM)."
  },
  {
    id: "taxi",
    name: "Taxi",
    manufacturer: "Williams",
    year: 1988,
    pinside: "https://pinside.com/pinball/machine/taxi",
    playfieldImage: "",
    backglass: "https://img.opdb.org/efe57b50-2f3c-4af4-b8cc-2379cad1141a-small.jpg",
    easterEgg: "A locked ball carries between players, so another player can steal multiball by making the left ramp.",
    ballOne: {
      skillShot: "Plunge to the spin-out value shown by the light. Better to fall short than pass 100K.",
      multiball: "Collect a lit passenger to qualify the lock at Express Lane 1 (right dead-end scoop), then shoot the left ramp to start 2-ball multiball.",
      modes: "No modes; passengers and multiball.",
      multipliers: "Completing the C-A-B lanes adds +1 Bonus X, up to 5X."
    },
    strategy: "Easiest path: passengers, then multiball.\n1. Collect lit passengers: Drac (left scoop), Santa, Lola (center drops), Gorbie and Pinbot (right drops).\n2. Lock at Express Lane 1, then shoot the left ramp for multiball.\n3. In multiball, shoot Express Lane 1, then Express Lane 2 (Dracula) within 15 seconds for 300K and 100K ramps for the rest of multiball.\n\nJackpot: collecting all 5 passengers starts a jackpot hurry-up at Gorbie.\nAdd-a-ball: none; there is no ball save in multiball.\nModel differences: none.\nCompetition Install: Not applicable (1988 Williams)."
  },
  {
    id: "time-fantasy",
    name: "Time Fantasy",
    manufacturer: "Williams",
    year: 1983,
    pinside: "https://pinside.com/pinball/machine/time-fantasy",
    playfieldImage: "",
    backglass: "https://img.opdb.org/7eef194a-8666-49a2-9bae-966ad9472b7a-small.jpg",
    easterEgg: "During Snail Time there is an unlimited ball save with no time penalty.",
    ballOne: {
      skillShot: "Plunge to the flashing top lane to spot a TIME letter. The 1 lane adds 10 seconds to Snail Time.",
      multiball: "None—no multiball.",
      modes: "Snail Time is a timed feature started by spelling TIME.",
      multipliers: "Completing the 1-5 top lanes adds +1 playfield multiplier, up to 5X. The FANTASY stand-ups raise Bonus X (2X, 3X, 5X, 10X)."
    },
    strategy: "Easiest path: 1-5 lanes for playfield X, then Snail Time.\n1. Complete the 1-5 top lanes to raise the playfield multiplier.\n2. Spell T-I-M-E at the upper left dead-end lane target to start Snail Time.\n3. During Snail Time, shoot the left orbit for the top lanes and keep collecting.\n4. When it ends, spell TIME again and repeat.\n\nTiming: build Snail Time length before starting it (lit inlanes, the 1 lane, FANTASY). After the first one, the base time drops to 15 seconds.\nMultiballs: none.\nAdd-a-ball: none.\nModel differences: none.\nCompetition Install: Not applicable (1983 Williams)."
  },
  {
    id: "toy-story-4-le",
    name: "Toy Story 4 (LE)",
    manufacturer: "Jersey Jack",
    year: 2022,
    pinside: "https://pinside.com/pinball/machine/jjp-toy-story-4-le",
    playfieldImage: "",
    backglass: "https://img.opdb.org/4308ceef-6b8f-4b3f-8609-e0310abe993c-small.jpg",
    easterEgg: "The skill shot gives 3 attempts before a ball is auto-plunged.",
    ballOne: {
      skillShot: "Short plunge into the Woody saucer (100K and +5X bonus multiplier), then shoot the upper loop for more.",
      multiball: "Road Trip MB: hit the drop target above the spinner wheel to open the lock lane, then lock 3. Buzz Quick MB: hit the inner voice saucer enough times, then once more.",
      modes: "The left ramp starts modes.",
      multipliers: "The Woody saucer skill shot adds +5X bonus multiplier. Pops raise the playfield multiplier during Buzz MB."
    },
    strategy: "Easiest path: start a mode, then stack Road Trip MB.\n1. Shoot the left ramp to start a mode.\n2. Open the lock lane with the drop target and lock balls.\n3. Start Road Trip MB during the mode.\n4. Jackpots are lit shots. After enough jackpots, the super jackpot lights at the lock lane drop.\n\nMultiballs: Carnival MB comes from ramp tickets and carnival games. Shot multipliers at the captive ball multiply the next jackpot.\nAdd-a-ball: in Road Trip MB, shoot the lock lane to add a ball, unlimited times until a super jackpot is collected.\nModel differences: LE adds features over the Collector's Edition; rules are similar.\nCompetition Install: Not applicable (Jersey Jack)."
  },
  {
    id: "tri-zone",
    name: "Tri Zone",
    manufacturer: "Williams",
    year: 1979,
    pinside: "https://pinside.com/pinball/machine/tri-zone",
    playfieldImage: "",
    backglass: "https://img.opdb.org/4b8106d0-cd08-45e8-a1f5-bd73592281d1-small.jpg",
    easterEgg: "TRI progress is saved between balls, but zones reset each ball.",
    ballOne: {
      skillShot: "Plunge up top toward the A B lanes.",
      multiball: "None—single-ball game.",
      modes: "No modes; lit targets and up top.",
      multipliers: "Completing the top A B lanes (or inlanes) adds +1 Bonus X, up to 5X."
    },
    strategy: "Easiest path: lit targets, otherwise up top.\n1. Hit any lit 10,000-point stand-up facing you.\n2. If none are lit, go up top.\n3. Spell Z-O-N-E to light the spinner and raise target values to 10K.\n\nBonus: the spinner lane advances bonus.\nMultiballs: none.\nAdd-a-ball: none (no multiball).\nModel differences: none.\nCompetition Install: Not applicable (1979 Williams)."
  },
  {
    id: "wwf-royal-rumble",
    name: "WWF Royal Rumble",
    manufacturer: "Data East",
    year: 1994,
    pinside: "https://pinside.com/pinball/machine/royal-rumble-wwf",
    playfieldImage: "",
    backglass: "https://img.opdb.org/a12b74c6-09e2-4866-9e70-fb58e418ea91-small.jpg",
    easterEgg: "Starting multiball on ball 1 awards a 10M bonus.",
    ballOne: {
      skillShot: "Plunge for the skill shot award shown.",
      multiball: "Collect all 9 wrestlers at the wrestler shots, then shoot the left ramp, right lane, loop or top hole to start multiball.",
      modes: "Start the lit mode at a lit Start Mode sinkhole. Wrestler shots change the lit mode.",
      multipliers: "No main playfield multiplier."
    },
    strategy: "Easiest mode: Sleeper Hold Super Pops.\n1. Use wrestler shots to move the lit mode to Sleeper Hold.\n2. Shoot a lit Start Mode hole.\n3. Hit 14 bumpers for 30M.\n4. Raise the Undertaker (left drops) is also simple.\n\nMultiballs: one wrestler shot is lit for a jackpot. Collect all 9 wrestlers to light the super jackpot at the top hole. If a jackpot timer runs out, another ball is launched. If multiball isn't lit by ball 3, it is lit for you. Completing all 9 modes qualifies the Royal Rumble 6-ball wizard mode.\nAdd-a-ball: a jackpot timeout launches another ball. Restart a 2-ball multiball at a start shot within 15 seconds if you drain with no jackpot.\nModel differences: none.\nCompetition Install: Not applicable (1994 Data East)."
  },
  {
    id: "wheel-of-fortune",
    name: "Wheel of Fortune",
    manufacturer: "Stern",
    year: 2007,
    pinside: "https://pinside.com/pinball/machine/wheel-of-fortune",
    playfieldImage: "",
    backglass: "https://img.opdb.org/767df9b6-51fa-4d89-ae27-99869d94ce49-small.jpg",
    easterEgg: "The left outlane leads to two Free Spin lanes that can relaunch a drained ball.",
    ballOne: {
      skillShot: "Plunge strongly but not all the way around the Toss-Up loop, then shoot the scoop for a hurry-up.",
      multiball: "Hit the MULTIBALL stand-ups to qualify multiball at the scoop, then shoot the scoop to start 3-ball multiball.",
      modes: "Spell BONUS on the major shots, then shoot the scoop to start a random Bonus Wheel mode.",
      multipliers: "The left or right ramp doubles the next shot; combo both for 4X."
    },
    strategy: "Easiest mode: Ramp Rampage.\n1. Spell B-O-N-U-S on the major shots.\n2. Shoot the scoop to start a Bonus Wheel mode. You get a random one.\n3. In Ramp Rampage, shoot ramps; each ramp raises its multiplier.\n4. Start a mode before multiball so both run together.\n\nPuzzles: hit contestants to guess letters and solve puzzles. Trip MB starts from solving a prize puzzle or a Trip in the prize bank.\nMultiballs: Wheel of Fortune MB jackpots go single, double, triple, then super (5X).\nAdd-a-ball: none documented.\nModel differences: the unofficial 6.02 tournament ROM adds mode completion.\nCompetition Install: Stern SAM; use competition settings."
  },
  {
    id: "whirlwind",
    name: "Whirlwind",
    manufacturer: "Williams",
    year: 1990,
    pinside: "https://pinside.com/pinball/machine/whirlwind",
    playfieldImage: "",
    backglass: "https://img.opdb.org/aec4d863-706c-4145-844c-20564279f242-small.jpg",
    easterEgg: "Every plunge awards a light for free.",
    ballOne: {
      skillShot: "Soft plunge into a drop target (100K each).",
      multiball: "Knock out all flashing colors to light the lock on the ramp, then lock balls for multiball.",
      modes: "No separate modes; collect lights and scoop awards.",
      multipliers: "No main playfield multiplier."
    },
    strategy: "Easiest path: lights via the side ramp, then multiball.\n1. Shoot the side ramp to earn lights. The yellow shot is dangerous, so use the side ramp to spot it.\n2. Knock out all flashing colors, starting with red and yellow.\n3. Lock balls on the ramp for multiball.\n4. Collect ready scoop awards, such as Light Million (collect on the next side ramp) or quick multiball.\n\nMultiballs: stack quick multiball with regular multiball to raise ramp jackpots.\nAdd-a-ball: none documented.\nModel differences: none.\nCompetition Install: Not applicable (1990 Williams)."
  },
  {
    id: "white-water",
    name: "White Water",
    manufacturer: "Williams",
    year: 1993,
    pinside: "https://pinside.com/pinball/machine/white-water",
    playfieldImage: "",
    backglass: "https://img.opdb.org/e0573fb9-26b0-4071-aa81-e4d44d6515e9-small.jpg",
    easterEgg: "Starting 5X Playfield before locking the third multiball ball keeps jackpots at 5X for the whole multiball.",
    ballOne: {
      skillShot: "Soft plunge to the upper playfield, then shoot the left lane, Insanity Falls.",
      multiball: "Hit the two green stand-ups beside the center No Way Out lane to qualify locks. Lock 3 balls in No Way Out to start multiball.",
      modes: "Shoot Insanity Falls when its light is yellow, then Bigfoot Bluff to start the selected Whirlpool mode.",
      multipliers: "Whirlpool modes include 5X Playfield for 25 seconds. Each RIVER completion raises River Class, which multiplies hazards and bonus."
    },
    strategy: "Easiest mode: Whirlpool Challenge or Advance Raft.\n1. Get to the upper playfield via No Way Out or the left ramp.\n2. Shoot Insanity Falls when lit yellow, then Bigfoot Bluff to start the Whirlpool mode. Pops change the selection.\n3. Whirlpool Challenge: shoot balls into the whirlpool. Man Overboard: hit any yellow hazard.\n4. Hit flashing hazard shots to advance the Raft toward Wet Willie's.\n\nMultiballs: at multiball start, shoot Insanity Falls with each ball to set the jackpot. Jackpots stay at Insanity Falls. Gold Rush is a 2-ball multiball.\nAdd-a-ball: none; restart a 2-ball multiball at No Way Out within 20 seconds if no jackpot.\nModel differences: none.\nCompetition Install: Not applicable (1993 Williams)."
  },
  {
    id: "willy-wonka",
    name: "Willy Wonka & The Chocolate Factory",
    manufacturer: "Jersey Jack",
    year: 2019,
    pinside: "https://pinside.com/pinball/machine/willy-wonka-and-the-chocolate-factory-standard",
    playfieldImage: "",
    backglass: "https://img.opdb.org/8e3dbe10-0dd9-4adb-a27e-c377a52d7880-small.jpg",
    easterEgg: "Collecting golden tickets is the path toward the game's bigger features.",
    ballOne: {
      skillShot: "Short plunge to the scoop under Wonkavision, or to the upper flipper to make the upper ramp.",
      multiball: "Gobstopper MB: shoot the gobstopper secret machine to open the lock, and lock 3 balls. Kid MB: collect kids at the captive ball, then shoot the lane near the upper left flipper.",
      modes: "Modes start at the upper right side under the TV.",
      multipliers: "Each collected kid raises the Kid MB jackpot multiplier."
    },
    strategy: "Easiest path: left ramp and captive ball, toward multiball.\n1. When unsure, shoot the left ramp, then the captive ball, on repeat.\n2. Backhand the gobstopper lock shot. Shoot the secret machine to open it, and lock 3.\n3. In Gobstopper MB, the left and right ramps are jackpots and the center ramp is double.\n\nMultiballs: after 3 ramp jackpots, collect Gobstopper jackpots; 5 earn a golden ticket. Kid MB jackpots are multiplied by kids collected.\nAdd-a-ball: none documented.\nModel differences: Pinball Map lists no edition, so this card covers the Standard edition.\nCompetition Install: Not applicable (Jersey Jack)."
  },
  {
    id: "world-cup",
    name: "World Cup",
    manufacturer: "Williams",
    year: 1978,
    pinside: "https://pinside.com/pinball/machine/world-cup",
    playfieldImage: "",
    backglass: "https://img.opdb.org/869ddefe-9dcc-437b-92e2-52a8cc4519cd-small.jpg",
    easterEgg: "World Cup (1978) is a solid-state game, not the 1994 World Cup Soccer.",
    ballOne: {
      skillShot: "Plunge up top.",
      multiball: "None—single-ball game.",
      modes: "No modes; go up top.",
      multipliers: "No main multiplier noted."
    },
    strategy: "Easiest path: up top, preferably up the left side.\n1. Shoot up top, preferably up the left side.\n2. Keep the ball up top for lanes and bonus.\n3. Bias the right flipper for left-side shots.\n\nMultiballs: none.\nAdd-a-ball: none (no multiball).\nModel differences: none.\nCompetition Install: Not applicable (1978 Williams)."
  },
  {
    id: "world-cup-soccer",
    name: "World Cup Soccer",
    manufacturer: "Bally",
    year: 1994,
    pinside: "https://pinside.com/pinball/machine/world-cup-soccer",
    playfieldImage: "",
    backglass: "https://img.opdb.org/b4f8da44-a716-4047-ad32-3b5c63323893-small.jpg",
    easterEgg: "The launch button relights the goal for a jackpot once per game during multiball.",
    ballOne: {
      skillShot: "Shoot any flashing lane in the plunger contraption (5M, 10M, 30M and a spotted city).",
      multiball: "Shoot the 4 main shots to light multiball locks. Locks are collected at either ramp. Final Draw MB, when lit, starts at the scoop.",
      modes: "Shoot 4 goals to light the TV award at the scoop.",
      multipliers: "No main playfield multiplier."
    },
    strategy: "Easiest path: goals and locks toward multiball.\n1. Shoot goals for points and TV awards.\n2. Light locks with the 4 main shots, then lock at the ramps.\n3. Start multiball, and shoot the goal for jackpots.\n4. Ramp shots relight the jackpot. Jackpots grow as multiball goes on.\n\nTravel: shoot the spinner or ramps to light travel, then the spinner to travel to a new city.\nAdd-a-ball: none documented.\nModel differences: none.\nCompetition Install: Not applicable (1994 Bally)."
  },
  {
    id: "xs-and-os",
    name: "X's & O's",
    manufacturer: "Bally",
    year: 1984,
    pinside: "https://pinside.com/pinball/machine/xs-and-os",
    playfieldImage: "",
    backglass: "https://img.opdb.org/0657a524-245a-4d2c-9eaf-f708aeb43238-small.jpg",
    easterEgg: "The skill shot is on a short timer, so be ready as soon as your turn starts.",
    ballOne: {
      skillShot: "Plunge just past the 1-way gate but short of the lane switch (100K first time).",
      multiball: "None—single-ball game.",
      modes: "No modes; tic-tac-toe targets and top drops.",
      multipliers: "No bonus multiplier."
    },
    strategy: "Easiest path: fill the tic-tac-toe card, then top drops.\n1. On ball 1, complete the 9 tic-tac-toe stand-ups to lock in a 90K bonus that carries over.\n2. Try to make all targets the same symbol. Each 3-in-a-row adds 20K.\n3. Go up top via the left orbit, or toward the upper right flipper and its drop bank.\n\nBonus: max bonus is 350K.\nMultiballs: none.\nAdd-a-ball: none (no multiball).\nModel differences: none.\nCompetition Install: Not applicable (1984 Bally)."
  },
  {
    id: "x-men-pro",
    name: "X-Men (Pro)",
    manufacturer: "Stern",
    year: 2012,
    pinside: "https://pinside.com/pinball/machine/x-men",
    playfieldImage: "",
    backglass: "https://img.opdb.org/a92c5c93-815a-45d7-afec-05709d8e6d8d-small.jpg",
    easterEgg: "Every 10 combos gives you Deadpool for the next villain round.",
    ballOne: {
      skillShot: "Short plunge to the upper flipper, then hit the left ramp.",
      multiball: "Bash Wolverine until the red multiball light flashes, then hit it to start multiball.",
      modes: "Pick Sentinels for a villain mode, then Shadow King. Juggernaut stacks well with multiball.",
      multipliers: "No main playfield multiplier."
    },
    strategy: "Easiest path: Wolverine multiball.\n1. Bash Wolverine until multiball flashes.\n2. Hit Wolverine to start multiball.\n3. Shoot the left or right side shown on the screen, then hit Wolverine.\n\nModes: villain modes; stack Juggernaut with multiball.\nAdd-a-ball: none documented.\nModel differences: Pro lacks Premium/LE features.\nCompetition Install: Stern; use competition settings."
  }
];

// Recent games (order of most recent from bot history)
const recentIds = ["starwars-foe", "sonic", "mata-hari", "getaway", "godzilla-premium", "tna"];
