- Angle change of ~33 degrees
	- 6000 -> 32.95999023407697
	- -6000 -> 32.958984375
- 1.2x speed multiplier

```js
if (isOnLeftWall) {
	SetRotation(Player.Rotation +  rotator(0, 6000, 0), 0.1);
	SetVelocity(Player.Velocity >> rotator(0, 6000, 0));
} else {
	SetRotation(Player.Rotation -  rotator(0, 6000, 0), 0.1);
	SetVelocity(Player.Velocity << rotator(0, 6000, 0));
}
SetVelocity(Player.Velocity * 1.2);
```

> [!Note]
> - In Unreal Script, the `<<` and `>>` operators are rotation operators when used on vectors
> - Within the `rotator()` function, 65,535 equates to 360 degrees of rotation (16-bit integer limit)
> - You can pass higher values into it though, as it takes any `int` (32 bits)

Common misconception: Look direction matters (it doesnt)
what can slightly affect the angle is likely the input direction held after kicking (called air steering)

## Jump
- adds 3.78 km/h to your horizontal velocity (100 units in code)

```js
JumpAddXY=100
BaseJumpZ=630
BaseJumpZHeavy=430
```

> [!Note]
> `Vector(Player.Rotation)` is probably a conversion from a rotator to a unit vector that points in the rotator's direction

Left wall kick: 49 frames
Right wall kick: 45 frames
