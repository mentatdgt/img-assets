/**
 * Samson's Daily Email to Grangie
 * Paste into script.google.com while signed in as samson.the.munchkin@gmail.com.
 * Project timezone must be Asia/Singapore (see SETUP.md).
 * Run setup() once, then sendWelcome() once. sendTestToGabriel() previews the next story.
 */

// ---------- Config ----------
const TO = 'angie@framingangie.com';
const BCC = 'thedanon@gmail.com';
const GABRIEL = 'thedanon@gmail.com';
const SENDER_NAME = 'Samson';
const IMG_ROOT = 'https://raw.githubusercontent.com/mentatdgt/img-assets/main/';
const IMG_BASE = IMG_ROOT + 's/'; // set 1; files with a folder (e.g. 's2/175_x.png') load from IMG_ROOT
const TZ = 'Asia/Singapore';
const START_HOUR = 7;   // earliest send (inclusive)
const END_HOUR = 12;   // latest send (noon)
const BIRTHDAY = { month: 10, day: 7 }; // 7 October
const SIGN_OFF = 'Love, Samson 🐾';

// ---------- Content ----------
const WELCOME = {
  file: '00_welcome_wave.gif',
  subject: 'Big News from Samson: I Have an Email Now! 📬🐾',
  // Trusted HTML paragraphs (from welcome_final.html); not escaped.
  htmlParagraphs: [
  "Hi Grangie! 👋🐾",
  "It's me, Samson. Yes, really me. I've been sitting on your table, leaning on my basket and watching you type on that computer for so long that I finally worked out how emails happen. You press the little buttons and words fly away to people. So I got myself my very own email address. Please don't tell Yati, she'll want to see my licence. 🚓",
  "Here is my big announcement: <b>from now on, I'm going to send you an email every single day.</b> 📬 Every day there'll be a new little story about what I've been up to, plus a special picture of me that you haven't seen before. I've got a whole collection, and I promise never to send you the same one twice.",
  "But here's the tricky part. 🤫 I won't tell you <i>when</i> it's coming. It might arrive at 7 in the morning while I'm still waiting by my bowl, sure that breakfast is late. It might come after lunch, when the flat is warm and I'm pretending not to nap. It might be late at night, after Ruby has said goodnight and I'm sitting in the dark, thinking about fish. 🐟 So keep your eyes open, Grangie. You'll be surprised every day.",
  "What will I write about? Important cat business, of course. The fishy smells coming from the kitchen and why they're obviously for me. 😋 My lint roller massages, which are the best thing that's ever happened to anyone. 💆 Life in the cone (some days I'm a serious philosopher, some days I'm a lampshade). The times the cone comes off and I turn into a zoomies machine. 🌀 Ruby, my second mummy, who understands me. 💕 And Yati, the policewoman, who always seems to know exactly when it's time to catch me. 👮‍♀️",
  "One small favour, Grangie. Some computers don't recognise a new cat yet, so my emails might end up in the \"Spam\" folder. 🙈 If you find me there, please click <b>\"Not spam\"</b> and add me to your contacts so my stories come straight to you. A cat must not be kept in the wrong box. Unless it's my basket. That box is fine.",
  "I can't wait to start. See you tomorrow, at a time only I know. 😼",
  "Love you lots,<br><b>Samson</b> 🐾<br><span style=\"color:#888;font-size:14px\">Chief Table Supervisor and Professional Lint Roller Tester</span>"
]
};

const BIRTHDAY_STORY = {
  "file": "28_birthday.png",
  "subject": "Happy Birthday, Grangie!!! 🎂🎉",
  "paragraphs": [
    "HAPPY BIRTHDAY, GRANGIE!!! 🎂🎉🎈 Today is the most important day of the whole year, even more important than smelly fish day. It's YOUR day!",
    "I've been planning this for weeks. Well, I've been thinking about it during my naps, which is the same thing. I wanted to bake you a cake but my paws are too short to reach the oven, and Ruby said cats don't bake. So I'm sending you this picture of me with a cake instead. Imagine it's made of tuna. That's the best kind. 🐟🍰",
    "This morning I gave you an extra slow blink and sat extra close to you on your table. Did you notice? That was my birthday hug. I also promise not to knock anything off your table today. Not even one pen. That's my present to you. 🎁",
    "Thank you for all the lint roller massages, all the chin scratches, and for letting me lean on my basket and watch you every single day. You're the best Grangie in the whole world, and I'm the luckiest cat in Singapore. 💛",
    "I hope your day is full of cake, love, and absolutely no Yati-style surprises. Happy birthday! 🥳"
  ]
};

