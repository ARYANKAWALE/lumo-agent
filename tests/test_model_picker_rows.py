"""Model picker always exposes Lumo rows."""
from lumo.constants.providers import PROVIDER_LUMO
from lumo.tui.model_modal import model_picker_rows, _BUILTIN_LUMO_ROWS


def test_model_picker_rows_always_includes_lumo_agent():
    rows = model_picker_rows()
    lumo_rows = [(src, mid) for src, mid, _ in rows if src == PROVIDER_LUMO]
    assert len(lumo_rows) >= len(_BUILTIN_LUMO_ROWS)
    assert rows[0][0] == PROVIDER_LUMO
    assert rows[0][1] == "deepseek-v4-flash-free"
