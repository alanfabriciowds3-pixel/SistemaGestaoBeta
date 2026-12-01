package com.webapp.sistemadegestopremiu;

import android.app.Notification;
import android.content.Intent;
import android.content.SharedPreferences;
import android.os.Bundle;
import android.service.notification.NotificationListenerService;
import android.service.notification.StatusBarNotification;
import org.json.JSONObject;

public class NotificationListener extends NotificationListenerService {
    public static final String PREFS = "gestao_fila";
    public static final String FILA = "fila";
    public static final String ACAO = "com.webapp.sistemadegestopremiu.NOVA";

    @Override
    public void onNotificationPosted(StatusBarNotification sbn) {
        try {
            if (sbn == null || sbn.getNotification() == null) return;
            if (getPackageName().equals(sbn.getPackageName())) return;
            Bundle x = sbn.getNotification().extras;
            String titulo = txt(x.getCharSequence(Notification.EXTRA_TITLE));
            String texto = txt(x.getCharSequence(Notification.EXTRA_TEXT));
            String grande = txt(x.getCharSequence(Notification.EXTRA_BIG_TEXT));
            String corpo = grande.isEmpty() ? texto : grande;
            if (corpo.isEmpty()) return;

            JSONObject o = new JSONObject();
            o.put("pacote", sbn.getPackageName());
            o.put("titulo", titulo);
            o.put("texto", corpo);
            o.put("ts", System.currentTimeMillis());
            guardar(o.toString());

            sendBroadcast(new Intent(ACAO).setPackage(getPackageName()));
        } catch (Exception e) { }
    }

    private static String txt(CharSequence c) { return c == null ? "" : c.toString().trim(); }

    private void guardar(String json) {
        SharedPreferences p = getSharedPreferences(PREFS, MODE_PRIVATE);
        String atual = p.getString(FILA, "");
        String novo = (atual == null || atual.isEmpty()) ? json : atual + "\n" + json;
        String[] l = novo.split("\n");
        if (l.length > 200) {
            StringBuilder sb = new StringBuilder();
            for (int i = l.length - 200; i < l.length; i++) { if (sb.length() > 0) sb.append("\n"); sb.append(l[i]); }
            novo = sb.toString();
        }
        p.edit().putString(FILA, novo).apply();
    }
}