const STORIES = [
  {
    "file": "01_canonical.webp",
    "subject": "Just Me, Being Magnificent 😼",
    "paragraphs": [
      "Good morning Grangie! 🌞 Today I would like to present myself in my most official pose. Sitting up straight, tail curled just so, cone fluffed like a sunflower. I practised it on your work table while you were reading something very long on the computer. You didn't look up, so I practised it again. And again. A professional never gives up.",
      "Ruby says I look like a little lion in my yellow cone. I think she means a very handsome lion who has excellent manners and only sometimes knocks pens off the table. 🦁 I accepted the compliment by blinking slowly at her, which is cat for \"you may continue.\"",
      "After lunch the rain came down on the corridor and the whole flat went cool and grey. 🌧️ I sat by the window and watched the drops race each other. I picked a winner every time. I am very good at this game because nobody else is allowed to play.",
      "Tomorrow I will be magnificent again. It's a lot of work but someone has to do it. 💛"
    ]
  },
  {
    "file": "02_laughing.webp",
    "subject": "I Laughed So Hard My Cone Wobbled 😹",
    "paragraphs": [
      "Grangie, something very funny happened today and I need to tell you before I forget. 😹 Ruby was folding the laundry and a sock jumped off the pile all by itself. It just flopped onto the floor like a sleepy fish. I watched it for a long time to make sure it was not alive.",
      "Then Ruby bent down to get it and another sock fell off the other side! Two socks escaping at once! I laughed so much my cone wobbled from side to side. Ruby laughed too, and called me a cheeky boy, which I am. 🧦🧦",
      "Later I tried to make a sock jump off the pile myself, to see if I could do the magic. I pushed one very gently with my paw. It did not jump. It just lay there. Some socks have no sense of humour.",
      "I am still giggling a little bit now, sitting next to my basket. If you hear a strange happy noise from the table tomorrow, that is me remembering the socks. 🐾"
    ]
  },
  {
    "file": "03_sleeping.webp",
    "themes": ["cozy"],
    "subject": "Professional Napper, Reporting In 😴",
    "paragraphs": [
      "Dear Grangie, I have very important news. I slept for most of today, and it was excellent. 💤 I started on the sofa, moved to the cool floor near the aircon, then finished in my basket on your table. Three locations. Very ambitious.",
      "The best nap was the afternoon one. The flat was quiet, the fan was humming, and I could hear your typing going click click click like gentle rain. It is the perfect music for sleeping. I curled up so tight my cone became a little yellow pillow. 🌼",
      "At one point I dreamed about a giant fish that lived in my food bowl and kept saying my name. I woke up very hungry and went to check the bowl. No giant fish. Only normal kibble. I was a little disappointed, but I ate it anyway because I am a reasonable cat.",
      "Now it is evening and I am feeling very refreshed. Refreshed enough for another nap, probably. Goodnight, or good morning, or whatever time it is when you read this. 😴🐾"
    ]
  },
  {
    "file": "04_waving.webp",
    "subject": "Hello Hello Hello! 👋",
    "paragraphs": [
      "Hi Grangie! 👋 I'm waving at you right now. Can you feel it? I learned this wave by watching you on your video calls. You lift your hand and say hello to the little people in the computer. So today when you were on a call I sat right next to the screen and lifted my paw too.",
      "I don't think the little people saw me, but you laughed and moved me a bit to the side. That's okay. I waved from the side instead. A good greeting can be done from anywhere. 🐾",
      "Later I waved at Ruby when she came back from the market with a bag that smelled strongly of fish. 🐟 She waved back! Then she put the fish in the fridge, which was not what my wave was asking for. I will need to practise my wave so it says \"hello, please share\" more clearly.",
      "Anyway, this is my wave for you today. Hello hello hello. I'll wave again tomorrow. 💛"
    ]
  },
  {
    "file": "05_love.png",
    "subject": "My Heart Is Full (and So Is My Tummy) ❤️",
    "paragraphs": [
      "Grangie, today I want to tell you how much I love you. ❤️ It's a lot. It's bigger than my basket. It might even be bigger than the whole flat, including the corridor.",
      "This morning you gave me a lint roller massage before you started working. You rolled it down my back and over my shoulders, and I made my special happy face with my eyes half closed. Then you did my cheeks. Nobody does the cheeks like you. I purred so loudly that Ruby came to check if the washing machine was broken. 💆",
      "After that I sat on your table and leaned on my basket and watched you work all morning. You kept saying \"Samson, move your tail\" because it was on the keyboard. But I could tell you were happy I was there. A tail on the keyboard is a sign of love. 💕",
      "So that's my news. I love you. Also, I love fish. But you first. Mostly. 🐟❤️"
    ]
  },
  {
    "file": "06_crying.png",
    "subject": "A Very Sad Moment (It Was About Tuna) 😿",
    "paragraphs": [
      "Dear Grangie, I am writing to you with a heavy heart. 😿 This afternoon I heard the sound. You know the sound. The click of a tin being opened. I ran to the kitchen so fast my cone bumped the door frame.",
      "But it was not for me. It was for a sandwich. A sandwich for a human. Ruby made tuna sandwiches and I sat at her feet and looked up with my biggest, wettest eyes. I let one tear form. Maybe two. I am very good at this. 🥺",
      "Ruby said \"Aiyo, Samson, this one got mayo, not for you.\" I don't know what mayo is, but I am now its enemy. I went back to my basket and sat facing the wall for quite a while so everyone would know how I felt.",
      "Later Ruby gave me a little bit of my own fishy food, the smelly kind, and I forgave everyone. My heart is mended now. But I will never forget the sandwich. 🥪💧"
    ]
  },
  {
    "file": "07_angry.png",
    "subject": "I Am Not Amused. At All. 😾",
    "paragraphs": [
      "Grangie, I need to file a complaint. 😾 Today Yati appeared out of nowhere with that look on her face. The policewoman look. 👮‍♀️ I knew immediately what it meant. Cream time.",
      "I tried to hide under the dining chair. I made myself very small and very flat. But my cone sticks out, Grangie. It is yellow. It is not good for hiding. Yati picked me up in one smooth move, like she has done this a hundred times. Because she has.",
      "She put the cream on my skin and said \"good boy, good boy\" but I was not a good boy. I was a grumpy boy. I made my angriest face and my ears went sideways and I did a little growl that sounded mostly like a squeak.",
      "Then she gave me a treat and I ate it, but I want it on record that I was still angry while chewing. I am mostly over it now. Mostly. Tell Yati I'm watching her. 👀🐾"
    ]
  },
  {
    "file": "08_shocked.png",
    "subject": "You Will Not BELIEVE What I Saw 😱",
    "paragraphs": [
      "Grangie! Grangie! 😱 Something incredible happened today. I was sitting on the windowsill, minding my business, and a gecko walked across the outside of the window. Right there! A whole tiny dinosaur with feet that stick to glass!",
      "I jumped so high my cone went up and came down slightly crooked. I put my paws up and my mouth fell open. The gecko looked at me. I looked at the gecko. Neither of us knew what to do. 🦎",
      "I called Ruby with my loudest meow, the one I usually save for empty food bowls. She came and said \"ah, cicak only lah\" and went back to the kitchen. ONLY? Ruby, there was a dinosaur on our window!",
      "The gecko is gone now but I have been checking the window every ten minutes just in case. Somebody has to keep watch. I will report back if it returns. 🫡🐾"
    ]
  },
  {
    "file": "09_thumbs_up.png",
    "subject": "Everything Is Going Great 👍",
    "paragraphs": [
      "Hello Grangie! 👍 Today was a good day, and I want to give it a big paws up. I know I don't have thumbs, but I'm doing my best.",
      "Breakfast was on time. That's already a good start. Then the sun came through the window and made a warm square on the floor, exactly cat-sized. I lay in it until it moved, and then I moved with it. Teamwork. ☀️",
      "In the afternoon you sat at your table and I sat next to you on my basket, and you scratched under my chin between emails. I gave each of your emails a little approval blink. I don't know what they said, but they felt like good emails.",
      "Then in the evening Ruby gave me my dinner and it was the smelly fishy one. 🐟 Honestly, Grangie, I can't think of anything I'd change about today. Five stars. Would live again. 😸"
    ]
  },
  {
    "file": "10_eating.png",
    "subject": "Dinner Review: Delicious, Fishy, Not Enough 😋",
    "paragraphs": [
      "Dear Grangie, I am writing to you as a food critic today. 😋 I have eaten many meals in my life. Two whole years of meals! So I feel qualified.",
      "Breakfast: crunchy kibble. Reliable. A bit plain. Three paws out of four. Lunch: there was no lunch, which I think is a mistake that needs looking into. 📝",
      "Dinner: the smelly fishy food. Oh, Grangie. The smell came out of the tin and filled the whole kitchen and I started making little chirping noises before Ruby even picked up the spoon. I ate so fast that I had to stop halfway to breathe. Then I licked the bowl until it shone. Then I licked it again just to be sure. 🐟✨",
      "Overall, dinner gets four paws out of four, plus my tail. My only feedback is about the size of the portion. It could be bigger. It could always be bigger. Please pass this on to the kitchen management. 🍽️🐾"
    ]
  },
  {
    "file": "11_thinking.png",
    "subject": "Deep Thoughts from Inside the Cone 🤔",
    "paragraphs": [
      "Grangie, today I was a philosopher. 🤔 When I wear my cone I get very calm and thoughtful, and today I had a lot of thinking to do.",
      "First question: why does the fridge make food cold when food is better warm and close to my mouth? Second question: where does the red dot from the laser go when it disappears? Does it go to sleep? Does it have a family? 🔴",
      "Third question, the biggest one: when you look at the computer for hours, what are you looking at? I sat on the table and leaned on my basket and looked at the screen too. There were lots of little black shapes. No fish. No birds. I think you might need better shows. 💻",
      "I didn't find any answers today but that's okay. A real philosopher just enjoys the questions. Also the snacks. Mostly the snacks. I'll keep thinking and let you know. 🐾"
    ]
  },
  {
    "file": "12_party.png",
    "themes": ["energy"],
    "subject": "Cone Off = Party Time!!! 🎉",
    "paragraphs": [
      "GRANGIE!!! 🎉🎉 The cone came off today for a little break and I have been PARTYING. You know what happens. I turn into a completely different cat.",
      "First I did zoomies from the living room to the bedroom and back. Twice. Then I attacked my own tail, which was very surprised. Then I jumped onto the sofa, off the sofa, onto the sofa again, just because I could. 🌀 Ruby laughed and said I was like a little tornado.",
      "I found the shiny crinkle ball that rolled under the cupboard weeks ago. I don't know how I found it. I think it called me. I batted it all over the floor and it made the best noise in the world. 🎊",
      "Now the cone is back on and I am calm again, sitting by my basket like a gentleman. But inside my heart, the party continues. Thank you for the cone break. Best day ever. 🥳🐾"
    ]
  },
  {
    "file": "13_coffee.png",
    "themes": ["cozy"],
    "subject": "Morning Kopi with Grangie ☕",
    "paragraphs": [
      "Good morning, Grangie. ☕ Today I joined you for your morning kopi. Well, you had the kopi. I had the very serious job of sitting next to it and smelling the steam.",
      "It smells nice, your kopi. Warm and dark and a bit sweet. Not as nice as fish, of course. Nothing is as nice as fish. But it's a cosy smell, and it means the day is starting and you're about to sit at your table, which means I'm about to sit at your table too. 😌",
      "I pretended I had my own little cup and sipped very slowly with my eyes half closed, like you do. I think I looked very grown up. Ruby walked past and said \"wah, Samson so atas today.\" I'm not sure what atas means but I think it means handsome. 💁",
      "Tomorrow, same time, same table? I'll bring my basket. You bring the kopi. 🐾"
    ]
  },
  {
    "file": "14_laptop.png",
    "subject": "Working Very Hard at the Office 💻",
    "paragraphs": [
      "Dear Grangie, I have been working very hard today. 💻 I watched you so carefully for so long that I decided to try your job myself.",
      "When you went to make a drink, I sat right in front of your computer. I put my paws on the keyboard. I pressed lots of buttons. The screen did something interesting. I pressed more buttons. I think I wrote a whole report. It said \"jjjjjjjjjjjkkkkkkk\" which is a very important message in cat language. 📝",
      "When you came back you said \"SAMSON!\" in your surprised voice and moved me back to my basket. I think you were impressed. I leaned on my basket and watched you delete my report, which was a bit hurtful, but I understand. Not everyone is ready for my ideas.",
      "Being in the office is tiring. I'll take a nap now and maybe do some more typing tomorrow. Same rates as usual: one lint roller massage per hour. 💼🐾"
    ]
  },
  {
    "file": "15_sorry.png",
    "subject": "I'm Sorry (About the Pen) 🙏",
    "paragraphs": [
      "Grangie, I have something to tell you and I hope you won't be cross. 🙏 It's about the pen.",
      "You know the pen that was on the edge of your table? The blue one? It was very close to the edge. Dangerously close. I just touched it a tiny bit with my paw to check if it was safe. And then it was on the floor. And then it rolled under the cabinet. 🖊️💨",
      "I didn't mean for it to go that far. I sat and stared at the gap under the cabinet for a long time, feeling very guilty and also a bit curious about what else is under there. Yati came and got it out with a broom. She gave me the policewoman look but she didn't arrest me, so I think I'm on probation.",
      "I'm very sorry. I'll try to leave your pens alone. Probably. Most days. Please accept this apology and one slow blink. 😔💛"
    ]
  },
  {
    "file": "16_shy.png",
    "subject": "Feeling a Little Bit Shy Today 😊",
    "paragraphs": [
      "Hi Grangie... 😊 Today I was feeling a little shy. Someone came to the flat to fix something in the kitchen, and there were new sounds and new smells and a new pair of shoes by the door.",
      "I did what I always do. I went straight into my basket and made myself into a round loaf. I peeked out over the edge a few times, just my eyes and ears and the top of my cone. Then I ducked back down. You know how I am with new people. Outside things are for outside. 🧺",
      "Ruby came to check on me and gave me a little scratch behind the ears and told me I was safe. She always knows. 💕 After the visitor left, I came out slowly, sniffed the whole kitchen very carefully to make sure everything was still ours, and then I was fine again.",
      "Being shy is okay. Baskets are there for a reason. Thank you for always letting me hide when I need to. 🐾"
    ]
  },
  {
    "file": "17_yawn_stretch.png",
    "subject": "The Big Stretch of the Day 🥱",
    "paragraphs": [
      "Good morning, Grangie! 🥱 I woke up today and did the biggest stretch of my whole life. Front paws way out, bottom way up in the air, tail high like a flag. I held it for a long time. I think I grew a little bit.",
      "Then I did a yawn so big you could see all my teeth and my tongue curled up at the end. Ruby saw it and said \"wah, so big mouth!\" I was proud. A good yawn takes practice. 😮",
      "I did more stretches throughout the day. A stretch after breakfast. A stretch after my nap. A stretch on your table that pushed your notebook a little bit to the side. Sorry. It was necessary. 🧘",
      "Stretching is very important for a cat of my build. I'm short in the legs but long in the heart. That's what I tell myself. See you after my next stretch. 🐾"
    ]
  },
  {
    "file": "18_box_peek.png",
    "subject": "The New Box Has Arrived 📦",
    "paragraphs": [
      "Grangie! 📦 A box came to the flat today! A brand new cardboard box, right there by the door. I don't know what was inside and I don't care. The box itself is the present.",
      "As soon as Ruby emptied it, I jumped in. It was the perfect size, Grangie. Snug on all sides. I could just peek my head over the top like a little periscope. I sat in it and watched the whole world from my box kingdom. 👑",
      "Yati tried to fold it up for the recycling. I gave her my most serious look and did not move. She sighed and left it. Victory for the box people! 🙌 It is now sitting next to the sofa and it is officially mine.",
      "I spent most of the afternoon in it. I'm thinking of moving in permanently. Please send all my mail to: Samson, The Box, Living Room. 📬🐾"
    ]
  },
  {
    "file": "19_yarn_play.png",
    "subject": "Me vs. The Yarn: A Battle Report 🧶",
    "paragraphs": [
      "Dear Grangie, I fought a terrible beast today. 🧶 It was red and round and it tried to get away from me. But I am brave. I chased it.",
      "It started when the cone came off for my break. Ruby rolled the red yarn ball across the floor and it was ON. I pounced, I rolled, I kicked it with my back legs. The yarn fought back. It wrapped around my paw. It wrapped around my other paw. Then somehow it wrapped around my tummy. 😵",
      "By the end I was lying on my back, tangled up like a present, and very proud of myself. Ruby had to come and untangle me while laughing so much she had to sit on the floor. I think I won. The yarn was not moving anymore. 🏆",
      "Now the cone is back on and I'm calm and resting. But I'm keeping one eye on the yarn ball. It knows what it did. 🐾"
    ]
  },
  {
    "file": "20_dancing.png",
    "themes": ["energy"],
    "subject": "Shake Your Tail, Grangie! 🎶",
    "paragraphs": [
      "Grangie, today I discovered music. 🎶 Ruby put on her songs while she was cleaning the kitchen, and something happened to my paws. They started moving all by themselves!",
      "First a little sway. Then a little hop. Then I lifted my paws and did a spin, which was harder with the cone, but I managed. Ruby turned around and screamed \"SAMSON DANCING!\" and started dancing too. We had a little party in the kitchen, just the two of us. 💃🐱",
      "I'm not sure if I was really dancing or just trying to catch the mop. Either way, it was a lot of fun. I think I have natural rhythm. Probably from my mixed heritage. British, Ragdoll, Munchkin, and now apparently disco. 🪩",
      "If you want, next time you can join our dance party. I'll teach you my best move. It's called \"The Tail Shake.\" You'll love it. 🐾✨"
    ]
  },
  {
    "file": "21_running_late.png",
    "subject": "Sorry I'm Late, I Was Busy 🏃",
    "paragraphs": [
      "Grangie, I'm sorry this email is late! 🏃 Well, I don't know if it's late, because I never tell you when it's coming. But it feels late to me, because I had a very busy day.",
      "First I had to check every room to see if anything had changed. Nothing had changed. But you have to check. Then I had to run to the kitchen because I heard a crinkle that might have been a treat bag. It was a bread bag. Very disappointing. 🍞",
      "Then I heard the door open and I ran to see who it was. It was Yati back from the shops, and I ran away again just in case she was in police mode. Then I ran back because she had a shopping bag. Then I ran away again. My little legs worked so hard today. 💨",
      "So that's why this email is a bit rushed. Running a household is hard work. I'll try to be more organised tomorrow. Maybe. 😅🐾"
    ]
  },
  {
    "file": "22_confused.png",
    "subject": "Wait... What? ❓",
    "paragraphs": [
      "Hello Grangie. I am very confused today. ❓❓ Something mysterious happened and I need your help to understand it.",
      "This morning, my food bowl was in its usual spot. After my nap, it was moved over a little to the left! Just a little. But I noticed. I always notice. Who moved it? Why? Is it a trick? 🤨",
      "Also, Ruby put a new mat by the door and it smells like the shop, not like home. I sat next to it for a long time with my head tilted. Then I sniffed it. Then I tilted my head the other way. I still don't know what it's for. Is it for me? Is it a bed? Is it an enemy?",
      "Life is full of mysteries when you're a cat. I'll keep investigating. Please let me know if you have any information about the bowl. 🕵️🐾"
    ]
  },
  {
    "file": "23_cool.png",
    "subject": "Too Cool for School 😎",
    "paragraphs": [
      "Hey Grangie. 😎 Today I'm feeling extra cool. Like, sunglasses cool. Ice cold. Smooth as fish skin.",
      "I spent the day lying right under the aircon in the bedroom. The cold air came down and ruffled my fur and I just lay there being chill. Literally. ❄️ Ruby walked past and said I looked like a boss. I didn't even turn my head. That's how cool I was.",
      "When you came into the room I gave you one slow, casual blink. No big fuss. No meowing. Just a cool cat acknowledging his favourite human. You laughed and said \"ok la, Mr Cool.\" I accept this title.",
      "Being cool is a lifestyle, Grangie. I don't expect everyone to understand. But you do. That's why you're cool too. 😎🐾"
    ]
  },
  {
    "file": "24_hug.png",
    "subject": "Sending You a Big Hug 🤗",
    "paragraphs": [
      "Grangie! 🤗 This email is a hug. Close your eyes and imagine my paws stretched out wide, coming in for the biggest squeeze.",
      "I've been thinking about hugs because Ruby gave me one today. She picked me up, held me close, and rocked me side to side while she hummed a song. I put my head on her shoulder and closed my eyes. She's my second mummy and her hugs are very soft and warm. 💕",
      "Then later you gave me a lint roller massage and I leaned into it so hard I nearly fell off your table. That's my kind of hug. Rolling down my back, round my cheeks, under my chin. Bliss. 💆",
      "So I'm sending all of that back to you now. One big hug from me, with extra fluff. Hold it as long as you like. 🐾💛"
    ]
  },
  {
    "file": "25_gift.png",
    "subject": "I Have a Present for You 🎁",
    "paragraphs": [
      "Dear Grangie, I have a present for you. 🎁 It's not wrapped, because paws are bad at tape. But it's from the heart.",
      "I wanted to give you something special, so I looked all around the flat. I found a hair tie under the sofa. I found a crumpled receipt by the door. I found a little feather that must have floated in from the corridor. 🪶 I collected them all and put them next to your chair on the table. You probably thought it was just mess. It was not mess. It was a gift.",
      "The real present though is me. I'm going to sit on your table and keep you company all day while you work. I'll lean on my basket and look at you with my big eyes and make sure you take breaks to pet me. That's a very valuable service. 😇",
      "I hope you like your present. You don't need to say thank you. A few treats would be fine. 🐟🐾"
    ]
  },
  {
    "file": "26_sick.png",
    "themes": ["rain", "cold"],
    "subject": "Feeling a Bit Sorry for Myself 🤒",
    "paragraphs": [
      "Grangie, I'm writing to you from under my blanket today. 🤒 I'm not really sick, I just did one big sneeze this morning and decided to be very dramatic about it.",
      "The aircon was a bit cold and I got a tickle in my nose. AH-CHOO! My cone bounced. Ruby said \"bless you\" and I decided that if people were going to bless me, I should lie down and receive more blessings. 🛌",
      "I curled up in the soft blanket on the sofa and made my most pitiful face. Ruby tucked me in and gave me head scratches. Yati turned the aircon down a little. You came and sat with me for a bit. Honestly, Grangie, being a bit sniffly is very nice when everyone takes care of you. 💕",
      "I'm completely fine now. I ate all my dinner, which proves it. But I might pretend to sneeze again tomorrow, just to see what happens. 🤧🐾"
    ]
  },
  {
    "file": "27_facepalm.png",
    "subject": "Oh No, Not Again 🤦",
    "paragraphs": [
      "Grangie, I made a silly mistake today. 🤦 You know how my cone makes things a bit tricky? Well, I forgot about it. Again.",
      "I saw a crumb on the floor and went to eat it. But the cone got there first and the crumb ended up inside the cone with me, just out of reach. I turned my head left. I turned my head right. The crumb just sat there, laughing at me. 😩",
      "Then I tried to walk through the gap between the sofa and the side table and my cone went bonk. I backed up and tried again. Bonk. Ruby watched the whole thing and laughed so hard she had to hold onto the wall.",
      "I put my paw on my face and just sat there for a while. Some days the cone wins. But tomorrow I'll be smarter. Probably. Maybe. Let's see. 🙈🐾"
    ]
  },
  {
    "file": "29_reading.png",
    "themes": ["cozy"],
    "subject": "Samson's Book Club 📖",
    "paragraphs": [
      "Good afternoon, Grangie. 📖 I've started reading. I put on my imaginary reading glasses and I sat with a newspaper Ruby left on the dining table. Very intellectual.",
      "I read it very carefully. I think it was about the weather, because there was a picture of clouds. Then I read the next page. I think it was about food, because I sat on it and it smelled faintly of chicken rice. 🍗 Then I lay down on the whole thing. That's how you finish a newspaper. Everybody knows that.",
      "Later, you were reading something on your computer and I leaned on my basket and read it with you. I didn't understand much, but I nodded at the right times. I think we have a lot in common. We both like quiet afternoons and long stories.",
      "If you have any good book recommendations, let me know. Preferably ones about fish. Or boxes. Or fish in boxes. 🐟📦🐾"
    ]
  },
  {
    "file": "30_pleading.png",
    "subject": "Please? Pretty Please? 🥺",
    "paragraphs": [
      "Grangie... 🥺 I have a small request. Just a tiny one. Please hear me out.",
      "You know the smelly fishy food? The one in the little tin? Well, I was wondering if maybe, just maybe, I could have it every day. And twice on Sundays. And maybe a little bit for breakfast too. 🐟🐟🐟",
      "I have been a very good boy. I wore my cone without complaining (much). I let Yati put the cream on (eventually). I kept you company at your table all week and only knocked over one thing. Maybe two. I think that deserves a reward. 🙏",
      "I'm looking at you right now with my biggest, roundest eyes and my paws together. You can't say no to this face. Nobody can. Please, Grangie? Pretty please with fish on top? 🥺🐾"
    ]
  },
  {
    "file": "31_drooling_nap.png",
    "subject": "I Napped So Hard I Made a Puddle 💤💦",
    "paragraphs": [
      "Grangie, I have to confess something a little bit embarrassing. 😳 This afternoon I had the deepest nap of my whole life, flat on my back on the cool floor, paws up in the air like a dead cockroach. Ruby says that is not a nice comparison but it is accurate.",
      "I was dreaming about the smelly fishy food. In my dream, Ruby opened the tin and the smell floated all the way to my nose and I opened my mouth to eat it. In real life I also opened my mouth. And then I drooled. A lot. 🐟💦",
      "When I woke up there was a small puddle next to my cone. Ruby wiped it up and said \"Aiyo, Samson, you flooding the house ah?\" I pretended it was somebody else's puddle. There is nobody else here, so it did not work.",
      "I feel very rested though. A good nap should leave a mark. Mine left a wet one. 😴🐾"
    ]
  },
  {
    "file": "32_proud_strut.png",
    "subject": "Look at Me Go! 😼✨",
    "paragraphs": [
      "Good morning, Grangie! ✨ Today I walked across the living room like I owned it. Chin up, chest out, tail high, cone shining like a crown. Because I do own it. Mostly.",
      "It started because I finished my whole breakfast in record time and Ruby clapped and said \"Wah, clever boy!\" A cat who hears \"clever boy\" must walk proudly afterwards. That is the rule. So I strutted from the kitchen to the sofa, and then from the sofa to your table, very slowly so everyone could see. 👑",
      "You looked up from your computer and said \"Yes, Samson, very handsome.\" I gave you a slow blink, which means \"I know, thank you.\" Then I sat down next to my basket like a celebrity resting after a parade.",
      "I might strut again after lunch. Talent like this should not be wasted. 😌🐾"
    ]
  },
  {
    "file": "33_karate_kick.png",
    "themes": ["energy"],
    "subject": "Samson the Karate Master 🥋",
    "paragraphs": [
      "HI-YAH! 🥋 Grangie, I have been training in secret. I tied an imaginary headband around my head and I am now a black belt in Cat-rate.",
      "My enemy today was the scary plastic bag that rustles by the kitchen door. It moved when the fan blew on it. I could not allow that. I stood on my back legs, made my fiercest face, and did a flying kick. 💥 The bag flew one whole step away. Victory!",
      "Ruby clapped and said I was like Bruce Lee but fluffier. Yati said \"Careful, later he kick me when I put the cream.\" Yati, I would never. Probably. A true master only fights plastic bags.",
      "I'm resting now, but my paws are ready if any bag tries anything again tonight. 🐾💪"
    ]
  },
  {
    "file": "34_melting_heat.png",
    "themes": ["hot"],
    "subject": "I Am Melting, Grangie 🫠☀️",
    "paragraphs": [
      "Grangie, today was so hot that I turned into a puddle of cat. 🫠 Singapore afternoon, sun on the window, no breeze in the corridor. I lay flat on the floor and spread out as far as my short legs would go.",
      "I tried every cool spot in the flat. The kitchen tiles: warm. The bathroom floor: a bit wet, not acceptable. Under the dining table: okay, but the sun found me there too. I could feel my fur getting floppy and my cone getting sticky. 🥵",
      "Ruby saw me and switched on the aircon in the bedroom and called my name. I have never moved so fast on such a hot day. I lay right under the cold air and let it blow on my tummy until I became a solid cat again. ❄️",
      "Thank you to whoever invented aircon. I would like to give them a lint roller massage. 🐾"
    ]
  },
  {
    "file": "35_snug_teacup.png",
    "themes": ["cozy"],
    "subject": "Just a Cat in a Cup ☕🐱",
    "paragraphs": [
      "Good afternoon, Grangie. ☕ Today I found the perfect seat. It's round, it's snug, and it fits me exactly. Well, almost exactly. My tail is hanging out the side. 🫖",
      "You left a big mug on the table and I decided it was mine. I climbed in bottom first and wiggled until I was comfy. My cone sat on the rim like a little yellow saucer. Ruby laughed and said \"Samson teh tarik!\" and took a photo.",
      "I don't know why people put drinks in cups when they could put cats in them instead. Cats are warmer and much more interesting. Also I don't spill, unless someone tries to move me.",
      "I'm still in the cup now, leaning against your basket. Please don't pour anything in. I am the drink. 😌🐾"
    ]
  },
  {
    "file": "36_lifting_dumbbells.png",
    "themes": ["energy"],
    "subject": "Getting Strong for Snack Time 🏋️",
    "paragraphs": [
      "Grangie, I've started going to the gym! 🏋️ Well, the gym is the living room floor, and the dumbbell is very tiny, but I am working very hard. Look at my face. That is the face of effort.",
      "I watched Ruby doing exercises with her video in the morning and I thought, if I get stronger, maybe I can open the treat cupboard myself. So I lifted. One. Two. Then I had a rest. Then I did three. My arms were shaking. My cone was sweating. 💦",
      "Yati walked past and said \"Wah, Samson want to become policeman also?\" No, Yati. I'm training so I can run away faster when it's cream time. But I didn't tell her that. 🤫",
      "I think I'm already a little bit stronger. Strong enough for a big dinner, anyway. Please tell Ruby I need extra protein. Fish protein. 🐟💪🐾"
    ]
  },
  {
    "file": "37_beach_holiday.png",
    "themes": ["hot"],
    "subject": "Greetings from Samson's Beach Club 🏖️",
    "paragraphs": [
      "Hello Grangie! 🏖️ I'm writing to you from my holiday. I put on my sunglasses, lay down on my striped towel, and had a coconut drink with a little umbrella in it. Very relaxing.",
      "Okay, the beach was actually the bathmat, and the sun was the patch of light near the window, and the coconut was Ruby's empty cup. But if you squint, it's exactly like Sentosa. 😎🥥",
      "I lay there for hours with my tummy up, listening to the waves. The waves were the washing machine, but they sounded very nice. Ruby came past and called me \"tai tai\" and asked if I wanted anything. I wanted fish. She said holiday is no fish. I said that sounds like a terrible holiday.",
      "Anyway, I hope you're having a nice day too. Wish you were here. You are here, actually. You're in the next room. Come and lie on the towel with me. 🌴🐾"
    ]
  },
  {
    "file": "38_pillow_kneading.png",
    "themes": ["cozy"],
    "subject": "Making Biscuits on Your Pillow 🥐",
    "paragraphs": [
      "Grangie, I've been very busy in the bakery today. 🥐 By bakery I mean your pillow, and by baking I mean kneading it with my paws while purring very loudly.",
      "Push with the left paw, push with the right paw. Left, right, left, right. The pillow got softer and softer and I got happier and happier. My eyes closed by themselves. There were little hearts floating around me. I could feel them. 💕",
      "Ruby came in to make the bed and said \"Samson, you making roti prata ah?\" I didn't stop. A good baker never stops in the middle. She waited until I finished, then fluffed the pillow, which undid all my hard work.",
      "That's okay. I'll make more biscuits tomorrow. It's my calling. 🐾"
    ]
  },
  {
    "file": "39_spicy_chili.png",
    "subject": "I Tried a Chili. Big Mistake. 🌶️🔥",
    "paragraphs": [
      "GRANGIE. 🔥 I have learned a very important lesson today and I want you to learn from my pain.",
      "Ruby was cooking sambal in the kitchen. It smelled strong and exciting, and there was a little red thing on the counter that fell on the floor. I thought it might be a special treat. I gave it a big lick. 🌶️",
      "Grangie, my mouth turned into a volcano. My eyes watered. My face went red. I think fire came out of my nose. I ran around in a circle and Ruby picked me up and gave me some water and said \"Aiyo, who ask you to eat chili!\" Nobody asked me. That was the problem.",
      "I'm okay now. I've decided chilies are not food. They are enemies in disguise. I'll stick to my smelly fish from now on, thank you very much. 🐟💧🐾"
    ]
  },
  {
    "file": "40_cash_counting.png",
    "subject": "Samson Is Rich Now 💸",
    "paragraphs": [
      "Grangie, I have big money news. 💸 I found a pile of paper on your table today and I've decided it belongs to me now. I counted it very carefully. I got to \"many\".",
      "I don't know exactly what money does, but I've seen you give it to people and they give you things back. So I have a plan. I'm going to use my money to buy a whole fish. A big one. And a new basket with a cushion. And more lint rollers. 🐟🧺",
      "Ruby saw me holding it and said \"Wah, Samson, you rich man now ah? Belanja me lunch.\" I said I'd think about it. Rich people have to be careful.",
      "Then you took it back and said it was receipts, not money. Grangie, I don't know what receipts are, but I still felt rich for about ten minutes. That counts. 😏🐾"
    ]
  },
  {
    "file": "41_freezing_scarf.png",
    "themes": ["cold"],
    "subject": "Brrr, the Aircon Got Me 🥶",
    "paragraphs": [
      "Dear Grangie, I'm writing to you from the North Pole. 🥶 Okay, it's the bedroom, but somebody set the aircon very low and I'm freezing.",
      "At first I liked it. Cool air on my fur, very nice. Then I stayed there too long and my whiskers went stiff and my toes got cold. I started shivering inside my cone. Ruby saw me and wrapped a little knitted scarf around me. 🧣",
      "I looked like an old uncle waiting for the bus in winter. Very serious, very wrapped up, slightly grumpy. Yati laughed so hard she had to sit down. I gave her my policewoman-is-not-funny face.",
      "Now I'm warm again, sitting on your table where the sun comes in. I might keep the scarf. It goes well with my cone, don't you think? 🐾❄️"
    ]
  },
  {
    "file": "42_fish_heist.png",
    "subject": "The Great Fish Heist 🐟🏃",
    "paragraphs": [
      "Grangie, I need to tell you something before Ruby does. 🐟 Today I may have committed a small crime.",
      "Ruby came home from the wet market with a bag of fish. She put it on the counter and turned around for just one second. ONE second, Grangie. The smell was so strong and so beautiful that my body moved by itself. I jumped up, grabbed a whole little fish in my mouth, and ran. 🏃",
      "I didn't get very far. My cone hit the kitchen door, and the fish was bigger than I thought, and Yati appeared like a policewoman from nowhere. 👮‍♀️ She caught me in the corridor with the evidence still in my mouth. I tried looking innocent. It didn't work.",
      "They took the fish back. But they gave me a small cooked piece later, so honestly I think crime pays a little bit. Don't tell them I said that. 🤫🐾"
    ]
  },
  {
    "file": "43_fish_pillow_hug.png",
    "subject": "Me and My Best Friend Fishy 🐟💕",
    "paragraphs": [
      "Grangie, I'd like to introduce you to my best friend. 💕 He's big, he's soft, he's orange, and he's shaped like a fish. His name is Fishy. I named him myself.",
      "Ruby found him at the shop and brought him home for me. He's almost as big as I am. I hugged him straight away and haven't let go much since. I wrap my paws around his tummy and rest my cone on his head and we nap together. 🐟",
      "Sometimes I bite his tail a little, just to check he's not real. He's never real. That's both a good thing and a bad thing. A real fish would be delicious, but then I'd have no best friend.",
      "Fishy says hi, by the way. He's very quiet but he means it. 🥰🐾"
    ]
  },
  {
    "file": "44_blowing_kiss.png",
    "subject": "Mwah! A Kiss for Grangie 😘",
    "paragraphs": [
      "Hi Grangie! 😘 This email comes with a very special delivery. Hold out your hand. Ready? MWAH! That's a kiss. It's flying to you right now.",
      "I learned to blow kisses from watching Ruby on the phone with her family. She always ends the call with \"mwah mwah\" and a big smile. So today I practised. Paw to mouth, then push it out. It's harder with a cone, but I believe in myself. 💋",
      "I blew one at you while you were working, and you didn't notice, so I blew another one. Then you looked up and smiled and said \"What are you doing, Samson?\" I was blowing kisses, Grangie. Obviously.",
      "Here's one more for good luck. Mwah! Catch it before it lands in your coffee. ❤️🐾"
    ]
  },
  {
    "file": "45_bubble_bath.png",
    "subject": "Bath Time Was a Crime 🛁😾",
    "paragraphs": [
      "Grangie, I'm writing to report a terrible injustice. 😾 Today I had a bath. A BATH. With water. And bubbles.",
      "I knew something was wrong when Yati came out of the bathroom with her sleeves rolled up and her policewoman face on. 👮‍♀️ I tried to hide behind the sofa but she caught me like she always does. Next thing I knew, I was sitting in a tub with bubbles on my head.",
      "I made my grumpiest face and kept it on the whole time. I wanted everyone to know I did not consent to this. Ruby said I looked like a little old grandpa in a hot spring. I did not find this funny. 🛁",
      "After, they dried me with a fluffy towel and I smelled like flowers instead of me. Flowers, Grangie! I've been rolling on the carpet ever since to get my real smell back. 😤🐾"
    ]
  },
  {
    "file": "46_banana_slip.png",
    "subject": "Ambushed by a Banana 🍌",
    "paragraphs": [
      "Grangie, I was attacked today. 🍌 By a banana peel. I didn't even see it coming.",
      "I was doing a small run from the kitchen to the living room, very fast, very elegant, and there was a banana peel on the floor where Ruby had dropped it. My front paw landed on it and my whole body went up into the air. Paws up, tail out, mouth open. I was flying for about one second. 😱",
      "I landed on my back with a little thump. My cone made a funny sound. Ruby rushed over and said \"Aiyo! Samson, okay or not?\" I was okay. But my dignity was not. I lay there for a while pretending I'd planned it.",
      "I've been glaring at bananas all afternoon. If you see one, please keep it away from my runway. 🐾"
    ]
  },
  {
    "file": "47_food_coma.png",
    "subject": "Food Coma, Do Not Disturb 😵🍽️",
    "paragraphs": [
      "Dear Grangie, I can't move. 😵 I ate too much and now I'm lying on the floor with my tummy out like a big round dumpling.",
      "Ruby gave me my smelly fishy dinner and I ate it all. Then there was some fish left on the plate from lunch, and somehow that also went into me. Then I licked the plate until only the bones were left. Now my tummy is so full my cone is resting on it like a shelf. 🍽️",
      "Ruby rubbed my tummy and said \"Wah, Samson, you eat until boom ah.\" Grangie, it was worth it. I'm not sorry. A greedy cat is a happy cat.",
      "I'll just lie here for a few hours and think about what I've done. Then maybe a little snack. 🐟😴🐾"
    ]
  },
  {
    "file": "48_big_sneeze.png",
    "themes": ["rain", "cold"],
    "subject": "AH-AH-AH-CHOO! 🤧",
    "paragraphs": [
      "Grangie! 🤧 I did the biggest sneeze in the history of cats today. It was so big my cone flew forward and back. My whole body shook.",
      "It happened when Ruby was dusting the shelf. Little fluffy bits came floating down into the sunshine and one went right up my nose. I felt it coming. Ah... ah... AH-CHOO! 💨 A tiny rain cloud came out. Ruby jumped. I jumped. Everyone jumped.",
      "Then I did two more small ones, achoo achoo, like little after-shocks. Ruby said \"Bless you, bless you, bless you.\" I felt very blessed by the end.",
      "I'm fine, don't worry. My nose is just very sensitive. It's the same nose that can smell fish from three rooms away, so it has to be powerful. 👃🐾"
    ]
  },
  {
    "file": "49_toilet_paper_mess.png",
    "subject": "It Wasn't Me (It Was the Toilet Paper) 🧻",
    "paragraphs": [
      "Grangie, before you go into the bathroom, I'd like to explain. 🧻 There was an accident. Involving the toilet roll. And me. But mostly the toilet roll.",
      "I was walking past and the end of the roll was hanging down, swinging a bit. It was asking for it. I touched it once. It came down a little. I touched it again. Then it was a game and I was winning, and suddenly the whole roll was unrolled all over the floor and wrapped around me like a mummy. 😳",
      "Yati found me sitting in the middle of it all with my eyes very big. She gave me the policewoman look. I gave her my \"I don't know how this happened\" look. Nobody believed me.",
      "They rolled most of it back up. It doesn't look as nice as before. I think it looks better with a bit of personality. 🐾"
    ]
  },
  {
    "file": "50_cheerleader.png",
    "subject": "Go Grangie Go! 📣",
    "paragraphs": [
      "GO GRANGIE GO! 📣🎉 Today I'm your cheerleader. I've got my pom-poms, I've got my moves, and I've got a lot of energy because I just had breakfast.",
      "I saw you sitting at your table working very hard on something with lots of numbers, and you made a tired sigh. So I decided you needed support. I jumped next to your basket, waved my paws, and cheered with my loudest meow. Give me an S! Give me an A! Give me an M! That's all I know. ✨",
      "You laughed and gave me a scratch behind the ears and said \"Okay, okay, I'll finish this.\" And you did! I think that was because of me. Ruby agreed. She said I'm a good motivator.",
      "Whatever you're doing today, Grangie, you can do it. I'll be cheering from the basket. 🏆🐾"
    ]
  },
  {
    "file": "51_pounce_ready.png",
    "subject": "Ready... Set... POUNCE! 🎯",
    "paragraphs": [
      "Grangie, I'm on a mission. 🎯 Look at me. Bum up. Wiggle wiggle. Eyes focused. Something is about to get pounced.",
      "The target was a fluff ball under the dining chair. It was just sitting there, being fluffy, thinking it was safe. I crouched down low, low, lower. My cone made it a bit tricky to hide but I was very quiet. Then I wiggled my bottom for exactly the right amount of time. 🍑",
      "POUNCE! I flew through the air and landed right on top of it. Then I looked under my paws and it was gone. It had stuck to my cone instead. Ruby laughed and pulled it off and said I'm a very good hunter, just slightly confused.",
      "I'm practising more pounces today. If you see me wiggling, please stand very still. 🐾"
    ]
  },
  {
    "file": "52_table_flip.png",
    "subject": "I Have Had ENOUGH 😤",
    "paragraphs": [
      "GRANGIE. 😤 I need to tell you about my bad moment today. It was not my finest hour.",
      "I wanted the treats. The treats were in the cupboard. The cupboard was closed. I meowed. Nobody came. I meowed louder. Ruby said \"Later, Samson.\" LATER? There is no later for treats, Grangie. There is only now.",
      "So I went to my little play table and I flipped it. Papers flew. A toy mouse went sailing. I stood there with my paws in the air like a very angry tiny lion. 🦁 It was very dramatic. Ruby came running and I think she was trying not to laugh.",
      "She gave me two treats to calm down. I was calm after that. Very calm. I'm sorry about the mess. I'll be more patient next time. Probably. 🙏🐾"
    ]
  },
  {
    "file": "53_hairbrush_karaoke.png",
    "subject": "Samson's Karaoke Night 🎤",
    "paragraphs": [
      "Grangie! 🎤🎶 Tonight I'm a superstar. I found Ruby's hairbrush and now it's my microphone, and I'm singing my greatest hits.",
      "Ruby put on her songs while she cleaned and I grabbed the brush and gave it everything. MEEEEOW, MEOW MEOW, MEEEEEEOW. My voice is very powerful, especially the high notes. I closed my eyes and felt the music in my cone. 🎵",
      "Yati covered her ears and said \"Aiyo, so loud!\" but I think she secretly enjoyed it. Ruby sang along with me. We sounded like the best duet in Singapore. Maybe the world.",
      "My next song is called \"Where Is My Fish Dinner\". It's a slow ballad. I'll perform it for you tonight at feeding time. 🐟🎶🐾"
    ]
  },
  {
    "file": "54_shrug.png",
    "subject": "Don't Look at Me 🤷",
    "paragraphs": [
      "Hi Grangie. 🤷 Something happened in the flat today and everyone keeps asking me about it. I have only one answer: I don't know.",
      "Ruby came home and found her slippers in different rooms. One in the kitchen. One in the bedroom. Both a little bit chewed on the corner. She looked at me. I looked at her. I lifted my paws and shrugged. Who knows how slippers move, Ruby? Maybe they walk at night. 🩴",
      "Yati asked \"Samson, you do this?\" with her policewoman eyes. I shrugged again. Very relaxed. A cat with nothing to hide. My whiskers were slightly guilty, but my face was strong.",
      "Anyway, it's a mystery. We may never know. Let's change the subject. How's your day? 😼🐾"
    ]
  },
  {
    "file": "55_popcorn_movie.png",
    "themes": ["cozy"],
    "subject": "Movie Night with Popcorn 🍿🎬",
    "paragraphs": [
      "Grangie, tonight was movie night! 🎬 Ruby put a cartoon on the TV and made a big bowl of popcorn, and I sat right next to it like a VIP.",
      "The movie had birds in it. Lots of birds. Flapping and tweeting all over the screen. I stared with my eyes very wide. I didn't blink once. I was completely hooked. 🐦",
      "The popcorn smelled very buttery and Ruby said cats don't eat popcorn. So I just held one piece very carefully in my paws, like a fancy snack, while I watched. I think I looked very cinema. 🍿",
      "I think I'd like movie night every night. Next time, can we watch a fish documentary? I'll bring my basket. 🐟🐾"
    ]
  },
  {
    "file": "56_alarm_snooze.png",
    "themes": ["cozy"],
    "subject": "Five More Minutes, Please ⏰😴",
    "paragraphs": [
      "Good morning, Grangie... ⏰ well, good morning to everyone except me. I'm still sleeping. This email was written with one eye closed.",
      "The alarm clock in your room went off this morning. RING RING RING. Very loud. Very rude. I was right next to it in my sleepy spot. I didn't even open my eyes. I just reached out my paw and smacked it. BONK. Silence. 😌",
      "Then I put my head back down on the floor and went back to sleep. My cone made a perfect pillow. I heard you laughing and saying \"Samson, you don't even have to wake up!\" Exactly, Grangie. That's why I'm so good at it.",
      "I'll wake up properly at breakfast time. Breakfast is my real alarm clock. 🐟😴🐾"
    ]
  },
  {
    "file": "57_wizard_magic.png",
    "subject": "Samson the Great Wizard 🧙✨",
    "paragraphs": [
      "Grangie, I have magical powers now. 🧙✨ I'm wearing a wizard hat with stars on it and I have a magic wand, and I'm ready to cast spells.",
      "My first spell was on the fridge. I waved my wand and said \"Fishium Openium!\" The fridge did not open. I think the fridge has strong protection. 🪄 Then I tried on Ruby. I waved my wand at her and she gave me a treat! The magic works on humans!",
      "Then I tried a spell on Yati to make her forget about cream time. I waved my wand very hard. She still remembered. Some people are immune to magic. Policewomen, mostly. 👮‍♀️",
      "Tomorrow I'm going to try a spell to make your computer show fish videos. Stand back. Wizard at work. ⭐🐾"
    ]
  },
  {
    "file": "58_sleepy_nightcap.png",
    "themes": ["cozy"],
    "subject": "Bedtime for Samson 🌙",
    "paragraphs": [
      "Goodnight Grangie. 🌙 I've put on my sleepy cap and I'm already half in dreamland. A bubble just came out of my nose, which means I'm almost asleep.",
      "Today was a long day of important cat work. I supervised breakfast, napped in three places, watched you type on your table, and chased one moth. That's a lot for a cat with short legs. 💤",
      "Ruby turned off the lights in the living room and whispered \"Goodnight, Samson\" and I gave her a sleepy blink. The flat is quiet now. The fan is going round. I can hear the cars far away on the road.",
      "I'll dream about fish and lint rollers and you. See you in the morning, at breakfast time sharp. 😴🐾"
    ]
  },
  {
    "file": "59_meditation.png",
    "subject": "Finding My Inner Peace 🧘",
    "paragraphs": [
      "Namaste, Grangie. 🧘 Today I'm very calm. I'm sitting with my eyes closed, paws on my knees, and my cone glowing softly like a sun. I'm meditating.",
      "When I wear the cone, I become very peaceful. I can't chase things as easily, so I chase thoughts instead. Today I thought about the sound of the fan, the smell of your coffee, and the feeling of the lint roller on my back. Ohhhhmmm. 🌸",
      "Ruby tiptoed past and whispered \"Shhh, Samson is doing yoga.\" I didn't open my eyes. That's how deep I was. Then the treat bag rustled in the kitchen and my eyes opened by themselves. Meditation is very hard.",
      "I'll try again tomorrow. Maybe after a snack. Peace and fish to you, Grangie. 🐟☮️🐾"
    ]
  },
  {
    "file": "60_finger_heart.png",
    "subject": "A Little Heart for You 🫶",
    "paragraphs": [
      "Grangie! 🫶 I learned a new trick. I watched Ruby doing it in her selfies and now I can do it too. It's a little heart with my paws. Look!",
      "It's harder for cats because we don't have proper fingers, but I squished my toes together and made it work. Then lots of tiny hearts started floating around my head. I think that's what happens when you really mean it. 💕",
      "I showed it to you while you were having lunch and you said \"Aww, Samson!\" and gave me a little piece of your fish. So now I know: a heart gets fish. This is very useful information. 🐟",
      "This heart is just for you, though. No fish needed. Okay, a little fish would be nice. But mainly love. ❤️🐾"
    ]
  },
  {
    "file": "61_pizza_feast.png",
    "subject": "Pizza Night (Mostly the Cheese) 🍕",
    "paragraphs": [
      "Grangie, last night there was pizza in the flat. 🍕 I want to tell you all about it because it was very exciting.",
      "The pizza came in a big flat box, which I also loved. When the box opened, the cheese smell filled the whole flat. I sat right next to Ruby and looked at her with my biggest eyes. I didn't blink for a full minute. 😋",
      "She said \"No, Samson, not for cats.\" Then, when nobody was looking, a little bit of cheese fell on the floor. It was an accident. A happy accident. I ate it so fast it barely touched the ground. Then I stretched it out like a long string and it was the best moment of my week.",
      "I've decided I would like pizza with fish on top. Ruby says that exists. My dream is real, Grangie. 🐟🍕🐾"
    ]
  },
  {
    "file": "62_grumpy_back_turn.png",
    "subject": "I'm Not Talking to Anyone 😒",
    "paragraphs": [
      "Hello Grangie. 😒 I'm writing to you with my back turned. Look at me over my shoulder. That's how upset I am.",
      "Today was a vet-check day. Yati put me in the carrier and took me outside. OUTSIDE, Grangie. With cars and noises and strange smells. 🚗 The vet poked me and looked in my ears and said I was a very good boy. I was not a good boy. I was a hostage.",
      "When I got home I sat facing the wall in the corner. Ruby tried to talk to me. I didn't turn around. You came and scratched my back and I still didn't turn around. But I purred a little bit by accident. Please ignore that.",
      "I'll forgive everyone by dinner time. If dinner is fishy. If it's not fishy, it might take until breakfast. 😾🐾"
    ]
  },
  {
    "file": "63_belly_laugh.png",
    "subject": "I Laughed Until I Rolled Over 🤣",
    "paragraphs": [
      "Grangie! 🤣 I laughed so hard today I fell over onto my back and couldn't get up for a while.",
      "Ruby was trying to put the bedsheet on the bed. She threw it up in the air and it came down on top of her, and she was walking around like a ghost saying \"Where is the corner? Where is the corner?\" I watched from the floor and it was the funniest thing I've ever seen. 👻",
      "I started laughing and rolling around with my paws in the air. My cone wobbled. My tummy shook. Ruby came out from under the sheet and saw me and started laughing too, and then we were both laughing on the floor.",
      "Sometimes life in the flat is better than TV. I'm still giggling now. 😹🐾"
    ]
  },
  {
    "file": "64_brain_freeze.png",
    "themes": ["hot", "cold"],
    "subject": "Ice Cream Attack! 🍦🥶",
    "paragraphs": [
      "OW OW OW, Grangie! 🥶 Something cold just hurt my head. I have learned a new thing today and it's called brain freeze.",
      "Ruby was eating an ice cream cone in the living room and she let me have one tiny lick, just to try. It was cold and sweet and creamy. I liked it a lot, so I took another lick. A bigger one. Then a much bigger one. 🍦",
      "Then my head went ZING. Like a cold lightning bolt between my ears. I squeezed my eyes shut and held my head and my whole body shook. Ruby laughed and said \"Aiyo, slowly lah, Samson!\" Slowly? Nobody told me ice cream had rules.",
      "I'm better now. I've decided ice cream is a beautiful but dangerous friend. Like Yati. 🍨🐾"
    ]
  },
  {
    "file": "65_giddy_excited.png",
    "themes": ["energy"],
    "subject": "I'm SO Excited I Could Burst 🤩",
    "paragraphs": [
      "Grangie Grangie Grangie! 🤩 I'm so excited I can barely type. My paws are clapping by themselves.",
      "Ruby told me she bought a new flavour of my smelly fishy food. A NEW one. Tuna AND salmon together. In one tin! I didn't know that was allowed. I've been bouncing around the flat all morning and I keep going to the kitchen to check if it's time yet. 🐟🐟",
      "It's not time yet. Ruby says it's for dinner. Dinner is SO far away, Grangie. I've already sat by my bowl four times. I've done my happy squeak. I've rubbed my cone on Ruby's legs. Nothing works. Time is very slow when you're excited.",
      "I'll tell you how it tastes tomorrow. I already know it will be the best day of my life. 🥳🐾"
    ]
  },
  {
    "file": "66_laser_chase.png",
    "themes": ["energy"],
    "subject": "The Red Dot Is Back 🔴",
    "paragraphs": [
      "Grangie, it's back. 🔴 The red dot. The little red light that runs across the floor and up the walls. I have been chasing it all evening.",
      "Ruby pressed the button on her little pen and there it was, sitting on the floor right in front of me. I crouched. It moved. I jumped. It moved again. I ran across the living room, slid on the floor, and bumped my cone into the sofa. Still no dot. 🏃💨",
      "This went on for a long time. I never caught it, but I came very close at least fifteen times. Ruby says nobody has ever caught the red dot. I say nobody has tried as hard as me.",
      "I'm lying on the floor now, panting a little, but happy. If you see the dot, please tell it I'll be ready tomorrow. 🐾"
    ]
  },
  {
    "file": "67_peeking_over_edge.png",
    "subject": "Peekaboo, Grangie! 👀",
    "paragraphs": [
      "Peekaboo! 👀 Can you see me, Grangie? I'm peeking over the edge of your table. Just my big eyes, my ears, and my cone, like a little sunflower coming up for air.",
      "I sat on the chair next to you while you were working and slowly, slowly lifted my head over the table top. I wanted to see what you were doing. Then I wanted you to notice me. So I stared. And stared. And stared. 🌻",
      "It took you about two minutes, and then you looked down and said \"Oh! Samson! How long you been there?\" Long enough, Grangie. Long enough. Then you laughed and picked me up and put me next to my basket where I belong.",
      "I'll peek again tomorrow. You won't know when. That's what makes it fun. 😼🐾"
    ]
  },
  {
    "file": "68_panic_scream.png",
    "subject": "The Vacuum Is Coming!!! 😱",
    "paragraphs": [
      "GRANGIE, HELP! 😱 I'm writing to you in a panic. The monster has come out of the cupboard again. The big loud one. The VACUUM.",
      "Ruby pulled it out this morning and I knew immediately what it meant. Then she switched it on. VRRRRRRRMMMMMM! My eyes went huge. My mouth fell open. I held my face with both paws like the scary painting. 😨",
      "I ran and hid under your table, right under your feet. You said \"Samson, it's just the vacuum,\" but Grangie, you don't understand. It eats things. It ate a sock once. I saw it.",
      "It's gone back to its cupboard now and I'm feeling a bit better. But I'm keeping one eye on that cupboard door. Forever. 👀🐾"
    ]
  },
  {
    "file": "69_rolling_zoomies.png",
    "themes": ["energy"],
    "subject": "Zoomies Gone Wild 🌀",
    "paragraphs": [
      "Grangie! 🌀 I had the zoomies today and they were so big that I ended up upside down. I'm still not sure which way is up.",
      "The cone came off for a little break this afternoon and my body just went. Kitchen, living room, bedroom, back to kitchen. Then I tried to turn a corner too fast and rolled right over, head over tail, paws everywhere. Little dust clouds came up. 💨",
      "I lay there on my back for a second with my eyes wide open, thinking \"Was that on purpose?\" Then I decided yes, it was a special move, and I did it again. Ruby cheered. Yati said \"This cat crazy already.\"",
      "The cone's back on and I'm calm now, like a gentleman. But inside I'm still rolling. 😹🐾"
    ]
  },
  {
    "file": "70_tired_panting.png",
    "themes": ["hot"],
    "subject": "Too Tired to Even Lie Down Properly 😮‍💨",
    "paragraphs": [
      "Dear Grangie, I'm exhausted. 😮‍💨 I'm lying flat on the floor with my tongue sticking out a bit. That's how hard I worked today.",
      "I chased a moth for a very long time. It flew up, I jumped up. It flew to the curtain, I ran to the curtain. It flew to the ceiling, I sat and glared at the ceiling for twenty minutes. Glaring is surprisingly tiring. 🦋",
      "Then I had to check on everyone in the flat. I followed Ruby to the kitchen, Yati to the door, and you to your table. Back and forth, back and forth. With my short legs, that's like running a marathon.",
      "I'm going to stay right here on the cool floor until dinner. Please bring it to me. I don't think I can walk. 🐟🐾"
    ]
  },
  {
    "file": "71_noodle_slurp.png",
    "themes": ["cozy"],
    "subject": "Slurp Slurp, Noodle Time 🍜",
    "paragraphs": [
      "Grangie, I tried to eat noodles today. 🍜 I don't know if cats are supposed to eat noodles, but nobody told me no fast enough.",
      "Ruby made a bowl of fishball noodles for lunch and put it down on the table for just a moment to get her chopsticks. The smell was incredible. Fish AND noodles! I stuck my face in and grabbed one long noodle and slurped. It went on forever. SSSSSLLLLURRRP. 😋",
      "Ruby came back and saw half a noodle hanging out of my mouth and the other half still in the bowl. She shouted \"SAMSON!\" and I slurped even faster. It was a good noodle.",
      "She gave me a fishball after that, cut up very small, so I think she's not too angry. I'm now a big fan of noodles. Please put them on the menu. 🐟🍜🐾"
    ]
  },
  {
    "file": "72_king_on_cushion.png",
    "subject": "All Hail King Samson 👑",
    "paragraphs": [
      "Greetings, my loyal Grangie. 👑 Today I'm the King of the Flat. I'm sitting on a red velvet cushion with a golden crown on my head and I'm accepting all compliments.",
      "I found the cushion on the sofa and decided it was my throne. Ruby said it was for decoration. I said I am decoration. Very royal decoration. I sat with my chin up and my tummy out and looked at everyone like a king looks at his people. 😌",
      "My royal orders for today: more fish at dinner. A lint roller massage every hour. Nobody is allowed to put cream on the king. Yati said \"Okay, Your Majesty\" and then put the cream on anyway. A king's life is very hard.",
      "You may visit the throne any time, Grangie. Bring snacks. 🐟👑🐾"
    ]
  },
  {
    "file": "73_exhausted_sigh.png",
    "subject": "It's Been a Long Day 😩",
    "paragraphs": [
      "Grangie... 😩 I'm so tired. I'm dragging my paws and sighing like an old uncle at the end of a long day.",
      "Today was too busy. In the morning there was a delivery man at the door, so I had to hide. Then Yati was doing cleaning, so I had to supervise. Then the neighbour's drilling started next door, so I had to be worried about it for an hour. 🔨",
      "By the afternoon my eyes were half closed and my tongue was out. I walked to your table so slowly Ruby thought I was sick. I wasn't sick. I just had no more energy. Being a cat is a full-time job.",
      "I'm going to lean on my basket now and sleep until dinner. Please wake me up only for fish. 🐟😴🐾"
    ]
  },
  {
    "file": "74_detective.png",
    "subject": "Detective Samson on the Case 🔍",
    "paragraphs": [
      "Grangie, I've opened an investigation. 🔍🕵️ I'm wearing my detective hat and holding my big magnifying glass. Nothing escapes me.",
      "The case: The Mystery of the Missing Treat. Yesterday there were treats in the treat bag. Today the treat bag is lighter. Somebody has been eating my treats, and it wasn't me. Well, it might have been me. But I need proof. 🧐",
      "I searched the kitchen floor. I found a crumb. I examined it closely. It was a rice grain. Then I checked under the sofa and found a hair tie, two coins, and one of my old toy mice. Not the treats, but a good haul.",
      "The case remains open. My main suspect is Yati. She's always suspicious. I'll keep watching her. 👮‍♀️🐾"
    ]
  },
  {
    "file": "75_phone_scrolling.png",
    "subject": "Just Checking My Phone 📱",
    "paragraphs": [
      "Hi Grangie. 📱 Today I'm lying on the floor looking at a phone with my serious face. Very busy. Very important. Don't disturb.",
      "Ruby left her phone on the floor and the screen lit up, and I decided to see what humans keep looking at all the time. I put my chin down next to it and stared. There were pictures of food. There were pictures of other cats. One cat had a funny hat. 😐",
      "I scrolled with my nose. The screen did something. Then a video of a fish swimming came on and I nearly tried to eat the phone. Ruby took it back very quickly and said \"No, Samson, phone not for you.\" Hmph.",
      "I understand now why you all look at phones so much. But I still think watching birds from the window is better. 🐦🐾"
    ]
  },
  {
    "file": "76_flower_bouquet.png",
    "subject": "Flowers for My Favourite Grangie 💐",
    "paragraphs": [
      "Grangie! 💐 These flowers are for you. I picked them myself. Well, I picked them from the vase on the dining table, but my heart was in it.",
      "I saw the pretty pink and orange flowers this morning and thought, these would look lovely on Grangie's table. So I carefully took a few out with my paws and my mouth. Some petals fell off. Some water spilled. But I got a nice bunch. 🌸",
      "Ruby found the wet table and gave me a look, but then she saw I was trying to bring them to you and said \"Aww, so sweet\" and put them in a little cup next to your computer. Teamwork!",
      "So when you sit down at your table today, look for my flowers. They mean I love you. And maybe they mean fish later, if you're feeling generous. 🌷🐟🐾"
    ]
  },
  {
    "file": "77_splat_flat.png",
    "subject": "Splat. I Am a Pancake Now 🥞",
    "paragraphs": [
      "Grangie, I'm a pancake. 🥞 I tried to jump from the sofa to your table today and it did not go to plan. I'm currently flat on the floor with all four paws out.",
      "I think the problem was my short munchkin legs. I looked at the jump, I wiggled my bum, I leapt with all my power, and then halfway there I realised I was not going to make it. SPLAT. Right on my tummy. My cone went bonk on the floor. 😣",
      "Ruby rushed over and checked me and said \"Aiyo, Samson, use the chair lah!\" I didn't want to use the chair. Chairs are for cats who can't fly. Apparently I am one of those cats.",
      "I'm okay, just a bit embarrassed. I'll use the chair tomorrow. Please don't tell anyone. 🙈🐾"
    ]
  },
  {
    "file": "78_superhero_flying.png",
    "themes": ["energy"],
    "subject": "Super Samson to the Rescue! 🦸",
    "paragraphs": [
      "Never fear, Grangie! 🦸 Super Samson is here! I'm wearing my red cape and flying through the flat to save the day.",
      "Today's emergency: a sock was stuck under the bed and Ruby couldn't reach it. I zoomed in, paws out, cape flying, and squeezed under the bed with my super short legs. My cone got a bit stuck, but superheroes don't give up. I pushed the sock out with my nose. 🧦",
      "Ruby clapped and said \"Wah, my hero!\" Yati said \"Hero also must take medicine later.\" Even superheroes have a policewoman, Grangie. That's life.",
      "If you ever need saving, just call my name. I'll fly to your table at once. Unless I'm napping. Then I'll fly a bit later. 💪🐾"
    ]
  },
  {
    "file": "79_mind_blown.png",
    "subject": "My Brain Just Exploded 🤯",
    "paragraphs": [
      "GRANGIE. 🤯 I just found out something that blew my mind and I need to share it immediately.",
      "I always thought the fishy food came from the cupboard. The cupboard makes it. That's what I believed for my whole life. But today Ruby came home with a big shopping bag and inside were the tins! The tins come from OUTSIDE! There's a place outside that has fish tins! 💥",
      "I sat there with my paws on my head and my mouth open for a long time. If there's a shop full of fish tins, why aren't we living there? Why do we live in a flat with no fish shop inside it? I have so many questions.",
      "Ruby said it's called a supermarket. I would like to visit it. Under very strict conditions. No Yati. 🐟🛒🐾"
    ]
  },
  {
    "file": "80_selfie_peace.png",
    "subject": "Selfie Time! ✌️📸",
    "paragraphs": [
      "Hi Grangie! ✌️📸 I took a selfie! Look at my wink. Look at my peace sign. I think I'm a natural.",
      "Ruby was taking selfies in the living room and I jumped up next to her and gave my best face. Then she let me hold the phone (she held it really, but I helped). Click! Click! We took about twenty photos. In every one, I'm the most handsome. 😉",
      "Ruby says she's going to send them to her family. So now I'm famous in another country. I'll need to practise my autograph. It's just a paw print. Very easy to do.",
      "I'll send you my best one. You can put it on your computer screen. Then I'll be there even when I'm napping. 💛🐾"
    ]
  },
  {
    "file": "81_cucumber_scare.png",
    "subject": "CUCUMBER!!! 🥒😱",
    "paragraphs": [
      "Grangie, I nearly died today. 😱 There was a CUCUMBER on the floor behind me. A cucumber! Just sitting there! Being green!",
      "I was eating my breakfast very peacefully and when I turned around, there it was. I don't know how it got there. I jumped straight up into the air, all four paws off the ground, and my cone flew up around my ears. I think I screamed a little bit. 🥒",
      "Ruby was laughing so hard in the kitchen doorway that I'm starting to suspect she knows something. She said \"Sorry, sorry, Samson, it fell from the bag.\" FELL, Grangie. Very suspicious.",
      "I've checked behind me every two minutes since then. If you see any vegetables lurking, please warn me first. 👀🐾"
    ]
  },
  {
    "file": "82_dizzy.png",
    "subject": "Everything Is Spinning 😵‍💫",
    "paragraphs": [
      "Grangie... 😵‍💫 the room is going round and round. There are little stars around my head. I think I spun too much.",
      "I was chasing my tail. It was going really well. I almost caught it maybe ten times. Each time it got away, I spun faster. Round and round and round. Then I stopped and the whole flat kept spinning without me. 🌀",
      "I tried to walk to my basket in a straight line and I went sideways into the sofa. Ruby picked me up and said \"Aiyo, drunk cat!\" I'm not drunk. I'm just very dedicated to my tail.",
      "I'll sit very still on your table for a while until the stars go away. I still haven't caught the tail. One day. ⭐🐾"
    ]
  },
  {
    "file": "83_fan_breeze.png",
    "themes": ["hot"],
    "subject": "Me and My Best Friend the Fan 🌬️",
    "paragraphs": [
      "Ahhh, Grangie. 🌬️ I've found my happy place. It's right in front of the little blue fan, with the wind blowing in my face and my ears flapping.",
      "It was another hot Singapore afternoon and Ruby put the fan on the floor in the living room. I sat right in front of it with my eyes closed. The breeze came through my fur and under my cone and it felt like the seaside. Not that I've been to the seaside. But I imagine it's like this. 🌊",
      "I opened my mouth a little to feel the wind on my tongue. Ruby said I looked like a dog in a car window. I am not a dog, Ruby. I am a refined cat enjoying the air.",
      "I'll be here all afternoon if you need me. Just follow the sound of the fan. 😌🐾"
    ]
  },
  {
    "file": "84_rainy_umbrella.png",
    "themes": ["rain", "cold"],
    "subject": "Rain, Rain, Go Away ☔",
    "paragraphs": [
      "Grangie, it rained today and I am not happy about it. ☔ Look at my face. That's my rainy day face.",
      "It started with big thunder. BOOM. I jumped. Then the rain came down so hard it splashed through the window gap and landed on my favourite windowsill spot. My spot! Wet! My fur got a few drops on it and my cone got splashed. 🌧️",
      "Ruby gave me a little umbrella to hold for a joke. I held it with a very grumpy expression. She laughed and took a photo. I did not laugh. A cat with wet whiskers has nothing to laugh about.",
      "The rain stopped in the evening and the flat smelled like wet leaves. I'm drying off on your table now, leaning on my basket. Please make the sun come back tomorrow. ☀️🐾"
    ]
  },
  {
    "file": "85_cheeky_giggle.png",
    "subject": "Hehehe, I Know a Secret 🤭",
    "paragraphs": [
      "Grangie... 🤭 hehehe. I'm holding my cheeks with my paws because I'm trying not to laugh. I know something you don't know.",
      "This morning I saw Ruby hiding a little packet behind the rice cooker. It's a new treat packet. A new one! She thinks I didn't see. But I see everything. I'm a cat. Watching is my main job. 👀",
      "Now every time she walks past the rice cooker I make my cheeky face and she says \"What? Why you smiling like that?\" And I just look at her. Hehe. She has no idea that I know.",
      "Don't tell her, Grangie. This is our secret. I'll let you know when I get the treats. 🤫🐾"
    ]
  },
  {
    "file": "86_blanket_burrito.png",
    "themes": ["cold", "cozy"],
    "subject": "Samson Burrito, Extra Fluffy 🌯",
    "paragraphs": [
      "Hi Grangie. 🌯 Today I'm a burrito. I'm wrapped up in the soft minty blanket from head to toe and only my face and cone are poking out.",
      "The aircon was on high and I was a bit cold, so I climbed onto the bed and started digging at the blanket. Ruby saw and wrapped me up in it like a big parcel. I felt like a precious present. Warm and snuggly and very, very sleepy. 😌",
      "You walked past and said \"Samson burrito!\" and patted my head through the blanket. It was perfect. I closed my eyes and purred so loudly the blanket was vibrating.",
      "I don't want to come out. Please deliver all meals to the burrito. Fish filling preferred. 🐟💤🐾"
    ]
  },
  {
    "file": "87_lazy_lounge.png",
    "subject": "Living My Best Lazy Life 😌",
    "paragraphs": [
      "Grangie, today I did nothing. 😌 Absolutely nothing. And it was wonderful.",
      "I lay on my back on the sofa with one paw behind my head and my tummy in the air, like a holiday uncle on a deckchair. I watched the ceiling fan go round. I listened to Ruby singing in the kitchen. I didn't move for two whole hours. 🛋️",
      "Yati came past and said \"Wah, this cat got life ah.\" Yes, Yati. I do. I have the best life. Food, naps, a sofa, and a Grangie with a lint roller. What more could a cat want?",
      "Tomorrow I plan to do even less. I'm getting very good at it. 😴🐾"
    ]
  },
  {
    "file": "88_scheming.png",
    "subject": "I Have a Plan... 😈",
    "paragraphs": [
      "Grangie... 😈 I have a plan. Look at my face. Look at my paws rubbing together. Something is about to happen.",
      "The plan is this: tonight, when Ruby opens the fridge to get the milk, I'll be waiting right next to her leg. When the door opens, I'll slip in my head and find the fish that I KNOW is in there. I smelled it this morning. It's on the second shelf. 🐟",
      "Step two: grab the fish. Step three: run very fast to my basket. Step four: eat the fish before Yati arrives in police mode. I've thought about this all day. It's a very good plan. 🗺️",
      "The only problem is my cone might get stuck in the fridge door. I'll work on that part. Wish me luck. I'll report back tomorrow. 🤫🐾"
    ]
  },
  {
    "file": "89_upside_down_pillows.png",
    "themes": ["cozy"],
    "subject": "Upside Down in the Pillow Fort 🙃",
    "paragraphs": [
      "Hi Grangie! 🙃 I'm writing to you upside down. My head is on the floor, my tail is in the air, and I'm surrounded by pillows. It's a very good way to see the world.",
      "Ruby took all the cushions off the sofa to clean it, and they ended up in a big pile. I dived straight into the middle. Then I rolled. Then somehow I ended up upside down with my cone resting on the floor and my paws sticking up. 🛋️",
      "Everything looks funny from here. The ceiling fan is under me. Ruby's feet are at the top. You're upside down too, Grangie, sitting at your table. You still look nice though.",
      "I'll turn the right way round eventually. For now, I'm very comfy. Please don't put the cushions back yet. 🐾"
    ]
  },
  {
    "file": "90_pirate.png",
    "subject": "Ahoy, Captain Samson! 🏴‍☠️",
    "paragraphs": [
      "AHOY, Grangie! 🏴‍☠️ I'm Captain Samson now, the fiercest pirate in all of Singapore. I have a pirate hat, an eye patch, and a shiny sword. Arrr!",
      "My ship is the laundry basket. My crew is Fishy, my fish pillow. My treasure is anything that smells of fish. Today I sailed across the living room and raided the kitchen for treasure. Arrr! 🦜",
      "Unfortunately, the coast guard caught me. The coast guard was Yati, of course. She took my sword (a chopstick) and put me back in my basket. Pirates always get caught by the policewoman in the end.",
      "But I'll be back on the high seas tomorrow. If you hear me shouting \"Arrr!\" from the laundry basket, that's just Captain Samson on patrol. 🐟⚓🐾"
    ]
  }
];

