/**
 * ─────────────────────────────────────────────────────────────
 *  EDIT EVERYTHING HERE ✍️
 *  All of the words and photos on the site live in this one file.
 *
 *  Anything inside [square brackets] is a placeholder. Swap it for
 *  something real and specific about her. The specific details
 *  are what will make this feel like it came from you.
 * ─────────────────────────────────────────────────────────────
 */

export const content = {
  name: "Folawami",

  intro: {
    // Kept lowercase on purpose
    title: "hiiiii folawami",
    subtitle: "i made something for you😂❤️",
    button: "Open it",
  },

  /* ───────── SECTION 2 · Little things ───────── */
  littleThings: {
    eyebrow: "01 — Little things",
    title: "Little Things I Love About You.",
    hint: "Tap a card to open it",
    items: [
      {
        label: "Our conversations",
        message:
          "I dont know how to explain but talking to you alone relieves me from majority of the stress i go through.",
      },
      {
        label: "Your timing",
        message:
          "How talking to you can turn an ordinary day around. You probably don't even know when you're doing it.",
      },
      {
        label: "Your little habits",
        message:
          "[A small habit of hers you've noticed. For example: the way you ___ whenever you ___.] I notice it more than I let on.",
      },
      {
        label: "The quiet things",
        message:
          "The little things you do without realising how much they mean. A message at the right time. Remembering something I said in the past even though you claim to have a bad memory.",
      },
      {
        label: "Your laugh",
        message:
          "You laugh too much and its really cute",
      },
      {
        label: "Just you",
        message:
          "I dont know maybe its just towards me but the you're really nice and caring. You better not be like that to other guys",
      },
    ],
  },

  /* ───────── SECTION 3 · Gallery ─────────
   * To use your own photos:
   *   1. Put them in /public/photos (e.g. public/photos/one.jpg)
   *   2. Set src to "/photos/one.jpg"
   * Leave src as "" to show an elegant empty frame.
   *
   * Quick preview: open the site with ?edit at the end of the URL
   * (e.g. yoursite.com/?edit) to upload photos straight from your phone.
   * Those uploads are only saved in YOUR browser, so for the final
   * version she sees, use the /public/photos method above.
   */
  gallery: {
    eyebrow: "02 — Moments",
    title: "A Few Favourite Moments.",
    intro: "Not many, yet. That's sort of the point.",
    photos: [
      { src: "", alt: "A photo of Folawami", caption: "[caption, e.g. the day we ___]" },
      { src: "", alt: "A moment together", caption: "[caption]" },
      { src: "", alt: "A favourite picture", caption: "[caption]" },
      { src: "", alt: "Another moment", caption: "[caption]" },
      { src: "", alt: "One more", caption: "[caption]" },
    ],
  },

  /* ───────── SECTION 4 · The letter ───────── */
  letter: {
    eyebrow: "03 — A note",
    title: "Something I Want You to Know.",
    greeting: "Folawami,",
    paragraphs: [
      "I've been trying to figure out how to say this properly for a while now, and I kept getting it wrong in my head. So I decided to make this instead.",
      "I've really enjoyed getting to know you. I didn't expect talking to you to become such a normal, looked forward to part of my day, but it has, even though its taken so much time and i'm really sorry about that. Somewhere along the way you went from someone I was talking to, to someone I find myself thinking about when something funny happens, or when something good happens, or honestly when nothing happens at all.",
      "You have this way of making me happy even when i feel really bad about myself. Like when i told you about what's going on between me and my father, i never thought i'd be able to smile that day, or when i told you about what happened to my mother, It's small things like that that I keep coming back to.",
      "I'm not always the best at saying how I feel out loud. Sometimes it comes out wrong, and sometimes it doesn't come out at all. But that's never been because I don't feel it. If anything, it's because I do.",
      "I appreciate you. I appreciate the time you give me, the patience, the conversations, and just you being in my life. You've become someone I genuinely care about.",
      "And I'd really love the chance to see where this could go, properly, with you.",
    ],
    signoff: "Yours,",
    signature: "KULL",
  },

  /* ───────── SECTION 5 · The question ───────── */
  question: {
    lead: "There's something I've wanted to ask you...",
    question: "Folawami, will you be my girlfriend?",
    yes: "Yes, I'd love to. ❤️",
    time: "I need a little time.",
    yesTitle: "Thank you so much my love. ❤️, I'm sorry for wasting so much time",
    yesSub: "I guess this is the beginning of something beautiful.",
    timeTitle: "That's okay. Take all the time you need. ❤️",
    timeSub: "Nothing changes. I'm still really glad you're in my life.",
    timeBack: "the question will keep, whenever you're ready",
  },

  /**
   * Optional: lets her send you her answer.
   * Put your WhatsApp number in international format with no + or spaces
   * (e.g. "2348012345678"). Leave it "" to hide the button.
   */
  contact: {
    whatsapp: "",
    yesMessage: "I said yes ❤️",
    timeMessage: "I saw it. Give me a little time ❤️",
  },

  /* ───────── Hidden note (tap the tiny heart in the footer) ───────── */
  hiddenNote: {
    title: "You found it.",
    body: "Of course you did. You notice things. It's one of my favourite things about you. I LOVE YOU SOOOO MUCHHHHH",
  },

  footer: "Made with love",

  /**
   * Background music.
   * Leave "" to use the soft piano-like tune that's built in.
   * To use your own song, drop an mp3 into /public/music
   * and set e.g. "/music/our-song.mp3"
   */
  musicSrc: "",
};

export type Content = typeof content;
