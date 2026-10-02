---
layout: page
title: SWARM — a low-cost real-time monitoring network
description: Low-cost environmental nodes along one industrial corridor, on a shared radio schedule. The research question, the design, and what is measured, built and simulated
img: assets/img/swarm_walkthrough.png
importance: 0 # listed first among academic projects (Delta robot and Super Spectral are 1)
category: academic
permalink: /swarm/ # the More ▾ tab points here too; there is no separate tab page
---

**SWARM** is my research prototype in real-time monitoring and communication. Monterrey's official air-quality network is required to measure, validate and publish air quality, and it publishes hourly. Nothing in that mandate asks where pollution comes from or how much one source emits. The question SWARM asks:

> Along one industrial corridor, how do the error in locating a source and the coverage of its emission-rate interval depend on the spacing of fixed low-cost nodes and on how often they report, when node count × reporting rate must fit the slot budget of one low-power radio channel?

The dependence on sensor density and sampling has been studied with reference-grade instruments, at continental scale and for methane (Jensen et al., 2019; Xie et al., 2026). The open regime is low-cost optical sensors, stable night-time air along a corridor, and a shared radio channel.

The project is built the slow way. Architectural choices are recorded as decision records, including the one that replaced the project's first research question with this one; every figure this page prints is traced to its source; and each simulation study is pre-registered, with its protocol frozen before any run.

## The design

Each node carries a particle sensor, a CO₂ sensor and an environment sensor. The design has two node roles and a station that listens:

- **Fixed corridor nodes** run on mains power and send one compact frame every five seconds, each in its own slot of a shared time-division schedule.
- **Campaign nodes** run on battery and are carried on foot for short campaigns. They log every sample on board; the log is the record and the radio is best effort.
- **At the end of each campaign round**, the nodes agree on a source estimate by exchanging likelihood summaries in a few consensus superframes. Whether that consensus reaches the centralized answer within the airtime available is one of the questions, not a result.
- **The ground station** is a gateway, an archive and an audit replica: it listens, stores every frame and computes a centralized estimate over the same frames, so the gap between the two is measurable.

{% include figure.liquid loading="lazy" path="assets/img/swarm_corridor_design.svg" class="img-fluid rounded z-depth-1" zoomable=true alt="Corridor design. Downwind of an industrial source zone under the prevailing east-south-east wind, fixed corridor nodes on mains power stream a reading every 5 s superframe to a listen-only station. Campaign nodes on battery log every sample on board and have their routes planned between campaigns. At the end of each round the nodes reach the scored estimate by likelihood consensus; the station archives every frame and keeps an audit replica over the same frames. An official monitoring station about 1.4 km downwind is shown as external context." caption="The corridor design. It is a design, not a built system: reception between nodes, on-board logging and the consensus are not implemented yet." %}

## What is measured, what is built, and what is simulated

- **Measured:** the 3 September 2026 bench log records 10 of 10 link-test frames received from each of two node boards by a receiver board on the same desk. It establishes a bench radio link, not a shared schedule, field range or sensor calibration.
- **Implemented:** the node firmware (the shared schedule on GPS time and the frame packing) boots on all three boards, with no scheduled run under a GPS fix yet. The sensor drivers are written, and no sensor has run on a node yet. The ground station decodes, stores and displays readings and computes a provisional estimate; it has been rehearsed end to end with synthetic frames and no radio.
- **Design only:** reception between nodes, on-board campaign logging and the round-end consensus. None of them is built, and whether the consensus converges is a hypothesis.
- **Simulated:** localization is simulation only. The corridor study is pre-registered, its protocol frozen before any run. Its first slice is at "runs pending verification", so no figure from it is quoted here.
- **Unmeasured:** radio range and battery life are known issues under investigation, and no figure is claimed for either.

## An earlier design: the walkthrough

The public walkthrough shows **an earlier design**, in which fourteen carried nodes stream every five seconds and the station places them. It is kept as recorded. Its own pre-registered evaluation found computed placement no better than a fixed spread-out layout of the same nodes, which is one reason the design changed. The corridor design above is not in the walkthrough.

<div class="text-center my-3">
  <a class="btn btn-outline-primary" role="button" href="{{ '/assets/swarm/index.html' | relative_url }}">
    <i class="fa-solid fa-route"></i> Open the walkthrough
  </a>
