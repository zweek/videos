---
image: https://images.unsplash.com/photo-1666875753105-c63a6f3bdc86?q=80&w=1473&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D
tags:
  - wallkick-phd/research
---
Frame by frame data
1 Frames before making wall contact
every wall frame
1 frames after losing contact

print out & write to csv file:
- velocity vector
- Position (with offset so first contact frame is <0,0,0>)
- wish dir
- look dir
- wall normal
- frames where wall friction is applied

```csv
VelX,VelY,VelZ, PosX,PosY,PosZ, WishdirX,WishdirY, LookdirX,LookdirY,LookdirZ, WallNormalX,WallNormalY,WallNormalZ, FrictionFrames
```