// ---------- Set 2 (queued behind set 1) ----------
// Set 1 = STORIES[0..SET1_COUNT-1] (the original 89). Set 2 is appended after them, so old
// indices in the 'order' property never change. Run appendNewStories() once after pasting.
const SET1_COUNT = 89;
const SET2_STORIES = [
  {
    "file": "s2/091_contented_face.png",
    "themes": [
      "cozy"
    ],
    "subject": "Ten Out of Ten, Would Purr Again 😌",
    "paragraphs": [
      "Grangie, today I reached maximum contentment. 😌 Breakfast was fishy, the sun was warm on your table, and you gave me three chin scratches without me even asking. I closed my eyes and smiled so wide my whiskers went sideways.",
      "Ruby asked what I was so happy about. I didn't tell her. A cat never reveals his secrets. (The secret was the fish.) 🐟"
    ]
  },
  {
    "file": "s2/092_big_eyes.png",
    "subject": "Did Somebody Say Tuna? 👀",
    "paragraphs": [
      "I was minding my own business in my basket when I heard it. The sound of a can. A small metal click from the kitchen. My eyes went so big and round that I think they took up my whole face. 👀",
      "I ran to the kitchen at top speed. It was a can of chickpeas. Chickpeas, Grangie! Who opens a can that isn't for me? I walked away very slowly so everybody could see how disappointed I was."
    ]
  },
  {
    "file": "s2/093_little_blep.png",
    "subject": "Oops, Forgot My Tongue Again 👅",
    "paragraphs": [
      "Today I did a blep. That's when my tongue pops out a tiny bit and I forget to put it back. 👅 I was sitting on your table, thinking deep thoughts, and it just stayed there.",
      "You laughed and took a picture. Ruby laughed too. I don't see what's so funny. It's very relaxing to let your tongue have a little vacation. I put it back eventually. Probably."
    ]
  },
  {
    "file": "s2/094_wink.png",
    "subject": "Just Between Us 😉",
    "paragraphs": [
      "Grangie, I have a secret to share, so I'm winking. 😉 This morning when Yati came by, I hid behind the sofa and she walked right past me. Right past! The policewoman did not catch me for once.",
      "Of course she found me ten minutes later because my tail was sticking out. But for ten whole minutes I was the greatest escape artist in Singapore. Don't tell her I told you."
    ]
  },
  {
    "file": "s2/095_open_mouth_surprise.png",
    "subject": "WHAT. Was. THAT?! 😱",
    "paragraphs": [
      "Something terrible happened today. The vacuum cleaner came out of the cupboard. Without warning! I made this face, Grangie. My mouth went wide open and my eyes nearly popped out. 😱",
      "I ran to the bedroom and stayed under the bed until the monster went back to sleep. Ruby said it was only cleaning. Cleaning what? It was roaring! I'm still a little bit shaken, so I'll need extra treats to recover."
    ]
  },
  {
    "file": "s2/096_unimpressed.png",
    "subject": "I Am Not Amused 😒",
    "paragraphs": [
      "Grangie, I want to file a complaint. 😒 Today my dinner was the plain kibble, not the smelly fish one. I sat in front of my bowl and gave it this look for a very long time, so everyone would understand.",
      "Nobody understood. Ruby just said, \"Eat your food, Samson.\" So I ate it, but I ate it in a very unimpressed way. Tomorrow I expect fish. That's all."
    ]
  },
  {
    "file": "s2/097_nose_booping.png",
    "subject": "Boop! Did You Feel That? 👃",
    "paragraphs": [
      "Today I tried a new game. I pushed my nose right up against your camera when you were on a video call. Boop! 👃 Suddenly the whole screen was just my nose and my chin.",
      "The people in the call laughed and said hello to me. I think I was the most important person in the meeting. You moved me back to my basket, but I'm sure they'll want me at the next one too."
    ]
  },
  {
    "file": "s2/098_puffed_cheeks.png",
    "subject": "Holding In a Very Big Sneeze 😤",
    "paragraphs": [
      "Grangie, I puffed my cheeks up today because I was holding in a sneeze. Ruby was dusting the shelf, and the dust came floating straight toward my nose. 😤",
      "I held it and held it, and my face got rounder and rounder like a pau. Then: ACHOO! The sneeze was so big I fell off the sofa cushion. Ruby said bless you. I said nothing and pretended it never happened."
    ]
  },
  {
    "file": "s2/099_starry_eyes.png",
    "subject": "I Have Seen Heaven and It Smells Like Fish ✨",
    "paragraphs": [
      "Today Ruby came home with a new packet of treats. The fishy kind. The very smelly kind. When she opened it, my eyes turned into two little stars. ✨✨",
      "I sat so nicely, Grangie. My best sitting ever. She gave me three, and I would have done anything for a fourth. I think I would even let Yati put my cone on without a fight. Maybe. Let's not test it."
    ]
  },
  {
    "file": "s2/100_laughing_closeup.png",
    "subject": "Hahaha, the Bird Fell Off the Branch 😹",
    "paragraphs": [
      "Grangie, I laughed so hard today. 😹 There was a pigeon on the corridor railing, puffing itself up to look important. Then the wind came and it wobbled and had to flap like crazy to stay on.",
      "I laughed so much my mouth opened all the way and you could see my little teeth. The pigeon looked at me through the window like it was my fault. It wasn't. It was the wind. But it was very funny."
    ]
  },
  {
    "file": "s2/101_chin_from_below.png",
    "themes": [
      "cozy"
    ],
    "subject": "The View From Down There 🙃",
    "paragraphs": [
      "Today I sat on the edge of your table and stretched my chin up as high as it would go. This is the official signal for \"chin scratches, please.\" 🙃",
      "You were busy typing, so I stretched higher. And higher. Eventually my whole fluffy chest was in front of your screen and you had no choice. Best chin scratches of the week. Persistence works, Grangie."
    ]
  },
  {
    "file": "s2/102_paws_on_glass.png",
    "subject": "Let Me In! Let Me In! 🐾",
    "paragraphs": [
      "Ruby closed the bedroom door today to fold the laundry, and I was on the wrong side. 🐾 So I stood up and pressed both paws against the glass panel and looked as sad as I could.",
      "It took exactly forty seconds before she opened it. I walked in, sniffed the laundry, and walked straight out again. I didn't need to go in. I just needed to know I could."
    ]
  },
  {
    "file": "s2/103_top_down_potato.png",
    "themes": [
      "cozy"
    ],
    "subject": "Loaf Mode: Activated 🥔",
    "paragraphs": [
      "Grangie, today I turned into a potato. 🥔 That's when I tuck all four paws under my body and become perfectly round. You looked down at me from your chair and laughed because all you could see was a stripy ball with ears.",
      "Being a potato is very serious work. You must not move. You must look slightly grumpy. I stayed like that for an hour on your table. Then I unloafed, stretched, and became a cat again. Just in time for dinner."
    ]
  },
  {
    "file": "s2/104_inverted_hello.png",
    "subject": "Hello From Upside Down! 🙃",
    "paragraphs": [
      "Hi Grangie! I'm saying hello upside down today. 🙃 I rolled onto my back on the sofa and let my head hang off the edge, so the whole flat looked like the ceiling was the floor.",
      "Everything is more interesting upside down. The fan looked like a flower, and Ruby walked on the ceiling. I stayed like that until the blood went to my head and I got a little dizzy. Worth it."
    ]
  },
  {
    "file": "s2/105_incoming_paw.png",
    "themes": [
      "energy"
    ],
    "subject": "High Five, Grangie! 🖐️",
    "paragraphs": [
      "Today I practiced my high five. 🖐️ I saw you do it with Ruby once and I think it's a very important human greeting. So when you held your hand near me, I lifted my paw and booped it. Pink toe beans and everything.",
      "You were so impressed you gave me a treat. So now I know high fives = treats. I'll be doing a lot of high fives from now on. Please keep the treats nearby."
    ]
  },
  {
    "file": "s2/106_over_shoulder.png",
    "subject": "Don't Mind Me, Just Supervising 👀",
    "paragraphs": [
      "Grangie, I saw you looking at me from across the room today, so I gave you my best over-the-shoulder look. 👀 Very mysterious. Like a movie star cat.",
      "Actually I was watching a lizard on the wall behind you. But you thought I was being dramatic for you, so I let you believe it. A little mystery is good for a relationship."
    ]
  },
  {
    "file": "s2/107_glass_squish.png",
    "subject": "Squished My Face on the Window 🫠",
    "paragraphs": [
      "Today I pressed my face against the sliding door so hard that my cheeks went flat. 🫠 There was a moth on the other side and I wanted to get as close as possible.",
      "Ruby said I left a nose print on the glass. Yes. That's my signature. Artists always sign their work. She cleaned it off, so I made another one. Art cannot be stopped."
    ]
  },
  {
    "file": "s2/108_side_peek.png",
    "subject": "I Can See You... 👁️",
    "paragraphs": [
      "Grangie, I'm hiding behind the door today. 👁️ Only half my face is showing. I'm sure nobody can see me.",
      "I was waiting for Yati, because I heard her shoes outside and I know what that means. Cone check. Medicine. Maybe a bath. So I hid. She found me in about three seconds. I need a better door."
    ]
  },
  {
    "file": "s2/109_yawn_closeup.png",
    "themes": [
      "cozy"
    ],
    "subject": "The Biggest Yawn in Singapore 🥱",
    "paragraphs": [
      "Today I did the biggest yawn of my whole life. 🥱 My mouth opened so wide you could see all the way to my breakfast. I even made a little squeaky noise at the end.",
      "You laughed and yawned too. Then Ruby yawned. Then I yawned again. Yawns are contagious, Grangie. I started a yawn chain in the whole flat, and then I went to sleep. Mission complete."
    ]
  },
  {
    "file": "s2/110_fisheye_face.png",
    "subject": "Very Close, Very Curious 🔍",
    "paragraphs": [
      "Grangie, your phone was lying on the table today, so I put my face right up close to see what was inside. 🔍 The camera was on, and suddenly my nose looked enormous and my eyes looked like two big moons.",
      "I've decided that's the handsome cat who lives in your phone. He copies everything I do. I'll keep an eye on him. He looks suspicious."
    ]
  },
  {
    "file": "s2/111_sandwich.png",
    "themes": [
      "cozy",
      "cold"
    ],
    "subject": "I Am the Filling 🥪",
    "paragraphs": [
      "Today Ruby put two sofa cushions on top of each other and I squeezed right in between them. 🥪 She said I was a Samson sandwich. I said nothing because I was busy being warm and squished.",
      "It's the best way to nap. Soft on top, soft on the bottom, and a cozy cat in the middle. Nobody is allowed to eat this sandwich, though. Especially not Yati."
    ]
  },
  {
    "file": "s2/112_mushroom_hat.png",
    "subject": "Tiny Mushroom Gentleman 🍄",
    "paragraphs": [
      "Grangie, I found my true calling. I'm a mushroom. 🍄 Ruby put a little red hat on me for a picture, and I sat very still on the floor like I was growing there.",
      "Mushrooms don't have to do anything. They just sit. I'm very good at that. I sat so well that I fell asleep, and Ruby said it was the most mushroom thing she'd ever seen."
    ]
  },
  {
    "file": "s2/113_round_balloon.png",
    "subject": "Too Much Dinner, I'm a Balloon Now 🎈",
    "paragraphs": [
      "I ate a very big dinner today. Fish, then more fish, then a few crunchy treats for dessert. 🎈 Afterwards I lay on my back on the floor and felt like a big round balloon.",
      "Ruby rubbed my tummy, but only a little, because I warned her with one paw. I might float away, Grangie. If you see a stripy balloon going past the window, please wave."
    ]
  },
  {
    "file": "s2/114_ice_cube_cuddle.png",
    "themes": [
      "hot"
    ],
    "subject": "Hugging an Ice Cube Because It's SO Hot 🧊",
    "paragraphs": [
      "Grangie, it was so hot today. 🥵 The floor was warm, my fur was warm, even my cone felt warm. Ruby dropped an ice cube on the floor by accident and I hugged it like a best friend. 🧊",
      "It was cold on my tummy and very slippery. It kept sliding away and I kept chasing it. In the end it turned into a little puddle and I was sad. Ice cubes don't last. Please send more."
    ]
  },
  {
    "file": "s2/115_tornado.png",
    "themes": [
      "energy"
    ],
    "subject": "Samson the Spinning Tornado 🌪️",
    "paragraphs": [
      "Today I chased my tail. 🌪️ I didn't plan it. It just appeared behind me and looked very suspicious. So I spun around to get it, and it ran away, so I spun faster.",
      "Ruby said I looked like a little tornado. I spun until I fell over. Then I lay on the floor and the whole room kept spinning without me. I never caught my tail. Next time, tail. Next time."
    ]
  },
  {
    "file": "s2/116_steamer_dumpling.png",
    "themes": [
      "cozy",
      "cold"
    ],
    "subject": "I'm a Dim Sum Today 🥟",
    "paragraphs": [
      "Grangie, I found a new bed today. It's a round bamboo basket from the kitchen. Ruby said it's for steaming dumplings, but it fits me perfectly, so now it's a cat basket. 🥟",
      "I curled up inside and a little dumpling-shaped cushion sat on my head. Ruby said I was the cutest char siew pau she'd ever seen. Please don't steam me. I prefer just being warm."
    ]
  },
  {
    "file": "s2/117_snail_shell.png",
    "themes": [
      "rain",
      "cold"
    ],
    "subject": "Slow Day, Snail Mode 🐌",
    "paragraphs": [
      "Today was a very slow day. 🐌 I moved from my basket to the sofa. Then from the sofa to the floor. Then I curled up into a spiral like a snail and stayed there.",
      "You asked if I was okay. I was fine, Grangie. I was just taking my time. Snails never hurry and they always get there in the end. Wherever \"there\" is. Probably the food bowl."
    ]
  },
  {
    "file": "s2/118_pocket_cat.png",
    "subject": "Small Enough to Fit in Your Pocket 👖",
    "paragraphs": [
      "Grangie, I have good news. I'm small enough to fit in a pocket. 👖 Well, a big pocket. Ruby's old jeans were on the floor and I crawled inside the back pocket. Mostly my head fit.",
      "Now I'd like you to carry me everywhere in your pocket. To the shops, to the office, to the kitchen. Especially the kitchen. I'll be very quiet. Mostly."
    ]
  },
  {
    "file": "s2/119_shopping_bags.png",
    "subject": "Retail Therapy Was a Success 🛍️",
    "paragraphs": [
      "Grangie, I went shopping today! 🛍️ Well, Ruby went shopping and I helped unpack. There were three bags. The red one had toilet rolls. The yellow one had vegetables. The blue one had... CAT FOOD. 🐟",
      "I was so happy I walked around with my nose in the blue bag the whole time. Then I sat inside the yellow bag, because empty bags are the best part of shopping."
    ]
  },
  {
    "file": "s2/120_polite_bow.png",
    "subject": "Thank You for the Treats 🙇",
    "paragraphs": [
      "Today Ruby gave me my favorite treat, so I did a little bow to say thank you. 🙇 I tucked my paws in and lowered my head very politely, like a proper gentleman cat.",
      "Ruby was so touched she gave me another one. Grangie, I think I've discovered something important. Good manners lead to more treats. I'll be bowing a lot more."
    ]
  },
  {
    "file": "s2/121_waiter.png",
    "subject": "Table for One, Madam? ☕",
    "paragraphs": [
      "Good morning, Grangie! Today I'm your waiter. ☕ I've brought you a cup of coffee and a slice of strawberry cake on a tray. Please don't ask how I carried it. Cats have their ways.",
      "As your waiter, I must ask for a tip. I accept fish, chin scratches, and lint roller massages. I'll be waiting right here in my basket on your table. No rush. (Please rush.)"
    ]
  },
  {
    "file": "s2/122_dessert_decision.png",
    "subject": "Cake or Donut? A Very Hard Question 🤔",
    "paragraphs": [
      "Grangie, I had a very difficult decision today. 🤔 There was strawberry cake on one side and a chocolate donut on the other. Ruby said I can't eat either of them. But I'm allowed to think about them, aren't I?",
      "I thought for a very long time. I put my paw on my chin like a professor. In the end I chose... the fish in my bowl. Because it was actually for me. A wise cat knows what's really on his menu."
    ]
  },
  {
    "file": "s2/123_secret_agent.png",
    "subject": "Agent Samson, On a Secret Mission 🕵️",
    "paragraphs": [
      "Grangie, this is top secret. 🕵️ Today I'm Agent Samson. I wore my detective hat and coat and hid behind the bedroom door to watch the kitchen.",
      "My mission was to find out where Ruby hides the treats. I watched for an hour. Mission result: top cupboard, left side. Unfortunately I can't reach it. Mission continues tomorrow. Please burn this email after reading."
    ]
  },
  {
    "file": "s2/124_paperwork_overload.png",
    "subject": "Too Much Paperwork, Send Help 📚",
    "paragraphs": [
      "Grangie, I've been working so hard today. 📚 You left a big pile of papers on the table, so I decided to help you sort them. I carried them. I sat on them. I knocked some on the floor so you'd have fewer.",
      "I was sweating from all the work. You picked them up and said, \"Samson, these were in order.\" Well, now they're in a new order. Samson order. You're welcome."
    ]
  },
  {
    "file": "s2/125_orchestra_conductor.png",
    "subject": "Maestro Samson Conducts the Morning 🎵",
    "paragraphs": [
      "Today I'm a conductor. 🎵 Every morning the flat plays its own music. The fridge hums. The fan whirrs. Your keyboard goes clickety-clack. The birds outside sing. And I'm in charge of all of it.",
      "I waved my paw and the kettle whistled right on cue. Ruby clapped. I bowed. Tomorrow's concert starts at breakfast time. Front-row seats are reserved for fish."
    ]
  },
  {
    "file": "s2/126_window_cleaner.png",
    "themes": [
      "hot"
    ],
    "subject": "Samson's Sparkly Window Service ✨",
    "paragraphs": [
      "Grangie, I started a cleaning business today. ✨ Ruby was cleaning the windows, so I put on my apron and helped. My job was to put my nose on the glass right after she wiped it.",
      "She said I was making it dirtier. I said I was checking that it's clean. Nose testing is very important. The windows are now sparkly and also have about twelve tiny nose prints. Full service."
    ]
  },
  {
    "file": "s2/127_photographer.png",
    "subject": "Say Cheese! (Or Fish) 📸",
    "paragraphs": [
      "Today I'm the photographer! 📸 You're always taking pictures of me, so it was my turn. I sat behind your phone on the table and stared at you very hard.",
      "Say fish, Grangie! I didn't actually press any buttons because my paws are too fluffy. But I'm sure I took a beautiful picture with my eyes. It's in my memory, and it's my favorite one."
    ]
  },
  {
    "file": "s2/128_painter.png",
    "subject": "An Artist Is Never Understood 🎨",
    "paragraphs": [
      "Grangie, I've become a painter. 🎨 I wore my red beret and made a masterpiece. Well, I walked across Ruby's drawing paper with wet paws after stepping in my water bowl. Same thing.",
      "It's called \"Paw Prints at Sunset.\" Ruby didn't like it at first, but now it's stuck on the fridge. I think that means it's in a gallery. I'm a famous artist now."
    ]
  },
  {
    "file": "s2/129_liquid_sofa_cat.png",
    "themes": [
      "hot"
    ],
    "subject": "Melted on the Sofa, Do Not Disturb 🫠",
    "paragraphs": [
      "Grangie, it's so hot today that I've melted. 🫠 I'm lying across the arm of the sofa with my legs hanging down on both sides, like spilled ice cream.",
      "Ruby asked me to move so she could sit down. I gave her this look and stayed exactly where I was. When it's this hot, a cat must not be moved. Please send the fan in my direction."
    ]
  },
  {
    "file": "s2/130_shrimp_sleep.png",
    "themes": [
      "rain",
      "cold"
    ],
    "subject": "Curled Up Like a Little Prawn 🦐",
    "paragraphs": [
      "Today I curled up into the roundest ball ever. 🦐 Nose touching my tail, paws tucked in, eyes shut tight. Ruby said I looked like a little prawn. A prawn that snores.",
      "It was raining outside and the flat was cool and quiet, perfect for being small and round. I slept for three hours. I don't remember anything, which means it was a very good nap."
    ]
  },
  {
    "file": "s2/131_grooming_leg_up.png",
    "subject": "Bath Time, Please Look Away 🛁",
    "paragraphs": [
      "Grangie, please don't look. 🛁 I'm doing my bath. That's when I lift one leg straight up in the air and lick all the tricky bits. It's very elegant, even though Ruby says I look like a ballerina doing yoga.",
      "When my cone is off I can finally reach everything, so I take my time. Yati came by and I froze with my leg in the air. She said, \"Cone back on, Samson.\" She always knows."
    ]
  },
  {
    "file": "s2/132_forgot_tongue.png",
    "subject": "My Tongue Got Stuck Out 😛",
    "paragraphs": [
      "Something silly happened today. I was licking my paw, then I heard a noise in the kitchen, and I looked up so fast that I forgot to put my tongue back. 😛",
      "I sat there with big surprised eyes and my tongue just hanging out. You laughed so hard you had to put your cup down. I still don't know what the noise was. I hope it was fish."
    ]
  },
  {
    "file": "s2/133_sink_cat.png",
    "themes": [
      "hot"
    ],
    "subject": "The Sink Is My Swimming Pool 🚰",
    "paragraphs": [
      "Grangie, the bathroom sink is the coolest place in the flat. 🚰 It's smooth, it's round, and it's exactly cat-shaped. On hot days I curl up in it and the cold porcelain feels lovely on my tummy.",
      "Ruby wanted to brush her teeth, but the sink was busy. She had to brush her teeth in the kitchen. Sorry, Ruby. First come, first served."
    ]
  },
  {
    "file": "s2/134_wall_gecko.png",
    "subject": "There's a Cicak on the Wall! 🦎",
    "paragraphs": [
      "GRANGIE! There's a cicak on the wall! 🦎 A little gecko, right near the ceiling, just sitting there like he owns the place. I've been watching him for two hours.",
      "I chattered at him. I wiggled my bottom. He didn't move. Then he went chk-chk-chk at me, like he was laughing. I'll get him one day. For now, I'm keeping a very close eye on that cicak."
    ]
  },
  {
    "file": "s2/135_grass_hunter.png",
    "themes": [
      "energy"
    ],
    "subject": "The Fierce Jungle Hunter 🌿",
    "paragraphs": [
      "Grangie, today I was a tiger in the jungle. 🌿 Ruby brought home a little pot of cat grass and put it on the floor. I hid behind it with my most dangerous eyes.",
      "I was hunting Ruby's feet. When they walked past, I pounced! Then I ate some of the jungle. Cat grass is delicious. Very fierce, very crunchy. The tiger is now napping."
    ]
  },
  {
    "file": "s2/136_bird_chatter.png",
    "themes": [
      "hot"
    ],
    "subject": "Ek-Ek-Ek! The Bird Is Back 🐦",
    "paragraphs": [
      "Grangie, the little brown bird came back to the tree outside the window today! 🐦 I sat on the windowsill and made my special bird noise. Ek-ek-ek-ek! My mouth went all funny and my tail twitched.",
      "The bird sang back at me. I think we're friends now. Or enemies. It's hard to tell with birds. Either way, I watched him all morning while the sun was shining. Best TV ever."
    ]
  },
  {
    "file": "s2/137_zoomies.png",
    "themes": [
      "energy"
    ],
    "subject": "3 a.m. Zoomies, Sorry Not Sorry 💨",
    "paragraphs": [
      "Grangie, I have a confession. 💨 Last night at three o'clock in the morning, I got the zoomies. I ran from the bedroom to the kitchen to the living room and back again. Thump thump thump thump.",
      "Ruby woke up and said, \"Samson, WHY?\" I don't know why. My legs just needed to run. Then I lay down and fell asleep immediately, very satisfied. Ruby didn't. Sorry, Ruby."
    ]
  },
  {
    "file": "s2/138_scratching_post.png",
    "themes": [
      "energy"
    ],
    "subject": "Scratch, Scratch, Ahhh, That's Better 🪵",
    "paragraphs": [
      "Today I gave my scratching post a big hug and scratched it really hard. 🪵 It's the best feeling, Grangie. Stretch out long, dig in your claws, and scratch scratch scratch.",
      "Then I climbed up to my bubble bed on top and looked down at everyone. From up there I can see your table, the kitchen and the window. King of the castle. 👑"
    ]
  },
  {
    "file": "s2/139_paper_bag.png",
    "themes": [
      "cozy",
      "rain"
    ],
    "subject": "This Bag Is Mine Now 🛍️",
    "paragraphs": [
      "Grangie, a paper bag arrived today. 🛍️ Ruby put it on the floor for just one second, and I was inside it before she could blink. Now it's my house.",
      "It's crinkly, it's cozy and nobody can see me in here. Except my tail, which is sticking out. Ruby said I'll have to come out eventually. I don't think so. I'm going to live here forever. Or until dinner."
    ]
  },
  {
    "file": "s2/140_box_bottom.png",
    "subject": "If It Fits, I Sits (Mostly) 📦",
    "paragraphs": [
      "Grangie, a box came today! 📦 I jumped straight in. Unfortunately, the box was a bit too small, so only my bottom fit. My front half and tail were hanging out.",
      "But the rule is: if it fits, I sits. And my bottom fits. So I sat. Ruby laughed so much she couldn't take a picture straight. Big box next time, please."
    ]
  },
  {
    "file": "s2/141_rain_window.png",
    "themes": [
      "rain",
      "cold"
    ],
    "subject": "Watching the Rain Come Down 🌧️",
    "paragraphs": [
      "It's raining today, Grangie. 🌧️ Big drops sliding down the window, and the sky is all gray. I sat on the windowsill and watched them for a very long time.",
      "The rain sounds like a hundred tiny cats tapping on the glass. It made the whole flat cool and sleepy. I watched until my eyes got heavy, then I went and curled up in my basket next to you. Rainy days are thinking days."
    ]
  },
  {
    "file": "s2/142_glass_bowl.png",
    "themes": [
      "hot"
    ],
    "subject": "I Fit in the Fruit Bowl 🥣",
    "paragraphs": [
      "Grangie, I found the perfect bed today. 🥣 Ruby took the oranges out of the big glass bowl on the table, and I jumped right in and curled up.",
      "It's round and cool and just my size. Ruby said, \"That's for fruit.\" I said, \"I'm a fruit now.\" A stripy, fluffy fruit. She let me stay. The oranges are now on the counter, feeling left out."
    ]
  },
  {
    "file": "s2/143_plant_mischief.png",
    "subject": "The Plant Fell Over All By Itself 🪴",
    "paragraphs": [
      "Grangie, I need to tell you about the plant. 🪴 It fell over. By itself. I was just sitting next to it with my paw out, and then it was on the floor and there was soil everywhere.",
      "I have no idea how it happened. Ruby looked at me, then at the plant, then at me again. I smiled my most innocent smile. She's still not sure it was me. Neither am I. Probably the wind."
    ]
  },
  {
    "file": "s2/144_tissue_thief.png",
    "themes": [
      "energy"
    ],
    "subject": "I Pulled Out All the Tissues, Oops 🧻",
    "paragraphs": [
      "Today I discovered that the tissue box has endless tissues. 🧻 You pull one out, and another one pops up. Pull that one, another one! It's magic, Grangie.",
      "I pulled out maybe thirty before Ruby caught me. There were tissues all over the floor like snow. She said, \"Samson!\" I looked at her with a tissue in my mouth. It wasn't my fault. The box kept giving them to me."
    ]
  },
  {
    "file": "s2/145_curtain_climber.png",
    "themes": [
      "energy"
    ],
    "subject": "Climbing Mount Curtain ⛰️",
    "paragraphs": [
      "Grangie, I climbed the curtain today! ⛰️ All the way up, claw over claw, like a mountaineer. I got about halfway, then looked down and realized I didn't have a plan for getting back.",
      "I just hung there, very still, with big eyes. Ruby had to come and rescue me. She said, \"Not again, Samson.\" Again? I don't remember doing it before. (I do.)"
    ]
  },
  {
    "file": "s2/146_paper_shredder.png",
    "themes": [
      "energy"
    ],
    "subject": "I Made Confetti! 🎉",
    "paragraphs": [
      "Grangie, I helped with recycling today. 🎉 There was an old newspaper on the floor, and I shredded it into a hundred tiny pieces with my claws and teeth. It was the best fun.",
      "Paper flew everywhere, like a party. I rolled around in it. Ruby came in and gasped. I think she was impressed by how much work I'd done. Then she got the broom. Party's over."
    ]
  },
  {
    "file": "s2/147_laundry_hide.png",
    "themes": [
      "cozy",
      "cold"
    ],
    "subject": "Hiding in the Warm Laundry 🧺",
    "paragraphs": [
      "Grangie, Ruby brought the laundry in from the drying rack today and dumped it on the bed. 🧺 It was warm and smelled like sunshine, so I burrowed right under the towel.",
      "She couldn't find me for ten minutes. Then she picked up the towel and there I was, peeking out. She said I'm not supposed to be in the clean laundry. But it's the coziest place in the flat. Now the clean laundry has a bit of Samson fur on it. That's a bonus."
    ]
  },
  {
    "file": "s2/148_keyboard_occupier.png",
    "themes": [
      "cozy"
    ],
    "subject": "Sorry, Your Laptop Is Mine Now 💻",
    "paragraphs": [
      "Grangie, your laptop was warm and you weren't using it, so I lay on it. 💻 Right on the keyboard. It's the best heated bed.",
      "When you came back there were about four hundred letter g's on the screen. Gggggggggg. I think I wrote you a letter. It means \"I love you, and please move your laptop somewhere I can't sleep on it.\" (Just kidding. Don't move it.)"
    ]
  },
  {
    "file": "s2/149_cupboard_peek.png",
    "subject": "Who's in the Cupboard? Me! 🚪",
    "paragraphs": [
      "Grangie, the cupboard door was open a little bit today, so I squeezed inside. 🚪 It was dark and quiet, with blankets and boxes. A perfect secret hideout.",
      "Ruby walked past and I peeked out through the gap. She jumped! Then she laughed and said I was a cupboard monster. I'm not a monster. I'm a cupboard explorer. There's a big difference."
    ]
  },
  {
    "file": "s2/150_sock_thief.png",
    "subject": "The Sock Bandit Strikes Again 🧦",
    "paragraphs": [
      "Grangie, I stole a sock today. 🧦 A white one with red stripes. It was on the floor near Ruby's shoes, and it was looking at me.",
      "I picked it up in my mouth and walked around the flat with it, very proud. Ruby followed me and said, \"Give it back, Samson.\" I hid it under the sofa. Now she only has one sock. The sock bandit wins again."
    ]
  },
  {
    "file": "s2/151_tape_paw.png",
    "subject": "Help, the Tape Got Me! 🩹",
    "paragraphs": [
      "Grangie, I was attacked today. 🩹 By tape. Ruby was wrapping a parcel, and I wanted to help, so I poked the roll of tape with my paw. It stuck. I shook my paw. It stayed stuck.",
      "I made a face of total shock. Ruby laughed and peeled it off very gently. I've decided tape is my enemy now. I will never trust it again. I'll be watching the parcel very closely."
    ]
  },
  {
    "file": "s2/152_broken_vase.png",
    "subject": "I Didn't Do It (I Did It) 🏺",
    "paragraphs": [
      "Grangie, I need to tell you something. 🏺 The blue and white vase with the pink flowers is now in a few pieces on the floor. There's water everywhere. I was sitting next to it when it happened.",
      "I looked up at the ceiling and tried to look innocent. Ruby didn't believe me. I got a little talk about the table not being a playground. I'm very sorry. I'll be extra good for the rest of the week. Or the day. Let's say the day."
    ]
  },
  {
    "file": "s2/153_please_carry_me.png",
    "subject": "Up! Up! Pick Me Up! 🙌",
    "paragraphs": [
      "Grangie, today I really wanted to be carried. 🙌 I stood up on my back legs and reached up with both paws and meowed my loudest meow.",
      "When you picked me up I put my head on your shoulder and purred. From up there I can see everything, and I don't have to use my short legs. Can I be carried every day? Please?"
    ]
  },
  {
    "file": "s2/154_forehead_kiss.png",
    "themes": [
      "cozy"
    ],
    "subject": "Forehead Kisses Are the Best Kisses 😚",
    "paragraphs": [
      "Grangie, this morning you gave me a forehead kiss. 😚 Right between my ears. I closed my eyes and leaned into it, and my whole body went soft.",
      "I know I sometimes pretend I don't like kisses. But I do. Especially forehead ones. Especially from you. Please don't tell Ruby I said this. I have a reputation to protect. 💛"
    ]
  },
  {
    "file": "s2/155_hold_finger.png",
    "themes": [
      "cozy"
    ],
    "subject": "I'm Holding Your Finger, Don't Go 🤝",
    "paragraphs": [
      "Today I held your finger with both paws, Grangie. 🤝 You were scratching my chin and tried to stop, so I grabbed your finger and hugged it.",
      "That means \"don't stop.\" It also means \"I love you.\" Mostly it means \"don't stop.\" You laughed and kept scratching. That's the right answer. 💛"
    ]
  },
  {
    "file": "s2/156_waiting_at_door.png",
    "subject": "Waiting for You by the Door 🚪",
    "paragraphs": [
      "Grangie, you went out today, and I waited by the front door the whole time. 🚪 Okay, not the whole time. I had a nap and a snack in the middle. But I came back to the door and waited properly.",
      "When I heard your keys jingle, my ears went straight up. Then you walked in and I pretended I was just passing by. Very casual. But I was so happy you were home."
    ]
  },
  {
    "file": "s2/157_breakfast_in_bed.png",
    "themes": [
      "cozy",
      "cold"
    ],
    "subject": "Breakfast in Bed, Like a King 🍳",
    "paragraphs": [
      "Grangie, today I had breakfast in bed. 🍳 Ruby made eggs and toast for herself and brought a tray to bed. I climbed under the blanket next to her and sat right in front of the tray like it was mine.",
      "She gave me one tiny piece of egg. It was delicious. I think every morning should start this way. Warm blanket, soft pillow, eggs. Please tell Ruby I'll expect this daily."
    ]
  },
  {
    "file": "s2/158_daisy_for_mum.png",
    "subject": "A Flower for You, Grangie 🌼",
    "paragraphs": [
      "Grangie, I picked a flower for you. 🌼 It's a daisy. I found it in the vase Ruby brought home and I very carefully took it out with my teeth.",
      "I'm holding it up for you now. It's a bit chewed at the bottom, but that's how you know it came from me. Thank you for looking after me, and for all the lint roller rubs. This flower is for you. 💛"
    ]
  },
  {
    "file": "s2/159_head_massage.png",
    "themes": [
      "cozy"
    ],
    "subject": "Head Massage = Instant Melt 💆",
    "paragraphs": [
      "Grangie, your head massages are the best in the world. 💆 Today you rubbed the top of my head with your fingers and I melted completely. My eyes closed. My ears went flat. I started purring like a motorbike.",
      "Then you brought out the lint roller and rolled it down my back, and I nearly fainted from happiness. I'd give this massage parlor five stars. I'll be back tomorrow. And the day after."
    ]
  },
  {
    "file": "s2/160_tucked_in_bed.png",
    "themes": [
      "cold",
      "cozy"
    ],
    "subject": "Tucked In and Toasty 🛏️",
    "paragraphs": [
      "Grangie, tonight Ruby tucked me into bed with a little blanket, right up to my chin. 🛏️ The aircon was on and the room was chilly, but I was snug as a dumpling.",
      "I closed my eyes and purred until I fell asleep. Goodnight, Grangie. Sweet dreams. I'll dream about fish, as usual."
    ]
  },
  {
    "file": "s2/161_lap_cat.png",
    "themes": [
      "cozy",
      "rain"
    ],
    "subject": "Your Lap Is My Favorite Place 🛋️",
    "paragraphs": [
      "Today I climbed onto your lap and stayed there for two hours, Grangie. 🛋️ You wanted to get up for a drink, but I was asleep. And the rule is, you can't move when the cat is asleep. Everybody knows that.",
      "You're very soft and very warm. Better than the sofa. Better than my basket. Maybe even better than the bubble bed. Thank you for being my favorite cushion."
    ]
  },
  {
    "file": "s2/162_slipper_guardian.png",
    "subject": "Guardian of the Slippers 🥿",
    "paragraphs": [
      "Grangie, I have a new job. 🥿 I'm guarding your slippers. I sat next to them by the door all afternoon so nobody could steal them.",
      "Nobody did. Probably because I was so fierce. When you came to put them on, I gave you a look like, \"You're welcome.\" They're a little warm because I sat on one. That's a free service."
    ]
  },
  {
    "file": "s2/163_kopitiam.png",
    "themes": [
      "rain"
    ],
    "subject": "Kopi-O at the Kopitiam, Please ☕",
    "paragraphs": [
      "Grangie, today I went to the kopitiam! ☕ Well, I imagined it while Ruby told me about her lunch. I sat at a round marble table with a cup of kopi, watching the uncles read the newspaper.",
      "I didn't drink the kopi, of course. Cats don't drink coffee. I just sniffed it and looked important. Then I ordered fish ball noodles, extra fish balls, no noodles. The auntie said that's not on the menu. I said it should be."
    ]
  },
  {
    "file": "s2/164_kaya_toast.png",
    "subject": "Kaya Toast Makes Me So Happy 🍞",
    "paragraphs": [
      "Grangie, Ruby had kaya toast for breakfast today, and the smell made me so happy. 🍞 Butter, toast and sweet kaya. I sat right next to her plate and smiled my biggest smile.",
      "I didn't get any, because Ruby said it's not cat food. But I smelled it a lot. Smelling counts as half eating. I think I ate half a kaya toast with my nose. Delicious."
    ]
  },
  {
    "file": "s2/165_durian_discovery.png",
    "subject": "What IS That Smell?! 🤢",
    "paragraphs": [
      "GRANGIE. Something terrible happened today. 🤢 Ruby brought home a big spiky fruit called durian. She opened it in the kitchen and a smell came out that knocked my whiskers backward.",
      "My eyes went wide and I backed away very slowly. Everyone in the flat said it was delicious. I don't believe them. I love smelly food, but even I have limits. I'm sleeping in the bedroom tonight with the door shut."
    ]
  },
  {
    "file": "s2/166_mrt_commuter.png",
    "subject": "Samson Takes the MRT 🚇",
    "paragraphs": [
      "Grangie, I took the MRT today! 🚇 Okay, I watched a video of it on your phone. But in my imagination I wore a little backpack and held the strap, and I stood very nicely while the train went whoosh.",
      "I would have tapped my card, but my paw is too fluffy. Next stop: the fish market. Please mind the gap. And please mind the cat."
    ]
  },
  {
    "file": "s2/167_market_shopper.png",
    "subject": "Wet Market Morning 🐟",
    "paragraphs": [
      "Grangie, Ruby went to the wet market this morning and I went in my imagination. 🐟 I had a little red basket and I walked past the vegetables, past the carrots and the bok choy, straight to the fish stall.",
      "The fish uncle had a whole row of shiny fish. I put the vegetables in my basket to be responsible. But my heart was with the fish. Ruby came home with some, and now my heart is very happy."
    ]
  },
  {
    "file": "s2/168_leaf_umbrella.png",
    "themes": [
      "rain"
    ],
    "subject": "My Leaf Umbrella Works Great ☔",
    "paragraphs": [
      "Grangie, it rained so hard today! ☔ Big heavy Singapore rain, the kind that sounds like a drum. I imagined I went outside with a giant leaf as my umbrella and stood in the puddles, nice and dry.",
      "Really, I watched from the window, under my blanket, which was even drier. But I was brave in my heart. Rainy days are perfect for cuddles and naps. Stay dry, Grangie! 🌧️"
    ]
  },
  {
    "file": "s2/169_hdb_window.png",
    "themes": [
      "hot"
    ],
    "subject": "Watching the Neighborhood From My Window 🏢",
    "paragraphs": [
      "Grangie, today I spent the whole morning at the window, watching our neighborhood. 🏢 The block across the road, the trees, the uncle walking his dog, the auntie with her shopping trolley.",
      "I know everyone's routine now. The bird comes at nine. The garbage truck comes at ten. I'm the official neighborhood watch cat. Nothing happens here without me knowing about it."
    ]
  },
  {
    "file": "s2/170_astronaut.png",
    "themes": [
      "energy"
    ],
    "subject": "Samson in Space! 🚀",
    "paragraphs": [
      "Grangie, today I went to SPACE! 🚀 I put on my astronaut suit and floated past the stars. Earth was right below me, big and blue. I waved at you from up there.",
      "In space there's no gravity, so food floats. A fish could float right into my mouth! That's my dream. Then Ruby called me for dinner and I came straight back to Earth. Space is great, but dinner is better."
    ]
  },
  {
    "file": "s2/171_mountaineer.png",
    "themes": [
      "energy"
    ],
    "subject": "I Climbed a Mountain (The Sofa) 🏔️",
    "paragraphs": [
      "Grangie, I climbed a mountain today! 🏔️ It was very tall and very steep. Okay, it was the back of the sofa. But it was a mountain to me, and I carried my backpack the whole way.",
      "At the top I looked out at the whole flat and shouted, \"I did it!\" (It came out as a meow.) The view was beautiful. You were waving from your table. I waved back. Then I came down for a snack."
    ]
  },
  {
    "file": "s2/172_snorkeler.png",
    "themes": [
      "hot"
    ],
    "subject": "Snorkeling With the Fishies 🐠",
    "paragraphs": [
      "Grangie, today I went snorkeling! 🐠 In my dreams, anyway. It was a hot afternoon, and I fell asleep on the cool floor and dreamed I was swimming in the sea with goggles on.",
      "There were orange fish everywhere. I didn't eat them, because we were friends. I just swam next to them and blew bubbles. When I woke up, I was very hungry. Dream fish don't count."
    ]
  },
  {
    "file": "s2/173_camping.png",
    "themes": [
      "cozy",
      "cold"
    ],
    "subject": "Camping Out Under the Stars 🏕️",
    "paragraphs": [
      "Grangie, I went camping tonight! 🏕️ Ruby put a blanket over two chairs and made a tent in the living room. She put a little lamp next to it, and I crawled right inside.",
      "It was dark and cozy, and I could see the lamp glowing. I pretended I was in the forest with the stars above me. Camping is great. No mosquitoes, and my food bowl is right there."
    ]
  },
  {
    "file": "s2/174_fishing.png",
    "themes": [
      "hot"
    ],
    "subject": "I Caught a Fish! (Almost) 🎣",
    "paragraphs": [
      "GRANGIE! I went fishing today! 🎣 Well, Ruby waved my fish toy on a stick, and I imagined I was sitting on a jetty with a straw hat and a fishing rod. Then the fish jumped!",
      "I nearly caught it. I really did. It was right there, splashing. Then it got away. But I'm very proud of myself. Tomorrow I'll catch it for sure. Then we can have fish for dinner. Mostly me."
    ]
  },
  {
    "file": "s2/175_snail_rider.png",
    "subject": "Riding a Snail, Full Speed Ahead 🐌",
    "paragraphs": [
      "Grangie, today I rode a snail! 🐌 He was very friendly and had a big smile. I sat on his shell and shouted, \"Faster! Faster!\"",
      "He didn't go faster. He's a snail. But I had a lovely time anyway, waving at everyone we passed. We traveled about one meter in the whole afternoon. It was the best slow adventure ever."
    ]
  },
  {
    "file": "s2/176_gardening.png",
    "themes": [
      "hot"
    ],
    "subject": "Samson the Gardener 🌻",
    "paragraphs": [
      "Grangie, I'm a gardener now! 🌻 Ruby bought a sunflower in a pot and put it by the window. I helped her water it with a little watering can. Mostly I watched the water come out, because water is very interesting.",
      "The sunflower is taller than me already. I sit next to it every morning to check it's growing. I'm a very good gardener. I haven't eaten a single leaf. Yet."
    ]
  },
  {
    "file": "s2/177_butterfly_nose.png",
    "subject": "A Butterfly Landed on My Nose! 🦋",
    "paragraphs": [
      "GRANGIE! A butterfly came to visit today! 🦋 It flew in through the window and landed right on the tip of my nose. A yellow one!",
      "I went completely cross-eyed trying to look at it. I didn't move a whisker because I didn't want to scare it away. After a while it flew off out the window. I think it was saying hello. Best day ever."
    ]
  },
  {
    "file": "s2/178_paper_airplane.png",
    "themes": [
      "energy"
    ],
    "subject": "Wheee! I'm Flying! ✈️",
    "paragraphs": [
      "Grangie, I flew today! ✈️ Ruby folded a paper airplane and threw it across the room, and I chased it. When it landed I lay on top of it and pretended I was flying.",
      "In my imagination I flew over the whole of Singapore. Over our block, over the sea, over the fish market. Wheee! I landed back on the floor with a crumpled plane under my tummy. Ruby says she'll make another one."
    ]
  },
  {
    "file": "s2/179_toy_train.png",
    "subject": "All Aboard the Samson Express! 🚂",
    "paragraphs": [
      "Choo choo, Grangie! 🚂 Today I'm a train driver. I'm wearing my blue conductor's hat and driving the Samson Express. All aboard!",
      "The first stop is the food bowl. The second stop is the scratching post. The last stop is my basket on your table, where I'll sit and watch you work. Tickets cost one chin scratch. Please have your ticket ready."
    ]
  },
  {
    "file": "s2/180_free_at_last.png",
    "themes": [
      "energy"
    ],
    "subject": "THE CONE IS OFF!!! 🎉",
    "paragraphs": [
      "GRANGIE!!! THE CONE IS OFF!!! 🎉 My soft yellow flower cone is lying on the floor, and I'm FREE! I jumped so high in the air I nearly touched the ceiling!",
      "I ran around the flat three times. I licked my paws. I scratched my ear with my back foot, which I haven't done in ages. It was glorious. 🌀",
      "Yati will probably put it back on later. She always does. But right now, at this very moment, I'm a free cat. Happiest day ever! 🐾"
    ]
  }
];
Array.prototype.push.apply(STORIES, SET2_STORIES);

