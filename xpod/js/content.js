/* =====================================================
   CONTENT: all the words and images on the site.
   Edit the text between the `backticks` or "quotes", save, and refresh.

   ADDING AN IMAGE OR VIDEO
     1. Put the file in the images (or videos) folder.
     2. Write its path:   src: "images/robot.jpg"
     - caption: shown under the image. Leave "" for none.
     - alt: a short description for screen readers.
     - Leave src: "" to show a gray placeholder.

   WHAT CAN GO IN A SECTION'S content: [ ... ] LIST
     `A paragraph of text.`
     { src: "images/a.jpg", caption: "", alt: "" }      one image or video
     { images: [ { src: ... }, { src: ... } ] }         images side by side
     { heading: "Smaller heading" }
     { list: ["First", "Second"] }                      add  ordered: true  for 1, 2, 3

   TIP: keep the commas between items.
   ===================================================== */

/* position: which part of the picture shows, such as "top" or "center 30%" */
const subsystemTiles = [
  { title: "Mechanical", link: "mechanical.html", src: "images/mechanical/full-cad.png", position: "top" },
  { title: "Electrical", link: "electrical.html", src: "images/gallery/arduino-wiring.jpg" },
  { title: "Software",   link: "software.html",   src: "images/software/simulation-still.png" },
];

/* Every photo on the Gallery page. The home page slides through them in this same order. */
const photos = [
  { src: "images/gallery/team-with-robot.jpg", caption: "The team with the finished robot", alt: "The five team members sitting behind the pink hexapod robot" },
  { src: "images/gallery/robot-front.jpg", caption: "The finished robot", alt: "Front view of the pink hexapod robot standing on six legs" },
  { src: "images/gallery/robot-meets-dog.jpg", caption: "Meeting a new friend", alt: "The robot raising one leg in front of a golden retriever" },
  { src: "images/gallery/painted-legs-up.jpg", caption: "Freshly painted legs", alt: "The robot on the floor with its six pink legs pointing up" },
  { src: "images/gallery/robot-on-table.jpg", caption: "Standing before paint", alt: "The unpainted gray robot standing on a table" },
  { src: "images/gallery/electronics-on-base.jpg", caption: "Electronics on the base", alt: "Raspberry Pi, terminal blocks and buck converters wired on the plywood base" },
  { src: "images/gallery/robot-studio.jpg", caption: "The finished robot in the photo booth", alt: "The pink hexapod robot standing in a white photo booth" },
  { src: "images/gallery/robot-waves-at-dog.jpg", caption: "Waving hello", alt: "The robot waving a leg at a golden retriever" },
  { src: "images/gallery/team-looking-at-robot.jpg", caption: "Admiring our work", alt: "The team leaning in to look at the robot" },
  { src: "images/gallery/adjusting-robot.jpg", caption: "Photoshoot", alt: "Two team members adjusting the finished robot" },
  { src: "images/gallery/painting-legs.jpg", caption: "Painting the legs", alt: "Leg parts hanging in a spray booth covered in pink paint" },
  { src: "images/gallery/metal-servo-horn.jpg", caption: "Aluminum servo horn", alt: "Close-up of a pink leg joint with a metal servo horn" },
  { src: "images/gallery/assembly.jpg", caption: "Assembling the robot", alt: "Two team members assembling the robot at a workbench" },
  { src: "images/gallery/avani-and-yoh.jpg", caption: "Standing on its own", alt: "Two team members next to the robot standing on a table" },
  { src: "images/gallery/carrying-robot.jpg", caption: "Carrying the robot", alt: "A team member holding the gray robot in one arm" },
  { src: "images/gallery/weighing-base.jpg", caption: "Weighing the base", alt: "The base and electronics sitting on a kitchen scale" },
  { src: "images/gallery/arduino-wiring.jpg", caption: "Servo signal wires", alt: "Colorful jumper wires plugged into the Arduino Mega" },
  { src: "images/gallery/power-supply-test.jpg", caption: "Testing on a power supply", alt: "The robot being tested while wired to a bench power supply" },
  { src: "images/gallery/base-bucks.jpg", caption: "Buck converters on the base", alt: "Three buck converters mounted on the plywood base" },
  { src: "images/gallery/hip-mounts.jpg", caption: "Hip assemblies", alt: "Three 3D-printed hip assemblies with servos" },
  { src: "images/gallery/printing-parts.jpg", caption: "Printing parts", alt: "A 3D printer with a bed full of gray parts" },
  { src: "images/gallery/leg-sketch.jpg", caption: "Sketching the new lower leg", alt: "Whiteboard drawing of the leg from the front and side" },
  { src: "images/gallery/team-working.jpg", caption: "Team work session", alt: "Team members working around a table with laptops and the first frame" },
  { src: "images/gallery/first-frame.jpg", caption: "First frame", alt: "Early frame with a plywood base and three legs" },
  { src: "images/gallery/plywood-leg.jpg", caption: "Early leg prototype", alt: "Prototype leg with a green upper leg and plywood lower leg" },
  { src: "images/gallery/first-servo-leg.jpg", caption: "First leg with servos", alt: "Prototype leg with three small servos clamped to a table" },
  { src: "images/gallery/cardboard-leg.jpg", caption: "Cardboard leg prototype", alt: "Cardboard prototype of the leg" },
  { src: "images/gallery/team-food.jpg", caption: "Refueling", alt: "The team sharing food" },
];

