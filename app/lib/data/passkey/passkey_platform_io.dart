import 'dart:convert';

import 'package:flutter/foundation.dart';
import 'package:flutter/services.dart';

import 'passkey_errors.dart';

export 'passkey_errors.dart';

const _channel = MethodChannel('truco/passkey');

bool get passkeysSupported =>
    !kIsWeb && defaultTargetPlatform == TargetPlatform.android;

Future<Map<String, dynamic>> _call(
  String method,
  Map<String, dynamic> options,
) async {
  try {
    final json = await _channel.invokeMethod<String>(method, {
      'options': jsonEncode(options),
    });
    return (jsonDecode(json!) as Map).cast<String, dynamic>();
  } on PlatformException catch (e) {
    if (e.code == 'cancelled') throw const PasskeyCancelled();
    if (e.code == 'none') throw const NoPasskey();
    throw PasskeyFailed(e.message ?? e.code);
  }
}

/// Creates a passkey from WebAuthn creation options (JSON).
Future<Map<String, dynamic>> createPasskey(Map<String, dynamic> options) =>
    _call('create', options);

/// Signs with a saved passkey from WebAuthn request options (JSON).
Future<Map<String, dynamic>> getPasskey(Map<String, dynamic> options) =>
    _call('get', options);
