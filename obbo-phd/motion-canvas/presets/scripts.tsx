export const unDuck = `
void PM_UnDuck( void )
{
    int i;
    pmtrace_t trace;
    vec3_t newOrigin;

    VectorCopy( pmove->origin, newOrigin );

    if ( pmove->onground != -1 )
        {
            for ( i = 0; i < 3; i++ )
            {
                newOrigin[i] += ( pmove->player_mins[1][i] - pmove->player_mins[0][i] );
            }
        }

        trace = pmove->PM_PlayerTrace( newOrigin, newOrigin, PM_NORMAL, -1 );

        if ( !trace.startsolid )
            {
                pmove->usehull = 0;

                // Oh, no, changing hulls stuck us into something, try unsticking downward first.
                trace = pmove->PM_PlayerTrace( newOrigin, newOrigin, PM_NORMAL, -1  );
                if ( trace.startsolid )
                    {
                        // See if we are stuck?  If so, stay ducked with the duck hull until we have a clear spot
                        //Con_Printf( "unstick got stuck\\n" );
                        pmove->usehull = 1;
                        return;
                    }

                    pmove->flags &= ~FL_DUCKING;
                    pmove->bInDuck  = false;
                    pmove->view_ofs[2] = VEC_VIEW;
                    pmove->flDuckTime = 0;

                    VectorCopy( newOrigin, pmove->origin );

                    // Recatagorize position since ducking can change origin
                    PM_CatagorizePosition();
            }
}
`

export const MoveFunc = `void CPushable :: Move( CBaseEntity *pOther, int push )
{
    entvars_t*  pevToucher = pOther->pev;
    int playerTouch = 0;

    // Is entity standing on this pushable ?
    if ( FBitSet(pevToucher->flags,FL_ONGROUND) && pevToucher->groundentity && VARS(pevToucher->groundentity) == pev )
    {
        // Only push if floating
        if ( pev->waterlevel > 0 )
            pev->vel.z += pevToucher->vel.z * 0.1;

        return;
    }


    if ( pOther->IsPlayer() )
    {
        if ( push && !(pevToucher->button & (IN_FORWARD|IN_USE)) )  // Don't push unless the player is pushing forward and NOT use (pull)
            return;
        playerTouch = 1;
    }

    float factor;

    if ( playerTouch )
    {
        if ( !(pevToucher->flags & FL_ONGROUND) )   // Don't push away from jumping/falling players unless in water
        {
            if ( pev->waterlevel < 1 )
                return;
            else 
                factor = 0.1;
        }
        else
            factor = 1;
    }
    else 
        factor = 0.25;

    pev->vel.x += pevToucher->vel.x * factor;
    pev->vel.y += pevToucher->vel.y * factor;

    float length = sqrt( pev->vel.x * pev->vel.x + pev->vel.y * pev->vel.y );
    if ( push && (length > MaxSpeed()) )
    {
        pev->vel.x = (pev->vel.x * MaxSpeed() / length );
        pev->vel.y = (pev->vel.y * MaxSpeed() / length );
    }
    if ( playerTouch )
    {
        pevToucher->vel.x = pev->vel.x;
        pevToucher->vel.y = pev->vel.y;
        if ( (gpGlobals->time - m_soundTime) > 0.7 )
        {
            m_soundTime = gpGlobals->time;
            if ( length > 0 && FBitSet(pev->flags,FL_ONGROUND) )
            {
                m_lastSound = RANDOM_LONG(0,2);
                EMIT_SOUND(ENT(pev), CHAN_WEAPON, m_soundNames[m_lastSound], 0.5, ATTN_NORM);
    //          SetThink( StopSound );
    //          pev->nextthink = pev->ltime + 0.1;
            }
            else
                STOP_SOUND( ENT(pev), CHAN_WEAPON, m_soundNames[m_lastSound] );
        }
    }
}
`

