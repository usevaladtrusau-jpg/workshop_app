import cds from "@sap/cds";
import winston from "winston";

export class Logger {
  private static isInitialized: boolean = false;

  static initialize() {
    if (this.isInitialized) return;

    const options = {
      format: this._createFormat(),
      transports: this._createTransports(),
    };

    cds.log.Logger = cds.log.winstonLogger(options);
    this.isInitialized = true;
  }

  private static _createFormat() {
    return winston.format.combine(
      winston.format.timestamp({ format: "YYYY-MM-DD HH:mm:ss" }),
      winston.format.errors({ stack: true }),
      winston.format.json(),
    );
  }

  private static _createTransports() {
    const errorFilter = winston.format((info) => {
      const level = String(info.level).toUpperCase();
      const message = String(info.message).toString() ?? "";

      const isBackendError = level === "ERROR";

      const isHttpError =
        level === "WARN" && /\]\s*-\s*[45]\d{2}\s*-/.test(message);

      return isBackendError || isHttpError ? info : false;
    });

    return [
      new winston.transports.Console(),
      new winston.transports.File({
        filename: "logs/combined.log",
      }),
      new winston.transports.File({
        filename: "logs/error.log",
        level: "WARN",
        format: winston.format.combine(errorFilter(), this._createFormat()),
      }),
    ];
  }
}
