from pydantic import BaseModel, Field
from typing import List, Optional

class AppointmentRecord(BaseModel):
    department: str = Field(min_length=1, max_length=100)
    scheduled_minutes: int = Field(gt=0, le=1440)
    wait_minutes: int = Field(ge=0, le=10080)
    status: str = Field(pattern='^(BOOKED|COMPLETED|CANCELLED|NO_SHOW)$')

class LabRecord(BaseModel):
    test_name: str = Field(min_length=1, max_length=160)
    ordered_at: float
    resulted_at: Optional[float] = None

class AnalyticsInput(BaseModel):
    appointments: List[AppointmentRecord] = Field(default_factory=list, max_length=10000)
    lab_orders: List[LabRecord] = Field(default_factory=list, max_length=10000)
