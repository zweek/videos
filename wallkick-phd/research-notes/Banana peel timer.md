---
image: https://images.unsplash.com/photo-1579523360589-120f265e0988?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wzNjAwOTd8MHwxfHNlYXJjaHwxfHxiYW5hbmElMjBwZWVsfGVufDB8MHx8fDE3Njk3ODQ5MDZ8MA&ixlib=rb-4.1.0&q=80&w=1080
tags:
  - wallkick-phd/research
---
Upon receiving a damage boost:

Depending on the size of the boost / distance to the explosive
![[Pasted image 20251011233713.png]]
Max 1 second of *zero* ground friction, decreases linearly as distance to explosive increases

After the zero ground friction period ends:
Lerp from zero ground friction to standard ground friction value over half a second
![[Pasted image 20251011233919.png]]
Standard ground friction is a linear reduction in speed every frame,
approximately 1500u of speed lost every second
```c
vel -= 1500 * frametime
```