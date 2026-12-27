const asset = (fileName) => `${process.env.PUBLIC_URL || ""}/${fileName}`;

export const pastEvents = [
    {
        id: "cafepreneur",
        title: "Cafepreneur",
        shortDescription:
            "Biweekly tea-time conversations on startups, finance, milestones, and entrepreneurial lessons.",
        description:
            "A biweekly conversation over a cup of tea, exploring startups, entrepreneurship, finance, business, milestones, failures, lessons and everything in between.",
        image: asset("31f8abbbbdbcdfd7edeca866fb9167717571db35.png"),
        imageAlt: "Cafepreneur Edition IV poster with the tagline Sip, Share, Start Up",
        imageClass: "pe-media--cafepreneur",
    },
    {
        id: "technopreneur",
        title: "Technopreneur",
        shortDescription:
            "MEC's annual national entrepreneurial symposium, hosted by IEDC MEC in collaboration with Kerala Startup Mission.",
        description:
            "Technopreneur is the annual National-level entrepreneurial symposium of Government Model Engineering College, hosted by the Innovation & Entrepreneurship Development Cell (IEDC) in collaboration with Kerala Startup Mission.",
        image: asset("124f843942f232642f9d7cc9061192a64a5de535.png"),
        imageAlt: "Technopreneur 2026 e-summit poster with the theme Emerge, Endure, Evolve",
        imageClass: "pe-media--technopreneur",
    },
    {
        id: "venture-vault",
        title: "Venture Vault",
        shortDescription:
            "A Shark Tank-style screening and acceleration program taking student ideas from application to live pitch.",
        description:
            "A Shark Tank-style student venture screening and acceleration program, Venture Vault brings promising student ideas through a structured journey of application, mentoring, live pitching and final evaluation.",
        date: "Sept 18",
        venue: "SDPK Hall",
        image: asset("63f4b41ffe5566faf2e243772ce5069dafc76acd.png"),
        imageAlt: "Venture Vault poster featuring currency eyes peeking through torn red paper",
        imageClass: "pe-media--venture-vault",
    },
    {
        id: "project-wow",
        title: "Project Wow",
        shortDescription:
            "An exclusive financial literacy initiative for college girl students, designed to empower young women to take confident control of their financial future.",
        description:
            "An exclusive financial literacy initiative for college girl students, designed to empower young women to take confident control of their financial future.",
        image: asset("5d46a8ea9b9091882360139677dbac7d4267ed89.png"),
        imageAlt: "Project Wow financial literacy poster with a golden silhouette and rising graphs",
        imageClass: "pe-media--project-wow",
    },
    {
        id: "bizhack",
        title: "Bizhack",
        shortDescription:
            "Business hackathon '25, a 24-hour battleground where ambition meets execution and late night thoughts turn into launch-day realities.",
        description:
            "Business hackathon '25, a 24-hour battleground where ambition meets execution and late night thoughts turn into launch-day realities.",
        image: asset("3b6f5ef193475a4ffef0df14554e60a99ecd060d.png"),
        imageAlt: "Bizhack Business Hackathon 26 poster with clouds and retro television",
        imageClass: "pe-media--bizhack",
    },
    {
        id: "sandwich-craft",
        title: "Sandwich Craft",
        shortDescription:
            "A hands-on entrepreneurship challenge where sandwiches become sales and ideas face reality.",
        description:
            "A hands-on entrepreneurship challenge where sandwiches become sales and ideas face reality.",
        image: asset("1f59df31f5c20a44309c982a30bf884cb5a64fef.png"),
        imageAlt: "Sandwich Craft 2.0 poster with the tagline Pitch, Plate, Profit",
        imageClass: "pe-media--sandwich-craft",
    },
];

export const featuredPastEvents = pastEvents.slice(0, 3);
