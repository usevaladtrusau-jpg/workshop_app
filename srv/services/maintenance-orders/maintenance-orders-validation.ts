import { MaintenanceOrderInput } from "./maintenance-orders-types";

export class MaintenanceOrdersValidation {
  private static readonly maintenanceTypes = [
    "Preventive",
    "Corrective",
    "Inspection",
  ];

  private static readonly statuses = [
    "Scheduled",
    "InProgress",
    "Completed",
    "Cancelled",
  ];

  static validate(data: MaintenanceOrderInput) {
    if (!data.externalId?.trim()) {
      return {
        isValid: false,
        message: "External ID is required.",
      };
    }

    if (data.externalId.length > 50) {
      return {
        isValid: false,
        message: "External ID must not exceed 50 characters.",
      };
    }

    if (!data.registrationNumber?.trim()) {
      return {
        isValid: false,
        message: "Aircraft registration number is required.",
      };
    }

    if (data.registrationNumber.length > 30) {
      return {
        isValid: false,
        message: "Aircraft registration number must not exceed 30 characters.",
      };
    }

    if (!this.maintenanceTypes.includes(data.maintenanceType)) {
      return {
        isValid: false,
        message: `Invalid maintenance type. Allowed values: ${this.maintenanceTypes.join(", ")}.`,
      };
    }

    if (!this.statuses.includes(data.status)) {
      return {
        isValid: false,
        message: `Invalid status. Allowed values: ${this.statuses.join(", ")}.`,
      };
    }

    if (data.scheduledDate) {
      const parsedDate = new Date(data.scheduledDate);

      if (Number.isNaN(parsedDate.getTime())) {
        return {
          isValid: false,
          message: "Scheduled date must be a valid date.",
        };
      }
    }

    return {
      isValid: true,
      message: "",
    };
  }
}
