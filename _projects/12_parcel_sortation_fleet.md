---
layout: page
title: Heterogeneous warehouse sortation cell
description: Tilt-tray robots, a delta robot, an industrial arm and conveyors sharing one parcel-sortation job. Master's research proposal at design stage; simulation in progress.
importance: 6 # after the Moto G page in the personal group
category: personal
# No img yet: the card renders text-only. A project without img cannot go into _data/featured_projects.yml.
---

This is my master's research proposal: a warehouse cell in which different machines share the work of sorting parcels. Tilt-tray robots, a delta robot, an industrial arm and conveyors work side by side, and an allocator decides which machine handles each parcel. Started in 2026.

The tilt-tray robots are small and self-built. Each one runs micro-ROS on an ESP32-S3, and a central ROS 2 traffic controller owns routing and right of way for all of them.

## Status

- **Specified:** the tilt-tray robots and their traffic controller.
- **Design stage:** the full cell and its allocator.
- **Simulation in progress:** in Isaac Sim, before any hardware is built.
- **Nothing measured:** no robot has been built yet, so this page states no numbers.

This page grows when the simulation has something to show.
