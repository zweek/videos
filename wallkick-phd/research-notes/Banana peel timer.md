Upon receiving a damage boost:

Depending on the size of the boost / distance to the explosive
![](https://raw.githubusercontent.com/zweek/videos/main/wallkick-phd/research-notes/attachments/Pasted%20image%2020251011233713.png)
Max 1 second of *zero* ground friction, decreases linearly as distance to explosive increases

After the zero ground friction period ends:
Lerp from zero ground friction to standard ground friction value over half a second
![](https://raw.githubusercontent.com/zweek/videos/main/wallkick-phd/research-notes/attachments/Pasted%20image%2020251011233919.png)
Standard ground friction is a linear reduction in speed every frame,
approximately 1500u of speed lost every second
```c
vel -= 1500 * frametime
```
