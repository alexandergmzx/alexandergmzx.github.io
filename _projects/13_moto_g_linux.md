---
layout: project
title: Liberating the Moto G
description: Standard Linux on a 2019 Moto G7, so an old phone can become a robot computer. The kernel is out as an alpha version.
permalink: /moto-g/
img: assets/img/moto_g7_phosh_card.png
img_alt: The Phosh app grid on a Moto G7 running Nura
importance: 0 # first in the personal group
category: personal
github: https://github.com/alexandergmzx/moto-g7-river-linux
eyebrow: Embedded Linux · Personal project
lead: Standard Linux on a phone from 2019, so it can work again as a robot computer. The goal is robots with their own local AI, and cheap old phones that stay useful. My Moto G7 kernel is now out as an alpha version.
facts:
  - term: Context
    detail: Personal project, since December 2026
  - term: Methods & tools
    detail: Linux kernel · C · Device tree · Nura · libcamera
  - term: Status
    detail: Alpha, tested on one phone. No robot yet
figure:
  src: /assets/img/moto_g7_phosh.png
  width: 1080
  height: 2140
  alt: Phone screen showing the Phosh app grid, with a terminal window above it that lists the river29 kernel, three detected cameras and the motion, light and proximity sensors
  caption: "The Moto G7 running Nura with the Phosh interface, on the river29 kernel, December 2026. The terminal lists the chips the system detects. The proximity sensor is listed too; it did not respond on that kernel, and works since riverX15. Screenshot from the [project repository](https://github.com/alexandergmzx/moto-g7-river-linux), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)."
actions:
  - label: Get the alpha
    url: https://github.com/alexandergmzx/moto-g7-river-linux/releases/tag/riverX18
  - label: Source code
    url: https://github.com/alexandergmzx/moto-g7-river-linux
  - label: Full device status
    url: https://github.com/alexandergmzx/moto-g7-river-linux/blob/main/devices/river/device.md#what-works
---

<section class="project-section" aria-labelledby="why">
<h2 id="why">Why</h2>
<div markdown="1">

I want to liberate more Moto G phones, because they are the phones of the low and middle class, and they lose official support. Putting Linux on them would be a great deal: removing tech garbage and putting more value on old devices. I want to use them as robot computers, given they have mics, cameras, IMUs and such.

Three facts behind that:

