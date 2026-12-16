// ─────────────────────────────────────────────────────────────
// Edit your site title and puzzles here (add or remove as many as you like).
//
// Unlock times use the visitor's own time zone and open at
// 12:00 AM on that date. JavaScript months are 0-based:
// 11 = December, 0 = January.
//
// CLUES: each clue is { question, answer }. You don't need to say
// where the letters go. Each letter of an answer is matched to the
// same letter somewhere in the phrase automatically. Letters the
// phrase doesn't have (or has already used up) are skipped. Clue order
// matters: earlier clues get first pick of shared letters. If some
// phrase letters aren't covered by any clue, the browser console
// shows a warning. Answers ignore spaces, capitals and punctuation.
//
// MESSAGE: shown after the puzzle is solved. Write it between the
// backticks (`). Leave a blank line between paragraphs.
// messageTitle is optional (defaults to "Congratulations!").
// ─────────────────────────────────────────────────────────────

export const siteTitle = 'Year 2'
export const siteSubtitle = 'Solve each puzzle to unlock a gift.'

// Text for the About pop-up on the home page.
// Leave a blank line between paragraphs.
export const aboutTitle = 'About'
export const aboutMessage = `
  Write your About message here.

  Each blank line starts a new paragraph.
`

export const puzzles = [
  {
    id: 1,
    gift: 'Gift 1',
    phrase: 'Compatible audio for all your music and meetings.',
    unlockAt: new Date(2026, 11, 11),
    clues: [
      { question: 'February 14: A Valentine\'s day item that you received from your other boyfriend(s).', answer: 'rose', photo: 'rose.jpg', caption: '' },
      { question: 'March 7: The activity we ended our day in Echo Park with, stopping by the Short Stop for a short time. I think I won every game.', answer: 'pool', photo: 'pool.jpg', caption: ''},
      { question: 'February 18: The subject of the exhibit we checked out with Garett and Sam. You were more familiar with it than I was.', answer: 'ponyo', photo: 'ponyo.jpg', caption: '' },
      { question: 'February 21: One of my favorites of this kind in LA, which I\'m glad we got to check out with my family that day.', answer: 'museum', photo: 'museum.jpg', caption: '' },
      { question: 'March 3: As far as I can recall, this was our first time trying this place. I like that it\'s become one of our staples now.', answer: 'tsukiyo sushi', photo: 'tsukiyosushi.jpg', caption: '' },
      { question: 'March 11: A very sweet surprise that you\'re concerned you could never replicate, even though you definitely can.', answer: 'cake', photo: 'cake.jpg', caption: '' },
      { question: 'January 4: A delicious blue bowl for two. You were excited for me to try it, and I\'m a fan now.', answer: 'fishbowl', photo: 'fishbowl.jpg', caption: '' },
      { question: 'January 2: An unexpected post-dinner stop that led to this unexpectedly amazing discovery. One day we will make this drink again at home.', answer: 'sakerita', photo: 'sakerita.jpg', caption: '' },
      { question: 'February 7: The name of the company that allowed us to snap some great memories of Alayna\'s visit to LA.', answer: 'photomatica', photo: 'photomatica.jpg', caption: '' },
      { question: 'January 3: We learned our lesson from the first time we tried to eat here. The pozole was worth the wait.', answer: "Dove's Luncheonette", photo: 'dovesluncheonette.jpg', caption :'' },
      { question: 'March 28: You may not always be as excited as I am to go here, but I appreciate you indulging me regardless. Don\'t worry, we\'ll still go plenty of times next year too.', answer: 'Din Tai Fung', photo: 'dintaifung.jpg', caption: '' },
    ],
    message: `
      January to March was a period of adjustment for us. We had some ups and downs individually, and settling into your life here in Los Angeles took some adjustment. Not to be mistaken however, we were still definitely having our fun living together for the first time. This part of the year was where I truly cherished the fact that I had a life physically together with you, that I really got to crawl into bed with you every single night. The gratitude I had for you moving to me was at an all-time high, so thank you for deciding to commit to this life with me here in LA. \n\n A small gift to finding our own tune, and for all the music we listened together this year.
    `,
  },
  {
    id: 2,
    gift: 'Gift 2',
    phrase: 'Some ducks that are initially a mystery.',
    unlockAt: new Date(2026, 11, 18), // Dec 18, 2026
    // This order lets every answer fill 3–4 boxes and covers all 33 letters.
    // Write your questions; keep the order if you can.
    clues: [
      { question: 'Question for ssam', answer: 'ssam' },
      { question: 'Question for ponyo', answer: 'ponyo' },
      { question: 'Question for cake', answer: 'cake' },
      { question: 'Question for crybaby', answer: 'crybaby' },
      { question: 'Question for rose', answer: 'rose' },
      { question: 'Question for fishbowl', answer: 'fishbowl' },
      { question: 'Question for sakerita', answer: 'sakerita' },
      { question: 'Question for photomatica', answer: 'photomatica' },
      { question: "Question for Dove's Luncheonette", answer: "Dove's Luncheonette" },
    ],
    messageTitle: 'Congratulations!',
    message: `
      Write your message for gift 2 here.
    `,
  },
  {
    id: 3,
    gift: 'Gift 3',
    phrase: 'Third hidden phrase goes here.',
    unlockAt: new Date(2026, 11, 25), // Dec 25, 2026
    clues: [],
    message: `
      Write your message for gift 3 here.
    `,
  },
  {
    id: 4,
    gift: 'Gift 4',
    phrase: 'Fourth hidden phrase goes here.',
    unlockAt: new Date(2027, 0, 1), // Jan 1, 2027
    clues: [],
    message: `
      Write your message for gift 4 here.
    `,
  },
]
