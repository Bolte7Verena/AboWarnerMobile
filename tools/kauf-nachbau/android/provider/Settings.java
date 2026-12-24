package android.provider;
public class Settings {
    public static class Global {
        public static final String BOOT_COUNT = "boot_count";
        public static int neustarts = 7;
        public static boolean wirft = false;
        public static int getInt(android.content.ContentResolver r, String name, int sonst) {
            if (wirft) throw new SecurityException("gesperrt");
            return BOOT_COUNT.equals(name) ? neustarts : sonst;
        }
    }
}
