from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, Field
from .schemas import AnalyticsInput
from .processing import build_report
from .csv_report import report_csv
app=FastAPI(title='MediCore Analytics',version='1.0.0',description='Synthetic-data operational analytics; no clinical recommendations.')
class CSVInput(BaseModel): content: str = Field(min_length=1,max_length=2_000_000)
@app.get('/health')
def health(): return {'status':'ok','service':'medicore-analytics'}
@app.post('/analytics/report')
def report(payload:AnalyticsInput): return build_report(payload)
@app.post('/analytics/csv-report')
def csv_report_endpoint(payload:CSVInput):
    try: return report_csv(payload.content)
    except ValueError as exc: raise HTTPException(status_code=422,detail=str(exc)) from exc
@app.get('/analytics/sample')
def sample():
    payload=AnalyticsInput(appointments=[{'department':'General Medicine','scheduled_minutes':30,'wait_minutes':12,'status':'COMPLETED'},{'department':'General Medicine','scheduled_minutes':30,'wait_minutes':18,'status':'BOOKED'}],lab_orders=[{'test_name':'Demo CBC','ordered_at':1000,'resulted_at':8200}])
    return build_report(payload)