export const MoveFuncAdjusted = `
void CPushable :: Move( CBaseEntity *pOther, int push )
{
    entvars_t*  pevToucher = pOther->pev;
    int playerTouch = 0;

    // Is entity standing on this pushable ?
    if ( FBitSet(pevToucher->flags,FL_ONGROUND) &&
         pevToucher->groundentity &&
         VARS(pevToucher->groundentity) == pev )
    {
        // Only push if floating
        if (pev->waterlevel > 0)
            pev->vel.z += pevToucher->vel.z * 0.1;

        return;
    }


    if (pOther->IsPlayer() )
    {
        if ( push && !(pevToucher->button & (IN_FORWARD|IN_USE)) )  // Don't push unless the player is pushing forward and NOT use (pull)
            return;
        playerTouch = 1;
    }

    float factor;

    if ( playerTouch )
    {
        if ( !(pevToucher->flags & FL_ONGROUND) )   // Don't push away from jumping/falling players unless in water
        {
            if ( pev->waterlevel < 1 )
                return;
            else 
                factor = 0.1;
        }
        else
            factor = 1;
    }
    else 
        factor = 0.25;

    pev->vel.x += pevToucher->vel.x * factor;
    pev->vel.y += pevToucher->vel.y * factor;

    float length = sqrt( pev->vel.x * pev->vel.x + pev->vel.y * pev->vel.y );
    if ( push && (length > MaxSpeed()) )
    {
        pev->vel.x = (pev->vel.x * MaxSpeed() / length );
        pev->vel.y = (pev->vel.y * MaxSpeed() / length );
    }
    if ( playerTouch )
    {
        pevToucher->vel.x = pev->vel.x;
        pevToucher->vel.y = pev->vel.y;
        if ( (gpGlobals->time - m_soundTime) > 0.7 )
        {
            m_soundTime = gpGlobals->time;
            if ( length > 0 && FBitSet(pev->flags,FL_ONGROUND) )
            {
                m_lastSound = RANDOM_LONG(0,2);
                EMIT_SOUND(ENT(pev), CHAN_WEAPON, m_soundNames[m_lastSound], 0.5, ATTN_NORM);
    //          SetThink( StopSound );
    //          pev->nextthink = pev->ltime + 0.1;
            }
            else
                STOP_SOUND( ENT(pev), CHAN_WEAPON, m_soundNames[m_lastSound] );
        }
    }
}
`

export const MoveFuncMinimal = `
void CPushable :: Move( CBaseEntity *pOther, int push )
{
    entvars_t*  pevToucher = pOther->pev;

    pev->vel.x += pevToucher->vel.x;
    pev->vel.y += pevToucher->vel.y;

    float length = sqrt( pev->vel.x * pev->vel.x +
                         pev->vel.y * pev->vel.y );

    if ( push && (length > MaxSpeed()) )
    {
        pev->vel.x = (pev->vel.x * MaxSpeed() / length );
        pev->vel.y = (pev->vel.y * MaxSpeed() / length );
    }
    pevToucher->vel.x = pev->vel.x;
    pevToucher->vel.y = pev->vel.y;
}
`

export const MoveFuncPatched = `void CPushable :: Move( CBaseEntity *pOther, int push )
{
    entvars_t* pevToucher = pOther->pev;
    int playerTouch = 0;

    // Is entity standing on this pushable ?
    if ( FBitSet(pevToucher->flags,FL_ONGROUND) && pevToucher->groundentity && VARS(pevToucher->groundentity) == pev )
    {
        // Only push if floating
        if ( pev->waterlevel > 0 )
            pev->velocity.z += pevToucher->velocity.z * 0.1;

        return;
    }


    if ( pOther->IsPlayer() )
    {
        // JoshA: Used to check for FORWARD too and logic was inverted
        // from comment which seems wrong.
        // Fixed to just check for USE being not set for PUSH.
        // Should have the right effect.
        if ( push && !!(pevToucher->button & IN_USE) )    // Don't push unless the player is not useing (pull)
            return;
        playerTouch = 1;
    }

    float factor;

    if ( playerTouch )
    {
        if ( !(pevToucher->flags & FL_ONGROUND) )    // Don't push away from jumping/falling players unless in water
        {
            if ( pev->waterlevel < 1 )
                return;
            else 
                factor = 0.1;
        }
        else
            factor = 1;
    }
    else 
        factor = 0.25;

    // This used to be added every 'frame', but to be consistent at high fps,
    // now act as if it's added at a constant rate with a fudge factor.
    extern cvar_t sv_pushable_fixed_tick_fudge;

    if ( !push && sv_pushable_fixed_tick_fudge.value >= 0.0f )
    {
        factor *= gpGlobals->frametime * sv_pushable_fixed_tick_fudge.value;
    }

    // JoshA: Always apply this if pushing, or if under the player's velocity.
    if ( push || ( abs(pev->velocity.x) < abs(pevToucher->velocity.x - pevToucher->velocity.x * factor) ) )
        pev->velocity.x += pevToucher->velocity.x * factor;
    if ( push || ( abs(pev->velocity.y) < abs(pevToucher->velocity.y - pevToucher->velocity.y * factor) ) )
        pev->velocity.y += pevToucher->velocity.y * factor;

    float length = sqrt( pev->velocity.x * pev->velocity.x + pev->velocity.y * pev->velocity.y );
    if ( length > MaxSpeed() )
    {
        pev->velocity.x = (pev->velocity.x * MaxSpeed() / length );
        pev->velocity.y = (pev->velocity.y * MaxSpeed() / length );
    }
    if ( playerTouch )
    {
        // JoshA: Match the player to our pushable's velocity.
        // Previously this always happened, but it should only
        // happen if the player is pushing (or rather, being pushed.)
        // This either stops the player in their tracks or nudges them along.
        if ( push )
        {
            pevToucher->velocity.x = pev->velocity.x;
            pevToucher->velocity.y = pev->velocity.y;
        }

        if ( (gpGlobals->time - m_soundTime) > 0.7 )
        {
            m_soundTime = gpGlobals->time;
            if ( length > 0 && FBitSet(pev->flags,FL_ONGROUND) )
            {
                m_lastSound = RANDOM_LONG(0,2);
                EMIT_SOUND(ENT(pev), CHAN_WEAPON, m_soundNames[m_lastSound], 0.5, ATTN_NORM);
    //            SetThink( StopSound );
    //            pev->nextthink = pev->ltime + 0.1;
            }
            else
                STOP_SOUND( ENT(pev), CHAN_WEAPON, m_soundNames[m_lastSound] );
        }
    }
}`

