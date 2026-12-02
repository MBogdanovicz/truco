import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:supabase_flutter/supabase_flutter.dart';

import '../../config/env.dart';
import '../../data/auth_repository.dart';
import '../../data/passkey/passkey_platform.dart';
import '../../data/captcha/captcha.dart';
import '../../ui/adaptive/adaptive_widgets.dart';
import '../../ui/android_download_card.dart';

/// Email + 6-digit code login. The account is created on first sign-in.
class LoginScreen extends ConsumerStatefulWidget {
  const LoginScreen({super.key});

  @override
  ConsumerState<LoginScreen> createState() => _LoginState();
}

class _LoginState extends ConsumerState<LoginScreen> {
  final _email = TextEditingController();
  final _code = TextEditingController();
  final _password = TextEditingController();
  bool _codeSent = false;

  /// Beta only: signing in with e-mail and password instead of a code.
  bool _withPassword = false;
  bool _busy = false;
  String? _error;

  static final _emailPattern = RegExp(r'^[^@\s]+@[^@\s]+\.[^@\s]+$');

  @override
  void dispose() {
    _email.dispose();
    _code.dispose();
    _password.dispose();
    super.dispose();
  }

  Future<void> _run(Future<void> Function() action) async {
    setState(() {
      _busy = true;
      _error = null;
    });
    try {
      await action();
    } on CaptchaCancelled {
      // Closed the security check: nothing to report.
    } on AuthException catch (e) {
      setState(() => _error = _describe(e));
    } on Object catch (e) {
      debugPrint('Login failed: $e');
      setState(
        () => _error = 'Não foi possível conectar. Verifique sua internet.',
      );
    } finally {
      if (mounted) setState(() => _busy = false);
    }
  }

  String _describe(AuthException e) {
    final code = e.code ?? '';
    if (code.contains('otp_expired') ||
        code.contains('invalid_credentials') ||
        e.message.toLowerCase().contains('expired')) {
      return 'Código inválido ou expirado.';
    }
    if (code.contains('invalid_credentials')) {
      return 'E-mail ou senha incorretos. A senha se define em '
          'Configurações, no beta.';
    }
    if (e.statusCode == '429' || code.contains('rate_limit')) {
      return 'Muitas tentativas. Aguarde um pouco e tente de novo.';
    }
    if (e.message.toLowerCase().contains('sending')) {
      return 'Não conseguimos enviar o e-mail agora. Tente de novo em alguns minutos.';
    }
    debugPrint('Auth error: ${e.code} ${e.statusCode} ${e.message}');
    if (code.contains('anonymous_provider_disabled')) {
      return 'A entrada sem conta ainda não está ativada no servidor.';
    }
    // The code helps us find the cause when someone reports it.
    return 'Não foi possível entrar agora. Tente de novo. '
        '(${e.code ?? e.statusCode ?? 'erro'})';
  }

  Future<void> _sendCode() async {
    if (!_emailPattern.hasMatch(_email.text.trim())) {
      setState(() => _error = 'Digite um e-mail válido.');
      return;
    }
    await _run(() async {
      final review = AuthRepository.isReviewEmail(_email.text);
      final token = review
          ? null
          : await ref.read(captchaProvider).solve(context);
      await ref
          .read(authRepositoryProvider)
          .sendCode(_email.text, captchaToken: token);
      setState(() => _codeSent = true);
    });
  }