// ---------- Public entry points ----------

/** One-time setup: shuffle order, reset state, create watchdog + first send trigger. */
function setup() {
  const p = props_();
  if (!p.getProperty('order')) {
    const order = shuffle_(STORIES.map(function (_, i) { return i; }));
    p.setProperties({ order: JSON.stringify(order), nextIndex: '0', sentLog: '[]' });
  }
  ScriptApp.getProjectTriggers().forEach(function (t) {
    if (t.getHandlerFunction() === 'watchdog') ScriptApp.deleteTrigger(t);
  });
  ScriptApp.newTrigger('watchdog').timeBased().everyDays(1).atHour(6).nearMinute(0).inTimezone(TZ).create();
  scheduleNext();
  Logger.log('Setup done. Next send: ' + p.getProperty('nextSendAt'));
}

/** Sends the welcome email once. */
function sendWelcome() {
  const p = props_();
  if (p.getProperty('welcomeSent')) { Logger.log('Welcome already sent.'); return; }
  const html = WELCOME.htmlParagraphs.map(function (h) { return '<p>' + h + '</p>'; }).join('\n');
  const text = WELCOME.htmlParagraphs.map(stripHtml_).join('\n\n');
  sendMail_(TO, BCC, WELCOME.subject, WELCOME.file, html, text);
  p.setProperty('welcomeSent', new Date().toISOString());
}

