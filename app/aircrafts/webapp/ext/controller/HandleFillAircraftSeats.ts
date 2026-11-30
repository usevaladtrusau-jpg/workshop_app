import Log from "sap/base/Log";
import ExtensionAPI from "sap/fe/templates/ListReport/ExtensionAPI";
import Dialog from "sap/m/Dialog";
import Input from "sap/m/Input";
import MessageToast from "sap/m/MessageToast";
import Select from "sap/m/Select";
import Fragment from "sap/ui/core/Fragment";
import View from "sap/ui/core/mvc/View";
import Context from "sap/ui/model/odata/v4/Context";
import ODataModel from "sap/ui/model/odata/v4/ODataModel";

import { CabinClass, InputIdsType, SeatRangeInput } from "./types";
/**
 * Generated event handler.
 *
 * @param this reference to the 'this' that the event handler is bound to.
 * @param context the context of the page on which the event was fired. `undefined` for list report page.
 * @param selectedContexts the selected contexts of the table rows.
 */

function resetValues(oView: View, inputIds: InputIdsType): void {
  const sFragmentId = oView.getId();
  if (!sFragmentId) return;

  const oCabinSelect = Fragment.byId(sFragmentId, inputIds.cabinClass);
  if (oCabinSelect instanceof Select) {
    oCabinSelect.setSelectedKey("Economy");
  }

  [
    inputIds.initSeatNumber,
    inputIds.finalSeatNumber,
    inputIds.excludeSeatNumbers,
  ].forEach((id) => {
    const oControl = Fragment.byId(sFragmentId, id);
    if (oControl instanceof Input) {
      oControl.setValue("");
    }
  });
}

export async function handleFillAircraftSeats(
  this: ExtensionAPI,
  context: Context | undefined,
): Promise<void> {
  const InputIds: InputIdsType = {
    initSeatNumber: "initSeatNumber",
    finalSeatNumber: "finalSeatNumber",
    excludeSeatNumbers: "excludeSeatNumbers",
    cabinClass: "cabinClassSelect",
  };
  const oView = this.getRouting().getView();
  const oSeatsModel = this.getModel("seats") as ODataModel;
  const sFragmentId = oView.getId();

  let oDialog = Fragment.byId(sFragmentId, "seatsModal") as Dialog | undefined;

  if (!oDialog) {
    oDialog = (await this.loadFragment({
      id: sFragmentId,
      name: "aircrafts.ext.fragments.ModalDialog",
      controller: {
        onConfirmModal: async () => {
          const oParentContext =
            (oView.getBindingContext() as Context | undefined) ?? context;

          if (!oParentContext) {
            MessageToast.show("No parent aircraft context found.");
            return;
          }

          const sAircraftId = (await oParentContext.requestProperty(
            "ID",
          )) as string;

          const seatInitValue = (
            Fragment.byId(sFragmentId, InputIds.initSeatNumber) as Input
          ).getValue();
          const seatFinalValue = (
            Fragment.byId(sFragmentId, InputIds.finalSeatNumber) as Input
          ).getValue();
          const excludeNumbersValue = (
            Fragment.byId(sFragmentId, InputIds.excludeSeatNumbers) as Input
          ).getValue();
          const sCabinClass = (
            Fragment.byId(sFragmentId, InputIds.cabinClass) as Select
          ).getSelectedKey() as CabinClass;

          try {
            const input: SeatRangeInput = {
              aircraftID: sAircraftId,
              cabinClass: sCabinClass,
              seatInitNum: +seatInitValue,
              seatFinalNum: +seatFinalValue,
              excludeNumbers: excludeNumbersValue,
            };

            const oOperation = oSeatsModel.bindContext("/fillAircraft(...)");
            oOperation.setParameter("input", input);

            await oOperation.execute();

            const oResult = oOperation.getBoundContext()?.getObject() as
              { value?: string } | undefined;
            MessageToast.show(
              oResult?.value ?? "Aircraft seats filled successfully!",
            );

            oParentContext.refresh();
          } catch (error: unknown) {
            Log.error("CAP Action Error:", JSON.stringify(error));
          }

          oDialog?.close();
        },
        onCloseModal: () => {
          oDialog?.close();
        },
      },
    })) as Dialog;
  }

  resetValues(oView, InputIds);

  oDialog.open();
}
