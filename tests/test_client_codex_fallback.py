"""Startup auth resolution when Codex OAuth is missing."""
from unittest.mock import MagicMock, patch

from lumo.auth.client import _resolve_provider, make_client
from lumo.constants.providers import PROVIDER_ANTHROPIC, PROVIDER_OPENAI_CODEX


def test_resolve_provider_ignores_stale_codex_pin(tmp_path, monkeypatch):
    provider_file = tmp_path / "provider"
    provider_file.write_text(PROVIDER_OPENAI_CODEX)
    monkeypatch.setattr("lumo.constants.paths.PROVIDER_FILE", provider_file)
    # Patch KIMCHI_KEY_FILE at both the source module and the auth.kimchi module
    # (it's imported at module load time, so source-patching alone doesn't propagate).
    no_key = tmp_path / "no-kimchi-key"
    monkeypatch.setattr("lumo.constants.paths.KIMCHI_KEY_FILE", no_key)
    monkeypatch.setattr("lumo.auth.kimchi.KIMCHI_KEY_FILE", no_key)
    monkeypatch.setattr("lumo.auth.client.load_codex_oauth_tokens", lambda: None)
    monkeypatch.setattr("lumo.auth.client.load_oauth_tokens", lambda: {"access_token": "a", "refresh_token": "r"})
    monkeypatch.setattr("lumo.auth.client.KEY_FILE", tmp_path / "missing-key")
    # Clear saved preferences so _resolve_provider falls through to the provider file
    monkeypatch.setattr("lumo.storage.prefs.load_saved_preferences", lambda: ("", ""))
    monkeypatch.setattr("lumo.storage.prefs.load_saved_provider", lambda: "")
    assert _resolve_provider(interactive=True) == PROVIDER_ANTHROPIC


def test_make_client_first_run_uses_lumo_agent(tmp_path, monkeypatch, tmp_path_factory):
    """Stale auth marker files without tokens should still boot Lumo."""
    settings_dir = tmp_path / "cfg"
    settings_dir.mkdir()
    settings_file = settings_dir / "settings.json"
    settings_file.write_text("{}\n")
    monkeypatch.setattr("lumo.storage.settings.SETTINGS_FILE", settings_file)
    monkeypatch.setattr("lumo.storage.settings.CONFIG_DIR", settings_dir)
    monkeypatch.setattr("lumo.storage.settings._singleton", None)
    monkeypatch.setattr("lumo.auth.client.AUTH_MODE_FILE", tmp_path / "auth_mode")
    monkeypatch.setattr("lumo.auth.client.PROVIDER_FILE", tmp_path / "provider")
    monkeypatch.setattr("lumo.auth.client.KEY_FILE", tmp_path / "missing-key")
    monkeypatch.setattr("lumo.constants.paths.KIMCHI_KEY_FILE", tmp_path / "no-kimchi-key")
    (tmp_path / "auth_mode").write_text("oauth")
    monkeypatch.setattr("lumo.auth.client.load_oauth_tokens", lambda: None)
    monkeypatch.setattr("lumo.auth.client.load_codex_oauth_tokens", lambda: None)
    monkeypatch.setattr("lumo.auth.client._has_usable_provider_credentials", lambda: False)
    monkeypatch.setattr("lumo.auth.client._resolve_provider", lambda **kwargs: "opencode_zen")
    monkeypatch.setattr("lumo.storage.prefs.load_saved_model", lambda: "")
    monkeypatch.setattr("lumo.storage.prefs.should_use_first_run_lumo_defaults", lambda: True)
    monkeypatch.setattr("lumo.auth.client._build_opencode_zen_client_for_model", lambda *a, **k: MagicMock())
    monkeypatch.setattr("lumo.auth.lumo_agent.build_lumo_agent_client", lambda: MagicMock())
    from lumo import state
    from lumo.constants.providers import LUMO_DEFAULT_MODEL, PROVIDER_OPENCODE_ZEN
    state.MODEL = LUMO_DEFAULT_MODEL
    client = make_client(interactive=False)
    assert client is not None
    assert state.provider == PROVIDER_OPENCODE_ZEN
    assert state.MODEL == LUMO_DEFAULT_MODEL
    assert state.lumo_free is True


def test_make_client_falls_back_when_codex_oauth_missing(tmp_path, monkeypatch):
    provider_file = tmp_path / "provider"
    provider_file.write_text(PROVIDER_OPENAI_CODEX)
    monkeypatch.setattr("lumo.auth.client.PROVIDER_FILE", provider_file)
    monkeypatch.setattr("lumo.constants.paths.PROVIDER_FILE", provider_file)
    monkeypatch.setattr("lumo.auth.client._build_codex_client", lambda: None)
    monkeypatch.setattr(
        "lumo.auth.client._pick_fallback_provider",
        lambda **kwargs: PROVIDER_ANTHROPIC,
    )

    fake_client = MagicMock()
    monkeypatch.setattr("lumo.storage.prefs.load_saved_model", lambda: "claude-sonnet-4-6")
    monkeypatch.setattr("lumo.storage.prefs.should_use_first_run_lumo_defaults", lambda: False)
    # Prevent _resolve_provider from returning the user's real saved provider
    monkeypatch.setattr("lumo.storage.prefs.load_saved_preferences", lambda: ("", ""))
    monkeypatch.setattr("lumo.storage.prefs.load_saved_provider", lambda: "")
    with patch("lumo.auth.client._build_client_from_mode", return_value=fake_client):
        with patch("lumo.auth.client.sync_anthropic_model_ids"):
            monkeypatch.setattr("lumo.auth.client.load_oauth_tokens", lambda: {"access_token": "a", "refresh_token": "r"})
            monkeypatch.setattr("lumo.auth.client.AUTH_MODE_FILE", tmp_path / "auth_mode")
            monkeypatch.setattr("lumo.auth.client.KEY_FILE", tmp_path / "key")
            client = make_client(interactive=True)
    assert client is fake_client
