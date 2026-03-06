 // Use const var for constants for improved performance.
 const var noteHi = 68;
 const var noteLo = 67;
 
 //  An Array is also a constant, even if it will be populated later on
 const var evtList = [];
 
 // make sure it has enough storage to avoid allocation during the noteOn callback
 evtList.reserve(64);
 
 function onNoteOn()
 {
     if(Message.getNoteNumber() == noteHi)
     {
         // Always use the for ... in loop if you don't need the index
         for(eventId in evtList)
         {
             // Send the note off command for the given event id
             Synth.noteOffByEventId(eventId);
         }
         
         // Clear all notes
         evtList.clear();
     }
     else if (Message.getNoteNumber() == noteLo)
     {
         // This is necessary because you will kill the note artificially and HISE
         // can only kill artifical notes for stability reasons
         Message.makeArtificial();
         
         // Add this ID to the list (it'll add the artificial event ID)
         evtList.push(Message.getEventId());
     }
 }
 function onNoteOff()
 {
     if(Message.getNoteNumber() == noteLo)
     {
         // We need to ignore the note-off message
         // for the open hi-hat so it will keep ringing...
         Message.ignoreEvent(true);
     }
 }
 function onController()
 {
     
 }
 function onTimer()
 {
     
 }
 function onControl(number, value)
 {
     
 }
 function onNoteOn()
{
	
}
 function onNoteOff()
{
	
}
 function onController()
{
	
}
 function onTimer()
{
	
}
 function onControl(number, value)
{
	
}
 