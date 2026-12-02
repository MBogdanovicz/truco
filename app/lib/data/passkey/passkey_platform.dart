// The device side of a passkey (WebAuthn) ceremony: the browser on the web,
// Android's Credential Manager in the app.
export 'passkey_platform_io.dart'
    if (dart.library.js_interop) 'passkey_platform_web.dart';