export const MoveFuncDiff = `//////////////////////////////////////////////////////////////////////////////////////////////////// ...

if ( pOther->IsPlayer() )
{
    // JoshA: Used to check for FORWARD too and logic was inverted
    // from comment which seems wrong.
    // Fixed to just check for USE being not set for PUSH.
    // Should have the right effect.
    if ( push && !(pevToucher->button & (IN_FORWARD|IN_USE)) )	// Don't push unless the player is pushing forward and NOT use (pull)
    if ( push && !!(pevToucher->button & IN_USE) )	// Don't push unless the player is not useing (pull)
        return;
    playerTouch = 1;
}

//////////////////////////////////////////////////////////////////////////////////////////////////// ...

else 
    factor = 0.25;

// This used to be added every 'frame', but to be consistent at high fps,
// now act as if it's added at a constant rate with a fudge factor.
extern cvar_t sv_pushable_fixed_tick_fudge;

if ( !push && sv_pushable_fixed_tick_fudge.value >= 0.0f )
{
    factor *= gpGlobals->frametime * sv_pushable_fixed_tick_fudge.value;
}

// JoshA: Always apply this if pushing, or if under the player's velocity.
if ( push || ( abs(pev->velocity.x) < abs(pevToucher->velocity.x - pevToucher->velocity.x * factor) ) )
    pev->velocity.x += pevToucher->velocity.x * factor;
if ( push || ( abs(pev->velocity.y) < abs(pevToucher->velocity.y - pevToucher->velocity.y * factor) ) )
    pev->velocity.y += pevToucher->velocity.y * factor;

float length = sqrt( pev->velocity.x * pev->velocity.x + pev->velocity.y * pev->velocity.y );
if ( push && (length > MaxSpeed()) )
if ( length > MaxSpeed() )
{
    pev->velocity.x = (pev->velocity.x * MaxSpeed() / length );
    pev->velocity.y = (pev->velocity.y * MaxSpeed() / length );
}
if ( playerTouch )
{
    // JoshA: Match the player to our pushable's velocity.
    // Previously this always happened, but it should only
    // happen if the player is pushing (or rather, being pushed.)
    // This either stops the player in their tracks or nudges them along.
    if ( push )
    {
        pevToucher->velocity.x = pev->velocity.x;
        pevToucher->velocity.y = pev->velocity.y;
    }

    if ( (gpGlobals->time - m_soundTime) > 0.7 )
    {
        m_soundTime = gpGlobals->time;

//////////////////////////////////////////////////////////////////////////////////////////////////// ...`


