export type WorkItem = {
  href: string;
  title: string;
  kicker: string;
  blurb: string;
  tags: string[];
  img: string;
  alt: string;
  github?: string;
};

export const WORK: WorkItem[] = [
  {
    href: "/work/ros2-perception-target",
    title: "Vision-guided pick cell",
    kicker: "ROS 2 Jazzy · Ubuntu 24.04",
    blurb:
      "Detector → pose in base_link → FSM + IK pick. 31.5 ms image→pose. 10/10 scripted cycles.",
    tags: ["ROS 2 Jazzy", "Perception", "Classical policy"],
    img: "/pick-cell.jpg",
    alt: "RViz pick cell: arm, PICK and PLACE markers",
    github: "https://github.com/Ailmhan/ros2-perception-target",
  },
  {
    href: "/work/anthro-arm",
    title: "7-DOF human-like arm",
    kicker: "PoE · DLS IK · not the pick cell",
    blurb:
      "398/504 of a front-of-chest grid is position-reachable. That point is not reachable at rest palm orientation. Stretched home is a singularity.",
    tags: ["Kinematics", "7-DOF", "Anthropomorphic"],
    img: "/anthro-arm.svg",
    alt: "Side-view stick figure of a 7-DOF anthropomorphic arm, rest and reach",
    github: "https://github.com/Ailmhan/anthro-arm",
  },
  {
    href: "/work/panda-mink",
    title: "Panda mink vs table",
    kicker: "mink · Menagerie Panda",
    blurb:
      "Circle through a table. Joint limits only: 0.31 mm tracking, −65 mm penetration. Collision limit: +27 mm clearance, 62 mm tracking.",
    tags: ["mink", "Franka Panda", "Collision IK"],
    img: "/panda-mink.png",
    alt: "Franka Emika Panda from MuJoCo Menagerie",
    github: "https://github.com/Ailmhan/panda-mink",
  },
  {
    href: "/work/shadow-curl",
    title: "Shadow Hand fingertip IK",
    kicker: "mink · Menagerie E3M5",
    blurb:
      "Five distal targets, mink+daqp. Mean error 83 → 12 mm. Thumb 21 mm. Not a grasp policy.",
    tags: ["mink", "Dexterous hand", "Menagerie"],
    img: "/shadow-hand.png",
    alt: "Shadow Hand E3M5 from MuJoCo Menagerie",
    github: "https://github.com/Ailmhan/shadow-curl",
  },
  {
    href: "/work/cell-gym",
    title: "Tabletop cup-pick env",
    kicker: "Gymnasium · MuJoCo",
    blurb: "Same pose / joints / gripper contract as PickPolicy. Residual-on-IK. Not the ROS cell.",
    tags: ["Gymnasium", "MuJoCo", "Observe / act"],
    img: "/env_reset.png",
    alt: "MuJoCo cell-gym plant",
    github: "https://github.com/Ailmhan/cell-gym",
  },
  {
    href: "/work/ppo-pick",
    title: "400k steps. Place 0/20.",
    kicker: "PPO · CPU · published miss",
    blurb: "Return −207 → +413. Classical 19/20 on the same plant. Checkpoint 173 KB.",
    tags: ["PPO", "CPU", "Honest failure"],
    img: "/ppo_curve.png",
    alt: "PPO dense return curve on CellPick-v0",
    github: "https://github.com/Ailmhan/cell-gym",
  },
];