/** Sends the next story only to Gabriel with [TEST] prefix. Does not mark as sent. */
function sendTestToGabriel() {
  const s = isBirthday_() ? BIRTHDAY_STORY : pickStory_();
  if (!s) { Logger.log('No stories left.'); return; }
  sendStory_(s, GABRIEL, '', '[TEST] ');
}

/** Trigger handler: sends today's story, then schedules tomorrow. */
function sendDaily() {
  const lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    const p = props_();
    const today = todayKey_();
    if (p.getProperty('lastSentDate') !== today) {
      if (isBirthday_()) {
        if (p.getProperty('birthdaySentYear') !== today.slice(0, 4)) {
          sendStory_(BIRTHDAY_STORY, TO, BCC, '');
          p.setProperty('birthdaySentYear', today.slice(0, 4));
          logSent_(BIRTHDAY_STORY.file);
        }
        p.setProperty('lastSentDate', today);
      } else {
        const s = pickStory_();
        if (s) {
          sendStory_(s, TO, BCC, '');
          p.setProperty('nextIndex', String(Number(p.getProperty('nextIndex') || 0) + 1)); // informational count
          p.setProperty('lastSentDate', today);
          logSent_(s.file);
        } else {
          notifyRunOut_();
          return; // stop: no more scheduling
        }
      }
    }
  } finally {
    lock.releaseLock();
  }
  scheduleNext();
}

