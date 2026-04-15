export const lvlScriptCode =
`void function Battery3Path_Dialog( entity player )
{
    player.EndSignal( "OnDestroy" );
    file.buddyTitan.EndSignal( "OnDestroy" );
    FlagEnd( "battery3_combat_start" );

    wait 1;
    waitthread PlayBTDialogue( "diag_sp_pilotLink_WD143_02_01_mcor_bt" );
    wait 0.5;
    waitthread PlayBTDialogue( "diag_sp_pilotLink_WD143_03_01_mcor_bt" );

    waitthread PlayerConversation( "StatusUpdate", player );

    wait 1.5;

    // My systems are rebooting, but a third battery will accelerate the process. I will remain here.
    waitthread PlayBTDialogue( "diag_sp_postBattery2_WD141b_01_01_mcor_bt" );

    FlagSet( "battery_tracker2_commence" );
    FlagWait( "battery_tracker2_completed" );

    // make sure we don't overlap with some other dialog
    while( IsConversationPlaying() )
        wait 1.0;

    // Until I am mobile, I will assist you through your helmet radio when possible.
    waitthread PlayBTDialogue( "diag_sp_pilotLink_WD143_05_01_mcor_bt" );

    FlagWait( "bat3path_dialog" )
    wait 2;

    while( IsConversationPlaying() )
        wait 1.0;

    // Pilot, my mapping systems have been restored.
    waitthread PlayBTDialogue( "diag_sp_postBattery2_WD141b_03_01_mcor_bt" );

    // The ambush of the 9th Militia Fleet has landed us far off course from our original destination.
    waitthread PlayBTDialogue( "diag_sp_postBattery2_WD141b_04_01_mcor_bt" );

    // We are located in hostile territory. Be careful. We cannot stay here long.
    waitthread PlayBTDialogue( "diag_sp_postBattery2_WD141b_05_01_mcor_bt" );

    waitthread PlayerConversation( "Survival", player );
}`
