Content.makeFrontInterface(600, 400);
const var SustainPitch = Synth.getModulator("SustainPitch");
const var ChokePitch1 = Synth.getModulator("ChokePitch1");
const var ChokePitch2 = Synth.getModulator("ChokePitch2");
const var ChokePitch3 = Synth.getModulator("ChokePitch3");
const var ChokePitch4 = Synth.getModulator("ChokePitch4");
const var ChokePitch5 = Synth.getModulator("ChokePitch5");
const var ChokePitch6 = Synth.getModulator("ChokePitch6");
const var ChokePitch7 = Synth.getModulator("ChokePitch7");
const var ChokePitch8 = Synth.getModulator("ChokePitch8");
const var ChokePitch9 = Synth.getModulator("ChokePitch9");
const var ChokePitch10 = Synth.getModulator("ChokePitch10");
const var ChokePitch11 = Synth.getModulator("ChokePitch11");
const var ChokePitch12 = Synth.getModulator("ChokePitch12");
const var ChokePitch13 = Synth.getModulator("ChokePitch13");
const var ChokePitch14 = Synth.getModulator("ChokePitch14");
const var ChokePitch15 = Synth.getModulator("ChokePitch15");


inline function onMasterTuneControl(component, value)
{
	local cents = value/100 + 0.2;
	SustainPitch.setIntensity(cents);
	ChokePitch1.setIntensity(cents);
	ChokePitch2.setIntensity(cents);
	ChokePitch3.setIntensity(cents);
	ChokePitch4.setIntensity(cents);
	ChokePitch5.setIntensity(cents);
	ChokePitch6.setIntensity(cents);
	ChokePitch7.setIntensity(cents);
	ChokePitch8.setIntensity(cents);
	ChokePitch9.setIntensity(cents);
	ChokePitch10.setIntensity(cents);
	ChokePitch11.setIntensity(cents);
	ChokePitch12.setIntensity(cents);
	ChokePitch13.setIntensity(cents);
	ChokePitch14.setIntensity(cents);
	ChokePitch15.setIntensity(cents);
};

Content.getComponent("MasterTune").setControlCallback(onMasterTuneControl);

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
 