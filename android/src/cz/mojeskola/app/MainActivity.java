package cz.mojeskola.app;

import android.app.Activity;
import android.content.*;
import android.graphics.Insets;
import android.net.Uri;
import android.os.*;
import android.print.*;
import android.util.Base64;
import android.view.*;
import android.webkit.*;
import android.widget.FrameLayout;
import java.io.*;
import java.net.*;
import java.util.regex.*;

/** Moje škola: stránky jsou uvnitř APK, takže jede i bez internetu. Novější verzi obsahu si potichu stáhne na příště. */
public class MainActivity extends Activity {
  static final String HOST = "karlik94.github.io", PATH = "/moje-skola/", HOME = "https://" + HOST + PATH;
  static final int SAVE = 1, OPEN = 2;
  WebView web; FrameLayout root; byte[] pending; ValueCallback<Uri[]> chooser; boolean full;

  @Override protected void onCreate(Bundle b) {
    super.onCreate(b);
    root = new FrameLayout(this);
    root.setBackgroundColor(getColor(R.color.bar));
    web = new WebView(this);
    web.setBackgroundColor(getColor(R.color.bg));
    root.addView(web, new FrameLayout.LayoutParams(-1, -1));
    setContentView(root);
    if (Build.VERSION.SDK_INT >= 30) getWindow().setDecorFitsSystemWindows(false);
    if (Build.VERSION.SDK_INT >= 26 && getResources().getBoolean(R.bool.light))
      web.setSystemUiVisibility(View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR | View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR);
    root.setOnApplyWindowInsetsListener((v, i) -> {
      if (Build.VERSION.SDK_INT >= 30) {
        Insets s = i.getInsets(WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout() | WindowInsets.Type.ime());
        v.setPadding(s.left, s.top, s.right, s.bottom);
        return WindowInsets.CONSUMED;
      }
      v.setPadding(i.getSystemWindowInsetLeft(), i.getSystemWindowInsetTop(), i.getSystemWindowInsetRight(), i.getSystemWindowInsetBottom());
      return i.consumeSystemWindowInsets();
    });

    WebSettings s = web.getSettings();
    s.setJavaScriptEnabled(true); s.setDomStorageEnabled(true);
    s.setSupportZoom(false); s.setBuiltInZoomControls(false); s.setTextZoom(100);
    s.setMediaPlaybackRequiresUserGesture(false);
    s.setAllowFileAccess(false); s.setAllowContentAccess(false);
    web.setOverScrollMode(View.OVER_SCROLL_NEVER);
    web.setVerticalScrollBarEnabled(false);
    web.addJavascriptInterface(new Bridge(), "MojeSkolaApp");
    web.setWebViewClient(new WebViewClient() {
      @Override public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) { return local(r.getUrl()); }
      /** Když systém kvůli paměti ukončí vykreslování, appka se jen znovu otevře. Rozdělaná práce je uložená. */
      @Override public boolean onRenderProcessGone(WebView v, RenderProcessGoneDetail d) { recreate(); return true; }
      @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
        if (ours(r.getUrl())) return false;
        try { startActivity(new Intent(Intent.ACTION_VIEW, r.getUrl())); } catch (ActivityNotFoundException e) { }
        return true;
      }
    });
    web.setWebChromeClient(new WebChromeClient() {
      @Override public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> cb, FileChooserParams p) {
        if (chooser != null) chooser.onReceiveValue(null);
        chooser = cb;
        try { startActivityForResult(new Intent(Intent.ACTION_GET_CONTENT).addCategory(Intent.CATEGORY_OPENABLE).setType("*/*"), OPEN); }
        catch (ActivityNotFoundException e) { chooser = null; return false; }
        return true;
      }
    });
    if (b == null || web.restoreState(b) == null) web.loadUrl(HOME);
  }

  static boolean ours(Uri u) { return "https".equals(u.getScheme()) && HOST.equals(u.getHost()) && u.getPath() != null && u.getPath().startsWith(PATH); }

  /** Stránku nikdy nebere z internetu přímo, vždy jen z telefonu. */
  WebResourceResponse local(Uri u) {
    if (!ours(u)) return new WebResourceResponse("text/plain", "utf-8", 403, "Blocked", null, new ByteArrayInputStream(new byte[0]));
    String f = u.getPath().substring(PATH.length());
    if (f.isEmpty()) f = "index.html";
    try {
      InputStream in = f.equals("index.html") ? page() : getAssets().open("www/" + f);
      String m = f.endsWith(".html") ? "text/html" : f.endsWith(".css") ? "text/css" : f.endsWith(".woff2") ? "font/woff2" : f.endsWith(".png") ? "image/png" : "application/octet-stream";
      return new WebResourceResponse(m, m.startsWith("text") ? "utf-8" : null, in);
    } catch (IOException e) {
      return new WebResourceResponse("text/plain", "utf-8", 404, "Not found", null, new ByteArrayInputStream(new byte[0]));
    }
  }

  File newer() { return new File(getFilesDir(), "index.html"); }
  InputStream page() throws IOException {
    byte[] own = read(getAssets().open("www/index.html"));
    if (newer().exists()) try { byte[] n = read(new FileInputStream(newer())); if (version(n) > version(own)) return new ByteArrayInputStream(n); } catch (IOException e) { }
    return new ByteArrayInputStream(own);
  }
  static byte[] read(InputStream in) throws IOException {
    try (InputStream i = in) { ByteArrayOutputStream o = new ByteArrayOutputStream(); byte[] b = new byte[16384]; int n; while ((n = i.read(b)) > 0) o.write(b, 0, n); return o.toByteArray(); }
  }
  /** Číslo verze stránky; 0 = není to celá naše stránka. */
  static int version(byte[] d) throws IOException {
    String t = new String(d, "utf-8");
    Matcher m = Pattern.compile("<meta name=\"build\" content=\"(\\d{1,8})\">").matcher(t);
    return m.find() && t.trim().endsWith("</html>") ? Integer.parseInt(m.group(1)) : 0;
  }
  long checked;
  /** Stáhne novější stránku a dá vědět té otevřené, ta se přepne sama. */
  synchronized void update() {
    if (checked != 0 && SystemClock.elapsedRealtime() - checked < 60000) return;
    checked = SystemClock.elapsedRealtime();
    try {
      HttpURLConnection c = (HttpURLConnection) new URL(HOME + "?u=" + System.currentTimeMillis()).openConnection();
      c.setUseCaches(false);
      c.setConnectTimeout(8000); c.setReadTimeout(15000); c.setInstanceFollowRedirects(false);
      if (c.getResponseCode() != 200) return;
      byte[] n = read(c.getInputStream());
      if (version(n) <= version(read(page()))) return;
      File t = new File(getFilesDir(), "index.tmp");
      try (FileOutputStream o = new FileOutputStream(t)) { o.write(n); o.getFD().sync(); }
      final int v = version(n);
      if (t.renameTo(newer())) runOnUiThread(() -> { if (!isDestroyed()) web.evaluateJavascript("window.appUpdated&&appUpdated(" + v + ")", null); });
    } catch (Exception e) { /* bez internetu se nic neděje */ }
  }

  class Bridge {
    /** Číslo obalu; když je nižší než SHELL v app.js, nabídne se nové APK. */
    @JavascriptInterface public int shell() { return 2; }
    @JavascriptInterface public void check() { new Thread(MainActivity.this::update).start(); }
    @JavascriptInterface public void print(String title) {
      runOnUiThread(() -> ((PrintManager) getSystemService(PRINT_SERVICE)).print(title, web.createPrintDocumentAdapter(title),
        new PrintAttributes.Builder().setMediaSize(PrintAttributes.MediaSize.ISO_A4).build()));
    }
    @JavascriptInterface public void save(String name, String type, String data) {
      runOnUiThread(() -> {
        pending = Base64.decode(data, Base64.DEFAULT);
        try { startActivityForResult(new Intent(Intent.ACTION_CREATE_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE).setType(type).putExtra(Intent.EXTRA_TITLE, name), SAVE); }
        catch (ActivityNotFoundException e) { pending = null; saved(false); }
      });
    }
    @JavascriptInterface public void copy(String t) {
      runOnUiThread(() -> ((ClipboardManager) getSystemService(CLIPBOARD_SERVICE)).setPrimaryClip(ClipData.newPlainText("Moje škola", t)));
    }
    @JavascriptInterface public void fullscreen(boolean on) { runOnUiThread(() -> immersive(on)); }
  }

  void immersive(boolean on) {
    full = on;
    if (on) getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON); else getWindow().clearFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
    root.setBackgroundColor(on ? 0xff2a1463 : getColor(R.color.bar));
    if (Build.VERSION.SDK_INT >= 30) {
      WindowInsetsController c = getWindow().getInsetsController();
      if (c == null) return;
      c.setSystemBarsBehavior(WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
      if (on) c.hide(WindowInsets.Type.systemBars()); else c.show(WindowInsets.Type.systemBars());
    } else {
      int light = getResources().getBoolean(R.bool.light) ? View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR | (Build.VERSION.SDK_INT >= 26 ? View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR : 0) : 0;
      web.setSystemUiVisibility(on ? View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY | View.SYSTEM_UI_FLAG_FULLSCREEN | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION : light);
    }
  }

  void saved(boolean ok) { web.evaluateJavascript("appSaved(" + ok + ")", null); }

  @Override protected void onActivityResult(int q, int r, Intent d) {
    Uri u = r == RESULT_OK && d != null ? d.getData() : null;
    if (q == OPEN && chooser != null) { chooser.onReceiveValue(u == null ? null : new Uri[]{u}); chooser = null; }
    if (q == SAVE) {
      byte[] p = pending; pending = null;
      if (u == null) return;
      boolean ok = false;
      if (p != null) try (OutputStream o = getContentResolver().openOutputStream(u)) { o.write(p); ok = true; } catch (Exception e) { }
      saved(ok);
    }
  }
  @Override public void onBackPressed() {
    web.evaluateJavascript("window.appBack?appBack():false", v -> { if (!"true".equals(v)) moveTaskToBack(true); });
  }
  @Override protected void onSaveInstanceState(Bundle b) { super.onSaveInstanceState(b); web.saveState(b); }
  @Override protected void onPause() { super.onPause(); web.onPause(); }
  @Override protected void onResume() { super.onResume(); web.onResume(); new Thread(this::update).start(); if (full) immersive(true); }
  @Override protected void onDestroy() { root.removeView(web); web.destroy(); super.onDestroy(); }
}
