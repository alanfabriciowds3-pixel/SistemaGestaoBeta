package com.webapp.sistemadegestopremiu;

import android.os.Bundle;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import androidx.appcompat.app.AppCompatActivity;

public class MainActivity extends AppCompatActivity {
    
    public static WebView myWebView;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        
        // Cria a tela do navegador interno
        myWebView = new WebView(this);
        setContentView(myWebView);

        // Configurações para o site funcionar direito
        myWebView.getSettings().setJavaScriptEnabled(true);
        myWebView.getSettings().setDomStorageEnabled(true); // Salva os dados no celular
        myWebView.setWebViewClient(new WebViewClient());
        
        // Carrega o seu site do GitHub
        myWebView.loadUrl("https://alanfabriciowds3-pixel.github.io/Sistemas-de-Gest-oss/");
    }
}
