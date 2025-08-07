import pandas as pd

expected_columns = {
    "id": "int64",
    "name": "object",
    "age": "float64",
    "email": "object"
}

def load_csv(path: str) -> pd.DataFrame:
    return pd.read_csv(path)

def validate_schema(df: pd.DataFrame) -> bool:
    for column, dtype in expected_columns.items():
        if column not in df.columns:
            return False
        if df[column].dtype != dtype:
            return False
    return True