"""DDL helpers for folder/case scan queue (DDL.md) - simplified batch SQL."""

import logging
from typing import Optional

from app.providers.sqlite import get_connection

logger = logging.getLogger(__name__)


def ensure_schema() -> None:
    from pathlib import Path

    ddl = Path(__file__).resolve().parents[2] / "docs" / "DDL.md"
    if not ddl.is_file():
        from app.core.config import BACKEND_ROOT

        ddl = BACKEND_ROOT / "docs" / "DDL.md"
    sql = ddl.read_text(encoding="utf-8")
    for stmt in sql.split(";"):
        s = stmt.strip()
        if s and not s.startswith("--") and "CREATE" in s.upper():
            try:
                with get_connection() as conn:
                    conn.execute(s)
            except Exception as e:
                logger.debug("DDL stmt skip: %s", e)


def insert_scan_batch(
    queue_id: str,
    smb_root: str,
    items: list[dict],
) -> None:
    ensure_schema()
    with get_connection() as conn:
        for it in items:
            conn.execute(
                """
                INSERT OR REPLACE INTO scan_queue_item
                (id, scan_queue_id, smb_root, folder_path, file_name, local_path,
                 size_bytes, batch_no, upload_status, object_key, error_message,
                 created_at, updated_at)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'pending', ?, NULL, datetime('now'), datetime('now'))
                """,
                (
                    it["id"],
                    queue_id,
                    smb_root,
                    it["folder_path"],
                    it["file_name"],
                    it["local_path"],
                    it.get("size_bytes"),
                    it.get("batch_no", 1),
                    it.get("object_key"),
                ),
            )


def get_scan_file(scan_file_id: str) -> Optional[dict]:
    ensure_schema()
    with get_connection() as conn:
        row = conn.execute(
            "SELECT * FROM scan_queue_item WHERE id = ?", (scan_file_id,)
        ).fetchone()
        return dict(row) if row else None


def update_scan_file_uploaded(scan_file_id: str, object_key: str) -> None:
    with get_connection() as conn:
        conn.execute(
            """
            UPDATE scan_queue_item SET upload_status='uploaded', object_key=?, updated_at=datetime('now')
            WHERE id=?
            """,
            (object_key, scan_file_id),
        )


def count_pending_in_folder(folder_path: str, smb_root: str) -> int:
    with get_connection() as conn:
        row = conn.execute(
            """
            SELECT COUNT(*) AS c FROM scan_queue_item
            WHERE folder_path=? AND smb_root=? AND upload_status != 'uploaded'
            """,
            (folder_path, smb_root),
        ).fetchone()
        return int(row["c"]) if row else 0
