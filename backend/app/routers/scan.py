import asyncio
import logging

from fastapi import APIRouter, Depends, HTTPException, status

from app.core.config import get_settings
from app.core.deps import get_smb_client, get_ocr, get_storage, get_tenant
from app.models.schemas import (
    ConfirmUploadResponse,
    PresignItem,
    PresignRequest,
    RegisterScanRequest,
    ScanResponse,
)
from app.providers.smb import SMBShareClient, SMBError
from app.providers.storage import StorageGateway
from app.services.confirm_service import build_confirm_item
from app.services.presign_service import generate_presigns
from app.services.schema_service import ensure_schema
from app.services.scan_service import run_scan

router = APIRouter(prefix="/v1", tags=["scan"])
logger = logging.getLogger(__name__)


@router.post("/presign", response_model=list[PresignItem])
async def presign_batch(
    body: PresignRequest,
    storage: StorageGateway = Depends(get_storage),
    tenant: dict = Depends(get_tenant),
):
    settings = get_settings()
    return await asyncio.to_thread(
        generate_presigns,
        storage,
        settings.upload_presign_ttl_seconds,
        settings.upload_max_batch,
        tenant,
        body.object_keys,
    )


@router.post("/register-scan", response_model=ScanResponse)
async def register_scan(
    body: RegisterScanRequest,
    smb: SMBShareClient = Depends(get_smb_client),
):
    settings = get_settings()
    ensure_schema()
    try:
        return await asyncio.to_thread(
            run_scan,
            smb,
            settings,
            body.queue_id,
            body.smb_root,
        )
    except SMBError as e:
        logger.exception("register-scan SMB failed")
        raise HTTPException(status.HTTP_502_BAD_GATEWAY, str(e)) from e
    except ValueError as e:
        raise HTTPException(status.HTTP_400_BAD_REQUEST, str(e)) from e


@router.post("/confirm-upload", response_model=ConfirmUploadResponse)
async def confirm_upload(
    scan_file_id: str,
    smb: SMBShareClient = Depends(get_smb_client),
    storage: StorageGateway = Depends(get_storage),
    ocr=Depends(get_ocr),
):
    ensure_schema()
    ci = build_confirm_item(scan_file_id, smb, storage, ocr)
    if not ci:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "Scan file not found")

    return ConfirmUploadResponse(
        ok=True,
        scan_file_id=ci.scan_file_id,
        folder_completed=ci.folder_completed,
        ocr_fields=ci.ocr_fields,
    )
