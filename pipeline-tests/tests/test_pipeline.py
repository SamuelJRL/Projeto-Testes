import pytest
import pandas as pd
from pipeline import validate_schema

@pytest.fixture
def dados_validos():
    return pd.DataFrame({
        "id": [1, 2],
        "name": ["Samuel", "joao"],
        "age": [25.0, 30.0],
        "email": ["Samuel@email.com", "joao@email.com"]
    })

def test_schema_valido(dados_validos):
    assert validate_schema(dados_validos) is True

def test_faltando_coluna(dados_validos):
    df = dados_validos.drop(columns=["email"])
    assert validate_schema(df) is False

def test_coluna_extra(dados_validos):
    df = dados_validos.copy()
    df["extra"] = ["x", "y"]
    assert validate_schema(df) is True

def test_tipo_errado(dados_validos):
    df = dados_validos.copy()
    df["age"] = ["vinte", "trinta"]
    assert validate_schema(df) is False

def test_id_com_string(dados_validos):
    df = dados_validos.copy()
    df["id"] = ["1", "2"]
    assert validate_schema(df) is False

def test_valores_nulos(dados_validos):
    df = dados_validos.copy()
    df.loc[0, "age"] = None
    assert validate_schema(df) is True

def test_email_invalido(dados_validos):
    df = dados_validos.copy()
    df.loc[0, "email"] = "invalido"
    assert validate_schema(df) is True

def test_nome_numero(dados_validos):
    df = dados_validos.copy()
    df["name"] = [123, 456]
    assert validate_schema(df) is False

def test_dataframe_vazio():
    df = pd.DataFrame()
    assert validate_schema(df) is False

def test_tamanho_dataframe(dados_validos):
    assert len(dados_validos) == 2