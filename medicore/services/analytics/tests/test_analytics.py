from fastapi.testclient import TestClient
from app.main import app
from app.csv_report import report_csv
client=TestClient(app)
def test_report_aggregates_synthetic_data():
    r=client.post('/analytics/report',json={'appointments':[{'department':'General','scheduled_minutes':30,'wait_minutes':10,'status':'COMPLETED'}],'lab_orders':[{'test_name':'Demo','ordered_at':0,'resulted_at':3600}]})
    assert r.status_code==200
    assert r.json()['average_wait_minutes']==10
    assert r.json()['average_lab_turnaround_hours']==1
    assert 'diagnosis' in r.json()['note']
def test_rejects_negative_wait():
    r=client.post('/analytics/report',json={'appointments':[{'department':'General','scheduled_minutes':30,'wait_minutes':-1,'status':'BOOKED'}]})
    assert r.status_code==422
def test_health(): assert client.get('/health').json()['status']=='ok'
def test_csv_processing():
    result=report_csv('department,scheduled_minutes,wait_minutes,status\nGeneral,30,10,COMPLETED\n')
    assert result['appointment_count']==1
def test_csv_rejects_malformed_number():
    try: report_csv('department,scheduled_minutes,wait_minutes,status\nGeneral,nope,10,BOOKED\n')
    except ValueError as e: assert 'line 2' in str(e)
    else: assert False