/** Deletes pending sendDaily triggers and creates a one-off trigger at a random time tomorrow (START_HOUR-END_HOUR SGT, i.e. 07:00-12:00). */
/** Schedules the next sendDaily. Pass fixedIso (e.g. '2026-10-13T08:00:00+08:00') for a one-off time; otherwise random tomorrow 07:00–12:00 SGT. */
function scheduleNext(fixedIso) {
  ScriptApp.getProjectTriggers().forEach(function (t) {
    if (t.getHandlerFunction() === 'sendDaily') ScriptApp.deleteTrigger(t);
  });
  if (!peekNext_() && !hasUpcomingBirthday_()) { notifyRunOut_(); return; }
  var at;
  if (fixedIso) {
    at = new Date(fixedIso);
  } else {
    const tomorrow = new Date(Date.now() + 24 * 3600 * 1000);
    const ymd = Utilities.formatDate(tomorrow, TZ, 'yyyy-MM-dd');
    const minutes = START_HOUR * 60 + Math.floor(Math.random() * (END_HOUR - START_HOUR) * 60);
    const hh = ('0' + Math.floor(minutes / 60)).slice(-2), mm = ('0' + (minutes % 60)).slice(-2);
    at = new Date(ymd + 'T' + hh + ':' + mm + ':00+08:00');
  }
  ScriptApp.newTrigger('sendDaily').timeBased().at(at).create();
  props_().setProperty('nextSendAt', Utilities.formatDate(at, TZ, 'yyyy-MM-dd HH:mm') + ' SGT');
}

