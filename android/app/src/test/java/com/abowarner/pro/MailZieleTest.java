package com.abowarner.pro;

import static org.junit.Assert.assertEquals;

import java.util.Arrays;
import java.util.Collections;
import java.util.HashSet;
import java.util.List;

import org.junit.Test;

/** Auswahl der Mail-Ziele je App (MailSicherungPlugin.waehleZiele), ohne Android. */
public class MailZieleTest {

    private static List<Integer> waehle(List<String> senden, String... mailto) {
        return MailSicherungPlugin.waehleZiele(senden, new HashSet<>(Arrays.asList(mailto)));
    }

    @Test
    public void einZiel_wirdGenommen() {
        assertEquals(Collections.singletonList(0), waehle(Arrays.asList("x.Compose")));
    }

    @Test
    public void einZiel_auchOhneMailto() {
        assertEquals(Collections.singletonList(0), waehle(Arrays.asList("x.Compose"), "x.Andere"));
    }

    @Test
    public void zweiZiele_dasMailtoZielGewinnt() {
        // z.B. "Als Mail versenden" (öffnet auch mailto:) und "In der Cloud speichern"
        assertEquals(Collections.singletonList(1), waehle(Arrays.asList("x.CloudUpload", "x.Compose"), "x.Compose"));
    }

    @Test
    public void zweiZiele_keinesOeffnetMailto_beideEinzeln() {
        assertEquals(Arrays.asList(0, 1), waehle(Arrays.asList("x.Senden", "x.Cloud"), "x.MailtoWeiche"));
    }

    @Test
    public void zweiZiele_beideOeffnenMailto_beideEinzeln() {
        assertEquals(Arrays.asList(0, 1), waehle(Arrays.asList("x.A", "x.B"), "x.A", "x.B"));
    }

    @Test
    public void doppelteEintraege_nurEinmal() {
        assertEquals(Collections.singletonList(0), waehle(Arrays.asList("x.Compose", "x.Compose"), "x.Compose"));
        assertEquals(Arrays.asList(0, 2), waehle(Arrays.asList("x.A", "x.A", "x.B")));
    }

    @Test
    public void keinZiel_leer() {
        assertEquals(Collections.emptyList(), waehle(Collections.emptyList(), "x.Compose"));
    }

    @Test
    public void dreiZiele_einMailto() {
        assertEquals(Collections.singletonList(2), waehle(Arrays.asList("x.Cloud", "x.Drucken", "x.Compose"), "x.Compose"));
    }
}
