---
image: https://plus.unsplash.com/premium_photo-1724800663657-3e57bf4f622c?q=80&w=726&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D
tags:
  - wallkick-phd/research
priority: 1
---

A typical wallkick can be split into 3 different parts

1. Immediate wall contact
2. Wall friction
3. Wall jump

### 1. Immediate wall contact
On immediate contact, however much of your vel that points directly into the wall is set to 0.
I cover this in my [[Completed/Kickglitch PhD/Writing/Script#Speedgain|Kicktlitch PhD]]
```c
if (vel dot wallNormal < 0)
	vel += wallNormal * -DotProduct(vel, WallNormal)
```

### 2. Wall friction
**[[Wallrun observations]]**
For each frame spent on the wall, you lose speed until you reach the wallrun speed of 340
The higher the initial speed, the faster the deceleration towards the wallrun speed
```c
AccelTo(WallrunSpeed)
```
This acceleration / friction is also split into two parts.
If you're above the wallrun speed, only wall friction is applied until you reach a certain threshold
```c
if (Length(vel) > WallrunSpeed || wishdir == <0,0>) {
	vel.X -= frametime * 4
	vel.Y -= frametime * 4
}
```

### 3. Wall jump
**[[Walljump impulse]]**
There is a base impulse of 205 units in the direction of the wall normal
A second impulse is added on top in the wishdir.
When pointed forward (parallel to the wall), this impulse is 75 units
Pointed directly into the wall, it is ~170 units (framerate dependent)
It cannot point away from the wall, the component away from the wall is clipped to 0.
```c
wishdir.X *= wishdir.X
if (wishdir.X < 0)
	wishdir.X = 0
velocity += (WallNormal * 205) + (wishdir * 75)
```