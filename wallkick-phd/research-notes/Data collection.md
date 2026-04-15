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
