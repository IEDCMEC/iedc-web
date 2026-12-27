import event1 from "../../Assets/events/event1.jpg";
import event2 from "../../Assets/events/event2.jpg";
import event3 from "../../Assets/events/event3.jpg";
import event4 from "../../Assets/events/event4.jpg";
import event5 from "../../Assets/events/event5.jpg";
import event6 from "../../Assets/events/event6.jpg";

export const upcomingEvents = [
    {
        id: "sync-2027",
        title: "SYNC: Synergy for Next-Generation Creative Solutions",
        tagline: "A BIDD initiative by IEDC MEC & BMA",
        day: "13",
        month: "Feb 2027",
        dateLabel: "February 13, 2027",
        time: "10:00 AM – 4:00 PM",
        venue: "MEC Seminar Hall, Kochi",
        category: "Summit",
        status: "Registrations Open",
        statusTone: "open",
        icon: "groups",
        featured: true,
        summary:
            "A day of conversations on inclusive innovation, bringing together design, technology and lived experience for a more equitable future.",
        description:
            "SYNC is a collaborative initiative by IEDC MEC and BMA that explores how creativity and technology can serve minds of all kinds. The programme features a keynote by Chitra Paul, Co-Founder of the Allinclusive Foundation, on 'Beyond the Neurotypical: Celebrating Minds of All Kinds', followed by an interactive problem-solving session led by Nitin Vasanth, CEO of Neuro Tech Labs.",
        highlights: [
            "Keynote by Chitra Paul on neurodiversity and inclusive design",
            "Hands-on problem-solving session with Nitin Vasanth",
            "Networking with founders, designers and student innovators",
        ],
        speaker: "Chitra Paul & Nitin Vasanth",
        registerLink: "https://bit.ly/registerBIDD",
    },
    {
        id: "technical-training-series-2027",
        title: "Technical Training Series: Understanding C++",
        tagline: "In collaboration with the Training Cell",
        day: "08",
        month: "Jan 2027",
        dateLabel: "January 8 – 9, 2027",
        time: "4:30 PM – 6:30 PM",
        venue: "Computer Science Lab, MEC",
        category: "Workshop",
        status: "Limited Seats",
        statusTone: "limited",
        icon: "code",
        featured: false,
        summary:
            "A focused two-day C++ programme for fourth-year students, built around interviews, clean code and real problem solving.",
        description:
            "Designed for students preparing for technical interviews and product development roles, this two-day series builds a strong foundation in modern C++ — covering memory management, object-oriented design, the standard template library and clean, efficient problem solving.",
        highlights: [
            "Two-day intensive led by the Training Cell",
            "Core C++, STL and memory management",
            "Interview-oriented practice and doubt-clearing",
        ],
        speaker: "Training Cell, MEC",
        registerLink: "https://bit.ly/IEDCTTS",
    },
    {
        id: "technopreneur-2027",
        title: "Technopreneur 2027: Navigating the Unknown",
        tagline: "IEDC MEC's flagship annual e-summit",
        day: "19",
        month: "Mar 2027",
        dateLabel: "March 19 – 20, 2027",
        time: "9:00 AM onwards",
        venue: "MEC Campus, Kakkanad",
        category: "Flagship",
        status: "Save the Date",
        statusTone: "soon",
        icon: "rocket_launch",
        featured: false,
        summary:
            "Our national-level entrepreneurship summit returns with keynotes, workshops, a startup expo and competitions.",
        description:
            "Technopreneur is IEDC MEC's annual national-level entrepreneurship summit, bringing together founders, students and industry leaders for two days of ideas and action. The 2027 edition, themed 'Navigating the Unknown', explores how resilient founders turn uncertainty into opportunity through keynote sessions, hands-on workshops, a startup expo and competitions.",
        highlights: [
            "Keynotes from accomplished founders and industry leaders",
            "Workshops, startup expo and curated networking",
            "Pitch competitions with mentorship and prizes",
        ],
        speaker: "Founders, operators and industry leaders",
        registerLink: "https://www.technopreneur.co.in/",
    },
];

export const pastEventFilters = ["All", "Talks", "Workshops", "Community"];

