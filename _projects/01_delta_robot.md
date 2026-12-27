---
layout: project
title: Delta robot parallel manipulator
heading: Delta robot<br>parallel manipulator
description: My own 3D-printable delta robot with a gripper or a suction cup, simulated in ROS 2 Lyrical and in the browser. Not built yet.
img: assets/img/delta_robot_gripper.png
img_alt: Render of the delta robot with its gripper above a small work surface
importance: 1
category: academic
eyebrow: Robotics · Design & simulation
lead: A three-degree-of-freedom parallel robot of my own design, made for 3D printing. It has a gripper or a suction cup, ROS 2 control, Arduino firmware and an interactive browser simulator.
facts:
  - term: Context
    detail: My own design, begun as a 2025 course project
  - term: Methods &amp; tools
    detail: FreeCAD · ROS 2 Lyrical · C++ · Python · React · Arduino
  - term: Status
    detail: Designed and simulated, not built yet
figure:
  src: /assets/img/delta_robot_gripper.png
  width: 1543
  height: 1200
  alt: Render of the delta robot with three curved gray legs, three orange arms on thin black rods, and a gripper above a small work surface with colored targets
  caption: The gripper version, rendered from its CAD model in the browser simulator.
actions:
  - label: Explore the simulator
    url: /projects/01_delta_robot/sim/
  - label: Source code and CAD
    url: https://github.com/alexandergmzx/Delta_ROS2
---

<section class="project-section" aria-labelledby="overview">
  <h2 id="overview">The mechanism</h2>
  <div>
    <p>
      Three motors stay on the fixed base and move one shared platform through three pairs of thin rods. The rods keep the platform level, so the
      tool always points down. Because the motors do not travel with the tool, the moving parts stay light.
    </p>
    <table class="status-table">
      <thead>
        <tr><th scope="col">Dimension</th><th scope="col">Design value</th></tr>
      </thead>
      <tbody>
        <tr><th scope="row">Upper arm</th><td>100 mm</td></tr>
        <tr><th scope="row">Rod, between ball centers</th><td>186 mm</td></tr>
        <tr><th scope="row">Reach from the center</th><td>100 mm</td></tr>
        <tr><th scope="row">Motor range</th><td>0 to 85°</td></tr>
      </tbody>
    </table>
  </div>
</section>

<section class="project-section" aria-labelledby="design">
  <h2 id="design">Two tools</h2>
  <div>
    <p>
      The same robot takes a gripper or a suction cup. The frame, arms and joints are printed parts, and small hobby servos drive the arms. The
      repository holds the FreeCAD and STEP files, the parts to print, a budget and a build guide for each version.
    </p>
    <figure class="project-figure">
      <div class="figure-mat">
        <img
          src="{{ '/assets/img/delta_robot_suction-800.webp' | relative_url }}"
          width="1543"
          height="1200"
          loading="lazy"
          alt="Render of the delta robot with a suction cup holding a small orange cylinder above the work surface"
          data-zoomable
        >
      </div>
      <figcaption><span class="eyebrow">Figure 02</span> &nbsp; The suction version, in the same simulator.</figcaption>
    </figure>
  </div>
</section>

<section class="project-section" aria-labelledby="software">
  <h2 id="software">Software</h2>
  <div>
    <ul>
      <li>ROS 2 nodes that check each target, plan the move and limit the motor speed.</li>
      <li>
        Arduino UNO R4 firmware that runs the same C++ kinematics and safety limits as the ROS nodes. The servos stay off until the robot is armed.
      </li>
      <li>An emulated board that runs the same controller code, so the whole system can be tested without hardware.</li>
      <li>A FastAPI and React dashboard, which also runs as a browser-only simulator without ROS.</li>
    </ul>
  </div>
</section>

<section class="project-section" aria-labelledby="status">
  <h2 id="status">What is still open</h2>
  <div>
    <p>
      Nothing has been printed, wired or tested on hardware yet. The motion and the limits are checked in simulation, and the firmware compiles.
      Grip force, suction and accuracy can only be measured on the real robot.
    </p>
  </div>
</section>

<section class="project-section" aria-labelledby="credits">
  <h2 id="credits">Origin<br>&amp; credits</h2>
  <div>
    <p>
      The project was inspired by the delta robot of the
      <a href="https://www.academy.rwth-aachen.de/en/programs/short-courses/detail/summer-school-robot-operating-systems-essentials"
        >Robot Operating Systems Essentials</a
      >
      summer school at RWTH Aachen, where it began in 2025. My own design replaced the course robot in December 2026.
    </p>
    <p>
      I wrote the inverse kinematics with <a href="https://github.com/armandorodb">Armando Rodriguez</a>, robotics engineer at Universidad de
      Monterrey and my teammate on the course, who encouraged the project’s return in 2026. The code has changed a lot since, but his ideas remain
      an important part of the project.
    </p>
    <p class="credit">
      Robot CAD and the 3D models made from it: CC BY-NC-SA 4.0. Code: MIT. The project’s
      <a href="https://github.com/alexandergmzx/Delta_ROS2/blob/main/NOTICE">NOTICE</a> lists all credits and licenses.
    </p>
  </div>
</section>
