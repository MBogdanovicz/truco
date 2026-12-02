import 'dart:convert';
import 'dart:js_interop';
import 'dart:js_interop_unsafe';

import 'package:web/web.dart' as web;

import 'passkey_errors.dart';

export 'passkey_errors.dart';

@JS('JSON.parse')
external JSAny? _jsonParse(JSString text);

@JS('JSON.stringify')
external JSString _jsonStringify(JSAny? value);

JSObject? get _pkc =>
    (web.window as JSObject).getProperty<JSObject?>('PublicKeyCredential'.toJS);

/// Browsers that can turn the JSON options into WebAuthn ones (Chrome 129+,
/// Safari 18+, Firefox 119+).
bool get passkeysSupported {
  try {
    final pkc = _pkc;
    return pkc != null &&
        pkc.has('parseCreationOptionsFromJSON') &&
        pkc.has('parseRequestOptionsFromJSON');
  } on Object {
    return false;
  }
}

Future<Map<String, dynamic>> _ceremony(
  String parse,
  String method,
  Map<String, dynamic> options,
) async {
  try {
    final json = _jsonParse(jsonEncode(options).toJS);
    final publicKey = _pkc!.callMethod<JSObject>(parse.toJS, json);
    final request = JSObject()..setProperty('publicKey'.toJS, publicKey);
    final container = (web.window.navigator as JSObject).getProperty<JSObject>(
      'credentials'.toJS,
    );
    final credential = await container
        .callMethod<JSPromise<JSObject?>>(method.toJS, request)
        .toDart;
    if (credential == null) throw const PasskeyCancelled();
    final out = credential.callMethod<JSAny?>('toJSON'.toJS);
    final text = _jsonStringify(out).toDart;
    return (jsonDecode(text) as Map).cast<String, dynamic>();
  } on PasskeyCancelled {
    rethrow;
  } on Object catch (e) {
    final s = e.toString();
    if (s.contains('NotAllowedError') || s.contains('AbortError')) {
      throw const PasskeyCancelled();
    }
    throw PasskeyFailed(s);
  }
}

Future<Map<String, dynamic>> createPasskey(Map<String, dynamic> options) =>
    _ceremony('parseCreationOptionsFromJSON', 'create', options);

Future<Map<String, dynamic>> getPasskey(Map<String, dynamic> options) =>
    _ceremony('parseRequestOptionsFromJSON', 'get', options);