export const pevStruct = `
typedef struct entvars_s
{
    string_t    classname;
    string_t    globalname;

    vec3_t      origin;
    vec3_t      oldorigin;
    vec3_t      velocity;
    vec3_t      basevelocity;
    vec3_t      clbasevelocity;  // Base velocity that was passed in to server physics so 
                                 //  client can predict conveyors correctly.  Server zeroes it, so we need to store here, too.
    vec3_t      movedir;

    vec3_t      angles;         // Model angles
    vec3_t      avelocity;      // angle velocity (degrees per second)
    vec3_t      punchangle;     // auto-decaying view angle adjustment
    vec3_t      v_angle;        // Viewing angle (player only)

    // For parametric entities
    vec3_t      endpos;
    vec3_t      startpos;
    float       impacttime;
    float       starttime;

    int         fixangle;       // 0:nothing, 1:force view angles, 2:add avelocity
    float       idealpitch;
    float       pitch_speed;
    float       ideal_yaw;
    float       yaw_speed;

    int         modelindex;
    string_t    model;

    int         viewmodel;      // player's viewmodel
    int         weaponmodel;    // what other players see
} entvars_t;
`

export const friction = `
void CPushable :: Spawn( void )
{
    // ...

	if ( pev->friction > 399 )
		pev->friction = 399;

	m_maxSpeed = 400 - pev->friction;

    // ...
}
`

export const Touch = `
void CPushable :: Touch( CBaseEntity *pOther ) {
    // ...
    Move( pOther, 1 );
}
`

export const Use = `
void CPushable :: Use( CBaseEntity *pActivator, CBaseEntity *pCaller, USE_TYPE useType, float value ) {
    // ...
    Move( pActivator, 0 );
}
`