/** Daily ~06:00 safety net: reschedule if the chain broke. */
function watchdog() {
  const p = props_();
  if (p.getProperty('ranOutNotified')) return;
  const pending = ScriptApp.getProjectTriggers().some(function (t) { return t.getHandlerFunction() === 'sendDaily'; });
  if (pending || p.getProperty('lastSentDate') === todayKey_()) return;
  // No trigger and nothing sent today: schedule a random time later today.
  const now = new Date();
  const ymd = todayKey_();
  const minutes = START_HOUR * 60 + Math.floor(Math.random() * (END_HOUR - START_HOUR) * 60);
  let at = new Date(ymd + 'T' + ('0' + Math.floor(minutes / 60)).slice(-2) + ':' + ('0' + (minutes % 60)).slice(-2) + ':00+08:00');
  if (at <= now) at = new Date(now.getTime() + 5 * 60 * 1000);
  ScriptApp.newTrigger('sendDaily').timeBased().at(at).create();
  p.setProperty('nextSendAt', Utilities.formatDate(at, TZ, 'yyyy-MM-dd HH:mm') + ' SGT (watchdog)');
}

/**
 * Run ONCE after pasting a version with new stories. Appends every story index that is not yet
 * in 'order' (shuffled, set by set) to the END of 'order'. Leaves nextIndex, sentLog, nextSendAt,
 * welcomeSent and triggers alone. Running it again finds nothing new and changes nothing.
 * If Samson had already run out and stopped, it clears ranOutNotified and schedules the next send.
 */
