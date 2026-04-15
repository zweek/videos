# Wallclimb
- if forward input
- camera 45 degrees into wall

# Wallrun
Wallrun speed = 340
scales down with the vertical look direction (looking straight down or up and holding forward means 0 speed)
Wallrunning from low speed approaches this speed with a log type curve ish

Most of these curves have a point where they abruptly deviate from the initial acceleration curve.
Hypothesis: The wallrun speed dotted with the vertical look direction vector creates a new threshold speed that, once reached, switches from the regular accel curve to getting the speed towards a new wallrun speed, also dependant on the vertical look direction
The inflection point is NOT equal to the wallrun speed the game tries to get you to
![](https://raw.githubusercontent.com/zweek/videos/main/wallkick-phd/research-notes/attachments/Pasted%20image%2020250904141038.png)
Start from 0 velocity, double jump start wallrun with varying vertical look directions
```c

float accelThreshold = verticalLookDir dot (normalize(vel) * wallrunSpeed) * someScalar
float wallrunSpeedGoal = verticalLookDir dot (normalize(vel) * wallrunSpeed) * someOtherScalar

if (Length2D(vel) > wallrunSpeed)
	accelTo(0)

if (Length2D(vel) < accelThreshold) {
	accelTo(wallrunSpeed)

if (Length2D(vel) > accelThreshold) {
	accelTo(wallrunSpeedGoal)
```


![](https://raw.githubusercontent.com/zweek/videos/main/wallkick-phd/research-notes/attachments/Pasted%20image%2020250904141038.png)
i don't know what's going on here

### Wall friction
Wall friction is applied only to the horizontal components of your velocity
```c
void WallFriction(vec3 vel) {
	vel.X -= 4 * frametime;
	vel.Y -= 4 * frametime;
}
```
Math formula for this (exponential decay):
$$x(t) = x_0 \cdot e^{-4t}$$

### Vertical component
Entering a wallrun adds a 245u impulse on +Z, but overall vertical velocity is capped to 250u

- The 340u wallrun speed applies to the overall velocity vector, *including* Z
- Once the XYZ velocity goes below 340, transition from wall friction to wall acceleration

```c
void EnterWallrun(vec3 vel) {
	vel.Z += 245
	if (vel.Z > 250)
		vel.Z = 250
}

void Wallrun(vec3 vel) {
	EnterWallrun(vel)
	
	while(true) {
		if (Length(vel) > wallrunSpeed)
			WallFriction(vel)
		else
			WallAcceleration(vel)
	}
}
```

![](https://raw.githubusercontent.com/zweek/videos/main/wallkick-phd/research-notes/attachments/Pasted%20image%2020251006114732.png)
After *1 second*, the slope of the vertical velocity shows this bump.