/* Every video on the Gallery page. poster is the still picture shown before it plays. */
const videos = [
  { src: "videos/landing.mp4", poster: "videos/posters/landing.jpg", caption: "Standing up, waving, and walking", alt: "Video of the robot standing up, waving and walking" },
  { src: "videos/walk-turn-wave.mp4", poster: "videos/posters/walk-turn-wave.jpg", caption: "Moving around and waving", alt: "Video of the painted robot moving around the floor and waving a leg" },
  { src: "videos/wave-and-tilt.mp4", poster: "videos/posters/wave-and-tilt.jpg", caption: "Waving and changing its stance", alt: "Video of the robot waving a leg and shifting its body" },
  { src: "videos/meets-robot.mp4", poster: "videos/posters/meets-robot.jpg", caption: "Meeting a four-legged robot", alt: "Video of the hexapod facing a four-legged robot" },
  { src: "videos/floor-demo.mp4", poster: "videos/posters/floor-demo.jpg", caption: "Running through its movements", alt: "Video of the robot moving, waving and crouching on the floor" },
  { src: "videos/walking.mp4", poster: "videos/posters/walking.jpg", caption: "Walking across the floor", alt: "Video of the robot walking away from the camera" },
  { src: "videos/standing-painted.mp4", poster: "videos/posters/standing-painted.jpg", caption: "Up on freshly painted legs", alt: "Video of the painted robot standing on its legs" },
  { src: "videos/top-view.mp4", poster: "videos/posters/top-view.jpg", caption: "The robot from above, before paint", alt: "Overhead video of the unpainted robot and its wiring" },
  { src: "videos/leg-test.mp4", poster: "videos/posters/leg-test.jpg", caption: "Testing the legs on the bench", alt: "Video of a team member testing the robot’s legs against a sheet of cardboard" },
  { src: "videos/simulation.mp4", poster: "videos/posters/simulation.jpg", caption: "Simulation of the movements", alt: "Video of the simulated robot walking, turning, tilting and waving" },
];

