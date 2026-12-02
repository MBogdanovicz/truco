package app.mytrophies.truco

import android.app.Activity
import androidx.credentials.CreatePublicKeyCredentialRequest
import androidx.credentials.CreatePublicKeyCredentialResponse
import androidx.credentials.CredentialManager
import androidx.credentials.GetCredentialRequest
import androidx.credentials.GetPublicKeyCredentialOption
import androidx.credentials.PublicKeyCredential
import androidx.credentials.exceptions.CreateCredentialCancellationException
import androidx.credentials.exceptions.GetCredentialCancellationException
import androidx.credentials.exceptions.NoCredentialException
import io.flutter.plugin.common.BinaryMessenger
import io.flutter.plugin.common.MethodChannel
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.launch

/**
 * Passkeys through Android's Credential Manager. Dart sends the WebAuthn
 * options as JSON (as Supabase Auth returns them) and gets the credential
 * back as JSON, ready for Supabase to verify.
 */
class PasskeyBridge(private val activity: Activity, messenger: BinaryMessenger) {
    private val manager = CredentialManager.create(activity)
    private val scope = CoroutineScope(Dispatchers.Main)

    init {
        MethodChannel(messenger, "truco/passkey").setMethodCallHandler { call, result ->
            val json = call.argument<String>("options")
            if (json == null) {
                result.error("bad_args", "options missing", null)
                return@setMethodCallHandler
            }
            scope.launch {
                try {
                    when (call.method) {
                        "create" -> {
                            val response = manager.createCredential(
                                activity,
                                CreatePublicKeyCredentialRequest(json),
                            ) as CreatePublicKeyCredentialResponse
                            result.success(response.registrationResponseJson)
                        }
                        "get" -> {
                            val response = manager.getCredential(
                                activity,
                                GetCredentialRequest(listOf(GetPublicKeyCredentialOption(json))),
                            )
                            val credential = response.credential as PublicKeyCredential
                            result.success(credential.authenticationResponseJson)
                        }
                        else -> result.notImplemented()
                    }
                } catch (e: CreateCredentialCancellationException) {
                    result.error("cancelled", e.message, null)
                } catch (e: GetCredentialCancellationException) {
                    result.error("cancelled", e.message, null)
                } catch (e: NoCredentialException) {
                    result.error("none", e.message, null)
                } catch (e: Exception) {
                    result.error("failed", "${e.javaClass.simpleName}: ${e.message}", null)
                }
            }
        }
    }
}
