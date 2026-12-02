export interface WeddingContent {
  seo: {
    title: string;
    description: string;
    ogImage: string;
    themeColor: string;
  };
  audio: {
    /**
     * Optional direct URL to a hosted .mp3 / audio stream (e.g. instrumental track).
     * If left empty, the player falls back to /public/music.mp3 when present.
     */
    musicUrl: string;
  };
  monogram: {
    initials: string;
    date: string;
  };
  opening: {
    prompt: string;
    skipLabel: string;
  };
  quran: {
    bismillahArabic: string;
    bismillahEnglish: string;
    verseArabic: string;
    verseEnglish: string;
    reference: string;
  };
  invitation: {
    bismillahArabic: string;
    bismillahEnglish: string;
    intro: string;
    groom: {
      name: string;
      role: string;
      education: string;
      relation: string;
      parents: string;
      parentOccupation: string;
    };
    connector: string;
    bride: {
      /**
       * Optional bride name. Leave empty ("") to display "Daughter of"
       * followed by her parents' names. Fill with her full name to
       * display it above "Daughter of".
       */
      brideName: string;
      relation: string;
      parents: string;
    };
  };
  scratchDate: {
    label: string;
    day: string;
    date: string;
    revealButton: string;
    addToCalendarButton: string;
    calendarEvent: {
      title: string;
      description: string;
      location: string;
      startUtc: string;
      endUtc: string;
    };
  };
  venue: {
    heading: string;
    date: string;
    time: string;
    name: string;
    address: string;
    buttonLabel: string;
    mapsUrl: string;
  };
  rsvp: {
    heading: string;
    subtext: string;
    acceptLabel: string;
    acceptUrl: string;
    declineLabel: string;
    declineUrl: string;
  };
  closing: {
    complimentsLabel: string;
    complimentsValue: string;
    thankYou: string;
    subtext: string;
    inquiryPrompt: string;
    instagramHandle: string;
    instagramUrl: string;
  };
}

export const CONTENT: WeddingContent = {
  seo: {
    title: "Valima Ceremony | Mohammed Mujeeb Ahmed",
    description:
      "You are cordially invited to the Valima dinner on Sunday, 27th December 2026 at Brundavan Gardens, Mahabubnagar.",
    ogImage: "/og-cover.jpg",
    themeColor: "#5a1627",
  },
  audio: {
    musicUrl: "",
  },
  monogram: {
    initials: "A | M",
    date: "27 DECEMBER 2026",
  },
  opening: {
    prompt: "Tap the seal to open",
    skipLabel: "Skip",
  },
  quran: {
    bismillahArabic: "بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ",
    bismillahEnglish:
      "In the name of Allah, the Most Gracious, the Most Merciful",
    verseArabic:
      "وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً",
    verseEnglish:
      "And among His signs is that He created for you spouses from among yourselves so that you may find comfort in them. And He has placed between you compassion and mercy.",
    reference: "Surah Ar-Rum · 30:21",
  },
  invitation: {
    bismillahArabic: "بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ",
    bismillahEnglish:
      "In the name of Allah, the Most Gracious, the Most Merciful",
    intro:
      "With the blessings of Almighty Allah, Together with their families, we cordially invite you to celebrate the Valima ceremony of",
    groom: {
      name: "Mohammed Mujeeb Ahmed",
      role: "Product Manager",
      education: "B.Sc (Agriculture), PGDM - Agri Business Management",
      relation: "Son of",
      parents: "Mrs. & Late Mr. Mohammed Mumtaz Ahmed",
      parentOccupation: "Civil Contractor",
    },
    connector: "&",
    bride: {
      brideName: "",
      relation: "Daughter of",
      parents: "Mrs. & Mr. Chand Pasha",
    },
  },
  scratchDate: {
    label: "Scratch to discover the date",
    day: "Sunday",
    date: "27th December 2026",
    revealButton: "Reveal date",
    addToCalendarButton: "Add to Calendar",
    calendarEvent: {
      title: "Valima Ceremony | Mohammed Mujeeb Ahmed",
      description:
        "Valima Dinner at Brundavan Gardens, Beside Appanapally Flyover, Mahabubnagar.",
      location: "Brundavan Gardens, Beside Appanapally Flyover, Mahabubnagar",
      startUtc: "20261227T153000Z",
      endUtc: "20261227T183000Z",
    },
  },
  venue: {
    heading: "Valima Dinner",
    date: "Sunday, 27th December 2026",
    time: "9:00 PM",
    name: "Brundavan Gardens",
    address: "Beside Appanapally Flyover, Mahabubnagar",
    buttonLabel: "View location",
    mapsUrl: "https://maps.app.goo.gl/Px8S3mSTkGC75Vkv9?g_st=ac",
  },
  rsvp: {
    heading: "Will You Join Our Big Day?",
    subtext: "Join us as we step into our forever",
    acceptLabel: "I'LL BE THERE",
    acceptUrl:
      "https://api.whatsapp.com/send/?phone=919553988326&text=Hey!+I%27ll+be+there+to+celebrate+your+special+day.+Looking+forward+to+it!+%E2%9D%A4%EF%B8%8F&type=phone_number&app_absent=0",
    declineLabel: "WILL MISS IT",
    declineUrl:
      "https://api.whatsapp.com/send/?phone=919553988326&text=Hey!+Sorry,+I+won%27t+be+able+to+make+it+to+your+special+day.+Sending+my+heartfelt+congratulations+and+best+wishes+to+you+both!+%E2%9D%A4%EF%B8%8F&type=phone_number&app_absent=0",
  },
  closing: {
    complimentsLabel: "With Best Compliments From",
    complimentsValue: "Near & Dear",
    thankYou: "Thank You",
    subtext: "For your blessings & love",
    inquiryPrompt:
      "Liked this invitation? For bespoke digital invitations, connect on Instagram",
    instagramHandle: "kaiif.si",
    instagramUrl: "https://www.instagram.com/kaiif.si",
  },
};
