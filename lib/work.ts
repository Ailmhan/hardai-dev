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
      "Spherical shoulder, elbow, spherical wrist. 40/40 FK→IK, median 0.18 mm, ~4 ms. Typical adult lengths, not a measured person.",
    tags: ["Kinematics", "7-DOF", "Anthropomorphic"],
    img: "/anthro-arm.svg",
    alt: "Side-view stick figure of a 7-DOF anthropomorphic arm, rest and reach",
    github: "https://github.com/Ailmhan/anthro-arm",
  },
  {
    href: "/work/shadow-curl",
    title: "Shadow Hand scripted curl",
    kicker: "MuJoCo Menagerie · E3M5",
    blurb:
      "Vendored Shadow Robot MJCF. 20 position actuators, 30 DoF. Ramp a fist. Not a grasp policy and not a real hand.",
    tags: ["MuJoCo", "Dexterous hand", "Menagerie"],
    img: "/shadow-hand.png",
    alt: "Shadow Hand E3M5 from MuJoCo Menagerie",
    github: "https://github.com/Ailmhan/shadow-curl",
  },
  {
    href: "/work/cassie-pd",
    title: "Cassie PD vs free fall",
    kicker: "Agility Cassie · Menagerie",
    blurb:
      "Computed-torque PD on ten motors. At 0.5 s pelvis drop 0.20 m vs 0.83 m open-loop. Not a walk. Not a real Cassie.",
    tags: ["MuJoCo", "Biped", "PD"],
    img: "/cassie.png",
    alt: "Agility Cassie from MuJoCo Menagerie",
    github: "https://github.com/Ailmhan/cassie-pd",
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