</div>

The walkthrough has seven steps:

1. **Nuevo León's SIMA network**: 15 fixed stations that measure hourly across the metropolitan area.
2. **A documented 2023 record** at a steel plant in San Nicolás de los Garza: the federal inspection visits of February 2023, press reports and replies. None of those records measures how much was emitted, or what.
3. From here on, a **simulation**, starting with the weather and the search area.
4. **How readings travel**: fourteen nodes in a 5-second cycle, with the delay from each reading to the station.
5. **Deploying the nodes**, carried out on foot in four waves.
6. **Following the readings** as they arrive, with a possible relocation at every later phase.
7. Where the source is, whether the evidence supports it, and how much it emits, set beside the 2023 record without any verdict.

<div class="only-light">
{% include figure.liquid loading="lazy" path="assets/img/swarm_walkthrough_step5.png" class="img-fluid rounded z-depth-1" zoomable=true alt="Step 5 of the walkthrough, Deploy the nodes: on the left, the step's text on node 1's site, each wave's sites and when readings count; on the right, a street map around the plant with fourteen numbered nodes coloured by wave, the dashed search area and plant outline, the candidate sites as hollow circles, and a violet shading with a ring around the model's estimate" caption="Step 5 of the earlier design, deploying the nodes: a recorded simulation with a synthetic source. Nodes are coloured by the wave that carried them out; the shading is where the model would place a source if there is one, and the ring is its 90 % region, drawn only for a supported state." %}
</div>
<div class="only-dark">
{% include figure.liquid loading="lazy" path="assets/img/swarm_walkthrough_step5_dark.png" class="img-fluid rounded z-depth-1" zoomable=true alt="Step 5 of the walkthrough, Deploy the nodes: on the left, the step's text on node 1's site, each wave's sites and when readings count; on the right, a street map around the plant with fourteen numbered nodes coloured by wave, the dashed search area and plant outline, the candidate sites as hollow circles, and a violet shading with a ring around the model's estimate" caption="Step 5 of the earlier design, deploying the nodes: a recorded simulation with a synthetic source. Nodes are coloured by the wave that carried them out; the shading is where the model would place a source if there is one, and the ring is its 90 % region, drawn only for a supported state." %}
</div>

**Recorded simulation, not field measurements.**

- No SWARM node was deployed in 2023.
- The source is synthetic and says nothing about any real emission point; its emission rate is the simulated source's rate.
- The readings come from the same simplified plume and noise model the estimator assumes.
- A rule fixed before any run chose the episode shown: the median of the supported episodes of a pre-registered evaluation.
- In that evaluation, without added stress, computed placement with optional relocation ended with a supported location in 18 of 20 simulated episodes. The 90 % region contained the source in 14 of them and the rate interval in 17.
- A fixed spread-out layout of the same nodes did about as well (15 of 20 simulated episodes; paired sign test p = 1.0), and under light wind or a varying background the station reported model disagreement instead of a location.
- A first version of the study, with eight nodes, ended its public episode with insufficient evidence; it stays in the record.

In simulation, a failure is close to decisive; a success is necessary but not sufficient evidence for the field.

_The research I propose next has three measured pieces: the radio layer on the boards on hand (frames lost at each distance, how closely nodes keep their slots in a shared schedule, and the delay from a reading to an alert); the pre-registered corridor simulation, giving location error and rate coverage against spacing and reporting interval; and the airtime cost of consensus against the centralized replica. The output is evidence for studies, not a certified measurement, and field trials with reference instruments belong with a group that has them._

I am seeking master’s supervision in real-time monitoring and communication systems, to turn this prototype’s monitoring layer into measured, reproducible results.

<details markdown="1">
<summary>Technical notes</summary>

The public bundle is the walkthrough alone: one recording and two map archives, a street map and a city map. It requires no running ground-station server. Text and readings remain available while maps load, and failed downloads can be retried. Packaged estimator outputs are checked against the retained recording databases. Each step of the 2023 chronology links its public source.

Map data © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), ODbL. Weather data by [Open-Meteo.com](https://open-meteo.com/) (CC BY 4.0), NOAA HRRR model. [Third-party notices]({{ '/assets/swarm/map-assets/NOTICE.md' | relative_url }}).

</details>
