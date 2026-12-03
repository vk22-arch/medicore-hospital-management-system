from collections import defaultdict
from .schemas import AnalyticsInput

def build_report(payload: AnalyticsInput) -> dict:
    by_department=defaultdict(lambda:{'scheduled_minutes':0,'count':0,'completed':0})
    waits=[]
    for row in payload.appointments:
        d=by_department[row.department]
        d['scheduled_minutes'] += row.scheduled_minutes
        d['count'] += 1
        d['completed'] += int(row.status=='COMPLETED')
        waits.append(row.wait_minutes)
    turnarounds=[r.resulted_at-r.ordered_at for r in payload.lab_orders if r.resulted_at is not None and r.resulted_at>=r.ordered_at]
    return {
      'appointment_count':len(payload.appointments),
      'completed_count':sum(r.status=='COMPLETED' for r in payload.appointments),
      'average_wait_minutes':round(sum(waits)/len(waits),2) if waits else 0,
      'department_utilization':{k:{**v,'completion_rate':round(v['completed']/v['count'],3) if v['count'] else 0} for k,v in by_department.items()},
      'lab_order_count':len(payload.lab_orders),
      'average_lab_turnaround_hours':round(sum(turnarounds)/len(turnarounds)/3600,2) if turnarounds else 0,
      'note':'Operational aggregates only; no diagnosis or treatment recommendations.'
    }
