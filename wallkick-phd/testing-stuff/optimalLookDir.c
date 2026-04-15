#include <stdio.h>
#include <math.h>

typedef float vec2[2];

int main() {
    vec2 wishdir = {0,0};

    vec2 walljumpAway = {0,-205};
    vec2 walljumpForward = {0,0};

    for (int wishdirAngle=0; wishdirAngle<360; wishdirAngle+=10) {
        float wishdirAngleRadians = wishdirAngle * M_PI / 180;
        wishdir[0] = cos(wishdirAngleRadians);
        wishdir[1] = sin(wishdirAngleRadians);
        if (wishdir[1] < 0)
            wishdir[1] = 0;
        wishdir[1] *= wishdir[1];

        walljumpForward[0] = wishdir[0] * 75;
        walljumpForward[1] = wishdir[1] * 75;

        vec2 wallJump = {walljumpAway[0] + walljumpForward[0], walljumpAway[1] + walljumpForward[1]};
        float wallJumpSpeed = sqrt(wallJump[0]*wallJump[0] + wallJump[1]*wallJump[1]);
        printf("%i, %f\n", wishdirAngle, wallJumpSpeed);

        // confirms that looking straight ahead (parallel to wall) is optimal
    }
}
