"""Confirm upload: OCR, DB update, folder completion."""

import logging
from dataclasses import dataclass
from typing import Any, Optional

from app.providers.ocr import OcrProvider
from app.providers.smb import SMBShareClient
from app.providers.storage import StorageGateway
from app.services.schema_service import (
    count_pending_in_folder,
    get_scan_file,
    update_scan_file_uploaded,
)

logger = logging.getLogger(__name__)


@dataclass
class ConfirmItemResult:
    scan_file_id: str
    folder_path: str
    folder_completed: bool
    ocr_fields: Optional[dict[str, Any]]


def build_confirm_item(
    scan_file_id: str,
    smb: SMBShareClient,
    storage: StorageGateway,
    ocr: OcrProvider,
) -> Optional[ConfirmItemResult]:
    row = get_scan_file(scan_file_id)
    if not row:
        return None

    object_key = row.get("object_key") or ""
    folder_path = row["folder_path"]
    smb_root = row["smb_root"]

    ocr_fields: Optional[dict[str, Any]] = None
    local_path = row.get("local_path")
    if local_path:
        try:
            ocr_fields = ocr.extract_fields(local_path)
        except Exception as e:
            logger.warning("OCR failed for %s: %s", scan_file_id, e)

    update_scan_file_uploaded(scan_file_id, object_key)

    pending = count_pending_in_folder(folder_path, smb_root)
    folder_completed = pending == 0
    if folder_completed:
        try:
            smb.mark_folder_completed(folder_path)
        except Exception as e:
            logger.warning("mark_folder_completed failed: %s", e)

    return ConfirmItemResult(
        scan_file_id=scan_file_id,
        folder_path=folder_path,
        folder_completed=folder_completed,
        ocr_fields=ocr_fields,
    )
