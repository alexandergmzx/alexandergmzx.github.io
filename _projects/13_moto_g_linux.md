---
layout: project
title: Liberating the Moto G
description: Standard Linux on a 2019 Moto G7, so an old phone can become a robot computer. Now a beta, on my development phone.
permalink: /moto-g/
img: assets/img/moto_g7_phosh_card.png
img_alt: The Phosh app grid on a Moto G7 running Nura
importance: 0 # first in the personal group
category: personal
github: https://github.com/alexandergmzx/moto-g7-river-linux
eyebrow: Embedded Linux · Personal project
lead: Standard Linux on a phone from 2019, so it can work again as a robot computer. The goal is robots with their own local AI, and cheap old phones that stay useful. It is now a beta on my Moto G7, a development phone, with its limits written down.
facts:
  - term: Context
    detail: Personal project, since December 2026
  - term: Methods & tools
    detail: Linux kernel · C · Device tree · Nura · libcamera
  - term: Status
    detail: Beta, on one development phone. No robot yet
figure:
  src: /assets/img/moto_g7_phosh.png
  width: 1080
  height: 2140
  alt: Phone screen showing the Phosh app grid, with a terminal window above it that lists the river29 kernel, three detected cameras and the motion, light and proximity sensors
  caption: "The Moto G7 running Nura with the Phosh interface, on the river29 kernel, December 2026. The terminal lists the chips the system detects. The proximity sensor is listed too; it did not respond on that kernel, and works since riverX14. Screenshot from the [project repository](https://github.com/alexandergmzx/moto-g7-river-linux), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)."
actions:
  - label: Read about the beta
    url: https://github.com/alexandergmzx/moto-g7-river-linux/blob/main/docs/release-riverX18-beta.md
  - label: Get the kernel (alpha)
    url: https://github.com/alexandergmzx/moto-g7-river-linux/releases/tag/riverX18
  - label: Source code
    url: https://github.com/alexandergmzx/moto-g7-river-linux
  - label: Full device status
    url: https://github.com/alexandergmzx/moto-g7-river-linux/blob/main/devices/river/device.md#what-works
---

<section class="project-section" aria-labelledby="story">
<h2 id="story">From the drawer<br />to the sky</h2>
<div markdown="1">

**It felt like reviving a phone from the trash.** It came in a "transparent" case that had turned brown, and everything under it was dirty. The screen was cracked, the white glass on the back was cracked, and the battery was weak. It was a cheap used Moto G7 from 2019, and Motorola had stopped updating it years before. I still have that case.

{% include figure.liquid loading="lazy" path="assets/img/moto_g7_cases.jpg" class="mt-3 img-fluid rounded z-depth-1" zoomable=true alt="Two phone cases side by side on a cutting mat: on the left the Moto G7 in a black case, on the right the empty old case, brown and stained" caption="My Moto G7 in its new black case, and the old one it came in. That one was transparent once." %}

I replaced the screen myself and cleaned the back with dish soap. The USB socket and the headphone socket needed cleaning too. The glass is still cracked, but in its new black case the phone looks brand new.

<div class="row mt-3">
<div class="col-4">
{% include figure.liquid loading="lazy" path="assets/img/moto_g7_jack_dirty.jpg" class="img-fluid rounded z-depth-1" zoomable=true alt="Close-up of the headphone socket with brown dirt on its rim" caption="The headphone socket, before." %}
</div>
<div class="col-4">
{% include figure.liquid loading="lazy" path="assets/img/moto_g7_jack_clean.jpg" class="img-fluid rounded z-depth-1" zoomable=true alt="Close-up of the same headphone socket with a clean rim and bright metal inside" caption="After." %}
</div>
<div class="col-4">
{% include figure.liquid loading="lazy" path="assets/img/moto_g7_usb_clean.jpg" class="img-fluid rounded z-depth-1" zoomable=true alt="Close-up of the USB-C socket, clean, with scratches around it" caption="The USB socket, after." %}
</div>
</div>

{% include figure.liquid loading="lazy" path="assets/img/moto_g7_back.jpg" class="img-fluid rounded z-depth-1 d-block mx-auto" max-width="360px" zoomable=true alt="The white glass back of the Moto G7, clean, with long cracks from the top right corner" caption="Under the case: clean, and still cracked." %}

The inside took longer. I unlocked it, and on 9 December 2026 it started standard Linux for the first time. The picture was there, but it did not feel my finger: the new screen had a touch chip that the system did not know. By the end of that day it did.

Then it got its senses back, one at a time. First the motion sensors and the three cameras, then the microphones and the speaker. On 24 December it charged by itself under Linux. On 26 December it carried a phone call, with sound in both directions, on a kernel I built.

