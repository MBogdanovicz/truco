/// The person closed the passkey prompt.
class PasskeyCancelled implements Exception {
  const PasskeyCancelled();
}

/// No passkey for this site on the device.
class NoPasskey implements Exception {
  const NoPasskey();
}

class PasskeyFailed implements Exception {
  const PasskeyFailed(this.message);
  final String message;

  @override
  String toString() => message;
}