export const pastEvents = [
    {
        id: "personal-finance-investing",
        title: "Personal Finance and Investing",
        dateLabel: "September 30, 2024",
        shortDate: "30 Sep 2024",
        category: "Talk",
        filter: "Talks",
        image: event1,
        imageAlt: "Poster for Personal Finance and Investing with Kenz EC",
        speaker: "Kenz EC, Founder & CEO of Milliondots",
        venue: "MEC Seminar Hall, Kochi",
        time: "2:00 PM – 4:00 PM",
        status: "Completed",
        summary:
            "A practical session on wealth creation and personalised financial planning with Kenz EC, Founder and CEO of Milliondots.",
        description:
            "Kenz EC, Founder and CEO of Milliondots, led an insightful talk on effective strategies for wealth creation and personalised financial planning. The session broke down investing fundamentals for young professionals and closed with an open Q&A.",
        highlights: [
            "Wealth-creation strategies for early-career professionals",
            "Personalised financial planning frameworks",
            "Open Q&A with Kenz EC",
        ],
    },
    {
        id: "cafepreneur-2",
        title: "Cafepreneur 2.0",
        dateLabel: "April 1, 2024",
        shortDate: "01 Apr 2024",
        category: "Community",
        filter: "Community",
        image: event2,
        imageAlt: "Cafepreneur 2.0 poster with the tagline Sip, Share, Startup",
        speaker: "IEDC MEC Community",
        venue: "Campus Café, MEC Kochi",
        time: "4:00 PM – 6:00 PM",
        status: "Completed",
        summary:
            "An interactive networking session where ideas were brewed over coffee and early-stage ventures began to take shape.",
        description:
            "Cafepreneur 2.0 brought together like-minded students and aspiring founders for an informal yet focused exchange of ideas. Over coffee, participants challenged assumptions, shared early-stage concepts and brainstormed solutions to real problems.",
        highlights: [
            "Curated networking over coffee",
            "Peer feedback on early-stage ideas",
            "A relaxed space for collaboration and mentorship",
        ],
    },
    {
        id: "marc-lamoureux",
        title: "In Conversation with Marc Lamoureux",
        dateLabel: "January 31, 2024",
        shortDate: "31 Jan 2024",
        category: "Talk",
        filter: "Talks",
        image: event3,
        imageAlt: "Poster featuring Marc Lamoureux, Co-founder and CEO of Veriday",
        speaker: "Marc Lamoureux, Co-Founder & CEO of Veriday",
        venue: "MEC Auditorium, Kochi",
        time: "11:00 AM – 1:00 PM",
        status: "Completed",
        summary:
            "An exclusive in-person conversation on building global products, leading teams and the realities of entrepreneurship.",
        description:
            "IEDC MEC hosted Marc Lamoureux, Co-Founder and CEO of Veriday, for an exclusive in-person session on entrepreneurship. Marc shared lessons from building a global digital experience platform, hiring and leading teams, and taking products across markets.",
        highlights: [
            "Lessons from building Veriday",
            "Scaling products and teams across markets",
            "Fireside Q&A with the audience",
        ],
    },
    {
        id: "sandwich-craft",
        title: "Sandwich Craft: From Bread to Business",
        dateLabel: "December 8, 2023",
        shortDate: "08 Dec 2023",
        category: "Competition",
        filter: "Workshops",
        image: event5,
        imageAlt: "Sandwich Craft poster with the tagline From Bread to Business",
        speaker: "IEDC MEC Events Team",
        venue: "MEC Cafeteria, Kochi",
        time: "10:00 AM – 3:00 PM",
        status: "Completed",
        summary:
            "A one-of-a-kind challenge that combined marketing insight with culinary creativity to turn a sandwich into a business.",
        description:
            "Sandwich Craft — 'From Bread to Business' — asked participants to think like founders in the kitchen. Teams designed a sandwich concept, priced it, built a brand around it and pitched their business to a panel, blending marketing, costing and culinary creativity.",
        highlights: [
            "Brand, pricing and go-to-market challenge",
            "Hands-on culinary creativity",
            "Cash prize worth ₹1,000",
        ],
    },
    {
        id: "unravel-tesla",
        title: "Unravel: The Tesla Story",
        dateLabel: "July 8, 2022",
        shortDate: "08 Jul 2022",
        category: "Discussion",
        filter: "Talks",
        image: event6,
        imageAlt: "Unravel poster featuring a red Tesla sports car",
        speaker: "IEDC MEC Special Interest Group",
        venue: "IEDC MEC Innovation Lab",
        time: "5:00 PM – 7:00 PM",
        status: "Completed",
        summary:
            "A Special Interest Group discussion on Tesla's growth, business strategy and technical advancements.",
        description:
            "Part of the Unravel series, this Special Interest Group discussion examined Tesla's journey — from its founding and near-collapse to becoming a category-defining company. Participants unpacked its product strategy, manufacturing bets and the technology behind its vehicles.",
        highlights: [
            "Tesla's growth and business strategy",
            "Technical deep dive into its vehicles",
            "Moderated SIG discussion and debate",
        ],
    },
    {
        id: "robo-plus-plus",
        title: "ROBO++: Build a Bot in 3 Days",
        dateLabel: "July 3, 9 & 10, 2022",
        shortDate: "03 Jul 2022",
        category: "Workshop",
        filter: "Workshops",
        image: event4,
        imageAlt: "ROBO++ poster showing two Otto robots",
        speaker: "IEDC MEC Robotics Team",
        venue: "MEC Robotics Lab, Kochi",
        time: "9:30 AM – 4:00 PM",
        status: "Completed",
        summary:
            "A hands-on three-day training programme in Arduino and robotics, culminating in a working Otto robot.",
        description:
            "ROBO++ was an immersive three-day workshop on Arduino and robotics. Participants learned electronics fundamentals, assembly and programming, and built their own Otto robot from scratch — moving from concept to a working prototype.",
        highlights: [
            "Arduino and electronics fundamentals",
            "Guided robot assembly and programming",
            "Build and demo your own Otto robot",
        ],
    },
];
