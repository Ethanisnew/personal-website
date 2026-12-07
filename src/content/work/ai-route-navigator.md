---
# Case study for the Python and Prolog rural road route navigator.
title: AI Route Navigator (Prolog)
summary:
  A Python interface and Prolog knowledge base for finding practical routes
  through rural Jamaican communities.
repository: https://github.com/Ethanisnew/jamaica_pathfinder
year: 2026
role: Academic Project
featured: true
order: 2
tags: [Python, Prolog, Graph Search, Dijkstra]
---

## Context

The AI Route Navigator is designed to help a rural municipality digitize its
road network and improve local connectivity and emergency response. It models
routes between villages, towns, and landmarks, including roads that are unpaved,
one-way, closed, or affected by hazards.

## The challenge

A useful route is not always the shortest one. A road may be slow to travel,
seasonally blocked, or unsafe because of deep potholes or damaged roadside
infrastructure. People using the system need route options that reflect these
conditions, while administrators need a straightforward way to keep the network
current.

## Design

Python provides the user and administrator interface, while Prolog stores the
road facts and runs the path-finding queries. The network is a directed graph:
each road record connects a source to a destination. A two-way road is
represented by adding a record in the reverse direction.

Each road record includes its distance in kilometres, estimated travel time in
minutes, road type (paved or unpaved), special condition, and status (open or
closed). Special conditions include broken cisterns and deep potholes greater
than three inches. When either condition is recorded or updated, the system adds
five minutes to that road's estimated travel time.

Administrators can add roads and update their conditions and status through the
interface. The updated network is stored in the Prolog data file so subsequent
route searches use the latest information.

## Route selection

Dijkstra's algorithm selects a route using the cost appropriate to the user's
choice:

- **Shortest distance:** minimize the sum of road distances.
- **Fastest route:** minimize estimated travel time, including the five-minute
  condition adjustment.
- **Avoid unpaved roads:** exclude unpaved road segments.
- **Avoid closed roads:** exclude roads marked closed.
- **Avoid broken cisterns:** exclude roads with that condition.
- **Avoid deep potholes:** exclude roads with potholes greater than three
  inches.

The user can enter a starting place and destination, choose a route criterion,
and review the ordered list of places, total distance, and estimated travel
time. If no qualifying route exists, the interface reports that no path is
available.

## Reflection

Keeping the interface in Python and the network facts and route queries in
Prolog gives each part a clear responsibility. The road conditions also affect
the route in explicit, understandable ways: administrators maintain the data,
and users can choose which trade-offs matter for their trip.
