package com.getcapacitor;
/** Zählt die Antworten: Jeder Aufruf muss genau einmal beantwortet werden. */
public class PluginCall {
    public String r = "(keine Antwort)";
    public int antworten = 0;
    public void resolve(JSObject o) { r = o.toString(); antworten++; }
    public void reject(String a, String b) { r = "REJECT " + b; antworten++; }
}
