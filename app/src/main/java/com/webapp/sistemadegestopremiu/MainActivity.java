package com.webapp.sistemadegestopremiu;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.IntentFilter;
import android.content.SharedPreferences;
import android.os.Bundle;
import android.provider.Settings;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import androidx.appcompat.app.AppCompatActivity;
import org.json.JSONObject;

public class MainActivity extends AppCompatActivity {
    public static WebView myWebView;
    private BroadcastReceiver receiver;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        myWebView = new WebView(this);
        WebSettings s = myWebView.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setDatabaseEnabled(true);
        s.setAllowFileAccess(true);
        myWebView.setWebViewClient(new WebViewClient());
        setContentView(myWebView);
        myWebView.loadUrl("file:///android_asset/index.html");

        receiver = new BroadcastReceiver() {
            @Override public void onReceive(Context context, Intent intent) { entregarFila(); }
        };
            androidx.core.content.ContextCompat.registerReceiver(this, receiver, new IntentFilter(NotificationListener.ACAO), androidx.core.content.ContextCompat.RECEIVER_NOT_EXPORTED);
    }

    @Override
    protected void onResume() {
        super.onResume();
        pedirAcessoNotificacoes();
        entregarFila();
    }

    @Override
    protected void onDestroy() {
        try { unregisterReceiver(receiver); } catch (Exception e) { }
        super.onDestroy();
    }

    private void pedirAcessoNotificacoes() {
        String ativos = Settings.Secure.getString(getContentResolver(), "enabled_notification_listeners");
        if (ativos == null || !ativos.contains(getPackageName())) {
            startActivity(new Intent(Settings.ACTION_NOTIFICATION_LISTENER_SETTINGS));
        }
    }

    private void entregarFila() {
        runOnUiThread(() -> {
            try {
                SharedPreferences p = getSharedPreferences(NotificationListener.PREFS, MODE_PRIVATE);
                String fila = p.getString(NotificationListener.FILA, "");
                if (fila == null || fila.isEmpty()) return;
                p.edit().putString(NotificationListener.FILA, "").apply();
                for (String linha : fila.split("\n")) {
                    if (linha.trim().isEmpty()) continue;
                    JSONObject o = new JSONObject(linha);
                    String texto = o.optString("titulo") + " " + o.optString("texto");
                    String pacote = o.optString("pacote");
                    String js = "if(window.processPaymentNotification){processPaymentNotification("
                            + JSONObject.quote(texto) + "," + JSONObject.quote(pacote) + ");}";
                    myWebView.evaluateJavascript(js, null);
                }
            } catch (Exception e) { }
        });
    }
}