  /// Joining someone's room doesn't need an account; the game just won't
  /// count for the rankings.
  Future<void> _guest() async {
    final name = TextEditingController();
    final ok = await showAppDialog<bool>(
      context,
      title: 'Entrar sem conta',
      content: Padding(
        padding: const EdgeInsets.only(top: 12),
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            const Text(
              'Você pode entrar em salas e marcar os tentos, mas as partidas '
              'não contam para o ranking e não dá para usar grupos.',
            ),
            const SizedBox(height: 12),
            AppTextField(
              controller: name,
              label: 'Seu nome',
              autofocus: true,
              maxLength: 24,
              textCapitalization: TextCapitalization.words,
            ),
          ],
        ),
      ),
      actions: const [
        AppDialogAction(label: 'Cancelar', value: false),
        AppDialogAction(label: 'Entrar', value: true, isPrimary: true),
      ],
    );
    final value = name.text.trim();
    name.dispose();
    if (ok != true) return;
    if (value.length < 2) {
      setState(() => _error = 'O nome precisa ter pelo menos 2 letras.');
      return;
    }
    if (!mounted) return;
    await _run(() async {
      final token = await ref.read(captchaProvider).solve(context);
      await ref
          .read(authRepositoryProvider)
          .signInAsGuest(value, captchaToken: token);
    });
  }

  Future<void> _passkeySignIn() async {
    await _run(() async {
      final token = await ref.read(captchaProvider).solve(context);
      try {
        await ref
            .read(authRepositoryProvider)
            .signInWithPasskey(captchaToken: token);
      } on PasskeyCancelled {
        return;
      } on NoPasskey {
        setState(
          () => _error =
              'Nenhuma passkey do Truco! neste aparelho. Entre com o código '
              'e crie uma em Configurações.',
        );
      } on PasskeyFailed catch (e) {
        debugPrint('Passkey: $e');
        setState(
          () => _error =
              'Não deu para entrar com a passkey. Entre com o código por '
              'e-mail.',
        );
      }
    });
  }

  Future<void> _passwordSignIn() async {
    if (!_emailPattern.hasMatch(_email.text.trim()) || _password.text.isEmpty) {
      setState(() => _error = 'Digite o e-mail e a senha.');
      return;
    }
    await _run(() async {
      final token = await ref.read(captchaProvider).solve(context);
      await ref
          .read(authRepositoryProvider)
          .signInWithPassword(_email.text, _password.text, captchaToken: token);
      TextInput.finishAutofillContext();
    });
  }

  Future<void> _verify() async {
    if (_code.text.trim().length < 6) {
      setState(() => _error = 'Digite o código recebido por e-mail.');
      return;
    }
    // On success the router redirects (auth state listener).
    await _run(() async {
      // Only the review account's password sign-in needs the check; a
      // code is verified without it.
      final token = AuthRepository.isReviewEmail(_email.text)
          ? await ref.read(captchaProvider).solve(context)
          : null;
      await ref
          .read(authRepositoryProvider)
          .verifyCode(_email.text, _code.text, captchaToken: token);
    });
  }

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    return AppScaffold(
      title: 'Entrar',
      maxWidth: 480,
      children: [
        if (!_codeSent && AndroidDownloadCard.isShown) ...[
          const AndroidDownloadCard(),
          const SizedBox(height: 16),
        ],
        Text(
          _codeSent ? 'Confira seu e-mail' : 'Bem-vindo ao Truco!',
          style: theme.textTheme.headlineSmall,
        ),
        const SizedBox(height: 8),
        Text(
          _codeSent
              ? 'Enviamos um código para ${_email.text.trim()}. Digite-o abaixo.'
              : 'Digite seu e-mail. Vamos enviar um código para você entrar, sem senha.',
        ),
        const SizedBox(height: 24),
        if (!_codeSent && _withPassword)
          AutofillGroup(
            child: Column(
              children: [
                AppTextField(
                  key: const ValueKey('email'),
                  controller: _email,
                  label: 'E-mail',
                  keyboardType: TextInputType.emailAddress,
                  autofillHints: const [
                    AutofillHints.email,
                    AutofillHints.username,
                  ],
                  autofocus: true,
                ),
                const SizedBox(height: 12),
                AppTextField(
                  key: const ValueKey('password'),
                  controller: _password,
                  label: 'Senha',
                  obscureText: true,
                  autofillHints: const [AutofillHints.password],
                  onSubmitted: (_) => _passwordSignIn(),
                ),
              ],
            ),
          )
        else if (!_codeSent)
          AppTextField(
            key: const ValueKey('email'),
            controller: _email,
            label: 'E-mail',
            keyboardType: TextInputType.emailAddress,
            autofocus: true,
            onSubmitted: (_) => _sendCode(),
          )
        else
          AppTextField(
            // A distinct key makes Flutter build a new field, so the
            // keyboard switches from the e-mail layout to digits.
            key: const ValueKey('code'),
            controller: _code,
            label: 'Código',
            keyboardType: TextInputType.number,
            inputFormatters: [FilteringTextInputFormatter.digitsOnly],
            autofillHints: const [AutofillHints.oneTimeCode],
            autofocus: true,
            maxLength: 8,
            onSubmitted: (_) => _verify(),
          ),
        if (_error != null) ...[
          const SizedBox(height: 12),
          Text(_error!, style: TextStyle(color: theme.colorScheme.error)),
        ],
        const SizedBox(height: 24),
        if (_busy)
          const Center(child: AppProgress())
        else ...[
          AppButton(
            label: _codeSent || _withPassword ? 'Entrar' : 'Enviar código',
            onPressed: _codeSent
                ? _verify
                : _withPassword
                ? _passwordSignIn
                : _sendCode,
          ),
          if (!_codeSent && !_withPassword && passkeysSupported) ...[
            const SizedBox(height: 8),
            AppTextButton(
              label: 'Entrar com passkey',
              onPressed: _passkeySignIn,
            ),
          ],
          if (!_codeSent && Env.isBeta) ...[
            const SizedBox(height: 8),
            AppTextButton(
              label: _withPassword
                  ? 'Entrar com código por e-mail'
                  : 'Entrar com senha (beta)',
              onPressed: () => setState(() {
                _withPassword = !_withPassword;
                _error = null;
              }),
            ),
          ],
          if (!_codeSent && !_withPassword) ...[
            const SizedBox(height: 8),
            AppTextButton(
              label: 'Entrar sem conta, só para marcar',
              onPressed: _guest,
            ),
          ],
          if (_codeSent) ...[
            const SizedBox(height: 8),
            AppTextButton(label: 'Reenviar código', onPressed: _sendCode),
            AppTextButton(
              label: 'Usar outro e-mail',
              onPressed: () => setState(() {
                _codeSent = false;
                _code.clear();
                _error = null;
              }),
            ),
          ],
        ],
      ],
    );
  }
}
