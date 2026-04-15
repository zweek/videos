Walljumping always gives you an impulse away from the wall
if you're holding forward, it adds a new vector component to that impulse that is
*either parallel to the wall or in your look direction / wishdir*
![](https://raw.githubusercontent.com/zweek/videos/main/wallkick-phd/research-notes/attachments/Pasted%20image%2020250907160838.png)
If the impulse is in your look direction, that would mean it might be theoretically optimal to look into the wall for wallkicks

impulse away from the wall = `205 u`
biggest impulse parallel to wall = `75 u`

```c
wallJumpAwaySpeed = 205
wallJumpForwardSpeed = 75
wallJumpInSpeed = 172

wishdotwall = DotProduct(wishdir, wallNormal)
// away
vel += wallNormal * wallJumpAwaySpeed

// forward
vel += (wishdir + wallNormal * -wishdotwall) * wallJumpForwardSpeed

// inward
if (wishdotwall < 0)
	vel += -wallNormal * wishdotwall * wishdotwall * wallJumpInSpeed
```

Impulse based on wishdir
![](https://raw.githubusercontent.com/zweek/videos/main/wallkick-phd/research-notes/attachments/Pasted%20image%2020250907202932.png)
![](https://raw.githubusercontent.com/zweek/videos/main/wallkick-phd/research-notes/attachments/Pasted%20image%2020250907202957.png)
Recreated

The numbers on ImpulseX2 / $sin(x)^2$ don't *quite* match, but this might be due to framerate shenanigans (at least i hope)
Frametimes can be inconsistent and vary slightly, resulting in noise in the samples
ImpulseX2 depends on framerate. Higher framerate -> lower ImpulseX2

![](https://raw.githubusercontent.com/zweek/videos/main/wallkick-phd/research-notes/attachments/Pasted%20image%2020250912165647.png)
Looking parallel to the wall is optimal. Looking away from the wall is less punishing than looking into the wall
![](https://raw.githubusercontent.com/zweek/videos/main/wallkick-phd/research-notes/attachments/Pasted%20image%2020251006005659.png)
Corrected i think, but forward is still optimal
### WallNormal
The impulse away from the wall is in the direction of the wall normal. This means that wallkicks on slanted surfaces give you very slightly less speed, as the horizontal component of the vertically rotated vector is slightly less.
Or rather, we get more vertical velocity and less horizontal velocity. If the goal is maximizing speed though, this vertical velocity is unhelpful as it is counteracted by gravity
