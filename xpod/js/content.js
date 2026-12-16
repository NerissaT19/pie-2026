/* =====================================================
   CONTENT: all the words and images on the site.
   Edit the text between the "quotes", save, and refresh.

   ADDING AN IMAGE
     1. Put the file in the images folder.
     2. Write its path:   src: "images/robot.jpg"
     - caption: shown under the image. Leave "" for none.
     - alt: a short description for screen readers.
     - Leave src: "" to show a gray placeholder.

   TIPS
     - Keep the commas between items.
     - For a new paragraph inside text, type \n\n
     - To use quotation marks inside text, type \"like this\"
   ===================================================== */

const placeholderText =
  "Diligent decision making is key for a project with this much freedom. To start our project, we discussed project directions that each member preferred and landed in robotics. Through bouncing ideas around, we initially tried planning for a robot that could roll up, be deployed by dropped from a high location (from the top of a building or a drone) and perform an assessment of the environment through a camera. After our initial research, we quickly came to the conclusion that this was an unreasonable project given our timeline and budget. To plan more realistically, we pivoted to a robot that can walk around with articulated joints,";

const introText =
  "This final project was executed over the course of 9 weeks. Through this time, we worked up from concept to product in three distinct phases: concept, cardboard, and validation; first draft; and integration. Below we describe how each of those phases went and what we learned from each.";

const social_good_objective_text = `With this project, we aimed to create something that can build towards a product that can 
                                      be used to create good in this world. One area that we focused on was disaster relief. With 
                                      the recent uptick in natural disasters, we've heard many storied of people stuck in unsafe 
                                      areas that people may not be able to safely enter. With this problem in mind, we wanted to 
                                      create a robot that could navigate difficult terrain with the objective of assessing 
                                      environments and finding people.`;

const p_objective_text = "Hello ".repeat(7).trim();

const objective_text = "Hello ".repeat(7).trim();


const tan_statement = "I'm tan. ".repeat(7).trim();
const avani_statement = "Statement ".repeat(7).trim();
const ben_statement = "Statement ".repeat(7).trim();
const sofia_statement = "Statement ".repeat(7).trim();
const yoh_statement = `Mechanical Engineer, interested in robotics and renewable energies. I love working 
                        at the intersection of mechanical and electrical engineering.`;

window.SITE = {

  logo: "XPOD",

  menu: [
    { label: "Home",    link: "index.html",   page: "home" },
    { label: "Process", link: "process.html", page: "process" },
    { label: "Design",  link: "design.html",  page: "design" },
  ],

  /* ---------------- HOME PAGE ---------------- */
  home: {
    // The big box at the top. src can be a photo or an .mp4 / .webm video.
    banner: { src: "", caption: "", alt: "" },
    features: [
      "Six legs",
      "24 degrees of total freedom",
      "Remote controlled",
      "Self-balancing",
    ],

    objectives: [
      { title: "Social Good", text: social_good_objective_text },
      { title: "Objective 2", text: objective_text },
      { title: "Objective 3", text: objective_text },
    ],

    photosTitle: "Project Photos",
    // Add or remove lines to change the number of photos.
    // width: how wide the photo appears, in pixels.
    // shape: only sets the shape of the gray placeholder.
    photos: [
      { src: "", caption: "", alt: "", width: 400, shape: "4 / 5" },
      { src: "", caption: "", alt: "", width: 400, shape: "4 / 3" },
      { src: "", caption: "", alt: "", width: 300, shape: "3 / 4" },
      { src: "", caption: "", alt: "", width: 400, shape: "4 / 3" },
      { src: "", caption: "", alt: "", width: 400, shape: "4 / 3" },
    ],

    teamTitle: "The Team Behind the Robot",
    team: [
      { name: "Benjamin Rha", statement: ben_statement, src: "", caption: "", alt: "" },
      { name: "Sofia Ramos",  statement: sofia_statement, src: "", caption: "", alt: "" },
      { name: "Avani Patil",  statement: avani_statement, src: "", caption: "", alt: "" },
      { name: "Tan Vu",       statement: tan_statement, src: "", caption: "", alt: "" },
      { name: "Yoh Morita",   statement: yoh_statement, src: "", caption: "", alt: "" },
    ],
  },

  /* ---------------- PROCESS PAGE ---------------- */
  process: {
    intro: { title: "Overall Process", text: introText },

    timelineTitle: "Timeline",
    // Replace "Week ?" with your real dates. Add as many steps as you like.
    timeline: [
      { date: "Week ?", title: "Concept and Cardboard", text: "Add a milestone here." },
      { date: "Week ?", title: "First Draft",           text: "Add a milestone here." },
      { date: "Week ?", title: "Integration",           text: "Add a milestone here." },
    ],

    // To add images to a section:
    // images: [ { src: "images/a.jpg", caption: "First model", alt: "Cardboard leg" } ]
    sections: [
      { title: "Phase 1: Concept and Cardboard", text: placeholderText, images: [] },
      { title: "Phase 2: First Draft",           text: placeholderText, images: [] },
      { title: "Phase 3: Integration",           text: placeholderText, images: [] },
    ],

    // Bill of materials. Totals are calculated for you.
    // unitPrice and count are plain numbers (no $ sign, no quotes).
    partsTitle: "Bill of Materials",
    currency: "$",
    parts: [
      { name: "Example part A", unitPrice: 0, count: 1, productLink: "", docLink: "" },
      { name: "Example part B", unitPrice: 0, count: 1, productLink: "", docLink: "" },
    ],
  },

  /* ---------------- DESIGN PAGE ---------------- */
  design: {
    banner: { src: "", caption: "", alt: "" },
    intro: { title: "Final Design", text: introText },
    sections: [
      { title: "Mechanical Design", text: placeholderText, images: [] },
      { title: "Electrical Design", text: placeholderText, images: [] },
      { title: "Software Design",   text: placeholderText, images: [] },
    ],
  },
};
