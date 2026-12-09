---
title: 'From Design to the Shop Floor: Why Can''t Everything You Draw Be Manufactured?'
slug: cad-to-real-sheet-metal
description: Understand the press brake, tooling limits, and the difference between a computer model and a real part.
author: MSADDI.EST
lang: en
series: From Design to the Shop Floor
level: Beginner
article_number: 11
cover_image: /images/blog/assets/en/11-01-press-brake.svg
---

# From Design to the Shop Floor: Why Can't Everything You Draw Be Manufactured?

On a computer, you can draw an angle or a closed box in seconds. But on the shop floor, the metal needs a machine, a tool, and room to move. Designing for manufacturability means thinking through these steps before you hit the button to send the file.

## 1. Get to Know the Press Brake

The press brake has an upper tool called the punch and a lower tool called the die. In air bending, the punch comes down and pushes the sheet metal into the opening of the die. The material bends rather than being cut.

![Sheet metal before and during bending: three contact points, with clearance above the bottom of the die.](/images/blog/assets/en/11-01-press-brake.svg)

Not all bending punches have the same shape. A straight punch suits many shapes, while a gooseneck punch provides room for previously bent edges. A sharp punch, with a suitable die, allows smaller internal angles to be formed. Every tool has a load limit and a clamping system that must be reviewed.

![Typical profiles of straight, sharp, and gooseneck punches.](/images/blog/assets/en/11-03-punch-profiles.svg)

As for the lower die, it may carry a single V opening, two openings side by side, or openings on several faces. The width of the V opening affects bendability, the radius, and the force required.

![1V, 2V, and 4V dies.](/images/blog/assets/en/11-04-die-profiles.svg)


## 2. The Tool Needs Room

A return flange may look nice in the model, but it can block the punch from entering. The solution may be to modify the shape, choose a different tool, or change the bending sequence, after consulting the shop.

![The same part: the return flange collides with the straight punch, while a gooseneck can provide more clearance.](/images/blog/assets/en/11-02-tool-access.svg)

It is not enough for the angle to be geometrically possible; the entire shape of the part must pass alongside the tool and its holder without collision, and it must be possible to remove it after bending.

## 3. Metal Is Not a Rigid, Unchanging Material

After the punch is lifted, the angle may open up slightly. This is the phenomenon of springback; it varies depending on the material and the tool.

## 4. Don't Draw the Flat Pattern by Guesswork

The flat shape that will be cut must account for the change in length in the bend region. Agree with the shop on the material and tooling data, then use the sheet metal rules in your software.

## 5. Learn from the Real Part

If you can, watch the part before and after bending. Ask why a particular tool or sequence was chosen. This knowledge completes what you have learned in CAD software.

## The Practical Takeaway

Good design answers two questions: Does the part do its job? And can the shop make it with this geometry? This is the essence of DFM, that is, Design for Manufacturability.

The model on the screen does not know the thickness of the punch or the springback of the metal; we do. Send us the part file or its drawing and the type of metal, and we will review it with a shop floor eye before production, so that the real part arrives exactly as you pictured it. Learn about our [CNC press brake metal bending](/en/services/cnc-bending) service.
