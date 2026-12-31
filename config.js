/* Change names, dates, places and wording here. Nothing else needs editing.
   whatsapp: a number such as '919800000000' adds a "Send on WhatsApp" button to replies. music: a file such as 'assets/song.mp3'; empty plays the wedding song written in `song`. */
const INVITE = {
  bride: {
    first: "Diya",
    last: "Hegde",
    parents: "Roopa and Suresh Hegde"
  },
  groom: {
    first: "Karthik",
    last: "Murthy",
    parents: "Lalitha and Ramesh Murthy"
  },
  city: "Bengaluru",
  dateLine: "Friday, 11 February 2028",
  wedding: "2028-02-11",
  message: "Some things take years to flower. Ours is ready, and we would love you to see it.",
  replyBy: "Please reply by 20 January 2028",
  venue: {
    name: "The Rose Glasshouse",
    address: "Garden Road, near Lalbagh, Bengaluru",
    note: "Morning light is best from eight. Filter coffee starts earlier.",
    map: "Lalbagh Botanical Garden, Bengaluru"
  },
  events: [
    {
      name: "Haldi",
      start: "2028-02-10T10:00:00",
      end: "2028-02-10T12:30:00",
      line: "Turmeric on the lawn. Wear something you can spare"
    },
    {
      name: "Sangeet",
      start: "2028-02-10T18:30:00",
      end: "2028-02-10T22:00:00",
      line: "Veena first, then the cousins take over"
    },
    {
      name: "Muhurtha",
      start: "2028-02-11T08:30:00",
      end: "2028-02-11T11:00:00",
      line: "Vows among the roses"
    },
    {
      name: "Oota",
      start: "2028-02-11T12:00:00",
      end: "2028-02-11T15:00:00",
      line: "Lunch on banana leaves, second helpings expected"
    }
  ],
  song: {
    bpm: 84,
    root: 246.94,
    lead: "veena+flute",
    drone: true,
    chords: [
      [0, 4, 7],
      [9, 12, 16],
      [5, 9, 12],
      [7, 11, 14]
    ],
    drums: [
      "G..NG.N.G..NG.NN",
      "G.NNG.N.GNNNGNNN"
    ],
    drum: 0.55,
    tune: "4 7*.5 9*.5 12*2 | 11*.5 9*.5 7 4*2 | 5*.5 7*.5 9 7*.5 5*.5 4 | 2*3 r | 7 9*.5 11*.5 14*2 | 12*.5 11*.5 9 12*2 | 9*.5 7*.5 5 4*.5 5*.5 7 | 4*3 r | 12 16*.5 14*.5 12*2 | 14*.5 12*.5 11*.5 9*.5 7*2 | 9 12*.5 11*.5 9*.5 7*.5 5 | 7*3 r | 4*.5 5*.5 7 12*2 | 11*.5 9*.5 7*.5 5*.5 4 7 | 5 4*.5 2*.5 -1 2 | 0*4"
  },
  timezone: "+05:30",
  whatsapp: "",
  music: ""
};
