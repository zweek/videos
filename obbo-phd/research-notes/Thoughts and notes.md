### General
It's *not* a recursion thing!
the `CPushable :: Move()` function
- adds the player's velocity to itself `object->vel += player->vel`
- sets its velocity to the player's velocity `player->vel = object->vel`

This means that the box itself accelerates *every frame* and the player's velocity is set to match the box's velocity
Holding `+use` slows the player down to a very slow max speed
-> this prevents the player from being flung along with the box
This clamping only happens **after** the velocity matching done by `CPushable :: Move()`, because when pushing an object, the player briefly moves slightly faster

**Object boosting order of operations**
- `+use` on the box and hold a direction to accelerate the box in that direction
- The box flies off without you
- Optimally, on the frame before it exits your reach, you let go of `+use`
	- This matches your velocity to the box
	- The speed clamping done by `+use` never takes place

### PlayerUse
First, the game looks for all useable objects within a sphere around the player's origin with a radius of 64 units `#define PLAYER_SEARCH_RADIUS (float)64`
Then, it moves the closest useable object's origin to the bounding box corner closest to the player
Then, it checks if that point is within a ~45 degree view cone of the player's look direction
It does this by calculating the dot product between the viewdir vector and line of sight vector

This ignores solid objects, which is why it's possible to hit buttons through walls, e.g. Blast Pit.

### Optimal object boost (no speedcap)
- Object placed at the very end of the player's search radius
- move past player as close as possible
- Keep in radius for as many frames as possible
- Change direction as little as possible

For theoretically fastest boost, we can ignore player look direction

### HL25 Update
Fixes object boosting via 2 things:
- fixes the framerate dependency
- removes the `push` check from the speedcap, making it take effect when Using the Pushable

- The 70% Slowdown happens while `+use` is **held**
- On the frame that `+use` is **released**, `Move()` is called one last time
- -> The last frame (where `+use` is released has **no slowdown**)

A perfect object boost (2000u) is only possible at framerates of 78fps or above. (and also specifically 66 fps)
A perfect diagonal object boost (2828u) is only possible at framerates of 104fps or above. (not leaderborad legal since the cap is 100fps)
!! this doesn't account for player movement yet

### Obbo order of operations
- Playeruse speed reduction
- Playermove friction
- Playermove acceleration
- Position update
- Pushable move

### frame rate changes
- Ground friction is real time consistent
- Ground acceleration is real time consistent
- CPushableMove is *not* real time consistent

lower frame rate
- more ground accel per frame
- more ground friction per frame
- same pushablemove shid