window.SITE = {

  logo: "XPOD",

  menu: [
    { label: "Timeline",   link: "timeline.html",   page: "timeline" },
    { label: "Subsystems", link: "subsystems.html", page: "subsystems" },
    { label: "Gallery",    link: "gallery.html",    page: "gallery" },
  ],

  /* ---------------- HOME PAGE ---------------- */
  home: {
    // The big box at the top. src can be a photo or an .mp4 / .webm video.
    banner: { src: "videos/landing.mp4", caption: "", alt: "Video of the robot standing up, waving and walking" },
    features: [
      "Six legs",
      "18 degrees of freedom",
      "42-inch leg span",
      "Remote controlled",
      "Live stream video",
    ],

    statement: {
      title: "Project Statement",
      content: [
        `Our team designed, built, and tested a six-legged robot that’s wirelessly controlled, battery powered, and streams a live camera feed back to the user.`,
        `Through this project, our goal was to develop a foundation for a device capable of making a positive real-world impact. We specifically focused on post-disaster search and rescue operations. Given the recent increase in natural disasters, there are countless situations where individuals become trapped in hazardous environments that human first responders cannot safely access. Addressing this challenge inspired us to design a hexapod robot capable of traversing difficult terrain to perform environmental assessments and locate individuals in need.`,
      ],
      goals: [
        { title: "MVP Goals:", items: ["6 legs", "Fully supported by legs", "User controlled", "Walking gait"] },
        { title: "Stretch Goals:", items: ["Battery powered", "Live camera feed", "Complex movements"] },
      ],
    },

    // Button under the project goals. Leave link: "" to hide it.
    repo: { label: "View our code on GitHub", link: "https://github.com/avani-patil07/xpod_pie_final" },

    photosTitle: "Our Robot",
    photosSeconds: 4,   // how long each photo stays before sliding
    photosButton: "See more photos",

    // linkedin / github: paste the full link. Leave "" to hide that icon.
    teamTitle: "The Team Behind the Robot",
    team: [
      { name: "Benjamin Rha", src: "images/team/ben.jpg",
        role: "Project Manager and Mechanical Lead", major: "Mechanical Engineering ’29",
        linkedin: "https://www.linkedin.com/in/benjamin-rha", github: "" },
      { name: "Sofia Ramos", src: "images/team/sofia.jpg",
        role: "Mechanical", major: "Mechanical Engineering ’29",
        linkedin: "https://www.linkedin.com/in/sofia-ramos-58a967405/", github: "" },
      { name: "Avani Patil", src: "images/team/avani.jpg",
        role: "Electrical, Software, and Integration", major: "Electrical and Computer Engineering ’29",
        linkedin: "https://www.linkedin.com/in/avani-patil-8a86863b5/", github: "https://github.com/avani-patil07" },
      { name: "Tan Vu", src: "images/team/tan.jpg",
        role: "Electrical, Software, and Integration", major: "Electrical and Computer Engineering ’29",
        linkedin: "https://www.linkedin.com/in/tanvu29/", github: "https://github.com/tanvu29" },
      { name: "Yoh Morita", src: "images/team/yoh.jpg",
        role: "Electrical, Software, and Integration", major: "Mechanical Engineering ’29",
        linkedin: "https://www.linkedin.com/in/yohmorita/", github: "https://github.com/yoh-morita" },
    ],

    exploreTitle: "Explore the Robot",
    tiles: subsystemTiles,
  },

  /* ---------------- TIMELINE PAGE ---------------- */
  timeline: {
    title: "Our Project’s Timeline",
    content: [
      `This final project was executed over the course of 9 weeks. During this time, we worked up from concept to product in three distinct phases: proof of concept, iteration, and integration. Below we give an overview of how each of those phases went and what we learned from each.`,
    ],

    timelineTitle: "Timeline",
    timeline: [
      { date: "Week 1",    title: "Proof of Concept", text: "Chose a walking robot, built cardboard legs, and got a first servo leg moving." },
      { date: "Weeks 2–6", title: "Iteration",        text: "Refined the legs and base, and selected the servos, battery, and electronics." },
      { date: "Weeks 7–9", title: "Integration",      text: "Brought the mechanical, electrical, and software systems together and added new movements." },
    ],

    sections: [
      { title: "Phase 1: Proof of Concept", content: [
        `Diligent decision-making is key for a project with this much freedom. To start our project, we discussed project directions that each member preferred and landed on robotics. Through bouncing ideas around, we initially tried planning for a robot that could roll up, be deployed by being dropped from a high location (from the top of a building or a drone) and perform an assessment of the environment through a camera. After our initial research, we quickly came to the conclusion that this was an unreasonable project given our timeline and budget. To plan more realistically, we pivoted to a robot that can walk around with articulated joints, and could move around difficult terrain.`,
        `For the mechanical design, we went through several different leg designs. We started by making cardboard prototypes to understand how the upper and lower legs would move together to mimic a walking spider. Through this process, we determined that the size of each component of the leg was significant because of the torque requirements for each joint.`,
        `On the electrical side, the first prototype leg was made with 3 servos that were found in our classroom. The servos were powered by an Arduino R4. We got the prototype leg moving in the walking motion that it would use in the tripod gait.`,
      ] },
      { title: "Phase 2: Iteration", content: [
        `Mechanically, we attempted several design iterations of the upper and lower legs along with the full leg assembly. Throughout the iteration phase, we touched on different materials such as plywood and PLA but ended up using 3D-printed parts due to the simplicity of assembly. Overall, we went through 4 phases of iteration for the legs themselves and 3 iterations for the base.`,
        `Electrically, the next step was to purchase the correctly specified servos for the amount of torque the final hexapod would require. To keep the number of components simple, we purchased an Arduino Mega with enough pins for all of our servos’ signal wires. Working backwards from the servos to the battery power, we decided on an 11.1V, 5200 mAh, 3S, 80C LiPo battery. To distribute battery power, we settled on a power distribution module, high-current buck converters, and terminal blocks for organized wire management. For computing, we settled on a Raspberry Pi 3 B. To allow for the high current to flow without burning wires, 12-gauge wire was purchased as well.`,
      ] },
      { title: "Phase 3: Integration", content: [
        `Integration was a challenging task to take on mechanically and electrically. The final frame first had to be assembled in a short span to allow for preliminary electrical and software testing. All of the electrical components were tuned and tested before being integrated with the rest of the electrical system. While waiting for fuse holders to arrive, we tested our robot walking mechanism with a power supply. Current was read at multiple positions the robot was in to see where the servos drew the most current. After confirming that our components all work together with the walking motion, we used the battery to power the robot.`,
        `There were some issues we faced with servos jittering and picking up noise when they were held to a certain position. To aid this, 10k ohm resistors were used as pull-down resistors to eliminate some noise. Once all of the electrical components were put onto the robot, the mechanical team had to create a housing for all of the electronics. A two-tiered design was used to house the Pi, Arduino, and switch. The battery was mounted to the bottom.`,
        `With a permanent place for the electronics, we began more testing. We expanded on the motions the robot can perform by adding a squat up and down, tilting, and a wave.`,
      ] },
    ],
  },

  /* ---------------- SUBSYSTEMS PAGE ---------------- */
  subsystems: {
    title: "Explore Each Subsystem",
    tiles: subsystemTiles,

    // Bill of materials. The total at the bottom is calculated for you.
    // price is the total paid for that line (a plain number, no $ sign).
    // docs can be a link or a short note. Leave "" for none.
    partsTitle: "Bill of Materials",
    currency: "$",
    parts: [
      { name: "Arduino Mega 2560 (Free)", count: 1, price: 23.00, link: "https://www.amazon.com/dp/B01H4ZLZLQ", docs: "https://docs.arduino.cc/hardware/mega-2560/" },
      { name: "40 kg servos", count: 20, price: 227.87, link: "https://www.aliexpress.us/item/3256806709778108.html", docs: "https://github.com/microrobotics/DS3240/blob/main/DS3240-datasheet-2024.pdf" },
      { name: "3S 5200 mAh 80C LiPo battery", count: 1, price: 22.79, link: "https://www.amazon.com/dp/B0GSVMHZGW", docs: "https://manuals.plus/asin/B0925W1CHX" },
      { name: "Power distribution board", count: 1, price: 11.96, link: "https://www.amazon.com/dp/B08P7B38T9", docs: "https://www.mateksys.com/downloads/PDB-XT60_Manual_EN.pdf" },
      { name: "5V 20A buck converters (for servos)", count: 3, price: 18.99, link: "https://www.amazon.com/dp/B099S2VQ2Q", docs: "https://manuals.plus/asin/B099S2VQ2Q" },
      { name: "Fork crimp connectors (assorted)", count: 1, price: 8.99, link: "https://www.amazon.com/dp/B0CHR8FFZB", docs: "" },
      { name: "4x 6-position terminal blocks", count: 2, price: 19.98, link: "https://www.amazon.com/dp/B0D5XD1G1M", docs: "" },
      { name: "Servo extension cables (15 ct)", count: 1, price: 5.99, link: "https://www.amazon.com/dp/B0CFXHTFKS", docs: "" },
      { name: "12 AWG red/black wire, 10 ft", count: 1, price: 6.99, link: "https://www.amazon.com/dp/B0GY3XFXC8", docs: "" },
      { name: "Rubber feet (16 ct)", count: 1, price: 7.99, link: "https://www.amazon.com/dp/B085DMB1XV", docs: "" },
      { name: "Fuse holder", count: 1, price: 8.99, link: "https://www.amazon.com/dp/B0CJNKMBX4", docs: "12–24V, 15A, 200W, 14 AWG" },
      { name: "Switch", count: 1, price: 9.99, link: "https://www.amazon.com/dp/B0B1C88LSM", docs: "60A rating, XT-60 connectors" },
      { name: "Raspberry Pi 3 B (Free)", count: 1, price: 35.00, link: "https://www.digikey.com/en/products/detail/raspberry-pi/RASPBERRY-PI-3/6152799", docs: "https://www.raspberrypi.com/documentation/computers/getting-started.html" },
    ],
  },

  /* ---------------- MECHANICAL PAGE ---------------- */
  // banner fit: "contain" shows the whole picture; remove it to fill the box and crop.
  mechanical: {
    title: "Mechanical Design",
    banner: { src: "images/mechanical/full-cad.png", fit: "contain", caption: "Full CAD of robot designed on Onshape", alt: "Full CAD model of the robot" },
    sections: [
      { title: "Mechanical Goals", content: [
        { list: [
          "Lightweight design",
          "Build as cheaply as possible",
          "Prioritize collaboration by using Onshape to model the robot",
          "Mass constraint of around 3.22 kg or 7.11 lbs total",
          "Build to make assembly and repairs easy",
        ] },
      ] },
      { title: "Base Design", content: [
        `The base is a solid plate that all six legs are mounted to while holding all the electronics. This is achieved through two layers of plywood: 1/4-inch thick that holds the battery, power distribution components (Power Distribution Unit, Buck Converters, and Terminal Blocks), and hip servos; the second layer is 1/8-inch thick that’s raised off of standoffs and holds the Raspberry Pi, Arduino Mega, and power switch.`,
        { images: [
          { src: "images/mechanical/base-cad.png", caption: "CAD model of the base structure with the hip assemblies, power distribution components, and electronics mounted.", alt: "CAD model of the base with the hip assemblies, power distribution components, and electronics mounted" },
          { src: "images/mechanical/base-photo.jpg", caption: "Robot’s base with all of the legs and electronics mounted to it.", alt: "Photo of the base with all of the legs and electronics mounted to it" },
        ] },
      ] },
      { title: "Leg Design", content: [
        `The legs for the hexapod have three degrees of freedom: a hip servo that allows the entire leg to rotate side to side, and two servos in series that allow the upper leg and lower leg to rotate up and down. At the ends of the legs, there are free-spinning rubber tips that help with the walking gait and give the robot more traction with the ground.`,
        { src: "images/mechanical/leg-cad.png", width: 900, caption: "CAD model of the full leg assembly", alt: "CAD model of the entire leg including the hip servo assembly" },
        `From our early process of cardboard prototyping, we determined that each leg needed three degrees of freedom, as well as the location of each servo on the leg and the required torque specifications of the servos.`,
        { images: [
          { src: "images/gallery/cardboard-leg.jpg", caption: "Cardboard prototype of the leg structure and joints", alt: "Cardboard prototype made to visualize the robot’s leg structure, joints, and range of motion" },
          { src: "images/mechanical/leg-v1-cad.png", caption: "V1 leg assembly CAD", alt: "CAD model of the first leg, with a two-sided plywood lower leg" },
        ] },
        `Our first iteration consisted of an entire leg made out of 1/8-inch plywood. However, after testing a single leg, we realized that the assembly of the lower legs was a lot more difficult, as it resulted in us having sharp screws sticking out along with the legs rubbing together. One of the biggest changes we ended up making was to our lower legs. Originally, each lower leg consisted of two cut-out sheets of plywood that were connected with two bars. However, the team determined that having the legs end at a single point would make the walking kinematics a lot easier to calculate. One of the biggest challenges throughout this process was figuring out how to keep the legs lightweight while still making them strong enough to support the weight of the spider. We determined that the best way to fabricate the legs was to 3D print them out of PLA because of their unique shape. We also chose to 3D print the upper legs to cut down manufacturing time, as making the legs out of wood required gluing for 24 hours and gave a higher chance of tolerancing issues.`,
        { images: [
          { src: "images/mechanical/leg-v2-v3.jpg", caption: "Photo of our second and third leg prototypes, showing the decision to move away from a plywood structure and fully fabricate the legs out of PLA.", alt: "Two leg prototypes: the second version made with some plywood parts and the third made entirely of PLA" },
          { src: "images/mechanical/leg-v3-weight.jpg", caption: "V3 leg assembly", alt: "The third leg version on a scale reading 350 grams" },
        ] },
        `After printing our first set, the weight of the legs was a lot higher than anticipated, especially compared to the plywood version. Mass was a design constraint that we prioritized to minimize strain on the servos; however, due to the legs’ unique geometry and the manufacturing freedom that 3D printing gave us, we chose to pursue PLA over plywood. To minimize mass, we reduced the thickness of the legs to 1/8-inch and 10% infill, and through some preliminary testing, the legs seemed structurally sound with these changes. 3D printing parts allowed us to keep more material around the servo attachments where we needed the extra support as well.`,
        `Originally, the leg joints used the plastic servo horns as they were intended to be mechanical fuses. The servos were the most expensive part of our project, so in the case that our legs experienced too much force, we wanted the plastic horns to shear before the servos got damaged. However, we found that the torque that the hip and knee servos experienced sheared the plastic horns with normal walking, and since we wanted to implement more complex movements that would put the legs at a mechanical disadvantage, we made a last-minute decision to switch these joints to aluminum servo attachments instead.`,
        { images: [
          { src: "images/mechanical/leg-v4-cad.png", caption: "V4 leg assembly CAD", alt: "CAD model of the final leg" },
          { src: "images/mechanical/leg-v4-weight.jpg", caption: "Final leg design, which has thinner walls and weighs 334 grams.", alt: "The final leg, before painting, on a scale reading 334 grams" },
          { src: "images/mechanical/leg-v4-painted.jpg", caption: "Final leg with metal servo horns, swiveling rubber feet, and pink paint.", alt: "The final leg painted pink, with metal servo horns and a rubber foot" },
        ] },
      ] },
      { title: "Servo Selection", content: [
        `Another key decision was choosing the right servo. Through back-of-the-napkin math on the load on the servos, we found that we could expect up to 25–30 kg·cm of torque under normal operation. With this limitation, we had to find the cheapest servos that could maintain this torque, as many servos in this torque range were too expensive to buy 18 of. The one that we found and decided on was a 40 kg·cm servo, which was within our budget and met our mechanical requirements.`,
      ] },
    ],
  },

  /* ---------------- ELECTRICAL PAGE ---------------- */
  electrical: {
    title: "Electrical Design",
    banner: { src: "images/electrical/system-diagram.png", fit: "contain", caption: "Fig. 1: Electrical system diagram", alt: "Diagram of power and signal connections: battery, switch, power distribution board, three buck converters, terminal blocks, servos, Raspberry Pi, camera and Arduino Mega" },
    sections: [
      { title: "Final Design", content: [
        `The ultimate goal for the electrical system is to appropriately distribute power to the 18 leg joint servos, the Raspberry Pi, and the Arduino.`,
        { heading: "System Architecture" },
        `Our MCU is an Arduino Mega, which is responsible for controlling servo angles. The Raspberry Pi is our processor, which handles user input, computations, and sending commands to the Arduino.`,
        `There is a distinction between who is powering the servos, and who is commanding the servos. While the Arduino sends servo commands, servo power cannot be routed into the Arduino as well. The power supply needs to be separate in order to provide enough current for all 18 servos.`,
        `For the servos, our power supply comes from the battery. Top-down, battery power is sent into three buck converters, which split power across six servos each. To connect a single buck converter to six servos, we wired each buck converter output to a pair of 6-position terminal blocks, one for ground and one for power.`,
        `The battery has a parallel power route to the Raspberry Pi and Arduino. The Arduino uses a USB connection to the Raspberry Pi to receive power and servo commands.`,
        { heading: "Component Selection" },
        `We selected components based on the expected current draw of the system, the bulk of which is due to the servos. The servo datasheets specify the maximum stall current as 3.9A @ 6.8V, meaning a theoretical worst-case scenario for all 18 servos would be a 70.2A current draw. This is not a realistic estimate; not all servos will be experiencing max stall current simultaneously, and in initial testing we only measured brief 2A current spikes.`,
        `The battery we chose is an 11.1V, 5200 mAh, 80C, 3S LiPo battery. The 80C rating is more than sufficient to handle worst-case continuous current, and a 5200 mAh capacity allows us to get the most runtime while staying within budget.`,
        `Next, we needed to decide how to deliver battery power to the servos. The servos are powered by 5–6.8V, meaning we need to use DC-DC converters to step down battery voltage. DC-DC converter selection primarily hinged on output current capacity and budget. We ultimately decided on three 20A-rated adjustable buck converters, which was the most high-current and cost-effective option available to us. With three buck converters, each would provide power to six servos, which sets the estimated maximum current requirement per buck to roughly 12A.`,
        `We chose our power distribution module because it provides enough battery terminals for three buck converter inputs. The power distribution board ensures we have a common ground across the buck converters and servos. As a bonus, it includes an onboard 5V regulator which we used to power the Raspberry Pi. Finally, it exposes an XT60 connector, making it easy to interface with the battery. It was a convenient “catch-all” module and a clean, cost-effective option.`,
        `For wiring, we used 12-gauge wire rated for 20A since we expect the servos to draw no more than 12A per buck converter.`,
      ] },
      { title: "Bench Testing", content: [
        `We performed a bench test with the goal of appropriately configuring constant-current (CC) and constant-voltage (CV) on the bucks.`,
        `Importantly, we need to determine how much current the bucks can actually supply without experiencing a significant voltage drop. The 20A buck rating refers to the maximum current spike the buck can handle, but continuous current will come much closer to the 12A maximum expected draw.`,
        { src: "images/electrical/bench-test-setup.jpg", width: 900, caption: "Fig. 2: Buck converter bench test setup with a DC power supply and a DC electronic load. The power supply simulates the battery, and the load machine simulates the six servos per buck.", alt: "Electronic load reading 5.98 volts and 13.5 amps, wired to a buck converter" },
        { src: "images/electrical/bench-test-results.png", width: 900, caption: "Fig. 3: Bench test results. Constant current is set to the value before output voltage drops below minimum servo voltage.", alt: "Tables of output voltage against current for the three buck converters" },
        `The initial buck converter constant voltage was set roughly near the maximum servo voltage of 6.8V, the idea being to give the bucks as much headroom as possible for supplying current before undervolting the servos.`,
        `Constant current was incrementally increased on the load device until the buck was unable to keep a steady output above minimum servo voltage.`,
        `As it turns out, the bucks are able to consistently supply 12–13A while operating in the required 5–6.8V range, which works nicely with our 12A max servo draw estimate.`,
      ] },
      { title: "Challenges", content: [
        `We experienced random servo twitches to uncommanded positions during servo calibration. This was likely caused by floating signal wires picking up noise from nearby signal and power cables. To prevent this, 10kΩ pull-down resistors were added to each signal wire so that when they are not being commanded to any position, they stay in a known state.`,
        `Another issue we faced was a burning buck converter. There was a miscommunication within the team with our power and ground inputs to the servos. This caused one of our buck converters to short. After fixing the error, properly assigning power and ground, and finding a new buck converter, we were extra diligent about checking all of our wires.`,
        `We had two servos spontaneously smoke, which we suspect is due to awkward body positioning causing physical strain on the leg joint servos. To aid this, we put a hold on having the robot go over any objects where the servos would not be able to reach their desired angles due to pushback. Due to a last-minute burning servo, a 40 kg hip servo had to be replaced with a 10 kg servo so that the higher-torque servo could be used for a third joint servo.`,
      ] },
      { title: "Electrical Assembly Process", content: [
        `Once our components arrived, the electrical work began on the robot. We began by cutting off all of the power and ground header pins of all the servos, except for the third joint servos. For compatibility with our terminal blocks, fork connectors were crimped on. As for the power distribution board, we soldered 12-gauge wire to each of the pads except for a 16-gauge wire for the Pi’s required 5V. Since the mechanical housing for electrical components was not finalized at this point, the limited 12-gauge wire we bought was cut lengthy from the buck converters to the power distribution board. The buck converters were tuned for the voltage and amperage mentioned.`,
        `For the first design, the electronics all sat on the base in no particular order. The far-out third joint servos were all given an extension cable to get to the Arduino Mega in the middle and the terminal blocks. There were a lot of wires running around the robot frame to connect 18 servos, buck converters, and power.`,
        `Once the mechanical housing for the robot started to take shape, our electronics could be moved around and given a permanent location. The 10k ohm pull-down resistors were soldered onto a proto board to eliminate the need for a breadboard. As for wire management, the power and ground wires on each terminal block were taped together and under the block. The signal wires were taped into groups of three. The longer wires on the third joint were zip-tied to the leg to not allow for swaying of the wires.`,
        { images: [
          { src: "images/electrical/preliminary-setup.jpg", caption: "Fig. 4: Preliminary electrical setup", alt: "The robot on a lab bench with loose wires running across the base" },
          { src: "images/electrical/wire-management.jpg", caption: "Fig. 5: Electrical setup after wire management", alt: "The painted robot standing on the floor with its wires bundled" },
        ] },
      ] },
    ],
  },

  /* ---------------- SOFTWARE PAGE ---------------- */
  software: {
    title: "Software Design",
    banner: { src: "images/software/data-flow.png", fit: "contain", caption: "Data flow diagram", alt: "A laptop connected over Wi-Fi UDP to a Raspberry Pi, which connects over USB serial to an Arduino Mega" },
    sections: [
      { title: "Final Design", content: [
        `Our current software design is separated into three subsections: computer, Raspberry Pi, and Arduino. The code that runs on the computer deals with taking input from the user, the Raspberry Pi deals with calculating the inverse kinematics and state tracking of the robot, and the Arduino deals with moving the servos to the desired positions.`,
        { heading: "Computer" },
        `One goal for the robot was to make it untethered. In order to achieve this, we needed to take input remotely and send it over wireless communication. We also had the wish of transmitting a live video feed, and so we knew that we would require a lot of bandwidth. Therefore, we decided that Wi-Fi would be appropriate, especially because power consumption isn’t a big concern, thanks to the large battery. The code on the computer takes input from the user either by keyboard or joystick, depending on what is connected to the device. Then it packages the data into a comma-separated list of directional commands. This is then sent over Wi-Fi by UDP. We chose to use UDP because we wanted a protocol that would have low latency, and every package making it to the Raspberry Pi was not a high priority.`,
        { src: "images/software/computer-flow.png", width: 560, caption: "System diagram of how the computer takes user input and sends it to the Raspberry Pi", alt: "Flowchart: check for a joystick, take joystick or keyboard input, package it as a comma-separated list, and send it over UDP" },
        { heading: "Raspberry Pi" },
        `The Raspberry Pi is the brain of the robot. The data comes in through Wi-Fi and is translated into a movement the robot needs to execute. For translation in x and y and rotation in yaw, we have a tripod gait that lifts and moves three legs at a time. Having six legs is advantageous in this aspect because we are able to do an efficient gait that keeps at least 3 points of contact on the ground so that it maintains balance. Once the movement has been determined, we break up the motion into smaller movements that we update at a high frequency. This allows us to move smoothly across the gaits.`,
        `In order to calculate the servo angles, we used inverse kinematics for each leg. This calculation is possible by knowing the geometry of the leg and where the start and end points should be. This information is then packaged back into a list that is sent to the Arduino via USB serial. We chose USB serial due to its high bandwidth and easy wiring. The Raspberry Pi also has a Picamera attached to it which captures images at up to 200 Hz and sends them using TCP on Wi-Fi. This is then sent back to the computer.`,
        { src: "images/software/pi-flow.png", width: 480, caption: "System diagram that shows the flow from the Raspberry Pi receiving data until the Arduino receives data", alt: "Flowchart: parse input, determine gait direction, solve inverse kinematics, package servo angles, and send them over USB serial" },
        { heading: "Arduino" },
        `Finally, the code on the Arduino takes in the input, parses it, and updates each servo based on the target angle. It also contains offsets for each servo, as the servos’ teeth alignments are not uniform across multiple servos.`,
        { src: "images/software/arduino-flow.png", width: 480, caption: "System diagram showing how the Arduino receives data and updates the servos", alt: "Flowchart: parse input at each semicolon, set each servo angle in microseconds, and the robot moves" },
        { heading: "Simulation" },
        `In order to plan our gaits and test new movements, we always first tested in a simulation environment. This allowed us to safely test new movements and avoid damaging the physical robot. It also allowed us to test movement and tweak it while iterations were being made on the mechanical side.`,
        { src: "videos/simulation.mp4", width: 900, caption: "Video of the simulation showing all current movements programmed.", alt: "Video of the robot moving forward, turning, translating in the z axis, rotating in pitch and roll, sitting down and up, and waving" },
      ] },
      { title: "Process", content: [
        `At the start of the process, we wanted to spend extra time understanding the inverse kinematics and math behind how this worked. Not only was this a learning goal for our members, it would be important in understanding the process in defining a gait. We all independently researched, and came together to help each other fill the gaps in our knowledge. Through this process, we were able to map the steps we had to take to get from a body origin to the legs’ tip points.`,
        { src: "images/software/kinematics-whiteboard.jpg", width: 560, caption: "Sharing our work with one another to help each other understand", alt: "Photo of whiteboard with inverse kinematics calculations and drawing of a simple leg" },
        `Once we had a basic understanding of the concept, we built a roadmap.`,
        { ordered: true, list: [
          "Implement code for inverse kinematics for one leg",
          "Implement a simple gait for the leg to follow",
          "Create a model of the whole robot by creating six duplicates with a translation and rotation for each",
          "Have three legs in each gait cycle and offset the cycles by half the length of a cycle",
        ] },
        `With this plan in mind, we initially implemented our inverse kinematics in Arduino. This worked, but it was still only able to go back and forth between points. At this point, we realized that relying on the Arduino for the servo movement and calculations would be too time-consuming and troubling due to its single-core nature.`,
        `This is when we decided on the architecture of the data and which device would have which jobs. We decided that it would be best to use the Arduino solely for the purposes of controlling the servos, as we want the servos to stay up to date with the newest commands. The calculations then were pushed to the Raspberry Pi, and the Picamera had to be on the Pi. Then we were left with taking input, and as we aimed to be wireless, we needed another external device that could take input. Using a laptop was a great choice because it is readily available and removed the need to purchase another microprocessor.`,
        `Once the inverse kinematics was implemented on the Pi in Python, we programmed the gait. This process was simple. We defined it using a concave down parabola and a line that connected the two minima so that we define a rounded cone-like shape. Then we centered this around the neutral position of the leg for each leg and synchronized the movement. Once this process was completed, we had successfully implemented the walking gait.`,
      ] },
      { title: "Challenges", content: [
        `Our largest challenge was understanding the inverse kinematics and how to structure the code. We knew that this would be our hardest challenge from the start and that once we had implemented this, it would be rather simple adding more movement functionality. With this in mind we found it reasonable and, in retrospect, correct to spend the extra time at the start being thorough about understanding this process.`,
        `While we had minor issues to debug, most of them were typically easily fixed and didn’t cause extensive problems. However, one more complicated source of error came from the code having many dependencies on other files within the repo. As the code becomes more complicated and distributed across many files, keeping track of where everything was implemented and avoiding repetitive code was imperative. This forced us to restructure the code multiple times and make decisions on which classes and files would be managing which states and processes.`,
        `One issue we initially encountered came when we tried to communicate by using the broadcast IP address. We believe network security measures blocked these attempts, which led to successful local testing but unsuccessful cross-device testing. To solve this we tried using a static IP for the Pi so that we can hard-code that address into our code. Then, this caused issues when the IP address became unavailable. We believe that while the robot was off, another device connected and was assigned our robot’s static IP, which caused the Pi to be rejected when it attempted to rejoin with that IP.`,
      ] },
    ],
  },

  /* ---------------- GALLERY PAGE ---------------- */
  gallery: { title: "Gallery", videosTitle: "Videos", videos: videos, photosTitle: "Photos", photos: photos },

  // Button at the bottom of every page
  backToTop: "Back to top",
};
