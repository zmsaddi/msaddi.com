---
title: "Why Does a Bent Metal Part Differ From the Drawing?"
slug: "why-bent-parts-differ"
description: "A simple explanation of springback, flat pattern length, and tolerances."
author: "MSADDI.EST"
lang: "en"
series: "From Design to Workshop"
level: "Beginner"
article_number: 20
cover_image: /images/blog/assets/en/20-01-springback.svg
---

# Why Does a Bent Metal Part Differ From the Drawing?

You asked for a 90-degree angle, but the part came out at a slightly larger angle. Or you drew a bracket with a certain length and one of its legs came out a different length. To understand what happened, we need to know that metal moves and changes shape during bending.

## 1. The Angle Under Pressure Differs From the Angle Afterward

As the punch descends, the metal bends. After the tool is lifted, the metal recovers part of its shape, so the inside angle usually opens up a little. This is called springback.

![A: inside angle α₁ under pressure. B: a larger angle α₂ after release, with the dashed line showing the shape before release.](/images/blog/assets/en/20-01-springback.svg)


## 2. The Flat Pattern Is Not the Sum of the Outside Lengths

During bending, the outer surface stretches and the inner surface compresses. In the calculation, the length of the bent region depends on the bend radius, the thickness, and the rules for unfolding the sheet.

![Worked example: outside dimensions of 60 and 40 mm, and a flat pattern length of 95.97 mm, assuming a thickness of 2 mm, an inside radius of 3 mm, a K-factor of 0.4, and a 90° angle.](/images/blog/assets/en/20-02-flat-length.svg)

In this example, the bend allowance is about 5.97 mm and the bend deduction is about 4.03 mm. These are instructional numbers, not fixed values for any given machine.


## 3. Materials Behave Differently

Even with the same thickness, the grade of steel or aluminum can differ in its resistance to bending and in springback. Ask about the material the workshop will use.

## 4. The Tooling Affects the Result

The shape of the punch, the width of the die opening, and the bending method affect the bend radius and the angle. A computer model needs rules that match reality.

## 5. Every Process Has a Tolerance

A tolerance is the amount of variation that is acceptable depending on the function of the dimension. Agree on it before manufacturing, and measure the sample after bending using the correct method.

## Practical Takeaway

When a part differs from the drawing, do not adjust the model at random. Review the material, the sheet-unfolding rules, the tooling, and the measurement, then agree with the workshop on an approved adjustment.

At MSADDI we calculate the flat pattern and the amount of springback before bending, so the angle and the length come out matching the drawing from the very first part. Send us the drawing, the type of metal, and the thickness, and we will tell you frankly what can be made as-is and what needs a small adjustment, along with the price and the lead time. Learn about our [CNC press brake metal bending](/en/services/cnc-bending) service.
