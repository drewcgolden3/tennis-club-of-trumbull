/* =========================================================================
   THE TENNIS CLUB OF TRUMBULL — CONCEPT SITE CONFIG
   -------------------------------------------------------------------------
   Design concept prepared by The Switchboard Company.
   Every editable value lives here. The booking buttons currently open an
   in-page preview scheduler; going live means dropping in the real booking
   URL and nothing else on the site has to change.
   ========================================================================= */

window.SITE_CONFIG = {

  brand: {
    name: "The Tennis Club of Trumbull",
    shortName: "TT",
    tagline: "Indoor Tennis Since 1985",
  },

  contact: {
    venueName: "The Tennis Club of Trumbull",
    address: "61 Monroe Turnpike, Trumbull, CT 06611",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=The+Tennis+Club+of+Trumbull+Trumbull+CT",
    phone: "203-268-3030",
    phoneHref: "tel:+12032683030",
    email: "contact@tcttennis.com",
  },

  booking: {
    court: {
      type: "embed",
      demo: true,
      embedUrl: "https://book.tennis-club-of-trumbull.example/schedule",
      title: "Book a Court",
      subtitle: "Pick a time that works. Confirmed in a couple of taps.",
      services: [{"name": "Tennis court", "meta": "60 min \u00b7 singles or doubles"}],
      fallbackEmail: {
        to: "contact@tcttennis.com",
        subject: "Book a Court",
        body: "Hi The Tennis Club of Trumbull,\n\nI'd like to book. Here are my details:\n\n- Name:\n- Adult or junior:\n- Level:\n- Preferred days & times:\n\nThank you!",
      },
    },

    camp: {
      type: "embed",
      demo: true,
      embedUrl: "https://book.tennis-club-of-trumbull.example/schedule",
      title: "Register for Camp",
      subtitle: "Pick a time that works. Confirmed in a couple of taps.",
      services: [{"name": "Tennis court", "meta": "60 min \u00b7 singles or doubles"}],
      fallbackEmail: {
        to: "contact@tcttennis.com",
        subject: "Register for Camp",
        body: "Hi,\n\nI'd like to register for Register for Camp.\n\nThank you!",
      },
    },

    secondary: {
      type: "embed",
      demo: true,
      embedUrl: "https://book.tennis-club-of-trumbull.example/schedule",
      title: "Come See the Club",
      subtitle: "Have a look around, meet whoever is on that day, and decide from there. No pressure either way.",
      services: [{"name": "Tennis court", "meta": "60 min \u00b7 singles or doubles"}],
      fallbackEmail: {
        to: "contact@tcttennis.com",
        subject: "Come See the Club",
        body: "Hi The Tennis Club of Trumbull,\n\nI'm interested in Come See the Club.\n\nThank you!",
      },
    },
  },
};
