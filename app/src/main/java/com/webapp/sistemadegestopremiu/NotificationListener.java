package com.webapp.sistemadegestopremiu;

import android.app.Notification;
import android.content.Intent;
import android.content.SharedPreferences;
import android.os.Bundle;
import android.service.notification.NotificationListenerService;
import android.service.notification.StatusBarNotification;
import org.json.JSONObject;
import java.util.Arrays;
import java.util.List;

public class NotificationListener extends NotificationListenerService {
    public static final String PREFS = "gestao_fila";
    public static final String FILA = "fila";
    public static final String ACAO = "com.webapp.sistemadegestopremiu.NOVA";

    /* ================= CONFIGURAÇÃO — só mexa aqui =================
       PERMITIR vazio = escuta todos, menos os IGNORAR.
       Para escutar SÓ bancos, coloque os pacotes nessa lista.        */
    private static final List<String> PERMITIR = Arrays.asList();
    private static final List<String> IGNORAR = Arrays.asList(
            "android",
            "com.android.systemui",
            "com.android.settings",
            "com.google.android.gms",
            "com.whatsapp",
            "com.instagram.android",
            "com.facebook.katana",
            "com.spotify.music"
    );
    private static final long JANELA_REPETICAO_MS = 5000;
    /* =============================================================== */

    @Override
    public void onNotificationPosted(StatusBarNotification sbn) {
        try {
            if (sbn == null || sbn.getNotification() == null) return;

            String pacote = sbn.getPackageName();
            if (pacote == null || pacote.equals(getPackageName())) return;
            if (IGNORAR.contains(pacote)) return;
            if (!PERMITIR.isEmpty() && !PERMITIR.contains(pacote)) return;

            int flags = sbn.getNotification().flags;
            if ((flags & Notification.FLAG_GROUP_SUMMARY) != 0) return;
            if ((flags & Notification.FLAG_ONGOING_EVENT) != 0) return;

            Bundle x = sbn.getNotification().extras;
            String titulo = txt(x.getCharSequence(Notification.EXTRA_TITLE));
            String texto = txt(x.getCharSequence(Notification.EXTRA_TEXT));
            String grande = txt(x.getCharSequence(Notification.EXTRA_BIG_TEXT));
            String corpo = grande.isEmpty() ? texto : grande;
            if (corpo.isEmpty()) return;

            String chave = sbn.getKey() + "|" + corpo.hashCode();
            if (repetida(chave)) return;

            JSONObject o = new JSONObject();
            o.put("pacote", pacote);
            o.put("titulo", titulo);
            o.put("texto", corpo);
            o.put("ts", System.currentTimeMillis());
            guardar(o.toString());

            sendBroadcast(new Intent(ACAO).setPackage(getPackageName()));
        } catch (Exception e) { }
    }

    private static String txt(CharSequence c) { return c == null ? "" : c.toString().trim(); }

    private boolean repetida(String chave) {
        SharedPreferences p = getSharedPreferences(PREFS, MODE_PRIVATE);
        long agora = System.currentTimeMillis();
        String antiga = p.getString("ultimaChave", "");
        long quando = p.getLong("ultimaHora", 0);
        if (chave.equals(antiga) && (agora - quando) < JANELA_REPETICAO_MS) return true;
        p.edit().putString("ultimaChave", chave).putLong("ultimaHora", agora).apply();
        return false;
    }

    private void guardar(String json) {
        SharedPreferences p = getSharedPreferences(PREFS, MODE_PRIVATE);
        String atual = p.getString(FILA, "");
        String novo = (atual == null || atual.isEmpty()) ? json : atual + "\n" + json;
        String[] l = novo.split("\n");
        if (l.length > 200) {
            StringBuilder sb = new StringBuilder();
            for (int i = l.length - 200; i < l.length; i++) {
                if (sb.length() > 0) sb.append("\n");
                sb.append(l[i]);
            }
            novo = sb.toString();
        }
        p.edit().putString(FILA, novo).apply();
    }
}
