#!/usr/bin/env python3
"""Ekspor satu kali data SQLite lama ke JSON seed Google Sheets.

Script ini hanya alat migrasi pengembang. Website hasil akhir tidak memakai
SQLite maupun Python saat berjalan.
"""

from __future__ import annotations

import json
import sqlite3
import sys
from datetime import datetime, timezone
from pathlib import Path


TABLES = {
    "users": "users",
    "categories": "categories",
    "umkm": "umkm",
    "umkm_ownerships": "umkmOwnerships",
    "locations": "locations",
    "contacts": "contacts",
    "business_hours": "businessHours",
    "products": "products",
    "product_variants": "productVariants",
    "media": "media",
    "submissions": "submissions",
    "review_actions": "reviewActions",
    "audit_logs": "auditLogs",
    "notifications": "notifications",
}

BOOLEAN_COLUMNS = {
    "is_active",
    "featured",
    "address_public",
    "phone_public",
    "is_primary",
    "is_public",
    "is_verified",
    "is_closed",
    "is_read",
}


def snake_to_camel(value: str) -> str:
    head, *tail = value.split("_")
    return head + "".join(part[:1].upper() + part[1:] for part in tail)


def convert_value(column: str, value):
    if value is None:
        return None
    if column in BOOLEAN_COLUMNS:
        return bool(value)
    if column.endswith("_at") and isinstance(value, (int, float)):
        return datetime.fromtimestamp(value, tz=timezone.utc).isoformat().replace("+00:00", "Z")
    return value


def export_database(source: Path, destination: Path) -> None:
    if not source.is_file():
        raise SystemExit(f"Database tidak ditemukan: {source}")

    connection = sqlite3.connect(source)
    connection.row_factory = sqlite3.Row
    result: dict[str, list[dict]] = {}
    try:
        available = {
            row[0]
            for row in connection.execute(
                "SELECT name FROM sqlite_master WHERE type = 'table'"
            )
        }
        for sqlite_table, sheet_key in TABLES.items():
            if sqlite_table not in available:
                result[sheet_key] = []
                continue
            rows = []
            for source_row in connection.execute(f'SELECT * FROM "{sqlite_table}"'):
                rows.append(
                    {
                        snake_to_camel(column): convert_value(column, source_row[column])
                        for column in source_row.keys()
                    }
                )
            result[sheet_key] = rows
    finally:
        connection.close()

    destination.parent.mkdir(parents=True, exist_ok=True)
    destination.write_text(
        json.dumps(result, indent=2, ensure_ascii=False) + "\n", encoding="utf-8"
    )
    print(f"Berhasil mengekspor data ke {destination}")


if __name__ == "__main__":
    source_path = Path(sys.argv[1] if len(sys.argv) > 1 else "data.db")
    output_path = Path(
        sys.argv[2] if len(sys.argv) > 2 else "spreadsheet/seed-data.generated.json"
    )
    export_database(source_path, output_path)
