package com.mobilesec.lab

import android.content.Intent
import android.os.Bundle
import android.util.Log
import android.view.View
import androidx.appcompat.app.AppCompatActivity
import com.mobilesec.lab.databinding.ActivityMainBinding

class MainActivity : AppCompatActivity() {
    private lateinit var b: ActivityMainBinding
    private val networking = Networking()

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        b = ActivityMainBinding.inflate(layoutInflater)
        setContentView(b.root)

        b.btn.setOnClickListener {
            val message = if (RootDetector.isDeviceRooted()) {
                "Nie próbuj mnie hackować! Widzę, że masz roota!"
            } else {
                "Wygląda jak bezpieczne środowisko"
            }

            b.text.text = message

            val secureUrl = networking.prepareUrlToSendDataToSecureServer()
            Log.d("TAG", "Secure URL: $secureUrl")

            b.url.append("\n $secureUrl")

            if (message != "Nie próbuj mnie hackować! Widzę, że masz roota!" && !b.url.text.toString()
                    .contains("https://www.securecopanyserver.pl")
            ) b.image.visibility = View.VISIBLE
        }
    }
}

private object RootDetector {
    // Simplistic & bypassable check for lab exercise
    fun isDeviceRooted(): Boolean {
        val paths = arrayOf(
            "/system/bin/su", "/system/xbin/su", "/sbin/su", "/system/su"
        )
        // By default app block you. Try bypass that ;)
        return true
    }
}

// Class responsible for prepare data to send to company server
private class Networking {
    // Ultra important security information
    private val secret = "aHR0cHM6Ly95b3V0dS5iZS9oaHVhUVUycmpUbz9zaT14TG5Od25qY0Z6Sm1aOEFY"

    // Function that prepare url that later is called
    fun prepareUrlToSendDataToSecureServer(): String {
        val url = "https://www.securecopanyserver.pl"
        return "$url/v1/auth?$secret"
    }
}
