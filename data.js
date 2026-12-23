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
];

// Recent games (order of most recent from bot history)
const recentIds = ["starwars-foe", "sonic", "mata-hari", "getaway", "godzilla-premium", "tna"];
