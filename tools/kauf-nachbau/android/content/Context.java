package android.content;
public class Context {
    public static String datenOrdner = "";
    public static final String USER_SERVICE = "user";
    public android.content.pm.PackageManager getPackageManager() { return new android.content.pm.PackageManager(); }
    public String getPackageName() { return "x"; }
    public Object getSystemService(String s) { return new android.os.UserManager(); }
    public java.io.File getNoBackupFilesDir() { java.io.File f = new java.io.File(datenOrdner, "no_backup"); f.mkdirs(); return f; }
    public android.content.pm.ApplicationInfo getApplicationInfo() { android.content.pm.ApplicationInfo a = new android.content.pm.ApplicationInfo(); a.dataDir = datenOrdner; return a; }
}
