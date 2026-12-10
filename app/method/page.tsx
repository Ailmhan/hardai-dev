import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Method" };

export default function MethodPage() {
  return (
    <article>
      <p className="meta">Method</p>
      <h1>Show the cell loop. Do not inflate it.</h1>
      <p className="lead">
        Hiring teams in perception and integration ask whether a detection
        becomes a pose in the robot frame, and whether the motion loop fails
        honestly. This site is built around that question.
      </p>
      <h2>Policy, without a trained agent</h2>
      <p>
        The cell already speaks observe / act. That is how a learned policy
        would plug in later. This campaign does not train one. Transferable
        ideas from humanoid / RL literature (Kevin Zakka’s mink and Playground
        stack; residual vs classical; abort; sim-to-real honesty) are written
        out on{" "}
        <Link href="/method/policy">/method/policy</Link>
        . Lynch &amp; Park <em>Modern Robotics</em> stays the kinematics
        textbook on the CV.
      </p>
      <h2>What goes public</h2>
      <ul>
        <li>Cloneable ROS 2 Jazzy code with a launch file and pytest.</li>
        <li>Measured numbers from the machine that built the repo, with date and hardware.</li>
        <li>A classical policy with the same observe/act split a learned policy would use later.</li>
        <li>An explicit “what this is not” list on every case.</li>
      </ul>
      <h2>What does not go public</h2>
      <ul>
        <li>Trained robot policies. There are none to show.</li>
        <li>A dump of 50+ GitHub repos that are not this cell.</li>
        <li>Backdated git. Commits are dated when they landed.</li>
        <li>Isaac Sim or Gazebo as a substitute for a TF target you can echo.</li>
      </ul>
      <h2>Letters</h2>
      <p>
        Cold mail waits until the public repo has real commits across more than
        one day and the case study URL is stable. A one-day-old repository is
        not sent to a CEO.
      </p>
      <h2>Stack for the cell</h2>
      <p>
        ROS 2 Jazzy, Ubuntu 24.04, Ultralytics YOLOv8n (COCO, class cup), TF2,
        vision_msgs, ament_python, GitHub Actions. The website is Next.js 15 on
        Vercel at this domain.
      </p>
    </article>
  );
}
