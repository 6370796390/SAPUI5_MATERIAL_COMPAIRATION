sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/m/MessageToast"
], (Controller,JSONModel,MessageToast) => {
    "use strict";

    return Controller.extend("btp.materialcompairision.controller.View1", {
        onInit() {
            // --- Left Model:-Moto Edge 60 Pro ---
            const oMotoData = {
                ProductCollection: [
                    { Name: "Aluminium Frame", Category: "Body Material"},
                    { Name: "Gorilla Glass Victus", Category: "Display Glass"},
                    { Name: "Plastic Back Panel", Category: "Back Cover"},
                    { Name: "5000 mAh Li-Po", Category: "Battery"},
                    { Name: "Snapdragon 8 Gen 2", Category: "Processor"},
                    { Name: "8 GB LPDDR5 RAM", Category: "Memory"},
                    { Name: "256 GB UFS 4.0", Category: "Storage"},
                    { Name: "6.7-inch pOLED, 165Hz", Category: "Display Type"},
                    { Name: "50MP (OIS) + 13MP Ultrawide", Category: "Rear Camera"},
                    { Name: "32MP", Category: "Front Camera"},
                    { Name: "Corning Gorilla Glass Victus Protection", Category: "Display Protection"},
                    { Name: "USB Type-C (3.2)", Category: "Charging Port"},
                    { Name: "Stereo Speakers (Dolby Atmos)", Category: "Audio"},
                    { Name: "IP52 Dust and Water Resistance", Category: "Build Quality"},
                    { Name: "Android 13 (Upgradable)", Category: "Operating System"},
                    { Name: "165Hz Refresh Rate", Category: "Performance Feature"},
                    { Name: "TurboPower 68W Charging", Category: "Charging Technology"}
                ]
            };

            const oMotoModel = new JSONModel(oMotoData);
            this.getView().setModel(oMotoModel,"AvailableProductsModel");

            // --- Right Model:-Samsung Z7 Flip ---
            const oSamsungData = {
                ProductCollection: [
                    { Name: "Aluminium Armor Frame", Category: "Body Material"},
                    { Name: "Foldable Ultra Thin Glass", Category: "Display Glass"},
                    { Name: "Glass Back Panel", Category: "Back Cover"},
                    { Name: "3700 mAh Li-Ion", Category: "Battery"},
                    { Name: "Snapdragon 8+ Gen 1", Category: "Processor"},
                    { Name: "8 GB LPDDR5 RAM", Category: "Memory"},
                    { Name: "256 GB UFS 3.1", Category: "Storage"},
                    { Name: "6.7-inch Foldable Dynamic AMOLED 2X, 120Hz", Category: "Display Type"},
                    { Name: "12MP (OIS) + 12MP Ultrawide", Category: "Rear Camera"},
                    { Name: "10MP", Category: "Front Camera"},
                    { Name: "Gorilla Glass Victus+ Protection", Category: "Display Protection"},
                    { Name: "USB Type-C (2.0)", Category: "Charging Port"},
                    { Name: "Stereo Speakers (AKG Tuned)", Category: "Audio"},
                    { Name: "IPX8 Water Resistance", Category: "Build Quality"},
                    { Name: "Android 13 (One UI)", Category: "Operating System"},
                    { Name: "120Hz Adaptive Refresh Rate", Category: "Performance Feature"},
                    { Name: "Fast Charging 25W + Wireless 15W", Category: "Charging Technology"},
                    { Name: "Flodable phone", Category: "Advanced Technology"}
                ]
            };

            const oSamsungModel = new JSONModel(oSamsungData);
            this.getView().setModel(oSamsungModel,"SelectedProductsModel");

        },
        
        /**
         * Handle drop on Moto table
         */
        // onDropAvailableProductsTable(oEvent) {
        //     const oDraggedItem = oEvent.getParameter("draggedControl");
        //     const oContext = oDraggedItem.getBindingContext("SelectedProductsModel");

        //     if (!oContext) return;

        //     const oDraggedData = oContext.getObject();
        //     const oTargetModel = this.getView().getModel("AvailableProductsModel");
        //     const aTargetData = oTargetModel.getProperty("/ProductCollection");

        //     // Check for duplicates
        //     const bExists = aTargetData.some(
        //         item => item.Name === oDraggedData.Name && item.Category === oDraggedData.Category
        //     );

        //     if (bExists) {
        //         MessageToast.show("Already exists in Moto Edge 60 Pro list!");
        //         this._highlightRow("availableTable", oDraggedData);
        //         return;
        //     }

        //     // Copy data and adapt to target table
        //     aTargetData.push({
        //         Name: oDraggedData.Name,
        //         Category: oDraggedData.Category
        //     });
        //     oTargetModel.setProperty("/ProductCollection", aTargetData);

        //     MessageToast.show("Copied to Moto Edge 60 Pro!");
        // },

        onDropAvailableProductsTable(oEvent) {
            const oDraggedItem = oEvent.getParameter("draggedControl");
            const oContext = oDraggedItem.getBindingContext("SelectedProductsModel");
            if (!oContext) return;

            const oDraggedData = oContext.getObject();
            const oTargetModel = this.getView().getModel("AvailableProductsModel");
            const aTargetData = oTargetModel.getProperty("/ProductCollection");
            //match by category
            const iIndex = aTargetData.findIndex(
                item => item.Category === oDraggedData.Category
            );
            if (iIndex !== -1) {
                // Found a row with same category
                if (aTargetData[iIndex].Name === oDraggedData.Name) {
                    // Same data to highlight
                    MessageToast.show("Same data already exists in Moto Edge 60 Pro!");
                    this._highlightRow("availableTable", oDraggedData);
                } else {
                    //if different data update existing entry
                    aTargetData[iIndex].Name = oDraggedData.Name;
                    oTargetModel.setProperty("/ProductCollection", aTargetData);
                    MessageToast.show("Updated Moto Edge 60 Pro material for: " + oDraggedData.Category);
                    this._highlightRow("availableTable", oDraggedData, "Success");
                }
            } else {
                // No existing category so add new entry
                aTargetData.push({
                    Name: oDraggedData.Name,
                    Category: oDraggedData.Category
                });
                oTargetModel.setProperty("/ProductCollection", aTargetData);
                MessageToast.show("Added new material to Moto Edge 60 Pro!");
            }
        },

        /**
         * Handle drop on Samsung table
         */
        // onDropSelectedProductsTable(oEvent) {
        //     const oDraggedItem = oEvent.getParameter("draggedControl");
        //     const oContext = oDraggedItem.getBindingContext("AvailableProductsModel");

        //     if (!oContext) return;

        //     const oDraggedData = oContext.getObject();
        //     const oTargetModel = this.getView().getModel("SelectedProductsModel");
        //     const aTargetData = oTargetModel.getProperty("/ProductCollection");

        //     // Check for duplicates
        //     const bExists = aTargetData.some(
        //         item => item.Name === oDraggedData.Name && item.Category === oDraggedData.Category
        //     );

        //     if (bExists) {
        //         MessageToast.show("Already exists in Samsung Z7 Flip list!");
        //         this._highlightRow("selectedTable", oDraggedData);
        //         return;
        //     }

        //     // Copy data and adapt to target table
        //     aTargetData.push({
        //         Name: oDraggedData.Name,
        //         Category: oDraggedData.Category
        //     });
        //     oTargetModel.setProperty("/ProductCollection", aTargetData);

        //     MessageToast.show("Copied to Samsung Z7 Flip!");
        // },

        onDropSelectedProductsTable(oEvent) {
            const oDraggedItem = oEvent.getParameter("draggedControl");
            const oContext = oDraggedItem.getBindingContext("AvailableProductsModel");
            if (!oContext) return;

            const oDraggedData = oContext.getObject();
            const oTargetModel = this.getView().getModel("SelectedProductsModel");
            const aTargetData = oTargetModel.getProperty("/ProductCollection");

            // Find match by category
            const iIndex = aTargetData.findIndex(
                item => item.Category === oDraggedData.Category
            );

            if (iIndex !== -1) {
                // Found a row with same category
                if (aTargetData[iIndex].Name === oDraggedData.Name) {
                    // Same data so go highlight
                    MessageToast.show("Same data already exists in Samsung Z7 Flip!");
                    this._highlightRow("selectedTable", oDraggedData);
                } else {
                    // if different data update existing entry
                    aTargetData[iIndex].Name = oDraggedData.Name;
                    oTargetModel.setProperty("/ProductCollection", aTargetData);
                    MessageToast.show("Updated Samsung Z7 Flip material for: " + oDraggedData.Category);
                    this._highlightRow("selectedTable", oDraggedData, "Success");
                }
            } else {
                // No existing category data so add new entry
                aTargetData.push({
                    Name: oDraggedData.Name,
                    Category: oDraggedData.Category
                });
                oTargetModel.setProperty("/ProductCollection", aTargetData);
                MessageToast.show("Added new material to Samsung Z7 Flip!");
            }
        },
        
         // Highlight the existing row in the target table if duplicate is dropped.
        _highlightRow(sTableId, oData, sHighlight = "Warning") {
            const oTable = this.byId(sTableId);
            const aItems = oTable.getItems();

            aItems.forEach(oItem => {
                const oCtx = oItem.getBindingContext(
                    sTableId === "availableTable" ? "AvailableProductsModel" : "SelectedProductsModel"
                );
                const oRowData = oCtx.getObject();
                if (oRowData.Category === oData.Category) { 
                    oItem.setHighlight(sHighlight);
                }
            });
        }

    });
});