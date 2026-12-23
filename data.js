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
  }
];

// Recent games (order of most recent from bot history)
const recentIds = ["starwars-foe", "sonic", "mata-hari", "getaway", "godzilla-premium", "tna"];
