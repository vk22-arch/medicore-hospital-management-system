import csv
from io import StringIO
from .schemas import AnalyticsInput
from .processing import build_report

def report_csv(content: str) -> dict:
    """Validate a CSV export with columns department,scheduled_minutes,wait_minutes,status."""
    reader=csv.DictReader(StringIO(content))
    required={'department','scheduled_minutes','wait_minutes','status'}
    if not reader.fieldnames or not required.issubset(set(reader.fieldnames)):
        raise ValueError('CSV must include: department, scheduled_minutes, wait_minutes, status')
    rows=[]
    for line,row in enumerate(reader,start=2):
        try:
            rows.append({'department':row['department'],'scheduled_minutes':int(row['scheduled_minutes']),'wait_minutes':int(row['wait_minutes']),'status':row['status']})
        except (TypeError,ValueError) as exc:
            raise ValueError(f'Invalid numeric value on CSV line {line}') from exc
    return build_report(AnalyticsInput(appointments=rows))