- The last Motorola software on my phone is Android 10, with a bootloader [dated January 2021](https://github.com/alexandergmzx/moto-g7-river-linux/blob/main/devices/river/device.md#identity), two years after the phone came out.
- Volunteers still build a newer Android for it, [LineageOS](https://wiki.lineageos.org/devices/river/). Those builds keep the phone's original Linux 4.9 kernel, a series that [ended in January 2023](https://endoflife.date/linux). Nura already runs this phone on Linux 7.1, and my kernels build on that. The 7.1 series has ended too, in September 2026, so moving to a newer one is part of the work.
- In the third quarter of 2024, about [one in five smartphones in use in Mexico](https://www.theciu.com/publicaciones-2/2024/12/9/smartphones-transformacin-en-las-preferencias-de-los-usuarios) was a Motorola (21.7 %, The CIU).

</div>
</section>

<section class="project-section" aria-labelledby="alpha">
<h2 id="alpha">The alpha</h2>
<div>
<p>A cheap phone from 2019 already has what a small robot needs: cameras, microphones, a speaker, motion sensors, Wi-Fi, LTE, a battery and a screen, in one pocket-size computer. Since 27 December 2026, the kernel that opens it up is out as an <a href="https://github.com/alexandergmzx/moto-g7-river-linux/releases/tag/riverX18">alpha version</a>, River X18.</p>
<ul>
<li><strong>For robots with their own local AI.</strong> The goal is a robot that sees, listens and decides on the phone itself, without sending its camera and microphones to somebody's cloud. The senses work today. Running AI models on the phone is the next thing to try.</li>
<li><strong>For the phones in the drawer.</strong> Millions of people buy phones in this price range, and the software stops long before the hardware does. Mine makes calls, sends messages, goes online and plays the radio on standard Linux.</li>
<li><strong>For anyone who wants to learn, fix or build on it.</strong> The full kernel source patch, the configuration and the test records are public.</li>
</ul>
<p><strong>On the way:</strong> <a href="https://github.com/alexandergmzx/moto-g7-river-linux/blob/main/docs/research/river-mobian-port.md#first-start-2026-12-24">Mobian</a>, a Debian for phones, which already starts on mine from a microSD card, and a move to the latest kernel.</p>
<p class="credit">Good to know about this first alpha: it is a kernel for developers to build on, not an installer yet. It was tested on one phone, an XT1962-4 with a replaced BOE screen; touch may not work with other screens. Wi-Fi, calls and mobile data also need the <a href="https://github.com/alexandergmzx/moto-g7-river-linux/blob/main/devices/river/fixes/README.md">fixes in the repository</a>. The download does not charge the phone, so charge in <a href="https://github.com/alexandergmzx/moto-g7-river-linux/blob/main/docs/guides/river-fastboot-topup.md">Motorola's fastboot mode</a>, and do not copy my charging setup to another phone. Make a backup and read the <a href="https://github.com/alexandergmzx/moto-g7-river-linux/blob/main/docs/release-riverX18.md#read-this-before-you-try-it">notes before you try it</a>.</p>
</div>
</section>

<section class="project-section" aria-labelledby="today">
<h2 id="today">What a robot<br />could use today</h2>
<div>
<p>Measured on one phone, in December 2026. Each result links to its record and names the kernel it was seen on. The daily kernel is <a href="https://github.com/alexandergmzx/moto-g7-river-linux/blob/main/devices/river/approvals/riverX18-daily.md#outcome">riverX18</a>, since 26 December.</p>
<table class="status-table">
<thead>
<tr><th scope="col">Part</th><th scope="col">Result</th><th scope="col">Kernel, date</th></tr>
</thead>
<tbody>
<tr class="status-group"><th colspan="3" scope="colgroup">Works</th></tr>
<tr><th scope="row">Cameras</th><td>All three stream, one at a time, in a test tool. Main 1272 × 720 at 30 frames per second, front 3256 × 2448 at 25.7, depth 2584 × 1944 at 7.5 to 10. No autofocus.</td><td><a href="https://github.com/alexandergmzx/moto-g7-river-linux/blob/main/devices/river/logs/2026-12-12-river26-cameras-night.txt">river26, 12 Dec</a></td></tr>
<tr><th scope="row">Microphones</th><td>All three record.</td><td><a href="https://github.com/alexandergmzx/moto-g7-river-linux/blob/main/devices/river/logs/2026-12-12-river25-mics.txt">river25, 12 Dec</a></td></tr>
<tr><th scope="row">Loudspeaker</th><td>Plays, with the volume capped on purpose.</td><td><a href="https://github.com/alexandergmzx/moto-g7-river-linux/blob/main/devices/river/logs/2026-12-12-river26-speaker.txt">river26, 12 Dec</a></td></tr>
<tr><th scope="row">Accelerometer</th><td>The screen follows every quarter turn of the phone.</td><td><a href="https://github.com/alexandergmzx/moto-g7-river-linux/blob/main/devices/river/approvals/riverX14.md#outcome">riverX14, 24 Dec</a></td></tr>
<tr><th scope="row">Light sensor</th><td>Reacts to room light and reads 0 in the dark.</td><td><a href="https://github.com/alexandergmzx/moto-g7-river-linux/blob/main/devices/river/logs/2026-12-12-river-therm-and-light.txt">river28, 12 Dec</a></td></tr>
<tr><th scope="row">Proximity</th><td>Sees a hand laid on the glass. A palm about 3 cm above it did not count as near.</td><td><a href="https://github.com/alexandergmzx/moto-g7-river-linux/blob/main/devices/river/approvals/riverX15-daily.md#outcome">riverX15, 24 Dec</a></td></tr>
<tr><th scope="row">Wi-Fi</th><td>Works.</td><td><a href="https://github.com/alexandergmzx/moto-g7-river-linux/blob/main/docs/release-riverX12.md#what-works">riverX12, 20 Dec</a></td></tr>
<tr><th scope="row">Mobile data</th><td>LTE: 10 of 10 pings, up to 1.87 MB/s.</td><td><a href="https://github.com/alexandergmzx/moto-g7-river-linux/blob/main/devices/river/approvals/riverX18-outdoor.md#outcome">riverX18, 26 Dec</a></td></tr>
<tr><th scope="row">Bluetooth</th><td>Headphone sound, and a keyboard that reconnects by itself.</td><td><a href="https://github.com/alexandergmzx/moto-g7-river-linux/blob/main/devices/river/logs/2026-12-18-unplugged-and-handson.txt">river29, 18 Dec</a></td></tr>
<tr><th scope="row">Phone calls, SMS</th><td>Calls in and out with sound in both directions, on the earpiece and a headset. Messages sent and received.</td><td><a href="https://github.com/alexandergmzx/moto-g7-river-linux/blob/main/devices/river/approvals/riverX18-outdoor.md#outcome">riverX18, 26 Dec</a></td></tr>
<tr><th scope="row">Internet calls</th><td>WhatsApp calls work both ways on the loudspeaker, with no echo at the other end.</td><td><a href="https://github.com/alexandergmzx/moto-g7-river-linux/blob/main/devices/river/approvals/river-apps.md#whatsapp-calls-and-a-4-pole-headset-2026-12-27">riverX18, 27 Dec</a></td></tr>
<tr><th scope="row">USB host</th><td>Flash drive, keyboard, mouse and wired network through a hub that the phone powers.</td><td><a href="https://github.com/alexandergmzx/moto-g7-river-linux/blob/main/devices/river/logs/2026-12-18-unplugged-and-handson.txt">river29, 18 Dec</a></td></tr>
<tr class="status-group"><th colspan="3" scope="colgroup">Partly</th></tr>
<tr><th scope="row">Gyroscope</th><td>Reads. Tested only with the phone at rest.</td><td><a href="https://github.com/alexandergmzx/moto-g7-river-linux/blob/main/devices/river/logs/2026-12-11-river18-imu.txt">river18, 11 Dec</a></td></tr>
<tr><th scope="row">Compass</th><td>Reads, not calibrated, so it gives no heading yet.</td><td><a href="https://github.com/alexandergmzx/moto-g7-river-linux/blob/main/devices/river/logs/2026-12-12-river27.txt">river27, 12 Dec</a></td></tr>
<tr><th scope="row">Battery level</th><td>Follows use. Not yet compared over a full charge.</td><td><a href="https://github.com/alexandergmzx/moto-g7-river-linux/blob/main/devices/river/approvals/riverX12-daily.md#trial-period">riverX12, 21 Dec</a></td></tr>
<tr><th scope="row">GPS</th><td>Finds its position: after 2 to 3.5 minutes at first, then in 18 and 25 seconds. Not yet tested under open sky.</td><td><a href="https://github.com/alexandergmzx/moto-g7-river-linux/blob/main/devices/river/approvals/riverX18-outdoor.md#outcome">riverX18, 26 Dec</a></td></tr>
<tr><th scope="row">Charging</th><td>With my own setup, which is not in the alpha download: charges by itself from a PC USB port, slowly (300 mA), and stops at about 75 %. Wall chargers do not work under Linux yet; for those, the phone restarts into Motorola's fastboot mode.</td><td><a href="https://github.com/alexandergmzx/moto-g7-river-linux/blob/main/devices/river/approvals/riverX18-charging.md#outcome">riverX18, 26 Dec</a></td></tr>
<tr class="status-group"><th colspan="3" scope="colgroup">Open</th></tr>
<tr><th scope="row">USB serial boards</th><td>Not tried. This is one way to connect a motor controller.</td><td>None</td></tr>
</tbody>
</table>
<p class="credit">These results come from kernels I built, except where the table says otherwise. The public Nura wiki still lists several of these parts as not working, which is right for the kernel Nura ships.</p>
</div>
</section>

<section class="project-section" aria-labelledby="roadmap">
<h2 id="roadmap">Roadmap</h2>
<div>
<ul>
<li><strong>Done: one Moto G7, and an alpha version of its kernel.</strong> Linux starts, and the parts listed under Works can be used.</li>
<li><strong>Now: better charging.</strong> Automatic charging from a PC works on my phone with riverX18, through my own setup that is not in the alpha download. In a supervised charge on 27 December, the charger chip <a href="https://github.com/alexandergmzx/moto-g7-river-linux/blob/main/devices/river/approvals/riverX18-ceiling.md#outcome-of-the-repeat-2026-12-27">held its voltage by itself</a> for 35 minutes. That is the base for the next step, a daily charge to about 95 %. Wall chargers are still open.</li>
<li><strong>Next: Mobian and the latest kernel.</strong> Mobian already starts from a microSD card on my phone.</li>
<li><strong>Planned: a second Moto G.</strong> The G7 Power and the G7 Play are the candidates, because they use the same Snapdragon 632 chip.</li>
<li><strong>Planned: the robot computer.</strong> The phone runs Linux, the cameras, the sound and local AI. A microcontroller drives the motors.</li>
</ul>
<figure class="plan-figure">
<div class="plan-flow">
<div class="plan-box"><strong>Moto G</strong><span>Linux, local AI, cameras, microphones, motion sensor</span></div>
<div class="plan-link"><span>USB or Wi-Fi</span></div>
<div class="plan-box"><strong>Microcontroller</strong><span>Motor timing, safety stop</span></div>
<div class="plan-link"><span>Wires</span></div>
<div class="plan-box"><strong>Robot</strong><span>Motors, wheels, battery</span></div>
</div>
<figcaption>Plan, not built.</figcaption>
</figure>
<p>The link between phone and microcontroller is still an open choice. With a USB device plugged in, the phone has powered it in every test so far. Charging the phone at the same time has not been tested. Nura has no ROS 2 packages of its own, so the likely way is a container, which I have not tested.</p>
<p>Phones have driven robots before. <a href="https://arxiv.org/abs/2008.10631">OpenBot</a> (2020) puts one on a $50 robot body, and <a href="https://arxiv.org/abs/2610.08737">PhoneBot</a> (UCLA, 2026) walks a small humanoid with one; two of its four test phones are Moto G models. Both keep Android. What I am after is the same job on a standard, up-to-date Linux.</p>
</div>
</section>

<section class="project-section" aria-labelledby="credits">
<h2 id="credits">Credits</h2>
<div>
<p>Most of what makes this phone run was written by other people:</p>
<ul>
<li><a href="https://nura.eco/">Nura</a>, called postmarketOS until September 2026, is the Linux system. The interface is <a href="https://phosh.mobi/">Phosh</a>.</li>
<li>Val Packett wrote the Moto G7 device tree that all of this stands on, and the wiring for the front and depth cameras. Barnabás Czémán maintains the <a href="https://github.com/msm8953-mainline/linux">kernel fork</a> it lives in. PentBeear made the first port, on Motorola's old kernel.</li>
<li>Drivers I started from: Job Noorman and Luca Weiss (touch), Luca Weiss (front camera), Val Packett and Marc Lainez (battery gauge), Konrad Dybcio (flash), Hikmah Gumelar (main camera), Vitalii Skorkin (depth camera), Griffin Kroah-Hartman with Luca Weiss (vibration).</li>
</ul>
<p>My part: finding out why touch and Wi-Fi failed on this phone; getting the modem to start on Nura (Val Packett had already traced the same fault); the wiring that connects sound, the main camera and the motion, compass and light sensors to the kernel; the light sensor and FM radio drivers; a suspend fix for the sound chip; and the test tools and records. None of it has been sent to the official projects yet.</p>
<p class="credit">Parts of the code and notes were written with AI assistance. They are local test work and are not submitted to projects that do not accept AI-assisted contributions.</p>
</div>
</section>
