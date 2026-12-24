package android.content;
public class Context {
    public static String datenOrdner = System.getProperty("java.io.tmpdir"); // nie leer: sonst entsteht C:\\no_backup
    public android.content.pm.PackageManager getPackageManager() { return new android.content.pm.PackageManager(); }
    public ContentResolver getContentResolver() { return new ContentResolver(); }
    public String getPackageName() { return "x"; }
    public java.io.File getFilesDir() { return new java.io.File(datenOrdner, "files"); }
    public java.io.File getNoBackupFilesDir() { java.io.File f = new java.io.File(datenOrdner, "no_backup"); f.mkdirs(); return f; }
    public android.content.pm.ApplicationInfo getApplicationInfo() { android.content.pm.ApplicationInfo a = new android.content.pm.ApplicationInfo(); a.dataDir = datenOrdner; return a; }
}
