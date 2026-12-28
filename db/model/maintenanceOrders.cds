namespace airline.db;

using {cuid, managed} from '@sap/cds/common';
using airline.db.Aircrafts from './aircrafts';

type MaintenanceOrderStatuses : String enum {
  Scheduled;
  InProgress;
  Completed;
  Cancelled;
}

type MaintenanceTypes         : String enum {
  Preventive;
  Corrective;
  Inspection;
}

@assert.unique.unique_externalId: [externalId]
entity MaintenanceOrders : cuid, managed {
  externalId      : String(50)                   @mandatory;
  aircraft        : Association to one Aircrafts @mandatory;
  maintenanceType : MaintenanceTypes             @mandatory;
  scheduledDate   : Timestamp;
  status          : MaintenanceOrderStatuses     @mandatory;
}
