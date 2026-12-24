package android.os;
import java.util.*;
/** Handler mit eigener Uhr: vor(ms) lässt die Zeit laufen, ohne zu warten. */
public class Handler {
    private static final class Eintrag { long zeit; long nr; Runnable r; }
    private static final List<Eintrag> liste = new ArrayList<>();
    public static long uhr = 0;
    private static long nr = 0;
    public Handler(Looper l) {}
    public final boolean postDelayed(Runnable r, long ms) { Eintrag e = new Eintrag(); e.zeit = uhr + ms; e.nr = nr++; e.r = r; liste.add(e); return true; }
    public final void removeCallbacks(Runnable r) { liste.removeIf(e -> e.r == r); }
    public final void removeCallbacksAndMessages(Object o) { liste.clear(); }
    public static void leeren() { liste.clear(); uhr = 0; }
    public static int offen() { return liste.size(); }
    public static void vor(long ms) {
        long ende = uhr + ms;
        while (true) {
            Eintrag n = null;
            for (Eintrag e : liste) if (e.zeit <= ende && (n == null || e.zeit < n.zeit || (e.zeit == n.zeit && e.nr < n.nr))) n = e;
            if (n == null) break;
            liste.remove(n); uhr = n.zeit; n.r.run();
        }
        uhr = ende;
    }
}