function appendNewStories() {
  const lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    const p = props_();
    const order = JSON.parse(p.getProperty('order') || '[]');
    if (!order.length) { Logger.log('No queue yet: run setup() instead.'); return; }
    const have = {};
    order.forEach(function (i) { have[i] = true; });
    const missing = STORIES.map(function (_, i) { return i; }).filter(function (i) { return !have[i]; });
    if (!missing.length) {
      Logger.log('Nothing to add: all ' + STORIES.length + ' stories are already queued.');
      return;
    }
    const added = shuffle_(missing.filter(function (i) { return setOf_(i) === 1; }))
      .concat(shuffle_(missing.filter(function (i) { return setOf_(i) === 2; })));
    p.setProperty('order', JSON.stringify(order.concat(added)));
    Logger.log('Added ' + added.length + ' stories to the end of the queue. Total queued: ' +
      (order.length + added.length) + '. Unsent: ' + unusedStories_().length + '.');
    if (p.getProperty('ranOutNotified')) {
      p.deleteProperty('ranOutNotified');
      scheduleNext();
      Logger.log('Samson had run out; restarted. Next: ' + p.getProperty('nextSendAt'));
    }
  } finally {
    lock.releaseLock();
  }
}

/** Reshuffle after adding new stories: clears queue state (keeps welcomeSent), then runs setup(). */
function resetQueue() {
  const p = props_();
  ['order', 'nextIndex', 'sentLog', 'ranOutNotified'].forEach(function (k) { p.deleteProperty(k); });
  // setup() shuffles and schedules a random tomorrow; we override to 8am Tue 13 Oct if still ahead.
  setup();
  const first = new Date('2026-10-13T08:00:00+08:00');
  if (Date.now() < first.getTime()) {
    scheduleNext('2026-10-13T08:00:00+08:00');
    Logger.log('Queue reset: ' + STORIES.length + ' stories. First send fixed: 2026-10-13 08:00 SGT.');
  } else {
    Logger.log('Queue reset: ' + STORIES.length + ' stories shuffled. Next: ' + p.getProperty('nextSendAt'));
  }
}

/** Handy: log current state. */
function showStatus() {
  const p = props_().getProperties();
  Logger.log(JSON.stringify(p, null, 2));
}

// ---------- Helpers ----------

function props_() { return PropertiesService.getScriptProperties(); }

function todayKey_() { return Utilities.formatDate(new Date(), TZ, 'yyyy-MM-dd'); }

function isBirthday_() {
  const md = Utilities.formatDate(new Date(), TZ, 'M-d');
  return md === BIRTHDAY.month + '-' + BIRTHDAY.day;
}

/** True if the birthday story hasn't been sent this year yet (keeps scheduling alive only for it). */
function hasUpcomingBirthday_() { return false; } // stop entirely when daily stories run out

/** Stories in shuffled order that have never been sent (scans sentLog, so nothing repeats). */
function unusedStories_() {
  const p = props_();
  const order = JSON.parse(p.getProperty('order') || '[]');
  const sent = {};
  JSON.parse(p.getProperty('sentLog') || '[]').forEach(function (e) { sent[e.file] = true; });
  return order.map(function (i) { return STORIES[i] ? Object.assign({ set: setOf_(i) }, STORIES[i]) : null; })
    .filter(function (s) { return s && !sent[s.file]; });
}

/** 1 for the original stories, 2 for stories appended after SET1_COUNT. */
function setOf_(i) { return i < SET1_COUNT ? 1 : 2; }

/** Next unused story in shuffled order (no weather); used for scheduling checks and tests. */
function peekNext_() {
  const u = unusedStories_();
  return u.length ? u[0] : null;
}

/** Current Singapore weather from Open-Meteo (no key). Returns {temp, code} or null on failure. */
function fetchWeather_() {
  try {
    const url = 'https://api.open-meteo.com/v1/forecast?latitude=1.35&longitude=103.82' +
      '&current=temperature_2m,weather_code&timezone=Asia%2FSingapore';
    const res = UrlFetchApp.fetch(url, { muteHttpExceptions: true });
    if (res.getResponseCode() !== 200) return null;
    const cur = JSON.parse(res.getContentText()).current || {};
    if (typeof cur.temperature_2m !== 'number' || typeof cur.weather_code !== 'number') return null;
    return { temp: cur.temperature_2m, code: cur.weather_code };
  } catch (e) {
    Logger.log('fetchWeather_ failed: ' + e);
    return null;
  }
}

/** Maps weather to theme tiers (best first), or null for "no preference". WMO codes. */
function desiredThemes_(w) {
  if (!w) return null;
  const c = w.code;
  const rainy = (c >= 51 && c <= 67) || (c >= 80 && c <= 82) || c >= 95; // drizzle, rain, showers, thunder
  if (rainy) return [['rain', 'cold'], ['cozy']];
  if (w.temp >= 32 || (c <= 1 && w.temp >= 30)) return [['hot']];          // scorching or clear & very warm
  if (w.temp < 26 || c === 3 || c === 45 || c === 48) return [['cozy', 'cold']]; // cool / overcast / fog
  return null;
}

/** Picks today's non-birthday story: weather-matched unused story if any, else next shuffled unused. */
function pickStory_() {
  const all = unusedStories_();
  if (!all.length) return null;
  // Finish the oldest set first: weather only chooses among unsent stories of the earliest unsent set.
  const curSet = Math.min.apply(null, all.map(function (s) { return s.set; }));
  const unused = all.filter(function (s) { return s.set === curSet; });
  const w = fetchWeather_();
  const tiers = desiredThemes_(w);
  if (tiers) {
    for (let t = 0; t < tiers.length; t++) {
      const want = tiers[t];
      const matches = unused.filter(function (s) {
        return (s.themes || []).some(function (x) { return want.indexOf(x) !== -1; });
      });
      if (matches.length) {
        const s = matches[Math.floor(Math.random() * matches.length)];
        Logger.log('Weather ' + JSON.stringify(w) + ' -> ' + want.join('/') + ' -> ' + s.file);
        return s;
      }
    }
  }
  Logger.log('Weather ' + JSON.stringify(w) + ' -> no match, shuffled ' + unused[0].file);
  return unused[0];
}

/** Handy: log what the weather picker would choose right now (sends nothing, marks nothing). */
function testWeatherPick() {
  const w = fetchWeather_();
  Logger.log('Weather: ' + JSON.stringify(w) + ' themes: ' + JSON.stringify(desiredThemes_(w)));
  const s = pickStory_();
  Logger.log('Would pick: ' + (s ? s.file + ' — ' + s.subject : 'none'));
}

function logSent_(file) {
  const p = props_();
  const log = JSON.parse(p.getProperty('sentLog') || '[]');
  log.push({ date: todayKey_(), file: file });
  p.setProperty('sentLog', JSON.stringify(log));
}

function notifyRunOut_() {
  const p = props_();
  if (p.getProperty('ranOutNotified')) return;
  MailApp.sendEmail({
    to: GABRIEL,
    subject: 'Samson has run out of stickers 🐾',
    body: 'All ' + STORIES.length + ' daily stories have been sent to Grangie. ' +
          'Samson has stopped sending. Add new stickers and stories to Code.gs, then run setup() again ' +
          '(after clearing the "order", "nextIndex" and "ranOutNotified" script properties).',
    name: SENDER_NAME
  });
  p.setProperty('ranOutNotified', new Date().toISOString());
}

function sendStory_(s, to, bcc, subjectPrefix) {
  const html = s.paragraphs.map(function (t) { return '<p>' + escapeHtml_(t) + '</p>'; }).join('\n') +
    '\n<p>' + escapeHtml_(SIGN_OFF).replace(', ', ',<br>') + '</p>';
  const text = s.paragraphs.join('\n\n') + '\n\n' + SIGN_OFF.replace(', ', ',\n');
  sendMail_(to, bcc, subjectPrefix + s.subject, s.file, html, text);
}

function sendMail_(to, bcc, subject, file, innerHtml, text) {
  const blob = fetchImage_(file);
  const htmlBody =
    '<div style="font-family:Georgia,serif;font-size:17px;line-height:1.7;color:#333;max-width:600px;margin:auto">' +
    '<p style="text-align:center"><img src="cid:sticker" alt="Samson" ' +
    'style="width:100%;max-width:420px;height:auto;display:block;margin:0 auto"></p>' +
    innerHtml + '</div>';
  const msg = { to: to, subject: subject, htmlBody: htmlBody, body: text, name: SENDER_NAME, inlineImages: { sticker: blob } };
  if (bcc) msg.bcc = bcc;
  MailApp.sendEmail(msg);
}

function fetchImage_(file) {
  const url = file.indexOf('/') === -1 ? IMG_BASE + encodeURIComponent(file)
    : IMG_ROOT + file.split('/').map(encodeURIComponent).join('/');
  const res = UrlFetchApp.fetch(url, { muteHttpExceptions: true });
  if (res.getResponseCode() !== 200) throw new Error('Image fetch failed (' + res.getResponseCode() + '): ' + file);
  const ext = file.split('.').pop().toLowerCase();
  const mime = { png: 'image/png', gif: 'image/gif', webp: 'image/webp', jpg: 'image/jpeg', jpeg: 'image/jpeg' }[ext] || 'image/png';
  return res.getBlob().setContentType(mime).setName(file.split('/').pop());
}

function escapeHtml_(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function stripHtml_(h) {
  return h.replace(/<br\s*\/?>/g, '\n').replace(/<[^>]+>/g, '').replace(/&amp;/g, '&');
}

/** Fisher-Yates shuffle. */
function shuffle_(a) {
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const t = a[i]; a[i] = a[j]; a[j] = t;
  }
  return a;
}

/** Sends the welcome email to Gabriel only, as a test. */
function testWelcome() {
  const html = WELCOME.htmlParagraphs.map(function (h) { return '<p>' + h + '</p>'; }).join('\n');
  const text = WELCOME.htmlParagraphs.map(stripHtml_).join('\n\n');
  sendMail_(GABRIEL, '', '[TEST] ' + WELCOME.subject, WELCOME.file, html, text);
}