It is still a cheap old phone. From a computer's USB port it charges slowly. Since 31 December it also charges by itself from a USB-C wall charger, at up to 2 A; that is new and tried with one charger. But it sees, hears, feels which way is down, finds its position and goes online by itself. That is a good part of what a small flying machine needs to know about the world.

**So that is where I want to take it.** In 2013 NASA put three small satellites in orbit [with ordinary phones as their computers](https://phys.org/news/2013-04-nasa-successfully-smartphone-satellites.pdf). They were called Graham, Bell and [Alexander](https://en.wikipedia.org/wiki/PhoneSat). Mine will start on a workbench: first a model satellite, then a balloon, then a drone. None of the three is built yet.

</div>
</section>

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
<h2 id="alpha">Alpha,<br />then beta</h2>
<div>
<p>A cheap phone from 2019 already has what a small robot needs: cameras, microphones, a speaker, motion sensors, Wi-Fi, LTE, a battery and a screen, in one pocket-size computer. Since 27 December 2026, the kernel that opens it up is out as an <a href="https://github.com/alexandergmzx/moto-g7-river-linux/releases/tag/riverX18">alpha version</a>, River X18.</p>
<ul>
<li><strong>For robots with their own local AI.</strong> The goal is a robot that sees, listens and decides on the phone itself, without sending its camera and microphones to somebody's cloud. The senses work today. Running AI models on the phone is the next thing to try.</li>
<li><strong>For the phones in the drawer.</strong> Millions of people buy phones in this price range, and the software stops long before the hardware does. Mine makes calls, sends messages, goes online and plays the radio on standard Linux.</li>
<li><strong>For anyone who wants to learn, fix or build on it.</strong> The full kernel source patch, the configuration and the test records are public.</li>
</ul>
<p><strong>Since 31 December it is a <a href="https://github.com/alexandergmzx/moto-g7-river-linux/blob/main/docs/release-riverX18-beta.md">beta</a>:</strong> the alpha's kernel with two changed drivers, for charging and for the battery percentage, and much more around it. The phone charges by itself to about 92 % from a PC, its battery percentage follows the voltage, a WhatsApp call (from its web page, in Firefox) opens a screen with Answer and Decline, and I can debug an ESP32 board from the phone. The page says what works, what works partly and what is missing.</p>
<p><strong>On the way:</strong> <a href="https://github.com/alexandergmzx/moto-g7-river-linux/blob/main/docs/research/river-mobian-port.md#first-start-2026-12-24">Mobian</a>, a Debian for phones, which already starts on mine from a microSD card, and a move to the latest kernel.</p>
<p class="credit">Good to know about the download, which is still the alpha's: it is a kernel for developers to build on, not an installer yet. It was tested on one phone, an XT1962-4 with a replaced BOE screen; touch may not work with other screens. Wi-Fi, calls and mobile data also need the <a href="https://github.com/alexandergmzx/moto-g7-river-linux/blob/main/devices/river/fixes/README.md">fixes in the repository</a>. The download has the older battery percentage and does not charge the phone, so charge in <a href="https://github.com/alexandergmzx/moto-g7-river-linux/blob/main/docs/guides/river-fastboot-topup.md">Motorola's fastboot mode</a>, and do not copy my charging setup to another phone. Make a backup and read the <a href="https://github.com/alexandergmzx/moto-g7-river-linux/blob/main/docs/release-riverX18.md#read-this-before-you-try-it">notes before you try it</a>.</p>
</div>
</section>

<section class="project-section" aria-labelledby="today">
<h2 id="today">What a robot<br />could use today</h2>
<div>
<p>Measured on one phone, in December 2026. Each result links to its record and names the kernel it was seen on. The installed kernel is <a href="https://github.com/alexandergmzx/moto-g7-river-linux/blob/main/devices/river/approvals/riverX18-daily.md#outcome">riverX18</a>, since 26 December.</p>
<table class="status-table">
<thead>
<tr><th scope="col">Part</th><th scope="col">Result</th><th scope="col">Kernel, date</th></tr>
</thead>
<tbody>
<tr class="status-group"><th colspan="3" scope="colgroup">Works</th></tr>
<tr><th scope="row">Microphones</th><td>All three record.</td><td><a href="https://github.com/alexandergmzx/moto-g7-river-linux/blob/main/devices/river/logs/2026-12-12-river25-mics.txt">river25, 12 Dec</a></td></tr>
<tr><th scope="row">Loudspeaker</th><td>Plays, with the volume capped on purpose.</td><td><a href="https://github.com/alexandergmzx/moto-g7-river-linux/blob/main/devices/river/logs/2026-12-12-river26-speaker.txt">river26, 12 Dec</a></td></tr>
<tr><th scope="row">Accelerometer</th><td>The screen follows every quarter turn of the phone.</td><td><a href="https://github.com/alexandergmzx/moto-g7-river-linux/blob/main/devices/river/approvals/riverX14.md#outcome">riverX14, 24 Dec</a></td></tr>
<tr><th scope="row">Light sensor</th><td>Reacts to room light and reads 0 in the dark.</td><td><a href="https://github.com/alexandergmzx/moto-g7-river-linux/blob/main/devices/river/logs/2026-12-12-river-therm-and-light.txt">river28, 12 Dec</a></td></tr>
<tr><th scope="row">Proximity</th><td>Sees a hand laid on the glass. A palm about 3 cm above it did not count as near.</td><td><a href="https://github.com/alexandergmzx/moto-g7-river-linux/blob/main/devices/river/approvals/riverX15-daily.md#outcome">riverX15, 24 Dec</a></td></tr>
<tr><th scope="row">Wi-Fi</th><td>Works.</td><td><a href="https://github.com/alexandergmzx/moto-g7-river-linux/blob/main/docs/release-riverX12.md#what-works">riverX12, 20 Dec</a></td></tr>
<tr><th scope="row">Mobile data</th><td>LTE: 10 of 10 pings, up to 1.87 MB/s.</td><td><a href="https://github.com/alexandergmzx/moto-g7-river-linux/blob/main/devices/river/approvals/riverX18-outdoor.md#outcome">riverX18, 26 Dec</a></td></tr>
<tr><th scope="row">Bluetooth</th><td>Headphone sound, and a keyboard that reconnects by itself.</td><td><a href="https://github.com/alexandergmzx/moto-g7-river-linux/blob/main/devices/river/logs/2026-12-18-unplugged-and-handson.txt">river29, 18 Dec</a></td></tr>
<tr><th scope="row">Phone calls, SMS</th><td>Calls in and out with sound in both directions, heard on the earpiece or wired headphones. The microphone of a wired headset does not work yet. Messages sent and received.</td><td><a href="https://github.com/alexandergmzx/moto-g7-river-linux/blob/main/devices/river/approvals/riverX18-outdoor.md#outcome">riverX18, 26 Dec</a></td></tr>
<tr><th scope="row">Internet calls</th><td>WhatsApp Web calls in Firefox work both ways on the loudspeaker, with no echo at the other end.</td><td><a href="https://github.com/alexandergmzx/moto-g7-river-linux/blob/main/devices/river/approvals/river-apps.md#whatsapp-calls-and-a-4-pole-headset-2026-12-27">riverX18, 27 Dec</a></td></tr>
<tr><th scope="row">USB host</th><td>Flash drive, keyboard, mouse and wired network through a hub that the phone powers, with at most 1 A for everything together.</td><td><a href="https://github.com/alexandergmzx/moto-g7-river-linux/blob/main/devices/river/logs/2026-12-18-unplugged-and-handson.txt">river29, 18 Dec</a></td></tr>
<tr><th scope="row">USB serial boards</th><td>An ESP32-S3 board through the hub: the phone reads it, restarts it and debugs it, with breakpoints. This is one way to connect a motor controller.</td><td><a href="https://github.com/alexandergmzx/moto-g7-river-linux/blob/main/devices/river/device.md#timeline">riverX18, 30 Dec</a></td></tr>
<tr class="status-group"><th colspan="3" scope="colgroup">Partly</th></tr>
<tr><th scope="row">Cameras</th><td>All three stream, one at a time, in a test tool. Main 1272 × 720 at 30 frames per second, front 3256 × 2448 at 25.7, depth 2584 × 1944 at 7.5 to 10. The Camera app takes photos with all three. No autofocus, and at some starts the cameras are missing until the next one.</td><td><a href="https://github.com/alexandergmzx/moto-g7-river-linux/blob/main/devices/river/logs/2026-12-12-river26-cameras-night.txt">river26, 12 Dec</a></td></tr>
<tr><th scope="row">Gyroscope</th><td>Reads. Tested only with the phone at rest.</td><td><a href="https://github.com/alexandergmzx/moto-g7-river-linux/blob/main/devices/river/logs/2026-12-11-river18-imu.txt">river18, 11 Dec</a></td></tr>
<tr><th scope="row">Compass</th><td>Reads, not calibrated, so it gives no heading yet.</td><td><a href="https://github.com/alexandergmzx/moto-g7-river-linux/blob/main/devices/river/logs/2026-12-12-river27.txt">river27, 12 Dec</a></td></tr>
<tr><th scope="row">Battery level</th><td>Follows the voltage since 30 December. Its accuracy over whole days is still being checked.</td><td><a href="https://github.com/alexandergmzx/moto-g7-river-linux/blob/main/devices/river/fixes/README.md#battery-percentage-that-follows-the-voltage-2026-12-30">riverX18, 30 Dec</a></td></tr>
<tr><th scope="row">GPS</th><td>Finds its position: after 2 to 3.5 minutes at first, then in 18 and 25 seconds. Not yet tested under open sky.</td><td><a href="https://github.com/alexandergmzx/moto-g7-river-linux/blob/main/devices/river/approvals/riverX18-outdoor.md#outcome">riverX18, 26 Dec</a></td></tr>
<tr><th scope="row">Charging</th><td>With my own setup, which is not in the alpha download: charges by itself, from a PC USB port at 300 mA up to about 92 %, and since 31 December from a USB-C wall charger that offers 3 A, at up to 2 A (<a href="https://github.com/alexandergmzx/moto-g7-river-linux/blob/main/devices/river/approvals/riverX18-wall.md">record</a>). The wall charger is new and tried with one model: from half full to 90 % in 85 minutes, then unplugged by hand. Its own stop when full was seen at a PC only.</td><td><a href="https://github.com/alexandergmzx/moto-g7-river-linux/blob/main/devices/river/approvals/riverX18-92.md#outcome-2026-12-28">riverX18, 28 Dec</a></td></tr>
</tbody>
</table>
<p class="credit">These results come from kernels I built, except where the table says otherwise. The public Nura wiki still lists several of these parts as not working, which is right for the kernel Nura ships.</p>
</div>
</section>

<section class="project-section" aria-labelledby="roadmap">
<h2 id="roadmap">Roadmap</h2>
<div>
<ul>
<li><strong>Done: one Moto G7, an alpha version of its kernel, and the beta.</strong> The parts listed under Works can be used.</li>
<li><strong>Now: better charging.</strong> Automatic charging from a PC works on my phone with riverX18, through my own setup that is not in the alpha download. In a supervised charge on 27 December, the charger chip <a href="https://github.com/alexandergmzx/moto-g7-river-linux/blob/main/devices/river/approvals/riverX18-ceiling.md#outcome-of-the-repeat-2026-12-27">held its voltage by itself</a> for 35 minutes. Since 28 December it charges to about 92 % by itself. Since 31 December it <a href="https://github.com/alexandergmzx/moto-g7-river-linux/blob/main/devices/river/approvals/riverX18-wall.md">charges from a wall charger</a> by itself, at up to 2 A. Next: more chargers, and many ordinary days with it.</li>
<li><strong>Next: Mobian and the latest kernel.</strong> Mobian already starts from a microSD card on my phone.</li>
<li><strong>Planned: a second Moto G.</strong> The G7 Power and the G7 Play are the candidates, because they use the same Snapdragon 632 chip.</li>
<li><strong>Planned: a first thought.</strong> One small AI model running on the phone, for spoken commands or for recognizing objects. Done when its speed, heat and battery use are measured.</li>
<li><strong>Planned: a nerve.</strong> The phone talks to a microcontroller over USB. Done when the motors stop by themselves if the phone goes silent.</li>
<li><strong>Planned: a satellite on the bench.</strong> A CubeSat-style model with the phone inside. Done when it runs a full day on its own power and sends its position, a picture and its temperature every few minutes.</li>
<li><strong>Planned: a balloon.</strong> The same payload, on a tether first. Done when it comes back with a complete record of the flight.</li>
<li><strong>Planned: a drone.</strong> A flight controller keeps it in the air. The phone sees, decides and reports over 4G. Done when the drone lands safely with the phone switched off in flight.</li>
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
<p>The phone never flies the drone alone. Keeping a drone stable needs exact timing, so a flight controller does that job, and it must be able to land without the phone.</p>
<p>The link between phone and microcontroller is still an open choice. The USB way has a first proof: on 30 December the phone read, restarted and debugged an ESP32 board. On 31 December a board like it became the phone's <a href="https://github.com/alexandergmzx/moto-g7-river-linux/blob/main/companion/README.md">first guardian</a>: when the phone goes silent or falls asleep, the board switches its output off after 0.3 seconds and reports it by radio. No motor hangs on it yet. With a USB device plugged in, the phone has powered it in every test so far, and it cannot charge meanwhile. Nura has no ROS 2 packages of its own, so the likely way is a container, which I have not tested.</p>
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