export const PMove = `
void PM_PlayerMove ( qboolean server )
{
    physent_t *pLadder = NULL;

    // Are we running server code?
    pmove->server = server;                

    // Adjust speeds etc.
    PM_CheckParamters();

    // Assume we don't touch anything
    pmove->numtouch = 0;                    

    // # of msec to apply movement
    pmove->frametime = pmove->cmd.msec * 0.001;    

    PM_ReduceTimers();

    // Convert view angles to vectors
    AngleVectors (pmove->angles, pmove->forward, pmove->right, pmove->up);

    // PM_ShowClipBox();

    // Special handling for spectator and observers. (iuser1 is set if the player's in observer mode)
    if ( pmove->spectator || pmove->iuser1 > 0 )
    {
        PM_SpectatorMove();
        PM_CatagorizePosition();
        return;
    }

    // Always try and unstick us unless we are in NOCLIP mode
    if ( pmove->movetype != MOVETYPE_NOCLIP && pmove->movetype != MOVETYPE_NONE )
    {
        if ( PM_CheckStuck() )
        {
            return;  // Can't move, we're stuck
        }
    }

    // Now that we are "unstuck", see where we are ( waterlevel and type, pmove->onground ).
    PM_CatagorizePosition();

    // Store off the starting water level
    pmove->oldwaterlevel = pmove->waterlevel;

    // If we are not on ground, store off how fast we are moving down
    if ( pmove->onground == -1 )
    {
        pmove->flFallVelocity = -pmove->velocity[2];
    }

    g_onladder = 0;
    // Don't run ladder code if dead or on a train
    if ( !pmove->dead && !(pmove->flags & FL_ONTRAIN) )
    {
        pLadder = PM_Ladder();
        if ( pLadder )
        {
            g_onladder = 1;
        }
    }

    PM_UpdateStepSound();

    PM_Duck();
    
    // Don't run ladder code if dead or on a train
    if ( !pmove->dead && !(pmove->flags & FL_ONTRAIN) )
    {
        if ( pLadder )
        {
            PM_LadderMove( pLadder );
        }
        else if ( pmove->movetype != MOVETYPE_WALK &&
                  pmove->movetype != MOVETYPE_NOCLIP )
        {
            // Clear ladder stuff unless player is noclipping
            //  it will be set immediately again next frame if necessary
            pmove->movetype = MOVETYPE_WALK;
        }
    }

#if !defined( _TFC )
    // Slow down, I'm pulling it! (a box maybe) but only when I'm standing on ground
    if ( ( pmove->onground != -1 ) && ( pmove->cmd.buttons & IN_USE) )
    {
        VectorScale( pmove->velocity, 0.3, pmove->velocity );
    }
#endif

    // Handle movement
    switch ( pmove->movetype )
    {
    default:
        pmove->Con_DPrintf("Bogus pmove player movetype %i on (%i) 0=cl 1=sv\n", pmove->movetype, pmove->server);
        break;

    case MOVETYPE_NONE:
        break;

    case MOVETYPE_NOCLIP:
        PM_NoClip();
        break;

    case MOVETYPE_TOSS:
    case MOVETYPE_BOUNCE:
        PM_Physics_Toss();
        break;

    case MOVETYPE_FLY:
    
        PM_CheckWater();

        // Was jump button pressed?
        // If so, set velocity to 270 away from ladder.  This is currently wrong.
        // Also, set MOVE_TYPE to walk, too.
        if ( pmove->cmd.buttons & IN_JUMP )
        {
            if ( !pLadder )
            {
                PM_Jump ();
            }
        }
        else
        {
            pmove->oldbuttons &= ~IN_JUMP;
        }
        
        // Perform the move accounting for any base velocity.
        VectorAdd (pmove->velocity, pmove->basevelocity, pmove->velocity);
        PM_FlyMove ();
        VectorSubtract (pmove->velocity, pmove->basevelocity, pmove->velocity);
        break;

    case MOVETYPE_WALK:
        if ( !PM_InWater() )
        {
            PM_AddCorrectGravity();
        }

        // If we are leaping out of the water, just update the counters.
        if ( pmove->waterjumptime )
        {
            PM_WaterJump();
            PM_FlyMove();

            // Make sure waterlevel is set correctly
            PM_CheckWater();
            return;
        }

        // If we are swimming in the water, see if we are nudging against a place we can jump up out
        //  of, and, if so, start out jump.  Otherwise, if we are not moving up, then reset jump timer to 0
        if ( pmove->waterlevel >= 2 ) 
        {
            if ( pmove->waterlevel == 2 )
            {
                PM_CheckWaterJump();
            }

            // If we are falling again, then we must not trying to jump out of water any more.
            if ( pmove->velocity[2] < 0 && pmove->waterjumptime )
            {
                pmove->waterjumptime = 0;
            }

            // Was jump button pressed?
            if (pmove->cmd.buttons & IN_JUMP)
            {
                PM_Jump ();
            }
            else
            {
                pmove->oldbuttons &= ~IN_JUMP;
            }

            // Perform regular water movement
            PM_WaterMove();
            
            VectorSubtract (pmove->velocity, pmove->basevelocity, pmove->velocity);

            // Get a final position
            PM_CatagorizePosition();
        }
        else

        // Not underwater
        {
            // Was jump button pressed?
            if ( pmove->cmd.buttons & IN_JUMP )
            {
                if ( !pLadder )
                {
                    PM_Jump ();
                }
            }
            else
            {
                pmove->oldbuttons &= ~IN_JUMP;
            }

            // Fricion is handled before we add in any base velocity. That way, if we are on a conveyor, 
            //  we don't slow when standing still, relative to the conveyor.
            if ( pmove->onground != -1 )
            {
                pmove->velocity[2] = 0.0;
                PM_Friction();
            }

            // Make sure velocity is valid.
            PM_CheckVelocity();

            // Are we on ground now
            if ( pmove->onground != -1 )
            {
                PM_WalkMove();
            }
            else
            {
                PM_AirMove();  // Take into account movement when in air.
            }

            // Set final flags.
            PM_CatagorizePosition();

            // Now pull the base velocity back out.
            // Base velocity is set if you are on a moving object, like
            //  a conveyor (or maybe another monster?)
            VectorSubtract (pmove->velocity, pmove->basevelocity, pmove->velocity );
                
            // Make sure velocity is valid.
            PM_CheckVelocity();

            // Add any remaining gravitational component.
            if ( !PM_InWater() )
            {
                PM_FixupGravityVelocity();
            }

            // If we are on ground, no downward velocity.
            if ( pmove->onground != -1 )
            {
                pmove->velocity[2] = 0;
            }

            // See if we landed on the ground with enough force to play
            //  a landing sound.
            PM_CheckFalling();
        }

        // Did we enter or leave the water?
        PM_PlayWaterSounds();
        break;
    }
}
`

export const preventBhop = `
#define BUNNYJUMP_MAX_SPEED_FACTOR 1.7f

void PM_PreventMegaBunnyJumping( void )
{
    // Current player speed
    float spd;
    // If we have to crop, apply this cropping fraction to velocity
    float fraction;
    // Speed at which bunny jumping is limited
    float maxscaledspeed;

    maxscaledspeed = BUNNYJUMP_MAX_SPEED_FACTOR * pmove->maxspeed;

    // Don't divide by zero
    if ( maxscaledspeed <= 0.0f )
        return;

    spd = Length( pmove->velocity );

    if ( spd <= maxscaledspeed )
        return;

    fraction = ( maxscaledspeed / spd ) * 0.65;

    VectorScale( pmove->velocity, fraction, pmove->velocity );
}`
