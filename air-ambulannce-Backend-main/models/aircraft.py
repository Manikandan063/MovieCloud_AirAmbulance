from pydantic import BaseModel, Field, field_validator
from typing import Optional, List
from enum import Enum
from datetime import datetime, date

class AircraftType(str, Enum):
    HELICOPTER = "helicopter"
    FIXED_WING = "fixed_wing"
    JET = "jet"

class AircraftStatus(str, Enum):
    AVAILABLE = "available"
    IN_MAINTENANCE = "in_maintenance"
    IN_USE = "in_use"
    OUT_OF_SERVICE = "out_of_service"

class MedicalEquipment(BaseModel):
    name: str
    quantity: int = 1
    operational: bool = True

class AircraftBase(BaseModel):
    aircraft_type: Optional[AircraftType] = None
    registration: str
    airline_operator: Optional[str] = "Unknown"
    range_km: Optional[int] = 1000
    speed_kmh: Optional[int] = 300
    max_payload_kg: Optional[int] = 5000
    cabin_configuration: Optional[str] = "Standard"
    base_location: str
    medical_equipment: Optional[List[MedicalEquipment]] = None
    status: AircraftStatus = AircraftStatus.AVAILABLE
    
    @field_validator('medical_equipment', mode='before')
    @classmethod
    def normalize_medical_equipment(cls, v):
        if v is None:
            return v
        if isinstance(v, list):
            normalized = []
            for item in v:
                if isinstance(item, str):
                    # Convert string equipment to object with defaults
                    normalized.append(MedicalEquipment(name=item, quantity=1, operational=True))
                elif isinstance(item, dict):
                    normalized.append(MedicalEquipment(**item))
                else:
                    normalized.append(item)
            return normalized
        return v
    
    @field_validator('aircraft_type', 'status', mode='before')
    @classmethod
    def normalize_enums(cls, v):
        if v is None:
            return v
        if isinstance(v, str):
            return v.lower().replace(' ', '_')
        return v

class AircraftCreate(AircraftBase):
    pass

class AircraftUpdate(BaseModel):
    aircraft_type: Optional[AircraftType] = None
    registration: Optional[str] = None
    range_km: Optional[int] = None
    speed_kmh: Optional[int] = None
    max_payload_kg: Optional[int] = None
    cabin_configuration: Optional[str] = None
    base_location: Optional[str] = None
    status: Optional[AircraftStatus] = None

class MaintenanceRecord(BaseModel):
    id: str
    aircraft_id: str
    maintenance_type: str
    description: str
    date_performed: date
    next_due_date: date
    cost: float
    performed_by: str

class Aircraft(AircraftBase):
    id: str
    created_at: datetime
    updated_at: datetime
    maintenance_records: List[MaintenanceRecord] = []

    class Config:
        from_attributes = True