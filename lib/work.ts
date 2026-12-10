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
  {
    href: "/work/pick-policy",
    title: "Classical pick FSM, no ROS",
    kicker: "observe / act · abort",
    blurb:
      "The same PickPolicy as the ROS node, pip-installable. Workspace gate, table snap, IK jitter, abort → home.",
    tags: ["FSM", "IK", "Diagnostics"],
    img: "/pick-cell.jpg",
    alt: "RViz pick cell used as the policy case still",
    github: "https://github.com/Ailmhan/pick-policy",
  },
  {
    href: "/work/tool-down-ik",
    title: "Closed-form tool-down IK",
    kicker: "6-axis · no MoveIt",
    blurb:
      "Same lengths as the URDF stand-in. Wrist locked down. Reach grid at table z. CLI prints joints + TCP error.",
    tags: ["Kinematics", "Reach", "pytest"],
    img: "/env_place.png",
    alt: "Tabletop plant used as the IK still",
    github: "https://github.com/Ailmhan/tool-down-ik",
  },
  {
    href: "/work/det-hold",
    title: "N-frame detection hold",
    kicker: "Hysteresis · lost-target",
    blurb:
      "Min score, proximity, timeout. A tracker that flips every frame is not a grasp. Same gate as PickPolicy.observe_target.",
    tags: ["Perception", "Gate", "pytest"],
    img: "/pick-cell.jpg",
    alt: "Detection overlay still from the pick cell",
    github: "https://github.com/Ailmhan/det-hold",
  },
  {
    href: "/work/plane-snap",
    title: "Mug prior, then table plane",
    kicker: "No depth camera",
    blurb:
      "Pinhole Z from bbox height, then snap z = 0.09 m. The two depth stories the ROS cell actually uses.",
    tags: ["Depth prior", "Pinhole", "pytest"],
    img: "/env_grasp.png",
    alt: "Grasp still from the MuJoCo plant",
    github: "https://github.com/Ailmhan/plane-snap",
  },
];
