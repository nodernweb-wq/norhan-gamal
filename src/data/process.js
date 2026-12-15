// ─────────────────────────────────────────────────────────────
// سكشن From sketch to set + الـ Before/After slider
// ─────────────────────────────────────────────────────────────

const process = {
  id: "process",
  title: "From sketch to set",
  intro: "A CASIO ad starts as an orange marker sketch of the living room and ends as the frame the family plays in.",
  badge: "04 STEPS · CASIO LK-265",
  steps: [
    {
      caption: "1) Hand sketch of the furniture plan",
      image: "/images/process/01-sketch.jpg",
      alt: "Hand drawn orange marker sketch of a furniture plan for the CASIO ad set",
      rotate: -1.4,
    },
    {
      caption: "2) Behind the scenes with lights & camera",
      image: "/images/process/02-behind-the-scenes.jpg",
      alt: "Behind the scenes of the CASIO ad shoot with lights and camera crew",
      rotate: 1.1,
    },
    {
      caption: "3) The finished set",
      image: "/images/process/03-finished-set.jpg",
      alt: "The finished set designed by Nourhan Gamal with a wooden desk and plant",
      rotate: -0.8,
    },
    {
      caption: "4) Final frame from the ad",
      image: "/images/process/04-final-frame.jpg",
      alt: "Final frame from the CASIO LK-265 ad showing a girl playing the keyboard",
      rotate: 1.3,
    },
  ],
  compare: {
    title: "Empty room to finished set",
    hint: "Drag the torn edge <->",
    before: {
      label: "Before preparation",
      image: "/images/process/compare-before.jpg",
      alt: "Empty industrial room with large windows before set preparation",
    },
    after: {
      label: "After",
      image: "/images/process/compare-after.jpg",
      alt: "The same room as a finished set with desk, plant and framed art",
    },
  },
};

export default process;
